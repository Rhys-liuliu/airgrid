import React, { useEffect, useRef, useState } from 'react';
import {
  Brain, ChevronDown, ChevronUp, Loader2, Send, Settings, Sparkles, Wifi, WifiOff,
} from 'lucide-react';

const SUGGESTIONS = [
  '预算降到 300 万',
  '更重视航空港物流',
  '改为回本优先',
  '改成覆盖优先',
  '解读当前方案',
];

function AssistantMessage({ message, llmLoading, llmStatus }) {
  const [expanded, setExpanded] = useState(false);
  const n = message.narrative;
  const bullets = n?.bullets ?? [];
  const visibleBullets = expanded ? bullets : bullets.slice(0, 3);
  const hasMore = bullets.length > 3;
  return (
    <div className="msg-row assistant">
      <div className="assistant-avatar"><Sparkles size={14} /></div>
      <div className="assistant-bubble">
        <div className="assistant-name"><span>AIRGRID COPILOT</span><i>基于求解结果生成</i></div>
        <div className="ai-title">{n.title}</div>
        <p className="ai-lead">{n.lead}</p>
        {visibleBullets.length > 0 && (
          <div className="ai-bullets">
            {visibleBullets.map((b, i) => (
              <div className="ai-bullet" key={`${b.label}-${i}`}>
                <span className="ai-bullet-mark" />
                <div><b>{b.label}</b><span>{b.text}</span></div>
              </div>
            ))}
          </div>
        )}
        {hasMore && (
          <button className="ai-expand" onClick={() => setExpanded((v) => !v)}>
            {expanded ? <>收起依据 <ChevronUp size={13} /></> : <>展开全部 {bullets.length} 条依据 <ChevronDown size={13} /></>}
          </button>
        )}
        {n.insight && (
          <div className="ai-insight">
            <span className="ai-insight-label"><Brain size={13} /> 决策洞察</span>
            <p>{n.insight}</p>
          </div>
        )}
        {message.llmInsight && (
          <div className="ai-llm">
            <span className="ai-llm-label"><Sparkles size={13} /> AI 深度解读{message.llmModel ? ` · ${message.llmModel}` : ''}</span>
            <p>{message.llmInsight}</p>
          </div>
        )}
        {llmLoading && (
          <div className="ai-llm loading">
            <Loader2 size={13} className="spin" />
            <span>云端 LLM 正在结合事实包生成深度解读…失败时自动使用本地引擎</span>
          </div>
        )}
        {!message.llmInsight && !llmLoading && llmStatus === 'offline' && message.latest && (
          <div className="ai-llm-note"><WifiOff size={12} /> 当前使用本地结构化语义引擎，数值与解释均已完成；配置 LLM 后可获得增强解读。</div>
        )}
        <div className="ai-footer">{n.footer}</div>
      </div>
    </div>
  );
}

export default function AssistantPanel({
  messages, processing, llmStatus, llmLoadingId, onSend, onQuickPrompt, onOpenSettings,
}) {
  const [input, setInput] = useState('');
  const chatRef = useRef(null);
  const innerRef = useRef(null);
  const lastCountRef = useRef(messages.length);

  useEffect(() => {
    const chat = chatRef.current;
    const inner = innerRef.current;
    if (!chat || !inner) return;
    if (messages.length > 2 && messages.length !== lastCountRef.current) {
      const rows = inner.querySelectorAll('.msg-row');
      const lastRow = rows[rows.length - 1];
      const userRow = rows[rows.length - 2];
      const target = (lastRow?.classList.contains('assistant') && userRow?.classList.contains('user') ? userRow : lastRow) ?? lastRow;
      if (target) {
        requestAnimationFrame(() => chat.scrollTo({ top: Math.max(0, target.offsetTop - 8), behavior: 'smooth' }));
      }
    }
    lastCountRef.current = messages.length;
  }, [messages.length, processing]);

  const submit = (text) => {
    const clean = String(text ?? '').trim();
    if (!clean || processing) return;
    setInput('');
    onSend(clean);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit(input);
    }
  };

  const statusMeta = llmStatus === 'online'
    ? { label: '云端 LLM 在线', cls: 'online', icon: Wifi }
    : llmStatus === 'loading'
      ? { label: 'LLM 增强中', cls: 'loading', icon: Loader2 }
      : { label: '离线语义引擎', cls: 'offline', icon: WifiOff };
  const StatusIcon = statusMeta.icon;

  return (
    <aside className="right-panel">
      <div className="assistant-head">
        <div className="assistant-head-left">
          <div className="copilot-orb"><Sparkles size={17} /></div>
          <div>
            <div className="copilot-title">AI 决策助手 <span>COPILOT</span></div>
            <div className={`copilot-status ${statusMeta.cls}`}>
              <StatusIcon size={11} className={llmStatus === 'loading' ? 'spin' : ''} />
              {statusMeta.label}<i>·</i>郑州低空经济情景
            </div>
          </div>
        </div>
        <button className="icon-btn subtle" title="AI 设置 / 配置 LLM" onClick={onOpenSettings}><Settings size={17} /></button>
      </div>

      <div className="chat-scroll" ref={chatRef}>
        <div className="chat-inner" ref={innerRef}>
          <div className="chat-system-note">
            <span className="sys-dot" />
            所有站点、财务数字均来自本地求解器；AI 只负责理解意图与解释决策。
          </div>
          {messages.map((m) => (
            m.role === 'user' ? (
              <div className="msg-row user" key={m.id}>
                <div className="user-bubble">{m.text}</div>
                <div className="user-avatar">你</div>
              </div>
            ) : (
              <AssistantMessage key={m.id} message={m} llmLoading={llmLoadingId === m.id} llmStatus={llmStatus} />
            )
          ))}
          {processing && (
            <div className="msg-row assistant">
              <div className="assistant-avatar"><Loader2 size={14} className="spin" /></div>
              <div className="assistant-bubble processing-bubble">
                <div className="thinking-line"><span className="thinking-dot" />解析投资意图</div>
                <div className="thinking-line"><span className="thinking-dot" />校验预算与偏好约束</div>
                <div className="thinking-line"><span className="thinking-dot" />求解候选站点组合并测算财务</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="assistant-compose">
        <div className="suggest-label"><Sparkles size={12} /> 试试这样追问</div>
        <div className="suggestions">
          {SUGGESTIONS.map((s) => (
            <button key={s} className="suggestion-chip" disabled={processing} onClick={() => onQuickPrompt(s)}>{s}</button>
          ))}
        </div>
        <div className="input-box">
          <textarea
            aria-label="向 AI 决策助手描述你的投资需求"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={2}
            placeholder="例如：预算 400 万，重点发展航空港物流，尽快回本…"
            disabled={processing}
          />
          <button className="send-btn" aria-label="发送" disabled={!input.trim() || processing} onClick={() => submit(input)}>
            {processing ? <Loader2 size={17} className="spin" /> : <Send size={17} />}
          </button>
        </div>
        <div className="compose-hint"><span>Enter 发送 · Shift+Enter 换行</span><span>本地求解 &lt; 0.1s</span></div>
      </div>
    </aside>
  );
}
