import {sweepExpired} from '../../../../lib/expiry221.mjs';
import {run,db,imageSearch} from '../../../../lib/editorial.mjs';
import {discoverNews} from '../../../../lib/news.mjs';
import {settings,saveSettings,workOne,sanitizeError} from '../../../../lib/coordinator.mjs';
import {maintain} from '../../../../lib/operations21.mjs';
import {schedulerSource,schedulerDecision,startScheduler,finishScheduler} from '../../../../lib/scheduler22.mjs';
import {randomUUID} from 'node:crypto';
export const maxDuration=300;export const dynamic='force-dynamic';
export async function GET(request){
 if(!process.env.CRON_SECRET||request.headers.get('authorization')!==`Bearer ${process.env.CRON_SECRET}`)return Response.json({error:'unauthorized'},{status:401});
 const q=new URL(request.url).searchParams,slot=q.get('slot')||'daily',source=schedulerSource(q.get('source')||'legacy');if(!['daily','news','worker'].includes(slot))return Response.json({error:'invalid slot'},{status:400});
 const token=randomUUID(),started=Date.now(),deadline=started+240000,steps=[];let c,claimed=false,report=null,problem=null,expiry=null;
 try{
   c=db();const cfg=await settings(c),decision=schedulerDecision(cfg,source);if(decision!=='start')return Response.json({status:decision,steps:[]});
   try{await saveSettings(c,{batch:{token,source,until:Date.now()+300000},scheduler:startScheduler(cfg.scheduler,source)},cfg);claimed=true;}catch{return Response.json({status:'conflict',steps:[]});}
   if(slot!=='news')try{expiry=await sweepExpired(c,{deadline:Math.min(deadline-60000,Date.now()+12000)});}catch(e){expiry={error:sanitizeError(e)};}
   // Reserve maintenance time for notifications; finish existing work before admitting new editions.
   if(slot!=='news')for(let i=0;i<12&&Date.now()<deadline-55000;i++){
     const x=await workOne(c,{images:imageSearch,batchToken:token,deadline:Math.min(deadline-50000,Date.now()+65000)});
     steps.push({status:x.status,slug:x.slug,stage:x.stage,progress:x.progress});
     if(['idle','waiting','conflict','busy','scan_limit','prepare_needed'].includes(x.status))break;
   }
   if(Date.now()<deadline-15000)report=await maintain(c,{run:slot==='news'?undefined:run,discover:w=>discoverNews(fetch,w),deadline:Math.min(deadline,Date.now()+45000)});
   return Response.json({status:'completed',source,report,steps,expiry});
 }catch(e){problem=sanitizeError(e);console.error('Editorial cron failed');return Response.json({error:'editorial job failed; check diagnostics'},{status:500});}
 finally{if(c&&claimed)try{const cfg=await settings(c);if(cfg.batch?.token===token){const counts={};for(const x of steps)counts[x.status]=(counts[x.status]||0)+1;await saveSettings(c,{batch:null,scheduler:finishScheduler(cfg.scheduler,source,{durationMs:Date.now()-started,steps:counts,prepared:report?.prepared||0,maintenanceErrors:report?.errors?.length||0,error:problem})},cfg);}}catch{console.error('Editorial scheduler status persistence failed');}}
}
