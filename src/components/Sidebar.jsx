import React, { useEffect, useRef, useState } from 'react';
import {
  Activity, BarChart3, Briefcase, Building2, Clock, DollarSign, Leaf, MapPin,
  SlidersHorizontal, Target, TrendingUp, Users, Wallet, Zap,
} from 'lucide-react';
import { ECONOMICS, MODE_META, formatPct } from '../engine/scenario.js';
import { preferenceLabels, BUDGET_MIN, BUDGET_MAX } from '../engine/nlu.js';

function AnimatedNumber({ value, digits = 0, className = '' }) {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);
  const rafRef = useRef(0);
  useEffect(() => {
    const from = Number.isFinite(fromRef.current) ? fromRef.current : value;
    const to = Number.isFinite(value) ? value : 0;
    const start = performance.now();
    const duration = 420;
    cancelAnimationFrame(rafRef.current);
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const e = 1 - Math.pow(1 - p, 3);
      const v = from + (to - from) * e;
      setDisplay(v);
      if (p < 1) rafRef.current = requestAnimationFrame(step);
      else fromRef.current = to;
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value]);
  return <span className={className}>{Number(display || 0).toLocaleString('zh-CN', { minimumFractionDigits: digits, maximumFractionDigits: digits })}</span>;
}

function Metric({ icon: Icon, label, value, unit, sub, tone = 'teal', delay = 0 }) {
  return (
    <div className={`metric-card tone-${tone}`} style={{ '--delay': `${delay}ms` }}>
      <div className="metric-head">
        <span className="metric-icon"><Icon size={14} strokeWidth={1.9} /></span>
        <span className="metric-label">{label}</span>
      </div>
      <div className="metric-value-row">
        <span className="metric-value">{value}</span>
        {unit && <span className="metric-unit">{unit}</span>}
      </div>
      <div className="metric-sub">{sub}</div>
    </div>
  );
}

export default function Sidebar({ prefs, plan, onBudgetChange, onBudgetCommit, onModeChange, onQuickPrompt }) {
  const prefLabels = preferenceLabels(prefs);
  const budgetPct = ((prefs.budget - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN)) * 100;
  const spentPct = prefs.budget > 0 ? Math.min(100, (plan.spent / prefs.budget) * 100) : 0;
  const paybackTone = plan.payback == null ? 'warm' : plan.payback <= 4.2 ? 'teal' : plan.payback <= 5.2 ? 'cyan' : 'amber';
  const shares = [
    { label: '建安与起降设施', pct: ECONOMICS.constructionShare, color: '#41e8d0' },
    { label: '飞行器与充换电', pct: ECONOMICS.equipmentShare, color: '#52b8ff' },
    { label: '运营准备金', pct: ECONOMICS.reserveShare, color: '#f6c163' },
  ];

  return (
    <aside className="left-panel panel-scroll">
      <section className="side-section scenario-overview">
        <div className="section-kicker">
          <span>SCENARIO · 规划情景</span>
          <span className="live-chip"><i /> 实时求解</span>
        </div>
        <div className="scenario-city">
          <div className="city-pin"><MapPin size={17} /></div>
          <div>
            <div className="city-name">河南 · 郑州</div>
            <div className="city-sub">低空物流基础设施选址 · 模拟情景</div>
          </div>
        </div>

        <div className="budget-block">
          <div className="budget-label-row">
            <span><Wallet size={14} /> 建设预算</span>
            <span className="budget-hint">可拖动 · 实时重算</span>
          </div>
          <div className="budget-value-row">
            <span className="currency">¥</span>
            <span className="budget-value"><AnimatedNumber value={prefs.budget} digits={0} /></span>
            <span className="budget-unit">万元</span>
            <span className="budget-spent">已用 {plan.spent} 万</span>
          </div>
          <div className="budget-slider-wrap">
            <div className="slider-track-bg" />
            <div className="slider-track-fill" style={{ width: `${budgetPct}%` }} />
            <div className="slider-ticks">
              {[200, 300, 400, 500, 600, 700, 800].map((v) => (
                <span key={v} className={v === 300 || v === 500 || v === 800 ? 'major' : ''} style={{ left: `${((v - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN)) * 100}%` }} />
              ))}
            </div>
            <input
              aria-label="建设预算（万元）"
              className="budget-slider"
              type="range"
              min={BUDGET_MIN}
              max={BUDGET_MAX}
              step="10"
              value={prefs.budget}
              onChange={(e) => onBudgetChange(Number(e.target.value))}
              onPointerUp={(e) => onBudgetCommit(Number(e.currentTarget.value))}
              onKeyUp={(e) => onBudgetCommit(Number(e.currentTarget.value))}
              onTouchEnd={(e) => onBudgetCommit(Number(e.currentTarget.value))}
            />
          </div>
          <div className="slider-labels"><span>200 万</span><span className="slider-quick" onClick={() => onQuickPrompt('把预算调整到 300 万元')}>300</span><span className="slider-quick" onClick={() => onQuickPrompt('把预算调整到 500 万元')}>500</span><span className="slider-quick" onClick={() => onQuickPrompt('把预算调整到 800 万元')}>800 万</span></div>
        </div>

        <div className="pref-block">
          <div className="pref-title">已解析偏好</div>
          <div className="pref-chips">
            {prefLabels.labels.map((l) => <span className="pref-chip" key={l}>{l}</span>)}
            {prefLabels.boosts.map((l) => <span className="pref-chip boost" key={l}>{l}</span>)}
            {prefLabels.labels.length === 0 && <span className="pref-chip muted">无额外客群偏好</span>}
          </div>
          <div className="mode-switch" role="group" aria-label="决策模式">
            {Object.entries(MODE_META).map(([key, meta]) => (
              <button key={key} className={`mode-btn${prefs.mode === key ? ' active' : ''}`} onClick={() => onModeChange(key)} title={meta.desc}>
                {meta.short}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="side-section">
        <div className="section-heading">
          <div>
            <div className="section-kicker">DECISION OUTPUT · 决策结果</div>
            <h2>方案核心指标</h2>
          </div>
          <span className="result-tag">SIM</span>
        </div>
        <div className="metrics-grid">
          <Metric icon={Building2} label="推荐起降站" value={<AnimatedNumber value={plan.count} />} unit="座" sub={`候选站点池 27 座`} tone="teal" />
          <Metric icon={Activity} label="模拟需求覆盖率" value={<AnimatedNumber value={plan.coverage * 100} digits={1} />} unit="%" sub={`${Math.round(plan.servedRaw).toLocaleString()} / 2,750 单/日`} tone="cyan" />
          <Metric icon={Clock} label="静态回收期" value={plan.payback ? <AnimatedNumber value={plan.payback} digits={2} /> : '—'} unit={plan.payback ? '年' : ''} sub={plan.payback ? `年化经营回报 ${formatPct(plan.roi)}` : '当前方案经营利润为负'} tone={paybackTone} delay={60} />
          <Metric icon={TrendingUp} label="年经营利润" value={<AnimatedNumber value={plan.annualProfit} digits={1} />} unit="万元" sub={`年运行成本 ${Math.round(plan.annualFixedOpex)} 万 · 余 ${plan.remainingBudget} 万`} tone={plan.annualProfit >= 0 ? 'green' : 'red'} delay={80} />
        </div>
      </section>

      <section className="side-section investment-section">
        <div className="section-heading compact">
          <div>
            <div className="section-kicker">CAPITAL ALLOCATION · 投资结构</div>
            <h2>预算使用与成本拆分</h2>
          </div>
          <span className="budget-ratio">{plan.spent}<small> / {prefs.budget} 万</small></span>
        </div>
        <div className="spent-bar"><span style={{ width: `${spentPct}%` }} /></div>
        <div className="spent-note"><span>已用预算 {spentPct.toFixed(1)}%</span><span>预算余量 <b>{plan.remainingBudget}</b> 万元</span></div>
        <div className="cost-split">
          {shares.map((s) => (
            <div className="cost-row" key={s.label}>
              <div className="cost-top"><span>{s.label}</span><b>{(plan.spent * s.pct).toFixed(0)} 万</b></div>
              <div className="cost-bar"><span style={{ width: `${s.pct * 100}%`, background: s.color }} /></div>
            </div>
          ))}
        </div>
      </section>

      <div className="side-footnote">
        <Leaf size={13} />
        <span>全部数据为大赛演示模拟口径；不构成真实投资、选址或飞行审批结论。</span>
      </div>
    </aside>
  );
}
