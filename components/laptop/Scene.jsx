import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

const ease = [0.19, 0.85, 0.22, 1];

function Badge({onOpen}) {
  const reduced = useReducedMotion();
  const angle = useMotionValue(0);
  const spring = useSpring(angle, {stiffness:115,damping:8,mass:1.45});
  const held = useRef(null);
  const moved = useRef(false);
  const start = e => {
    if(e.button !== 0) return;
    held.current = {id:e.pointerId, x:e.clientX, distance:e.currentTarget.getBoundingClientRect().height*1.24};
    moved.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = e => {
    const d = held.current;
    if(!d || d.id !== e.pointerId) return;
    const dx=e.clientX-d.x;
    if(Math.abs(dx)>5) moved.current=true;
    if(!reduced) angle.set(Math.max(-42, Math.min(42, -Math.atan2(dx,d.distance)*180/Math.PI)));
  };
  const release = () => { held.current=null; angle.set(0); };
  return <motion.div className="lanyard" initial={reduced?false:{y:'-112%',rotate:9}}
    animate={{y:0,rotate:0}} transition={{type:'spring', stiffness:94,damping:14,mass:.93,delay:.44}}>
    <motion.div className="pendulum" style={{rotate:spring}}>
      <div className="idle">
        <img src="/laptop/badge.webp" className="holder" draggable="false" alt=""/>
        <button aria-label="About Rijan Aryal. Drag to swing my ID card." className="pass"
          onPointerDown={start} onPointerMove={move} onPointerUp={release} onPointerCancel={release}
          onPointerEnter={e=>{ if(e.pointerType==='mouse'&&!held.current&&!reduced) angle.set(-3.5); }}
          onPointerLeave={()=>{ if(!held.current) release(); }}
          onClick={e=>{if(!moved.current||e.detail===0)onOpen(); moved.current=false;}}>
          <span className="pass-head">DEVELOPER<br/>CARD <small>2026</small></span>
          <span className="pass-role">SOFTWARE DEVELOPER</span>
          <span className="pass-photo"><img src="/laptop/portrait.webp" draggable="false" alt=""/></span>
          <span className="field">NAME <b>RIJAN ARYAL</b></span>
          <span className="field">FOCUS <b>WEB &amp; AI</b></span>
          <span className="field">BASE <b>KATHMANDU, NP</b></span>
          <span className="field">GITHUB <b>@RIJANARYAL</b></span>
          <span className="barcode"/>
        </button>
      </div>
    </motion.div>
  </motion.div>;
}

export function Studio({onOpen,onWork,busy,hidden,person,portrait,desk}) {
  const reduced=useReducedMotion();
  return <section className="studio" aria-label="Studio" inert={hidden||busy}>
    <svg aria-hidden="true" width="0" height="0" className="filters">
      <filter id="desk-alpha" colorInterpolationFilters="sRGB"><feComponentTransfer>
        <feFuncA type="linear" slope="1.72" intercept="-.67"/>
      </feComponentTransfer></filter>
    </svg>
    <div className="headline">
      <h1 aria-label="Rijan Aryal">
        <motion.svg viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true"
          initial={reduced?false:{y:60,clipPath:'inset(100% 0% 0% 0%)'}}
          animate={{y:0,clipPath:'inset(0% 0% 0% 0%)'}} transition={{duration:1.04,ease,delay:.08}}>
          <defs><linearGradient id="titanium" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff"/>
            <stop offset=".47" stopColor="#f5fafa" stopOpacity=".94"/>
            <stop offset="1" stopColor="#c5dfd5" stopOpacity=".46"/>
          </linearGradient></defs>
          <g fill="url(#titanium)">
            <text x="7" y="216" textLength="625" lengthAdjust="spacingAndGlyphs">RIJAN</text>
            <text x="785" y="216" textLength="644" lengthAdjust="spacingAndGlyphs">ARYAL</text>
          </g>
        </motion.svg>
      </h1>
      <div className="signature">
        <motion.div initial={reduced?false:{clipPath:'inset(0% 100% 0% 0%)'}}
          animate={{clipPath:'inset(0% 0% 0% 0%)'}} transition={{duration:.84,delay:.68,ease}}>
          software developer
        </motion.div>
      </div>
    </div>
    <div className="desk" ref={desk}><img src="/laptop/desk.webp" draggable="false" alt=""/></div>
    <div className="person" ref={person}>
      <motion.div className="portrait" ref={portrait} initial={reduced?false:{y:40,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.82,ease}}>
        <img className="subject" src="/laptop/portrait.webp" draggable="false" fetchPriority="high"
          alt="Rijan in his white sweatshirt and sunglasses, balancing a silver laptop while talking on a landline."/>
        <button className="lid-target" tabIndex="-1" aria-label="Explore my projects" onClick={onWork}>
          <img src="/laptop/summit.svg" draggable="false" alt=""/>
        </button>
      </motion.div>
    </div>
    <div className="lanyard-wrap"><Badge onOpen={onOpen}/></div>
    <div className="scroll-area">
      <motion.button className="hint" initial={reduced?false:{opacity:0,y:18}} animate={{opacity:1,y:0}}
         transition={{duration:.55,delay:.9,ease}} onClick={onWork}>
        <span className="mouse" aria-hidden="true"/>Scroll into my work
      </motion.button>
    </div>
  </section>;
}
