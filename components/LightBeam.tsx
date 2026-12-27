"use client";

import { RefObject, useEffect, useRef } from "react";

type Point = { x: number; y: number };

function pointInRoot(node: HTMLElement, root: HTMLElement): Point {
  const rect = node.getBoundingClientRect();
  const bounds = root.getBoundingClientRect();
  // Ignore the temporary vertical translation of cards during their entrance.
  const card = node.closest<HTMLElement>(".project-row, .approach-card");
  const transform = card && getComputedStyle(card).transform;
  const shift = transform && transform !== "none" ? new DOMMatrix(transform).m42 : 0;
  return {
    x: rect.left - bounds.left + rect.width / 2,
    y: rect.top - bounds.top + rect.height / 2 - shift,
  };
}

function scrollStops(points: Point[]) {
  const stops = points.map(point => point.y);
  // Give side-by-side cards scroll distance even though they share a height.
  for (let i = 1; i < points.length - 1; i++) {
    let end = i;
    while (end + 1 < points.length - 1 && Math.abs(points[end + 1].y - points[i].y) < 5) end++;
    if (end === i) continue;
    const center = points[i].y;
    const radius = Math.min(innerHeight * 0.25, (center - stops[i - 1]) / 2, (stops[end + 1] - center) / 2);
    for (let j = i; j <= end; j++) {
      stops[j] = center + radius * (2 * (j - i) / (end - i) - 1);
    }
    i = end;
  }
  return stops;
}

export default function LightBeam({ rootRef }: { rootRef: RefObject<HTMLDivElement | null> }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const coreRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGCircleElement>(null);
  const meterRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    const glow = glowRef.current;
    const core = coreRef.current;
    const head = headRef.current;
    if (!root || !svg || !glow || !core || !head) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = [...root.querySelectorAll<HTMLElement>("[data-beam-node]")];
    if (nodes.length < 2) return;
    const rows = nodes.map(node => node.closest(".project-row"));
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".project-row"));
    const list = root.querySelector<HTMLElement>(".project-list");
    const stage = list?.querySelector<HTMLElement>(".project-stage");
    const timeline = stage?.querySelector<HTMLElement>(".project-timeline");
    const phone = window.matchMedia("(max-width:560px)");
    let step = 0;
    let pinCenter = 0;
    const calendar = nodes.findIndex(node => node.dataset.beamNode === "calendar");
    let points: Point[];
    let stops: number[];

    const paint = () => {
      const bounds = root.getBoundingClientRect();
      const last = stops[stops.length - 1];
      // Keep the tip at 55% of the viewport, letting it reach the floor at page end.
      const remaining = Math.max(0, bounds.bottom - innerHeight);
      const finish = Math.max(0, 1 - remaining / innerHeight);
      const center = step ? pinCenter : innerHeight * 0.55;
      const target = center - bounds.top + finish * (innerHeight - center - (bounds.height - last));
      const y = reduce ? last : Math.min(last, Math.max(stops[0], target));
      const progress = (y - stops[0]) / (last - stops[0]);
      const onRail = step && y >= stops[1] && y <= stops[cards.length];
      if (step && timeline) {

        const position = Math.max(0, Math.min(cards.length - 1, (y - stops[1]) / step));
        const index = Math.floor(position);
        const t = Math.max(0, Math.min(1, (position - index - .2) / .6));
        const slide = index + t * t * (3 - 2 * t);
        const active = Math.round(slide);
        timeline.style.setProperty("--fill", String(slide / (cards.length - 1)));
        timeline.classList.toggle("tracing", y >= stops[1]);
        cards.forEach((card, i) => {
          card.style.setProperty("--slide", `${(i - slide) * 105}%`);
          card.inert = i !== active;
          timeline.children[i]?.classList.toggle("is-current", i === active);
          timeline.children[i]?.classList.toggle("is-complete", i < active);
        });
      }
      let tip = points[0];
      let path = `M ${tip.x} ${tip.y}`;
      for (let i = 1; i < points.length && y > stops[i - 1]; i++) {
        const a = tip;
        const b = points[i];
        // The sticky timeline draws its own stroke, independent of page scrolling.
        if (step && i > 1 && i <= cards.length) {
          if (i === cards.length && y > stops[i]) {
            path += ` M ${b.x} ${b.y}`;
            tip = b;
          }
          continue;
        }
        const t = Math.min(1, (y - stops[i - 1]) / (stops[i] - stops[i - 1]));
        const dx = b.x - a.x;
        const dy = (b.y - a.y) * t;
        // Draw only the traversed portion of a cubic with linear vertical motion.
        tip = { x: a.x + dx * t * t * (3 - 2 * t), y: a.y + dy };
        path += ` C ${a.x} ${a.y + dy / 3}, ${a.x + dx * t * t} ${a.y + 2 * dy / 3}, ${tip.x} ${tip.y}`;
      }
      glow.setAttribute("d", path);
      core.setAttribute("d", path);
      head.setAttribute("cx", String(tip.x));
      head.setAttribute("cy", String(tip.y));
      head.style.opacity = progress > 0 && !onRail ? "1" : "0";
      if (meterRef.current) {
        meterRef.current.style.transform = `scaleY(${progress})`;
        meterRef.current.closest(".filament-meter")?.classList.toggle("is-active", progress > 0 && !reduce);
      }
      rows.forEach((row, index) => {
        if (!row) return;
        if (step) {
          row.classList.toggle("is-lit", !cards[index - 1].inert);
          row.classList.toggle("is-passed", y > stops[index] + step / 2);
          return;
        }
        const distance = y - stops[index];
        row.classList.toggle("is-lit", distance > -90 && distance < 170);
        row.classList.toggle("is-passed", distance >= 170);
      });
    };

    const layout = () => {
      points = nodes.map(node => pointInRoot(node, root));
      step = 0;
      if (phone.matches && !reduce && list && stage && timeline && cards.length > 1) {
        const height = stage.offsetHeight;
        const start = list.getBoundingClientRect().top - root.getBoundingClientRect().top + height / 2;
        step = (list.offsetHeight - height) / (cards.length - 1);
        list.style.setProperty("--pin", `calc(55svh - ${height / 2}px)`);
        pinCenter = parseFloat(getComputedStyle(stage).top) + height / 2;
        const rail = timeline.getBoundingClientRect();

        timeline.style.setProperty("--travel", `${step * (cards.length - 1)}px`);
        const left = rail.left - root.getBoundingClientRect().left;
        cards.forEach((_, i) => {
          points[i + 1] = { x: left + rail.width * i / (cards.length - 1), y: start + i * step };
        });
      } else {
        cards.forEach(card => {
          card.inert = false;
          card.style.removeProperty("--slide");
        });
      }
      // Never draw back up through the calendar during a layout change.
      if (calendar > 0) {
        const panel = nodes[calendar].closest("section")!.getBoundingClientRect();
        const top = panel.top - root.getBoundingClientRect().top;
        const gutter = Math.max(16, root.clientWidth * .03);
        points[calendar] = { x: root.clientWidth / 2, y: top - 26 };
        points[calendar + 1] = { x: gutter, y: top + 100 };
        points[calendar + 2] = { x: gutter, y: top + panel.height - 72 };
        for (let i = calendar - 1; i > 0; i--) {
          points[i].y = Math.min(points[i].y, points[i+1].y - 1);
        }
      }
      stops = scrollStops(points);
      if (step && stage && timeline) {
        const offset = timeline.offsetTop + timeline.offsetHeight - stage.offsetHeight / 2;
        cards.forEach((_, i) => { points[i + 1].y += offset; });
      }
      paint();
    };

    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(root);
    if (stage) observer.observe(stage);
    phone.addEventListener("change", layout);
    window.addEventListener("resize", layout);
    if (!reduce) window.addEventListener("scroll", paint, { passive: true });
    return () => {
      observer.disconnect();
      phone.removeEventListener("change", layout);
      window.removeEventListener("resize", layout);
      window.removeEventListener("scroll", paint);
    };
  }, [rootRef]);

  return (
    <>
      <svg ref={svgRef} className="page-beam" aria-hidden="true">
        <path ref={glowRef} className="page-beam-glow" />
        <path ref={coreRef} className="page-beam-core" />
        <circle ref={headRef} className="page-beam-head" r="7" cx="0" cy="0" />
      </svg>
      <div className="filament-meter" aria-hidden="true">
        <span>BEAM</span>
        <b><i ref={meterRef} /></b>
      </div>
    </>
  );
}
