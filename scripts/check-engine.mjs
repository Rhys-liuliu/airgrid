import assert from 'node:assert/strict';
import {
  CANDIDATES,
  CANDIDATES_BY_ID,
  DEFAULT_PREFERENCES,
  DEFAULT_PROMPT,
  DEMAND_GRID,
  DISTRICTS_BY_ID,
  buildDemandCells,
} from '../src/engine/scenario.js';
import { computeSensitivity, evaluateSelection, solveFrontier, solvePlan } from '../src/engine/solver.js';
import { parseIntent, buildExplanation } from '../src/engine/nlu.js';

// 1) 模拟需求数据的守恒与覆盖结构
assert.equal(DISTRICTS_BY_ID.airport.id, 'airport');
assert.equal(CANDIDATES.length, 27);
assert.ok(Math.abs(DEMAND_GRID.total - 2750) < 0.2, `total demand should be 2750, got ${DEMAND_GRID.total}`);
assert.deepEqual(buildDemandCells().cells.length, DEMAND_GRID.cells.length);
assert.ok(DEMAND_GRID.cells.some((c) => c.districtId === 'longzihu' && c.mix.campus > 0.4));
assert.ok(DEMAND_GRID.cells.some((c) => c.districtId === 'airport' && c.mix.logistics > 0.4));

// 2) 预算硬约束 + 容量不超过上限 + 核心指标自洽
for (const budget of [200, 300, 500, 800]) {
  const plan = solvePlan({ ...DEFAULT_PREFERENCES, budget });
  assert.ok(plan.spent <= budget, `budget ${budget} exceeded: ${plan.spent}`);
  assert.equal(plan.stations.length, plan.count);
  assert.equal(new Set(plan.selectedIds).size, plan.selectedIds.length);
  for (const s of plan.stations) {
    assert.ok(s.served <= s.capacity + 1e-6, `${s.name} over capacity`);
    assert.ok(s.utilization <= 1.000001);
  }
  const recomputed = evaluateSelection(plan.selectedIds, plan, { mode: plan.mode });
  assert.ok(Math.abs(recomputed.coverage - plan.coverage) < 1e-12);
  assert.ok(Math.abs(recomputed.annualProfit - plan.annualProfit) < 1e-9);
  assert.ok(Math.abs(recomputed.roi - plan.roi) < 1e-12);
  assert.ok(plan.coverage >= 0 && plan.coverage <= 1.000001);
  console.log(
    `B=${budget}: ${plan.count}站 / 花费${plan.spent}万 / 订单${plan.servedRaw.toFixed(0)} / 覆盖${(plan.coverage * 100).toFixed(1)}% / 利润${plan.annualProfit.toFixed(1)}万 / 回收${plan.payback?.toFixed(2)}年 / ${plan.selectedIds.join(',')}`,
  );
}

// 3) 预算单调性（允许启发式微小波动，但 800 万不应低于 200 万）
const p200 = solvePlan({ ...DEFAULT_PREFERENCES, budget: 200 });
const p800 = solvePlan({ ...DEFAULT_PREFERENCES, budget: 800 });
assert.ok(p800.coverage > p200.coverage);
assert.ok(p800.count >= p200.count);

// 4) 偏好改变确实改变加权目标值/可能改变方案
const campus = solvePlan({ ...DEFAULT_PREFERENCES, weights: { campus: 1.8, commercial: 1.0, residential: 0.8, logistics: 0.7 } });
assert.ok(campus.weightedCoverage > 0);
const airport = solvePlan({ ...DEFAULT_PREFERENCES, budget: 300, weights: { campus: 0.8, commercial: 0.9, residential: 0.8, logistics: 1.75 }, districtBoosts: { airport: 1.5 } });
console.log('Airport-heavy 300万:', airport.selectedIds.join(','));

// 5) 敏感性：基准情景与直接重算一致
const base = solvePlan(DEFAULT_PREFERENCES);
const sensitivity = computeSensitivity(base, DEFAULT_PREFERENCES);
assert.equal(sensitivity.cells.length, 5);
assert.equal(sensitivity.cells[0].length, 5);
assert.ok(Math.abs(sensitivity.cells[2][2].profit - base.annualProfit) < 1e-9);
assert.equal(sensitivity.cells[2][2].payback, base.payback);

// 6) 预算前沿
const frontier = solveFrontier(DEFAULT_PREFERENCES);
assert.equal(frontier.length, 12);
assert.ok(frontier.every((p) => p.spent <= p.budget));

// 7) 本地意图解析
const a = parseIntent('我计划投资 500 万元，在郑州建设低空物流服务网络，主要面向高校和商业区，请帮我制定一份建设方案。', { ...DEFAULT_PREFERENCES, budget: 500 });
assert.equal(a.prefs.budget, 500);
assert.ok(a.prefs.weights.campus > 1 && a.prefs.weights.commercial > 1);
const b = parseIntent('预算降到 300 万', a.prefs);
assert.equal(b.prefs.budget, 300);
assert.ok(b.prefs.weights.campus > 1.2);
const c = parseIntent('更重视航空港物流', b.prefs);
assert.ok(c.prefs.weights.logistics > c.prefs.weights.campus);
assert.ok((c.prefs.districtBoosts.airport ?? 1) > 1);
const d = parseIntent('如果预算提高到800万，并且回本优先呢？', c.prefs);
assert.equal(d.prefs.budget, 800);
assert.equal(d.prefs.mode, 'roi');
const narrative = buildExplanation({ userText: DEFAULT_PROMPT, prefs: DEFAULT_PREFERENCES, plan: base, previous: null, parsed: a });
assert.ok(narrative.plain.includes(String(base.count)));
assert.ok(!/NaN|undefined/.test(narrative.plain));

console.log(`DEMAND_CELLS=${DEMAND_GRID.cells.length}, DEMAND_TOTAL=${DEMAND_GRID.total.toFixed(1)}`);
console.log('ALL ENGINE CHECKS PASSED');
