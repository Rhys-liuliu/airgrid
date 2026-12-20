import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const URL = process.argv[2] || 'http://127.0.0.1:4173/';
const ASSETS = 'deliverables/assets';
fs.mkdirSync(ASSETS, { recursive: true });

const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-gpu-sandbox', '--enable-unsafe-swiftshader'],
});
const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const page = await context.newPage();
const errs = [];
page.on('pageerror', (e) => errs.push(e.message));

async function waitUntil(fn, timeout = 15000, interval = 250) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try { const v = await fn(); if (v) return v; } catch {}
    await page.waitForTimeout(interval);
  }
  return null;
}

await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
await waitUntil(async () => (await page.locator('.station-label').count()) === 6, 20000);
console.log('initial ready');
const llmInitial = await waitUntil(async () => (await page.locator('.ai-llm p').count()) > 0, 48000, 500);
console.log('LLM insight ready:', !!llmInitial);
if (llmInitial) console.log('LLM:', (await page.locator('.ai-llm-label').first().innerText()), '|', (await page.locator('.ai-llm p').first().innerText()).slice(0, 160));
await page.waitForTimeout(1800);
await page.screenshot({ path: path.join(ASSETS, 'hero-1920.png') });
console.log('saved hero-1920.png');

// Compare view at default 500
await page.locator('.top-tab', { hasText: '方案对比' }).click();
await page.waitForSelector('.compare-view');
await waitUntil(async () => (await page.locator('.scenario-card').count()) === 3, 5000);
await page.waitForTimeout(650);
await page.screenshot({ path: path.join(ASSETS, 'compare-1920.png') });
console.log('saved compare-1920.png');

// What-if 500 -> 300 default
await page.locator('.top-tab', { hasText: '决策沙盘' }).click();
await page.waitForTimeout(350);
await page.locator('.suggestion-chip', { hasText: '预算降到 300 万' }).click();
await waitUntil(async () => (await page.locator('.station-label').count()) === 3, 12000);
await page.waitForTimeout(900);
await waitUntil(async () => (await page.locator('.ai-llm.loading').count()) === 0, 30000, 500);
await page.waitForTimeout(700);
await page.screenshot({ path: path.join(ASSETS, 'whatif-300-1920.png') });
console.log('saved whatif-300-1920.png');

// Fresh default 500 for report
await page.reload({ waitUntil: 'domcontentloaded' });
await waitUntil(async () => (await page.locator('.station-label').count()) === 6, 20000);
await page.waitForTimeout(700);
const popupPromise = context.waitForEvent('page', { timeout: 10000 });
await page.locator('.export-btn').click();
const report = await popupPromise;
await report.waitForLoadState('domcontentloaded');
await report.waitForTimeout(900);
const html = await report.content();
const ts = new Date().toLocaleString('zh-CN', { hour12: false });
fs.writeFileSync(path.join('deliverables', 'AirGrid_可行性报告_500万_模拟.html'), html, 'utf8');
await report.pdf({ path: path.join('deliverables', 'AirGrid_可行性报告_500万_模拟.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: '0', bottom: '0', left: '0', right: '0' } });
const reportShot = path.join(ASSETS, 'report-preview-1920.png');
await report.setViewportSize({ width: 1500, height: 1000 });
await report.waitForTimeout(300);
await report.screenshot({ path: reportShot });
console.log('saved report HTML/PDF/preview', ts);
console.log('page errors:', errs);
await browser.close();
