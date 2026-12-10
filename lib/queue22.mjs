import {agentPermitted,isTranslation} from './agents221.mjs';
import {visibleArticle} from './lifecycle.mjs';
import {issues} from './quality.mjs';
import {revisionBase} from './revision.mjs';
import {agentProgress} from './agent-progress.mjs';
export const wars=['ww1','ww2'];
export const localDay=(now=new Date())=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo'}).format(now);
export const dayPlus=(d,n)=>new Date(Date.parse(d+'T12:00:00Z')+n*86400000).toISOString().slice(0,10);
const removed=a=>['trash','deleted'].includes(a.lifecycle);
export const transient=e=>/Nenhum provedor|HTTP (?:429|50[0234])\b|timeout|time budget|invalid HTTP response|incomplete response|text too short|insufficient evidence|section validation failed|provider error|connection or unexpected|invalid JSON|missing citations|missing text|translation citation mismatch|invalid citation|unexpected heading|text too long|Orçamento não pôde ser persistido/i.test(e||'');
export function recoverable(a){return a.job?.state==='paused'&&!a.job.manualPause&&(a.job.autoPaused===true||(a.job.attempts>=5&&a.job.nextAt>0))&&transient(a.job.lastError);}
export function workEligible(a,now=Date.now()){return !removed(a)&&a.lifecycle!=='scheduled'&&(['queued','retry','running'].includes(a.job?.state)||recoverable(a))&&Number(a.job?.nextAt||0)<=now;}
export function productionFinished(a,row){return removed(a)||visibleArticle(a,row.status)||a.lifecycle==='scheduled'||a.job?.state==='done'||(!a.job&&issues(revisionBase(a)).length===0);}
export const itemsFrom=rows=>rows.flatMap(row=>(row.payload?.articles||[]).map((a,i)=>({a,row,i}))).filter(({a})=>!removed(a));
const byDate=(x,y)=>x.row.edition_date.localeCompare(y.row.edition_date)||Number(x.a.job?.lastAt||0)-Number(y.a.job?.lastAt||0)||x.a.slug.localeCompare(y.a.slug);
export function queuePlan(rows,today=localDay(),now=Date.now(),paused=[]){
 const items=itemsFrom(rows);const unfinished=items.filter(x=>x.row.slot==='daily'&&!productionFinished(x.a,x.row)).sort(byDate);
 // Current and future editions take precedence; expired drafts never block them.
 const active=unfinished.filter(x=>x.row.edition_date>=today);
 const due=active.filter(x=>x.row.edition_date===today);
 const scope=due.length?due:active;
 const heads=wars.map(w=>scope.find(x=>x.a.war===w)).filter(Boolean);
 let candidates=heads.filter(x=>workEligible(x.a,now)&&agentPermitted(x.a,paused));
 candidates.sort((x,y)=>Number(x.a.job?.lastAt||0)-Number(y.a.job?.lastAt||0)||byDate(x,y));
 if(!heads.length)candidates=items.filter(x=>(x.row.slot!=='daily'||x.a.editorTouched||visibleArticle(x.a,x.row.status))&&workEligible(x.a,now)&&agentPermitted(x.a,paused)).sort(byDate);
 return {target:candidates[0]||null,heads,unfinished,due,blocked:heads.length>0&&!candidates.length};
}
export function nextPreparation(rows,today,reserve=7){
 const {unfinished}=queuePlan(rows,today);
 // Prepare missing current editions first; expired drafts do not prevent reserve preparation.
 const present=(d,w)=>rows.some(r=>r.slot==='daily'&&r.edition_date===d&&(r.payload?.articles||[]).some(a=>a.war===w));
 const missingToday=wars.filter(w=>!present(today,w));
 if(missingToday.length)return {date:today,wars:missingToday};
 if(unfinished.some(x=>x.row.edition_date>=today))return null;
 for(let i=1;i<=Math.min(7,Math.max(1,reserve));i++){const date=dayPlus(today,i),missing=wars.filter(w=>!present(date,w));if(missing.length)return {date,wars:missing};}
 return null;
}
export function reserveStatus(rows,today,reserve=7){const items=itemsFrom(rows);let complete=0,approved=0;const days=[];for(let i=1;i<=reserve;i++){const date=dayPlus(today,i);const entries=wars.map(w=>{const x=items.find(x=>x.row.slot==='daily'&&x.row.edition_date===date&&x.a.war===w);const ready=!!x&&(x.a.job?.state==='done'||x.a.lifecycle==='scheduled'||visibleArticle(x.a,x.row.status)||!x.a.job)&&issues(revisionBase(x.a)).length===0;const authorized=ready&&!!x&&x.a.lifecycle==='scheduled'&&x.a.scheduledDate===date&&x.a.review?.approved===true;if(ready)complete++;if(authorized)approved++;return {war:w,ready,approved:authorized};});days.push({date,entries});}return {target:reserve*2,complete,approved,days};}
export function monitorQueue(rows,today=localDay(),now=Date.now(),paused=[]){const p=queuePlan(rows,today,now,paused);const heads=new Set(p.heads.map(x=>x.a.slug));return itemsFrom(rows).filter(x=>x.a.job&&x.a.lifecycle!=='scheduled'&&(!visibleArticle(x.a,x.row.status)||x.a.pendingRevision||x.a.expansion||x.a.job.state!=='done')).map(({a,row})=>({slug:a.slug,war:a.war,title:revisionBase(a).pt?.title||a.slug,date:row.edition_date,slot:row.slot,state:a.job.state,stage:a.job.stage,nextAt:a.job.nextAt||0,error:a.job.lastError||null,manualPause:!!a.job.manualPause,translationPending:isTranslation(a),blockedByAgent:!agentPermitted(a,paused),attempts:a.job.attempts||0,progress:agentProgress(a),priority:heads.has(a.slug),expired:row.slot==='daily'&&row.edition_date<today,recoverable:recoverable(a),modelPt:a.expansion?.work?.providerPt||a.expansion?.parts?.at(-1)?.providerPt||null,modelEn:a.expansion?.work?.providerEn||a.expansion?.parts?.at(-1)?.providerEn||null})).sort((a,b)=>Number(b.priority)-Number(a.priority)||a.date.localeCompare(b.date)||a.war.localeCompare(b.war));}
