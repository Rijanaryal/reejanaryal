"use client";

import { RefObject, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Point = { x: number; y: number };

function pointInRoot(node: HTMLElement, root: HTMLElement): Point {
  const nodeRect = node.getBoundingClientRect();
  const rootRect = root.getBoundingClientRect();
  return {
    x: nodeRect.left - rootRect.left + nodeRect.width / 2,
    y: nodeRect.top - rootRect.top + nodeRect.height / 2,
  };
}

function curveThrough(points: Point[]) {
  if (points.length === 0) return "";
  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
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

    gsap.registerPlugin(ScrollTrigger);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pathLength = 1;
    let trigger: ScrollTrigger | null = null;

    const paint = (amount: number) => {
      const progress = reduce ? 1 : amount;
      const drawn = pathLength * progress;
      const offset = String(pathLength - drawn);
      glow.style.strokeDashoffset = offset;
      core.style.strokeDashoffset = offset;
      const point = core.getPointAtLength(Math.max(0, Math.min(pathLength, drawn)));
      head.setAttribute("cx", String(point.x));
      head.setAttribute("cy", String(point.y));
      head.style.opacity = progress > 0.012 ? "1" : "0";
      if (meterRef.current) meterRef.current.style.transform = `scaleY(${progress})`;

      const rootBox = root.getBoundingClientRect();
      root.querySelectorAll<HTMLElement>(".project-row").forEach((row) => {
        const node = row.querySelector<HTMLElement>("[data-beam-node]");
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const y = rect.top - rootBox.top + rect.height / 2;
        const distance = point.y - y;
        row.classList.toggle("is-lit", distance > -90 && distance < 170);
        row.classList.toggle("is-passed", distance >= 170);
      });
    };

    const layout = (progress = trigger?.progress ?? (reduce ? 1 : 0)) => {
      const nodes = [...root.querySelectorAll<HTMLElement>("[data-beam-node]")];
      const width = root.offsetWidth;
      const height = root.offsetHeight;
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      const points = nodes.map((node) => pointInRoot(node, root));
      const d = curveThrough(points);
      glow.setAttribute("d", d);
      core.setAttribute("d", d);
      pathLength = d ? core.getTotalLength() || 1 : 1;
      glow.style.strokeDasharray = `${pathLength}`;
      core.style.strokeDasharray = `${pathLength}`;
      paint(progress);
    };

    layout();
    const ctx = gsap.context(() => {
      if (reduce) return;
      trigger = ScrollTrigger.create({
        trigger: root.querySelector<HTMLElement>(".filament-origin") ?? root,
        endTrigger: root,
        start: "top 80%",
        end: "bottom bottom",
        scrub: 1.2,
        onUpdate: (self) => layout(self.progress),
      });
    }, root);

    const onResize = () => {
      layout();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);
    const timer = window.setTimeout(layout, 450);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
      ctx.revert();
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
