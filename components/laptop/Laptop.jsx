import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from './content';
import { Demo } from './Showreel';

const keyRows = ['esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 ◉','~ 1 2 3 4 5 6 7 8 9 0 - = delete','tab Q W E R T Y U I O P [ ] |','caps A S D F G H J K L : ” return','shift Z X C V B N M , . / shift','fn ctrl opt cmd space cmd opt ◁ △ ▷'];
function Keyboard(){
  return <div className="deck" aria-hidden="true">
    <div className="keyboard">{keyRows.map((row,i)=>
      <div className="key-row" key={row}>{row.split(' ').map((key,j)=><span key={j} style={{flex:key==='space'?5.8:key.length>3?1.7:1}}>{key==='space'?'':key}</span>)}</div>
    )}</div>
    <div className="trackpad"/>
    <div className="edge front-edge"/>
    <div className="edge side-edge"/>
    <div className="edge side-edge right-edge"/>
  </div>;
}
export default function Laptop({model,position,index,dir,open,active}) {
  return <>
    <div className="ground"/>
    <div className="device-position" ref={position}>
      <div className="device" ref={model}>
        <Keyboard/>
        <div className="lid">
          <div className="back" aria-hidden="true"><img src="/laptop/summit.svg" alt=""/></div>
          <div className="bezel">
            <div className="camera-hole" aria-hidden="true"/>
            <div className="panel">
              <AnimatePresence initial={false} custom={dir}>
                <motion.div className="reel" key={index} custom={dir}
                  variants={{enter:d=>({x:(d*100)+'%'}),on:{x:'0%'},exit:d=>({x:(-100*d)+'%'})}}
                  initial="enter" animate="on" exit="exit" transition={{duration:.66,ease:[.75,0,.21,1]}}>
                  <Demo id={projects[index].id} active={active}/>
                </motion.div>
              </AnimatePresence>
              <button className="screen-link" onClick={open} aria-label={'Read about '+projects[index].name}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>;
}
