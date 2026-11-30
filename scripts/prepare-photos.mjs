import {readFile} from 'node:fs/promises';
const ids=['ritual','technique','taper','fade','scissor','chair'];
for(const id of ids){
 const bytes=await readFile(new URL('../public/media/campaign-06-'+id+'.jpg',import.meta.url));
 if(bytes.length<1000||bytes[0]!==255||bytes[1]!==216||bytes.at(-2)!==255||bytes.at(-1)!==217)throw Error('Invalid campaign JPEG: '+id);
 console.log('Verified local campaign photo:',id,bytes.length,'bytes');
}

const hero=await readFile(new URL('../public/media/ritual-reference-07.jpg',import.meta.url));
if(hero.length<1000||hero[0]!==255||hero[1]!==216||hero.at(-2)!==255||hero.at(-1)!==217)throw Error('Invalid reference hero JPEG');
