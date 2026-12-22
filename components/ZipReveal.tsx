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
      const progress = t * (.65 + .35 * t);
      const y = 30 + progress * h * 1.76;
      // Follow the lavender/plum split, keeping both fabric edges joined below the pull.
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
      if (now === start) cover.current.dataset.ready = "true";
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
      <svg className="zip-rest" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H33C33 33 67 67 67 100H0Z" fill="#816a97"/>
        <path d="M33 0C33 33 67 67 67 100" vectorEffect="non-scaling-stroke" fill="none" stroke="#efd399" strokeDasharray="2.5 2" strokeWidth="9"/>
      </svg>
      <svg className="zip-moving" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="zip-cloth" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="52%" y2="75%">
            <stop stopColor="#261d34"/><stop offset=".72" stopColor="#59446d"/><stop offset="1" stopColor="#382943"/>
          </linearGradient>
          <linearGradient id="zip-brass">
            <stop stopColor="#aa7740"/><stop offset=".36" stopColor="#fff1bb"/><stop offset="1" stopColor="#cc9456"/>
          </linearGradient>
          <linearGradient id="zip-lilac" x2="1" y2="1">
            <stop stopColor="#59446d"/><stop offset=".65" stopColor="#9278a9"/><stop offset="1" stopColor="#614f74"/>
          </linearGradient>
          <path id="zip-left" ref={left}/>
          <path id="zip-right" ref={right}/>
        </defs>
        <use href="#zip-left" fill="url(#zip-lilac)"/>
        <use href="#zip-right" fill="url(#zip-cloth)"/>
        <g fill="none" strokeLinejoin="round">
          <g stroke="#291e36" strokeWidth="clamp(12px, 2vw, 20px)">
            <use href="#zip-left"/><use href="#zip-right"/>
          </g>
          <g stroke="#efd399" strokeWidth="clamp(6px, 1vw, 10px)" strokeDasharray="2.5 2">
            <use href="#zip-left"/><use href="#zip-right"/>
          </g>
        </g>
        <g ref={slider} fill="url(#zip-brass)" stroke="#80592d">
          <path d="M-18 -16 Q0 -25 18 -16 L12 15 Q0 22 -12 15Z"/>
          <rect x="-5" y="-11" width="10" height="25" rx="5"/>
          <path fillRule="evenodd" d="M-8 0H8L14 48Q0 57 -14 48Z M-5 25L-7 43H7L5 25Z"/>
        </g>
      </svg>
    </button>
  );
}
