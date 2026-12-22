import Image from "next/image";
import { useEffect, useRef } from "react";
import skyline from "../public/images/patan.png";
import poses from "../public/images/flight.png";
import styles from "./MoonCity.module.css";
import Flock from "./Flock";

const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function DescendingRider() {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const overlay = ref.current!;
    const root = overlay.parentElement!;
    const rider = root.querySelector<SVGGElement>("[data-hanging-rider]")!;
    const target = root.querySelector<HTMLElement>("[data-landing-panel]")!;
    const scene = rider.closest("div")!;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const [fall, walk] = Array.from(overlay.children);
    let released = false;
    function reset() {
      rider.style.visibility = "";
      rider.style.animationPlayState = "";
      rider.parentElement!.style.animationPlayState = "";
      overlay.style.visibility = "hidden";
      released = false;
    }
    function update() {
      const box = scene.getBoundingClientRect();
      const start = innerHeight * .34 - (box.top + box.height * .45);
      if (motion.matches || start <= 0) {
        if (released) reset();
        return;
      }
      if (!released) {
        // Freeze the release angle so reversing the scroll returns to the same grip.
        rider.parentElement!.style.animationPlayState = "paused";
        rider.style.animationPlayState = "paused";
        rider.style.visibility = "hidden";
        overlay.style.visibility = "visible";
        released = true;
      }
      const matrix = rider.getScreenCTM();
      if (!matrix) return;
      const origin = overlay.getBoundingClientRect();
      const panel = target.getBoundingClientRect();
      const floor = panel.top;
      const remaining = floor - .68 * innerHeight;
      const t = clamp(start / Math.max(1, start + remaining));
      const ease = clamp(start / (innerHeight * .52));
      const size = Math.min(88, Math.max(56, panel.width * .09));
      const endX = panel.left - origin.left + panel.width * .76;
      const foot = new DOMPoint(34, 516).matrixTransform(matrix);
      const x = Math.min(root.clientWidth-size*.52,(foot.x-origin.left)*(1-ease) + ease*(endX + (root.clientWidth*.89-endX)*Math.sin(t*Math.PI)));
      const y = (foot.y-origin.top)*(1-t) + (floor-origin.top)*t;
      const angle = Math.atan2(matrix.b,matrix.a)*180/Math.PI;
      const scale = Math.hypot(matrix.a,matrix.b)*(1-ease) + ease*size/270;
      fall.setAttribute("transform",`translate(${x} ${y}) rotate(${angle*(1-ease)-12*Math.sin(Math.PI*t)}) scale(${scale}) translate(-34 -516)`);
      fall.setAttribute("display", t < 1 ? "inline" : "none");
      walk.setAttribute("display", t < 1 ? "none" : "inline");
      if (t < 1) {
        walk.classList.remove(styles.landed);
        return;
      }
      walk.classList.add(styles.landed);
      const progress = clamp(-remaining/(innerHeight*.42));
      const phase = progress * Math.PI * 6;
      const stride = 19*Math.sin(phase);
      // Compensate for the rotation of the supporting boot about the hip.
      const rad = stride*Math.PI/180;
      const lift = Math.max(275*Math.cos(rad)-275-70*Math.sin(rad),
        270*Math.cos(rad)-275-70*Math.sin(rad));
      walk.setAttribute("transform",`translate(${endX-progress*panel.width*.18} ${floor-origin.top-lift*size/580}) scale(${size/580})`);
      walk.children[0].setAttribute("transform",`rotate(${stride} 0 -275)`);
      walk.children[1].setAttribute("transform",`rotate(${-stride} 0 -275)`);
    }
    const observer = new ResizeObserver(update);
    observer.observe(root);
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",update);
    motion.addEventListener("change",update);
    update();
    return () => {
      reset();
      observer.disconnect();
      window.removeEventListener("scroll",update);
      window.removeEventListener("resize",update);
      motion.removeEventListener("change",update);
    };
  }, []);
  return (
    <svg ref={ref} aria-hidden="true" width="1" height="1" style={{position:"absolute",left:0,top:0,overflow:"visible",visibility:"hidden",pointerEvents:"none",zIndex:6}}>
      <g>
        <svg x="-83" y="235" width="242" height="293" viewBox="685 580 525 636" overflow="hidden">
          <image href={poses.src} width="1254" height="1254"/>
        </svg>
      </g>
      <g>
        {[-110,0].map(x => <g key={x}>
          <svg x={x} y="-280" width="110" height="280" viewBox={`${260+x} 310 110 280`} overflow="hidden">
            <image href={poses.src} width="1254" height="1254"/>
          </svg>
        </g>)}
        <svg x="-110" y="-590" width="220" height="315" viewBox="150 0 220 315" overflow="hidden">
          <image href={poses.src} width="1254" height="1254"/>
        </svg>
        <g className={styles.profile}>
          <svg x="-53" y="-582" width="99" height="99" viewBox="657 152 112 112" overflow="hidden">
            <image href={poses.src} width="1254" height="1254"/>
          </svg>
        </g>
      </g>
    </svg>
  );
}

export default function MoonCity() {
  return (
    <div className={styles.scene} aria-hidden="true">
      <Image src={skyline} alt="" sizes="(max-width: 900px) 185vw, 100vw" />
      <div className="night-sky"/>
      <div className={styles.sunset}><div/></div>
      <Flock/>
      <svg viewBox="0 0 1942 809">
        {/* The web hangs from the brass finial under the carved eave. */}
        <g transform="translate(1418 132)">
          <g className={styles.swing}>
            <path d="M0 0L-3 223L0 254L4 223Z" stroke="#663e32" strokeWidth="2" fill="#fff3d8"/>
            <path d="M0 0V246" stroke="#fff9e9" strokeWidth="2"/>
            <g transform="translate(0 110)" fill="#312232">
              <ellipse rx="6" ry="9"/><circle cy="10" r="4"/>
              <path d="M0 5L-10 -6L-11 -23M0 5L10 -6L11 -23M0 5L-14 0L-20 -11M0 5L14 0L20 -11M0 6L-14 11L-21 23M0 6L14 11L21 23M0 6L-9 15L-10 32M0 6L9 15L10 32" stroke="#312232" strokeWidth="2.5" fill="none"/>
            </g>
            <g data-hanging-rider="" className={styles.rider}>
              <svg x="-83" y="235" width="242" height="293" viewBox="685 580 525 636" overflow="hidden">
                <image href={poses.src} width="1254" height="1254"/>
              </svg>
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}
