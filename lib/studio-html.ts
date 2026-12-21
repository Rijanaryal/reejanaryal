import { isDesign, scenes, type Design, type Scene } from "./studio";

// Each export contains only the drawing routine for the selected scene.
const drawings: Record<Scene, string> = {
  waves: `  const count = Math.round(82 * density);
  const gradient = ctx.createLinearGradient(0, height, width, 0);
  gradient.addColorStop(0, primary);
  gradient.addColorStop(0.48, accent);
  gradient.addColorStop(1, primary);
  ctx.strokeStyle = gradient;
  ctx.lineWidth = 1;
  for (let row = 0; row < count; row++) {
    const v = row / count;
    ctx.globalAlpha = 0.23 + 0.44 * v;
    ctx.beginPath();
    for (let i = 0; i <= 180; i++) {
      const u = i / 180;
      const bend = Math.sin(6.28 * u - time * 0.58 + 3 * v + mx);
      const ripple = Math.cos(10 * u + v * 2 + time * 0.8);
      const y = 0.5 + (v - 0.5) * 0.28 + 0.19 * bend
        + ripple * 0.08 + my * Math.sin(u * Math.PI) * 0.16;
      ctx.lineTo(u * width, y * height);
    }
    ctx.stroke();
  }`,
  bloom: `  const count = Math.round(120 * density);
  const radius = Math.min(width, height) * 0.42;
  ctx.translate(width / 2, height / 2);
  ctx.rotate(time * 0.1 + mx);
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
  gradient.addColorStop(0, accent);
  gradient.addColorStop(1, primary);
  ctx.strokeStyle = gradient;
  ctx.globalAlpha = 0.52;
  for (let i = 0; i < count; i++) {
    const angle = i / count * Math.PI * 2;
    const pulse = Math.sin(angle * 6 + time);
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * (0.84 + pulse * 0.16),
      radius * (0.32 + my * 0.12 + 0.11 * Math.cos(angle * 6 + time)),
      angle + 0.16 * pulse, 0, Math.PI * 2);
    ctx.stroke();
  }`,
  globe: `  const radius = Math.min(width, height) * 0.37;
  const tilt = my * 0.7 + 0.28;
  const count = Math.round(2200 * density);
  ctx.translate(width / 2, height / 2);
  for (let i = 0; i < count; i++) {
    const y = 1 - i * 2 / count;
    const ring = Math.sqrt(1 - y * y);
    const angle = i * 2.39996 + time * 0.35 + mx;
    const x = Math.cos(angle) * ring;
    const z = Math.sin(angle) * ring;
    const depth = z * Math.cos(tilt) + y * Math.sin(tilt);
    const scale = radius * 3 / (3 - depth);
    ctx.fillStyle = y > 0 ? primary : accent;
    ctx.globalAlpha = 0.16 + 0.84 * Math.max(0, depth);
    ctx.beginPath();
    ctx.arc(x * scale, (y * Math.cos(tilt) - z * Math.sin(tilt)) * scale,
      Math.max(0.6, scale * 0.009), 0, Math.PI * 2);
    ctx.fill();
  }`,
  galaxy: `  const count = Math.round(3000 * density);
  const radius = Math.min(width * 0.5, height * 0.63);
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-0.4 + mx * 0.45);
  for (let i = 0; i < count; i++) {
    const r = i / count;
    const scatter = Math.sin(i * 312.74) * 0.28 + Math.sin(i * 32.08) * 0.17;
    const angle = (i % 4) * Math.PI / 2 + r * 5 + scatter
      - time * 0.28 / (r + 0.65);
    const x = r * Math.cos(angle);
    const y = r * Math.sin(angle) * (0.54 + my * 0.28);
    ctx.fillStyle = i % 3 ? primary : accent;
    ctx.globalAlpha = (1 - r * 0.75) * (0.74 + 0.26 * Math.sin(time + i));
    ctx.beginPath();
    ctx.arc(x * radius, (y + Math.cos(i * 27) * 0.04) * radius,
      i % 23 ? 0.85 : 1.9, 0, Math.PI * 2);
    ctx.fill();
  }`,
};

export function studioHTML(design: Design, preview = false) {
  if (!isDesign(design)) throw new Error("Invalid scene settings");
  const { scene, primary, accent, background, speed, density } = design;
  const declaration = preview ? "let" : "const";
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'">
  <title>${scenes[scene]}</title>
  <style>
    body { margin: 0; background: ${background}; }
    canvas { display: block; width: 100%; height: 100vh; }
  </style>
</head>
<body>
<canvas aria-label="${scenes[scene]}"></canvas>
<script>
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
${declaration} primary = "${primary}";
${declaration} accent = "${accent}";
${declaration} speed = ${speed};
${declaration} density = ${density};
let width, height, frame, last;
let time = 0, mx = 0, my = 0;

function draw() {
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  const halo = ctx.createRadialGradient(width / 2, height / 2, 0,
    width / 2, height / 2, Math.max(width, height) * 0.65);
  halo.addColorStop(0, primary + "2c");
  halo.addColorStop(1, primary + "00");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, width, height);
${drawings[scene]}
  ctx.restore();
}

function resize() {
  const ratio = Math.min(devicePixelRatio, 2);
  width = innerWidth;
  height = innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  draw();
}

function animate(now) {
  time += Math.min(now - last, 50) * speed / 1000;
  last = now;
  draw();
  frame = requestAnimationFrame(animate);
}

function play(active) {
  cancelAnimationFrame(frame);
  last = performance.now();
  if (active) frame = requestAnimationFrame(animate);
}

canvas.addEventListener("pointermove", event => {
  mx = event.clientX / width * 2 - 1;
  my = event.clientY / height * 2 - 1;
});
window.addEventListener("resize", resize);
resize();
${preview ? `window.addEventListener("message", event => {
  if (event.source !== parent || event.data?.type !== "studio") return;
  const settings = event.data.design;
  if (settings.scene !== "${scene}") return;
  ({ primary, accent, density, speed } = settings);
  document.body.style.backgroundColor = settings.background;
  draw();
  play(event.data.playing);
});` : `play(!matchMedia("(prefers-reduced-motion: reduce)").matches);`}
</script>
</body>
</html>`;
}
