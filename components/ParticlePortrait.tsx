"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number; y: number; ox: number; oy: number;
  vx: number; vy: number; color: string; size: number;
};

export default function ParticlePortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const image = new Image();
    image.src = "/images/rijan-portrait.webp";
    let particles: Particle[] = [];
    let width = 0, height = 0, raf = 0;
    let pointer = { x: -9999, y: -9999, active: false };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gap = 4;

    const makeParticles = () => {
      const rect = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const scale = Math.min(width / image.width, height / image.height);
      const drawW = image.width * scale;
      const drawH = image.height * scale;
      const offsetX = (width - drawW) / 2;
      const offsetY = (height - drawH) / 2;

      const sample = document.createElement("canvas");
      sample.width = Math.max(1, Math.floor(width / 2));
      sample.height = Math.max(1, Math.floor(height / 2));
      const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
      if (!sampleCtx) return;
      sampleCtx.drawImage(image, offsetX / 2, offsetY / 2, drawW / 2, drawH / 2);
      const data = sampleCtx.getImageData(0, 0, sample.width, sample.height).data;
      particles = [];

      for (let y = 0; y < sample.height; y += Math.max(2, Math.floor(gap / 2))) {
        for (let x = 0; x < sample.width; x += Math.max(2, Math.floor(gap / 2))) {
          const index = (y * sample.width + x) * 4;
          const alpha = data[index + 3];
          if (alpha < 20) continue;
          const px = x * 2;
          const py = y * 2;
          particles.push({
            x: px, y: py, ox: px, oy: py, vx: 0, vy: 0,
            color: `rgba(${data[index]},${data[index + 1]},${data[index + 2]},${alpha / 255})`,
            size: gap * 0.78,
          });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const radius = window.innerWidth < 700 ? 145 : 205;

      for (const p of particles) {
        if (pointer.active && !reduce) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 0.001;
          if (dist < radius) {
            const force = (1 - dist / radius) * 17;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }
        p.vx += (p.ox - p.x) * 0.045;
        p.vy += (p.oy - p.y) * 0.045;
        p.vx *= 0.84;
        p.vy *= 0.84;
        p.x += p.vx;
        p.y += p.vy;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.58, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    image.onload = () => {
      makeParticles();
      draw();
    };

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };
    const leave = () => { pointer.active = false; pointer.x = -9999; pointer.y = -9999; };
    const resize = () => { if (image.complete && image.naturalWidth) makeParticles(); };

    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div ref={wrapRef} className="particle-wrap" aria-label="Interactive portrait of Rijan">
      <img className="portrait-fallback" src="/images/rijan-portrait.webp" alt="Rijan Aryal wearing traditional dress and a cowboy hat" />
      <canvas ref={canvasRef} className="particle-canvas" />
      <span className="particle-hint">MOVE YOUR CURSOR · BREAK THE IMAGE</span>
    </div>
  );
}
