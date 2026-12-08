import {publicCatalog} from '../../../lib/public-catalog';
import Header from '../../../components/Header';
import Link from 'next/link';
import {content} from '../../../lib/content';
import {library} from '../../../data/library';
import {atlasEvents} from '../../../data/atlas-events';
import {articleVisual} from '../../../lib/visuals';
import DailyPhoto from '../../../components/DailyPhoto';
import {isLocale} from '../../../lib/i18n';
import {notFound} from 'next/navigation';
export const dynamic='force-dynamic';
const normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();

export default async function Page({params,searchParams}){
  const {locale}=await params;
  if(!isLocale(locale))notFound();
  const pt=locale==='pt';
  const query=await searchParams;
  const q=typeof query.q==='string'?query.q.slice(0,150):'';
  const n=normalize(q.trim());
  const {articles,events}=await content();const catalog=await publicCatalog();
  const resultPool=[
    ...articles.map(a=>({kind:'article',title:a[locale].title,desc:a[locale].excerpt,body:a[locale].body,url:`/${locale}/artigos/${a.slug}`,image:articleVisual(a)})),
    ...events.map(e=>({kind:'event',title:e[locale].title,desc:e[locale].summary,url:`/${locale}/calendario?date=${String(e.month).padStart(2,'0')}-${String(e.day).padStart(2,'0')}`})),
    ...catalog.atlas.map(e=>({kind:'atlas',title:e[locale],desc:String(e.year),url:`/${locale}/batalhas/${e.id}`})),
    ...catalog.books.map(b=>({kind:'book',title:b[locale].title,desc:b.author+' — '+b[locale].note,url:`/${locale}/biblioteca`})),
  ];
  const matches=n?resultPool.filter(x=>normalize(x.title+' '+x.desc+' '+(x.body||'')).includes(n)):[];
  const featuredArticles=articles.filter(a=>a.kind!=='news').slice(0,3);
  const popularLinks=[
    {href:`/${locale}/artigos/normandia-nova-frente-europa`,label:pt?'Normandia':'Normandy'},
    {href:`/${locale}/artigos/pearl-harbor-entrada-eua`,label:'Pearl Harbor'},
    {href:`/${locale}/atlas?war=ww2&year=1944`,label:pt?'Atlas de 1944':'1944 atlas'},
    {href:`/${locale}/biblioteca?war=ww2`,label:pt?'Biblioteca da Segunda Guerra':'Second World War library'},
  ];
  return <>
    <Header locale={locale} path="/busca"/>
    <main className="wrap">
      <div className="search-hero">
        <div>
          <div className="eyebrow">{pt?'Pesquisa no acervo':'Archive search'}</div>
          <h1>{pt?'Pesquisar no acervo':'Search the archive'}</h1>
          <p className="deck">{pt?'Busque artigos, batalhas, eventos do calendário e livros recomendados.' :'Search articles, battles, calendar events and recommended books.'}</p>
        </div>
        <form className="search-form"><input name="q" defaultValue={q} placeholder={pt?'Acontecimentos, artigos, batalhas e livros':'Events, articles, battles and books'} maxLength={150}/><button className="lead-button">{pt?'Pesquisar':'Search'}</button></form>
      </div>

      {!n && <>
        <div className="section-head"><h3>{pt?'Sugestões para começar':'Suggestions to start'}</h3></div>
        <div className="quick-links">{popularLinks.filter(item=>!item.href.includes("/artigos/")||articles.some(a=>item.href.endsWith("/"+a.slug))).map(item=><Link key={item.href} className="quick-link" href={item.href}>{item.label}</Link>)}</div>
        <div className="section-head"><h3>{pt?'Destaques editoriais':'Editorial highlights'}</h3></div>
        <div className="grid">{featuredArticles.map(a=>{const visual=articleVisual(a); return <article className="story" key={a.slug}>{visual?.image&&<DailyPhoto image={visual.image} meta={visual.imageMeta} alt={visual.imageAlt?.[locale]||a[locale].title} locale={locale} compact/>}<div className="story-body"><div className="eyebrow">{a[locale].category}</div><h4><Link href={`/${locale}/artigos/${a.slug}`}>{a[locale].title}</Link></h4><p>{a[locale].excerpt}</p></div></article>})}</div>
      </>}

      {n && <>
        <div className="section-head"><h3>{pt?'Resultados':'Results'}</h3><span>{matches.length} {pt?'encontrados':'found'}</span></div>
        {!matches.length && <p>{pt?'Nenhum resultado encontrado. Tente palavras como “Normandia”, “Pearl Harbor”, “Somme” ou “Stalingrado”.':'No results found. Try terms such as “Normandy”, “Pearl Harbor”, “Somme” or “Stalingrad”.'}</p>}
        <div className="search-results">{matches.map((x,i)=><article className="panel search-result" key={i}><div className="eyebrow">{x.kind==='article'?(pt?'Artigo':'Article'):x.kind==='event'?(pt?'Calendário':'Calendar'):x.kind==='atlas'?'Atlas':(pt?'Livro':'Book')}</div><h2><Link href={x.url}>{x.title}</Link></h2><p>{x.desc}</p><Link className="read" href={x.url}>{pt?'Abrir →':'Open →'}</Link></article>)}</div>
      </>}
    </main>
  </>;
}
