import {publicCatalog} from '../../../../lib/public-catalog';
export const dynamic='force-dynamic';
import Link from 'next/link';
import Header from '../../../../components/Header';
import DailyPhoto from '../../../../components/DailyPhoto';
import {atlasEvents,atlasSources} from '../../../../data/atlas-events';
import {chronology} from '../../../../data/chronology';
import {yearVisual} from '../../../../lib/visuals';
import {notFound} from 'next/navigation';
import {isLocale} from '../../../../lib/i18n';

export function generateStaticParams(){return ['pt','en'].flatMap(locale=>atlasEvents.map(e=>({locale,id:String(e.id)})))}
export async function generateMetadata({params}){const {id,locale}=await params;const {atlas}=await publicCatalog();const e=atlas.find(x=>String(x.id)===id);return e&&isLocale(locale)?{title:e[locale],alternates:{languages:{'pt-BR':`/pt/batalhas/${id}`,en:`/en/batalhas/${id}`}}}:{};}

export default async function Page({params}){
  const {id,locale}=await params;
  const {atlas}=await publicCatalog();const e=atlas.find(x=>String(x.id)===id);
  if(!isLocale(locale)||!e)notFound();
  const pt=locale==='pt';
  const war=e.year<1939?'ww1':'ww2';
  const rows=(chronology[e.year]||[]).slice(0,8);
  const visual=e.image?{image:e.image,imageMeta:e.imageMeta,imageAlt:{pt:e.pt,en:e.en}}:yearVisual(e.year);
  return <>
    <Header locale={locale} path={`/batalhas/${id}`}/>
    <main className="article-wrap">
      <div className="eyebrow">{pt?'Ficha do atlas histórico':'Historical atlas entry'}</div>
      <h1>{e[locale]}</h1>
      <p className="deck">{new Intl.DateTimeFormat(pt?'pt-BR':'en-US',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(e.year,e.month-1,1)))}</p>
      <p className="notice">{pt?'Registro inicial: esta ficha oferece imagem de contexto, posição no atlas e uma cronologia resumida do ano.' :'Initial record: this entry offers a contextual image, atlas position and a concise chronology of the year.'}</p>
      {visual?.image&&<DailyPhoto image={visual.image} meta={visual.imageMeta} alt={visual.imageAlt?.[locale]||e[locale]} locale={locale}/>}      
      <p><Link className="lead-button" href={`/${locale}/atlas?war=${war}&year=${e.year}&event=${e.id}`}>{pt?'Localizar no atlas':'Locate in atlas'} →</Link></p>
      {e.summaryPt&&<><h2>{pt?'Sobre o acontecimento':'About the event'}</h2><p>{pt?e.summaryPt:e.summaryEn}</p>{e.sources?.map(s=><p key={s.url}><a className='citation' href={s.url} target='_blank' rel='noreferrer'>{s.title}</a></p>)}</>}<h2>{pt?'Contexto do ano':'Context of the year'}</h2>
      {rows.map(r=><article className="milestone" key={r[0]+r[1]}><time>{r[0]}</time><h3>{r[pt?1:3]}</h3><p>{r[pt?2:4]}</p></article>)}
      <h2>{pt?'Acervos para pesquisa':'Research archives'}</h2>
      {atlasSources[war].map(([n,u])=><p key={u}><a className="citation" href={u} target="_blank" rel="noopener noreferrer">{n}</a></p>)}
      <p><a className="citation" href={'https://www.loc.gov/photos/?q='+encodeURIComponent(e.en+' '+e.year)} target="_blank" rel="noopener noreferrer">Library of Congress · {pt?'pesquisar fotografias':'search photographs'}</a></p>
    </main>
  </>;
}
