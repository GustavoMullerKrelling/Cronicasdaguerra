import {photos, photoPage} from '../data/year-photos.js';
import {calendarEvents} from '../data/calendar.js';

export const warFallbacks={
  ww1:{
    image:photos[1916]?.original||photos[1914]?.original,
    imageMeta:photos[1916]?{page:photoPage(photos[1916]),credit:photos[1916].credit,license:photos[1916].license}:null,
    imageAlt:{pt:'Fotografia de contexto da Primeira Guerra Mundial.',en:'Contextual photograph from the First World War.'}
  },
  ww2:{
    image:photos[1944]?.original||photos[1941]?.original,
    imageMeta:photos[1944]?{page:photoPage(photos[1944]),credit:photos[1944].credit,license:photos[1944].license}:null,
    imageAlt:{pt:'Fotografia de contexto da Segunda Guerra Mundial.',en:'Contextual photograph from the Second World War.'}
  }
};

export function yearVisual(year){
  const p=photos[year];
  if(!p) return null;
  return {
    image:p.url||p.original,
    imageMeta:{page:photoPage(p),credit:p.credit,license:p.license},
    imageAlt:{pt:p.pt,en:p.en}
  };
}

export function articleVisual(article){
  if(!article) return null;
  if(article.image) return {image:article.image,imageMeta:article.imageMeta||null,imageAlt:{pt:article.pt?.title||'',en:article.en?.title||''}};
  const event=calendarEvents.find(e=>e.image&&e.year===article.year&&`${e.year}-${String(e.month).padStart(2,'0')}-${String(e.day).padStart(2,'0')}`===article.eventDate&&/Jap[aã]o|Japan/i.test(article.pt?.title+' '+article.en?.title)&&/Japan/i.test(e.en.title));
  if(event)return {image:event.image,imageMeta:event.imageMeta,imageAlt:event.imageAlt};
  return null;
}

export function eventVisual(event,articles=[]){
  if(!event) return null;
  if(event.image) return {image:event.image,imageMeta:event.imageMeta||null,imageAlt:event.imageAlt||{pt:event.pt?.title||'',en:event.en?.title||''}};
  const related=(event.related||[]).map(slug=>articles.find(a=>a.slug===slug)).find(Boolean);
  if(related){
    const fromArticle=articleVisual(related);
    if(fromArticle) return fromArticle;
  }
  return null;
}

export function enrichedEvent(event,articles=[]){
  const visual=eventVisual(event,articles) || {};
  return {...event,...visual};
}
