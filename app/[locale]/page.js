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
 const book=books[0];
 const tag=process.env[locale==='pt'?'AMAZON_TAG_PT':'AMAZON_TAG_EN'];
 const store=locale==='pt'?'https://www.amazon.com.br':'https://www.amazon.com';
 const bookUrl=book?new URL('/s',store):null;
 if(bookUrl)bookUrl.searchParams.set('k',book[locale].title+' '+book.author);
 if(bookUrl&&tag)bookUrl.searchParams.set('tag',tag);
 return <>
 <Header locale={locale}/>
 <main className="wrap">{demo&&<p className="notice">{locale==='pt'?'Modo demonstração — banco não configurado.':'Demo mode — database not configured.'}</p>}
  <section className="hero"><div className="hero-copy"><div className="eyebrow">{t.heroEyebrow}</div><h2>{t.heroTitle}</h2><p>{t.heroText}</p><div className="meta">{t.sourcesNote}</div></div><div className="hero-image"><span className="hero-label">1944 • NORMANDIA</span><div className="hero-caption"><a href="https://commons.wikimedia.org/wiki/File:Into_the_Jaws_of_Death_23-0455M_edit.jpg" style={{color:"inherit"}}>Robert F. Sargent · U.S. Coast Guard / NARA</a></div></div></section>

  <section id="artigos"><div className="section-head"><h3>{t.latest}</h3><span>Pesquisa • História • Descobertas</span></div><div className="grid">{articles.map(a=><article className="story" key={a.slug}><div className="story-img" style={{backgroundImage:a.image?`linear-gradient(0deg,#302c2566,#302c2511),url(${a.image})`:undefined}}><span>{a.year} • {a.war.toUpperCase()}</span></div><div className="story-body"><div className="eyebrow">{a[locale].category}</div><h4><Link href={`/${locale}/artigos/${a.slug}`}>{a[locale].title}</Link></h4><p>{a[locale].excerpt}</p><Link className="read" href={`/${locale}/artigos/${a.slug}`}>{t.read}</Link></div></article>)}</div></section>

  <section className="split" id="hoje"><div className="panel"><div className="eyebrow">Calendário histórico</div><h3>{t.onThisDay}</h3>{!fallback.length&&<p>{locale==='pt'?'Nenhum evento verificado para hoje.':'No verified event today.'}</p>}{fallback.map(e=><div className="event" key={`${e.year}-${e.month}-${e.day}`}><small>{e.day}/{e.month}/{e.year} • {e.war==='ww1'?t.ww1:t.ww2}</small><strong>{e[locale].title}</strong><p>{e[locale].summary}</p></div>)}{related.length>0&&<><h4 className="subhead">{t.related}</h4>{related.map(a=><Link className="related" key={a.slug} href={`/${locale}/artigos/${a.slug}`}>{a[locale].title} →</Link>)}</>}</div>
  <div className="panel" id="biblioteca"><div className="eyebrow">Leitura recomendada</div><h3>{t.book}</h3>{book?<div className="book"><div className="book-cover"><small>CRÔNICAS DA GUERRA</small><b>{book[locale].title}</b><small>{book.author}</small></div><div><div className="meta">{book.author} • {book.year}</div><h4>{book[locale].title}</h4><p>{book[locale].note}</p><a className="read" target="_blank" rel="noopener noreferrer sponsored nofollow" href={bookUrl.toString()}>{locale==='pt'?'Buscar livro na Amazon ↗':'Find book on Amazon ↗'}</a>{tag&&<p className="meta">{locale==='pt'?'Link patrocinado. Como associado da Amazon, eu recebo por compras qualificadas.':'Affiliate link. As an Amazon Associate I earn from qualifying purchases.'}</p>}</div></div>:<p>{locale==='pt'?'Nenhum livro disponível.':'No book available.'}</p>}</div></section>

  <section id="guerras"><div className="section-head"><h3>{t.chooseWar}</h3><span>1914–1918 • 1939–1945</span></div><div className="panel"><YearSelector locale={locale}/></div></section>
 </main>
 <footer><div className="footer-inner"><div><strong>CRÔNICAS DA GUERRA</strong><p>{t.heroText}</p></div><div><div className="meta">HISTÓRIA • MEMÓRIA • DOCUMENTAÇÃO</div><p>© 2026 Crônicas da Guerra</p></div></div></footer>
 </>;
}
