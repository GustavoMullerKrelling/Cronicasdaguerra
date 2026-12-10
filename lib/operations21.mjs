import {pausedAgents} from './agents221.mjs';
import {incidentSummary,quotaWarnings} from './mail221.mjs';
import {nextPreparation,reserveStatus,queuePlan} from './queue22.mjs';
import {agentProgress} from './agent-progress.mjs';
import {settings,saveSettings} from './coordinator.mjs';
import {readEditorialRows} from './paging.mjs';
import {revisionBase} from './revision.mjs';
import {issues} from './quality.mjs';
import {visibleArticle} from './lifecycle.mjs';
import {sendMail} from './security21.mjs';
import {createHash} from 'node:crypto';
export const localClock=(now=new Date())=>{const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now).map(x=>[x.type,x.value]));return {date:`${parts.year}-${parts.month}-${parts.day}`,time:`${parts.hour}:${parts.minute}`};};
export const addDays=(date,n)=>new Date(Date.parse(date+'T12:00:00Z')+n*86400000).toISOString().slice(0,10);
export const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
export function reviewReady(a,row){return !['trash','deleted','scheduled'].includes(a.lifecycle)&&(!visibleArticle(a,row.status)||!!a.pendingRevision)&&(!a.job||a.job.state==='done')&&issues(revisionBase(a)).length===0;}
const site=()=>process.env.NEXT_PUBLIC_SITE_URL||'https://cronicasdaguerra.vercel.app';
const hm=at=>at?new Date(at).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'}):'sem registro';
export async function maintain(c,{run,discover,deadline=Date.now()+40000,mail=sendMail}={}){
 const cfg=await settings(c),paused=pausedAgents(cfg.editorial),clock=localClock(),day=clock.date;let rows=await readEditorialRows(c);const sent={...(cfg.editorial.sent||{})};const report={date:day,at:new Date().toISOString(),prepared:0,ready:0,publishable:0,late:[],errors:[]};
 const reserve=Math.min(7,Math.max(1,cfg.editorial.reserve||7)),plan=nextPreparation(rows,day,reserve),missing=plan?.date;
 // If the daily report is due and has not been sent yet, reserve time for it ahead of external research.
 const dailyDue=clock.time>=(cfg.editorial.deadline||'06:00')&&!sent['daily:'+day];
 if(run&&!paused.includes('coordinator')&&missing&&!dailyDue&&!(sent['prepare:'+missing]>Date.now()-3600000)&&Date.now()<deadline-30000){sent['prepare:'+missing]=Date.now();try{const x=await run('daily',missing,{queue:true});report.prepared=x.count||0;if(x.failures?.length)report.errors.push(...x.failures);if(report.prepared)rows=await readEditorialRows(c);}catch{report.errors.push('Falha ao preparar '+missing);}}
 const items=rows.flatMap(row=>(row.payload?.articles||[]).filter(a=>!['trash','deleted'].includes(a.lifecycle)).map(a=>({a,row})));
 report.reserve=reserveStatus(rows,day,reserve);report.priority=queuePlan(rows,day).heads.map(x=>({slug:x.a.slug,war:x.a.war,date:x.row.edition_date,state:x.a.job?.state||'draft'}));
 const notices=[];
 for(const {a,row} of items){const candidate=revisionBase(a),p=agentProgress(a),valid=reviewReady(a,row),done=(a.job?.state==='done'&&a.lifecycle!=='scheduled'&&(!visibleArticle(a,row.status)||a.pendingRevision));if(valid)report.publishable++;
  if(a.publicationNotice?.at&&Date.parse(a.publicationNotice.at)>Date.now()-29*86400000&&visibleArticle(a,row.status))notices.push(['published:'+a.slug+':'+a.publicationNotice.at,'CDG: artigo publicado',`${a.pt.title}\n${site()}/pt/artigos/${a.slug}`]);
  if(a.lifecycle==='scheduled'&&visibleArticle(a,row.status)&&a.scheduledDate>=addDays(day,-1))notices.push(['scheduled-published:'+a.slug+':'+a.scheduledDate,'CDG: artigo agendado publicado',`${a.pt.title}\n${site()}/pt/artigos/${a.slug}`]);
  if(valid||done){report.ready++;notices.push(['ready:'+a.slug+':'+digest([candidate.pt,candidate.en,candidate.image,candidate.sources,candidate.supplementalImages]),'CDG: artigo aguardando revisão',`${candidate.pt.title}\nPendências: ${issues(candidate).join('; ')||'nenhuma automática; confirme os fatos e licenças'}\nPainel: ${site()}/pt/admin`]);}
  if(row.edition_date<=day&&row.slot==='daily'&&!valid&&!visibleArticle(a,row.status)&&a.lifecycle!=='scheduled')report.late.push(`${row.edition_date} · ${a.war.toUpperCase()} · ${candidate.pt?.title} (${p.pt} PT / ${p.en} EN; ${p.sections}/6 seções): ${a.job?.state||'rascunho'} / ${a.job?.stage||'pendente'}; ${a.job?.lastError||issues(candidate).join('; ')}`);
 }
 for(const w of ['ww1','ww2'])if(!items.some(({a,row})=>row.edition_date===day&&row.slot==='daily'&&a.war===w))report.late.push(w.toUpperCase()+': pauta de hoje ausente');
 let sentCount=Number(cfg.editorial.mailDay===day?cfg.editorial.mailCount:0)||0;
 const notify=async(key,subject,text,essential=false)=>{if(sent[key]||Date.now()>deadline-13500||sentCount>=(essential?20:18))return false;try{await mail(subject,text,'cdg-'+digest(key));sent[key]=Date.now();sentCount++;return true;}catch{report.errors.push('E-mail não enviado: '+subject);return false;}};
 const failures=incidentSummary(cfg.history),quotas=quotaWarnings(cfg.health,cfg.policy);
 const text=`Aguardando revisão: ${report.ready}\nTextos sem pendências automáticas: ${report.publishable}\nReserva validada: ${report.reserve.complete}/${report.reserve.target}; autorizada e agendada: ${report.reserve.approved}/${report.reserve.target}\nÚltimo ciclo encerrado: ${hm(cfg.scheduler.lastCompletedAt)}\nPróxima execução estimada: ${hm(cfg.scheduler.nextExpectedAt)} (sem garantia)\nPendências de hoje e anteriores:\n${report.late.join('\n')||'Nenhuma registrada'}\nFalhas persistentes recentes (agrupadas):\n${failures.map(h=>h.slug+' · '+h.stage+' · '+h.error).join('\n')||'Nenhuma'}\nFranquias próximas do limite:\n${quotas.join('\n')||'Nenhuma'}\nPainel: ${site()}/pt/admin`;
 if(dailyDue)await notify('daily:'+day,'CDG: relatório editorial '+day,text,true);
 const minute=s=>Number(s.slice(0,2))*60+Number(s.slice(3,5)),remaining=minute(cfg.editorial.deadline||'06:00')-minute(clock.time);
 if(remaining>0&&remaining<=60&&report.late.length)await notify('risk:'+day,'CDG Tech: risco de atraso editorial',text,true);
 // Send one consolidated persistent-incident message per day, not one per repeated failure.
 const newFailures=failures.filter(h=>!sent['incident:'+h.slug+':'+digest([h.stage,h.error])]);
 if(!paused.includes('tech')&&newFailures.length&&!sent['incidents:'+day]&&await notify('incidents:'+day,'CDG Tech: incidentes persistentes',newFailures.map(h=>`${h.slug} · ${h.stage} · ${h.error} · ${h.attempts||0} tentativas`).join('\n')+'\nProgresso preservado; consulte relatório técnico e hipóteses no painel.\n'+site()+'/pt/admin',true))for(const h of newFailures)sent['incident:'+h.slug+':'+digest([h.stage,h.error])]=Date.now();
 if(!paused.includes('tech')&&quotas.length)await notify('quota:'+day,'CDG Tech: franquias próximas do limite',quotas.join('\n')+'\nA produção respeitará os limites locais.\n'+site()+'/pt/admin');
 if(cfg.batch?.source==='github-backup')await notify('scheduler:'+day,'CDG Tech: agendador principal indisponível','Contingência GitHub em operação. Confira a Cloudflare.\n'+site()+'/pt/admin',true);
 let readySent=0;for(const n of notices){if(readySent>=3||Date.now()>deadline-13500)break;if(await notify(...n))readySent++;}
 // News discovery uses only RSS, no generation; never publish these leads automatically.
 if(discover&&!paused.includes('news')&&!dailyDue&&!(sent['news:'+day])&&!(sent['newsAttempt:'+day]>Date.now()-3600000)&&Date.now()<deadline-20000){sent['newsAttempt:'+day]=Date.now();try{const [ww1,ww2]=await Promise.all(['ww1','ww2'].map(discover));if(ww1.status==='discovery_complete'&&ww2.status==='discovery_complete')sent['news:'+day]=Date.now();const latest=await settings(c);await saveSettings(c,{news:{ww1,ww2}},latest);if([ww1,ww2].some(n=>n.status==='sources_unavailable'))report.errors.push('Uma ou mais buscas de notícias indisponíveis');}catch{report.errors.push('Pesquisa contemporânea falhou');}}
 const latest=await settings(c);const retained=Object.fromEntries(Object.entries(sent).filter(([,t])=>t>Date.now()-30*86400000).slice(-1000));await saveSettings(c,{editorial:{...latest.editorial,sent:retained,lastReport:report,mailDay:day,mailCount:sentCount}},latest);return report;
}
