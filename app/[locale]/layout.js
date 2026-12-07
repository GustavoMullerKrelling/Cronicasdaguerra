import { notFound } from 'next/navigation';
import { isLocale, ui } from '../../lib/i18n';
export function generateStaticParams(){ return [{locale:'pt'},{locale:'en'}]; }
export default async function LocaleLayout({children,params}){
 const {locale}=await params; if(!isLocale(locale)) notFound();
 return <div lang={ui[locale].htmlLang}>{children}</div>;
}
