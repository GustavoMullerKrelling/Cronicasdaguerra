import {mkdir,writeFile,stat} from 'node:fs/promises';
const path='public/images/normandy.jpg';
try{if((await stat(path)).size>1000)process.exit(0)}catch{}
try{const response=await fetch('https://upload.wikimedia.org/wikipedia/commons/a/a5/Into_the_Jaws_of_Death_23-0455M_edit.jpg',{headers:{'User-Agent':'CronicasDaGuerra/0.5 historical educational website'},signal:AbortSignal.timeout(20000)});if(!response.ok)throw Error('HTTP '+response.status);const b=Buffer.from(await response.arrayBuffer());if(b[0]!==255||b[1]!==216||b.length>15000000)throw Error('Invalid JPEG');await mkdir('public/images',{recursive:true});await writeFile(path,b);console.log('Historical photograph saved locally.')}catch(e){console.warn('Photo download unavailable:',e.message)}
