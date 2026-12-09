import {run,dateLocal,db,imageSearch} from '../../../../lib/editorial.mjs';
import {discoverNews} from '../../../../lib/news.mjs';
import {settings,saveSettings,workOne} from '../../../../lib/coordinator.mjs';
import {maintain} from '../../../../lib/operations21.mjs';
import {randomUUID} from 'node:crypto';
export const maxDuration=300;export const dynamic='force-dynamic';
export async function GET(request){if(!process.env.CRON_SECRET||request.headers.get('authorization')!==`Bearer ${process.env.CRON_SECRET}`)return Response.json({error:'unauthorized'},{status:401});const slot=new URL(request.url).searchParams.get('slot')||'daily';if(!['daily','news','worker'].includes(slot))return Response.json({error:'invalid slot'},{status:400});try{const c=db(),deadline=Date.now()+240000;let report=null;let cfg=await settings(c);if(!cfg.lease||cfg.lease.until<=Date.now()){const token=randomUUID();try{await saveSettings(c,{lease:{token,until:Date.now()+150000}},cfg);try{report=await maintain(c,{run,discover:w=>discoverNews(fetch,w),deadline:Math.min(deadline,Date.now()+45000)});}finally{const fresh=await settings(c);if(fresh.lease?.token===token)await saveSettings(c,{lease:null},fresh);}}catch{report={errors:['Manutenção indisponível ou concorrente']};}}
 const steps=[];if(slot!=='news')for(let i=0;i<16&&Date.now()<deadline-30000;i++){const x=await workOne(c,{images:imageSearch,deadline:Math.min(deadline,Date.now()+70000)});steps.push({status:x.status,slug:x.slug,stage:x.stage,progress:x.progress});if(['idle','conflict','busy'].includes(x.status))break;}
 return Response.json({report,steps});}catch{console.error('Editorial cron failed');return Response.json({error:'editorial job failed; check diagnostics'},{status:500})}}
