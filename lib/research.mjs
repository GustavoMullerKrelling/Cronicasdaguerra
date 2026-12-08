// Only a fixed public endpoint is contacted; URLs from article data are never fetched directly.
export async function researchArticle(article,{fetcher=fetch}={}){
 const sources=[...(article.sources||[])],notes=[];const seen=new Set(sources.map(s=>s.url));
 const search=String(article.en?.title||article.pt?.title||'').slice(0,150);
 const query=new URLSearchParams({action:'query',generator:'search',gsrsearch:search,gsrnamespace:'0',gsrlimit:'4',prop:'extracts|info',exintro:'1',explaintext:'1',exchars:'2400',inprop:'url',format:'json'});
 const r=await fetcher('https://en.wikipedia.org/w/api.php?'+query,{signal:AbortSignal.timeout(12000),headers:{'User-Agent':'CronicasDaGuerra/1.8 editorial research'},cache:'no-store'});if(!r.ok)throw Error('Pesquisa de fontes HTTP '+r.status);const j=await r.json();
 for(const p of Object.values(j.query?.pages||{})){if(!p.extract||!p.fullurl?.startsWith('https://en.wikipedia.org/wiki/'))continue;let i=sources.findIndex(s=>s.url===p.fullurl);if(i<0){if(seen.has(p.fullurl)||sources.length>=20)continue;sources.push({url:p.fullurl,title:p.title});seen.add(p.fullurl);i=sources.length-1;}notes.push(`[${i+1}] Pista de pesquisa (Wikipédia, conferir fontes primárias): ${p.extract.slice(0,2400)}`);}
 return {sources,researchNotes:[article.researchNotes||'',...notes].filter(Boolean).join('\n\n').slice(0,30000),count:notes.length};
}
