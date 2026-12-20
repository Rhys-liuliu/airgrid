import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const url = process.argv[2] || 'http://127.0.0.1:4173/';
const out = process.argv[3] || 'shots/initial.png';
const width = Number(process.argv[4] || 1707);
const height = Number(process.argv[5] || 1067);
fs.mkdirSync(path.dirname(out), { recursive: true });

const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-gpu-sandbox'],
});
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
const logs = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') logs.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => logs.push(`[pageerror] ${e.message}`));
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
await page.waitForTimeout(6500);
await page.screenshot({ path: out, fullPage: false });
console.log(JSON.stringify({ out, title: await page.title(), logs }, null, 2));
const stats = await page.evaluate(() => ({
  bodyText: document.body.innerText.slice(0, 900),
  labels: [...document.querySelectorAll('.station-label')].map((e) => e.innerText.replace(/\n/g, ' | ')),
  metrics: [...document.querySelectorAll('.metric-card')].map((e) => e.innerText.replace(/\n/g, ' | ')),
  canvas: (() => { const c = document.querySelector('canvas'); return c ? [c.width, c.height] : null; })(),
  scroll: [document.documentElement.scrollWidth, document.documentElement.scrollHeight],
}));
console.log(JSON.stringify(stats, null, 2));
await browser.close();
