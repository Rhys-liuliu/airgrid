import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity, Check, ChevronRight, Compass, Crosshair, Eye, EyeOff, FileDown, FileText,
  GitCompare, Layers, LayoutDashboard, Loader2, Map as MapIcon, MapPin, RotateCcw,
  Settings, Sparkles, Target, X,
} from 'lucide-react';
import CityScene from './components/CityScene.jsx';
import Sidebar from './components/Sidebar.jsx';
import AssistantPanel from './components/AssistantPanel.jsx';
import CompareView from './components/CompareView.jsx';
import {
  CANDIDATES_BY_ID, DATA_VERSION, DEFAULT_PREFERENCES, DEFAULT_PROMPT, DISTRICTS_BY_ID,
  MODE_META, formatPct,
} from './engine/scenario.js';
import { computeSensitivity, solveFrontier, solvePlan } from './engine/solver.js';
import { buildExplanation, buildRejectedResponse, parseIntent, preferenceLabels } from './engine/nlu.js';
import { getAIConfig, requestDeepInsight, saveAIConfig } from './engine/ai.js';
import { generateReportHTML } from './engine/report.js';

const BOOT_ID = 'ag-' + Math.random().toString(36).slice(2, 8);

function planSignature(prefs, plan) {
  return JSON.stringify([prefs.budget, prefs.mode, prefs.weights, prefs.districtBoosts, plan.selectedIds]);
}

function createBoot() {
  const { prefs, parsed } = parseIntent(DEFAULT_PROMPT, DEFAULT_PREFERENCES);
  const plan = solvePlan(prefs);
  const narrative = buildExplanation({ userText: DEFAULT_PROMPT, prefs, plan, previous: null, parsed });
  return {
    prefs,
    plan,
    messages: [
      { id: 'm-user-0', role: 'user', text: DEFAULT_PROMPT },
      { id: 'm-ai-1', role: 'assistant', narrative, latest: true, llmInsight: '', llmModel: '' },
    ],
  };
}

function BrandMark() {
  return (
    <div className="brand-logo" aria-hidden="true">
      <svg viewBox="0 0 44 44" width="38" height="38">
        <defs>
          <linearGradient id="ag-logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7effe5" />
            <stop offset="55%" stopColor="#28d8c3" />
            <stop offset="100%" stopColor="#1c8fb0" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="42" height="42" rx="11" fill="#0b2531" stroke="rgba(92,241,217,.38)" strokeWidth="1" />
        <path d="M22 8.5 L33.8 34.5 H9.8 Z" fill="none" stroke="url(#ag-logo-g)" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M16.2 26.2 H27.6" stroke="#8dffeb" strokeWidth="2" strokeLinecap="round" />
        <circle cx="22" cy="19.5" r="2.5" fill="#a5fff0" />
        <path d="M8 12.5 H15 M29 12.5 H36" stroke="rgba(121,246,226,.4)" strokeWidth="1.1" strokeLinecap="round" strokeDasharray="1.2 2.6" />
        <path d="M22 34.5 V39" stroke="rgba(121,246,226,.4)" strokeWidth="1.1" strokeLinecap="round" strokeDasharray="1.2 2.2" />
      </svg>
    </div>
  );
}

export default function App() {
  const [boot] = useState(createBoot);
  const [prefs, setPrefs] = useState(boot.prefs);
  const [messages, setMessages] = useState(boot.messages);
  const [view, setView] = useState('sandbox');
  const [selectedStationId, setSelectedStationId] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [llmStatus, setLlmStatus] = useState('idle');
  const [llmLoadingId, setLlmLoadingId] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [show, setShow] = useState({ heat: true, coverage: true, candidates: true, labels: true, buildings: true });

  const sceneRef = useRef(null);
  const prefsRef = useRef(prefs);
  const planRef = useRef(null);
  const lastCommittedPlanRef = useRef(boot.plan);
  const lastCommittedBudgetRef = useRef(boot.prefs.budget);
  const lastUserPromptRef = useRef(DEFAULT_PROMPT);
  const lastLLMInsightRef = useRef(null);
  const idRef = useRef(2);
  const processingRef = useRef(false);
  const llmSeq = useRef(0);
  const mountedRef = useRef(true);

  const plan = useMemo(() => solvePlan(prefs), [prefs]);
  const frontier = useMemo(() => solveFrontier(prefs), [prefs]);
  const sensitivity = useMemo(() => computeSensitivity(plan, prefs), [plan, prefs]);
  const scenarios = useMemo(() => [300, 500, 800].map((budget) => (budget === prefs.budget ? plan : solvePlan({ ...prefs, budget }))), [prefs, plan]);
  prefsRef.current = prefs;
  planRef.current = plan;
  const frontierRef = useRef(frontier); frontierRef.current = frontier;
  const sensitivityRef = useRef(sensitivity); sensitivityRef.current = sensitivity;
  const scenariosRef = useRef(scenarios); scenariosRef.current = scenarios;

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  const runLLM = useCallback(async (messageId, targetPrefs, targetPlan) => {
    if (!mountedRef.current) return;
    lastLLMInsightRef.current = null;
    const seq = ++llmSeq.current;
    setLlmStatus('loading');
    setLlmLoadingId(messageId);
    const res = await requestDeepInsight(targetPrefs, targetPlan);
    if (!mountedRef.current || seq !== llmSeq.current) return;
    setLlmLoadingId(null);
    if (res.text) {
      lastLLMInsightRef.current = { sig: planSignature(targetPrefs, targetPlan), text: res.text };
      setMessages((ms) => ms.map((m) => (m.id === messageId ? { ...m, llmInsight: res.text, llmModel: res.model, llmAnonymous: res.anonymous } : m)));
      setLlmStatus('online');
    } else {
      lastLLMInsightRef.current = null;
      setLlmStatus('offline');
    }
  }, []);

  // 首屏加载完成后尝试一次云端 LLM 深度解读；失败静默降级。
  useEffect(() => {
    const timer = window.setTimeout(() => { runLLM('m-ai-1', boot.prefs, boot.plan); }, 1100);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const appendExchange = (userText, narrative, extra = {}) => {
    const uid = `m-user-${++idRef.current}`;
    const aid = `m-ai-${++idRef.current}`;
    setMessages((ms) => [
      ...ms.map((m) => ({ ...m, latest: false })),
      { id: uid, role: 'user', text: userText },
      { id: aid, role: 'assistant', narrative, latest: true, llmInsight: '', llmModel: '', ...extra },
    ]);
    return aid;
  };

  const runPrompt = (rawText) => {
    const text = String(rawText ?? '').trim();
    if (!text || processingRef.current) return;
    processingRef.current = true;
    setProcessing(true);
    window.setTimeout(() => {
      const currentPrefs = prefsRef.current;
      const { prefs: newPrefs, parsed } = parseIntent(text, currentPrefs);
      lastUserPromptRef.current = text;
      if (!parsed.understood) {
        const narrative = buildRejectedResponse(text);
        appendExchange(text, narrative);
        setProcessing(false);
        processingRef.current = false;
        setLlmStatus('offline');
        return;
      }
      const newPlan = solvePlan(newPrefs);
      const previous = parsed.explainOnly ? null : lastCommittedPlanRef.current;
      const narrative = buildExplanation({ userText: text, prefs: newPrefs, plan: newPlan, previous, parsed });
      lastCommittedPlanRef.current = newPlan;
      lastCommittedBudgetRef.current = newPrefs.budget;
      setPrefs(newPrefs);
      const aid = appendExchange(text, narrative);
      setProcessing(false);
      processingRef.current = false;
      runLLM(aid, newPrefs, newPlan);
    }, 460);
  };

  const handleBudgetChange = (value) => {
    lastLLMInsightRef.current = null;
    setPrefs((p) => ({ ...p, budget: value }));
  };

  const handleBudgetCommit = (value) => {
    if (processingRef.current) return;
    if (value === lastCommittedBudgetRef.current) return;
    const newPrefs = { ...prefsRef.current, budget: value };
    const newPlan = solvePlan(newPrefs);
    const previous = lastCommittedPlanRef.current;
    const parsed = { prefs: newPrefs, parsed: { budgetChanged: true, understood: true, actions: [`预算 ${previous.budget} 万 → ${value} 万`] } };
    const text = `把预算调整到 ${value} 万元`;
    const narrative = buildExplanation({ userText: text, prefs: newPrefs, plan: newPlan, previous, parsed });
    lastUserPromptRef.current = text;
    lastCommittedPlanRef.current = newPlan;
    lastCommittedBudgetRef.current = value;
    setPrefs(newPrefs);
    const aid = appendExchange(text, narrative);
    runLLM(aid, newPrefs, newPlan);
  };

  const handleModeChange = (mode) => {
    if (mode === prefsRef.current.mode || processingRef.current) return;
    const phrases = { balanced: '改为均衡决策', coverage: '改成覆盖优先', roi: '改为回本优先' };
    runPrompt(phrases[mode] ?? `改为${MODE_META[mode].label}`);
  };

  const handleOpenReport = () => {
    const p = prefsRef.current;
    const pl = planRef.current;
    let mapImage = null;
    try { mapImage = sceneRef.current?.capture?.() ?? null; } catch { mapImage = null; }
    const html = generateReportHTML({
      prefs: p, plan: pl, frontier: frontierRef.current, scenarios: scenariosRef.current,
      sensitivity: sensitivityRef.current, mapImage,
      llmInsight: lastLLMInsightRef.current?.sig === planSignature(p, pl) ? lastLLMInsightRef.current.text : '',
      userPrompt: lastUserPromptRef.current, generatedAt: new Date(),
    });
    const win = window.open('about:blank', '_blank');
    if (win) {
      win.document.open();
      win.document.write(html);
      win.document.close();
    } else {
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `AirGrid_郑州低空物流选址可行性报告_${p.budget}万_模拟.html`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1200);
    }
  };

  const selectedCandidate = selectedStationId ? CANDIDATES_BY_ID[selectedStationId] : null;
  const selectedStation = selectedCandidate ? plan.stations.find((s) => s.id === selectedCandidate.id) : null;
  const selectedDistrict = selectedCandidate ? DISTRICTS_BY_ID[selectedCandidate.districtId] : null;
  const prefLabels = preferenceLabels(prefs);

  const layers = [
    { key: 'heat', label: '需求热力', icon: Activity },
    { key: 'coverage', label: '服务覆盖', icon: RadarDot },
    { key: 'candidates', label: '候选站点', icon: MapPin },
    { key: 'labels', label: '站点标签', icon: Eye },
    { key: 'buildings', label: '三维建筑', icon: Layers },
  ];

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-area">
          <BrandMark />
          <div className="brand-text">
            <div className="brand-name">云栖低空 <span>AIRGRID</span></div>
            <div className="brand-tagline">低空经济基础设施决策平台 <i>·</i> 郑州</div>
          </div>
        </div>

        <nav className="top-tabs" aria-label="主导航">
          <button className={`top-tab${view === 'sandbox' ? ' active' : ''}`} onClick={() => setView('sandbox')}>
            <LayoutDashboard size={15} /> 决策沙盘
          </button>
          <button className={`top-tab${view === 'compare' ? ' active' : ''}`} onClick={() => setView('compare')}>
            <GitCompare size={15} /> 方案对比
          </button>
          <button className="top-tab report-tab" onClick={handleOpenReport}>
            <FileText size={15} /> 可行性报告
          </button>
        </nav>

        <div className="top-right">
          <div className="sim-badge"><span className="sim-dot" /> DEMO · 模拟数据</div>
          <div className="top-divider" />
          <div className="top-meta">
            <span className="top-meta-k">SCENARIO</span>
            <span className="top-meta-v">{DATA_VERSION}</span>
          </div>
          <button className="export-btn" onClick={handleOpenReport}><FileDown size={15} /> 导出报告</button>
        </div>
      </header>

      <main className="main-area">
        <div className={`sandbox-view${view === 'sandbox' ? ' active' : ''}`} aria-hidden={view !== 'sandbox'}>
          <Sidebar
            prefs={prefs} plan={plan}
            onBudgetChange={handleBudgetChange} onBudgetCommit={handleBudgetCommit}
            onModeChange={handleModeChange} onQuickPrompt={runPrompt}
          />

          <section className="map-stage">
            <CityScene
              ref={sceneRef} plan={plan} show={show} selectedId={selectedStationId}
              onSelectStation={(id) => setSelectedStationId((prev) => (prev === id ? null : id))}
            />
            <div className="map-vignette" />

            <div className="map-top-left">
              <div className="map-title-block">
                <div className="map-overline"><Compass size={13} /> 郑州低空经济基础设施 · 数字孪生沙盘</div>
                <div className="map-main-title">主城区—航空港 <span>低空物流网络规划</span></div>
              </div>
              <div className="layer-bar" role="group" aria-label="地图图层">
                {layers.map((l) => {
                  const Icon = l.icon;
                  const on = show[l.key];
                  return (
                    <button key={l.key} className={`layer-chip${on ? ' on' : ''}`} onClick={() => setShow((s) => ({ ...s, [l.key]: !s[l.key] }))} title={`${on ? '隐藏' : '显示'}${l.label}`}>
                      <Icon size={12} />{l.label}<span className={`layer-toggle${on ? ' on' : ''}`}><i /></span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="map-top-right">
              <div className="view-presets">
                <button onClick={() => sceneRef.current?.resetView()} title="重置为全景视角"><RotateCcw size={13} /> 全景</button>
                <button onClick={() => sceneRef.current?.focusOn(12.2, -5.0, 25)}><Crosshair size={13} /> 龙子湖</button>
                <button onClick={() => sceneRef.current?.focusOn(7.0, -2.4, 25)}><Crosshair size={13} /> 郑东CBD</button>
                <button onClick={() => sceneRef.current?.focusOn(21.2, 22.1, 25)}><Crosshair size={13} /> 航空港</button>
              </div>
              <div className="drag-hint">拖拽旋转 · 滚轮缩放 · 点击站点查看详情</div>
            </div>

            {selectedCandidate && (
              <div className="station-card">
                <button className="station-card-close" onClick={() => setSelectedStationId(null)} aria-label="关闭站点详情"><X size={14} /></button>
                <div className="station-card-kicker">
                  <span className={`status-pill${selectedStation ? ' recommended' : ''}`}><i />{selectedStation ? '当前推荐站点' : '候选站点 · 未入选'}</span>
                  <span className="station-card-code">CAND-{String(Object.keys(CANDIDATES_BY_ID).indexOf(selectedCandidate.id) + 1).padStart(2, '0')}</span>
                </div>
                <div className="station-card-name">{selectedCandidate.name}</div>
                <div className="station-card-sub"><MapPin size={12} /> {selectedDistrict?.name} · {selectedCandidate.land}</div>
                <div className="station-card-grid">
                  <div><span>单站投资</span><b>{selectedCandidate.cost} <small>万元</small></b></div>
                  <div><span>服务半径</span><b>{selectedCandidate.radius} <small>km</small></b></div>
                  <div><span>设计产能</span><b>{selectedCandidate.capacity} <small>单/日</small></b></div>
                  <div><span>{selectedStation ? '预计服务' : '独立覆盖需求'}</span><b>{selectedStation ? Math.round(selectedStation.served) : Math.round((selectedCandidate.standaloneCoverage ?? 0) * 100)} <small>{selectedStation ? '单/日' : '%'}</small></b></div>
                </div>
                {selectedStation ? (
                  <div className="station-card-note"><Check size={13} /> 产能利用率 {Math.round(selectedStation.utilization * 100)}% · 移除它全网约少服务 {Math.round(selectedStation.marginalRaw)} 单/日</div>
                ) : (
                  <div className="station-card-note dim">在当前预算与偏好下，该候选点的边际效用低于已选站点，未纳入推荐组合。</div>
                )}
              </div>
            )}

            {!selectedCandidate && (
              <div className="map-bottom-left">
                <div className="map-legend">
                  <div className="legend-title">图例 <span>LEGEND</span></div>
                  <div className="legend-row"><i className="lg-heat" /><span>需求热度</span><div className="heat-gradient" /><small>低 → 高</small></div>
                  <div className="legend-row"><i className="lg-station" /><span>推荐站点</span><i className="lg-candidate" /><span>候选站点</span></div>
                  <div className="legend-row"><i className="lg-cover" /><span>服务覆盖半径</span><i className="lg-corridor" /><span>低空物流走廊（示意）</span></div>
                </div>
              </div>
            )}
            <div className="map-bottom-right">
              <div className="scale-bar"><span /><small>0</small><span /><small>5 km（示意比例）</small></div>
              <div className="map-coords">SIMULATION GRID · {plan.count} SITES · {formatPct(plan.coverage)} 需求覆盖</div>
            </div>
          </section>

          <AssistantPanel
            messages={messages} processing={processing} llmStatus={llmStatus} llmLoadingId={llmLoadingId}
            onSend={runPrompt} onQuickPrompt={runPrompt} onOpenSettings={() => setSettingsOpen(true)}
          />
        </div>

        {view === 'compare' && (
          <CompareView
            prefs={prefs} plan={plan} frontier={frontier} sensitivity={sensitivity} scenarios={scenarios}
            onRunPrompt={(text) => { setView('sandbox'); runPrompt(text); }}
          />
        )}
      </main>

      {settingsOpen && (
        <AISettingsModal
          current={getAIConfig()} onClose={() => setSettingsOpen(false)}
          onSave={(cfg) => { saveAIConfig(cfg); setSettingsOpen(false); setLlmStatus('idle'); }}
        />
      )}
    </div>
  );
}

// 小型雷达点图标（自绘，避免额外依赖）
function RadarDot({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <circle cx="12" cy="12" r="8.5" opacity="0.55" /><circle cx="12" cy="12" r="4.5" /><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" /><path d="M12 3.5V7M12 17v3.5M3.5 12H7M17 12h3.5" opacity="0.6" />
    </svg>
  );
}

function AISettingsModal({ current, onClose, onSave }) {
  const [provider, setProvider] = useState(current.provider || 'auto');
  const [endpoint, setEndpoint] = useState(current.endpoint || '');
  const [model, setModel] = useState(current.model || '');
  const [apiKey, setApiKey] = useState(current.apiKey || '');
  const [showKey, setShowKey] = useState(false);
  return (
    <div className="modal-mask" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="settings-modal">
        <div className="settings-head">
          <div>
            <div className="section-kicker">AI ENHANCEMENT · 可选增强</div>
            <h3><Sparkles size={17} /> LLM 深度解读设置</h3>
          </div>
          <button className="icon-btn subtle" onClick={onClose}><X size={18} /></button>
        </div>
        <p className="settings-desc">AirGrid 的选址求解、指标计算与本地意图解析完全不依赖网络。配置云端 LLM 后，仅用于基于“求解事实包”生成更自然的深度解读；LLM 不参与计算站点、覆盖率或财务数字。</p>
        <div className="settings-field">
          <label>解读引擎</label>
          <div className="provider-choice">
            {[
              { id: 'auto', name: '自动增强', desc: '尝试免费匿名 LLM，受速率限制时自动降级' },
              { id: 'custom', name: 'OpenAI 兼容接口', desc: '推荐：DeepSeek / 通义 / OpenRouter 等' },
              { id: 'off', name: '仅离线', desc: '只用本地语义引擎，最稳定' },
            ].map((p) => (
              <button key={p.id} className={`provider-card${provider === p.id ? ' active' : ''}`} onClick={() => setProvider(p.id)}>
                <span className="radio-dot">{provider === p.id && <i />}</span>
                <div><b>{p.name}</b><small>{p.desc}</small></div>
              </button>
            ))}
          </div>
        </div>
        {provider === 'custom' && (
          <>
            <div className="settings-field"><label>Chat Completions 地址</label><input value={endpoint} onChange={(e) => setEndpoint(e.target.value)} placeholder="https://api.deepseek.com/v1/chat/completions" /></div>
            <div className="settings-row">
              <div className="settings-field"><label>模型名称</label><input value={model} onChange={(e) => setModel(e.target.value)} placeholder="deepseek-chat" /></div>
              <div className="settings-field"><label>API Key <small>仅保存在本机浏览器</small></label><div className="key-input"><input type={showKey ? 'text' : 'password'} value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="sk-..." autoComplete="off" /><button onClick={() => setShowKey((v) => !v)} type="button">{showKey ? <EyeOff size={15} /> : <Eye size={15} />}</button></div></div>
            </div>
          </>
        )}
        {provider === 'auto' && <div className="settings-info"><Sparkles size={14} /> 自动模式会轮询多个免密钥匿名 LLM 网关（OVHcloud AI Endpoints、Kilo 等），共享网络额度有限、速率较紧；全部受限或断网时，页面会自动回退到本地语义引擎，不影响任何核心计算。使用自定义接口时，API Key 只保存在本机浏览器，不写入代码仓库、不上传到 AirGrid。</div>}
        <div className="settings-actions">
          <button className="btn-ghost" onClick={onClose}>取消</button>
          <button className="btn-primary" onClick={() => onSave({ provider, endpoint, model, apiKey })}><Check size={15} /> 保存设置</button>
        </div>
      </div>
    </div>
  );
}
