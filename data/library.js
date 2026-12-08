const books=[
{war:'ww1',author:'Barbara W. Tuchman',year:1962,editionId:'OL8918713M',isbn:'9780345476098',pt:{title:'Os Canhões de Agosto',note:'Diplomacia e primeiras campanhas de 1914.'},en:{title:'The Guns of August',note:'Diplomacy and the opening campaigns of 1914.'}},
{war:'ww1',author:'Christopher Clark',year:2012,editionId:'OL31034004M',isbn:'9780061146664',pt:{title:'Os Sonâmbulos',note:'As origens políticas da guerra.'},en:{title:'The Sleepwalkers',note:'The political origins of the war.'}},
{war:'ww1',author:'John Keegan',year:1998,editionId:'OL22128830M',isbn:'9780375700453',pt:{title:'A Primeira Guerra Mundial',note:'Panorama militar e humano do conflito.'},en:{title:'The First World War',note:'Military and human overview of the conflict.'}},
{war:'ww1',author:'Erich Maria Remarque',year:1929,editionId:'OL18319329M',isbn:'9780449213940',pt:{title:'Nada de Novo no Front',note:'Romance sobre a experiência dos soldados; não é uma obra historiográfica.'},en:{title:'All Quiet on the Western Front',note:'A novel about soldiers’ experiences, not a work of historiography.'}},
{war:'ww1',author:'Margaret MacMillan',year:2013,editionId:'OL27547311M',isbn:'9780812976328',pt:{title:'A Guerra que Acabou com a Paz',note:'As tensões internacionais anteriores a 1914.'},en:{title:'The War That Ended Peace',note:'International tensions before 1914.'}},
{war:'ww1',author:'Hew Strachan',year:2003,editionId:'OL23029545M',isbn:'9780143035183',pt:{title:'The First World War',note:'Síntese de alcance global. Título original.'},en:{title:'The First World War',note:'A global historical overview.'}},
{war:'ww2',author:'Antony Beevor',year:2012,editionId:'OL25215125M',isbn:'9780316023740',pt:{title:'A Segunda Guerra Mundial',note:'Panorama das campanhas e sociedades em guerra.'},en:{title:'The Second World War',note:'Overview of campaigns and societies at war.'}},
{war:'ww2',author:'Cornelius Ryan',year:1959,editionId:'OL17200567M',isbn:'9780671890919',pt:{title:'O Mais Longo dos Dias',note:'Relatos sobre o Dia D.'},en:{title:'The Longest Day',note:'Accounts of D-Day.'}},
{war:'ww2',author:'Antony Beevor',year:1998,editionId:'OL7351249M',isbn:'9780140249859',pt:{title:'Stalingrado',note:'Estudo sobre a batalha e seu contexto.'},en:{title:'Stalingrad',note:'Study of the battle and its context.'}},
{war:'ww2',author:'Max Hastings',year:2011,editionId:'OL25188830M',isbn:'9780307274939',pt:{title:'Inferno',note:'O conflito visto por combatentes e civis.'},en:{title:'All Hell Let Loose',note:'War through the experiences of combatants and civilians.'}},
{war:'ww2',author:'Richard Overy',year:2021,editionId:'OL34194805M',isbn:'9780525523031',pt:{title:'Blood and Ruins',note:'A guerra em perspectiva imperial e global. Título original.'},en:{title:'Blood and Ruins',note:'War in imperial and global perspective.'}},
{war:'ww2',author:'Primo Levi',year:1947,editionId:'OL51735118M',isbn:'9780349100135',pt:{title:'É Isto um Homem?',note:'Testemunho da perseguição e do sistema concentracionário nazista.'},en:{title:'If This Is a Man',note:'Testimony of persecution and the Nazi camp system.'}}
];

export const library=books;

export function amazonUrl(book,locale){
  const url=new URL('/s',locale==='pt'?'https://www.amazon.com.br':'https://www.amazon.com');
  url.searchParams.set('k',book[locale].title+' '+book.author);
  const tag=process.env[locale==='pt'?'AMAZON_TAG_PT':'AMAZON_TAG_EN'];
  if(tag) url.searchParams.set('tag',tag);
  return url.toString();
}
