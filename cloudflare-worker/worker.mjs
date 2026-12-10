// Optional independent free-plan scheduler. Never exposes CRON_SECRET to browsers.
export default {
 async fetch(){return new Response('Not found',{status:404});},
 async scheduled(_event,env){
  if(!env.CRON_SECRET)throw Error('CRON_SECRET not configured');
  const r=await fetch('https://cronicasdaguerra.vercel.app/api/cron/editorial?slot=worker&source=cloudflare',{headers:{Authorization:'Bearer '+env.CRON_SECRET},signal:AbortSignal.timeout(280000)});
  if(!r.ok)throw Error('CDG editorial endpoint HTTP '+r.status);
  // Keep log deliberately minimal; detailed history is stored at the origin.
  console.log('CDG scheduler HTTP '+r.status);
 }
};
