"use client";

import React, {useEffect,useLayoutEffect,useRef,useState} from 'react';
import {motion,animate,useMotionValue,useReducedMotion,useSpring,MotionConfig} from 'framer-motion';
import {github,projects} from './content';
import {Studio} from './Scene';
import Laptop from './Laptop';
import {setupCamera} from './camera';
import {Icon,Details,Work} from './Details';

function Portfolio(){
  const [work,setWork]=useState(false),[busy,setBusy]=useState(false),[view,setView]=useState(null);
  const [index,setIndex]=useState(0),[dir,setDir]=useState(1);
  const stage=useRef(null),desk=useRef(null),person=useRef(null),portrait=useRef(null);
  const position=useRef(null),model=useRef(null),nav=useRef(null),slideTime=useRef(0);
  const locked=useRef(false),scroll=useRef({time:0,total:0,used:false});
  const reduced=useReducedMotion(),progress=useMotionValue(0);
  const x=useSpring(0,{damping:20,stiffness:90}),y=useSpring(0,{damping:20,stiffness:90});
  useLayoutEffect(()=>setupCamera({stage,person,desk,model,position},progress,x,y),[progress,x,y]);
  async function fly(toWork){
    if(locked.current||toWork===work) return;
    locked.current=true;
    setBusy(true);
    if(toWork)setIndex(0);
    if(document.activeElement?.closest('.studio,.work-ui,.machine'))nav.current.focus({preventScroll:true});
    const to=toWork?1:0;
    if(!reduced) await animate(progress,to,{duration:toWork?1.65:1.23,ease:[.39,.04,.23,1]});
    progress.set(to);
    setWork(toWork);
    setBusy(false);
    locked.current=false;
  }
  function choose(i,d){
    if(locked.current||i===index) return;
    setDir(d??Math.sign(i-index));setIndex(i);
    slideTime.current=performance.now();
  }
  function advance(d){
    if(locked.current) return;
    if(!work){ if(d>0)fly(true); return; }
    if(index===0&&d<0)fly(false);
    else choose((index+d+projects.length)%projects.length,d);
  }
  useEffect(()=>{
    if(view) return;
    const onKey=e=>{
      if(e.altKey||e.metaKey||e.ctrlKey||e.repeat) return;
      if(e.key===' '&&e.target.closest('button,a'))return;
      switch(e.key){
        case 'Home': case 'Escape':fly(false);break;
        case 'ArrowDown':case 'PageDown':case ' ':case 'ArrowRight':advance(1);break;
        case 'ArrowUp':case 'PageUp':case 'ArrowLeft':advance(-1);break;
        default:return;
      }
      e.preventDefault();
    };
    const wheel=e=>{
      if(e.ctrlKey||e.metaKey)return;
      const now=performance.now(),state=scroll.current;
      let amount=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;
      if(e.deltaMode===1)amount*=20;
      if(e.deltaMode===2)amount*=innerHeight;
      if(now-state.time>165||amount*state.total<0){state.total=0;state.used=false}
      state.time=now; state.total+=amount;
      if(!state.used&&!locked.current&&now-slideTime.current>(reduced?100:580)&&Math.abs(state.total)>32){
        state.used=true;advance(Math.sign(state.total));
      }
    };
    let first=null;
    const start=e=>{first=e.touches.length===1&&!e.target.closest('.pass,nav')?e.touches[0]:null};
    const touch=e=>{
      if(!first)return;
      const a=first.clientX-e.changedTouches[0].clientX,b=first.clientY-e.changedTouches[0].clientY;
      first=null;
      if(Math.max(Math.abs(a),Math.abs(b))>42)advance(Math.sign(Math.abs(b)>Math.abs(a)?b:a));
    };
    window.addEventListener('keydown',onKey);
    window.addEventListener('wheel',wheel,{passive:true});
    window.addEventListener('touchstart',start,{passive:true});
    window.addEventListener('touchend',touch,{passive:true});
    return ()=>{
      window.removeEventListener('wheel',wheel);window.removeEventListener('keydown',onKey);
      window.removeEventListener('touchstart',start);window.removeEventListener('touchend',touch);
    };
  });
  const close=()=>setView(null);
  const entrance=i=>({initial:reduced?false:{y:-90,opacity:0},animate:{y:0,opacity:1},transition:{type:'spring',damping:15,stiffness:180,delay:.12+.08*i}});
  return <main className={'stage'+(work?' in-work':'')+(busy?' moving':'')} ref={stage}
      onPointerMove={e=>{if(e.pointerType==='mouse'&&!view&&!work&&!busy&&!reduced){x.set(e.clientX/innerWidth*2-1);y.set(e.clientY/innerHeight*2-1)}}}
      onPointerLeave={()=>{x.set(0);y.set(0)}}>
    <nav aria-label="Main">
      <motion.button className="tab" ref={nav} {...entrance(0)} onClick={()=>work?fly(false):setView('about')}>{work?'studio':'about me'}</motion.button>
      <motion.button className="tab" {...entrance(1)} onClick={()=>work?setView('index'):fly(true)}>{work?'projects':'portfolio'}</motion.button>
      {work&&<button className="mini-name" onClick={()=>fly(false)}>RIJAN ARYAL</button>}
      <motion.a className="tab" {...entrance(2)} href={github} target="_blank" rel="noreferrer"><Icon name="github" size={17}/>github</motion.a>
      <motion.button className="tab" {...entrance(3)} onClick={()=>setView('contact')}>let’s talk<Icon name="mail" size={17}/></motion.button>
    </nav>
    <Studio person={person} desk={desk} portrait={portrait} hidden={work} busy={busy} onWork={()=>fly(true)} onOpen={()=>setView('about')}/>
    <section aria-label="Laptop previews" className="machine" inert={!work||busy}>
      <Laptop model={model} position={position} index={index} dir={dir} active={work&&!view&&!busy} open={()=>setView('project')}/>
    </section>
    {work&&!busy&&<Work index={index} choose={choose} advance={advance} open={setView}/>}
    <span className="sr" aria-live="polite" aria-atomic="true">{work?'Project '+(index+1)+' of '+projects.length+', '+projects[index].name:'Rijan Aryal, studio'}</span>
    {view&&<Details key={view} view={view} index={index} choose={choose} close={close} open={setView} enter={()=>{close();if(!work)fly(true);}}/>}
  </main>
}

export default function LaptopPortfolio() {
  return (
    <MotionConfig reducedMotion="user">
      <Portfolio />
    </MotionConfig>
  );
}
