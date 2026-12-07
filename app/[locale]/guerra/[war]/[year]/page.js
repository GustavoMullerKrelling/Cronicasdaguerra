import Link from 'next/link';
import { notFound } from 'next/navigation';
import Header from '../../../../../components/Header';
import YearSelector from '../../../../../components/YearSelector';
import { content } from '../../../../../lib/content';
export const dynamic='force-dynamic';
import { isLocale, ui } from '../../../../../lib/i18n';
const valid={ww1:[1914,1915,1916,1917,1918],ww2:[1939,1940,1941,1942,1943,1944,1945]};
export async function generateStaticParams(){return ['pt','en'].flatMap(locale=>Object.entries(valid).flatMap(([war,years])=>years.map(year=>({locale,war,year:String(year)}))));}
export default async function YearPage({params}){const {locale,war,year}=await params;const n=Number(year);if(!isLocale(locale)||!valid[war]?.includes(n))notFound();const {articles}=await content();const t=ui[locale],matches=articles.filter(a=>a.war===war&&a.year===n);return <><Header locale={locale}/><main className="wrap"><div className="section-head"><h3>{war==='ww1'?t.ww1:t.ww2} • {year}</h3><span>{matches.length} {locale==='pt'?'artigo(s)':'article(s)'}</span></div><div className="grid">{matches.map(a=><article className="story" key={a.slug}><div className="story-body"><div className="eyebrow">{a[locale].category}</div><h4>{a[locale].title}</h4><p>{a[locale].excerpt}</p><Link className="read" href={`/${locale}/artigos/${a.slug}`}>{t.read}</Link></div></article>)}</div>{matches.length===0&&<div className="notice">{locale==='pt'?'Estrutura pronta para receber artigos deste ano pelo banco de dados.':'Structure ready to receive articles for this year from the database.'}</div>}<div className="panel spaced"><YearSelector locale={locale}/></div></main></>}
