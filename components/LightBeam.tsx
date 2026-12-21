"use client";

import { RefObject, useEffect, useRef } from "react";

type Point = { x: number; y: number };

// Two quarter circles joined by a horizontal tangent. Advance by distance so
// the tip travels at the same speed through the bends and across the straight.
function calendarTurn(a: Point, b: Point, t: number) {
  const direction = Math.sign(b.x - a.x);
  const radius = (b.y - a.y) / 2;
  const arc = Math.PI * radius / 2;
  const straight = Math.abs(b.x - a.x) - 2 * radius;
  const distance = t * (straight + 2 * arc);
  const angle = Math.min(distance / radius, Math.PI / 2);
  let tip = {
    x: a.x + direction * radius * (1 - Math.cos(angle)),
    y: a.y + radius * Math.sin(angle),
  };
  let path = ` A ${radius} ${radius} 0 0 ${direction < 0 ? 1 : 0} ${tip.x} ${tip.y}`;
  if (distance > arc) {
    tip.x += direction * Math.min(straight, distance - arc);
    path += ` H ${tip.x}`;
  }
  if (distance > arc + straight) {
    const turn = (distance - arc - straight) / radius;
    tip = {
      x: b.x - direction * radius * (1 - Math.sin(turn)),
      y: b.y - radius * Math.cos(turn),
    };
    path += ` A ${radius} ${radius} 0 0 ${direction > 0 ? 1 : 0} ${tip.x} ${tip.y}`;
  }
  return { path, tip };
}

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
    const calendar = nodes.findIndex(node => node.dataset.beamNode === "calendar");
    let points: Point[];
    let stops: number[];

    const paint = () => {
      const bounds = root.getBoundingClientRect();
      const last = stops[stops.length - 1];
      // Keep the tip at 55% of the viewport, letting it reach the floor at page end.
      const remaining = Math.max(0, bounds.bottom - innerHeight);
      const finish = Math.max(0, 1 - remaining / innerHeight);
      const target = innerHeight * 0.55 - bounds.top + finish * (innerHeight * 0.45 - (bounds.height - last));
      const y = reduce ? last : Math.min(last, Math.max(stops[0], target));
      const progress = (y - stops[0]) / (last - stops[0]);
      let tip = points[0];
      let path = `M ${tip.x} ${tip.y}`;
      for (let i = 1; i < points.length && y > stops[i - 1]; i++) {
        const a = points[i - 1];
        const b = points[i];
        const t = Math.min(1, (y - stops[i - 1]) / (stops[i] - stops[i - 1]));
        const dx = b.x - a.x;
        if (calendar >= 0 && (i === calendar + 1 || i === calendar + 3) && Math.abs(dx) >= b.y - a.y) {
          const turn = calendarTurn(a, b, t);
          tip = turn.tip;
          path += turn.path;
          continue;
        }
        const dy = (b.y - a.y) * t;
        // Draw only the traversed portion of a cubic with linear vertical motion.
        tip = { x: a.x + dx * t * t * (3 - 2 * t), y: a.y + dy };
        path += ` C ${a.x} ${a.y + dy / 3}, ${a.x + dx * t * t} ${a.y + 2 * dy / 3}, ${tip.x} ${tip.y}`;
      }
      glow.setAttribute("d", path);
      core.setAttribute("d", path);
      head.setAttribute("cx", String(tip.x));
      head.setAttribute("cy", String(tip.y));
      head.style.opacity = progress > 0 ? "1" : "0";
      if (meterRef.current) meterRef.current.style.transform = `scaleY(${progress})`;
      rows.forEach((row, index) => {
        if (!row) return;
        const distance = y - stops[index];
        row.classList.toggle("is-lit", distance > -90 && distance < 170);
        row.classList.toggle("is-passed", distance >= 170);
      });
    };

    const layout = () => {
      points = nodes.map(node => pointInRoot(node, root));
      stops = scrollStops(points);
      // Spread the two wide turns over more scrolling than the narrow padding.
      if (calendar > 0) {
        const extra = Math.min(innerHeight * 0.14, root.clientWidth * 0.09,
          (stops[calendar + 2] - stops[calendar + 1]) / 4);
        stops[calendar] -= extra;
        stops[calendar + 1] += extra;
        stops[calendar + 2] -= extra;
        stops[calendar + 3] += extra;
      }
      paint();
    };

    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(root);
    window.addEventListener("resize", layout);
    if (!reduce) window.addEventListener("scroll", paint, { passive: true });
    return () => {
      observer.disconnect();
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
