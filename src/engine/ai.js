// AirGrid Copilot 的云端 LLM 增强层。
// 默认自动轮询数个免密钥匿名 LLM 网关（OVHcloud AI Endpoints → LLM7 → Kilo）；
// 受限或断网时静默降级到本地语义引擎，绝不阻塞主流程。
// 也可在「AI 设置」里配置任意 OpenAI 兼容接口（Key 只保存在本机浏览器 localStorage）。
import { DISTRICTS_BY_ID, ECONOMICS } from './scenario.js';

const CONFIG_KEY = 'airgrid_ai_config_v1';

const AUTO_PROVIDERS = [
  {
    id: 'ovh-mistral', label: 'Mistral Small 3.2',
    endpoint: 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions',
    model: 'Mistral-Small-3.2-24B-Instruct-2506', timeoutMs: 8000, extra: { max_tokens: 260, temperature: 0.3 },
  },
  {
    id: 'ovh-llama', label: 'Llama 3.3 70B',
    endpoint: 'https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions',
    model: 'Meta-Llama-3_3-70B-Instruct', timeoutMs: 8000, extra: { max_tokens: 260, temperature: 0.3 },
  },
  {
    id: 'kilo-nano', label: 'Nemotron Nano @ Kilo',
    endpoint: 'https://api.kilo.ai/api/gateway/chat/completions',
    model: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free', timeoutMs: 23000, extra: { max_tokens: 1600, temperature: 0.2 },
  },
];

export function getAIConfig() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONFIG_KEY) || '{}');
    return {
      provider: saved.provider || 'auto',
      endpoint: saved.endpoint || 'https://api.deepseek.com/v1/chat/completions',
      model: saved.model || 'deepseek-chat',
      apiKey: saved.apiKey || '',
    };
  } catch {
    return { provider: 'auto', endpoint: 'https://api.deepseek.com/v1/chat/completions', model: 'deepseek-chat', apiKey: '' };
  }
}

export function saveAIConfig(config) {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

function factsPacket(prefs, plan) {
  return {
    scenario: '郑州低空经济基础设施选址（全部为模拟数据，非真实市场预测）',
    budgetWan: prefs.budget,
    spentWan: plan.spent,
    remainingWan: plan.remainingBudget,
    mode: plan.modeMeta?.label,
    stations: plan.stations.map((s) => ({
      name: s.name,
      district: DISTRICTS_BY_ID[s.districtId]?.name,
      costWan: s.cost,
      servedPerDay: Math.round(s.served),
      marginalRawPerDay: Math.round(s.marginalRaw),
      capacity: s.capacity,
      radiusKm: s.radius,
    })),
    servedOrdersPerDay: Math.round(plan.servedRaw),
    totalDemandPerDay: 2750,
    demandCoveragePct: Number((plan.coverage * 100).toFixed(1)),
    annualProfitWan: Number(plan.annualProfit.toFixed(1)),
    paybackYears: plan.payback ? Number(plan.payback.toFixed(2)) : null,
    stationCount: plan.count,
    budgetUtilizationPct: Number(((plan.spent / prefs.budget) * 100).toFixed(1)),
    annualizedRoiPct: Number((plan.roi * 100).toFixed(1)),
    contributionMarginPerOrderYuan: Number((ECONOMICS.revenuePerOrder - ECONOMICS.variableCostPerOrder).toFixed(1)),
    assumptions: {
      revenuePerOrderYuan: ECONOMICS.revenuePerOrder,
      variableCostPerOrderYuan: ECONOMICS.variableCostPerOrder,
      fixedOpexPerStationWanPerYear: ECONOMICS.fixedOpexPerStation,
    },
  };
}

function cleanText(s) {
  return String(s ?? '').replace(/^#+\s*/gm, '').replace(/\*\*/g, '').replace(/^["“]|["”]$/g, '').trim();
}

// 只允许出现事实包中已有的数字（或其四舍五入到 0.1 / 0.01 的写法）。
// 拦截“116.4 万元被写成 1.16 亿元”一类的量级/单位幻觉；校验失败则尝试下一个模型。
function allowedNumbersFromFacts(facts) {
  const numbers = new Set();
  const add = (n) => {
    if (typeof n !== 'number' || !Number.isFinite(n)) return;
    numbers.add(Math.abs(n).toFixed(4));
    numbers.add(Math.abs(Math.round(n * 10) / 10).toFixed(4));
    numbers.add(Math.abs(Math.round(n * 100) / 100).toFixed(4));
  };
  const walk = (v) => {
    if (typeof v === 'number') add(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.values(v).forEach(walk);
  };
  walk(facts);
  return numbers;
}

function unsupportedNumbers(text, facts) {
  const normalized = String(text).replace(/(\d),(?=\d{3}(\D|$))/g, '$1');
  const tokens = normalized.match(/\d+(?:\.\d+)?/g) ?? [];
  const allowed = allowedNumbersFromFacts(facts);
  const bad = [];
  for (const token of tokens) {
    const v = Number(token);
    if (!Number.isFinite(v)) continue;
    const variants = [v, Math.round(v * 10) / 10, Math.round(v * 100) / 100];
    if (!variants.some((x) => allowed.has(Math.abs(x).toFixed(4)))) bad.push(token);
  }
  return [...new Set(bad)];
}

export async function requestDeepInsight(prefs, plan) {
  const cfg = getAIConfig();
  if (cfg.provider === 'off' || !plan?.stations?.length) return { text: null, reason: 'off' };

  const facts = factsPacket(prefs, plan);
  const messages = [
    {
      role: 'system',
      content: '你是 AirGrid 的低空经济投资决策顾问。只能原样引用用户给出的事实包中的数字、单位与站点，严禁编造、估算、换算单位或新增任何数字、站点、政策结论（例如 116.4 万元不得写成 1.16 亿元）。订单量的单位是“单/日”不是“人次”；paybackYears 是“静态回收期”，不要称为回报率。用简体中文写一段 100 字以内的“深度解读”：先指出方案最值得强调的结构性判断（选址逻辑、预算取舍或回报特征），再提醒一条最关键的敏感性风险。不要使用 Markdown、标题、列表或“作为AI”等套话。',
    },
    { role: 'user', content: `事实包（JSON）：\n${JSON.stringify(facts)}\n\n请给出一段面向评委与投资决策者的深度解读，必须与本地计算结果一致。` },
  ];

  const custom = cfg.provider === 'custom' && cfg.apiKey.trim();
  const providers = custom
    ? [{
        id: 'custom', label: cfg.model.trim() || '自定义 LLM', endpoint: cfg.endpoint.trim(),
        model: cfg.model.trim() || 'deepseek-chat', extra: { max_tokens: 420, temperature: 0.3 }, apiKey: cfg.apiKey.trim(),
      }]
    : AUTO_PROVIDERS;

  let lastReason = 'unavailable';
  for (const p of providers) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), custom ? 22000 : (p.timeoutMs ?? 9000));
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (p.apiKey) headers.Authorization = `Bearer ${p.apiKey}`;
      const res = await fetch(p.endpoint, {
        method: 'POST', headers, signal: controller.signal,
        body: JSON.stringify({ model: p.model, messages, ...p.extra }),
      });
      if (!res.ok) { lastReason = `http_${res.status}`; continue; }
      const data = await res.json();
      let raw = data?.choices?.[0]?.message?.content ?? data?.choices?.[0]?.text ?? data?.text ?? '';
      if (Array.isArray(raw)) raw = raw.map((part) => part?.text ?? '').join('');
      const text = cleanText(raw)
        .replace(/(\d[\d,]*(?:\.\d+)?)\s*人次/g, '$1 单/日')
        .replace(/回报率\s*(\d+(?:\.\d+)?)\s*年/g, '静态回收期 $1 年');
      if (!text) { lastReason = 'empty_content'; continue; }
      const badNumbers = unsupportedNumbers(text, facts);
      if (badNumbers.length) { lastReason = `numeric_guard:${badNumbers.slice(0, 3).join(',')}`; continue; }
      return { text, model: p.label, anonymous: !custom, provider: p.id };
    } catch (err) {
      lastReason = err?.name === 'AbortError' ? 'timeout' : 'network';
    } finally {
      clearTimeout(timer);
    }
  }
  return { text: null, reason: lastReason };
}

// 给 Markdown/HTML 报告用的纯文本版本（若云端不可用返回空字符串）。
export async function requestReportSummary(prefs, plan) {
  const r = await requestDeepInsight(prefs, plan);
  return r.text || '';
}
