"use client";

import { useEffect, useRef, useState } from "react";

export default function ZipReveal() {
  const [done, setDone] = useState(false);
  const left = useRef<SVGPathElement>(null);
  const right = useRef<SVGPathElement>(null);
  const slider = useRef<SVGGElement>(null);
  const cover = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (done) return;
    const finish = () => setDone(true);
    if ((location.hash && location.hash !== "#top") || window.scrollY > 8 || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    let start: number | undefined;
    let frame = 0;
    let w = 0, h = 0;
    const resize = () => {
      w = cover.current?.clientWidth ?? 0;
      h = cover.current?.clientHeight ?? 0;
    };
    resize();
    window.addEventListener("resize", resize);
    function draw(now: number) {
      if (!left.current || !right.current || !slider.current || !cover.current) return;
      if (!w || !h) return finish();
      start ??= now;
      const t = Math.min(1, (now - start) / 2600);
      const progress = t * (.48 + .52 * t);
      const y = 30 + progress * h * 1.76;
      // Keep the two embroidered edges joined below the pull.
      const center = (v: number) => w * (.5 - .17 * Math.cos(Math.PI * v));
      let a = "", b = "";
      // Start both dash patterns at the closed end so the teeth stay aligned.
      for (let i = 56; i >= 0; i--) {
        const row = -40 + (h + 80) * i / 56;
        const v = row / h;
        const spread = w * Math.pow(Math.max(0, (y - row) / h), 1.6) * 1.95;
        const x = center(v);
        const command = i === 56 ? "M" : "L";
        a += `${command}${(x - spread).toFixed(2)} ${row.toFixed(2)}`;
        b += `${command}${(x + spread).toFixed(2)} ${row.toFixed(2)}`;
      }
      left.current.setAttribute("d", a + ` H-60 V${h + 40} Z`);
      right.current.setAttribute("d", b + ` H${w + 60} V${h + 40} Z`);
      const slope = (center((y + 1) / h) - center((y - 1) / h)) / 2;
      const angle = -Math.atan(slope) * 180 / Math.PI;
      slider.current.setAttribute("transform", `translate(${center(y / h)} ${y}) rotate(${angle}) scale(${w < 600 ? .58 : .78})`);
      if (now === start) {
        cover.current.querySelectorAll(".zip-layer").forEach(layer => layer.removeAttribute("viewBox"));
        cover.current.dataset.ready = "true";
      }
      if (t < 1) frame = requestAnimationFrame(draw);
      else finish();
    }
    function key(event: KeyboardEvent) {
      if (event.key === "Escape" || event.key === "Tab") finish();
    }
    const onScroll = () => { if (window.scrollY > 8) finish(); };
    frame = requestAnimationFrame(draw);
    window.addEventListener("scroll", onScroll);
    window.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", key);
    };
  }, [done]);

  if (done) return null;
  return (
    <button ref={cover} className="zip-cover" aria-label="Skip zipper introduction" onClick={() => setDone(true)}>
      <svg className="zip-moving" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="zip-cloth" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="52%" y2="75%">
            <stop stopColor="#151329"/><stop offset=".72" stopColor="#302449"/><stop offset="1" stopColor="#19152e"/>
          </linearGradient>
          <linearGradient id="zip-brass">
            <stop stopColor="#aa7740"/><stop offset=".36" stopColor="#fff1bb"/><stop offset="1" stopColor="#cc9456"/>
          </linearGradient>
          <linearGradient id="zip-lilac" x2="1" y2="1">
            <stop stopColor="#392d54"/><stop offset=".65" stopColor="#694971"/><stop offset="1" stopColor="#362744"/>
          </linearGradient>
          <radialGradient id="zip-light">
            <stop stopColor="#fff8da"/><stop offset=".22" stopColor="#ffc179" stopOpacity=".72"/>
            <stop offset="1" stopColor="#ff989d" stopOpacity="0"/>
          </radialGradient>
          <path id="zip-left" ref={left} d="M670 740V700C670 467 330 233 330 0V-40H-60V740Z"/>
          <path id="zip-right" ref={right} d="M670 740V700C670 467 330 233 330 0V-40H1060V740Z"/>
          <clipPath id="zip-panels"><use href="#zip-left"/><use href="#zip-right"/></clipPath>
          <path id="zip-peak" d="M-14 6L-4 -6L0 -1L5 -8L15 6M-8 -1L-4 1L-2 -3M1 -2L5 0L7 -2L11 1"/>
        </defs>
        <svg className="zip-layer" viewBox="0 0 1000 700" preserveAspectRatio="none">
          <use href="#zip-left" fill="url(#zip-lilac)"/>
          <use href="#zip-right" fill="url(#zip-cloth)"/>
        </svg>
        <g className="zip-sky" clipPath="url(#zip-panels)">
          <svg width="100%" height="100%" viewBox="0 0 1000 700" preserveAspectRatio="none">
            <g fill="none" stroke="#f1caad" strokeWidth=".8" strokeLinejoin="round">
              {[0, 9, 20, 34, 51, 72].map((offset, i) => (
                <path key={offset} opacity={.38 - i * .055} transform={`translate(0 ${offset})`}
                  vectorEffect="non-scaling-stroke"
                  d="M-10 508L84 438L109 450L192 364L227 405L248 391L323 466L371 441L465 519L547 468L581 480L657 380L684 400L765 287L803 348L826 337L897 428L945 390L1010 444"/>
              ))}
            </g>
          </svg>
          {Array.from({length:36}, (_, i) => (
            <circle key={i} cx={`${(i * 37 + 4) % 99}%`} cy={`${(i * i * 7 + 13 * i + 3) % 45}%`}
              r={i % 5 === 0 ? 1.45 : .8} fill="#ffe2bc" opacity={.22 + i % 4 * .13}/>
          ))}
          <svg x="75%" y="22%" width="clamp(28px,4vw,60px)" height="clamp(28px,4vw,60px)" viewBox="0 0 60 60">
            <path fill="#ffe4bd" d="M35 4A26 26 0 1 0 56 39A25 25 0 0 1 35 4Z"/>
            <path fill="#fff2d3" d="M44 12L46 20L52 22L46 24L44 32L42 24L36 22L42 20Z"/>
          </svg>
        </g>
        <svg className="zip-layer" viewBox="0 0 1000 700" preserveAspectRatio="none" fill="none" strokeLinejoin="round">
          <g stroke="#edb995" opacity=".22" strokeWidth="clamp(18px, 3vw, 30px)" strokeDasharray="1 5">
            <use href="#zip-left"/><use href="#zip-right"/>
          </g>
          <g stroke="#291e36" strokeWidth="clamp(12px, 2vw, 20px)">
            <use href="#zip-left"/><use href="#zip-right"/>
          </g>
          <g stroke="#efd399" strokeWidth="clamp(6px, 1vw, 10px)" strokeDasharray="3 2.5">
            <use href="#zip-left"/><use href="#zip-right"/>
          </g>
        </svg>
        <g className="zip-pull" ref={slider} fill="url(#zip-brass)" stroke="#80592d">
          <circle cy="-15" r="84" stroke="none" fill="url(#zip-light)"/>
          <path d="M-23 -17 Q0 -28 23 -17 L16 16 Q0 24 -16 16Z"/>
          <rect x="-9" y="-14" width="18" height="28" rx="8" fill="#392849"/>
          <g className="zip-charm">
            <path d="M-13 6H13L23 56Q0 76 -23 56Z"/>
            <path d="M-10 11H10L19 54Q0 69 -19 54Z" fill="#30233f"/>
            <rect x="-5" y="-10" width="10" height="32" rx="5"/>
            <use href="#zip-peak" y="44" stroke="#ffdfa3" strokeWidth="1.8" strokeLinejoin="round" fill="none"/>
          </g>
        </g>
      </svg>
    </button>
  );
}
