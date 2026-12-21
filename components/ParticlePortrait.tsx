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
    let visible = false;
    const pointer = { x: -9999, y: -9999, active: false };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const makeParticles = () => {
      const mobile = window.innerWidth <= 850;
      const gap = mobile ? 4 : 6;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Frame the hat and face at 42% across, 35% down the original portrait.
      const scale = mobile
        ? Math.max(width / (image.width * .52), height / (image.height * .72))
        : Math.max(width / image.width, height / image.height);
      const sourceWidth = width / scale;
      const sourceHeight = height / scale;
      const sourceX = mobile ? image.width * .42 - sourceWidth / 2 : (image.width - sourceWidth) / 2;
      const sourceY = mobile ? image.height * .35 - sourceHeight * .32 : (image.height - sourceHeight) * .4;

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

      for (let y = 0; y < sample.height; y += gap / 2) {
        for (let x = 0; x < sample.width; x += gap / 2) {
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
      if (!active || !visible) return;
      ctx.clearRect(0, 0, width, height);
      const radius = Math.min(width * .18, 205);
      let moving = false;

      for (const particle of particles) {
        if (pointer.active && !reduce) {
          const dx = particle.x - pointer.x;
          const dy = particle.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy) || 0.001;
          if (distance < radius) {
            const force = (1 - distance / radius) * radius * .085;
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
        if (Math.abs(particle.vx) + Math.abs(particle.vy) > .015 ||
          Math.abs(particle.ox - particle.x) + Math.abs(particle.oy - particle.y) > .1) moving = true;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 0.58, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = !reduce && moving ? requestAnimationFrame(draw) : 0;
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(raf);
      raf = 0;
      if (visible && particles.length) draw();
    });
    observer.observe(canvas);

    image.onload = () => {
      if (!active) return;
      makeParticles();
      draw();
    };

    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) * width / rect.width;
      pointer.y = (event.clientY - rect.top) * height / rect.height;
      pointer.active = true;
      if (!raf && visible && !reduce) raf = requestAnimationFrame(draw);
    };
    const leave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };
    const resize = () => {
      if (image.complete && image.naturalWidth) {
        makeParticles();
        cancelAnimationFrame(raf);
        raf = 0;
        draw();
      }
    };

    canvas.addEventListener("pointerdown", move);
    canvas.addEventListener("pointerup", leave);
    canvas.addEventListener("pointercancel", leave);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    const sizing = new ResizeObserver(resize);
    sizing.observe(canvas);
    return () => {
      active = false;
      observer.disconnect();
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointerup", leave);
      canvas.removeEventListener("pointercancel", leave);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      sizing.disconnect();
    };
  }, []);

  return (
    <div className="portrait-wrap" role="img" aria-label="Interactive portrait of Rijan Aryal">
      <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />
      <span className="particle-hint">TOUCH OR MOVE TO SCATTER THE PORTRAIT</span>
    </div>
  );
}
