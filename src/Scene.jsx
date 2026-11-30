import React,{useEffect,useRef} from 'react';
import {photos} from './photos.js';
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const smooth=v=>v*v*(3-2*v);
const styles=['taper','fade','scissor'];
function Photo({id,variant='',priority=false}){
 const photo=photos[id];const fallback=e=>{const img=e.currentTarget;const step=Number(img.dataset.fallback||0);img.dataset.fallback=String(step+1);if(step===0)img.src=photo.url;else if(step===1)img.src=photo.backup;else img.style.visibility='hidden'};
 return <img key={id} className={'film-image film-image--'+id+' '+variant} src={import.meta.env.BASE_URL+'media/'+id+'.jpg'} alt="" aria-hidden="true" fetchPriority={priority?'high':'low'} decoding="async" referrerPolicy="no-referrer" onError={fallback}/>;
}
export default function Scene({progress,style,reduce}){
 const layers=useRef([]),display=useRef(progress.current);
 useEffect(()=>{let frame=0,last=performance.now();function draw(now){const dt=Math.min(.064,Math.max(0,(now-last)/1000));last=now;const target=clamp(progress.current,0,3);const p=reduce?Math.round(target):display.current+(target-display.current)*(1-Math.exp(-dt*9));display.current=p;const base=Math.floor(p),blend=base===3?0:smooth(clamp((p-base-.24)/.52));const phase=base+blend;for(let i=0;i<4;i++){const el=layers.current[i];if(!el)continue;const d=i-phase,opacity=clamp(1-Math.abs(d));el.style.opacity=String(opacity);el.style.visibility=opacity>.005?'visible':'hidden';el.style.transform=reduce?'none':'translate3d('+String(d*3)+'%,0,0) scale('+String(1+Math.abs(d)*.025)+')'}frame=requestAnimationFrame(draw)}frame=requestAnimationFrame(draw);return()=>cancelAnimationFrame(frame)},[progress,reduce]);
 return <div className="scene film-scene atelier-film" aria-hidden="true"><div className="film-stage">
 <div className="film-layer film-layer--hero" ref={el=>layers.current[0]=el}><Photo id="taper" variant="hero-portrait" priority/><Photo id="technique" variant="hero-analysis"/><Photo id="ritual" variant="hero-tools" priority/><div className="hero-light"/></div>
 <div className="film-layer film-layer--technique" ref={el=>layers.current[1]=el}><Photo id="technique" variant="technique-portrait"/><div className="technique-frame"><span/><span/><span/><span/></div></div>
 <div className="film-layer film-layer--style" ref={el=>layers.current[2]=el}><Photo key={style} id={styles[style]||styles[0]} variant="style-portrait"/></div>
 <div className="film-layer film-layer--reserve" ref={el=>layers.current[3]=el}><Photo id="chair" variant="atelier-chair"/></div>
 <div className="film-shade"/></div><div className="film-vignette"/></div>
}
