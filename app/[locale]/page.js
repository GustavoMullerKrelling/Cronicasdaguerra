import BookCover from '../../components/BookCover';
import DailyPhoto from '../../components/DailyPhoto';
import Link from 'next/link';
import Header from '../../components/Header';
import YearSelector from '../../components/YearSelector';
import { content } from '../../lib/content';
import { localDate } from '../../data/calendar';
import {library} from '../../data/library';
export const dynamic='force-dynamic';
import { isLocale, ui } from '../../lib/i18n';
import { notFound } from 'next/navigation';

export async function generateMetadata({params}){
 const {locale}=await params; if(!isLocale(locale)) return {};
 return {title: locale==='pt'?'História da Primeira e Segunda Guerra Mundial':'First and Second World War History', alternates:{languages:{'pt-BR':'/pt',en:'/en'}}};
}

export default async function Home({params}){
 const {locale}=await params; if(!isLocale(locale)) notFound(); const t=ui[locale];
 const {articles,events,books,demo}=await content(); const today=localDate(); const month=Number(today.slice(5,7)),day=Number(today.slice(8));
 const todayEvents=events.filter(e=>e.month===month&&e.day===day);
 const fallback=todayEvents;
 const relatedSlugs=[...new Set(fallback.flatMap(e=>e.related))];
 const related=articles.filter(a=>relatedSlugs.includes(a.slug));
 const featuredEvent=todayEvents.find(e=>e.image)||todayEvents.find(e=>articles.some(a=>e.related.includes(a.slug)&&a.image))||todayEvents[0];
 const featured=featuredEvent?articles.find(a=>featuredEvent.related.includes(a.slug)):null;
 const dailyTitle=featuredEvent?.[locale].title,dailySummary=featuredEvent?.[locale].summary;
 const dailyImage=featuredEvent?.image||featured?.image,dailyMeta=featuredEvent?.imageMeta||featured?.imageMeta;
 const dailyUrl=featured?`/${locale}/artigos/${featured.slug}`:featuredEvent?`/${locale}/calendario?date=${today.slice(5)}`:null;
 const bookPool=library.filter(b=>!featuredEvent||b.war===featuredEvent.war);const book=bookPool[(month*31+day)%bookPool.length]||books[0];
 const tag=process.env[locale==='pt'?'AMAZON_TAG_PT':'AMAZON_TAG_EN'];
 const store=locale==='pt'?'https://www.amazon.com.br':'https://www.amazon.com';
 const bookUrl=book?new URL('/s',store):null;
 if(bookUrl)bookUrl.searchParams.set('k',book[locale].title+' '+book.author);
 if(bookUrl&&tag)bookUrl.searchParams.set('tag',tag);
 return <>
 <Header locale={locale}/>
 <main className="wrap">{demo&&<p className="notice">{locale==='pt'?'Modo demonstração — banco não configurado.':'Demo mode — database not configured.'}</p>}
  <section className="daily-lead" id="hoje"><div className="section-head"><h3>{t.onThisDay}</h3><span>{new Intl.DateTimeFormat(locale==='pt'?'pt-BR':'en-US',{dateStyle:'long',timeZone:'America/Sao_Paulo'}).format(new Date())}</span></div><div className="daily-dual">{['ww1','ww2'].map(w=><div key={w}><div className="eyebrow">{t[w]}</div>{todayEvents.filter(e=>e.war===w).length?todayEvents.filter(e=>e.war===w).map(e=><article className="daily-event-card" key={e.year+e.pt.title}>{e.image&&<DailyPhoto image={e.image} meta={e.imageMeta} alt={e.imageAlt?.[locale]||e[locale].title} locale={locale}/>}<small>{e.day}/{e.month}/{e.year}</small><h2>{e[locale].title}</h2><p>{e[locale].summary}</p><Link className="read" href={e.related[0]?`/${locale}/artigos/${e.related[0]}`:`/${locale}/calendario?date=${today.slice(5)}`}>{locale==='pt'?'Explorar acontecimento →':'Explore event →'}</Link></article>):<p>{locale==='pt'?'Sem registro revisado para esta data.':'No reviewed entry for this date.'}</p>}</div>)}</div><p><Link className="read" href={`/${locale}/calendario`}>{locale==='pt'?'Consultar outras datas →':'Browse other dates →'}</Link></p></section>
  <section><div className="section-head"><h3>{locale==='pt'?'Artigos do dia':'Today’s articles'}</h3></div>{articles.filter(a=>a.kind!=='news'&&(a.publishedEdition===today||relatedSlugs.includes(a.slug))).length?<div className="grid">{articles.filter(a=>a.kind!=='news'&&(a.publishedEdition===today||relatedSlugs.includes(a.slug))).map(a=><article className="story" key={a.slug}><DailyPhoto image={a.image} meta={a.imageMeta} alt={a[locale].title} locale={locale} compact/><div className="story-body"><h4><Link href={`/${locale}/artigos/${a.slug}`}>{a[locale].title}</Link></h4><p>{a[locale].excerpt}</p></div></article>)}</div>:<p>{locale==='pt'?'Os artigos desta edição ainda aguardam produção ou revisão. Explore os acontecimentos acima.':'Articles for this edition await drafting or review. Explore the events above.'}</p>}</section>
  <section id="artigos"><div className="section-head"><h3>{locale==='pt'?'Acervo histórico':'Historical archive'}</h3><span>{locale==='pt'?'Acervo histórico':'Historical archive'}</span></div><div className="grid">{articles.filter(a=>a.kind!=='news').map(a=><article className="story" key={a.slug}><div className="story-img"><DailyPhoto key={a.slug} image={a.image} meta={a.imageMeta} alt={a[locale].title} locale={locale} compact/><span>{a.year} • {a.war.toUpperCase()}</span></div><div className="story-body"><div className="eyebrow">{a[locale].category}</div><h4><Link href={`/${locale}/artigos/${a.slug}`}>{a[locale].title}</Link></h4><p>{a[locale].excerpt}</p><Link className="read" href={`/${locale}/artigos/${a.slug}`}>{t.read}</Link></div></article>)}</div></section>

  <section id="noticias"><div className="section-head"><h3>{locale==='pt'?'Notícias e descobertas':'News and discoveries'}</h3></div>{articles.filter(a=>a.kind==='news').length? <div className="grid">{articles.filter(a=>a.kind==='news').map(a=><article className="story" key={a.slug}><DailyPhoto image={a.image} meta={a.imageMeta} alt={a[locale].title} locale={locale} compact/><div className="story-body"><small>{a.newsDate}</small><h4><Link href={`/${locale}/artigos/${a.slug}`}>{a[locale].title}</Link></h4><p>{a[locale].excerpt}</p></div></article>)}</div>:<p>{locale==='pt'?'Nenhuma notícia nova revisada no momento.':'No newly reviewed news at present.'}</p>}</section><section className="split" id="calendario"><div className="panel"><div className="eyebrow">Calendário histórico</div><h3>{t.onThisDay}</h3>{!fallback.length&&<p>{locale==='pt'?'Nenhum evento verificado para hoje.':'No verified event today.'}</p>}{fallback.map(e=><div className="event" key={`${e.year}-${e.month}-${e.day}-${e.pt.title}`}><small>{e.day}/{e.month}/{e.year} • {e.war==='ww1'?t.ww1:t.ww2}</small><strong>{e[locale].title}</strong><p>{e[locale].summary}</p></div>)}{related.length>0&&<><h4 className="subhead">{t.related}</h4>{related.map(a=><Link className="related" key={a.slug} href={`/${locale}/artigos/${a.slug}`}>{a[locale].title} →</Link>)}</>}</div>
  <div className="panel" id="biblioteca"><div className="eyebrow">Leitura recomendada</div><h3>{t.book}</h3>{book?<div className="book"><BookCover book={book} locale={locale}/><div><div className="meta">{book.author} • {book.year}</div><h4>{book[locale].title}</h4><p>{book[locale].note}</p><a className="read" target="_blank" rel="noopener noreferrer sponsored nofollow" href={bookUrl.toString()}>{locale==='pt'?'Buscar livro na Amazon ↗':'Find book on Amazon ↗'}</a>{tag&&<p className="meta">{locale==='pt'?'Link patrocinado. Como associado da Amazon, eu recebo por compras qualificadas.':'Affiliate link. As an Amazon Associate I earn from qualifying purchases.'}</p>}</div></div>:<p>{locale==='pt'?'Nenhum livro disponível.':'No book available.'}</p>}<p><Link className="read" href={`/${locale}/biblioteca`}>{locale==='pt'?'Ver biblioteca completa →':'Browse the library →'}</Link></p></div></section>

  <section id="guerras"><div className="section-head"><h3>{t.chooseWar}</h3><span>1914–1918 • 1939–1945</span></div><div className="home-atlas-grid"><div className="panel"><YearSelector locale={locale}/></div><div className="panel atlas-promo"><div className="eyebrow">{locale==='pt'?'Novo recurso':'New feature'}</div><h3>{t.atlas}</h3><p>{locale==='pt'?'Explore um mapa interativo com batalhas, frentes, mudanças territoriais e destaques do Pacífico, da Europa e do Norte da África.':'Explore an interactive map with battles, fronts, territorial change and highlights from the Pacific, Europe and North Africa.'}</p><Link className="lead-button" href={`/${locale}/atlas`}>{locale==='pt'?'Abrir atlas →':'Open atlas →'}</Link></div></div></section>
 </main>
 <footer><div className="footer-inner"><div><strong>CRÔNICAS DA GUERRA</strong><p>{t.heroText}</p></div><div><div className="meta">HISTÓRIA • MEMÓRIA • DOCUMENTAÇÃO</div><p>© 2026 Crônicas da Guerra</p></div></div></footer>
 </>;
}
