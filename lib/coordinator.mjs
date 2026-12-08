import {agentStep,agentProgress} from './agent.mjs';
import {defaultPolicy,normalizePolicy,ai} from './providers.mjs';
import {visibleArticle} from './lifecycle.mjs';
import {researchArticle} from './research.mjs';
import {revisionBase,saveRevision} from './revision.mjs';
import {randomUUID} from 'node:crypto';
const key={edition_date:'2000-01-01',slot:'system-coordinator'};
const canonical=x=>x&&typeof x==='object'?(Array.isArray(x)?x.map(canonical):Object.fromEntries(Object.keys(x).sort().filter(k=>x[k]!==undefined).map(k=>[k,canonical(x[k])]))):x;
const select=c=>c.from('editorial_editions').select('edition_date,slot,status,updated_at,payload');
export async function settings(c){const {data,error}=await select(c).eq('edition_date',key.edition_date).eq('slot',key.slot).maybeSingle();if(error)throw Error('Falha ao consultar configurações');const p=data?.payload||{};return {policy:normalizePolicy(p.policy||defaultPolicy),health:p.health||{},lastRun:p.lastRun||null,news:p.news||{},catalog:p.catalog||{},lease:p.lease||null,row:data};}
export async function saveSettings(c,patch,expected){const old=expected||await settings(c);const payload={policy:old.policy,health:old.health,lastRun:old.lastRun,news:old.news,catalog:old.catalog,lease:old.lease,...patch};const row={...key,status:'review',payload,updated_at:new Date().toISOString()};const res=old.row?await c.from('editorial_editions').update(row).eq('edition_date',key.edition_date).eq('slot',key.slot).eq('updated_at',old.row.updated_at).select('slot'):await c.from('editorial_editions').insert(row).select('slot');if(res.error||!res.data?.length)throw Error('Configuração mudou; tente novamente.');return payload;}
export function queueArticle(a,action,now=Date.now()){if(action==='queue'){if(['trash','deleted','scheduled'].includes(a.lifecycle))throw Error('Artigo indisponível para produção.');if(a.job?.state==='running'&&a.job.nextAt>now)throw Error('Uma etapa está em execução.');return {...a,job:{...a.job,state:'queued',attempts:0,nextAt:now,lastError:null,stage:a.job?.stage||'research'}};}return {...a,job:{...a.job,state:'paused',nextAt:0}};}
export function eligible(a,now=Date.now()){return !['trash','deleted','scheduled'].includes(a.lifecycle)&&['queued','retry','running'].includes(a.job?.state)&&Number(a.job.nextAt||0)<=now;}
function jobDone(a,state,stage,patch={}){const expansion=a.expansion?{...a.expansion}:undefined;if(expansion)delete expansion.retry;return {...a,...(expansion?{expansion}:{}),job:{...a.job,state,stage,attempts:0,nextAt:Date.now(),lastError:null,lastAt:Date.now(),...patch}};}
// Each invocation is exactly one bounded unit: research, metadata, prose, translation, or image discovery.
export async function advance(a,policy,health,{deadline=Date.now()+75000,generate=ai,research=researchArticle,images,...opts}={}){
 const stage=a.job?.stage||'research';try{
 if(stage==='research'){
   let next=a;let note=null;try{const found=await research(revisionBase(a));next=saveRevision(a,{sources:found.sources,researchNotes:found.researchNotes},true);}catch{note='Pesquisa externa indisponível; notas existentes preservadas.';}
   return jobDone(next,'queued',a.needsMetadata?'metadata':'write',{note});
 }
 if(stage==='metadata'){
   const base=revisionBase(a),target=a.needsMetadata==='en'?'en':'pt',source=target==='en'?'pt':'en',r=await generate((target==='en'?'Translate into English':'Traduza para português brasileiro')+' este título e resumo histórico, fielmente, sem acrescentar fatos. Retorne JSON {title,excerpt}. '+JSON.stringify({title:base[source].title,excerpt:base[source].excerpt}),{policy,health,deadline,tokens:450,timeout:18000,validate:d=>typeof d.title==='string'&&d.title.trim().length>3&&typeof d.excerpt==='string'&&d.excerpt.trim().length>20});
   const next=saveRevision(a,{[target]:{...base[target],title:r.data.title,excerpt:r.data.excerpt}},true);delete next.needsMetadata;return jobDone(next,'queued','write');
 }
 if(stage==='images'||agentProgress(a).done){let next=a;let note=null;if(images&&!revisionBase(a).image&&!a.imageCandidates?.length){try{next={...a,imageCandidates:await images(revisionBase(a).en.title)};}catch{note='Pesquisa de imagens indisponível. Selecione manualmente antes de publicar.';}}return jobDone(next,'done','review',{note});}
 const next=await agentStep(a,{policy,health,deadline,generate,...opts});return jobDone(next,'queued',agentProgress(next).done?'images':'write');
 }catch(e){const attempts=(a.job?.attempts||0)+1;return {...a,job:{...a.job,stage,state:attempts>=5?'paused':'retry',attempts,nextAt:Date.now()+Math.min(3600000,60000*2**(attempts-1)),lastAt:Date.now(),lastError:String(e.message||e).slice(0,600)}};}}
// System-wide worker lease prevents parallel scheduled executors. Per-edition CAS prevents overwriting an editor's changes.
export async function workOne(c,{deadline=Date.now()+90000,generate,research,images}={}){
 let config=await settings(c);if(config.lease?.until>Date.now())return {status:'busy'};const token=randomUUID();try{await saveSettings(c,{lease:{token,until:Date.now()+150000}},config);}catch{return {status:'conflict'};}
 try{config=await settings(c);if(config.lease?.token!==token)return {status:'conflict'};let target;
 for(let offset=0;offset<10000&&Date.now()<deadline-5000;offset+=100){const {data,error}=await select(c).in('status',['review','published']).order('edition_date',{ascending:true}).order('slot',{ascending:true}).range(offset,offset+99);if(error)throw Error('Falha ao consultar fila');for(const row of data||[]){(row.payload?.articles||[]).forEach((a,i)=>{if(!eligible(a))return;const score=a.job?.lastAt||0;if(!target||score<target.score)target={row,i,score};});}if((data||[]).length<100)break;}
 if(!target)return {status:'idle'};const {row,i}=target;const a=row.payload.articles[i];const revision=new Date().toISOString();const leased={...a,job:{...a.job,state:'running',nextAt:Date.now()+180000}};const payload={...row.payload,articles:row.payload.articles.map((x,j)=>j===i?leased:x)};const claim=await c.from('editorial_editions').update({payload,updated_at:revision}).eq('edition_date',row.edition_date).eq('slot',row.slot).eq('updated_at',row.updated_at).select('slot');if(claim.error||!claim.data?.length)return {status:'conflict'};
 const next=await advance(leased,config.policy,config.health,{deadline,...(generate?{generate}:{}),...(research?{research}:{}),images});
 let finish=await c.from('editorial_editions').update({payload:{...payload,articles:payload.articles.map((x,j)=>j===i?next:x)},updated_at:new Date().toISOString()}).eq('edition_date',row.edition_date).eq('slot',row.slot).eq('updated_at',revision).select('slot');
 // If another article in the same edition changed, merge ONLY when the leased article is byte-for-byte unchanged.
 if(!finish.error&&!finish.data?.length){const latest=await select(c).eq('edition_date',row.edition_date).eq('slot',row.slot).single();const j=latest.data?.payload?.articles?.findIndex(x=>x.slug===a.slug);if(j>=0&&JSON.stringify(canonical(latest.data.payload.articles[j]))===JSON.stringify(canonical(leased))){const updated={...latest.data.payload,articles:latest.data.payload.articles.map((x,k)=>k===j?next:x)};finish=await c.from('editorial_editions').update({payload:updated,updated_at:new Date().toISOString()}).eq('edition_date',row.edition_date).eq('slot',row.slot).eq('updated_at',latest.data.updated_at).select('slot');}}
 const state=finish.error||!finish.data?.length?'conflict':next.job.state;try{const fresh=await settings(c);if(fresh.lease?.token===token)await saveSettings(c,{health:config.health,lastRun:{at:new Date().toISOString(),status:state,slug:a.slug,stage:next.job.stage}},fresh);}catch{}return {status:state,slug:a.slug,stage:next.job.stage,progress:agentProgress(next)};
 }finally{try{const fresh=await settings(c);if(fresh.lease?.token===token)await saveSettings(c,{lease:null},fresh);}catch{}}
}
export function overview(rows,today){const a=rows.flatMap(r=>(r.payload?.articles||[]).map(a=>({a,r})));return {published:a.filter(x=>visibleArticle(x.a,x.r.status)).length,drafts:a.filter(x=>!visibleArticle(x.a,x.r.status)&&!['trash','deleted','scheduled'].includes(x.a.lifecycle)).length,scheduled:a.filter(x=>x.a.lifecycle==='scheduled'&&x.a.scheduledDate>today).length,queued:a.filter(x=>['queued','retry','running'].includes(x.a.job?.state)).length};}
