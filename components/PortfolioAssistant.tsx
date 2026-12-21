"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, LogOut, Minus, Sparkles, X } from "lucide-react";
import { projects } from "@/lib/portfolio";

type Message = { role: "user" | "assistant"; content: string };
type Provider = "local" | "openai" | "portfolio";
const modes = { local: "Local AI", openai: "OpenAI", portfolio: "Portfolio guide" };
const storageKey = "rijan-chat-demo";
const allowance = 2;

function Robot() {
  return (
    <svg className="bot-mark" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 13V7" stroke="#f5deac" strokeWidth="2.5" />
      <circle cx="24" cy="6" r="3.2" fill="#ffda85" />
      <rect x="2" y="21" width="44" height="12" rx="5" fill="#cdafea" />
      <path d="M7 23Q7 12 18 12H30Q41 12 41 23V30Q41 39 32 39H24L16 44V39Q7 38 7 30Z" fill="#f7efff" />
      <rect x="11" y="17" width="26" height="17" rx="8.5" fill="#37264c" />
      <g className="bot-eyes" fill="#e8c6ff">
        <rect x="17" y="22" width="4" height="7" rx="2" />
        <rect x="27" y="22" width="4" height="7" rx="2" />
      </g>
    </svg>
  );
}

function Reply({ content, question }: { content: string; question: string }) {
  const project = projects.find(p => question.toLowerCase().includes(p.name.toLowerCase()));
  return <>
    {content.split(/```/).map((part, i) => i % 2
      ? <pre key={i}><code>{part.replace(/^[a-z0-9+#-]*\n/i, "")}</code></pre>
      : <span key={i}>{part.split(/(\*\*[^*]+\*\*)/g).map((text, j) =>
          j % 2 ? <strong key={j}>{text.slice(2, -2)}</strong> : text)}</span>)}
    {project?.live && <a href={project.live} target="_blank" rel="noreferrer">Open {project.name} <ArrowUpRight size={14}/></a>}
    {/resume|\bcv\b/i.test(question) && <a href="/resume.pdf" target="_blank" rel="noreferrer">View résumé <ArrowUpRight size={14}/></a>}
    {/contact|email|hire/i.test(question) && <a href="mailto:aryalreejan87@gmail.com">Email Rijan <ArrowUpRight size={14}/></a>}
  </>;
}

function DemoAccess({ onEnter }: { onEnter: (name: string) => void }) {
  const [signup, setSignup] = useState(false);
  const [name, setName] = useState("");
  return (
    <form className="bot-gate" onSubmit={event => {
      event.preventDefault();
      onEnter(signup ? name.trim() || "New visitor" : "Demo visitor");
    }}>
      <h3>Continue the conversation</h3>
      <p>You’ve used both guest questions. This is a demo. No real account or password is needed.</p>
      <div className="bot-tabs">
        <button type="button" aria-pressed={!signup} onClick={() => setSignup(false)}>Log in</button>
        <button type="button" aria-pressed={signup} onClick={() => setSignup(true)}>Sign up</button>
      </div>
      {signup && <input value={name} maxLength={24} autoComplete="off" aria-label="Demo nickname"
        placeholder="Choose a nickname (optional)" onChange={e => setName(e.target.value)} />}
      <button className="bot-continue">{signup ? "Create demo profile" : "Log in as demo visitor"} <ArrowUpRight size={16}/></button>
    </form>
  );
}

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [provider, setProvider] = useState<Provider>();
  const [used, setUsed] = useState(0);
  const [visitor, setVisitor] = useState("");
  const list = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const composer = useRef<HTMLInputElement>(null);
  const pending = useRef<AbortController | null>(null);
  const gated = !visitor && used >= allowance;

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(storageKey) || "{}");
      if (Number.isInteger(saved.used)) setUsed(Math.max(0, Math.min(allowance, saved.used)));
      if (typeof saved.visitor === "string") setVisitor(saved.visitor.slice(0, 24));
    } catch { /* Private browsing may disable storage. */ }
    return () => pending.current?.abort();
  }, []);

  function saveAccess(count: number, name: string) {
    setUsed(count);
    setVisitor(name);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ used: count, visitor: name }));
    } catch { /* The in-memory demo still works. */ }
  }

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    fetch("/api/chat", { signal: controller.signal, cache: "no-store" })
      .then(response => response.json())
      .then(data => setProvider(data.provider))
      .catch(() => { if (!controller.signal.aborted) setProvider(undefined); });
    return () => controller.abort();
  }, [open]);

  useEffect(() => {
    const log = list.current;
    if (!log) return;
    const last = log.lastElementChild;
    if (!last) return;
    // Keep long replies readable from their first line when the demo panel appears.
    const start = last.getBoundingClientRect().top - log.getBoundingClientRect().top + log.scrollTop;
    log.scrollTop = last.clientHeight > log.clientHeight ? start : log.scrollHeight;
  }, [messages, busy, open, gated, error]);

  useEffect(() => {
    if (open && !gated && window.matchMedia("(pointer: fine)").matches) composer.current?.focus({ preventScroll: true });
  }, [open, gated]);

  function dismiss() {
    setOpen(false);
    launcher.current?.focus({ preventScroll: true });
  }

  async function send(value: string) {
    const question = value.trim();
    if (!question || gated || pending.current) return;
    const next: Message[] = [...messages, { role: "user", content: question }];
    const controller = new AbortController();
    pending.current = controller;
    setMessages(next);
    setInput("");
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-9) }),
        signal: controller.signal,
      });
      const data = await response.json();
      if (!response.ok || !data.reply?.trim()) throw new Error(data.error || "No answer received. Please try again.");
      setMessages([...next, { role: "assistant", content: data.reply }]);
      if (!visitor) saveAccess(used + 1, "");
    } catch (err) {
      setMessages(messages);
      setInput(question);
      if (!controller.signal.aborted) setError(err instanceof Error ? err.message : "Couldn’t connect. Try again.");
    } finally {
      pending.current = null;
      setBusy(false);
    }
  }

  return (
    <>
      <button className="assistant-launcher" ref={launcher} onClick={() => open ? dismiss() : setOpen(true)}
        aria-label={open ? "Close Rijan AI" : "Open Rijan AI"} aria-expanded={open}>
        {open ? <X /> : <Robot />}
      </button>
      {open && (
        <aside className="assistant-panel" aria-label="Rijan AI" onKeyDown={event => { if (event.key === "Escape") dismiss(); }}>
          <div className="assistant-head">
            <div className="assistant-avatar"><Robot /></div>
            <div><b>Rijan AI</b><span>{provider ? modes[provider] : "Connecting…"} · {visitor ? `Demo / ${visitor}` : "Guest"}</span></div>
            {visitor && <button disabled={busy} aria-label="Log out of demo" title="Log out of demo" onClick={() => saveAccess(used, "")}><LogOut size={17}/></button>}
            <button onClick={dismiss} aria-label="Minimize chat"><Minus size={20}/></button>
          </div>
          <div className="assistant-messages" ref={list} role="log" data-lenis-prevent="">
            {!messages.length && !gated && <div className="bot-welcome">
              <h3>Namaste{visitor ? `, ${visitor}` : ""}.</h3>
              <p>{provider === "portfolio" ? "Ask about Rijan’s skills, projects or studies." :
                "Ask me a question, explore Rijan’s work or get help with code."}</p>
              {["What has Rijan built?", "Rijan’s skills", ...(provider === "portfolio" ? ["Contact Rijan"] : ["Explain how a rainbow forms."])].map(question =>
                <button key={question} onClick={() => send(question)}>{question} <ArrowUpRight size={15}/></button>)}
              <a className="assistant-studio" href="#studio" onClick={() => setOpen(false)}><Sparkles size={14}/> Try AI Code Studio</a>
            </div>}
            {!messages.length && gated && <div className="bot-welcome"><h3>Welcome back.</h3></div>}
            {messages.map((message, index) => (
              <div className={`assistant-message ${message.role}`} key={index}>
                {message.role === "user" ? message.content : <Reply content={message.content} question={messages[index-1].content} />}
              </div>
            ))}
            {busy && <div className="assistant-message assistant bot-thinking" role="status">Thinking…</div>}
            {error && <p role="alert">{error}</p>}
          </div>
          {gated ? <DemoAccess onEnter={name => saveAccess(used, name)} /> : (
            <div className="bot-bottom">
              <form className="assistant-input" onSubmit={event => { event.preventDefault(); send(input); }}>
                <input ref={composer} value={input} maxLength={1500} readOnly={busy} aria-label="Message Rijan AI"
                  placeholder={provider === "portfolio" ? "Ask about Rijan…" : "Ask anything…"} onChange={event => setInput(event.target.value)} />
                {busy ? <button type="button" key="stop" aria-label="Stop response" onClick={() => pending.current?.abort()}><X size={17}/></button>
                  : <button type="submit" key="send" disabled={!input.trim()} aria-label="Send message"><ArrowUp size={20}/></button>}
              </form>
              <p className="assistant-footnote">
                {visitor ? "Demo session" : `${allowance - used} guest question${used ? "" : "s"} left`} · {provider === "openai" ? "Sent to OpenAI" : "AI can make mistakes"}
              </p>
            </div>
          )}
        </aside>
      )}
    </>
  );
}
