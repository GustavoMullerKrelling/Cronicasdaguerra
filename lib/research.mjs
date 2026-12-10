import {archiveLeads} from './archive-research.mjs';
// Query only a fixed public endpoint. Never follow arbitrary URLs from model outputs.
const endpoint='https://en.wikipedia.org/w/api.php';
async function query(params,fetcher){const r=await fetcher(endpoint+'?'+new URLSearchParams({...params,format:'json'}),{signal:AbortSignal.timeout(10000),headers:{'User-Agent':'CronicasDaGuerra/2.2 editorial research'},cache:'no-store'});if(!r.ok)throw Error('Pesquisa de fontes HTTP '+r.status);const j=await r.json();if(j.error)throw Error('Pesquisa de fontes: resposta inválida');return Object.values(j.query?.pages||{});}
export async function researchArticle(article,{fetcher=fetch,env=process.env,deadline=Date.now()+35000,archives=true}={}){
 const sources=[...(article.sources||[])],notes=[];const oldNotes=article.researchNotes||'';
 const search=String(article.en?.title||article.pt?.title||'').replace(/^World War I{1,2}:\s*/i,'').slice(0,150);
 // TextExtracts returns multiple extracts only for exintro; fetch longer body individually for best result.
 const pages=await query({action:'query',generator:'search',gsrsearch:search,gsrnamespace:'0',gsrlimit:'4',prop:'extracts|info',exintro:'1',exlimit:'4',explaintext:'1',exchars:'1200',inprop:'url'},fetcher).catch(()=>[]);
 const ranked=pages.filter(p=>p.extract&&p.fullurl?.startsWith('https://en.wikipedia.org/wiki/')).sort((a,b)=>(a.index||99)-(b.index||99));
 const details=await Promise.all(ranked.slice(0,2).map(async p=>{try{const [full]=await query({action:'query',pageids:String(p.pageid),prop:'extracts',explaintext:'1'},fetcher);return {...p,extract:full?.extract?.slice(0,6500)||p.extract};}catch{return p;}}));
 for(const p of [...details,...ranked.slice(2)]){let i=sources.findIndex(s=>s.url===p.fullurl);if(i<0){if(sources.length>=20)continue;sources.push({url:p.fullurl,title:p.title});i=sources.length-1;}
   const text=p.extract.slice(0,6500).trim();if(!text||oldNotes.includes(text))continue;notes.push(`[${i+1}] Pista de pesquisa (Wikipédia; conferir fatos, fontes citadas e relevância): ${text}`);
 }
 // Reuse stored leads and avoid another archive search during the next six hours.
 const previous=article.archiveResearch||{};let archiveResearch=previous;
 if(archives&&search&&(!previous.at||Date.now()-Date.parse(previous.at)>6*3600000)){
   const results=await archiveLeads(search,{env,fetcher,deadline});
   archiveResearch={at:new Date().toISOString(),providers:results.map(({name,status})=>({name,status})),leads:results.flatMap(r=>r.leads.map(l=>({...l,provider:r.name}))).slice(0,15)};
 }
 // Only relevant descriptive metadata is supplied as a labeled research clue; title-only records stay separate.
 const terms=new Set(search.toLowerCase().match(/[a-z]{5,}/g)||[]);for(const lead of archiveResearch.leads||[]){
   if(!lead.description||lead.description.length<80||![...terms].some(t=>(lead.title+' '+lead.description).toLowerCase().includes(t)))continue;
   let i=sources.findIndex(s=>s.url===lead.url);if(i<0){if(sources.length>=20)continue;sources.push({url:lead.url,title:lead.title});i=sources.length-1;}
   const note=`[${i+1}] ${lead.provider}: metadados/descrição de catálogo não verificados (não comprovam fatos além do conteúdo explícito; consultar original): ${lead.description}`;
   if(!oldNotes.includes(note))notes.push(note);
 }
 const additions=notes.join('\n\n').slice(0,16000);const researchNotes=additions?[oldNotes.slice(0,Math.max(0,30000-additions.length-2)),additions].filter(Boolean).join('\n\n'):oldNotes;
 return {sources,researchNotes,archiveResearch,count:notes.length};
}
