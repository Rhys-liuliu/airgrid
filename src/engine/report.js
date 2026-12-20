import {
  DATA_VERSION, DISTRICTS_BY_ID, ECONOMICS, formatPct,
} from './scenario.js';
import { buildExplanation, preferenceLabels } from './nlu.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const money = (n, d = 1) => Number(n).toLocaleString('zh-CN', { minimumFractionDigits: d, maximumFractionDigits: d });

export function generateReportHTML({ prefs, plan, frontier, scenarios, sensitivity, mapImage, llmInsight, userPrompt, generatedAt = new Date() }) {
  const narrative = buildExplanation({ userText: userPrompt || '方案解读', prefs, plan, previous: null, parsed: null });
  const pref = preferenceLabels(prefs);
  const annualRevenue = (plan.servedRaw * ECONOMICS.daysPerYear * ECONOMICS.revenuePerOrder) / 10000;
  const annualVariable = (plan.servedRaw * ECONOMICS.daysPerYear * ECONOMICS.variableCostPerOrder) / 10000;
  const dfLabels = ['−20%', '−10%', '基准', '+10%', '+20%'];
  const timeText = generatedAt.toLocaleString('zh-CN', { hour12: false, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });

  const stationsRows = plan.stations.map((s, i) => `
    <tr>
      <td class="mono">${String(i + 1).padStart(2, '0')}</td>
      <td><b>${esc(s.name)}</b><small>${esc(DISTRICTS_BY_ID[s.districtId]?.name)} · ${esc(s.land)}</small></td>
      <td class="num">${s.cost}</td>
      <td class="num">${s.capacity}</td>
      <td class="num">${Math.round(s.served)}</td>
      <td class="num">${Math.round(s.utilization * 100)}%</td>
      <td class="num">${Math.round(s.marginalRaw)}</td>
    </tr>`).join('');

  const scenarioRows = scenarios.map((s) => `
    <tr class="${s.budget === prefs.budget ? 'highlight' : ''}">
      <td><b>${s.budget} 万元</b>${s.budget === prefs.budget ? '<small>本次推荐</small>' : ''}</td>
      <td class="num">${s.count}</td><td class="num">${s.spent}</td><td class="num">${formatPct(s.coverage)}</td>
      <td class="num">${money(s.annualProfit)}</td><td class="num">${s.payback?.toFixed(2) ?? '—'} 年</td>
      <td>${s.stations.map((x) => esc(x.name)).join('、')}</td>
    </tr>`).join('');

  const sTitle = `${sensitivity.revenues.map((r) => `<th>${r.toFixed(2)} 元/单</th>`).join('')}`;
  const sensitivityRows = sensitivity.cells.map((row, ri) => `
    <tr><th>${dfLabels[ri]}<small>${Math.round(2750 * sensitivity.demandFactors[ri]).toLocaleString()} 单/日</small></th>
      ${row.map((cell, ci) => {
        const pb = cell.payback;
        const cls = pb == null ? 'bad' : pb <= 3.8 ? 'great' : pb <= 4.6 ? 'good' : pb <= 5.6 ? 'mid' : pb <= 7 ? 'weak' : 'bad';
        return `<td class="sens ${cls}${ri === 2 && ci === 2 ? ' base' : ''}">${pb == null ? '不可回本' : pb.toFixed(2)}</td>`;
      }).join('')}
    </tr>`).join('');

  const mapBlock = mapImage ? `<div class="map-frame"><img src="${mapImage}" alt="AirGrid 推荐方案 3D 沙盘截图"><div class="map-caption">图 1 · 推荐方案 3D 沙盘快照（示意建模，非测绘地图）</div></div>` : '';

  return `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>AirGrid 可行性报告 · 郑州 ${prefs.budget} 万元低空物流基础设施方案</title>
<style>
  :root{--ink:#0e2230;--muted:#5a7380;--line:#d8e3e6;--teal:#0b9c92;--teal-d:#086c68;--amber:#b37a24;--bg:#f3f7f7;--navy:#07131f}
  *{box-sizing:border-box} html,body{margin:0;padding:0} body{font-family:"Noto Sans SC","Microsoft YaHei UI","Microsoft YaHei",sans-serif;color:var(--ink);background:#dce7e9;font-size:13px;line-height:1.65;-webkit-print-color-adjust:exact;print-color-adjust:exact}
  .toolbar{position:sticky;top:0;z-index:20;display:flex;gap:10px;justify-content:flex-end;align-items:center;padding:12px 24px;background:rgba(7,19,31,.94);backdrop-filter:blur(10px);color:#b8d6dd;font-size:12px}
  .toolbar span{margin-right:auto;letter-spacing:.04em}.toolbar button{border:1px solid #2b6971;background:#0f3d45;color:#dcfffa;border-radius:8px;padding:8px 14px;font:inherit;font-weight:600;cursor:pointer}.toolbar button.primary{background:#27d9c0;color:#05201f;border-color:#27d9c0}.toolbar button:hover{filter:brightness(1.1)}
  .page{width:210mm;min-height:297mm;margin:16px auto 40px;background:white;box-shadow:0 18px 50px rgba(7,25,35,.22);padding:0 0 28px;overflow:hidden}
  .cover{background:radial-gradient(1200px 420px at 85% 0%,rgba(41,225,199,.22),transparent 60%),linear-gradient(140deg,#06121e 0%,#0a1d2b 60%,#0b2a33 100%);color:#e9fbf8;padding:34px 40px 31px;position:relative;overflow:hidden}
  .cover:after{content:"";position:absolute;right:-70px;top:-90px;width:310px;height:310px;border-radius:50%;border:1px solid rgba(77,241,214,.24);box-shadow:0 0 0 34px rgba(77,241,214,.035),0 0 0 72px rgba(77,241,214,.025)}
  .brand{display:flex;align-items:center;gap:10px;font-weight:700;letter-spacing:.06em;font-size:13px}.brand-mark{width:27px;height:27px;border-radius:8px;background:linear-gradient(135deg,#49f3d9,#1c9cb4);display:grid;place-items:center;color:#062027;font-weight:900;font-size:15px;box-shadow:0 0 24px rgba(54,236,208,.4)}
  .cover h1{font-size:31px;line-height:1.28;margin:31px 0 10px;letter-spacing:-.02em;font-weight:800;max-width:610px}.cover h1 em{font-style:normal;color:#65f5dd}
  .cover-sub{color:#9ec5cc;font-size:13.5px;max-width:620px;margin:0 0 24px}
  .cover-meta{display:flex;gap:8px;flex-wrap:wrap}.pill{border:1px solid rgba(137,236,222,.28);background:rgba(11,47,55,.62);border-radius:999px;padding:5px 11px;font-size:11.5px;color:#c6eee8}.pill.warn{border-color:rgba(255,207,115,.4);color:#ffe2ae;background:rgba(92,62,17,.32)}
  .cover-metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:rgba(130,221,214,.16);border:1px solid rgba(130,221,214,.18);border-radius:12px;overflow:hidden;margin-top:27px}
  .cover-metric{background:rgba(6,24,35,.76);padding:14px 16px 13px}.cover-metric span{display:block;color:#86b3bc;font-size:11px;letter-spacing:.04em;margin-bottom:4px}.cover-metric b{font-size:24px;font-weight:700;letter-spacing:-.02em;color:#f0fffc;font-family:Bahnschrift,"Segoe UI",sans-serif}.cover-metric small{font-size:11px;color:#8fc1c7;margin-left:4px;font-weight:400}
  .content{padding:28px 40px 0}
  .lead-row{display:grid;grid-template-columns:1.6fr 1fr;gap:18px;align-items:start;margin-bottom:20px}
  h2{font-size:16px;margin:24px 0 11px;letter-spacing:-.01em;display:flex;align-items:center;gap:8px}h2:before{content:"";width:4px;height:15px;border-radius:3px;background:var(--teal);display:inline-block}
  h3{font-size:12.5px;margin:0 0 6px;color:var(--teal-d);letter-spacing:.03em}
  p{margin:0 0 9px}.muted{color:var(--muted)}.lead-box{background:linear-gradient(135deg,#eff9f7,#f6fbfa);border:1px solid #cfe9e4;border-radius:11px;padding:15px 17px}
  .lead-box .lead-title{font-weight:700;font-size:14px;margin-bottom:5px;color:#073e40}.lead-box p{color:#244856;margin:0}
  .insight-box{border:1px solid #d9e6e9;border-radius:11px;padding:15px 16px;background:#fafcfc}.insight-box .k{font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;color:#7e969f;font-weight:700;margin-bottom:6px}.insight-box p{margin:0;color:#2a4654;font-size:12.2px}
  .llm-box{border-left:3px solid #0b9c92;background:#effaf8;padding:10px 13px;border-radius:0 8px 8px 0;margin-top:10px;font-size:12px;color:#1e4a54}
  .map-frame{margin:8px 0 18px;border-radius:12px;overflow:hidden;border:1px solid #cddfe3;background:#07131f;box-shadow:0 8px 24px rgba(13,43,55,.12)}.map-frame img{display:block;width:100%;max-height:335px;object-fit:cover;object-position:center}.map-caption{padding:7px 12px;font-size:10.5px;color:#86aab2;background:#07131f}
  table{width:100%;border-collapse:collapse;font-size:11.6px;margin:6px 0 14px}th{font-weight:600;text-align:left;color:#5a7883;padding:8px 8px;border-bottom:1.5px solid #bbd3d8;background:#f3f9f9;white-space:nowrap}td{padding:8px 8px;border-bottom:1px solid #e6eef0;vertical-align:top}td small{display:block;color:#8097a0;font-size:10.5px;margin-top:1px}.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.mono{font-family:Consolas,monospace;color:#6b8d97}tr.highlight td{background:#effaf7}tr.highlight td:first-child{box-shadow:inset 3px 0 0 var(--teal)}
  .two-col{display:grid;grid-template-columns:1.06fr .94fr;gap:20px}.finance-table td:nth-child(2){text-align:right;font-variant-numeric:tabular-nums}.finance-table tr.total td{font-weight:700;border-top:2px solid #a8c7cd;border-bottom:none;color:#063f42;padding-top:10px}
  .note{font-size:11px;color:#69838d;line-height:1.6;margin:6px 0 0}.callout{background:#f7fbfb;border:1px solid #d8e8e8;border-radius:10px;padding:12px 14px;font-size:11.8px;color:#35515f}
  .risks{display:grid;grid-template-columns:repeat(2,1fr);gap:9px;margin-top:6px}.risk{border:1px solid #e1ebed;border-radius:9px;padding:10px 12px;background:#fbfdfd}.risk b{display:block;font-size:11.8px;margin-bottom:2px;color:#264956}.risk span{font-size:11px;color:#69838d}
  .sens{text-align:center;font-weight:700;border-radius:5px}.sens.great{background:#d9f5ee;color:#08635a}.sens.good{background:#e1f4f5;color:#1a6676}.sens.mid{background:#fff3d8;color:#8a5e14}.sens.weak{background:#ffe6d3;color:#914c1e}.sens.bad{background:#ffe1e3;color:#9e3641}.sens.base{outline:2px solid #d4a43f;outline-offset:-2px}
  .footer{margin:26px 40px 0;padding-top:12px;border-top:1px solid #d9e5e8;display:flex;justify-content:space-between;color:#7c939c;font-size:10.5px}
  .disclaimer{background:#fff8ec;border:1px solid #f2ddba;color:#7e5b24;border-radius:9px;padding:11px 14px;font-size:11.3px;line-height:1.65;margin-top:16px}
  @page{size:A4;margin:9mm} @media print{body{background:white}.toolbar{display:none!important}.page{width:auto;min-height:0;margin:0;box-shadow:none;border-radius:0}.cover{border-radius:0}.content{padding:22px 26px 0}.footer{margin:22px 26px 0}.map-frame img{max-height:290px}tr,.risk,.insight-card{break-inside:avoid}}
</style></head>
<body>
<div class="toolbar"><span>AIRGRID · 可行性研究报告预览（可直接打印或另存为 PDF）</span><button onclick="window.print()">打印 / 另存为 PDF</button><button class="primary" onclick="downloadReport()">下载 HTML 报告</button></div>
<div class="page">
  <header class="cover">
    <div class="brand"><span class="brand-mark">A</span> 云栖低空 AIRGRID <span style="opacity:.4;font-weight:400">|</span> <span style="font-weight:400;color:#9ac6ca">低空经济基础设施决策平台</span></div>
    <h1>郑州低空物流基础设施<br><em>选址与投资可行性报告</em></h1>
    <p class="cover-sub">基于 AI 意图理解、预算约束组合优化与 3D 城市数字孪生的规划决策建议 · ${esc(narrative.title)}</p>
    <div class="cover-meta">
      <span class="pill warn">模拟数据 · 演示原型</span><span class="pill">情景编号 ${esc(DATA_VERSION)}</span><span class="pill">预算 ${prefs.budget} 万元</span><span class="pill">${esc(pref.modeLabel)}</span><span class="pill">生成时间 ${esc(timeText)}</span>
    </div>
    <div class="cover-metrics">
      <div class="cover-metric"><span>推荐起降站</span><b>${plan.count}</b><small>座</small></div>
      <div class="cover-metric"><span>模拟需求覆盖率</span><b>${(plan.coverage * 100).toFixed(1)}</b><small>%</small></div>
      <div class="cover-metric"><span>年经营利润</span><b>${money(plan.annualProfit)}</b><small>万元</small></div>
      <div class="cover-metric"><span>静态回收期</span><b>${plan.payback ? plan.payback.toFixed(2) : '—'}</b><small>${plan.payback ? '年' : ''}</small></div>
    </div>
  </header>
  <div class="content">
    <div class="lead-row">
      <div class="lead-box"><div class="lead-title">执行摘要</div><p>${esc(narrative.lead)}</p></div>
      <div class="insight-box"><div class="k">决策洞察 / KEY INSIGHT</div><p>${esc(narrative.insight)}</p></div>
    </div>
    ${llmInsight ? `<div class="llm-box"><b>AI 深度解读（LLM 基于求解事实包生成）：</b>${esc(llmInsight)}</div>` : ''}
    <h2>一、规划前提与需求判断</h2>
    <p>委托方拟在郑州投入 <b>${prefs.budget} 万元</b>建设低空物流服务网络。本次规划将郑州主城区与郑州航空港经济综合实验区抽象为 8 个功能区、701 个 1.25 km 需求网格，总模拟需求 <b>2,750 单/日</b>。偏好设置为：${esc([...pref.labels, ...pref.boosts, pref.modeLabel].join(' · ') || pref.modeLabel)}。模型在 27 个候选站点中选择预算约束内的组合，并按距离优先、站点容量受限的规则把需求映射为可服务订单。</p>
    ${mapBlock}
    <h2>二、推荐建设方案</h2>
    <table>
      <thead><tr><th>#</th><th>推荐站点</th><th class="num">投资 / 万元</th><th class="num">设计产能 / 单日</th><th class="num">预计服务 / 单日</th><th class="num">利用率</th><th class="num">边际贡献 / 单日</th></tr></thead>
      <tbody>${stationsRows}</tbody>
    </table>
    <p class="note">总投入 <b>${plan.spent} 万元</b>，预算余量 <b>${plan.remainingBudget} 万元</b>。站点“边际贡献”为从网络中移除该站后全网可服务订单的减少量，而非该站独立服务量；它用于识别网络中的关键节点。</p>
    <div class="two-col">
      <div>
        <h2>三、财务可行性测算</h2>
        <table class="finance-table">
          <tbody>
            <tr><td>年度低空配送服务收入（${money(plan.servedRaw, 0)} 单/日 × 365 × ${ECONOMICS.revenuePerOrder} 元）</td><td>${money(annualRevenue)} 万元</td></tr>
            <tr><td>减：年度变动成本（${ECONOMICS.variableCostPerOrder} 元/单）</td><td>−${money(annualVariable)} 万元</td></tr>
            <tr><td>年度贡献毛利</td><td>${money(plan.annualContribution)} 万元</td></tr>
            <tr><td>减：站点固定运营成本（${plan.count} 站 × ${ECONOMICS.fixedOpexPerStation} 万元/年）</td><td>−${money(plan.annualFixedOpex)} 万元</td></tr>
            <tr class="total"><td>年度经营利润</td><td>${money(plan.annualProfit)} 万元</td></tr>
            <tr class="total"><td>静态回收期 / 年化经营回报率</td><td>${plan.payback ? plan.payback.toFixed(2) + ' 年' : '—'} / ${formatPct(plan.roi)}</td></tr>
          </tbody>
        </table>
        <p class="note">测算口径：静态回收期 = 建设投资 ÷ 年经营利润；年化经营回报率 = 年经营利润 ÷ 建设投资。未计融资成本、税费、折旧摊销、通胀及残值。全部参数为模拟假设。</p>
      </div>
      <div>
        <h2>四、投资结构建议</h2>
        <table class="finance-table">
          <tbody>
            <tr><td>建安与起降设施（${Math.round(ECONOMICS.constructionShare * 100)}%）</td><td>${money(plan.spent * ECONOMICS.constructionShare, 0)} 万元</td></tr>
            <tr><td>飞行器、充换电与通信监视（${Math.round(ECONOMICS.equipmentShare * 100)}%）</td><td>${money(plan.spent * ECONOMICS.equipmentShare, 0)} 万元</td></tr>
            <tr><td>运营准备金与不可预见费（${Math.round(ECONOMICS.reserveShare * 100)}%）</td><td>${money(plan.spent * ECONOMICS.reserveShare, 0)} 万元</td></tr>
            <tr class="total"><td>建议总投资</td><td>${plan.spent} 万元</td></tr>
          </tbody>
        </table>
        <div class="callout"><b>资金安排：</b>预算余量 ${plan.remainingBudget} 万元优先保留为运营准备金，不因“必须花完预算”而强行增加低效站点。若后续订单密度持续高于预期，再按边际收益逐站扩容。</div>
      </div>
    </div>
    <h2>五、预算情景对比</h2>
    <table>
      <thead><tr><th>预算情景</th><th class="num">站点数</th><th class="num">投入 / 万</th><th class="num">覆盖率</th><th class="num">年利润 / 万</th><th class="num">回收期</th><th>站点组合</th></tr></thead>
      <tbody>${scenarioRows}</tbody>
    </table>
    <h2>六、敏感性分析：订单密度 × 单均收入</h2>
    <p class="muted" style="margin-bottom:6px">固定本次推荐站点组合不变，仅改变订单密度（相对基准）与单均服务收入。单元格为静态回收期（年）。</p>
    <table class="sens-table"><thead><tr><th>订单密度</th>${sTitle}</tr></thead><tbody>${sensitivityRows}</tbody></table>
    <p class="note">解读：当订单密度下滑 20% 且单均收入同步走低时，回收期明显拉长甚至不可回本。建议在落地前以真实商户签约意向、校园/社区问卷和试运营数据校准需求与定价假设。</p>
    <h2>七、主要风险与落地边界</h2>
    <div class="risks">
      <div class="risk"><b>需求实现风险</b><span>模拟订单密度若不能兑现，实际单站利用率与利润将低于测算；建议分期建设、按实际签约滚动扩容。</span></div>
      <div class="risk"><b>价格与成本风险</b><span>单均收入、电池折旧、保险与运维成本均可能变化，应设置敏感性阈值与动态调价机制。</span></div>
      <div class="risk"><b>选址与建设风险</b><span>候选点位的屋顶产权、改造成本、供电与消防条件尚未尽调；单站投资为模拟综合包干值。</span></div>
      <div class="risk"><b>空域与合规风险</b><span>本报告不构成空域使用、飞行审批或运营许可结论。实际项目须另行完成空域、适航、运行合格审定等程序。</span></div>
    </div>
    <h2>八、方法与 AI 参与说明</h2>
    <p>① <b>意图解析：</b>AirGrid Copilot 将自然语言解析为预算、客群偏好权重、区域侧重与决策模式；网络可用时可调用兼容 LLM 增强解释，断网时由本地结构化语义引擎保证演示。② <b>优化求解：</b>确定性启发式组合优化（双起点贪心 + 增/撤/替换局部搜索），所有站点、覆盖率、利润、回收期均由本地求解器计算；LLM 不生成财务数字。③ <b>可视化与报告：</b>Three.js 实时渲染示意沙盘，报告由当前求解事实包自动填表生成。全部数据为本次演示构造，不代表任何真实企业或政府决策。</p>
    <div class="disclaimer"><b>重要声明：</b>本报告为「中源校客松 · 郑州航空工业管理学院」04 赛道参赛作品 AirGrid 的现场演示输出，使用自制模拟数据。报告中的需求预测、建设成本、收入、利润、回收期、站点组合与 3D 地图均为模型示意，不构成真实市场调研、测绘、投资建议或飞行审批结论。</div>
  </div>
  <div class="footer"><span>云栖低空 AirGrid · 低空经济基础设施决策平台</span><span>${esc(DATA_VERSION)} · 模拟数据演示原型 · ${esc(timeText)}</span></div>
</div>
<script>
function downloadReport(){
  var html = '<!doctype html>\\n' + document.documentElement.outerHTML;
  var blob = new Blob([html], {type:'text/html;charset=utf-8'});
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'AirGrid_郑州低空物流选址可行性报告_${prefs.budget}万_模拟.html';
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
</script>
</body></html>`;
}
