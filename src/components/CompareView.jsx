import React, { useId } from 'react';
import {
  Activity, ArrowRight, BarChart3, Building2, Clock, Info, Layers, ShieldCheck, Sparkles, Target, TrendingUp, Wallet,
} from 'lucide-react';
import { DISTRICTS_BY_ID, ECONOMICS, formatPct } from '../engine/scenario.js';

function FrontierChart({ frontier, currentBudget }) {
  const gid = useId().replace(/:/g, '');
  const W = 700, H = 286;
  const m = { l: 46, r: 54, t: 28, b: 38 };
  const iw = W - m.l - m.r, ih = H - m.t - m.b;
  const minB = frontier[0].budget, maxB = frontier[frontier.length - 1].budget;
  const maxCov = Math.max(60, Math.ceil(Math.max(...frontier.map((p) => p.coverage * 100)) / 10) * 10 + 5);
  const validPay = frontier.map((p) => p.payback).filter((x) => Number.isFinite(x));
  const maxPay = Math.max(6, Math.ceil(Math.max(...validPay, 0) + 0.6));
  const x = (b) => m.l + ((b - minB) / (maxB - minB)) * iw;
  const yCov = (v) => m.t + ih - (v / maxCov) * ih;
  const yPay = (v) => m.t + ih - (v / maxPay) * ih;

  const covPoints = frontier.map((p) => [x(p.budget), yCov(p.coverage * 100)]);
  const payPoints = frontier.map((p) => [x(p.budget), yPay(Math.min(maxPay, p.payback ?? maxPay))]);
  const linePath = (pts) => pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`).join(' ');
  const areaPath = `${linePath(covPoints)} L ${covPoints[covPoints.length - 1][0].toFixed(1)} ${m.t + ih} L ${covPoints[0][0].toFixed(1)} ${m.t + ih} Z`;
  const yTicks = 4;
  const cur = frontier.reduce((a, b) => (Math.abs(b.budget - currentBudget) < Math.abs(a.budget - currentBudget) ? b : a), frontier[0]);
  const cx = x(cur.budget);
  const covY = yCov(cur.coverage * 100);
  const payY = yPay(Math.min(maxPay, cur.payback ?? maxPay));

  return (
    <svg className="frontier-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="预算—覆盖前沿与回收期曲线">
      <defs>
        <linearGradient id={`cov-${gid}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#36efd1" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#36efd1" stopOpacity="0.015" />
        </linearGradient>
        <linearGradient id={`line-${gid}`} x1="0" x2="1">
          <stop offset="0%" stopColor="#1b9fae" />
          <stop offset="100%" stopColor="#61ffe3" />
        </linearGradient>
      </defs>
      {Array.from({ length: yTicks + 1 }).map((_, i) => {
        const yy = m.t + (ih * i) / yTicks;
        return (
          <g key={i}>
            <line x1={m.l} x2={m.l + iw} y1={yy} y2={yy} stroke="#1c3b4a" strokeWidth="1" strokeDasharray={i === yTicks ? '0' : '3 6'} />
            <text x={m.l - 10} y={yy + 4} textAnchor="end" className="chart-tick">{Math.round(maxCov * (1 - i / yTicks))}%</text>
            <text x={m.l + iw + 10} y={yy + 4} textAnchor="start" className="chart-tick pay">{((maxPay * (1 - i / yTicks))).toFixed(1)}年</text>
          </g>
        );
      })}
      {frontier.filter((p) => p.budget % 100 === 0 || p.budget === 250).map((p) => (
        <text key={p.budget} x={x(p.budget)} y={H - 12} textAnchor="middle" className="chart-tick">{p.budget}{p.budget === 800 ? '万' : ''}</text>
      ))}
      <path d={areaPath} fill={`url(#cov-${gid})`} />
      <path d={linePath(covPoints)} fill="none" stroke={`url(#line-${gid})`} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d={linePath(payPoints)} fill="none" stroke="#ffc768" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 0" opacity="0.9" />
      {frontier.map((p) => (
        <g key={p.budget}>
          <circle cx={x(p.budget)} cy={yCov(p.coverage * 100)} r="3.1" fill="#06161e" stroke="#4ff3d9" strokeWidth="1.8"><title>{`${p.budget}万：覆盖 ${formatPct(p.coverage)}，${p.count} 站`}</title></circle>
          <circle cx={x(p.budget)} cy={yPay(Math.min(maxPay, p.payback ?? maxPay))} r="2.7" fill="#06161e" stroke="#ffc768" strokeWidth="1.5"><title>{`${p.budget}万：静态回收期 ${p.payback?.toFixed(2) ?? '—'} 年`}</title></circle>
        </g>
      ))}
      <line x1={cx} x2={cx} y1={m.t} y2={m.t + ih} stroke="#d8fff8" strokeWidth="1" strokeDasharray="4 5" opacity="0.5" />
      <circle cx={cx} cy={covY} r="7" fill="#44f5d8" fillOpacity="0.14" />
      <circle cx={cx} cy={covY} r="4.2" fill="#6bffe6" stroke="#e8fffb" strokeWidth="1.4" />
      <circle cx={cx} cy={payY} r="4.2" fill="#ffc768" stroke="#fff3da" strokeWidth="1.3" />
      <g transform={`translate(${Math.min(W - 170, Math.max(m.l + 6, cx - 70))}, ${m.t + 4})`}>
        <rect width="138" height="24" rx="6" fill="#0b202b" stroke="#2a5b6b" />
        <text x="69" y="16" textAnchor="middle" className="chart-highlight">当前 {cur.budget} 万 · {cur.count} 站</text>
      </g>
      <g transform={`translate(${m.l + 14}, ${covY - 13})`} className="chart-callout">
        <rect x="-4" y="-14" width="98" height="21" rx="5" fill="#062028" stroke="#1d8d8c" opacity="0.95" />
        <text x="45" y="1" textAnchor="middle">覆盖 {formatPct(cur.coverage)}</text>
      </g>
    </svg>
  );
}

function payColor(payback) {
  if (payback == null) return { bg: 'rgba(213, 74, 82, .26)', border: 'rgba(255,102,115,.45)', text: '#ffb3ba' };
  if (payback <= 3.8) return { bg: 'rgba(27, 181, 150, .34)', border: 'rgba(71,244,213,.55)', text: '#c9fff5' };
  if (payback <= 4.6) return { bg: 'rgba(24, 138, 150, .3)', border: 'rgba(62,203,216,.46)', text: '#c4f5fb' };
  if (payback <= 5.6) return { bg: 'rgba(187, 148, 48, .28)', border: 'rgba(255,203,102,.48)', text: '#ffe4ad' };
  if (payback <= 7.0) return { bg: 'rgba(190, 105, 45, .3)', border: 'rgba(255,158,92,.5)', text: '#ffd3b0' };
  return { bg: 'rgba(172, 62, 66, .34)', border: 'rgba(255,112,116,.52)', text: '#ffc0c3' };
}

function SensitivityHeatmap({ sensitivity }) {
  const dfLabels = ['−20%', '−10%', '基准', '+10%', '+20%'];
  return (
    <div className="heatmap-wrap">
      <div className="heatmap-grid" style={{ gridTemplateColumns: `86px repeat(${sensitivity.revenues.length}, minmax(0,1fr))` }}>
        <div className="heat-corner">订单密度<span>↓ / 收入 →</span></div>
        {sensitivity.revenues.map((r) => <div className="heat-col-head" key={r}>{r.toFixed(2)}<small>元/单</small></div>)}
        {sensitivity.cells.map((row, ri) => (
          <React.Fragment key={ri}>
            <div className={`heat-row-head${ri === 2 ? ' base' : ''}`}>{dfLabels[ri]}<small>{Math.round(2750 * sensitivity.demandFactors[ri]).toLocaleString()} 单/日</small></div>
            {row.map((cell, ci) => {
              const c = payColor(cell.payback);
              const base = ri === 2 && ci === 2;
              return (
                <div key={ci} className={`heat-cell${base ? ' base' : ''}`} style={{ background: c.bg, borderColor: base ? '#fff0b8' : c.border, color: c.text }} title={`${dfLabels[ri]}需求 · ${cell.revenue.toFixed(2)}元/单：年利润 ${cell.profit.toFixed(1)}万，回收期 ${cell.payback?.toFixed(2) ?? '不可回本'} 年`}>
                  <b>{cell.payback == null ? '—' : cell.payback.toFixed(1)}</b>
                  <small>{base ? '基准' : '年'}</small>
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
      <div className="heat-legend"><span>回本更快</span><i className="lg fast" /><i className="lg mid" /><i className="lg slow" /><i className="lg risk" /><span>回本更慢 / 亏损</span></div>
    </div>
  );
}

export default function CompareView({ prefs, plan, frontier, sensitivity, scenarios, onRunPrompt }) {
  return (
    <div className="compare-view panel-scroll">
      <div className="compare-title-row">
        <div>
          <div className="section-kicker">INVESTMENT INTELLIGENCE · 投资洞察</div>
          <h1>方案对比与决策边界</h1>
          <p>同一套需求与偏好下，预算如何改变选址结构？哪些假设最影响回本？</p>
        </div>
        <div className="compare-summary-pills">
          <span><Target size={13} /> {prefs.budget} 万元预算</span>
          <span><Building2 size={13} /> {plan.count} 座推荐站点</span>
          <span><TrendingUp size={13} /> {formatPct(plan.coverage)} 覆盖率</span>
        </div>
      </div>

      <div className="scenario-cards">
        {scenarios.map((s, i) => {
          const active = s.budget === prefs.budget;
          return (
            <div key={s.budget} className={`scenario-card${active ? ' active' : ''}`} style={{ '--idx': i }}>
              <div className="scenario-card-top">
                <div className="scenario-budget"><Wallet size={15} /> {s.budget} 万元</div>
                {active ? <span className="current-badge">当前方案</span> : <span className="scenario-label">{s.budget <= 300 ? '紧凑型' : s.budget >= 800 ? '扩展型' : '标准型'}</span>}
              </div>
              <div className="scenario-main">
                <div className="scenario-big"><span>{s.count}</span><small>座起降站</small></div>
                <div className="scenario-side">
                  <span>覆盖率 <b>{formatPct(s.coverage)}</b></span>
                  <span>静态回收期 <b>{s.payback?.toFixed(2) ?? '—'} 年</b></span>
                </div>
              </div>
              <div className="scenario-mini-bars">
                <div><span>预算使用</span><div><i style={{ width: `${(s.spent / s.budget) * 100}%` }} /></div><b>{s.spent}/{s.budget}</b></div>
                <div><span>年经营利润</span><div><i className="profit" style={{ width: `${Math.min(100, Math.max(4, (s.annualProfit / 160) * 100))}%` }} /></div><b>{s.annualProfit.toFixed(1)} 万</b></div>
              </div>
              <div className="scenario-sites">{s.stations.slice(0, 4).map((st) => st.name).join(' · ')}{s.stations.length > 4 ? ` 等 ${s.stations.length} 座` : ''}</div>
              <button className={`scenario-btn${active ? ' active' : ''}`} disabled={active} onClick={() => onRunPrompt(`把预算调整到 ${s.budget} 万元`)}>
                {active ? '正在查看此预算' : <>切换到 {s.budget} 万方案 <ArrowRight size={14} /></>}
              </button>
            </div>
          );
        })}
      </div>

      <div className="compare-grid">
        <section className="insight-card frontier-card">
          <div className="card-head">
            <div>
              <div className="card-title"><BarChart3 size={16} /> 投资—覆盖前沿</div>
              <div className="card-desc">沿预算轴重新求解 · 预算越高覆盖率越高，但边际收益递减、回收期逐步拉长</div>
            </div>
            <div className="chart-legend"><span><i className="teal" />需求覆盖率</span><span><i className="amber" />静态回收期</span></div>
          </div>
          <FrontierChart frontier={frontier} currentBudget={prefs.budget} />
        </section>

        <section className="insight-card sensitivity-card">
          <div className="card-head">
            <div>
              <div className="card-title"><Activity size={16} /> 敏感性分析 · 静态回收期（年）</div>
              <div className="card-desc">固定当前推荐站点组合，仅改变订单密度与单均服务收入</div>
            </div>
          </div>
          <SensitivityHeatmap sensitivity={sensitivity} />
          <div className="sensitivity-note"><Info size={13} /> 基准情景：需求 2,750 单/日、单均收入 11.5 元、单均变动成本 5.2 元、单站年固定运营成本 28 万元。</div>
        </section>
      </div>

      <div className="compare-bottom-grid">
        <section className="insight-card stations-table-card">
          <div className="card-head">
            <div>
              <div className="card-title"><Layers size={16} /> 推荐站点明细 <span className="table-budget">预算 {prefs.budget} 万 · {plan.modeMeta.label}</span></div>
              <div className="card-desc">边际贡献 = 从当前网络中移除该站后，全网服务订单的减少量；用于解释“为什么是它”</div>
            </div>
          </div>
          <div className="table-scroll">
            <table className="stations-table">
              <thead>
                <tr><th>#</th><th>站点名称</th><th>所属功能区</th><th>类型</th><th>投资 / 万</th><th>设计产能</th><th>预计服务</th><th>利用率</th><th>边际贡献</th></tr>
              </thead>
              <tbody>
                {plan.stations.map((s, i) => (
                  <tr key={s.id}>
                    <td className="idx-cell">{String(i + 1).padStart(2, '0')}</td>
                    <td><div className="tbl-station"><span className="tbl-dot" /><b>{s.name}</b></div></td>
                    <td>{DISTRICTS_BY_ID[s.districtId]?.name}</td>
                    <td><span className="land-tag">{s.land}</span></td>
                    <td className="num-cell">{s.cost}</td>
                    <td className="num-cell">{s.capacity} 单/日</td>
                    <td className="num-cell strong">{Math.round(s.served)} 单/日</td>
                    <td><div className="util-cell"><div><i style={{ width: `${Math.min(100, s.utilization * 100)}%` }} /></div><span>{Math.round(s.utilization * 100)}%</span></div></td>
                    <td className="num-cell">{Math.round(s.marginalRaw)} 单/日</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="insight-card assumptions-card">
          <div className="card-head">
            <div>
              <div className="card-title"><ShieldCheck size={16} /> 模型口径与边界</div>
              <div className="card-desc">全部为演示模拟数据 · 可解释、可复核</div>
            </div>
          </div>
          <div className="assumption-list">
            <div><span>需求面</span><b>8 个功能区 · 2,750 单/日</b><i>高斯核合成 · 701 个 1.25 km 网格</i></div>
            <div><span>供给面</span><b>27 个候选站点</b><i>单站投资 56–94 万 · 产能 135–265 单/日 · 半径 2.8–4.9 km</i></div>
            <div><span>财务口径</span><b>单均贡献 { (ECONOMICS.revenuePerOrder - ECONOMICS.variableCostPerOrder).toFixed(1) } 元</b><i>收入 {ECONOMICS.revenuePerOrder} 元 − 变动成本 {ECONOMICS.variableCostPerOrder} 元 · 单站年固定运营 {ECONOMICS.fixedOpexPerStation} 万</i></div>
            <div><span>优化算法</span><b>双起点贪心 + 局部搜索</b><i>预算约束内尝试增站、撤站、单点替换；容量约束下按距离优先分配订单</i></div>
            <div><span>不包含</span><b>未计融资、税费、折旧与空域审批</b><i>静态回收期仅用于方案横向比较，不代表真实收益承诺</i></div>
          </div>
          <div className="sim-watermark"><Sparkles size={13} /> 模拟情景 {prefs.budget} 万 · 模式 {plan.modeMeta.label}</div>
        </section>
      </div>
    </div>
  );
}
