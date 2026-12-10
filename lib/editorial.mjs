import {pausedAgents} from './agents221.mjs';
import {settings} from './coordinator.mjs';
import {readEditorialRows} from './paging.mjs';
import {nextPreparation} from './queue22.mjs';
import {sameTopic,topicScreen} from './topics22.mjs';
import {calendarEvents} from '../data/calendar.js';
import {discoverNews} from './news.mjs';
import {createClient} from '@supabase/supabase-js';
export function db(){return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,(process.env.SUPABASE_SERVICE_ROLE_KEY||process.env.SUPABASE_SECRET_KEY),{auth:{persistSession:false},global:{fetch:(input,init={})=>fetch(input,{...init,signal:init.signal?AbortSignal.any([init.signal,AbortSignal.timeout(15000)]):AbortSignal.timeout(15000)})}})}
export function dateLocal(){const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).map(x=>[x.type,x.value]));return `${p.year}-${p.month}-${p.day}`}
async function json(url,options){
 const r=await fetch(url,{...options,cache:'no-store',signal:AbortSignal.timeout(25000)});
 if(!r.ok){let detail='';try{const body=await r.json();detail=String(body.error?.status||'')+' '+String(body.error?.message||'').slice(0,400)}catch{};const e=Error(`API HTTP ${r.status}: ${new URL(url).hostname} ${detail}`);e.status=r.status;throw e}return r.json()
}
import {ai} from './providers.mjs';
export {ai};
async function evidence(slot,date){
 const [,month,day]=date.split('-');
 const headers={'User-Agent':'CronicasDaGuerra/0.4 (historical research)'};
 if(slot==='daily'){
 const local=calendarEvents.filter(e=>e.month===Number(month)&&e.day===Number(day)).flatMap(e=>(e.sources||[]).slice(0,3).map(s=>({year:e.year,event:e.en.title,title:s.title,url:s.url,extract:e.en.summary,localSummary:true})));
 let r;try{r=await json(`https://en.wikipedia.org/api/rest_v1/feed/onthisday/events/${month}/${day}`,{headers});}catch{return local;}
 return [...local,...(r.events||[]).filter(x=>(x.year>=1914&&x.year<=1918)||(x.year>=1939&&x.year<=1945)).slice(0,12).flatMap(x=>(x.pages||[]).slice(0,3).map(p=>({year:x.year,event:x.text,title:p.title,url:p.content_urls?.desktop?.page,extract:p.extract}))).filter(x=>x.url&&x.extract)];
 }
 const found=await discoverNews();if(found.status==='sources_unavailable')throw Error('News sources temporarily unavailable: '+found.sources.map(s=>s.name+': '+s.error).join('; '));return found.leads;
}
const plain=s=>String(s||'').replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").trim();
export async function imageSearch(q){const p=new URLSearchParams({action:'query',generator:'search',gsrsearch:q,gsrnamespace:'6',gsrlimit:'12',prop:'imageinfo',iiprop:'url|extmetadata|mime',iiurlwidth:'1000',format:'json'});const r=await json('https://commons.wikimedia.org/w/api.php?'+p,{headers:{'User-Agent':'CronicasDaGuerra/0.3 (historical editorial research)'}});return Object.values(r.query?.pages||{}).map(x=>{const i=x.imageinfo?.[0]||{},m=i.extmetadata||{};return {title:x.title,url:i.thumburl||i.url,page:i.descriptionurl,credit:plain(m.Artist?.value),license:plain(m.LicenseShortName?.value),licenseUrl:m.LicenseUrl?.value,mime:i.mime}}).filter(i=>i.url&&i.page&&i.credit&&['image/jpeg','image/png'].includes(i.mime)&&/^(Public domain|CC0|CC BY(?:-SA)? [234]\.0)$/.test(i.license)).slice(0,5)}
export async function bookSearch(q){const p=new URLSearchParams({q,printType:'books',maxResults:'8'});if(process.env.GOOGLE_BOOKS_KEY)p.set('key',process.env.GOOGLE_BOOKS_KEY);const r=await json('https://www.googleapis.com/books/v1/volumes?'+p);return (r.items||[]).map(x=>({id:x.id,title:x.volumeInfo?.title,authors:x.volumeInfo?.authors,year:x.volumeInfo?.publishedDate,isbn:x.volumeInfo?.industryIdentifiers?.find(y=>y.type==='ISBN_13')?.identifier,info:x.volumeInfo?.infoLink})).filter(x=>x.title&&x.authors?.length&&x.isbn)}
export function validArticle(a){return a&&((a.war==='ww1'&&a.year>=1914&&a.year<=1918)||(a.war==='ww2'&&a.year>=1939&&a.year<=1945))&&['pt','en'].every(l=>['title','excerpt','body'].every(k=>typeof a[l]?.[k]==='string'&&a[l][k].trim().length>0))&&a.pt.body.trim().split(/\s+/).length>=1500&&a.en.body.trim().split(/\s+/).length>=1500&&Array.isArray(a.sources)&&a.sources.length>=1}
// Daily preparation is deliberately deterministic and does not call AI. Only one edition is admitted at a time.
export async function run(slot,date=dateLocal(),{queue=true}={}){
 if(slot==='news')return discoverNews();if(slot!=='daily'||!queue)throw Error('Use a fila editorial protegida.');
 const client=db(),cfg=await settings(client),paused=pausedAgents(cfg.editorial),rows=await readEditorialRows(client),plan=nextPreparation(rows,dateLocal(),cfg.editorial.reserve||7);
 if(paused.includes('coordinator')||!plan||plan.date!==date)return {status:'priority_pending',count:0,reason:'Conclua as pautas prioritárias antes de abrir outra edição.'};
 const {data:existing,error:readError}=await client.from('editorial_editions').select('edition_date,slot,status,updated_at,payload').eq('edition_date',date).eq('slot',slot).maybeSingle();if(readError)throw Error('Falha ao consultar edição');
 if(existing?.status==='running'&&Date.parse(existing.updated_at)>Date.now()-600000)return {status:'busy',count:0};
 const articles=[...(existing?.payload?.articles||[])],prior=rows.flatMap(r=>r.payload?.articles||[]).filter(a=>a.pt&&!['trash','deleted'].includes(a.lifecycle));const additions=[],failures=[];
 const evidenceRows=await evidence(slot,date);
 for(const war of plan.wars){if(paused.includes(war))continue;if(articles.some(a=>a.war===war))continue;
   const locals=calendarEvents.filter(e=>e.war===war&&e.month===Number(date.slice(5,7))&&e.day===Number(date.slice(8))&&e.sources?.length);
   const external=evidenceRows.filter(x=>(war==='ww1'?x.year>=1914&&x.year<=1918:x.year>=1939&&x.year<=1945)&&x.extract&&x.url&&!x.localSummary);
   const candidates=[...locals.map(e=>({event:e,local:true})),...external.map(row=>({event:{year:row.year,pt:{title:row.event,summary:'Pauta em inglês; tradução e revisão pendentes.'},en:{title:row.event,summary:row.extract},sources:external.filter(x=>x.year===row.year&&x.event===row.event).map(x=>({title:x.title,url:x.url}))},local:false}))];
   const chosen=candidates.find(({event,local})=>topicScreen(event,war,date,{curated:local}).ok&&!prior.some(a=>sameTopic(a,{war,eventDate:`${event.year}-${date.slice(5)}`,pt:event.pt,en:event.en})));if(!chosen){failures.push(war+': sem pauta inédita documentada; não inventar nem duplicar.');continue;}
   const {event,local}=chosen,sources=[...new Map(event.sources.map(x=>[x.url,x])).values()].slice(0,20),body=l=>event[l].summary+' [1]';
   const item={war,year:event.year,eventDate:`${event.year}-${date.slice(5)}`,kind:'history',origin:'automatic-daily',topicScreen:{...topicScreen(event,war,date,{curated:local}),curated:local},lifecycle:'draft',pt:{title:event.pt.title,excerpt:event.pt.summary,body:body('pt'),category:'História'},en:{title:event.en.title,excerpt:event.en.summary,body:body('en'),category:'History'},sources,researchNotes:(local?'Resumo editorial local (não substitui a leitura das fontes): ':'Resumo de pesquisa (verificar fonte e contexto): ')+event.en.summary+'\n'+evidenceRows.filter(r=>r.year===event.year&&sources.some(s=>s.url===r.url)&&!r.localSummary).map(r=>'['+(sources.findIndex(s=>s.url===r.url)+1)+'] '+r.extract).join('\n'),job:{state:'queued',stage:'research',attempts:0,nextAt:Date.now()},needsMetadata:!local,image:event.image||null,imageMeta:event.imageMeta||null,imageCandidates:[],provider:'Calendário e fontes de pesquisa',review:{approved:false,reason:'Rascunho inicial: ampliar e verificar fontes antes de publicar.'},slug:`${date}-${slot}-${war}`};additions.push(item);prior.push(item);
 }
 if(!additions.length)return {status:'no_new_topics',count:0,failures};
 const row={edition_date:date,slot,status:'review',error:null,payload:{...existing?.payload,articles:[...articles,...additions],failures},updated_at:new Date().toISOString()};
 // Preserve any legacy row-level published articles when adding an explicitly draft sibling.
 if(existing?.status==='published')row.status='published';
 const res=existing?await client.from('editorial_editions').update(row).eq('edition_date',date).eq('slot',slot).eq('updated_at',existing.updated_at).select('slot'):await client.from('editorial_editions').insert(row).select('slot');
 if(res.error||!res.data?.length)return {status:'conflict',count:0};return {status:'review',count:additions.length,failures};
}
function affiliate(isbn,locale){const tag=process.env[locale==='pt'?'AMAZON_TAG_PT':'AMAZON_TAG_EN'];if(!tag)return null;const u=new URL(locale==='pt'?'https://www.amazon.com.br/s':'https://www.amazon.com/s');u.searchParams.set('k',isbn);u.searchParams.set('tag',tag);return u.toString()}
