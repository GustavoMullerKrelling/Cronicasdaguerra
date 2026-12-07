import Link from 'next/link';
import { ui } from '../lib/i18n';
const ww1=[1914,1915,1916,1917,1918];
const ww2=[1939,1940,1941,1942,1943,1944,1945];
export default function YearSelector({locale}){const t=ui[locale]; return <div className="war-selectors">
 <div className="war-block"><div className="eyebrow">1914–1918</div><h4>{t.ww1}</h4><div className="timeline">{ww1.map(y=><Link className="year" key={y} href={`/${locale}/guerra/ww1/${y}`}>{y}</Link>)}</div></div>
 <div className="war-block"><div className="eyebrow">1939–1945</div><h4>{t.ww2}</h4><div className="timeline">{ww2.map(y=><Link className="year" key={y} href={`/${locale}/guerra/ww2/${y}`}>{y}</Link>)}</div></div>
 <p className="meta timeline-meta">{locale==='pt'?'Cada ano abre uma cronologia com fatos, imagens e artigos relacionados.':'Each year opens a chronology with events, images and related articles.'}</p></div>}
