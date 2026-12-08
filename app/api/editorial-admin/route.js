import {diagnose,configured} from '../../../lib/providers.mjs';
import {manualDraft} from '../../../lib/manual.mjs';
import {discoverNews} from '../../../lib/news.mjs';
import {db,run,dateLocal,imageSearch} from '../../../lib/editorial.mjs';
import {issues} from '../../../lib/quality.mjs';
import {timingSafeEqual} from 'node:crypto';
export const dynamic='force-dynamic';export const maxDuration=300;
function authorized(r){const a=Buffer.from(r.headers.get('authorization')||''),b=Buffer.from('Bearer '+(process.env.CRON_SECRET||''));return !!process.env.CRON_SECRET&&a.length===b.length&&timingSafeEqual(a,b)}
const reply=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
export async function GET(r){if(!authorized(r))return reply({error:'unauthorized'},401);const {data,error}=await db().from('editorial_editions').select('edition_date,slot,status,error,updated_at,payload').order('updated_at',{ascending:false}).limit(100);return error?reply({error:'Falha no banco'},500):reply({entries:data});}
export async function POST(r){if(!authorized(r))return reply({error:'unauthorized'},401);try{const {action,slot,date,article,imageIndex,articleIndex,query}=await r.json();if(action==='diagnose')return reply({diagnostics:await diagnose()});if(action==='config')return reply({diagnostics:configured()});if(action==='manual'){const today=dateLocal(),a=manualDraft(article,today);const {error}=await db().from('editorial_editions').insert({edition_date:today,slot:a.slug,status:'review',payload:{articles:[a]}});if(error)throw Error('Falha no banco');return reply({status:'review'});}if(action==='run'&&slot==='news')return reply(await discoverNews());if(action==='run'&&slot==='daily')return reply(await run(slot,dateLocal()));
if(!['photo','images','edit','publish_one'].includes(action)||!/^\d{4}-\d{2}-\d{2}$/.test(date||'')||typeof slot!=='string'||!Number.isInteger(articleIndex))return reply({error:'Solicitação inválida'},400);
const c=db();const {data,error}=await c.from('editorial_editions').select('payload,status,updated_at').eq('edition_date',date).eq('slot',slot).single();if(error||!['review','published'].includes(data?.status))throw Error('Artigo não encontrado');const a=data.payload.articles?.[articleIndex];if(!a)throw Error('Artigo inválido');
if(action==='images'){const q=String(query||a.en.title).trim().slice(0,180);a.imageCandidates=await imageSearch(q);if(!a.imageCandidates.length)return reply({status:'no_images'});}
if(action==='photo'){const i=a.imageCandidates?.[imageIndex];if(!i)throw Error('Imagem inválida');a.image=i.url;a.imageMeta=i;}
if(action==='edit'){const revised=manualDraft({...a,...article},dateLocal());Object.assign(a,{pt:revised.pt,en:revised.en,sources:revised.sources,image:revised.image,imageMeta:revised.imageMeta});if(data.status==='published'||a.review?.approved){const warnings=issues(a);if(warnings.length)return reply({error:warnings.join(' · ')},400);}}
if(action==='publish_one'){const warnings=issues(a);if(warnings.length)return reply({error:warnings.join(' · ')},400);a.review={...a.review,approved:true,approvedAt:new Date().toISOString()};}
// Legacy published rows stay visible. New rows expose only individually approved articles.
const status=data.status==='published'||data.payload.articles.every(x=>x.review?.approved)?'published':'review';const {data:saved,error:save}=await c.from('editorial_editions').update({payload:data.payload,status,updated_at:new Date().toISOString()}).eq('edition_date',date).eq('slot',slot).eq('updated_at',data.updated_at).select('slot');if(save||!saved?.length)throw Error('Alteração concorrente. Recarregue os rascunhos.');return reply({status:action==='publish_one'?'published':action==='photo'?'photo_saved':'saved'});
}catch(e){return reply({error:String(e.message||e).slice(0,600)},500)}}
