import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {motion,AnimatePresence} from 'framer-motion';
import {email,github,linkedIn,projects} from './content';

export function Icon({name,size=18}){
  const art={
    mail:<><rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></>,
    github:<path fill="currentColor" stroke="none" d="M12 .8a11.5 11.5 0 0 0-3.6 22.4c.57.1.78-.25.78-.55v-2.15c-3.2.69-3.88-1.36-3.88-1.36-.53-1.32-1.28-1.67-1.28-1.67-1.05-.7.08-.7.08-.7 1.16.08 1.77 1.18 1.77 1.18 1.03 1.77 2.69 1.25 3.35.97.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.44-2.29 1.18-3.09-.13-.29-.52-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.8 10.8 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.24 2.75.12 3.04a4.45 4.45 0 0 1 1.17 3.09c0 4.41-2.68 5.38-5.25 5.67.42.36.79 1.07.79 2.15v3.14c0 .31.2.66.8.55A11.5 11.5 0 0 0 12 .8Z"/>,
    close:<path d="m5 5 14 14M5 19 19 5"/>,
    prev:<><path d="M5 5v14"/><path d="m19 5-10 7 10 7z" fill="currentColor"/></>,
    next:<><path d="M19 5v14"/><path d="m5 5 10 7-10 7z" fill="currentColor"/></>,
    copy:<><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H3V3h12v2"/></>,
    check:<path d="m3 12 6 6L21 5"/>
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{art[name]}</svg>
}
export function Work({index,advance,open,choose}) {
  const project=projects[index];
  return <div className="work-ui">
    <AnimatePresence mode="wait">
      <motion.div className="info" key={index} exit={{opacity:0,y:-12}} transition={{duration:.19}}>
        <motion.div className="ticket" initial={{opacity:0,rotate:-9,y:-64}}
          animate={{opacity:1,rotate:3,y:0}} transition={{type:'spring',stiffness:164,damping:14}}>
          <h2 className={project.name.length>10?'long-title':''}>{project.name}</h2>
          <div>{project.type}</div><div>{project.stack}</div>
        </motion.div>
        <motion.div className="description" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.4,delay:.1}}>
          <div className="counter">Project {index+1} / {projects.length}</div>
          <p>{project.description}</p>
          <button className="story" onClick={()=>open('project')}>Project details</button>
          {project.repo&&<a className="repo" href={github+'/'+project.repo} target="_blank" rel="noreferrer">View code</a>}
        </motion.div>
      </motion.div>
    </AnimatePresence>
    <div className="transport">
      <button onClick={()=>advance(-1)} aria-label={index===0?'Back to studio':'Previous project'}><span><Icon name="prev" size={21}/></span>{index===0?'Studio':'Previous'}</button>
      <div className="dots">{projects.map((p,i)=><button key={p.id} aria-label={'Show '+p.name} aria-current={i===index?'true':undefined} onClick={()=>choose(i)}/>)}</div>
      <button onClick={()=>advance(1)} aria-label="Next project"><span><Icon name="next" size={21}/></span>Next</button>
    </div>
  </div>
}

function Contact(){
  const [state,set]=useState('');
  const timer=useRef();
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  const copy=async()=>{
    try{await navigator.clipboard.writeText(email);set('Copied');}
    catch{const range=document.createRange();range.selectNodeContents(document.querySelector('.mail-to'));const selection=getSelection();selection.removeAllRanges();selection.addRange(range);set('Email selected');}
    clearTimeout(timer.current);timer.current=setTimeout(()=>set(''),2200);
  };
  return <>
    <div className="overline">Kathmandu, Nepal</div>
    <h2 id="dialog-title">Let’s talk</h2>
    <p>Have a project in mind? Tell me what you’re building and where you’d like a hand.</p>
    <div className="mail-row"><a href={'mailto:'+email} className="mail-to">{email}</a><button onClick={copy} aria-label="Copy email address"><Icon name={state==='Copied'?'check':'copy'}/><span aria-live="polite">{state||'Copy'}</span></button></div>
    <div className="actions"><a href={'mailto:'+email}><Icon name="mail"/>Write an email</a><a href={linkedIn} target="_blank" rel="noreferrer">LinkedIn</a><a href={github} target="_blank" rel="noreferrer">GitHub</a></div>
  </>;
}

export function Details({view,close,open,enter,index,choose}){
  const dialog=useRef(null);
  const project=projects[index];
  useLayoutEffect(()=>{
    const el=dialog.current;
    el.showModal();
    return ()=>el.close();
  },[]);
  return <dialog ref={dialog} aria-labelledby="dialog-title" onCancel={e=>{e.preventDefault();close()}}
    onClick={e=>{if(e.target===dialog.current)close();}}>
    <div className="sheet">
      <button className="dismiss" aria-label="Close" onClick={close}><Icon name="close" size={22}/></button>
      {view==='contact'?<Contact/>:view==='about'?<>
        <div className="about-intro"><div className="photo-frame"><img src="/images/rijan-portrait.webp" alt="Rijan Aryal in a hat and sunglasses"/></div>
          <div><div className="overline">Software developer</div><h2 id="dialog-title">Rijan Aryal</h2><span>Kathmandu, Nepal</span></div>
        </div>
        <p>Namaste, I’m Rijan. I study BSc CSIT at Amrit Science Campus in Kathmandu. I build web apps and experiment with conversational AI.</p>
        <p>Some of my projects start with a problem I’ve run into myself, like keeping track of class assignments or finding out when one of my APIs goes down.</p>
        <div className="actions"><button onClick={enter}>View my work</button><a href="/classic">Classic portfolio</a><button onClick={()=>open('contact')}>Let’s talk</button><a href={github} target="_blank" rel="noreferrer">GitHub</a></div>
      </>:view==='index'?<>
        <div className="overline">Rijan Aryal</div><h2 id="dialog-title">Selected work</h2>
        <div className="directory">{projects.map((item,i)=><button key={item.id} onClick={()=>{close();choose(i);}}>{item.name}<span>{item.type}</span></button>)}</div>
      </>:<>
        <div className="overline">{project.type}</div>
        <h2 id="dialog-title">{project.name}</h2>
        <div className="stack">{project.stack}</div>
        {project.notes.map(([title,description])=><div key={title}><h3>{title}</h3><p>{description}</p></div>)}
        <div className="actions">{project.repo?<a href={github+'/'+project.repo} target="_blank" rel="noreferrer"><Icon name="github"/>View on GitHub</a>:null}<button onClick={()=>open('contact')}>Discuss this project</button></div>
      </>}
    </div>
  </dialog>
}
