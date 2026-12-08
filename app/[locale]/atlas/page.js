import {publicCatalog} from '../../../lib/public-catalog';
import Header from '../../../components/Header';
import InteractiveWarMap from '../../../components/InteractiveWarMap';
import {isLocale} from '../../../lib/i18n';
import {notFound} from 'next/navigation';

export const dynamic='force-dynamic';

export async function generateMetadata({params}){
  const {locale}=await params;
  if(!isLocale(locale)) return {};
  return {
    title: locale==='pt'?'Atlas interativo das guerras mundiais':'Interactive world wars atlas',
    description: locale==='pt'?'Mapa interativo com cronologia, batalhas e mudanças territoriais da Primeira e da Segunda Guerra Mundial.':'Interactive map with chronology, battles and territorial change during the First and Second World Wars.',
    alternates:{languages:{'pt-BR':'/pt/atlas',en:'/en/atlas'}}
  };
}

export default async function AtlasPage({params,searchParams}){
  const {locale}=await params;
  if(!isLocale(locale)) notFound();
  const query=await searchParams;
  const initialWar = query?.war==='ww1'?'ww1':'ww2';
  const initialYear = Number(query?.year);const {atlas}=await publicCatalog();
  return <>
    <Header locale={locale} path="/atlas" />
    <main className="wrap atlas-page-wrap">
      <InteractiveWarMap locale={locale} initialWar={initialWar} initialYear={initialYear} initialEvent={query?.event} catalogEvents={atlas} />
    </main>
  </>;
}
