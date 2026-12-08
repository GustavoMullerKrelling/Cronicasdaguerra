import {ai} from './providers.mjs';
import {revisionBase,assembledRevision} from './revision.mjs';
import {sections} from './structure.mjs';
import {words} from './quality.mjs';
const refs=s=>[...String(s).matchAll(/\[(\d+)\]/g)].map(x=>Number(x[1]));
const refset=s=>[...new Set(refs(s))].sort((a,b)=>a-b).join(',');
export function blockProblem(d,n,translation){if(d?.skip)return 'insufficient evidence';const b=d?.body;if(typeof b!=='string')return 'missing text';if(words(b)<(translation?Math.max(30,Math.floor(words(translation)*.55)):55))return 'text too short';if(words(b)>(translation?Math.max(350,Math.ceil(words(translation)*1.7)):260)||b.length>5000)return 'text too long';if(/^#+ /m.test(b))return 'unexpected heading';const r=refs(b);if(!r.length)return 'missing citations';if(r.some(x=>x<1||x>n))return 'invalid citation index';if(translation&&refset(b)!==refset(translation))return 'translation citation mismatch';return '';}
export function validBlock(d,n,translation){return !blockProblem(d,n,translation);}
import {agentState,agentProgress,complete} from './agent-progress.mjs';
export {agentProgress} from './agent-progress.mjs';
export async function agentStep(a,{generate=ai,...opts}={}){
 const base=revisionBase(a),sources=base.sources||[];if(!sources.length)throw Error('Inclua fontes antes de ampliar.');const job=agentState(a);if(agentProgress(a).done)return a;
 // Legacy completed sections remain untouched until missing sections are written; short sections are complemented afterwards.
 let w=job.work;if(!w){const i=job.parts.length<6?job.parts.length:job.parts.findIndex(p=>!complete(p));if(i<0)return a;const p=job.parts[i]||{};w={index:i,pt:'',en:'',basePt:p.pt||'',baseEn:p.en||'',pending:'',providerPt:p.providerPt,providerEn:p.providerEn,rounds:0};if(job.partial?.pt&&i===job.parts.length){w.pending=job.partial.pt;w.providerPt=job.partial.providerPt;delete job.partial;} }
 const i=w.index;const heading=sections[i];if(!heading)throw Error('Índice de seção inválido.');
 const total=l=>words(w[l])+words(w[l==='pt'?'basePt':'baseEn']);
 if(w.rounds>=12)throw Error('Seção exige complementação manual: limite de blocos atingido.');
 // Legacy pending Portuguese may be long: translate it in bounded paragraphs or word chunks.
 if(w.pending){const tokens=w.pending.trim().split(/\s+/);let chunk=w.pending;if(tokens.length>220){let cut=220;for(let k=219;k>=100;k--)if(/[.!?][”"']?$/.test(tokens[k])){cut=k+1;break;}chunk=tokens.slice(0,cut).join(' ');if(!refs(chunk).length){chunk=w.pending; if(words(chunk)>250)throw Error('Texto antigo sem referências distribuídas; revise manualmente.');}}
 const prompt=`Translate faithfully to English. Do not add facts. Preserve the exact numbered citations. Return plain English prose only. Text: ${JSON.stringify(chunk)}`;
 const result=await generate(prompt,{...opts,tokens:1200,timeout:22000,deadline:opts.deadline||Date.now()+75000,mode:'text',explain:d=>blockProblem(d,sources.length,chunk),validate:d=>validBlock(d,sources.length,chunk)});if(!validBlock(result.data,sources.length,chunk))throw Error('Tradução não validada');w.pt=[w.pt,chunk].filter(Boolean).join('\n\n');w.en=[w.en,result.data.body].filter(Boolean).join('\n\n');w.providerEn=result.provider;w.pending=chunk===w.pending?'':w.pending.trim().split(/\s+/).slice(chunk.trim().split(/\s+/).length).join(' ');w.rounds++;
 }else if(total('pt')<250||total('en')<250){const prompt=`Redija UM bloco de 120 a 180 palavras em português brasileiro para a seção ${heading[0]}. Use somente fatos sustentados pelas notas e pelo texto fornecido. URLs sozinhas não comprovam fatos. Não repita material anterior. Cite [n] conforme a lista numerada. Sem subtítulo. Se faltar evidência, devolva SKIP. Caso contrário devolva somente o texto em português, sem JSON. Dados: ${JSON.stringify({title:base.pt.title,existing:base.pt.body.slice(0,7000),sources:sources.map((s,k)=>({n:k+1,...s})),notes:(base.researchNotes||'').slice(0,20000),previous:job.parts.map(p=>p.pt.slice(0,450)),current:[w.basePt,w.pt].join('\n').slice(-5000)})}`;
 const result=await generate(prompt,{...opts,tokens:1000,timeout:22000,deadline:opts.deadline||Date.now()+75000,mode:'text',explain:d=>blockProblem(d,sources.length),validate:d=>validBlock(d,sources.length)&&![w.basePt,w.pt,...job.parts.map(p=>p.pt)].some(t=>String(t||'').includes(d.body.trim()))});if(!validBlock(result.data,sources.length)||[w.basePt,w.pt,...job.parts.map(p=>p.pt)].some(t=>String(t||'').includes(result.data.body.trim())))throw Error('Bloco não validado');w.pending=result.data.body;w.providerPt=result.provider;
 }
 if(!w.pending&&total('pt')>=250&&total('en')>=250){job.parts[i]={pt:[w.basePt,w.pt].filter(Boolean).join('\n\n'),en:[w.baseEn,w.en].filter(Boolean).join('\n\n'),providerPt:w.providerPt,providerEn:w.providerEn};job.work=null;}else job.work=w;
 const next={...a,expansion:job};if(agentProgress(next).done)next.pendingRevision=assembledRevision(a,job.parts);return next;
}
