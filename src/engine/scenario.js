// AirGrid 模拟情景数据 —— 所有数值均为比赛演示构造的模拟数据，不代表真实市场调研、测绘或运营结果。

export const DATA_VERSION = 'SIM-ZZ-2026.12.20';

export const DEMAND_TYPES = [
  { id: 'campus', label: '高校', color: '#55e9ff' },
  { id: 'commercial', label: '商业', color: '#ffcf6e' },
  { id: 'residential', label: '居住', color: '#8aa8ff' },
  { id: 'logistics', label: '物流', color: '#42f5b3' },
];

export const ECONOMICS = {
  revenuePerOrder: 11.5,       // 元 / 单：向商户收取的低空即时配送服务费
  variableCostPerOrder: 5.2,   // 元 / 单：能源、电池折旧、维护等变动成本
  fixedOpexPerStation: 28,     // 万元 / 站 / 年：远程飞手、场地、保险、固定运维
  daysPerYear: 365,
  constructionShare: 0.60,     // 建安与起降设施
  equipmentShare: 0.24,        // 无人机、充换电与通信监视
  reserveShare: 0.16,          // 运营准备金与不可预见费
};

export const ECONOMICS_LABELS = [
  ['revenuePerOrder', '单均服务收入', 11.5, '元/单'],
  ['variableCostPerOrder', '单均变动成本', 5.2, '元/单'],
  ['fixedOpexPerStation', '单站年固定运营成本', 28, '万元/站/年'],
];

export const DEFAULT_PROMPT =
  '我计划投资 500 万元，在郑州建设低空物流服务网络，主要面向高校和商业区，请帮我制定一份建设方案。';

export const DEFAULT_PREFERENCES = {
  budget: 500,
  weights: { campus: 1.7, commercial: 1.45, residential: 1.0, logistics: 1.0 },
  districtBoosts: {},
  mode: 'balanced',
};

export const MODE_META = {
  balanced: { label: '均衡决策', short: '均衡', desc: '兼顾需求覆盖与投资回报', coverage: 0.64, profit: 0.36 },
  coverage: { label: '覆盖优先', short: '覆盖', desc: '最大化加权服务需求覆盖', coverage: 1.0, profit: 0.0 },
  roi: { label: '回本优先', short: '回本', desc: '最大化年度经营利润与资本效率', coverage: 0.18, profit: 0.82 },
};

export const DISTRICTS = [
  {
    id: 'erqi', name: '二七老城', en: 'ERQI', x: -1.8, z: 0.6, sigma: 3.4, orders: 470,
    mix: { campus: 0.05, commercial: 0.43, residential: 0.42, logistics: 0.10 },
    blurb: '高密度居住与传统商圈',
  },
  {
    id: 'cbd', name: '郑东CBD', en: 'CBD', x: 7.2, z: -2.0, sigma: 3.0, orders: 390,
    mix: { campus: 0.04, commercial: 0.62, residential: 0.21, logistics: 0.13 },
    blurb: '总部经济与高时效商务需求',
  },
  {
    id: 'beilonghu', name: '北龙湖', en: 'BEILONGHU', x: 6.2, z: -7.6, sigma: 2.7, orders: 205,
    mix: { campus: 0.02, commercial: 0.48, residential: 0.43, logistics: 0.07 },
    blurb: '金融岛与高品质居住区',
  },
  {
    id: 'eaststation', name: '郑州东站', en: 'EAST HUB', x: 9.2, z: 0.3, sigma: 2.9, orders: 315,
    mix: { campus: 0.05, commercial: 0.32, residential: 0.25, logistics: 0.38 },
    blurb: '米字型高铁枢纽与商务流量',
  },
  {
    id: 'longzihu', name: '龙子湖高校园区', en: 'LONGZIHU', x: 12.4, z: -5.0, sigma: 3.1, orders: 430,
    mix: { campus: 0.60, commercial: 0.15, residential: 0.20, logistics: 0.05 },
    blurb: '高校组团，郑航龙子湖校区所在地',
  },
  {
    id: 'jingkai', name: '经开智造城', en: 'JINGKAI', x: 10.4, z: 4.6, sigma: 3.0, orders: 255,
    mix: { campus: 0.15, commercial: 0.14, residential: 0.34, logistics: 0.37 },
    blurb: '智能制造、产业社区与物流园区',
  },
  {
    id: 'binhe', name: '滨河国际新城', en: 'BINHE', x: 9.0, z: 8.0, sigma: 2.7, orders: 225,
    mix: { campus: 0.10, commercial: 0.27, residential: 0.47, logistics: 0.16 },
    blurb: '新兴居住与商业配套',
  },
  {
    id: 'airport', name: '郑州航空港', en: 'AIRPORT ZONE', x: 21.0, z: 22.2, sigma: 4.6, orders: 460,
    mix: { campus: 0.06, commercial: 0.14, residential: 0.23, logistics: 0.57 },
    blurb: '国际航空货运枢纽与物流产业集群',
  },
];

export const DISTRICTS_BY_ID = Object.fromEntries(DISTRICTS.map((d) => [d.id, d]));

export const CANDIDATES = [
  // 二七老城
  { id: 'erqi', name: '二七广场站', districtId: 'erqi', x: -1.6, z: 0.2, cost: 78, capacity: 195, radius: 3.3, land: '商圈复合' },
  { id: 'yixueyuan', name: '医学院站', districtId: 'erqi', x: -4.6, z: 1.8, cost: 64, capacity: 155, radius: 3.1, land: '社区医疗' },
  { id: 'zijingshan', name: '紫荆山南站', districtId: 'erqi', x: 0.6, z: 2.4, cost: 70, capacity: 170, radius: 3.1, land: '城市综合' },
  { id: 'longhai', name: '陇海路站', districtId: 'erqi', x: -2.6, z: 4.4, cost: 60, capacity: 145, radius: 3.0, land: '社区站点' },
  // 郑东 CBD
  { id: 'qianxi', name: '千玺广场站', districtId: 'cbd', x: 7.4, z: -2.1, cost: 92, capacity: 225, radius: 3.5, land: '超高层改造' },
  { id: 'huizhan', name: '会展中心站', districtId: 'cbd', x: 6.0, z: -0.6, cost: 82, capacity: 195, radius: 3.3, land: '会展商圈' },
  { id: 'nongye', name: '农业东路站', districtId: 'cbd', x: 5.2, z: -3.4, cost: 70, capacity: 165, radius: 3.1, land: '商务街区' },
  { id: 'minsheng', name: '民生路社区站', districtId: 'cbd', x: 8.8, z: -3.8, cost: 60, capacity: 140, radius: 2.9, land: '社区嵌入式' },
  // 北龙湖
  { id: 'jinrongdao', name: '金融岛站', districtId: 'beilonghu', x: 6.1, z: -7.4, cost: 88, capacity: 190, radius: 3.4, land: '岛上综合' },
  { id: 'longhu', name: '龙湖公园站', districtId: 'beilonghu', x: 4.4, z: -6.0, cost: 64, capacity: 150, radius: 3.0, land: '公园绿地' },
  { id: 'longyuan', name: '龙源路站', districtId: 'beilonghu', x: 8.0, z: -8.4, cost: 68, capacity: 155, radius: 3.0, land: '居住区配套' },
  // 郑州东站
  { id: 'easthub', name: '郑州东站站', districtId: 'eaststation', x: 9.4, z: 0.0, cost: 90, capacity: 235, radius: 3.7, land: '枢纽屋顶' },
  { id: 'shangding', name: '商鼎路站', districtId: 'eaststation', x: 10.8, z: -0.8, cost: 68, capacity: 160, radius: 3.1, land: '商办配套' },
  { id: 'xinyi', name: '心怡路站', districtId: 'eaststation', x: 8.2, z: 2.0, cost: 62, capacity: 150, radius: 3.0, land: '社区站点' },
  // 龙子湖高校园区
  { id: 'zua', name: '郑航龙子湖站', districtId: 'longzihu', x: 11.8, z: -5.3, cost: 58, capacity: 180, radius: 3.3, land: '校园共享起降点' },
  { id: 'longzihu', name: '龙子湖高教站', districtId: 'longzihu', x: 13.6, z: -4.0, cost: 70, capacity: 190, radius: 3.3, land: '高校组团' },
  { id: 'pingan', name: '平安大道站', districtId: 'longzihu', x: 11.2, z: -3.0, cost: 62, capacity: 150, radius: 3.0, land: '校园商业配套' },
  { id: 'jicheng', name: '祭城社区站', districtId: 'longzihu', x: 11.0, z: -1.2, cost: 56, capacity: 135, radius: 2.8, land: '社区站点' },
  // 经开 / 滨河
  { id: 'jingkai', name: '经开中心站', districtId: 'jingkai', x: 10.8, z: 4.8, cost: 70, capacity: 170, radius: 3.2, land: '产城综合' },
  { id: 'hanghai', name: '航海东路站', districtId: 'jingkai', x: 12.4, z: 3.6, cost: 62, capacity: 150, radius: 3.0, land: '产业社区' },
  { id: 'wuliu', name: '经开物流站', districtId: 'jingkai', x: 12.2, z: 6.4, cost: 76, capacity: 185, radius: 3.4, land: '物流园区' },
  { id: 'binhe', name: '滨河国际站', districtId: 'binhe', x: 8.8, z: 7.4, cost: 66, capacity: 155, radius: 3.1, land: '新城综合' },
  // 郑州航空港
  { id: 'airporthub', name: '航空港枢纽站', districtId: 'airport', x: 20.6, z: 21.6, cost: 94, capacity: 265, radius: 4.9, land: '空铁联运枢纽' },
  { id: 'zongbao', name: '新郑综保区站', districtId: 'airport', x: 22.6, z: 23.8, cost: 86, capacity: 240, radius: 4.7, land: '保税物流' },
  { id: 'beihuoyun', name: '北货运区站', districtId: 'airport', x: 18.6, z: 19.8, cost: 84, capacity: 230, radius: 4.5, land: '航空货运' },
  { id: 'shuanghehu', name: '双鹤湖科创站', districtId: 'airport', x: 20.2, z: 26.4, cost: 72, capacity: 180, radius: 4.0, land: '科创社区' },
  { id: 'yuanboyuan', name: '园博园社区站', districtId: 'airport', x: 25.0, z: 25.0, cost: 62, capacity: 140, radius: 3.8, land: '文旅社区' },
];

export const CANDIDATES_BY_ID = Object.fromEntries(CANDIDATES.map((c) => [c.id, c]));

export const MAP_BOUNDS = { minX: -15, maxX: 28.5, minZ: -15.5, maxZ: 31 };
export const GRID_STEP = 1.25;

function gaussian(dx, dz, sigma) {
  return Math.exp(-(dx * dx + dz * dz) / (2 * sigma * sigma));
}

/**
 * 由 8 个功能区的高斯核合成 1.25 km 网格的需求热力。
 * 每个功能区的模拟日订单总量严格等于 DISTRICTS.orders，总需求 2,750 单/日。
 */
export function buildDemandCells() {
  const { minX, maxX, minZ, maxZ } = MAP_BOUNDS;
  const xs = [];
  const zs = [];
  for (let x = minX; x <= maxX + 1e-6; x += GRID_STEP) xs.push(x);
  for (let z = minZ; z <= maxZ + 1e-6; z += GRID_STEP) zs.push(z);

  const raw = DISTRICTS.map((d) => {
    const entries = [];
    let sum = 0;
    for (const x of xs) {
      for (const z of zs) {
        const g = gaussian(x - d.x, z - d.z, d.sigma);
        if (g > 0.018) {
          entries.push({ x, z, g });
          sum += g;
        }
      }
    }
    return { d, entries, sum, contribution: new Float64Array(xs.length * zs.length) };
  });

  const cellsByKey = new Map();
  raw.forEach(({ d, entries, sum }) => {
    for (const e of entries) {
      const xi = Math.round((e.x - minX) / GRID_STEP);
      const zi = Math.round((e.z - minZ) / GRID_STEP);
      const key = xi * 1000 + zi;
      if (!cellsByKey.has(key)) cellsByKey.set(key, { x: e.x, z: e.z, demand: 0, contrib: {}, dominant: d.id });
      const cell = cellsByKey.get(key);
      const amount = (d.orders * e.g) / sum;
      cell.demand += amount;
      cell.contrib[d.id] = amount;
    }
  });

  const cells = [...cellsByKey.values()];
  let total = 0;
  for (const cell of cells) {
    total += cell.demand;
    const mix = { campus: 0, commercial: 0, residential: 0, logistics: 0 };
    let dominantId = 'erqi';
    let dominantAmount = -1;
    for (const [id, amount] of Object.entries(cell.contrib)) {
      const d = DISTRICTS_BY_ID[id];
      if (amount > dominantAmount) {
        dominantAmount = amount;
        dominantId = id;
      }
      for (const k of Object.keys(mix)) mix[k] += (amount / cell.demand) * d.mix[k];
    }
    cell.mix = mix;
    cell.districtId = dominantId;
    cell.dominant = DEMAND_TYPES.reduce((a, b) => (mix[a.id] >= mix[b.id] ? a : b)).id;
    cell.demand = Math.round(cell.demand * 100) / 100;
    delete cell.contrib;
  }
  cells.sort((a, b) => b.demand - a.demand);
  return { cells, total: cells.reduce((s, c) => s + c.demand, 0), xs: xs.length, zs: zs.length, step: GRID_STEP };
}

export const DEMAND_GRID = buildDemandCells();

export function weightedCellValue(cell, prefs) {
  let w = 0;
  for (const t of DEMAND_TYPES) w += (cell.mix[t.id] || 0) * (prefs.weights?.[t.id] ?? 1);
  if (prefs.districtBoosts) {
    const boost = prefs.districtBoosts[cell.districtId] ?? 1;
    w *= boost;
  }
  return w;
}

export function formatWan(value, digits = 0) {
  return `${Number(value).toFixed(digits)}`;
}

export function formatPct(value, digits = 1) {
  return `${(value * 100).toFixed(digits)}%`;
}
