const radians = Math.PI / 180;
const clamp = (v: number) => Math.min(1, Math.max(0, v));
function ease(v: number) {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
}

// Each flight starts with a cast, follows an arc, then releases the web.
const flights = [
  { start: 0, duration: 2.5, from: 0, to: 1 },
  { start: 2.5, duration: 3.2, from: 1, to: -1 },
  { start: 5.7, duration: 2.5, from: -1, to: 0 },
];

export function animateFlight(scene: SVGSVGElement) {
  const part = (name: string) => scene.querySelector<SVGElement>(`[data-${name}]`)!;
  const body = part("body"), web = part("web"), hit = part("hit"), hello = part("hello");
  const left = part("left-arm"), right = part("right-arm"), elbow = part("elbow");
  const leftLeg = part("left-leg"), rightLeg = part("right-leg");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = window.matchMedia("(max-width: 740px)");
  let width = scene.clientWidth, height = scene.clientHeight;

  function draw(time: number) {
    const small = mobile.matches;
    const scale = height * (small ? .23 : .22) / 200;
    const flight = flights.find(f => time < f.start + f.duration);
    const { from, to, start, duration } = flight ?? { from: 0, to: 0, start: 8.2, duration: 4 };
    const t = (time - start) / duration;
    const direction = Math.sign(to - from);
    const progress = ease((t - .26) / .68);
    const offset = from + (to - from) * progress;
    const arc = Math.sin(progress * Math.PI);
    const bob = Math.sin(time * Math.PI / 2) * .012;
    const x = width * (.5 + offset * (small ? .29 : .243));
    const y = height * ((small ? .43 : .49) - offset * offset * .075 + arc * .044 + bob);
    const lean = 23 * direction * arc + bob * 210;
    body.setAttribute("transform", `translate(${x} ${y}) rotate(${lean}) scale(${scale}) translate(-50 -90)`);

    // Aim in the rotated figure's coordinate system. Transform the same
    // fingertip back into screen coordinates to keep the line attached.
    const cos = Math.cos(lean * radians), sin = Math.sin(lean * radians);
    const shoulderX = direction > 0 ? 66 : 44;
    const shoulderY = direction > 0 ? 44 : 43;
    const sx = x + scale * ((shoulderX - 50) * cos - (shoulderY - 90) * sin);
    const sy = y + scale * ((shoulderX - 50) * sin + (shoulderY - 90) * cos);
    const ax = width * (.5 + direction * (small ? .385 : .34));
    const ay = height * (small ? .155 : .21);
    const aim = Math.atan2(ay - sy, ax - sx);
    const reach = ease((t - .04) / .12) * (1 - ease((t - .82) / .16));
    const handX = direction > 0 ? 30 : -13;
    const handY = direction > 0 ? 52 : 47;
    const rotation = aim / radians - lean - Math.atan2(handY, handX) / radians;
    const cast = (direction < 0 ? rotation + 360 : rotation) * reach;

    const wave = ease((time - 8.4) / .45) * (1 - ease((time - 11.2) / .55));
    left.setAttribute("transform", `rotate(${direction < 0 ? cast : arc * 20} 44 43)`);
    right.setAttribute("transform", `rotate(${(direction > 0 ? cast : -arc * 20) - wave * 78} 66 44)`);
    elbow.setAttribute("transform", `rotate(${wave * (-62 + 23 * Math.sin(time * 8))} 73 66)`);
    leftLeg.setAttribute("transform", `rotate(${arc * (15 + direction * 14) + bob * 250} 44 88)`);
    rightLeg.setAttribute("transform", `rotate(${arc * (-14 + direction * 13) - bob * 250} 55 88)`);

    const length = ease((t - .16) / .1) * (1 - ease((t - .74) / .08));
    if (flight && length > 0) {
      const radius = Math.hypot(handX, handY) * scale;
      const hx = sx + Math.cos(aim) * radius, hy = sy + Math.sin(aim) * radius;
      const endX = hx + (ax - hx) * length, endY = hy + (ay - hy) * length;
      const slack = Math.sin(length * Math.PI) * 14;
      web.setAttribute("d", `M${hx} ${hy} Q${(hx + endX) / 2} ${(hy + endY) / 2 + slack} ${endX} ${endY}`);
    } else {
      web.removeAttribute("d");
    }
    const flash = flight && t >= .26 ? 1 - ease((t - .26) / .12) : 0;
    hit.setAttribute("opacity", String(flash));
    hit.setAttribute("transform", `translate(${ax} ${ay}) scale(${1.6 - flash})`);
    hello.setAttribute("opacity", String(wave));
    hello.setAttribute("transform", `translate(${x + 127 * scale} ${y - 100 * scale}) rotate(-8) scale(${wave * Math.max(.8, scale)})`);
    body.removeAttribute("visibility");
  }

  let frame = 0, elapsed = 0, last = 0, visible = false;
  function tick(now: number) {
    if (last) elapsed = (elapsed + Math.min(now - last, 64) / 1000) % 12;
    last = now;
    draw(elapsed);
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (motion.matches) elapsed = 0;
    draw(elapsed);
    if (visible && !motion.matches) frame = requestAnimationFrame(tick);
  }
  const resize = new ResizeObserver(() => {
    width = scene.clientWidth;
    height = scene.clientHeight;
    draw(elapsed);
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  resize.observe(scene);
  observer.observe(scene);
  motion.addEventListener("change", sync);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    motion.removeEventListener("change", sync);
  };
}
