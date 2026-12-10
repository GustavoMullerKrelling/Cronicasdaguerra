import {visibleArticle} from './lifecycle.mjs';
import {localDay} from './queue22.mjs';
// Only positively identified automatic drafts. Ambiguous legacy records remain intact.
export function expireDraft(a,row,today=localDay(),now=Date.now()){
 if(row.slot!=='daily'||row.edition_date>=today||a.lifecycle!=='draft'||visibleArticle(a,row.status)||a.review?.approved!==false||a.editorTouched||a.replacement||a.versions?.length||a.job?.manualPause||a.job?.state==='done'||a.job?.state==='running'&&a.job.nextAt>now)return a;
 // Legacy drafts cannot reliably be distinguished from manually edited drafts.
 if(a.origin!=='automatic-daily')return a;
 return {...a,lifecycle:'trash',previousLifecycle:'draft',trashedAt:new Date(now).toISOString(),trashReason:'expired-automatic-daily',job:a.job?{...a.job,state:'paused',nextAt:0}:undefined};
}
export async function sweepExpired(c,{today=localDay(),deadline=Date.now()+12000}={}){
 let moved=0,conflicts=0;for(let offset=0;offset<10000&&Date.now()<deadline-2000;offset+=100){
 const {data,error}=await c.from('editorial_editions').select('edition_date,slot,status,payload,updated_at').eq('slot','daily').lt('edition_date',today).in('status',['review','published']).order('edition_date',{ascending:false}).range(offset,offset+99);
 if(error)throw Error('Falha ao consultar rascunhos vencidos');
 for(const row of data||[]){if(Date.now()>=deadline-2000)return {moved,conflicts,partial:true};const old=row.payload?.articles||[],articles=old.map(a=>expireDraft(a,row,today));const count=articles.filter((a,i)=>a!==old[i]).length;if(!count)continue;
 const r=await c.from('editorial_editions').update({payload:{...row.payload,articles},updated_at:new Date(Math.max(Date.now(),Date.parse(row.updated_at)+1)).toISOString()}).eq('edition_date',row.edition_date).eq('slot',row.slot).eq('updated_at',row.updated_at).select('slot');if(r.error||!r.data?.length)conflicts++;else moved+=count;
 }if((data||[]).length<100)return {moved,conflicts,partial:false};}
 return {moved,conflicts,partial:true};
}
