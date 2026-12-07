import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../../../components/Header';
import { content } from '../../../../lib/content';
export const dynamic='force-dynamic';
import { isLocale, ui } from '../../../../lib/i18n';

export async function generateMetadata({params}){const {locale,slug}=await params; const {articles}=await content();const a=articles.find(x=>x.slug===slug); if(!a||!isLocale(locale))return{}; return {title:a[locale].title,description:a[locale].excerpt,alternates:{languages:{'pt-BR':`/pt/artigos/${slug}`,en:`/en/artigos/${slug}`}}};}
export default async function ArticlePage({params}){const {locale,slug}=await params;if(!isLocale(locale))notFound();const {articles}=await content();const a=articles.find(x=>x.slug===slug);if(!a)notFound();const t=ui[locale];return <><Header locale={locale}/><main className="article-wrap"><div className="eyebrow">{a[locale].category} • {a.year}</div><h1>{a[locale].title}</h1><p className="deck">{a[locale].excerpt}</p>{a.image&&<figure><img className="article-image" src={a.image} alt={a[locale].title}/>{a.imageMeta&&<figcaption><a href={a.imageMeta.page}>{a.imageMeta.credit}</a> · {a.imageMeta.license}</figcaption>}</figure>}<div className="article-body">{a[locale].body.split(/\n\n+/).map((p,i)=>p.startsWith("## ")?<h2 key={i}>{p.slice(3)}</h2>:<p key={i}>{p}</p>)}{a.sources?.length>0&&<section><h2>{locale==='pt'?'Fontes':'Sources'}</h2>{a.sources.map(s=><p key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></p>)}</section>}<div className="notice"><strong>{locale==='pt'?'Nota editorial:':'Editorial note:'}</strong> {t.sourcesNote}</div></div><Link className="read" href={`/${locale}`}>← {t.home}</Link></main></>}
