'use client';
import {useEffect,useMemo,useRef,useState} from 'react';
import Link from 'next/link';
import MilitaryScene from './MilitaryScene';
import world from '../data/world-map.json';
import {atlasEvents,atlasSources} from '../data/atlas-events';
import {regimes,controlZones} from '../data/atlas-control';
import {yearVisual, warFallbacks} from '../lib/visuals';

const years={ww1:[1914,1918],ww2:[1939,1945]};
const project=(lon,lat)=>[(lon+180)*4,(90-lat)*4];
const regions={all:[0,0,1440,720],europe:[655,105,260,180],east:[790,95,340,210],africa:[630,200,350,250],middle:[775,175,220,180],pacific:[1050,80,820,520],atlantic:[420,105,360,350]};
const slugs={'Pearl Harbor':'pearl-harbor-entrada-eua',Normandy:'normandia-nova-frente-europa'};
const theaterLabels={
  pt:{all:'Mundo',europe:'Europa ocidental',east:'Frente oriental',africa:'África',middle:'Oriente Médio',pacific:'Ásia e Pacífico',atlantic:'Atlântico'},
  en:{all:'World',europe:'Western Europe',east:'Eastern Front',africa:'Africa',middle:'Middle East',pacific:'Asia and Pacific',atlantic:'Atlantic'}
};
const typeLabels={pt:{land:'Terrestre',sea:'Naval',air:'Aéreo',political:'Político'},en:{land:'Land',sea:'Naval',air:'Air',political:'Political'}};
const curatedPhotos={
  'Pearl Harbor':{image:'https://upload.wikimedia.org/wikipedia/commons/b/ba/USS_Arizona_%28BB-39%29_burning_at_Pearl_Harbor_1941.jpg',credit:'U.S. Navy',page:'https://commons.wikimedia.org/wiki/File:USS_Arizona_(BB-39)_burning_at_Pearl_Harbor_1941.jpg',license:'Public domain (US government work)'},
  'Normandy':{image:'https://upload.wikimedia.org/wikipedia/commons/a/a5/Into_the_Jaws_of_Death_23-0455M_edit.jpg',credit:'Robert F. Sargent / U.S. Coast Guard',page:'https://commons.wikimedia.org/wiki/File:Into_the_Jaws_of_Death_23-0455M_edit.jpg',license:'Public domain (US government work)'}
};

function Flag({kind,x,y}){
  return <g transform={`translate(${x-12} ${y-8})`} strokeWidth=".25" stroke="#333"><rect width="24" height="16" rx="1" fill="white"/>{kind==='empire'?<><rect width="24" height="5.3" fill="#171717"/><rect y="10.6" width="24" height="5.4" fill="#b92c32"/></>:kind==='nazi'?<><rect width="24" height="16" fill="#b5232e"/><circle cx="12" cy="8" r="5.5" fill="white"/><path d="M12 3V13M7 8H17M12 3H17M17 8V13M12 13H7M7 8V3" fill="none" stroke="#111" strokeWidth="1.7" transform="rotate(45 12 8)"/></>:kind==='japan'?<circle cx="12" cy="8" r="4.6" fill="#bd283e"/>:kind==='ussr'?<><rect width="24" height="16" fill="#bd2828"/><text x="3" y="8" fontSize="7" fill="#ffd648" stroke="none">☭</text></>:kind==='france'||kind==='italy'?<><rect width="8" height="16" fill={kind==='france'?'#224987':'#26844b'}/><rect x="16" width="8" height="16" fill="#cb333d"/>{kind==='italy'&&<rect x="10" y="5" width="4" height="6" fill="#b62631" stroke="#234f85" strokeWidth="1"/>}</>:kind==='russia'?<><rect y="5.3" width="24" height="5.3" fill="#2453a0"/><rect y="10.6" width="24" height="5.4" fill="#bd333b"/></>:kind==='ottoman'?<><rect width="24" height="16" fill="#b92d36"/><circle cx="10" cy="8" r="5" fill="white"/><circle cx="12" cy="7" r="4" fill="#b92d36"/><text x="15" y="10" fill="white" fontSize="6" stroke="none">★</text></>:kind==='austria'?<><rect width="24" height="8" fill="#171717"/><rect y="8" width="24" height="8" fill="#e8b92e"/></>:kind==='britain'?<><rect width="24" height="16" fill="#233d75"/><path d="M0 0L24 16M24 0L0 16" stroke="white" strokeWidth="3"/><path d="M0 0L24 16M24 0L0 16" stroke="#c83742" strokeWidth="1"/><path d="M12 0V16M0 8H24" stroke="white" strokeWidth="5"/><path d="M12 0V16M0 8H24" stroke="#c83742" strokeWidth="2.5"/></>:kind==='usa'?<>{Array.from({length:7},(_,i)=><rect key={i} y={i*16/7} width="24" height={16/13} fill="#bd3440"/>)}<rect width="10" height="8.6" fill="#284477"/><text x="1" y="3" fill="white" fontSize="3" stroke="none">••••</text><text x="1" y="6" fill="white" fontSize="3" stroke="none">••••</text></>:null}</g>;
}

function ModelMarker({type,war}){return <g stroke="#354440" strokeWidth=".6" strokeLinejoin="round">{type==='sea'?<><path d="M-13 1L9 1 13 -3 9 5 -9 5Z" fill="#87999b"/><path d="M-13 1L-9 -3 9 -3 13 -3 9 1Z" fill="#c0c7bb"/><path d="M-4 -4L2 -4 2 -8 -4 -8Z" fill="#d7d6c7"/><path d="M3 -3V-9H5V-3Z" fill="#667b7c"/></>:type==='air'?<path d="M0 -13L2 -4 12 3 12 5 3 2 3 9 6 12 0 11 -6 12 -3 9 -3 2 -12 5 -12 3 -2 -4Z" fill="#aab9bb"/>:type==='land'&&war==='ww2'?<><path d="M-12 0L-5 -6 12 -3 7 4 -10 3Z" fill="#8b9670"/><path d="M-10 3L7 4 7 8 -10 7Z" fill="#414c42"/><path d="M-4 -6L5 -8 9 -4 1 -2Z" fill="#a5ad85"/><path d="M1 -2L9 -4 9 0 1 2Z" fill="#6e7d5b"/></>:type==='land'?<><circle cy="-10" r="3" fill="#baa48b"/><path d="M-5 -7H5L4 1 2 2 2 10H-1V2H-2V10H-5V0Z" fill="#7d8a6b"/><path d="M-4 -12Q0 -16 4 -12Z" fill="#5b674d"/></>:<path d="M0 -10L10 0 0 10 -10 0Z" fill="#b4a58b"/>}</g>}

function photoForEvent(event){
  if(!event) return null;
  if(event.image)return {image:event.image,credit:event.imageMeta?.credit,page:event.imageMeta?.page,license:event.imageMeta?.license};
  const curated=curatedPhotos[event.en];
  if(curated) return curated;
  const yearly=yearVisual(event.year);
  if(yearly) return {image:yearly.image,page:yearly.imageMeta?.page,credit:yearly.imageMeta?.credit,license:yearly.imageMeta?.license,context:yearly.imageAlt};
  const war=warFallbacks[event.year<1939?'ww1':'ww2'];
  if(war) return {image:war.image,page:war.imageMeta?.page,credit:war.imageMeta?.credit,license:war.imageMeta?.license,context:war.imageAlt};
  return null;
}

function eventSummary(event,locale){
  if(!event) return '';
  if(event[locale==='pt'?'summaryPt':'summaryEn'])return event[locale==='pt'?'summaryPt':'summaryEn'];
  const pt=locale==='pt';
  const war=event.year<1939?(pt?'Primeira Guerra Mundial':'the First World War'):(pt?'Segunda Guerra Mundial':'the Second World War');
  const theater=theaterLabels[locale][event.theater] || event.theater;
  const kind=typeLabels[locale][event.type] || event.type;
  if(pt){
    return `${event.pt} integra o recorte cronológico da ${war}. Este acontecimento está classificado como episódio ${kind.toLowerCase()} no teatro ${theater.toLowerCase()} e aparece aqui como ponto de navegação para aprofundar a pesquisa, localizar fontes e relacionar a operação ao contexto mais amplo do conflito.`;
  }
  return `${event.en} belongs to the chronology of ${war}. It is classified here as a ${kind.toLowerCase()} event in the ${theater.toLowerCase()} theater and works as a navigation point to open sources, locate the operation and connect it to the wider wartime context.`;
}

export default function InteractiveWarMap({locale='pt',initialWar='ww2',initialYear,initialEvent,catalogEvents=atlasEvents}){
  const pt=locale==='pt';
  const tr=(a,b)=>pt?a:b;
  const initial=catalogEvents.find(e=>String(e.id)===String(initialEvent)&&e.year===initialYear);
  const [war,setWar]=useState(initialWar);
  const [time,setTime]=useState((initialYear>=years[initialWar][0]&&initialYear<=years[initialWar][1]?initialYear:years[initialWar][0])*12+(initial?initial.month-1:(initialWar==='ww2'?8:7)));
  const [view,setView]=useState(initial?[(initial.lon+180)*4-90,(90-initial.lat)*4-65,180,130]:regions.all);
  const [region,setRegion]=useState('all');
  const [type,setType]=useState('all');
  const [playing,setPlaying]=useState(false);
  const [speed,setSpeed]=useState(700);
  const [territories,setTerritories]=useState(true);
  const [onlyMonth,setOnlyMonth]=useState(false);
  const [tilt,setTilt]=useState(false);const [models,setModels]=useState(false);
  const [showFlags,setShowFlags]=useState(true);
  const [selected,setSelected]=useState(initial||null);
  const [search,setSearch]=useState('');const [allYears,setAllYears]=useState(false);
  const [badPhoto,setBadPhoto]=useState(false);
  const svg=useRef(null),drag=useRef(null),shell=useRef(null);
  const year=Math.floor(time/12),month=time%12+1,stamp=year*100+month;
  const min=years[war][0]*12,max=years[war][1]*12+11;

  useEffect(()=>{if(!playing)return;const timer=setInterval(()=>setTime(v=>v>=max?min:v+1),speed);return()=>clearInterval(timer)},[playing,min,max,speed]);
  

  const events=useMemo(()=>catalogEvents.filter(e=>e.year===year&&(war==='ww1'?e.year<1939:e.year>=1939)&&(type==='all'||type===e.type)&&(region==='all'||region===e.theater)&&(`${e.pt} ${e.en}`.toLowerCase().includes(search.toLowerCase()))),[war,year,type,region,search,catalogEvents]);
  const globalMatches=allYears&&search.trim()?catalogEvents.filter(e=>(war==='ww1'?e.year<1939:e.year>=1939)&&(`${e.pt} ${e.en}`.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().includes(search.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()))).slice(0,30):[];
  const visible=e=>onlyMonth?e.month===month:e.month<=month;
  const focus=events.find(e=>e.id===selected?.id&&visible(e))||events.find(visible)||null;
  const photo=photoForEvent(focus);
 useEffect(()=>setBadPhoto(false),[focus?.id]);
  const location=(e)=>project(region==='pacific'&&e.lon<0?e.lon+360:e.lon,e.lat);

  const selectWar=w=>{setWar(w);setTime(years[w][0]*12+(w==='ww2'?8:7));setSelected(null);setPlaying(false);setRegion('all');setView(regions.all)};
  const go=r=>{setRegion(r);setView(regions[r]);setSelected(null)};
  const zoom=f=>setView(([x,y,w,h])=>{const nw=Math.min(1440,Math.max(25,w*f)),nh=h*nw/w;return [x+(w-nw)/2,y+(h-nh)/2,nw,nh]});
  const start=e=>{if(e.target.closest('[data-marker]'))return;drag.current={x:e.clientX,y:e.clientY,v:view};e.currentTarget.setPointerCapture(e.pointerId)};
  const move=e=>{if(!drag.current)return;const {x,y,v}=drag.current;const rect=svg.current.getBoundingClientRect();const scale=Math.min(rect.width/v[2],rect.height/v[3]);setView([Math.max(-1440,Math.min(2880-v[2],v[0]-(e.clientX-x)/scale)),Math.max(-180,Math.min(900-v[3],v[1]-(e.clientY-y)/scale)),v[2],v[3]])};

  return <section className="atlas-new" ref={shell}>
    <div className="eyebrow">{tr('Arquivo cartográfico','Cartographic archive')}</div>
    <h1 className="atlas-title">{tr('Atlas das guerras mundiais','World wars atlas')}</h1>
    <p>{tr('Explore os acontecimentos em um mapa mundial. Selecione uma frente, arraste, amplie e percorra o tempo. Selecione um marcador para consultar o acervo.', 'Explore events on a world map. Choose a theater, drag, zoom and move through time. Select a marker to explore the archive.')}</p>

    <div className="atlas-bar">
      <button aria-pressed={war==='ww1'} onClick={()=>selectWar('ww1')}>{tr('Primeira Guerra','First World War')}</button>
      <button aria-pressed={war==='ww2'} onClick={()=>selectWar('ww2')}>{tr('Segunda Guerra','Second World War')}</button>
      <button onClick={()=>setPlaying(!playing)}>{playing?'Ⅱ':'▶'} {playing?tr('Pausar','Pause'):tr('Reproduzir','Play')}</button>
      <select aria-label={tr('Velocidade','Speed')} value={speed} onChange={e=>setSpeed(+e.target.value)}><option value={1400}>0.5×</option><option value={700}>1×</option><option value={350}>2×</option></select>
      <button aria-pressed={territories} onClick={()=>setTerritories(!territories)}>{tr('Territórios','Territories')}</button>
      <button aria-pressed={onlyMonth} onClick={()=>setOnlyMonth(!onlyMonth)}>{tr('Só este mês','This month only')}</button>
      <button onClick={()=>setTilt(!tilt)} aria-pressed={tilt}>2.5D</button><button onClick={()=>setModels(!models)} aria-pressed={models}>{tr('Modelos 3D','3D models')}</button>
      <button onClick={()=>setShowFlags(!showFlags)} aria-pressed={showFlags}>{tr('Bandeiras','Flags')}</button>
      <button onClick={()=>{if(document.fullscreenElement)document.exitFullscreen?.();else shell.current.requestFullscreen?.()}}>{tr('Tela cheia','Fullscreen')}</button>
    </div>

    <div className="atlas-bar">
      <strong>{new Intl.DateTimeFormat(pt?'pt-BR':'en-US',{month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(Date.UTC(year,month-1,1)))}</strong>
      <input aria-label={tr('Data','Date')} type="range" min={min} max={max} value={time} onChange={e=>{setTime(+e.target.value);setPlaying(false)}}/>
      {Array.from({length:years[war][1]-years[war][0]+1},(_,i)=>years[war][0]+i).map(y=><button key={y} aria-pressed={year===y} onClick={()=>setTime(y*12+11)}>{y}</button>)}
    </div>

    <div className="atlas-bar">
      <select aria-label={tr('Região','Region')} value={region} onChange={e=>go(e.target.value)}>{Object.entries(theaterLabels[locale]).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
      <select aria-label={tr('Tipo','Type')} value={type} onChange={e=>setType(e.target.value)}><option value="all">{tr('Todos os tipos','All types')}</option>{Object.entries(typeLabels[locale]).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
      <input placeholder={tr('Buscar no ano…','Search this year…')} value={search} onChange={e=>setSearch(e.target.value)}/>
      <button aria-pressed={allYears} onClick={()=>setAllYears(v=>!v)}>{tr('Buscar em todos os anos','Search all years')}</button><button aria-label={tr('Ampliar mapa','Zoom in')} onClick={()=>zoom(.65)}>＋</button>
      <button aria-label={tr('Reduzir mapa','Zoom out')} onClick={()=>zoom(1.55)}>−</button>
      <button onClick={()=>setView(regions[region])}>{tr('Centralizar','Reset')}</button>
    </div>

    {allYears&&search.trim()&&<div className='atlas-global-results'><strong>{tr('Resultados na guerra selecionada','Results in selected war')} ({globalMatches.length})</strong>{globalMatches.map(e=><button key={e.id} onClick={()=>{setRegion('all');setType('all');setSearch('');setAllYears(false);setPlaying(false);setTime(e.year*12+e.month-1);setSelected(e);const [x,y]=project(e.lon,e.lat);setView([x-90,y-65,180,130])}}>{e.year} · {e[locale]}</button>)}</div>}
    <div className="atlas-new-grid">
      <div>
        <div className={'atlas-world '+(tilt?'tilted':'')}>
          <svg ref={svg} viewBox={view.join(' ')} onPointerDown={start} onPointerMove={move} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null} aria-label={tr('Mapa mundial interativo','Interactive world map')}>
            <defs>
              <linearGradient id="ocean" x2="0%" y2="100%"><stop stopColor="#243948"/><stop offset="1" stopColor="#355362"/></linearGradient>
              <linearGradient id="land" x2="0%" y2="100%"><stop stopColor="#e9dfc5"/><stop offset="1" stopColor="#bbb08d"/></linearGradient>
              <clipPath id="landmask"><path d={world.land}/></clipPath>
            </defs>
            <rect x="-1440" y="-720" width="4320" height="2160" fill="url(#ocean)"/>
            <path d={world.land} fill="url(#land)" stroke="#807b65" strokeWidth=".6"/>
            <path d={world.land} transform="translate(-1440 0)" fill="url(#land)" stroke="#807b65" strokeWidth=".6"/><path d={world.land} transform="translate(1440 0)" fill="url(#land)" stroke="#807b65" strokeWidth=".6"/>
            <g clipPath="url(#landmask)">{territories&&controlZones(war,stamp).map(([w,a,b,r,points],i)=>{const xy=points.map(([lon,lat])=>project(lon,lat));return <polygon key={i} points={xy.map(p=>p.join(',')).join(' ')} fill={regimes[r][2]} opacity=".72" stroke={regimes[r][2]} strokeWidth="1"><title>{regimes[r][pt?0:1]} — {tr('área esquemática','schematic area')}</title></polygon>})}</g>
            {showFlags&&controlZones(war,stamp).map(([w,a,b,r,points],i)=>{const [x,y]=project(points.reduce((s,p)=>s+p[0],0)/points.length,points.reduce((s,p)=>s+p[1],0)/points.length);return <g key={i}><title>{regimes[r][pt?0:1]}</title><Flag kind={regimes[r][3]} x={x} y={y}/></g>})}
            {events.filter(visible).flatMap(e=>[-1440,0,1440].map(offset=>{const [x,y]=project(e.lon,e.lat),s=Math.max(.025,view[2]/1440);return <g key={e.id+':'+offset} data-marker="1" tabIndex={0} role="button" aria-label={e[locale]} transform={`translate(${x+offset} ${y}) scale(${s})`} onMouseEnter={()=>setSelected(e)} onFocus={()=>setSelected(e)} onClick={()=>setSelected(e)} onKeyDown={k=>{if(k.key==='Enter'||k.key===' ')setSelected(e)}} style={{cursor:'pointer'}}><circle r="10" fill={focus?.id===e.id?'#ffd481':'#88352c'} stroke="white" strokeWidth="1.4"/>{models?<ModelMarker type={e.type} war={war}/>:<text textAnchor="middle" y="4" fontSize="11" fill="white">{e.type==='sea'?'⚓':e.type==='air'?'✈':e.type==='political'?'◆':'▰'}</text>}<title>{e[locale]}</title></g>}))}
          </svg>
        </div>
        <p className="atlas-disclaimer">{tr('Base geográfica Natural Earth (contornos atuais sem fronteiras políticas). Áreas coloridas e bandeiras: exemplos esquemáticos de controle em datas selecionadas, não limites históricos precisos. Símbolos militares representam tipos de acontecimentos, não posições reais de unidades.', 'Natural Earth geographic base (present-day coastlines without political borders). Colors and flags show schematic control examples at selected dates, not precise historical boundaries. Military symbols indicate event types, not actual unit positions.')}</p>
      </div>

      <aside className="atlas-details">
        <div className="eyebrow">{tr('Acontecimento selecionado','Selected event')}</div>
        {focus && <>
          <h2>{focus[locale]}</h2>
          <p className="atlas-meta-line">{String(focus.month).padStart(2,'0')}/{focus.year} · {theaterLabels[locale][focus.theater]} · {typeLabels[locale][focus.type]}</p>
          {photo && !badPhoto && <figure><img src={photo.image||photo.url} onError={()=>setBadPhoto(true)} alt={photo.context?.[locale]||focus[locale]} className="atlas-preview"/><figcaption>{photo.context?.[locale]} {photo.credit && <a href={photo.page} target="_blank" rel="noreferrer">{photo.credit}</a>}{photo.license && <> · {photo.license}</>}</figcaption></figure>}
          <p>{eventSummary(focus,locale)}</p>
          <div className="atlas-sidebar-actions">
            <a href={'https://commons.wikimedia.org/w/index.php?search='+encodeURIComponent(focus.en+' '+focus.year)+'&title=Special:MediaSearch&type=image'} target="_blank" rel="noreferrer">{tr('Pesquisar fotografias de arquivo ↗','Search archival photographs ↗')}</a>
            <p><Link href={`/${locale}/batalhas/${focus.id}`}>{tr('Abrir ficha histórica →','Open historical entry →')}</Link></p>
          </div>
        </>}
        <h3>{tr('Acontecimentos do ano','Events this year')} ({events.length})</h3>
        <div className="atlas-event-list">{events.map(e=><button key={e.id} onClick={()=>{setSelected(e);setTime(year*12+e.month-1);const [x,y]=location(e);setView([x-90,y-65,180,130])}}>{String(e.month).padStart(2,'0')} · {e[locale]}</button>)}</div>
      </aside>
    </div>

    <div className="atlas-bar">{Object.entries(regimes).filter(([k])=>controlZones(war,stamp).some(z=>z[3]===k)).map(([k,r])=><span key={k} style={{borderLeft:`5px solid ${r[2]}`,paddingLeft:6}}>{r[pt?0:1]}</span>)}</div>

    {models&&<MilitaryScene locale={locale} type={focus?.type} year={year}/>}<h3>{tr('Referências e metodologia','References and methodology')}</h3>
    <p>{tr('Acervo inicial, não exaustivo. As bandeiras são reproduções simplificadas em contexto documental, sem endosso aos regimes.', 'Initial, non-exhaustive archive. Flags are simplified documentary reproductions, without endorsement of the regimes.')}</p>
    {atlasSources[war].map(([n,u])=><p key={u}><a href={u} target="_blank" rel="noreferrer">{n} ↗</a></p>)}
    <a href="https://www.naturalearthdata.com/about/terms-of-use/" target="_blank" rel="noreferrer">Natural Earth · public domain</a>
  </section>;
}
