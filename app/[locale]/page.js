import Link from 'next/link';
import Header from '../../components/Header';
import YearSelector from '../../components/YearSelector';
import { content } from '../../lib/content';
import { dateLocal } from '../../lib/editorial.mjs';
export const dynamic='force-dynamic';
import { isLocale, ui } from '../../lib/i18n';
import { notFound } from 'next/navigation';

export async function generateMetadata({params}){
 const {locale}=await params; if(!isLocale(locale)) return {};
 return {title: locale==='pt'?'História da Primeira e Segunda Guerra Mundial':'First and Second World War History', alternates:{languages:{'pt-BR':'/pt',en:'/en'}}};
}

export default async function Home({params}){
 const {locale}=await params; if(!isLocale(locale)) notFound(); const t=ui[locale];
 const {articles,events,books,demo}=await content(); const today=dateLocal(); const month=Number(today.slice(5,7)),day=Number(today.slice(8));
 const todayEvents=events.filter(e=>e.month===month&&e.day===day);
 const fallback=todayEvents;
 const relatedSlugs=[...new Set(fallback.flatMap(e=>e.related))];
 const related=articles.filter(a=>relatedSlugs.includes(a.slug));
 const featuredEvent=[...todayEvents].sort((a,b)=>Number(articles.some(x=>b.related.includes(x.slug)&&x.image))-Number(articles.some(x=>a.related.includes(x.slug)&&x.image))).find(e=>articles.some(x=>e.related.includes(x.slug)));
 const featured=featuredEvent?articles.find(a=>featuredEvent.related.includes(a.slug)&&a.image)||articles.find(a=>featuredEvent.related.includes(a.slug)):articles.find(a=>a.image)||articles[0];
 const book=books[0];
 const tag=process.env[locale==='pt'?'AMAZON_TAG_PT':'AMAZON_TAG_EN'];
 const store=locale==='pt'?'https://www.amazon.com.br':'https://www.amazon.com';
 const bookUrl=book?new URL('/s',store):null;
 if(bookUrl)bookUrl.searchParams.set('k',book[locale].title+' '+book.author);
 if(bookUrl&&tag)bookUrl.searchParams.set('tag',tag);
 return <>
 <Header locale={locale}/>
 <main className="wrap">{demo&&<p className="notice">{locale==='pt'?'Modo demonstração — banco não configurado.':'Demo mode — database not configured.'}</p>}
  <section className="daily-lead" id="hoje"><div className="section-head"><h3>{locale==='pt'?'Neste dia na história':'On this day in history'}</h3><span>{new Intl.DateTimeFormat(locale==='pt'?'pt-BR':'en-US',{dateStyle:'long',timeZone:'America/Sao_Paulo'}).format(new Date())}</span></div>{featured&&<div className="hero"><div className="hero-copy"><div className="eyebrow">{featuredEvent?`${featuredEvent.day}/${featuredEvent.month}/${featuredEvent.year}`:locale==='pt'?'Destaque do acervo — sem evento verificado hoje':'Archive feature — no verified event today'} • {featured[locale].category}</div><h2><Link href={`/${locale}/artigos/${featured.slug}`}>{featured[locale].title}</Link></h2><p>{featured[locale].excerpt}</p><Link className="lead-button" href={`/${locale}/artigos/${featured.slug}`}>{locale==='pt'?'Leia a história completa →':'Read the full story →'}</Link></div>{featured.image&&<figure className="lead-photo"><img src={featured.image} alt={featured[locale].title}/>{featured.imageMeta&&<figcaption><a href={featured.imageMeta.page} target="_blank" rel="noopener noreferrer">{featured.imageMeta.credit} · {featured.imageMeta.license}</a></figcaption>}</figure>}</div>}</section>

  <section id="artigos"><div className="section-head"><h3>{t.latest}</h3><span>Pesquisa • História • Descobertas</span></div><div className="grid">{articles.map(a=><article className="story" key={a.slug}><div className="story-img" style={{backgroundImage:a.image?`linear-gradient(0deg,#302c2566,#302c2511),url(${a.image})`:undefined}}><span>{a.year} • {a.war.toUpperCase()}</span></div><div className="story-body"><div className="eyebrow">{a[locale].category}</div><h4><Link href={`/${locale}/artigos/${a.slug}`}>{a[locale].title}</Link></h4><p>{a[locale].excerpt}</p><Link className="read" href={`/${locale}/artigos/${a.slug}`}>{t.read}</Link></div></article>)}</div></section>

  <section className="split" id="calendario"><div className="panel"><div className="eyebrow">Calendário histórico</div><h3>{t.onThisDay}</h3>{!fallback.length&&<p>{locale==='pt'?'Nenhum evento verificado para hoje.':'No verified event today.'}</p>}{fallback.map(e=><div className="event" key={`${e.year}-${e.month}-${e.day}`}><small>{e.day}/{e.month}/{e.year} • {e.war==='ww1'?t.ww1:t.ww2}</small><strong>{e[locale].title}</strong><p>{e[locale].summary}</p></div>)}{related.length>0&&<><h4 className="subhead">{t.related}</h4>{related.map(a=><Link className="related" key={a.slug} href={`/${locale}/artigos/${a.slug}`}>{a[locale].title} →</Link>)}</>}</div>
  <div className="panel" id="biblioteca"><div className="eyebrow">Leitura recomendada</div><h3>{t.book}</h3>{book?<div className="book"><div className="book-cover"><small>CRÔNICAS DA GUERRA</small><b>{book[locale].title}</b><small>{book.author}</small></div><div><div className="meta">{book.author} • {book.year}</div><h4>{book[locale].title}</h4><p>{book[locale].note}</p><a className="read" target="_blank" rel="noopener noreferrer sponsored nofollow" href={bookUrl.toString()}>{locale==='pt'?'Buscar livro na Amazon ↗':'Find book on Amazon ↗'}</a>{tag&&<p className="meta">{locale==='pt'?'Link patrocinado. Como associado da Amazon, eu recebo por compras qualificadas.':'Affiliate link. As an Amazon Associate I earn from qualifying purchases.'}</p>}</div></div>:<p>{locale==='pt'?'Nenhum livro disponível.':'No book available.'}</p>}<p><Link className="read" href={`/${locale}/biblioteca`}>{locale==='pt'?'Ver biblioteca completa →':'Browse the library →'}</Link></p></div></section>

  <section id="guerras"><div className="section-head"><h3>{t.chooseWar}</h3><span>1914–1918 • 1939–1945</span></div><div className="home-atlas-grid"><div className="panel"><YearSelector locale={locale}/></div><div className="panel atlas-promo"><div className="eyebrow">{locale==='pt'?'Novo recurso':'New feature'}</div><h3>{t.atlas}</h3><p>{locale==='pt'?'Explore um mapa interativo com batalhas, frentes, mudanças territoriais e destaques do Pacífico, da Europa e do Norte da África.':'Explore an interactive map with battles, fronts, territorial change and highlights from the Pacific, Europe and North Africa.'}</p><Link className="lead-button" href={`/${locale}/atlas`}>{locale==='pt'?'Abrir atlas →':'Open atlas →'}</Link></div></div></section>
 </main>
 <footer><div className="footer-inner"><div><strong>CRÔNICAS DA GUERRA</strong><p>{t.heroText}</p></div><div><div className="meta">HISTÓRIA • MEMÓRIA • DOCUMENTAÇÃO</div><p>© 2026 Crônicas da Guerra</p></div></div></footer>
 </>;
}
