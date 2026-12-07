import { content } from '../lib/content';
export const dynamic='force-dynamic';
export default async function sitemap(){const {articles}=await content();const base=process.env.NEXT_PUBLIC_SITE_URL||'https://example.com';const roots=['pt','en'].map(l=>({url:`${base}/${l}`,changeFrequency:'daily',priority:1}));const pages=['pt','en'].flatMap(l=>articles.map(a=>({url:`${base}/${l}/artigos/${a.slug}`,changeFrequency:'monthly',priority:.7})));return [...roots,...pages];}
