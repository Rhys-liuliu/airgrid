import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const URL = process.argv[2] || 'http://127.0.0.1:4173/';
const OUT = 'shots';
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({
  executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist', '--disable-gpu-sandbox', '--enable-unsafe-swiftshader'],
});
const context = await browser.newContext({ viewport: { width: 1707, height: 1067 }, deviceScaleFactor: 1 });
const page = await context.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`));
page.on('console', (m) => { if (m.type() === 'error' && !/favicon|404|Failed to load resource/.test(m.text())) errors.push(`[console] ${m.text()}`); });
page.on('requestfailed', (r) => { if (!/favicon|oai\.endpoints|api\.kilo\.ai|api\.llm7\.io/.test(r.url())) errors.push(`[requestfailed] ${r.url()} ${r.failure()?.errorText}`); });

async function waitUntil(fn, timeout = 15000, interval = 200) {
  const start = Date.now();
  let last;
  while (Date.now() - start < timeout) {
    try { last = await fn(); if (last) return last; } catch (e) { last = e.message; }
    await page.waitForTimeout(interval);
  }
  throw new Error(`waitUntil timeout: ${String(last)}`);
}
const labels = async () => page.locator('.station-label .st-name').allInnerTexts();
const metricText = async () => (await page.locator('.metrics-grid').innerText()).replace(/\s+/g, ' ');

console.log('1) load initial page');
await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
await waitUntil(async () => (await page.locator('.station-label').count()) === 6, 15000);
assert.deepEqual((await labels()).sort(), ['千玺广场站', '金融岛站', '郑州东站站', '郑航龙子湖站', '经开物流站', '航空港枢纽站'].sort());
let mt = await metricText();
assert.ok(mt.includes('45.0'), mt);
assert.ok(mt.includes('4.28'), mt);
assert.ok((await page.locator('.pref-chip').allInnerTexts()).join('|').includes('高校 ×1.70'));
assert.ok(!(await page.locator('.pref-chip').allInnerTexts()).join('|').includes('物流 ×'), 'generic low-altitude logistics phrase must not create logistics preference');
console.log('   initial labels/metrics OK');

// LLM online enhancement
try {
  await waitUntil(async () => (await page.locator('.ai-llm p').count()) > 0, 50000, 500);
  const llmText = await page.locator('.ai-llm p').first().innerText();
  console.log('   LLM insight:', llmText.slice(0, 160));
  assert.ok(llmText.length > 20);
  assert.ok((await page.locator('.copilot-status').innerText()).includes('云端 LLM 在线'));
} catch (e) {
  console.log('   LLM enhancement unavailable in this run:', e.message);
}
await page.waitForTimeout(1300);
await page.screenshot({ path: path.join(OUT, '01-initial.png') });

console.log('2) budget follow-up via suggestion chip: 500 → 300');
await page.locator('.suggestion-chip', { hasText: '预算降到 300 万' }).click();
await waitUntil(async () => (await page.locator('.budget-value').innerText()).replace(/,/g, '') === '300', 8000);
await waitUntil(async () => (await page.locator('.station-label').count()) === 3, 8000);
assert.deepEqual((await labels()).sort(), ['千玺广场站', '郑州东站站', '龙子湖高教站'].sort());
await page.waitForTimeout(750);
mt = await metricText();
assert.ok(mt.includes('23.6'), mt);
assert.ok(mt.includes('3.85'), mt);
const lastAi300 = await page.locator('.msg-row.assistant .assistant-bubble').last().innerText();
assert.ok(lastAi300.includes('站点变化'), 'budget change explanation should compare plans');
assert.ok(lastAi300.includes('撤出'), 'budget change explanation should list removed stations');
console.log('   300 budget plan OK:', (await labels()).join('、'));

console.log('3) free-text follow-up: 更重视航空港物流');
const ta = page.locator('.input-box textarea');
await ta.fill('更重视航空港物流');
await ta.press('Enter');
await waitUntil(async () => (await page.locator('.msg-row.user').count()) === 3, 8000);
await waitUntil(async () => (await labels()).join('|') === '千玺广场站|郑州东站站|航空港枢纽站', 12000);
let chips = (await page.locator('.pref-chip').allInnerTexts()).join('|');
assert.ok(chips.includes('物流 ×1.75'), chips);
assert.ok(chips.includes('郑州航空港 ×1.45'), chips);
await page.waitForTimeout(800);
mt = await metricText();
assert.ok(mt.includes('24.8'), mt);
assert.ok(mt.includes('3.78'), mt);
console.log('   logistics preference plan OK:', (await labels()).join('、'), '| chips:', chips);
await page.waitForTimeout(900);
await page.screenshot({ path: path.join(OUT, '02-budget300-airport.png') });

console.log('4) reset to 500 default via natural language and wait for plan');
await ta.fill('投资500万元，在郑州建设低空物流服务网络，主要面向高校和商业区，请制定均衡方案。');
await ta.press('Enter');
await waitUntil(async () => (await page.locator('.budget-value').innerText()).replace(/,/g, '') === '500', 8000);
await waitUntil(async () => (await page.locator('.station-label').count()) === 6, 12000);
assert.deepEqual((await labels()).sort(), ['千玺广场站', '金融岛站', '郑州东站站', '郑航龙子湖站', '经开物流站', '航空港枢纽站'].sort());
await page.waitForTimeout(750);
console.log('   reset to default 500 plan OK');

console.log('5) budget slider live update + commit');
const slider = page.locator('.budget-slider');
const usersBefore = await page.locator('.msg-row.user').count();
await slider.focus();
await page.keyboard.press('Home');
await waitUntil(async () => (await page.locator('.budget-value').innerText()).replace(/,/g, '') === '200', 5000);
let labels200 = await labels();
assert.equal(labels200.length, 2);
if ((await page.locator('.msg-row.user').count()) === usersBefore) {
  await slider.evaluate((el) => el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })));
}
await waitUntil(async () => (await page.locator('.msg-row.user').count()) === usersBefore + 1, 5000);
const lastAi200 = await page.locator('.msg-row.assistant .assistant-bubble').last().innerText();
assert.ok(lastAi200.includes('200 万元'), 'slider commit adds AI explanation');
console.log('   slider live recompute → commit OK:', labels200.join('、'));

console.log('6) restore 500 for compare/report');
await ta.fill('把预算调整到 500 万元');
await ta.press('Enter');
await waitUntil(async () => (await page.locator('.station-label').count()) === 6, 12000);
// 等两个云端解读请求收尾，避免截图里长时间 loading
await waitUntil(async () => (await page.locator('.ai-llm.loading').count()) === 0, 42000, 500).catch(() => {});

console.log('7) compare view');
await page.locator('.top-tab', { hasText: '方案对比' }).click();
await page.waitForSelector('.compare-view');
await waitUntil(async () => (await page.locator('.scenario-card').count()) === 3, 5000);
assert.equal(await page.locator('.heat-cell').count(), 25);
const compareText = (await page.locator('.compare-view').innerText()).replace(/\s+/g, ' ');
assert.ok(compareText.includes('方案对比与决策边界'));
assert.ok(compareText.includes('投资—覆盖前沿'));
assert.ok(compareText.includes('敏感性分析'));
assert.ok(compareText.includes('郑州航空港') || compareText.includes('航空港'));
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(OUT, '03-compare.png') });
console.log('   compare view OK');
// click 300 scenario button using visible button from first card
const firstScenarioBtn = page.locator('.scenario-card').first().locator('.scenario-btn');
if (!(await firstScenarioBtn.isDisabled())) {
  await firstScenarioBtn.click();
  await waitUntil(async () => (await page.locator('.budget-value').innerText()).replace(/,/g, '') === '300', 8000);
  console.log('   scenario card switch to 300 OK');
  // wait for processing done then compare again
  await waitUntil(async () => (await page.locator('.station-label').count()) === 3, 10000);
} else {
  console.log('   first card already active, skip switch');
}
console.log('8) report popup + PDF');
const popupPromise = context.waitForEvent('page', { timeout: 8000 });
await page.locator('.export-btn').click();
const report = await popupPromise;
await report.waitForLoadState('domcontentloaded');
await report.waitForTimeout(800);
const reportTitle = await report.title();
assert.ok(reportTitle.includes('AirGrid 可行性报告'), reportTitle);
const reportText = await report.locator('body').innerText();
assert.ok(reportText.includes('选址与投资可行性报告'));
assert.ok(reportText.includes('执行摘要'));
assert.ok(reportText.includes('模拟数据'));
assert.ok(reportText.includes('重要声明'));
await report.screenshot({ path: path.join(OUT, '04-report.png') });
await report.pdf({ path: path.join(OUT, '04-report.pdf'), format: 'A4', printBackground: true, margin: { top: '0', bottom: '0', left: '0', right: '0' } });
console.log('   report popup OK:', reportTitle);

console.log('9) settings modal');
await report.close();
await page.locator('.top-tab', { hasText: '决策沙盘' }).click();
await page.waitForTimeout(400);
await page.locator('.assistant-head .icon-btn').click();
await page.waitForSelector('.settings-modal');
const modalText = await page.locator('.settings-modal').innerText();
assert.ok(modalText.includes('LLM 深度解读设置'));
await page.locator('.settings-modal .btn-primary').click();
await waitUntil(async () => (await page.locator('.settings-modal').count()) === 0, 3000);
console.log('   settings modal open/save OK');

assert.deepEqual(errors, [], `runtime errors: ${errors.join('\n')}`);
console.log('E2E ALL PASSED');
await browser.close();
