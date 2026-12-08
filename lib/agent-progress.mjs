import {words} from './quality.mjs';
export const complete=p=>words(p?.pt)>=250&&words(p?.en)>=250;
export function agentState(a){const old=a.expansion||{};const parts=(old.parts||[]).map(p=>({...p}));const work=old.work?{...old.work}:null;return {...old,parts,work};}
export function agentProgress(a){const j=agentState(a);return {sections:j.parts.filter(complete).length,pt:j.parts.reduce((n,p)=>n+words(p.pt),0)+words(j.work?.pt)+words(j.work?.pending)+words(j.partial?.pt),en:j.parts.reduce((n,p)=>n+words(p.en),0)+words(j.work?.en),done:j.parts.length===6&&j.parts.every(complete)&&!j.work&&!j.partial};}
