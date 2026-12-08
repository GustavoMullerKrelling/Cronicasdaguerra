import DailyPhoto from '../../../components/DailyPhoto';
import Header from '../../../components/Header';
import Link from 'next/link';
import {content} from '../../../lib/content';
import {localDate} from '../../../data/calendar';
import {enrichedEvent} from '../../../lib/visuals';
import {isLocale} from '../../../lib/i18n';
import {notFound} from 'next/navigation';
export const dynamic='force-dynamic';

export default async function Page({params,searchParams}){
  const {locale}=await params;
  if(!isLocale(locale))notFound();
  const pt=locale==='pt';
  const q=await searchParams;
  const raw=typeof q.date==='string'?q.date.slice(-5):'';
  const date=/^\d{2}-\d{2}$/.test(raw)&&!isNaN(Date.parse('2024-'+raw))&&new Date('2024-'+raw+'T00:00:00Z').toISOString().slice(5,10)===raw?raw:localDate().slice(5);
  const {events,articles}=await content();
  const selected=events.filter(e=>`${String(e.month).padStart(2,'0')}-${String(e.day).padStart(2,'0')}`===date).map(e=>enrichedEvent(e,articles));
  return <>
    <Header locale={locale} path="/calendario"/>
    <main className="wrap">
      <h1>{pt?'Calendário histórico':'Historical calendar'}</h1>
      <p>{pt?'Consulte qualquer dia do ano. Sempre que possível, cada entrada recebe imagem de apoio e link para aprofundamento.' :'Explore any date. Whenever possible, each entry includes a supporting image and links for deeper reading.'}</p>
      <form className="single-calendar"><label>{pt?'Escolha o mês e dia (ano de referência 2024)':'Choose month and day (reference year 2024)'} <input type="date" name="date" defaultValue={'2024-'+date} min="2024-01-01" max="2024-12-31" required/></label> <button className="lead-button">{pt?'Consultar as duas guerras':'Search both wars'}</button></form>
      {!selected.length&&<p>{pt?'Nenhum registro revisado para esta data.':'No reviewed entry for this date.'}</p>}
      <div className="calendar-results">{selected.map(e=><article className="panel spaced calendar-entry" key={e.year+e.pt.title}><div className="eyebrow">{e.war==='ww1'?(pt?'Primeira Guerra Mundial':'First World War'):(pt?'Segunda Guerra Mundial':'Second World War')}</div><small>{e.day}/{e.month}/{e.year}</small><h2>{e[locale].title}</h2>{e.image&&<DailyPhoto image={e.image} meta={e.imageMeta} alt={e.imageAlt?.[locale]||e[locale].title} locale={locale}/>}<p>{e[locale].summary}</p>{e.sources?.map(s=><p key={s.url}><a className="citation" href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></p>)}{(e.related||[]).filter(slug=>articles.some(a=>a.slug===slug)).map(slug=><p key={slug}><Link className="read" href={`/${locale}/artigos/${slug}`}>{pt?'Leia o artigo':'Read the article'} →</Link></p>)}</article>)}</div>
    </main>
  </>;
}
