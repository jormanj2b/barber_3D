export const initialCatalog=[{id:'taper',es:'Taper clásico',en:'Classic taper',price:35,minutes:45,descEs:'Textura natural. Transición contenida.',descEn:'Natural texture. Subtle graduation.'},{id:'fade',es:'Skin fade',en:'Skin fade',price:42,minutes:50,descEs:'Degradado de precisión a piel.',descEn:'Precision graduation to skin.'},{id:'scissor',es:'Corte a tijera',en:'Scissor cut',price:48,minutes:60,descEs:'Movimiento y estructura a medida.',descEn:'Tailored movement and structure.'}];
export const extras=[{id:'beard',es:'Barba',en:'Beard',price:18,minutes:20},{id:'ritual',es:'Ritual capilar',en:'Hair ritual',price:22,minutes:25}];
export const barbers=['Adrián','Mateo','Leo'];
export const slots=['10:00','11:30','13:00','14:30','16:00','17:30'];
export const seed=[{id:'DEMO-01',name:'Cliente ficticio A',date:'2026-12-01',time:'10:00',barber:'Adrián',service:'taper',total:35,minutes:45,status:'confirmed',extras:[]}];
export function read(key,fallback){try{const v=localStorage.getItem('umbral-'+key);return v?JSON.parse(v):fallback}catch{return fallback}}
export function write(key,value){try{localStorage.setItem('umbral-'+key,JSON.stringify(value))}catch{}}
export function overlap(time,min,other,otherMin){const t=s=>{const [h,m]=s.split(':').map(Number);return h*60+m};return t(time)<t(other)+otherMin&&t(other)<t(time)+min}
export function available(records,date,time,barber,min){return !records.some(r=>r.status!=='cancelled'&&r.date===date&&r.barber===barber&&overlap(time,min,r.time,r.minutes))}
