import {publicCatalog} from '../../lib/public-catalog';
import world from '../../data/world-map.json';
import {selectArchiveFallback} from '../../lib/contingency22.mjs';
import {selectedFeature} from '../../lib/management.mjs';
import BookCover from '../../components/BookCover';
import DailyPhoto from '../../components/DailyPhoto';
import Link from 'next/link';
import Header from '../../components/Header';
import YearSelector from '../../components/YearSelector';
import { content } from '../../lib/content';
import { localDate } from '../../data/calendar';
import {library} from '../../data/library';
import {articleVisual, enrichedEvent} from '../../lib/visuals';
export const dynamic='force-dynamic';
import { isLocale, ui } from '../../lib/i18n';
import { notFound } from 'next/navigation';

export async function generateMetadata({params}){
 const {locale}=await params; if(!isLocale(locale)) return {};
 return {title: locale==='pt'?'História da Primeira e Segunda Guerra Mundial':'First and Second World War History', alternates:{languages:{'pt-BR':'/pt',en:'/en'}}};
}

const sortByRelevance=(items,today)=>items
  .slice()
  .sort((a,b)=>{
    const da=(a.publishedEdition===today?1:0)+(a.kind==='history'?1:0);
    const db=(b.publishedEdition===today?1:0)+(b.kind==='history'?1:0);
    return db-da || (b.year||0)-(a.year||0);
  });

export default async function Home({params}){
 const {locale}=await params; if(!isLocale(locale)) notFound(); const t=ui[locale];
 const {articles,events,books,demo,unavailable}=await content(); const today=localDate(); const month=Number(today.slice(5,7)),day=Number(today.slice(8));
 const todayEventsRaw=['ww1','ww2'].flatMap(w=>{const pin=selectedFeature(articles,w,today);const candidates=events.filter(e=>e.war===w&&e.month===month&&e.day===day);return pin?candidates.filter(e=>e.related?.includes(pin.slug)):candidates.filter(e=>!e.related?.length||e.related.some(slug=>articles.find(a=>a.slug===slug)?.hideDailyDate!==today));});
 const todayEvents=todayEventsRaw.map(e=>enrichedEvent(e,articles));
 const relatedSlugs=[...new Set(todayEvents.flatMap(e=>e.related||[]))];
 const related=articles.filter(a=>relatedSlugs.includes(a.slug));
 const featuredByDay=sortByRelevance(articles.filter(a=>a.kind!=='news'&&((a.publishedEdition===today&&a.hideDailyDate!==today)||relatedSlugs.includes(a.slug))),today);
 const featuredArticles=featuredByDay.filter(a=>!relatedSlugs.includes(a.slug));
 const covered=new Set([...featuredByDay,...related].filter(a=>a.eventDate?.slice(5)===today.slice(5)).map(a=>a.war));
 const fallback=['ww1','ww2'].filter(w=>!covered.has(w)).map(w=>selectArchiveFallback(articles,w,today,[...relatedSlugs,...featuredArticles.map(a=>a.slug)])).filter(Boolean);
 const archiveArticles=sortByRelevance(articles.filter(a=>a.kind!=='news'),today).filter(a=>!relatedSlugs.includes(a.slug)&&!fallback.some(x=>x.slug===a.slug)&&(a.publishedEdition!==today||a.hideDailyDate===today)).slice(0,6);
 const newsArticles=sortByRelevance(articles.filter(a=>a.kind==='news'),today).slice(0,3);
 const {books:catalogBooks}=await publicCatalog();const bookPool=catalogBooks.filter(b=>!todayEvents[0]||b.war===todayEvents[0].war);const book=bookPool[(month*31+day)%bookPool.length]||catalogBooks[0];
 const tag=process.env[locale==='pt'?'AMAZON_TAG_PT':'AMAZON_TAG_EN'];
 const store=locale==='pt'?'https://www.amazon.com.br':'https://www.amazon.com';
 const bookUrl=book?new URL('/s',store):null;
 if(bookUrl)bookUrl.searchParams.set('k',book[locale].title+' '+book.author);
 if(bookUrl&&tag)bookUrl.searchParams.set('tag',tag);
 return <>
 <Header locale={locale}/>
 <main className="wrap">{unavailable&&<p className="notice">{locale==='pt'?'O acervo de artigos está temporariamente indisponível. O calendário continua acessível.':'The article archive is temporarily unavailable. The calendar remains accessible.'}</p>}{demo&&<p className="notice">{locale==='pt'?'Modo demonstração — banco não configurado.':'Demo mode — database not configured.'}</p>}
  <section className="daily-lead" id="hoje">
    <div className="section-head"><h3>{t.onThisDay}</h3><span>{new Intl.DateTimeFormat(locale==='pt'?'pt-BR':'en-US',{dateStyle:'long',timeZone:'America/Sao_Paulo'}).format(new Date())}</span></div>
    <div className="daily-dual">{['ww1','ww2'].map(w=>{
      const warEvents=todayEvents.filter(e=>e.war===w);
      return <div key={w}><div className="eyebrow">{t[w]}</div>{warEvents.length?warEvents.map(e=><article className="daily-event-card" key={e.year+e.pt.title}>{<DailyPhoto image={e.image} meta={e.imageMeta} alt={e.imageAlt?.[locale]||e[locale].title} locale={locale}/>}<small>{e.day}/{e.month}/{e.year}</small><h2>{e[locale].title}</h2><p>{e[locale].summary}</p><Link className="read" href={e.related?.find(slug=>articles.some(a=>a.slug===slug))?`/${locale}/artigos/${e.related.find(slug=>articles.some(a=>a.slug===slug))}`:`/${locale}/calendario?date=${today.slice(5)}`}>{locale==='pt'?'Explorar acontecimento →':'Explore event →'}</Link></article>):<article className="daily-event-card empty-state"><h2>{locale==='pt'?'Em atualização':'Under review'}</h2><p>{locale==='pt'?'Ainda estamos ampliando o calendário desta data. Enquanto isso, explore o acervo e a cronologia completa.' :'We are still expanding the calendar for this date. In the meantime, explore the archive and full chronology.'}</p><Link className="read" href={`/${locale}/calendario`}>{locale==='pt'?'Ver calendário completo →':'Browse full calendar →'}</Link></article>}</div>;
    })}</div>
    <p><Link className="read" href={`/${locale}/calendario`}>{locale==='pt'?'Consultar outras datas →':'Browse other dates →'}</Link></p>
  </section>

  <section hidden={!featuredArticles.length}>
    <div className="section-head"><h3>{locale==='pt'?'Artigos do dia':'Today’s articles'}</h3><span>{locale==='pt'?'seleção editorial':'editorial selection'}</span></div>
    <div className="grid">{featuredArticles.map(a=>{const visual=articleVisual(a); return <article className="story" key={a.slug}><div className="story-img">{<DailyPhoto image={visual?.image} meta={visual?.imageMeta} alt={visual?.imageAlt?.[locale]||a[locale].title} locale={locale} compact/>}<span>{a.year} • {a.war.toUpperCase()}</span></div><div className="story-body"><div className="eyebrow">{a[locale].category}</div><h4><Link href={`/${locale}/artigos/${a.slug}`}>{a[locale].title}</Link></h4><p>{a[locale].excerpt}</p><Link className="read" href={`/${locale}/artigos/${a.slug}`}>{t.read}</Link></div></article>})}</div>
  </section>

  {fallback.length>0&&<section><div className="section-head"><h3>{locale==='pt'?'Seleção do acervo enquanto a edição é preparada':'From the archive while the edition is prepared'}</h3></div><p>{locale==='pt'?'Artigos anteriormente publicados e aprovados. Não são novas publicações de hoje.':'Previously published and approved articles, not new articles for today.'}</p><div className="grid">{fallback.map(a=>{const visual=articleVisual(a);return <article className="story" key={a.slug}><div className="story-img"><DailyPhoto image={visual?.image} meta={visual?.imageMeta} alt={a[locale].title} locale={locale} compact/><span>{a.year} • {a.war.toUpperCase()}</span></div><div className="story-body"><h4><Link href={`/${locale}/artigos/${a.slug}`}>{a[locale].title}</Link></h4><p>{a[locale].excerpt}</p><Link className="read" href={`/${locale}/artigos/${a.slug}`}>{t.read}</Link></div></article>})}</div></section>}

  <section id="artigos"><div className="section-head"><h3>{locale==='pt'?'Acervo histórico':'Historical archive'}</h3><span>{locale==='pt'?'artigos, dossiês e contexto':'articles, dossiers and context'}</span></div><div className="archive-tabs"><Link href={`/${locale}/acervo?war=ww1`}>{t.ww1} →</Link><Link href={`/${locale}/acervo?war=ww2`}>{t.ww2} →</Link></div><div className="grid">{archiveArticles.map(a=>{const visual=articleVisual(a); return <article className="story" key={a.slug}><div className="story-img">{<DailyPhoto key={a.slug} image={visual?.image} meta={visual?.imageMeta} alt={visual?.imageAlt?.[locale]||a[locale].title} locale={locale} compact/>}<span>{a.year} • {a.war.toUpperCase()}</span></div><div className="story-body"><div className="eyebrow">{a[locale].category}</div><h4><Link href={`/${locale}/artigos/${a.slug}`}>{a[locale].title}</Link></h4><p>{a[locale].excerpt}</p><Link className="read" href={`/${locale}/artigos/${a.slug}`}>{t.read}</Link></div></article>})}</div></section>

  <section id="noticias"><div className="section-head"><h3>{locale==='pt'?'Notícias e descobertas':'News and discoveries'}</h3></div>{newsArticles.length? <div className="grid">{newsArticles.map(a=>{const visual=articleVisual(a);return <article className="story" key={a.slug}>{<DailyPhoto image={visual?.image} meta={visual?.imageMeta} alt={visual?.imageAlt?.[locale]||a[locale].title} locale={locale} compact/>}<div className="story-body"><small>{a.newsDate}</small><h4><Link href={`/${locale}/artigos/${a.slug}`}>{a[locale].title}</Link></h4><p>{a[locale].excerpt}</p></div></article>})}</div>:<p>{locale==='pt'?'Nenhuma notícia nova revisada no momento.':'No newly reviewed news at present.'}</p>}</section>

  <section className="split" id="calendario"><div className="panel"><div className="eyebrow">Calendário histórico</div><h3>{t.onThisDay}</h3>{!todayEvents.length&&<p>{locale==='pt'?'Nenhum evento verificado para hoje.':'No verified event today.'}</p>}{todayEvents.map(e=><div className="event" key={`${e.year}-${e.month}-${e.day}-${e.pt.title}`}><small>{e.day}/{e.month}/{e.year} • {e.war==='ww1'?t.ww1:t.ww2}</small><strong>{e[locale].title}</strong><p>{e[locale].summary}</p></div>)}{related.length>0&&<><h4 className="subhead">{t.related}</h4>{related.map(a=><Link className="related" key={a.slug} href={`/${locale}/artigos/${a.slug}`}>{a[locale].title} →</Link>)}</>}</div>
  <div className="panel" id="biblioteca"><div className="eyebrow">Leitura recomendada</div><h3>{t.book}</h3>{book?<div className="book"><BookCover book={book} locale={locale}/><div><div className="meta">{book.author} • {book.year}</div><h4>{book[locale].title}</h4><p>{book[locale].note}</p><a className="read" target="_blank" rel="noopener noreferrer sponsored nofollow" href={bookUrl.toString()}>{locale==='pt'?'Buscar livro na Amazon ↗':'Find book on Amazon ↗'}</a>{tag&&<p className="meta">{locale==='pt'?'Link patrocinado. Como associado da Amazon, eu recebo por compras qualificadas.':'Affiliate link. As an Amazon Associate I earn from qualifying purchases.'}</p>}</div></div>:<p>{locale==='pt'?'Nenhum livro disponível.':'No book available.'}</p>}<p><Link className="read" href={`/${locale}/biblioteca`}>{locale==='pt'?'Ver biblioteca completa →':'Browse the library →'}</Link></p></div></section>

  <section id="guerras"><div className="section-head"><h3>{t.chooseWar}</h3><span>1914–1918 • 1939–1945</span></div><div className="home-atlas-grid"><YearSelector locale={locale}/><div className="panel atlas-promo"><div className="atlas-banner-map" aria-hidden="true"><svg viewBox="0 0 1440 720"><path d={world.land} fill="#b8ae90"/></svg></div><div className="eyebrow">{locale==='pt'?'Exploração cartográfica':'Cartographic exploration'}</div><h3>{t.atlas}</h3><p>{locale==='pt'?'Explore um mapa interativo com batalhas, frentes, mudanças territoriais e destaques do Pacífico, da Europa e do Norte da África.':'Explore an interactive map with battles, fronts, territorial change and highlights from the Pacific, Europe and North Africa.'}</p><Link className="lead-button" href={`/${locale}/atlas`}>{locale==='pt'?'Abrir atlas →':'Open atlas →'}</Link></div></div></section>
 </main>
 <footer><div className="footer-inner"><div><strong>CRÔNICAS DA GUERRA</strong><p>{t.heroText}</p></div><div><div className="meta">HISTÓRIA • MEMÓRIA • DOCUMENTAÇÃO</div><p>© 2026 Crônicas da Guerra</p></div></div></footer>
 </>;
}
