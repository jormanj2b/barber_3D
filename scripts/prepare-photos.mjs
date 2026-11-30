import {mkdir,access,writeFile} from 'node:fs/promises';
import {photos} from '../src/photos.js';
const dir=new URL('../public/media/',import.meta.url);
await mkdir(dir,{recursive:true});
for(const [id,photo] of Object.entries(photos)){
 const out=new URL(id+'.jpg',dir);
 try{await access(out);console.log('Custom photo retained:',id);continue}catch{}
 try{
 const res=await fetch(photo.url,{signal:AbortSignal.timeout(20000)});
 if(!res.ok||!res.headers.get('content-type')?.includes('image/jpeg'))throw Error('Invalid image response: '+res.status);
 const bytes=Buffer.from(await res.arrayBuffer());
 if(bytes.length<1000||bytes.length>5*1024*1024||bytes[0]!==255||bytes[1]!==216)throw Error('Invalid image size');
 await writeFile(out,bytes);console.log('Photo prepared:',id,bytes.length,'bytes');
 }catch(e){console.warn('Stock download unavailable for',id,'; browser fallback enabled:',e.message)}
}
