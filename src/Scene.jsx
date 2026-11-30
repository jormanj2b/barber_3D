import React,{useEffect,useRef} from 'react';
import {photos} from './photos.js';

function clamp(v,a=0,b=1){return Math.min(b,Math.max(a,v))}
function smooth(v){return v*v*(3-2*v)}
const styles=['taper','fade','scissor'];

function Photo({id,priority=false}){
 const photo=photos[id];
 const fallback=e=>{const img=e.currentTarget;const step=Number(img.dataset.fallback||0);img.dataset.fallback=String(step+1);if(step===0)img.src=photo.url;else if(step===1)img.src=photo.backup;else img.style.visibility='hidden'};
 return <img key={id} className={'film-image film-image--'+id} src={import.meta.env.BASE_URL+'media/'+id+'.jpg'} alt="" aria-hidden="true" fetchPriority={priority?'high':'low'} decoding="async" referrerPolicy="no-referrer" onError={fallback}/>;
}
function Diagram(){return <svg className="profile-diagram" viewBox="0 0 600 780" aria-hidden="true" fill="none" preserveAspectRatio="xMidYMid meet">
 <g stroke="#d7b487" strokeWidth="1.25" vectorEffect="non-scaling-stroke" opacity=".87">
 <path d="M150 310 Q120 185 226 114 Q348 55 431 167 L470 283"/>
 <path d="M160 300 L425 160 L250 409 L423 529 L425 160" strokeDasharray="6 5"/>
 <path d="M150 310 Q163 395 250 409 Q348 470 423 529"/>
 <path d="M126 310 H491 M125 410 H475 M425 95 V565" opacity=".5" strokeDasharray="2 6"/>
 <circle cx="150" cy="310" r="10"/><circle cx="425" cy="160" r="8"/><circle cx="250" cy="409" r="5"/><circle cx="423" cy="529" r="11"/>
 <path d="M130 102 h32 M130 102 v25 M475 102 h-32 M475 102 v25 M130 600 h32 M130 600 v-25 M475 600 h-32 M475 600 v-25" opacity=".5"/>
 </g></svg>}
export default function Scene({progress,style,reduce}){
 const layers=useRef([]),display=useRef(0);
 useEffect(()=>{let frame=0,last=performance.now();function draw(now){const dt=Math.min(.064,Math.max(0,(now-last)/1000));last=now;const target=clamp(progress.current,0,3);const p=reduce?Math.round(target):display.current+(target-display.current)*(1-Math.exp(-dt*9));display.current=p;const base=Math.floor(p),blend=base===3?0:smooth(clamp((p-base-.25)/.55));const phase=base+blend;
 for(let i=0;i<4;i++){const el=layers.current[i];if(!el)continue;const d=i-phase;const opacity=clamp(1-Math.abs(d));el.style.opacity=String(opacity);el.style.visibility=opacity>.005?'visible':'hidden';el.style.transform=reduce?'none':'translate3d('+String(d*5)+'%,0,0) scale('+String(1.025+Math.abs(d)*.045)+')';}
 frame=requestAnimationFrame(draw)}
 frame=requestAnimationFrame(draw);return()=>cancelAnimationFrame(frame)},[progress,reduce]);
 return <div className="scene film-scene" aria-hidden="true">
 <div className="film-stage">
 <div className="film-layer film-layer--hero" ref={el=>layers.current[0]=el}><Photo id="ritual" priority/></div>
 <div className="film-layer film-layer--technique" ref={el=>layers.current[1]=el}><Photo id="technique"/><Diagram/></div>
 <div className="film-layer film-layer--style" ref={el=>layers.current[2]=el}><Photo id={styles[style]||styles[0]}/></div>
 <div className="film-layer film-layer--reserve" ref={el=>layers.current[3]=el}><Photo id="chair"/></div>
 <div className="film-shade"/>
 </div><div className="film-vignette"/>
 </div>
}
