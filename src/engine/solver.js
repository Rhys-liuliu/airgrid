import {
  CANDIDATES,
  DEMAND_GRID,
  DEMAND_TYPES,
  ECONOMICS,
  MODE_META,
  weightedCellValue,
} from './scenario.js';

const N = CANDIDATES.length;
const CELLS = DEMAND_GRID.cells;

// 每个需求格点可被哪些候选站点覆盖，按“距离 / 服务半径”由近到远排序。
const COVER_LISTS = CELLS.map((cell) =>
  CANDIDATES.map((c, idx) => {
    const d = Math.hypot(cell.x - c.x, cell.z - c.z);
    return d <= c.radius ? { idx, ratio: d / c.radius } : null;
  })
    .filter(Boolean)
    .sort((a, b) => a.ratio - b.ratio),
);

function baseWeights(prefs) {
  return {
    campus: prefs.weights?.campus ?? 1,
    commercial: prefs.weights?.commercial ?? 1,
    residential: prefs.weights?.residential ?? 1,
    logistics: prefs.weights?.logistics ?? 1,
  };
}

/**
 * 在给定站点集合下，按“就近优先 + 站点容量约束”分配模拟订单。
 * 这不是现实中的订单分配预测，只是演示如何把需求热力映射为可服务订单与财务结果。
 */
export function evaluateSelection(selectedIds, prefs, options = {}) {
  const selected = new Set(selectedIds);
  const selectedIdx = CANDIDATES.map((c, i) => (selected.has(c.id) ? i : -1)).filter((i) => i >= 0);
  const demandFactor = options.demandFactor ?? 1;
  const revenuePerOrder = options.revenuePerOrder ?? ECONOMICS.revenuePerOrder;
  const fixedOpex = options.fixedOpexPerStation ?? ECONOMICS.fixedOpexPerStation;
  const mode = options.mode ?? prefs.mode ?? 'balanced';

  const capacityLeft = new Float64Array(N);
  let capex = 0;
  for (const i of selectedIdx) {
    capacityLeft[i] = CANDIDATES[i].capacity;
    capex += CANDIDATES[i].cost;
  }

  const weights = baseWeights(prefs);
  const boosts = prefs.districtBoosts ?? {};
  const stationRaw = new Float64Array(N);
  const stationWeighted = new Float64Array(N);
  const districtRaw = {};
  const typeRaw = Object.fromEntries(DEMAND_TYPES.map((t) => [t.id, 0]));
  let totalRaw = 0;
  let totalWeighted = 0;
  let servedRaw = 0;
  let servedWeighted = 0;
  let servedDemandRaw = 0;
  let servedDemandWeighted = 0;

  for (let ci = 0; ci < CELLS.length; ci++) {
    const cell = CELLS[ci];
    const w = weightedCellValue(cell, prefs);
    const demand = cell.demand * demandFactor;
    totalRaw += demand;
    totalWeighted += demand * w;
    if (selectedIdx.length === 0) continue;

    let remaining = demand;
    const cover = COVER_LISTS[ci];
    for (let k = 0; k < cover.length && remaining > 1e-9; k++) {
      const i = cover[k].idx;
      if (!selected.has(CANDIDATES[i].id)) continue;
      const take = Math.min(remaining, capacityLeft[i]);
      if (take <= 1e-9) continue;
      capacityLeft[i] -= take;
      remaining -= take;
      stationRaw[i] += take;
      stationWeighted[i] += take * w;
      servedRaw += take;
      servedWeighted += take * w;
      servedDemandRaw += demand;
      servedDemandWeighted += demand * w;
      districtRaw[cell.districtId] = (districtRaw[cell.districtId] ?? 0) + take;
      for (const t of DEMAND_TYPES) typeRaw[t.id] += take * cell.mix[t.id];
    }
  }

  const marginPerOrder = revenuePerOrder - ECONOMICS.variableCostPerOrder;
  const annualContribution = (servedRaw * ECONOMICS.daysPerYear * marginPerOrder) / 10000; // 万元 / 年
  const annualFixedOpex = selectedIdx.length * fixedOpex;
  const annualProfit = annualContribution - annualFixedOpex;
  const coverage = totalRaw > 0 ? servedRaw / totalRaw : 0;
  const weightedCoverage = totalWeighted > 0 ? servedWeighted / totalWeighted : 0;
  const geographicCoverage = servedDemandRaw / totalRaw;
  const weightedGeographicCoverage = servedDemandWeighted / totalWeighted;
  const roi = capex > 0 ? annualProfit / capex : 0;
  const payback = annualProfit > 0 && capex > 0 ? capex / annualProfit : null;

  const meta = MODE_META[mode] ?? MODE_META.balanced;
  const roiNorm = roi / 0.5; // 50% 年化经营利润率作为归一化参考
  const profitNorm = annualProfit / 260;
  let objective;
  if (mode === 'coverage') objective = weightedCoverage;
  else if (mode === 'roi') objective = 0.45 * profitNorm + 0.55 * roiNorm;
  else objective = meta.coverage * weightedCoverage + meta.profit * roiNorm;

  return {
    selectedIds: [...selectedIds],
    count: selectedIdx.length,
    capex,
    remainingBudget: (prefs.budget ?? 0) - capex,
    annualContribution,
    annualFixedOpex,
    annualProfit,
    roi,
    payback,
    servedRaw,
    servedWeighted,
    totalRaw,
    totalWeighted,
    coverage,
    weightedCoverage,
    geographicCoverage,
    weightedGeographicCoverage,
    stationRaw,
    stationWeighted,
    districtRaw,
    typeRaw,
    objective,
    mode,
    demandFactor,
    revenuePerOrder,
    marginPerOrder,
  };
}

function totalCost(ids) {
  const set = new Set(ids);
  let c = 0;
  for (const cand of CANDIDATES) if (set.has(cand.id)) c += cand.cost;
  return c;
}

export function solvePlan(prefs, options = {}) {
  // 轻量地把同步逻辑包装成完成回调；不引入微任务，便于前端 useMemo 同步计算。
  const budget = Math.max(0, Number(prefs.budget) || 0);
  const mode = prefs.mode ?? 'balanced';
  const cache = new Map();
  const keyOf = (ids) => [...ids].sort().join('|');
  const evalSet = (ids) => {
    const key = keyOf(ids);
    if (!cache.has(key)) cache.set(key, evaluateSelection(ids, prefs, { mode }));
    return cache.get(key);
  };
  const costOf = (ids) => totalCost(ids);

  function greedy(byRatio) {
    const chosen = [];
    let currentCost = 0;
    let current = evalSet(chosen);
    while (true) {
      let bestId = null;
      let bestGain = 1e-9;
      let bestRatio = -Infinity;
      for (const c of CANDIDATES) {
        if (chosen.includes(c.id) || currentCost + c.cost > budget) continue;
        const ev = evalSet([...chosen, c.id]);
        const gain = ev.objective - current.objective;
        if (gain <= 1e-9) continue;
        const ratio = gain / c.cost;
        if (byRatio) {
          if (ratio > bestRatio + 1e-12) {
            bestId = c.id; bestGain = gain; bestRatio = ratio;
          }
        } else if (gain > bestGain + 1e-12 || (Math.abs(gain - bestGain) < 1e-12 && ratio > bestRatio)) {
          bestId = c.id; bestGain = gain; bestRatio = ratio;
        }
      }
      if (!bestId) break;
      chosen.push(bestId);
      currentCost += CANDIDATES.find((c) => c.id === bestId).cost;
      current = evalSet(chosen);
    }
    return chosen;
  }

  function localSearch(startIds) {
    let chosen = [...startIds];
    let currentCost = costOf(chosen);
    let current = evalSet(chosen);
    const maxRounds = options.maxRounds ?? 24;
    for (let round = 0; round < maxRounds; round++) {
      let bestIds = null;
      let bestEval = current;
      const consider = (ids) => {
        const c = costOf(ids);
        if (c > budget + 1e-9) return;
        const ev = evalSet(ids);
        if (ev.objective > bestEval.objective + 1e-9) {
          bestIds = ids;
          bestEval = ev;
        }
      };
      for (const c of CANDIDATES) {
        if (chosen.includes(c.id) || currentCost + c.cost > budget) continue;
        consider([...chosen, c.id]);
      }
      for (const id of chosen) consider(chosen.filter((x) => x !== id));
      for (const out of chosen) {
        const rest = chosen.filter((x) => x !== out);
        const restCost = currentCost - CANDIDATES.find((c) => c.id === out).cost;
        for (const c of CANDIDATES) {
          if (chosen.includes(c.id)) continue;
          if (restCost + c.cost > budget) continue;
          consider([...rest, c.id]);
        }
      }
      if (!bestIds) break;
      chosen = bestIds;
      current = bestEval;
      currentCost = costOf(chosen);
    }
    return chosen;
  }

  const starts = options.fast
    ? [greedy(true), greedy(false)]
    : [localSearch(greedy(true)), localSearch(greedy(false))];
  let best = starts[0];
  let bestEval = evalSet(best);
  for (const s of starts.slice(1)) {
    const ev = evalSet(s);
    if (ev.objective > bestEval.objective + 1e-9) {
      best = s;
      bestEval = ev;
    }
  }
  const orderedIds = CANDIDATES.filter((c) => best.includes(c.id)).map((c) => c.id);
  const full = evalSet(orderedIds);
  const stations = orderedIds.map((id) => {
    const idx = CANDIDATES.findIndex((c) => c.id === id);
    const c = CANDIDATES[idx];
    const without = evalSet(orderedIds.filter((x) => x !== id));
    return {
      ...c,
      served: full.stationRaw[idx],
      weightedServed: full.stationWeighted[idx],
      marginalRaw: Math.max(0, full.servedRaw - without.servedRaw),
      marginalWeighted: Math.max(0, full.servedWeighted - without.servedWeighted),
      marginalCoverage: Math.max(0, full.coverage - without.coverage),
      utilization: full.stationRaw[idx] / c.capacity,
    };
  });
  const rejected = CANDIDATES.filter((c) => !orderedIds.includes(c.id)).map((c) => {
    const ev = evaluateSelection([c.id], prefs, { mode });
    return { ...c, standaloneCoverage: ev.coverage, standaloneWeighted: ev.weightedCoverage, standaloneProfit: ev.annualProfit };
  });
  return {
    ...full,
    selectedIds: orderedIds,
    stations,
    rejected,
    mode,
    budget,
    spent: full.capex,
    remainingBudget: budget - full.capex,
    evaluationCount: cache.size,
    modeMeta: MODE_META[mode] ?? MODE_META.balanced,
  };
}

export function solveFrontier(prefs, budgets = [250, 300, 350, 400, 450, 500, 550, 600, 650, 700, 750, 800]) {
  return budgets.map((budget) => {
    const plan = solvePlan({ ...prefs, budget }, { fast: true });
    return {
      budget,
      spent: plan.spent,
      count: plan.count,
      coverage: plan.coverage,
      weightedCoverage: plan.weightedCoverage,
      annualProfit: plan.annualProfit,
      payback: plan.payback,
      roi: plan.roi,
      selectedIds: plan.selectedIds,
    };
  });
}

export function computeSensitivity(plan, prefs) {
  const demandFactors = [0.8, 0.9, 1.0, 1.1, 1.2];
  const revenues = [9.5, 10.5, 11.5, 12.5, 13.5];
  const cells = demandFactors.map((df) =>
    revenues.map((rev) => {
      const ev = evaluateSelection(plan.selectedIds, prefs, { demandFactor: df, revenuePerOrder: rev, mode: plan.mode });
      return {
        demandFactor: df,
        revenue: rev,
        profit: ev.annualProfit,
        payback: ev.payback,
        coverage: ev.coverage,
        served: ev.servedRaw,
      };
    }),
  );
  return { demandFactors, revenues, cells };
}

export function computeBudgetScenarios(prefs) {
  return [300, 500, 800].map((budget) => ({ ...solvePlan({ ...prefs, budget }), budget }));
}
