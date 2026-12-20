import {
  DEFAULT_PREFERENCES,
  DISTRICTS_BY_ID,
  ECONOMICS,
  MODE_META,
  formatPct,
} from './scenario.js';

export const BUDGET_MIN = 200;
export const BUDGET_MAX = 800;

const TYPE_WORDS = {
  campus: ['高校', '大学', '校园', '学生', '郑航', '龙子湖', '高教', '学校', '学院'],
  commercial: ['商业', '商圈', 'CBD', 'cbd', '商务', '写字楼', '会展', '总部', '商场', '楼宇'],
  residential: ['居住', '社区', '居民', '住宅', '小区', '生活区', '人口'],
  logistics: ['物流', '快递', '货运', '仓储', '航空港', '机场', '保税', '航空货运', '制造业', '产业园区'],
};

const TYPE_LABEL = { campus: '高校', commercial: '商业', residential: '居住', logistics: '物流' };
const TYPE_PRIORITY = { campus: 1.7, commercial: 1.45, logistics: 1.6, residential: 1.4 };

const DISTRICT_WORDS = [
  { ids: ['airport'], words: ['航空港', '机场', '航空货运', '综保区', '新郑'] },
  { ids: ['longzihu'], words: ['龙子湖', '郑航', '高校园区', '高教'] },
  { ids: ['cbd', 'beilonghu'], words: ['郑东新区', 'CBD', 'cbd', '千玺', '会展', '金融岛', '北龙湖'] },
  { ids: ['eaststation'], words: ['东站', '高铁站', '枢纽'] },
  { ids: ['jingkai'], words: ['经开区', '经开', '制造城', '物流园'] },
  { ids: ['binhe'], words: ['滨河', '国际新城'] },
  { ids: ['erqi'], words: ['二七', '老城', '老城区'] },
];

const SHIFT_WORDS = /更重视|更加重视|重点|优先|侧重|聚焦|主要面向|主要服务|面向|转向|改为|调整为/;
const SOFT_WORDS = /兼顾|也考虑|适当|关注一下|增加.*关注/;
const EXPLAIN_WORDS = /解读|解释|为什么|为何|分析一下|总结|概括|讲讲|说说.*方案|当前方案/;

const DIGITS = { 零: 0, 一: 1, 二: 2, 两: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 };
const UNITS = { 十: 10, 百: 100, 千: 1000 };

function parseChineseNumber(str) {
  let section = 0;
  let num = 0;
  for (const ch of str) {
    if (ch in DIGITS) num = DIGITS[ch];
    else if (ch in UNITS) {
      const unit = UNITS[ch];
      if (num === 0 && unit === 10) num = 1;
      section += num * unit;
      num = 0;
    } else return NaN;
  }
  return section + num;
}

function extractBudget(text) {
  let m = text.match(/(\d+(?:\.\d+)?)\s*(?:万元|万|w|W)/);
  if (m) return Number(m[1]);
  m = text.match(/([零一二两三四五六七八九十百千]+)\s*万元?/);
  if (m) {
    const n = parseChineseNumber(m[1]);
    if (Number.isFinite(n)) return n;
  }
  // “预算调整到 350”这类省略“万”的写法，必须带明确预算/投资语境。
  m = text.match(/(?:预算|投资|资金)(?:调整|降|提高|增加|改|控制)?(?:到|至|为|在)?\s*(\d{3,4}(?:\.\d+)?)(?:\s*元)?/);
  if (m) return Number(m[1]);
  return null;
}

function clonePrefs(p) {
  return {
    budget: p.budget,
    weights: { ...p.weights },
    districtBoosts: { ...(p.districtBoosts ?? {}) },
    mode: p.mode ?? 'balanced',
  };
}

export function preferenceLabels(prefs) {
  const types = Object.entries(prefs.weights ?? {})
    .filter(([, w]) => w >= 1.24)
    .sort((a, b) => b[1] - a[1]);
  const labels = types.map(([k, w]) => `${TYPE_LABEL[k]} ×${w.toFixed(2)}`);
  const boosts = Object.entries(prefs.districtBoosts ?? {})
    .filter(([, b]) => b > 1.01)
    .map(([id, b]) => `${DISTRICTS_BY_ID[id]?.name ?? id} ×${b.toFixed(2)}`);
  return { labels, boosts, modeLabel: (MODE_META[prefs.mode] ?? MODE_META.balanced).label };
}

/**
 * 本地结构化语义解析：把自然语言变成预算、偏好权重、区域加成与决策模式。
 * 这是无网络时的确定性降级引擎；接入云端 LLM 时也只允许输出这一结构，不允许直接生成财务数字。
 */
export function parseIntent(text, currentPrefs = DEFAULT_PREFERENCES) {
  const input = String(text ?? '').trim();
  const prefs = clonePrefs(currentPrefs);
  const actions = [];
  let budgetValue = extractBudget(input);
  let clamped = false;
  if (budgetValue !== null) {
    if (budgetValue < BUDGET_MIN) { budgetValue = BUDGET_MIN; clamped = true; }
    if (budgetValue > BUDGET_MAX) { budgetValue = BUDGET_MAX; clamped = true; }
    if (Math.abs(budgetValue - prefs.budget) > 1e-9) {
      actions.push(`预算 ${prefs.budget} 万 → ${budgetValue} 万`);
      prefs.budget = budgetValue;
    }
  }

  // “低空物流服务网络”是行业总称，不等于把“物流”列为优先客群；先剔除这类通用短语再做类型识别。
  const typeText = input.replace(/低空物流(?:服务)?(?:网络|体系)?/g, '').replace(/物流服务网络/g, '');
  const mentioned = [];
  for (const [type, words] of Object.entries(TYPE_WORDS)) {
    if (words.some((w) => typeText.includes(w))) mentioned.push(type);
  }

  const districtBoostsFound = {};
  for (const { ids, words } of DISTRICT_WORDS) {
    if (words.some((w) => input.includes(w))) {
      for (const id of ids) districtBoostsFound[id] = 1.18;
    }
  }

  const isShift = SHIFT_WORDS.test(input) || mentioned.length > 0;
  const isSoft = SOFT_WORDS.test(input);
  if (mentioned.length > 0) {
    if (isShift) {
      const fresh = { campus: 1.0, commercial: 1.0, residential: 1.0, logistics: 1.0 };
      for (const t of mentioned) fresh[t] = TYPE_PRIORITY[t] + (mentioned.length === 1 ? 0.15 : 0);
      prefs.weights = fresh;
      prefs.districtBoosts = {};
      actions.push(`偏好更新：${mentioned.map((t) => TYPE_LABEL[t]).join(' + ')}优先`);
      if (mentioned.includes('logistics') && /航空港|机场|航空货运|综保区/.test(input)) prefs.districtBoosts.airport = 1.45;
      if (mentioned.includes('campus') && /龙子湖|郑航|高教/.test(input)) prefs.districtBoosts.longzihu = 1.38;
      for (const [id, val] of Object.entries(districtBoostsFound)) {
        prefs.districtBoosts[id] = Math.max(prefs.districtBoosts[id] ?? 1, val + 0.1);
      }
    } else {
      for (const t of mentioned) prefs.weights[t] = Math.min(1.9, (prefs.weights[t] ?? 1) + 0.2);
      for (const [id, val] of Object.entries(districtBoostsFound)) prefs.districtBoosts[id] = Math.min(1.8, (prefs.districtBoosts[id] ?? 1) + 0.12);
      actions.push(`偏好微调：${mentioned.map((t) => TYPE_LABEL[t]).join(' + ')}关注度上调`);
    }
  }

  if (mentioned.length === 0 && Object.keys(districtBoostsFound).length > 0) {
    if (isShift) prefs.districtBoosts = {};
    for (const [id, val] of Object.entries(districtBoostsFound)) {
      prefs.districtBoosts[id] = Math.max(prefs.districtBoosts[id] ?? 1, isShift ? val + 0.18 : val);
    }
    actions.push(`区域侧重：${Object.keys(districtBoostsFound).map((id) => DISTRICTS_BY_ID[id]?.name ?? id).join('、')}`);
  }

  let mode = prefs.mode;
  if (/回本优先|回本|回收期|盈利优先|利润优先|赚钱|投资回报优先|回报优先|现金回报/.test(input)) mode = 'roi';
  else if (/覆盖优先|覆盖率优先|覆盖更多人|最大覆盖|服务更多|普惠|广泛覆盖|覆盖面优先/.test(input)) mode = 'coverage';
  else if (/均衡|平衡|稳健|综合/.test(input)) mode = 'balanced';
  if (mode !== prefs.mode) {
    actions.push(`决策模式：${MODE_META[prefs.mode].label} → ${MODE_META[mode].label}`);
    prefs.mode = mode;
  }

  const explainOnly = EXPLAIN_WORDS.test(input) && actions.length === 0;
  const understood = actions.length > 0 || explainOnly || mentioned.length > 0;
  const note = clamped ? `预算已按演示范围限制在 ${BUDGET_MIN}–${BUDGET_MAX} 万元。` : '';
  return {
    prefs,
    parsed: {
      budgetChanged: budgetValue !== null && budgetValue !== currentPrefs.budget,
      mentionedTypes: mentioned,
      districtBoosts: districtBoostsFound,
      modeChanged: mode !== currentPrefs.mode,
      isShift,
      isSoft,
      explainOnly,
      understood,
      actions,
      clamped,
      note,
    },
  };
}

function pctDelta(curr, prev) {
  const d = (curr - prev) * 100;
  return `${d >= 0 ? '+' : ''}${d.toFixed(1)} pp`;
}

function numDelta(curr, prev, digits = 1, unit = '') {
  const d = curr - prev;
  return `${d >= 0 ? '+' : ''}${d.toFixed(digits)}${unit}`;
}

function describePreference(prefs) {
  const { labels, boosts, modeLabel } = preferenceLabels(prefs);
  const parts = [];
  if (labels.length) parts.push(labels.join('、'));
  if (boosts.length) parts.push(boosts.join('、'));
  parts.push(modeLabel);
  return parts.join(' · ');
}

export function buildExplanation({ userText, prefs, plan, previous = null, parsed = null }) {
  const isExplain = parsed?.parsed?.explainOnly || /解读|解释|为什么|为何|分析/.test(userText ?? '');
  const prefText = describePreference(prefs);
  const paybackText = plan.payback ? `${plan.payback.toFixed(2)} 年` : '暂不可回本';
  const title = previous && previous.selectedIds.join('|') !== plan.selectedIds.join('|')
    ? `已按 ${prefs.budget} 万元预算重新求解`
    : isExplain
      ? '当前方案解读'
      : plan.count > 0
        ? `已生成 ${prefs.budget} 万元建设方案`
        : '当前预算下暂无可行方案';

  if (plan.count === 0) {
    const lead = `在 ${prefs.budget} 万元预算下，没有任何候选站点的单站投资低于预算，暂时无法形成网络。建议提高预算。`;
    return {
      title,
      lead,
      bullets: [],
      insight: '求解器没有输出“看起来有方案”的假结果，而是如实反馈不可行。',
      footer: '口径：模拟数据 · 静态回收期未计融资、税费与折旧。',
      plain: `${title}\n${lead}`,
    };
  }

  const lead = `${title}：推荐建设 ${plan.count} 座起降站，总投入 ${plan.spent} 万元（预算余量 ${plan.remainingBudget} 万元）。预计服务 ${Math.round(plan.servedRaw)} 单/日、需求覆盖率 ${formatPct(plan.coverage)}，年经营利润 ${plan.annualProfit.toFixed(1)} 万元，静态回收期约 ${paybackText}。`;

  const bullets = [];
  if (previous && previous.selectedIds.join('|') !== plan.selectedIds.join('|')) {
    const removed = previous.stations.filter((s) => !plan.selectedIds.includes(s.id));
    const added = plan.stations.filter((s) => !previous.selectedIds.includes(s.id));
    const retained = plan.stations.filter((s) => previous.selectedIds.includes(s.id));
    const diffParts = [];
    if (removed.length) diffParts.push(`撤出：${removed.map((s) => s.name).join('、')}`);
    if (added.length) diffParts.push(`新增：${added.map((s) => s.name).join('、')}`);
    if (retained.length) diffParts.push(`保留：${retained.map((s) => s.name).join('、')}`);
    if (diffParts.length) bullets.push({ label: '站点变化', text: diffParts.join('；') + '。' });
    bullets.push({
      label: '代价与取舍',
      text: `投入 ${numDelta(plan.spent, previous.spent, 0, ' 万元')}，需求覆盖率 ${pctDelta(plan.coverage, previous.coverage)}，年利润 ${numDelta(plan.annualProfit, previous.annualProfit, 1, ' 万元')}，回收期 ${previous.payback ? numDelta(plan.payback ?? 0, previous.payback, 2, ' 年') : '重新计算'}。${plan.coverage < previous.coverage ? '预算约束下，系统优先保留了边际需求更高的站点。' : '新增投入开始转化为覆盖增量。'}`,
    });
  } else {
    const ranked = [...plan.stations].sort((a, b) => b.marginalRaw - a.marginalRaw);
    for (const s of ranked.slice(0, 5)) {
      const district = DISTRICTS_BY_ID[s.districtId];
      const mono = s.utilization >= 0.985 ? '接近满载' : s.utilization >= 0.78 ? '产能利用充分' : '保留弹性运力';
      const boost = (prefs.districtBoosts?.[s.districtId] ?? 1) > 1.01 ? '，获得区域偏好加成' : '';
      bullets.push({
        label: s.name,
        text: `${district.name} · ${s.land}，投资 ${s.cost} 万元，预计服务 ${Math.round(s.served)} 单/日（${mono}${boost}）；移除它会使全网服务量减少约 ${Math.round(s.marginalRaw)} 单/日。`,
      });
    }
    if (plan.stations.length > 5) {
      const topIds = new Set(ranked.slice(0, 5).map((s) => s.id));
      const rest = plan.stations.filter((s) => !topIds.has(s.id)).map((s) => s.name);
      if (rest.length) bullets.push({ label: '网络补位', text: `${rest.join('、')}承担边缘需求与网络冗余，提升整体服务覆盖。` });
    }
  }

  let insight;
  if (parsed?.parsed?.budgetChanged && previous) {
    insight = '这是预算约束下的主动取舍：不是简单“少建几座”，而是重新比较每座候选站的边际需求、容量与投资效率后，保留更值得先建的网络骨架。';
  } else if (prefs.mode === 'coverage') {
    insight = '当前为“覆盖优先”，求解器更偏向服务更多人口与高校；若更看重回本，可输入“改成回本优先”重新比较。';
  } else if (prefs.mode === 'roi') {
    insight = '当前为“回本优先”，求解器提高利润与资本效率的权重，可能容忍较低的服务覆盖率。';
  } else {
    const minRejected = plan.rejected?.length ? Math.min(...plan.rejected.map((c) => c.cost)) : null;
    if (minRejected && plan.remainingBudget < minRejected) {
      insight = `还有 ${plan.remainingBudget} 万元预算余量，但不足以再建一座候选站（最低 ${minRejected} 万元），因此没有为花完预算而强行加站。`;
    } else {
      insight = `剩余 ${plan.remainingBudget} 万元未继续投入，是因为新增站点带来的边际效用不足以抵消投资回报下降；系统不追求“把预算花完”。`;
    }
  }

  const footer = `测算口径：模拟需求 2,750 单/日 · 单均收入 ${plan.revenuePerOrder.toFixed(1)} 元 · 单均变动成本 ${ECONOMICS.variableCostPerOrder} 元 · 单站年固定运营成本 ${ECONOMICS.fixedOpexPerStation} 万元 · 静态回收期。`;
  const plain = `${lead}\n\n${bullets.map((b) => `• ${b.label}：${b.text}`).join('\n')}\n\n${insight}\n${footer}`;
  return { title, lead, bullets, insight, footer, plain };
}

export function buildRejectedResponse(text) {
  const clean = String(text).trim();
  const short = clean.length > 48 ? `${clean.slice(0, 48)}…` : clean;
  return {
    title: '我还没有完全理解这条指令',
    lead: `“${short}”里没有识别到预算、客群偏好、区域侧重或决策模式。`,
    bullets: [
      { label: '试试这样问', text: '“预算降到 300 万” / “更重视航空港物流” / “改成回本优先” / “解读当前方案”' },
    ],
    insight: '当前方案保持不变。你也可以直接拖动左侧预算滑块，地图与指标会同步重算。',
    footer: '提示：所有计算都在本地完成，不依赖网络。',
    plain: '',
  };
}
