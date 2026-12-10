import {visibleArticle} from './lifecycle.mjs';
const norm=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const tokens=s=>new Set(norm(s).split(' ').filter(t=>t.length>3&&!['world','war','guerra','mundial','primeira','segunda','first','second','with','from','para','sobre','this','that'].includes(t)));
export function similarity(a,b){const x=tokens(a),y=tokens(b);if(!x.size||!y.size)return 0;const overlap=[...x].filter(t=>y.has(t)).length;return overlap/new Set([...x,...y]).size;}
export function sameTopic(a,b){if(a.war!==b.war||a.kind==='news'||b.kind==='news'||!a.eventDate||!b.eventDate)return false;for(const l of ['pt','en']){const x=norm(a[l]?.title),y=norm(b[l]?.title);if(a.eventDate.slice(0,4)===b.eventDate.slice(0,4)&&x&&y&&x===y&&!/translation pending|pauta em ingles/.test(x))return true;if(a.eventDate===b.eventDate&&similarity(x,y)>=.72)return true;}return false;}
export function relatedTopics(items){const out=[];for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const a=items[i].a,b=items[j].a;if(a.war!==b.war||a.slug===b.slug||!a.eventDate||!b.eventDate)continue;const distance=Math.abs(Date.parse(a.eventDate)-Date.parse(b.eventDate))/86400000;if(distance<=3&&(sameTopic(a,b)||Math.max(similarity(a.pt?.title,b.pt?.title),similarity(a.en?.title,b.en?.title))>=.22))out.push({a:a.slug,b:b.slug,titleA:a.pt?.title,titleB:b.pt?.title,reason:'Pautas próximas; verificar distinção histórica, sem exclusão automática.'});if(out.length>=30)return out;}return out;}
// Conservative screening for uncurated calendar candidates. A calendar year alone is not a relationship.
const link={ww1:/\b(?:first world war|world war (?:i|1|one)|great war|western front|eastern front|central powers|primeira guerra mundial|triple entente|gallipoli)\b/i,ww2:/\b(?:second world war|world war (?:ii|2|two)|wwii|wehrmacht|luftwaffe|nazi germany|axis powers|holocaust|pacific war|segunda guerra mundial|d day|battle of britain)\b/i};
export function topicScreen(event,war,date,{curated=false}={}){
 const year=Number(event.year),title=event.en?.title||event.pt?.title||'',summary=event.en?.summary||event.en?.excerpt||'',historical=`${year}-${String(date).slice(5)}`;
 if(!/^\d{4}-\d{2}-\d{2}$/.test(historical)||!Number.isFinite(Date.parse(historical))||new Date(historical).toISOString().slice(0,10)!==historical)return {ok:false,reason:'Data histórica inválida'};
 if(!link[war]||!title.trim()||summary.trim().length<25)return {ok:false,reason:'Descrição histórica insuficiente'};
 const inWar=war==='ww1'?year>=1914&&year<=1918:year>=1939&&year<=1945;
 const linked=link[war].test(norm(title+' '+summary));
 if(!(curated&&inWar)&&!linked)return {ok:false,reason:'Relação com a guerra não demonstrada'};
 const sources=(event.sources||[]).filter(s=>{try{return new URL(s.url).protocol==='https:'&&s.title}catch{return false}});
 if(!sources.length)return {ok:false,reason:'Sem fonte de pesquisa'};
 // External dates beyond the war require editorial confirmation; do not admit automatically.
 if(!inWar&&!curated)return {ok:false,reason:'Causas e consequências fora do período exigem curadoria'};
 return {ok:true,reason:curated?'Calendário curado; confirmar fatos e fontes':'Relação textual identificada; confirmar fatos e relevância na revisão'};
}
export function auditTopics(items){return items.filter(({a,row})=>row.slot==='daily'&&!visibleArticle(a,row.status)&&!['published','scheduled','trash','deleted'].includes(a.lifecycle)&&a.review?.approved!==true).map(({a,row})=>({slug:a.slug,title:a.pt?.title,date:row.edition_date,...topicScreen(a,a.war,row.edition_date,{curated:a.topicScreen?.curated===true})})).filter(x=>!x.ok).slice(0,100);}
