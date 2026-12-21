"use client";

import { useEffect, useRef } from "react";

const hoodie = [
  "    aaaaa    ",
  "  aabbbbba   ",
  " abbbbbbcca  ",
  " abbbcddddda ",
  "abbcdddddddda",
  "abccddedddeda",
  "abccddedddeda",
  " abccdddddda ",
  "  acccddddc  ",
  "   baccccb   ",
  "  dbbbeceb   ",
  "  dcbccccc   ",
  "  dcbccccc   ",
  "  dcccccbd   ",
  "  dddddddd   ",
];
const signals = ["#a2f5df", "#ffda88", "#e1bbff", "#90d7ff"];

function walker(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number,
  direction: number, phase: number, id: number) {
  const palette: Record<string, string> = {
    a: "#b89ada", b: id % 2 ? "#71528e" : "#594074", c: "#38264f",
    d: "#20162f", e: signals[id % signals.length],
  };
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(direction * scale, scale);
  ctx.fillStyle = "#29163455";
  ctx.fillRect(-7, 0, 15, 1);
  const stride = Math.round(2.5 * Math.sin(phase));
  for (const side of [-1, 1]) {
    const foot = side * (1 + stride);
    const lift = Math.cos(phase) * side > 0.45 ? 1 : 0;
    ctx.fillStyle = palette.d;
    ctx.fillRect(foot - 1, -5, 3, 5 - lift);
    ctx.fillStyle = palette.a;
    ctx.fillRect(foot - 1, -1 - lift, 4, 1);
  }
  ctx.translate(-6, -19 + Math.round(Math.abs(Math.cos(phase))));
  hoodie.forEach((line, row) => {
    for (let col = 0; col < line.length; col++) {
      const pixel = line[col];
      if (pixel === " ") continue;
      ctx.fillStyle = pixel === "e" && row < 8 && Math.sin(phase / 4 + id) > .997 ? palette.d : palette[pixel];
      ctx.fillRect(col, row, 1, 1);
    }
  });
  ctx.fillStyle = palette.c;
  ctx.fillRect(3 - stride, 10, 3, 4);
  ctx.fillStyle = palette.b;
  ctx.fillRect(3 - stride, 10, 1, 3);
  ctx.fillStyle = palette.e;
  ctx.fillRect(3 - stride, 14, 2, 1);
  ctx.restore();
}

export default function FooterCrowd() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let frame = 0;
    let previous = 0;
    let time = 0;

    function draw() {
      if (!canvas || !ctx) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const unit = Math.max(1.65, Math.min(3.4, h / 164));
      ctx.clearRect(0, 0, w, h);
      ctx.font = "11px monospace";
      for (let i = 0; i < w / 64; i++) {
        const x = (i * 157 + 39) % w;
        const y = h * (.14 + .16 * ((i * 13 % 23) / 23)) + 4 * Math.sin(time + i);
        ctx.fillStyle = i % 3 ? "#e3caff52" : "#ebdbff36";
        ctx.fillText(["01", "+", "</>", "·", "_", "{}", ">>"][i % 7], x, y);
      }
      // Two lanes with different distances, speeds and spacing.
      for (const lane of [0, 1]) {
        const size = unit * (lane ? 1 : .64);
        const direction = lane ? 1 : -1;
        const groups = Math.max(1, Math.round(w / (size * 175)));
        const spacing = w / groups;
        const speed = size * (lane ? 10 : 8);
        ctx.globalAlpha = lane ? .88 : .46;
        for (let group = 0; group < groups; group++) {
          const count = lane ? 6 : 4;
          for (let i = 0; i < count; i++) {
            const id = group * 7 + i + lane * 3;
            const start = (group + (lane ? .23 : .76)) * spacing;
            const offset = (i - (count - 1) / 2) * size * 20 + size * 2 * Math.sin(time * .7 + id);
            const x = ((start + offset + direction * speed * time) % w + w) % w;
            const y = h * (lane ? .79 : .68) + Math.sin(id * 4) * size * 1.6;
            const drawAt = (position: number) =>
              walker(ctx, position, y, size * (.92 + (id % 3) * .06), direction, time * 6 + id * 2, id);
            drawAt(x);
            if (x < size * 9) drawAt(x + w);
            if (x > w - size * 9) drawAt(x - w);
          }
        }
      }
      ctx.globalAlpha = 1;
    }

    function tick(now: number) {
      if (now - previous >= 1000 / 24) {
        time += Math.min(now - previous, 100) / 1000;
        previous = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !motion.matches) frame = requestAnimationFrame(tick);
      else if (visible) draw();
    }
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    motion.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", sync);
      resize.disconnect();
      observer.disconnect();
    };
  }, []);
  return <canvas className="footer-crowd" ref={ref} aria-hidden="true" />;
}
