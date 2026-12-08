import {structurePrompt} from './structure.mjs';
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
export async function run(slot,date=dateLocal(),{queue=false}={}){
 if(slot==='news')return discoverNews();const client=db();const {error:claim}=await client.from('editorial_editions').insert({edition_date:date,slot,status:'running'});if(claim){if(claim.code!=='23505')throw claim;await client.from('editorial_editions').update({status:'failed',error:'Previous execution exceeded time limit'}).eq('edition_date',date).eq('slot',slot).eq('status','running').lt('updated_at',new Date(Date.now()-600000).toISOString());const retry=await client.from('editorial_editions').update({status:'running',error:null,updated_at:new Date().toISOString()}).eq('edition_date',date).eq('slot',slot).eq('status','failed').select('slot');if(retry.error)throw retry.error;if(!retry.data?.length)return {status:'already_exists'};}
 try{
 const {data:previous,error:readError}=await client.from('editorial_editions').select('payload').neq('slot','system-coordinator').in('status',['published','review']).order('edition_date',{ascending:false}).limit(30);if(readError)throw readError;
 const previousArticles=(previous||[]).flatMap(x=>x.payload?.articles||[]).filter(a=>a.pt&&a.lifecycle!=='trash'&&a.lifecycle!=='deleted');const old=previousArticles.map(a=>a.pt.title);const usedImages=new Set(previousArticles.map(a=>a.imageMeta?.page||a.image).filter(Boolean));
 const evidenceRows=await evidence(slot,date);
 const articles=[],failures=[];
 const deadline=Date.now()+150000;
 for(const war of (queue?[]:['ww1','ww2'])){
 const rows=evidenceRows.filter(x=>war==='ww1'?x.year>=1914&&x.year<=1918:x.year>=1939&&x.year<=1945).slice(0,8);
 if(!rows.length){failures.push(war+': no source extracts');continue;}
 if(Date.now()>deadline-40000){failures.push(war+': time budget exhausted');break;}
 try{
 const prompt=`Write one original historical draft in Portuguese based strictly on these source extracts. Local summaries are editorial notes, not full source documents. Date ${date}. Return JSON {year,eventDate,title,excerpt,body,category,sources:[{url,title}],imageQuery}. Event date must match this calendar day and historical year. Use only exact supplied URLs; numbered references [1] etc. ${structurePrompt} Aim for 1500–2500 words if evidence supports it; avoid irrelevant general background, use Portuguese throughout; do not pad or invent. If insufficient evidence return {skip:true}. Sources: ${JSON.stringify(rows)}`;
 const result=await ai(prompt,{tokens:3500,deadline});const a=result.data;if(a.skip||!rows.some(r=>r.year===a.year)||a.eventDate!==`${a.year}-${date.slice(5)}`||!a.title||!a.body||!a.excerpt||!Array.isArray(a.sources)||!a.sources.length||!a.sources.every(x=>rows.some(r=>r.url===x.url)))continue;
 const translation=await ai(`Translate this Portuguese draft faithfully to English. Return JSON {title,excerpt,body,category}. Preserve numbered citations, facts and dates. Do not add facts. Draft: ${JSON.stringify({title:a.title,excerpt:a.excerpt,body:a.body,category:a.category})}`,{tokens:3500,deadline});
 const en=translation.data;if(!['title','excerpt','body'].every(k=>typeof en[k]==='string'&&en[k].trim()))continue;
 let images=[];for(const q of [a.imageQuery,translation.data.title,a.title].filter(Boolean)){if(Date.now()>deadline-10000)break;try{images=await imageSearch(q);if(images.length)break}catch{}} const candidates=images.filter(i=>!usedImages.has(i.page||i.url));
 // Photo selection requires human confirmation; never assign by search rank alone.
 articles.push({war,year:a.year,eventDate:a.eventDate,kind:'history',pt:{title:a.title,excerpt:a.excerpt,body:a.body,category:a.category||'História'},en:{...en,category:en.category||'History'},sources:a.sources,researchNotes:a.sources.map((s,i)=>`[${i+1}] ${rows.find(r=>r.url===s.url)?.extract||''}`).join('\n\n'),image:null,imageMeta:null,imageCandidates:candidates,provider:result.provider,review:{approved:false,reason:'Human review required: source support, translation, length and image rights.'},slug:`${date}-${slot}-${war}`});
 }catch(e){failures.push(war+': '+String(e.message).slice(0,350));}
 }
 // A calendar record is a draft starter, not a generated historical dossier. Never auto-publish it.
 for(const war of ['ww1','ww2'])if(!articles.some(a=>a.war===war)){
 const local=calendarEvents.find(e=>e.war===war&&e.month===Number(date.slice(5,7))&&e.day===Number(date.slice(8))&&e.sources?.length);const row=evidenceRows.find(x=>(war==='ww1'?x.year>=1914&&x.year<=1918:x.year>=1939&&x.year<=1945)&&x.extract&&x.url);const event=local||(row?{year:row.year,pt:{title:row.event,summary:'Pauta em inglês; tradução e revisão pendentes.'},en:{title:row.event,summary:row.extract},sources:[{title:row.title,url:row.url}]}:null);
 if(!event)continue;const sources=event.sources;const body=l=>event[l].summary+' [1]';articles.push({war,year:event.year,eventDate:`${event.year}-${date.slice(5)}`,kind:'history',pt:{title:event.pt.title,excerpt:event.pt.summary,body:body('pt'),category:'História'},en:{title:event.en.title,excerpt:event.en.summary,body:body('en'),category:'History'},sources,researchNotes:'Resumo editorial local (não substitui a leitura das fontes): '+event.en.summary+'\n'+evidenceRows.filter(r=>r.year===event.year&&sources.some(s=>s.url===r.url)).map(r=>'['+(sources.findIndex(s=>s.url===r.url)+1)+'] '+r.extract).join('\n'),...(queue?{job:{state:'queued',stage:'research',attempts:0,nextAt:Date.now()},needsMetadata:!local}:{}),image:event.image||null,imageMeta:event.imageMeta||null,imageCandidates:[],provider:'Calendário local',review:{approved:false,reason:'Rascunho inicial: ampliar e verificar fontes antes de publicar.'},slug:`${date}-${slot}-${war}`});failures.push(war+': rascunho local criado para evitar perda da pauta');}
 if(!articles.length)throw Error('Nenhuma pauta documentada disponível: '+(failures.join(' | ')||'validação das fontes'));
 const status='review';
 const {error}=await client.from('editorial_editions').update({status,payload:{articles,failures},updated_at:new Date().toISOString()}).eq('edition_date',date).eq('slot',slot);if(error)throw error;return {status,count:articles.length,failures};
 }catch(e){await client.from('editorial_editions').update({status:'failed',error:String(e.message||e).slice(0,2500),updated_at:new Date().toISOString()}).eq('edition_date',date).eq('slot',slot);throw e}
}
function affiliate(isbn,locale){const tag=process.env[locale==='pt'?'AMAZON_TAG_PT':'AMAZON_TAG_EN'];if(!tag)return null;const u=new URL(locale==='pt'?'https://www.amazon.com.br/s':'https://www.amazon.com/s');u.searchParams.set('k',isbn);u.searchParams.set('tag',tag);return u.toString()}
