const rows=[
['ww1','Barbara W. Tuchman','Os Canhões de Agosto','The Guns of August',1962,'Diplomacia e primeiras campanhas de 1914.','Diplomacy and the opening campaigns of 1914.'],
['ww1','Christopher Clark','Os Sonâmbulos','The Sleepwalkers',2012,'As origens políticas da guerra.','The political origins of the war.'],
['ww1','John Keegan','A Primeira Guerra Mundial','The First World War',1998,'Panorama militar e humano do conflito.','Military and human overview of the conflict.'],
['ww1','Erich Maria Remarque','Nada de Novo no Front','All Quiet on the Western Front',1929,'Romance sobre a experiência dos soldados; não é uma obra historiográfica.','A novel about soldiers’ experiences, not a work of historiography.'],
['ww1','Margaret MacMillan','A Guerra que Acabou com a Paz','The War That Ended Peace',2013,'As tensões internacionais anteriores a 1914.','International tensions before 1914.'],
['ww1','Hew Strachan','The First World War','The First World War',2003,'Síntese de alcance global. Título original.','A global historical overview.'],
['ww2','Antony Beevor','A Segunda Guerra Mundial','The Second World War',2012,'Panorama das campanhas e sociedades em guerra.','Overview of campaigns and societies at war.'],
['ww2','Cornelius Ryan','O Mais Longo dos Dias','The Longest Day',1959,'Relatos sobre o Dia D.','Accounts of D-Day.'],
['ww2','Antony Beevor','Stalingrado','Stalingrad',1998,'Estudo sobre a batalha e seu contexto.','Study of the battle and its context.'],
['ww2','Max Hastings','Inferno','All Hell Let Loose',2011,'O conflito visto por combatentes e civis.','War through the experiences of combatants and civilians.'],
['ww2','Richard Overy','Blood and Ruins','Blood and Ruins',2021,'A guerra em perspectiva imperial e global. Título original.','War in imperial and global perspective.'],
['ww2','Primo Levi','É Isto um Homem?','If This Is a Man',1947,'Testemunho da perseguição e do sistema concentracionário nazista.','Testimony of persecution and the Nazi camp system.']];
const editionIds=["OL8918713M", "OL31034004M", "OL22128830M", "OL18319329M", "OL27547311M", "OL23029545M", "OL25215125M", "OL17200567M", "OL7351249M", "OL25188830M", "OL34194805M", "OL51735118M"];
export const library=rows.map(([war,author,pt,en,year,notePt,noteEn],i)=>({war,author,year,editionId:editionIds[i],pt:{title:pt,note:notePt},en:{title:en,note:noteEn}}));
export function amazonUrl(book,locale){const url=new URL('/s',locale==='pt'?'https://www.amazon.com.br':'https://www.amazon.com');url.searchParams.set('k',book[locale].title+' '+book.author);const tag=process.env[locale==='pt'?'AMAZON_TAG_PT':'AMAZON_TAG_EN'];if(tag)url.searchParams.set('tag',tag);return url.toString()}
