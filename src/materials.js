import * as THREE from 'three';
function rng(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
function texture(draw,{srgb=false,size=512}={}){const c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size,rng(92413));const t=new THREE.CanvasTexture(c);t.colorSpace=srgb?THREE.SRGBColorSpace:THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
function damask(){return texture((ctx,n,rand)=>{const im=ctx.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n,v=y/n;const wave=23*u+3.3*Math.sin(v*13+u*7)+1.8*Math.sin(v*29-u*9)+.55*Math.sin(v*53+u*19);const line=Math.sin(wave*2*Math.PI);const fine=Math.sin(wave*4*Math.PI);const g=111+23*line+7*fine+8*(rand()-.5);const p=(y*n+x)*4;im.data[p]=g;im.data[p+1]=g;im.data[p+2]=g*.98;im.data[p+3]=255}ctx.putImageData(im,0,0);for(let i=0;i<1600;i++){const x=rand()*n,y=rand()*n;ctx.strokeStyle=rand()>.6?'rgba(245,240,225,.12)':'rgba(5,4,3,.14)';ctx.lineWidth=rand()*.7+.12;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rand()*1.2,y+5+rand()*65);ctx.stroke()}},{srgb:true,size:1024})}
function grain(kind,colors){return texture((ctx,n,rand)=>{const im=ctx.createImageData(n,n);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=Math.sin(x*.17+y*.09)*Math.sin(y*.23-x*.08);const r=rand();const noise=(r-.5)*18+v*5;const pore=r<.045?-35:0;const p=(y*n+x)*4;for(let j=0;j<3;j++)im.data[p+j]=colors[j]+noise+pore;im.data[p+3]=255}ctx.putImageData(im,0,0);for(let i=0;i<(kind==='stone'?22000:15000);i++){const x=rand()*n,y=rand()*n;ctx.strokeStyle=rand()>.5?'rgba(255,255,255,.07)':'rgba(0,0,0,.14)';ctx.lineWidth=.35+rand()*.65;ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+rand()*2-1,y+1,x+rand()*3-1,y+2+rand()*2);ctx.stroke()}},{srgb:true,size:512})}
function relief(kind){return texture((ctx,n,rand)=>{ctx.fillStyle='#808080';ctx.fillRect(0,0,n,n);for(let i=0;i<30000;i++){const x=rand()*n,y=rand()*n;const r=(kind==='stone'?.4:.18)+rand()*1.15;const a=rand();ctx.fillStyle=a>.47?'rgba(5,5,5,.16)':'rgba(245,245,245,.12)';ctx.beginPath();ctx.ellipse(x,y,r,r*(kind==='leather'?.5:1),rand()*Math.PI,0,2*Math.PI);ctx.fill()}})}
function brushed(){return texture((ctx,n,rand)=>{ctx.fillStyle='#999';ctx.fillRect(0,0,n,n);for(let i=0;i<3800;i++){let x=rand()*n,y=rand()*n;ctx.strokeStyle=rand()>.5?'rgba(240,240,240,.11)':'rgba(0,0,0,.09)';ctx.lineWidth=.2+rand()*.7;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rand()*1.5,y+8+rand()*95);ctx.stroke()}})}
export function makeMaterials(){const dam=damask(),brush=brushed(),leather=grain('leather',[92,49,29]),leatherBump=relief('leather'),stone=grain('stone',[59,56,52]),stoneBump=relief('stone');return {
damascus:{color:'#e5e2db',map:dam,metalness:1,roughness:.3,bumpMap:brush,bumpScale:.007,envMapIntensity:1.2},
steel:{color:'#a7a29a',metalness:1,roughness:.25,bumpMap:brush,bumpScale:.005,envMapIntensity:1.25},
edge:{color:'#e9e6de',metalness:1,roughness:.16,envMapIntensity:1.35},
darkSteel:{color:'#55554f',metalness:.94,roughness:.3,bumpMap:brush,bumpScale:.008},
bronze:{color:'#b28d5e',metalness:.91,roughness:.24,envMapIntensity:1.2},
gold:{color:'#b58f57',metalness:.8,roughness:.3},
leather:{color:'#c69a7b',map:leather,bumpMap:leatherBump,bumpScale:.034,roughness:.54,metalness:0},
stitch:{color:'#c2a17c',roughness:.84},
stone:{color:'#e3dfd7',map:stone,bumpMap:stoneBump,bumpScale:.035,roughness:.88},
hair:{color:'#29211b',roughness:.65,metalness:.12},
hairLight:{color:'#514033',roughness:.69,metalness:.08},
black:{color:'#171715',roughness:.58},
dispose(){[dam,brush,leather,leatherBump,stone,stoneBump].forEach(t=>t.dispose())}
}}
