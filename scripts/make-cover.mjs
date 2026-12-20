import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1600px;height:900px;overflow:hidden;background:#040a11;font-family:"Noto Sans SC","Microsoft YaHei UI","Microsoft YaHei",sans-serif;color:#eefcf9}
  .cover{width:1600px;height:900px;position:relative;overflow:hidden;background:
    radial-gradient(900px 650px at 82% 42%,rgba(23,154,152,.34),transparent 64%),
    radial-gradient(650px 500px at 6% 100%,rgba(31,106,141,.24),transparent 68%),
    linear-gradient(135deg,#040b13 0%,#071623 48%,#071d27 100%);}
  .grid{position:absolute;inset:0;background-image:linear-gradient(rgba(101,221,209,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(101,221,209,.055) 1px,transparent 1px);background-size:56px 56px;mask-image:linear-gradient(90deg,#000 0%,rgba(0,0,0,.7) 52%,rgba(0,0,0,.15) 100%)}
  .orb{position:absolute;border-radius:50%;border:1px solid rgba(72,241,215,.16)}
  .orb.a{width:720px;height:720px;right:-150px;top:90px;box-shadow:0 0 0 60px rgba(71,236,213,.025),0 0 0 135px rgba(71,236,213,.018),0 0 0 220px rgba(71,236,213,.012)}
  .orb.b{width:280px;height:280px;left:-120px;bottom:-120px;background:radial-gradient(circle,rgba(43,194,190,.17),transparent 68%)}
  .noise{position:absolute;inset:0;opacity:.06;background-image:radial-gradient(#fff .6px,transparent .7px);background-size:5px 5px}
  .left{position:absolute;left:86px;top:64px;width:622px;z-index:5}
  .brand{display:flex;align-items:center;gap:14px;font-size:24px;font-weight:750;letter-spacing:.06em}
  .brand .mark{width:48px;height:48px;border-radius:14px;background:linear-gradient(135deg,#7dffea,#22c9b9);display:grid;place-items:center;color:#04201e;font-family:Bahnschrift,"Segoe UI",sans-serif;font-weight:800;font-size:29px;box-shadow:0 0 36px rgba(68,242,219,.32)}
  .brand span.en{font-family:Bahnschrift,"Segoe UI",sans-serif;letter-spacing:.2em;color:#67e8d5;font-size:21px;font-weight:600;margin-left:4px}
  .track{margin-top:44px;display:inline-flex;align-items:center;gap:9px;padding:8px 14px;border:1px solid rgba(255,201,107,.34);border-radius:8px;background:rgba(255,201,107,.065);color:#ffe0a3;font-size:16px;letter-spacing:.08em}
  .track i{width:7px;height:7px;border-radius:50%;background:#ffc96b;box-shadow:0 0 10px #ffc96b}
  h1{margin-top:25px;font-size:79px;line-height:1.17;font-weight:800;letter-spacing:-.025em;color:#f2fffc;text-shadow:0 8px 40px rgba(0,0,0,.35)}
  h1 em{font-style:normal;color:#5ef5db;position:relative;display:inline-block}
  h1 em:after{content:"";position:absolute;left:2px;right:0;bottom:8px;height:10px;background:linear-gradient(90deg,rgba(73,239,214,.32),transparent);z-index:-1;border-radius:4px}
  .subtitle{margin-top:23px;font-size:21.5px;line-height:1.65;color:#b2d3d9;letter-spacing:.01em}
  .subtitle b{color:#effffb;font-weight:650}
  .feature-tags{display:flex;flex-wrap:wrap;gap:9px;margin-top:27px}
  .feature-tags span{padding:8px 14px;border:1px solid rgba(104,185,191,.23);border-radius:999px;background:rgba(8,33,44,.56);font-size:15px;color:#9bc6cc;letter-spacing:.02em}
  .feature-tags span b{color:#7ff6e4;font-weight:600;margin-right:5px;font-family:Bahnschrift,sans-serif}
  .rule{margin-top:30px;width:120px;height:2px;background:linear-gradient(90deg,#58f5db,transparent)}
  .bottom{position:absolute;left:86px;bottom:52px;display:flex;align-items:center;gap:14px;color:#708d99;font-size:15px;letter-spacing:.05em;z-index:6}
  .bottom b{color:#9bbdc3;font-weight:500}.bottom i{width:4px;height:4px;border-radius:50%;background:#476773}
  .visual{position:absolute;left:705px;top:118px;width:1200px;height:720px;z-index:3;perspective:1700px}
  .frame{position:absolute;left:0;top:0;width:1120px;height:638px;border-radius:18px;overflow:hidden;border:1px solid rgba(110,241,223,.42);background:#050b12;box-shadow:0 42px 100px rgba(0,0,0,.62),0 0 0 1px rgba(0,0,0,.4),0 0 80px rgba(42,223,195,.16);transform:rotateY(-12deg) rotateX(2.2deg) rotateZ(0.4deg);transform-origin:left center}
  .frame img{width:100%;height:100%;object-fit:cover;object-position:left top;display:block}
  .frame:after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.08),transparent 22%,transparent 78%,rgba(2,10,16,.3));pointer-events:none}
  .glowline{position:absolute;left:93px;top:-14px;width:260px;height:2px;background:linear-gradient(90deg,transparent,#66ffe5,transparent);filter:blur(.4px);opacity:.8}
  .float{position:absolute;z-index:8;background:rgba(5,20,29,.92);border:1px solid rgba(83,235,213,.4);border-radius:12px;padding:14px 18px;box-shadow:0 18px 42px rgba(0,0,0,.5),0 0 32px rgba(47,225,201,.09);backdrop-filter:blur(10px)}
  .float .k{font-family:Bahnschrift,"Segoe UI",sans-serif;font-size:11px;letter-spacing:.14em;color:#67cfbf;margin-bottom:6px}
  .float .v{font-family:Bahnschrift,"Segoe UI",sans-serif;font-size:31px;font-weight:600;color:#ecfffb;line-height:1}
  .float .v small{font-family:"Noto Sans SC",sans-serif;font-size:13px;color:#91bcc0;font-weight:400;margin-left:5px}
  .float .row{display:flex;gap:18px;align-items:flex-end}
  .float.f1{right:330px;top:74px;animation:none}
  .float.f2{right:322px;bottom:106px;border-color:rgba(255,201,107,.36);background:rgba(17,19,18,.92)}
  .float.f2 .k{color:#e4c581}.float.f2 .v{color:#ffe4ae}
  .float.f3{right:438px;bottom:36px;padding:11px 16px;border-color:rgba(96,180,204,.3)}
  .float.f3 .v{font-size:22px}
  .corner{position:absolute;right:60px;top:58px;width:130px;height:130px;border-top:1px solid rgba(91,241,219,.3);border-right:1px solid rgba(91,241,219,.3);border-radius:0 24px 0 0;z-index:2}
  .label{position:absolute;right:74px;bottom:52px;z-index:9;text-align:right;color:#6f8f9a;font-family:Bahnschrift,sans-serif;font-size:12px;letter-spacing:.13em;line-height:1.8}
</style></head><body>
<div class="cover">
  <div class="grid"></div><div class="noise"></div><div class="orb a"></div><div class="orb b"></div><div class="corner"></div>
  <div class="left">
    <div class="brand"><div class="mark">A</div>云栖低空<span class="en">AIRGRID</span></div>
    <div class="track"><i></i>中源校客松 · 郑航站 · 04 赛道</div>
    <h1>让低空经济<br><em>选对地方</em>，<br>算清回报</h1>
    <div class="subtitle"><b>AI 低空经济基础设施选址与投资决策平台</b><br>把一句投资意向，变成可计算、可解释、可落地的建设方案。</div>
    <div class="feature-tags"><span><b>01</b>自然语言投资意图</span><span><b>02</b>预算约束组合优化</span><span><b>03</b>3D 城市数字孪生</span><span><b>04</b>一键可行性报告</span></div>
    <div class="rule"></div>
  </div>
  <div class="visual">
    <div class="glowline"></div>
    <div class="frame"><img src="hero-1920.png"></div>
    <div class="float f1"><div class="k">推荐建设方案 · 模拟</div><div class="row"><div class="v">6<small>座起降站</small></div><div class="v">45.0<small>% 需求覆盖</small></div></div></div>
    <div class="float f2"><div class="k">静态投资回收期</div><div class="v">4.28<small>年</small></div></div>
    <div class="float f3"><div class="k">AI 负责理解和解释</div><div class="v">算法负责计算 · 孪生负责表达</div></div>
  </div>
  <div class="label">DECISION INTELLIGENCE FOR LOW-ALTITUDE ECONOMY<br>SIMULATED DATA · DEMO PROTOTYPE · 2026.12.20</div>
  <div class="bottom"><b>可现场演示原型</b><i></i><b>AI × 运筹优化 × 3D 数字孪生</b><i></i><span>所有数据为自制模拟数据</span></div>
</div></body></html>`;
fs.writeFileSync(path.join(root, 'deliverables', 'assets', 'cover.html'), html, 'utf8');
const browser = await chromium.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: true });
const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
await page.goto('file:///' + path.join(root, 'deliverables', 'assets', 'cover.html').replace(/\\/g, '/'), { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(root, 'deliverables', 'cover.png') });
await browser.close();
console.log('cover.png generated');
