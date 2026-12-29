// One reversible camera path. Both endpoints are measured in CSS pixels.
// The origin is the centre of the hinge, so the display and base stay attached.
const clamp = x => Math.max(0,Math.min(1,x));
const smooth = (at,end,t) => {const x=clamp((t-at)/(end-at)); return x*x*(3-2*x);};
const mix = (a,b,x) => a+(b-a)*x;

export function setupCamera(refs, progress, x, y) {
  const {stage,person,desk,model,position} = refs;
  const css = stage.current.style;
  const body = model.current.style;
  let startX, startY, scale, distance, w, h;
  function paint() {
    const t = progress.get();
    const crop=smooth(.035,.62,t), spin=smooth(.12,.88,t), journey=smooth(.055,.99,t);
    const reveal=smooth(.08,.22,t);
    const px=x.get()*(1-journey), py=y.get()*(1-journey);
    person.current.style.transform='translate3d('+px*7+'px,'+py*3+'px,0)';
    desk.current.style.transform='translate3d('+(-12*px-crop*w*.22)+'px,'+(-7*py+crop*h*.07)+'px,0)';
    css.setProperty('--exit',smooth(0,.24,t));
    css.setProperty('--fade',smooth(.10,.39,t));
    css.setProperty('--shade',smooth(.06,.76,t));
    css.setProperty('--reveal',reveal);
    css.setProperty('--screen',smooth(.46,.83,t));
    css.setProperty('--shadow',smooth(.75,1,t));
    const size=mix(scale,1,journey)+.11*Math.sin(Math.PI*journey);
    const dx=mix(startX+px*7,0,journey) - w*.05*Math.sin(Math.PI*journey);
    const dy=mix(startY+py*3,0,journey) - h*.16*Math.sin(Math.PI*journey);
    const pitch=mix(-5,-8,spin)-12*Math.sin(Math.PI*spin);
    const yaw=mix(-134,0,spin);
    const roll=mix(-3,0,spin)+4*Math.sin(2*Math.PI*spin);
    body.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+size+') perspective('+distance+'px) rotateZ('+roll+'deg) rotateX('+pitch+'deg) rotateY('+yaw+'deg)';
    body.setProperty('--lid-angle',(mix(24,8,spin))+'deg');
  }
  function measure(){
    w=stage.current.offsetWidth; h=stage.current.offsetHeight;
    const p=person.current, frame=position.current;
    startX=p.offsetLeft+p.offsetWidth*.735-(frame.offsetLeft+frame.offsetWidth*.5);
    startY=p.offsetTop+p.offsetHeight*.624-(frame.offsetTop+frame.offsetHeight);
    scale=p.offsetWidth*.463/frame.offsetWidth;
    distance=frame.offsetWidth*4.65;
    paint();
  }
  const observer = new ResizeObserver(measure);
  [stage,person,position].forEach(ref=>observer.observe(ref.current));
  const clean=[progress,x,y].map(value=>value.on('change',paint));
  measure();
  return ()=>{ observer.disconnect(); clean.forEach(f=>f()); };
}
