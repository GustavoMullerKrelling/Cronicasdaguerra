import Link from 'next/link';
import { ui } from '../lib/i18n';
export default function Header({locale,path=""}){
 const t=ui[locale]; const other=locale==='pt'?'en':'pt';
 return <>
  <div className="topline">{t.edition}</div>
  <header><div className="header-inner"><div className="brand"><div className="brand-kicker">{t.kicker}</div><h1>CRÔNICAS DA GUERRA</h1><p>{t.tagline}</p></div>
  <nav className="nav"><Link href={`/${locale}`}>{t.home}</Link><a href={`/${locale}#artigos`}>{t.news}</a><a href={`/${locale}#hoje`}>{t.today}</a><a href={`/${locale}#guerras`}>{t.wars}</a><Link href={`/${locale}/atlas`}>{t.atlas}</Link><Link href={`/${locale}/biblioteca`}>{t.library}</Link></nav></div></header>
  <div className="toolbar"><span>REVISTA HISTÓRICA INDEPENDENTE</span><Link className="lang" href={`/${other}${path}`}>{other==='en'?'ENGLISH':'PORTUGUÊS'}</Link></div>
 </>;
}
