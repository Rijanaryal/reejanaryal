"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownToLine, Check, Code2, Copy, Eye, Globe2, Orbit, Pause, Play,
  RotateCcw, Sparkles, Undo2, Waves, Flower2,
} from "lucide-react";
import { matchLocally, isDesign, presets, scenes, type Design, type Scene } from "@/lib/studio";
import { studioHTML } from "@/lib/studio-html";
import styles from "./CodeStudio.module.css";

const icons = { waves: Waves, bloom: Flower2, globe: Globe2, galaxy: Orbit };
const colors = { primary: "Primary", accent: "Accent", background: "Background" };
const initial = presets.waves;

export default function CodeStudio({ aiEnabled }: { aiEnabled: boolean }) {
  const [design, setDesign] = useState(initial);
  const [history, setHistory] = useState<Design[]>([]);
  const [prompt, setPrompt] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [code, setCode] = useState(false);
  const [paused, setPaused] = useState(true);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const preview = useRef<HTMLIFrameElement>(null);
  const workspace = useRef<HTMLDivElement>(null);
  const source = useRef<HTMLPreElement>(null);
  const dragging = useRef(false);
  const slide = {
    onPointerDown: () => { dragging.current = false; },
    onPointerUp: () => { dragging.current = false; },
    onPointerCancel: () => { dragging.current = false; },
    onBlur: () => { dragging.current = false; },
    onKeyDown: () => { dragging.current = false; },
  };
  const html = useMemo(() => studioHTML(design), [design]);
  const previewHTML = useMemo(() => studioHTML(presets[design.scene], true), [design.scene]);
  const playing = visible && !paused && !code;

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(preference.matches);
    update();
    preference.addEventListener("change", update);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(workspace.current!);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", update);
    };
  }, []);

  // A sandboxed srcDoc has an opaque origin. Only send the public drawing settings.
  const syncPlayback = useCallback(() => {
    preview.current?.contentWindow?.postMessage({ type: "studio", design, playing }, "*");
  }, [design, playing]);
  useEffect(syncPlayback, [syncPlayback]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timer);
  }, [copied]);

  function apply(next: Design, status = "", continuous = false) {
    if ((Object.keys(design) as (keyof Design)[]).some(key => design[key] !== next[key])) {
      if (!continuous || !dragging.current) setHistory(previous => [...previous.slice(-19), design]);
      dragging.current = continuous;
      setDesign(next);
    }
    setCopied(false);
    setMessage(status);
  }

  async function generate() {
    const brief = prompt.trim();
    if (!brief || busy) return;
    setBusy(true);
    let result: Design | null = null;
    if (aiEnabled) {
      try {
        const response = await fetch("/api/studio", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ prompt: brief, design }),
          signal: AbortSignal.timeout(15000),
        });
        const data = await response.json();
        if (response.ok && data.mode === "ai" && isDesign(data.design)) result = data.design;
      } catch {
        // Local matching works without an API connection.
      }
    }
    const next = result ?? matchLocally(brief, design);
    if (next) {
      apply(next, result ? "AI design applied." : aiEnabled ? "AI unavailable. Used local matching." : "Matched locally. Try another change.");
      setPrompt("");
      setCode(false);
    } else {
      setMessage("Try a scene, color or speed, like “slow gold waves”.");
    }
    setBusy(false);
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(html);
      setCopied(true);
      setMessage("HTML copied.");
    } catch {
      setCode(true);
      setMessage("Select and copy the code, or download the HTML.");
      requestAnimationFrame(() => {
        if (source.current) window.getSelection()?.selectAllChildren(source.current);
      });
    }
  }

  function download() {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    link.download = `rijan-${design.scene}.html`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  return (
    <section id="studio" data-visible={visible} className={styles.studio} aria-labelledby="studio-heading">
      <div className={styles.heading}>
        <div>
          <span className={styles.eyebrow}><Sparkles size={15} /> Creative coding</span>
          <h2 id="studio-heading">AI Code Studio</h2>
        </div>
        <p>Make an animation from a short prompt. Choose waves, a flower, a globe or a galaxy, then add colors and speed. Download it as HTML.</p>
      </div>
      <div className={styles.workspace} ref={workspace}>
        <div className={styles.editor}>
          <div className={styles.toolbar}>
            <div className={styles.tabs} role="group" aria-label="Studio view">
              <button aria-pressed={!code} onClick={() => setCode(false)}><Eye />Preview</button>
              <button aria-pressed={code} onClick={() => setCode(true)}><Code2 />Code</button>
            </div>
            <div className={styles.actions}>
              <button title={paused ? "Play animation" : "Pause animation"} disabled={code}
                aria-label={paused ? "Play animation" : "Pause animation"} onClick={() => setPaused(!paused)}>
                {paused ? <Play /> : <Pause />}
              </button>
              <button title="Copy HTML" aria-label="Copy HTML" onClick={copyCode}>{copied ? <Check /> : <Copy />}</button>
              <button title="Download HTML" aria-label="Download HTML" onClick={download}><ArrowDownToLine /><span>HTML</span></button>
            </div>
          </div>
          <div className={styles.stage}>
            <iframe ref={preview} title={`Interactive preview of ${scenes[design.scene]}`}
              sandbox="allow-scripts" srcDoc={previewHTML} onLoad={syncPlayback} hidden={code} />
            {code && <pre ref={source} tabIndex={0} data-lenis-prevent="" aria-label="HTML source"><code>{html}</code></pre>}
          </div>
          <div className={styles.caption}>
            <span>{code ? `${design.scene}.html` : scenes[design.scene]}</span>
            <span>{code ? "HTML · CSS · JS" : paused ? "Paused" : "Move or touch to interact"}</span>
          </div>
        </div>
        <div className={styles.controls}>
          <form onSubmit={event => { event.preventDefault(); generate(); }}>
            <div className={styles.row}>
              <label htmlFor="motion-prompt">Your prompt</label>
              <span>{aiEnabled ? "OpenAI" : "Local matching"}</span>
            </div>
            <div className={styles.composer}>
              <textarea id="motion-prompt" rows={2} maxLength={300} value={prompt} readOnly={busy}
                placeholder="Try “Slow blue waves with a pink accent”"
                onChange={event => setPrompt(event.target.value)}
                onKeyDown={event => {
                  if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                    event.preventDefault();
                    generate();
                  }
                }} />
              <button type="submit" disabled={busy || !prompt.trim()}><Sparkles />{busy ? "Designing…" : "Generate"}</button>
            </div>
            <div className={styles.examples}>
              <span>Tap an example to edit</span>
              {["Slow gold flower on navy", "Fast pink galaxy", "Dense blue globe", "Make it slower"].map(example =>
                <button key={example} type="button" disabled={busy} onClick={() => { setPrompt(example); setMessage("Press Generate to preview your changes."); }}>{example}</button>
              )}
            </div>
            <div className={styles.status} role="status">{message || (aiEnabled ? "Prompts are sent to OpenAI." : "Use a follow-up to change the current scene.")}</div>
          </form>
          <fieldset disabled={busy}>
            <legend>Scene</legend>
            <div className={styles.scenes}>
              {(Object.keys(scenes) as Scene[]).map(scene => {
                const Icon = icons[scene];
                return <button key={scene} aria-pressed={design.scene === scene}
                  onClick={() => { apply(presets[scene]); setCode(false); }}><Icon />{scenes[scene]}</button>;
              })}
            </div>
            <div className={styles.tweaks}>
              <div className={styles.row}>
                <span>Palette</span>
                <div className={styles.swatches}>
                  {(Object.keys(colors) as (keyof typeof colors)[]).map(key =>
                    <input key={key} type="color" title={colors[key]} aria-label={`${colors[key]} color`}
                      value={design[key]} onChange={event => apply({ ...design, [key]: event.target.value })} />
                  )}
                </div>
              </div>
              <div className={styles.row}>
                <label htmlFor="motion-speed">Speed</label>
                <input id="motion-speed" type="range" min=".2" max="2" step=".01" {...slide}
                  value={design.speed} onChange={event => apply({ ...design, speed: Number(event.target.value) }, "", true)} />
                <output htmlFor="motion-speed">{design.speed}×</output>
              </div>
              <div className={styles.row}>
                <label htmlFor="motion-density">Density</label>
                <input id="motion-density" type="range" min=".5" max="1.5" step=".01" {...slide}
                  value={design.density} onChange={event => apply({ ...design, density: Number(event.target.value) }, "", true)} />
                <output htmlFor="motion-density">{Math.round(design.density * 100)}%</output>
              </div>
            </div>
            <div className={styles.history}>
              <button disabled={!history.length} onClick={() => {
                setDesign(history[history.length - 1]);
                setHistory(history.slice(0, -1));
                setCopied(false);
                setMessage("Change undone.");
              }}><Undo2 />Undo</button>
              <button onClick={() => { apply(initial, "Restored the original design."); setPrompt(""); }}><RotateCcw />Reset</button>
            </div>
          </fieldset>
        </div>
      </div>
    </section>
  );
}

