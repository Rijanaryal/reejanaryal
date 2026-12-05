"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
};

export default function ParticlePortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const image = new Image();
    image.src = "/images/rijan-portrait.webp";
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let raf = 0;
    let active = true;
    const pointer = { x: -9999, y: -9999, active: false };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gap = 6;

    const makeParticles = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const scale = Math.max(width / image.width, height / image.height);
      const sourceWidth = width / scale;
      const sourceHeight = height / scale;
      const sourceX = (image.width - sourceWidth) / 2;
      const sourceY = (image.height - sourceHeight) * 0.4;

      const sample = document.createElement("canvas");
      sample.width = Math.max(1, Math.floor(width / 2));
      sample.height = Math.max(1, Math.floor(height / 2));
      const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
      if (!sampleCtx) return;
      sampleCtx.drawImage(
        image,
        sourceX,
        sourceY,
        sourceWidth,
        sourceHeight,
        0,
        0,
        sample.width,
        sample.height
      );
      const data = sampleCtx.getImageData(0, 0, sample.width, sample.height).data;
      particles = [];

      for (let y = 0; y < sample.height; y += 3) {
        for (let x = 0; x < sample.width; x += 3) {
          const index = (y * sample.width + x) * 4;
          const alpha = data[index + 3];
          if (alpha < 20) continue;
          const px = x * 2;
          const py = y * 2;
          particles.push({
            x: px,
            y: py,
            ox: px,
            oy: py,
            vx: 0,
            vy: 0,
            color: `rgba(${data[index]},${data[index + 1]},${data[index + 2]},${alpha / 255})`,
            size: gap * 0.82,
          });
        }
      }
    };

    const draw = () => {
      if (!active) return;
      ctx.clearRect(0, 0, width, height);
      const radius = window.innerWidth < 700 ? 145 : 205;

      for (const particle of particles) {
        if (pointer.active && !reduce) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy) || 0.001;
          if (distance < radius) {
            const force = (1 - distance / radius) * 17;
            particle.vx += (dx / distance) * force;
            particle.vy += (dy / distance) * force;
          }
        }
        particle.vx += (particle.ox - particle.x) * 0.045;
        particle.vy += (particle.oy - particle.y) * 0.045;
        particle.vx *= 0.84;
        particle.vy *= 0.84;
        particle.x += particle.vx;
        particle.y += particle.vy;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 0.58, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    image.onload = () => {
      if (!active) return;
      makeParticles();
      draw();
    };

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };
    const leave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const resize = () => {
      if (image.complete && image.naturalWidth) makeParticles();
    };

    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize);
    return () => {
      active = false;
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="portrait-wrap" role="img" aria-label="Interactive portrait of Rijan Aryal">
      <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />
      <span className="particle-hint">MOVE YOUR CURSOR · BREAK THE IMAGE</span>
    </div>
  );
}
