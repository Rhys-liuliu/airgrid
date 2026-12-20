import { chromium } from 'playwright-core';
import fs from 'node:fs';
const browser = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true, args: ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-gpu-sandbox', '--enable-unsafe-swiftshader'] });
const context = await browser.newContext({ viewport: { width: 1707, height: 1067 }, deviceScaleFactor: 1 });
const page = await context.newPage();
await page.goto('http://127.0.0.1:4173/', { waitUntil: 'domcontentloaded', timeout: 30000 });
for (let i = 0; i < 100; i++) { if ((await page.locator('.station-label').count()) === 6) break; await page.waitForTimeout(200); }
let got = false;
for (let i = 0; i < 110; i++) { if ((await page.locator('.ai-llm p').count()) > 0) { got = true; break; } await page.waitForTimeout(500); }
console.log('LLM insight in default report:', got ? await page.locator('.ai-llm p').first().innerText() : '(offline fallback; report will omit LLM box)');
await page.waitForTimeout(900);
const popupPromise = context.waitForEvent('page', { timeout: 10000 });
await page.locator('.export-btn').click();
const report = await popupPromise;
await report.waitForLoadState('domcontentloaded');
await report.waitForTimeout(800);
const html = await report.content();
fs.writeFileSync('deliverables/AirGrid_可行性报告_500万_模拟.html', html, 'utf8');
await report.pdf({ path: 'deliverables/AirGrid_可行性报告_500万_模拟.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true, margin: { top: '0', bottom: '0', left: '0', right: '0' } });
console.log('refreshed report; html has LLM box:', html.includes('AI 深度解读（LLM'));
await browser.close();
