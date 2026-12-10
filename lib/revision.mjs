import {sections} from './structure.mjs';
export function revisionBase(a){return a.pendingRevision?{...a,...a.pendingRevision}:a;}
export function saveRevision(a,patch,visible){const next={...revisionBase(a),...patch};const fields=Object.fromEntries(['pt','en','sources','image','imageMeta','researchNotes','archiveResearch','supplementalImages'].map(k=>[k,next[k]]));if(visible)return {...a,pendingRevision:fields};return {...a,...fields,pendingRevision:undefined};}
export function nextSection(a){const job=a.expansion||{parts:[]};const i=job.parts.length;return i<sections.length?{index:i,heading:sections[i],job}:null;}
export function appendSection(a,part){const step=nextSection(a);if(!step)throw Error('Ampliação concluída');if(!['pt','en'].every(l=>typeof part[l]==='string'&&part[l].trim().length>80))throw Error('Seção incompleta; tente novamente');const parts=[...step.job.parts,part];const next={...a,expansion:{parts}};if(parts.length===sections.length)next.pendingRevision=assembledRevision(a,parts);return next;}

export function assembledRevision(a,parts){const base=revisionBase(a);return {...a.pendingRevision,...Object.fromEntries(['pt','en'].map((l,j)=>[l,{...base[l],body:parts.map((p,i)=>'## '+sections[i][j]+'\n\n'+p[l]).join('\n\n')}]))};}
