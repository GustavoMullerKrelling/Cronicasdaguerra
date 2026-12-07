const photo={page:'https://www.history.uscg.mil/Historic-Ships/igphoto/2002940268/',credit:'Robert F. Sargent / U.S. Coast Guard',license:'Public domain (US government work)'};
export const articles=[
{slug:'normandia-nova-frente-europa',war:'ww2',year:1944,eventDate:'1944-06-06',image:'/images/normandy.jpg',imageMeta:photo,sources:[{url:photo.page,title:'U.S. Coast Guard — Jaws of Death'}],pt:{category:'Dossiê histórico',title:'Normandia: uma nova frente na Europa',excerpt:'O significado dos desembarques aliados de junho de 1944.',body:'Em 6 de junho de 1944, os desembarques aliados na Normandia abriram uma frente na Europa Ocidental ocupada. O Dia D tornou-se um marco da história da Segunda Guerra Mundial.\n\nA fotografia de Robert F. Sargent, conhecida como Into the Jaws of Death, documenta a experiência dos militares que chegaram à praia de Omaha. Produzida por um fotógrafo da Guarda Costeira dos Estados Unidos, a imagem integra o patrimônio documental da guerra.\n\nUma fotografia é uma fonte histórica, mas não explica sozinha todo o conflito. O registro deve ser lido em conjunto com documentos, testemunhos e estudos sobre a campanha.'},en:{category:'Historical dossier',title:'Normandy: a new front in Europe',excerpt:'The significance of the Allied landings in June 1944.',body:'On 6 June 1944, Allied landings in Normandy opened a front in occupied Western Europe. D-Day became a landmark in the history of the Second World War.\n\nRobert F. Sargent’s photograph, known as Into the Jaws of Death, documents the experience of servicemen reaching Omaha Beach. Taken by a United States Coast Guard photographer, the image forms part of the documentary heritage of the war.\n\nA photograph is a historical source, but cannot explain the entire conflict on its own. It should be read alongside documents, testimony and studies of the campaign.'}},
{slug:'pearl-harbor-entrada-eua',war:'ww2',year:1941,eventDate:'1941-12-07',sources:[{url:'https://www.nps.gov/wwii/learn/historyculture/pearl-harbor.htm',title:'National Park Service — Pearl Harbor'},{url:'https://encyclopedia.ushmm.org/content/en/article/pearl-harbor',title:'Holocaust Encyclopedia — Pearl Harbor'}],pt:{category:'Segunda Guerra',title:'Pearl Harbor e a entrada dos Estados Unidos na guerra',excerpt:'O acontecimento de 7 de dezembro de 1941 e suas consequências políticas.',body:'Em 7 de dezembro de 1941, o Japão atacou a base naval americana de Pearl Harbor, no Havaí. O acontecimento alterou profundamente a posição dos Estados Unidos diante da Segunda Guerra Mundial. No dia seguinte, o país declarou guerra ao Japão.\n\nA entrada americana ampliou a dimensão global do conflito e transformou a mobilização política, econômica e militar do país. O episódio também marcou a memória coletiva das famílias e comunidades atingidas pela guerra.\n\nPara estudar o acontecimento, vale consultar os registros do National Park Service e da Enciclopédia do Holocausto, que situam Pearl Harbor no contexto internacional.'},en:{category:'Second World War',title:'Pearl Harbor and American entry into the war',excerpt:'The events of 7 December 1941 and their political consequences.',body:'On 7 December 1941, Japan attacked the American naval base at Pearl Harbor in Hawaii. The event profoundly changed the position of the United States in the Second World War. The following day, the country declared war on Japan.\n\nAmerican entry expanded the global dimensions of the conflict and transformed the country’s political, economic and military mobilization. The episode also shaped the collective memory of families and communities affected by the war.\n\nThe National Park Service and the Holocaust Encyclopedia provide useful resources for placing Pearl Harbor in its international context.'}},
{slug:'eua-austria-hungria-1917',war:'ww1',year:1917,eventDate:'1917-12-07',sources:[{url:'https://history.state.gov/milestones/1914-1920/wwi',title:'Office of the Historian — U.S. entry into World War I'},{url:'https://history.state.gov/historicaldocuments/frus1917Supp02v01/d381',title:'Foreign Relations of the United States — 7 December 1917'}],pt:{category:'Primeira Guerra',title:'1917: os Estados Unidos declaram guerra à Áustria-Hungria',excerpt:'A ampliação formal da participação americana na Grande Guerra.',body:'A entrada dos Estados Unidos na Primeira Guerra Mundial ocorreu em etapas. Em abril de 1917, o país declarou guerra à Alemanha. Em 7 de dezembro daquele ano, o Congresso aprovou e o presidente assinou a resolução que estabelecia o estado de guerra com a Áustria-Hungria.\n\nA decisão ampliou o envolvimento formal americano contra as Potências Centrais. Ela ajuda a compreender por que as datas de entrada em uma guerra não são necessariamente idênticas para todos os países envolvidos.\n\nO documento diplomático daquela data pode ser consultado na coleção Foreign Relations of the United States, mantida pelo Departamento de Estado americano.'},en:{category:'First World War',title:'1917: the United States declares war on Austria-Hungary',excerpt:'The formal expansion of American participation in the Great War.',body:'The United States entered the First World War in stages. In April 1917 it declared war on Germany. On 7 December of that year, Congress passed and the president signed a resolution establishing a state of war with Austria-Hungary.\n\nThe decision expanded formal American involvement against the Central Powers. It helps explain why entry into a war does not necessarily occur on the same date for every country involved.\n\nThe diplomatic document from that date is available in the Foreign Relations of the United States collection maintained by the U.S. Department of State.'}}
];
export const events=articles.map(a=>({year:a.year,month:Number(a.eventDate.slice(5,7)),day:Number(a.eventDate.slice(8)),war:a.war,related:[a.slug],pt:{title:a.pt.title,summary:a.pt.excerpt},en:{title:a.en.title,summary:a.en.excerpt}}));
export const books=[{key:'longest-day',year:1959,author:'Cornelius Ryan',info:'https://books.google.com/books?q=The+Longest+Day+Cornelius+Ryan',pt:{title:'O Mais Longo dos Dias',note:'História oral sobre o Dia D, baseada em relatos de participantes.'},en:{title:'The Longest Day',note:'An oral history of D-Day based on accounts from participants.'}}];

// Expanded bilingual editorial readings; no dependency on AI availability.
const extensions=[
{pt:`## O contexto europeu

Em 1944, a Alemanha enfrentava a pressão soviética no leste e a campanha aliada na Itália. A abertura de uma frente na França ocupada ampliou essa pressão e criou condições para a reconquista de territórios na Europa ocidental. A campanha envolveu forças de diferentes países, e sua história não se resume à ação de um único exército.

## Da chegada à libertação

O desembarque não significou o fim imediato da ocupação. A campanha da Normandia continuou durante o verão, exigindo a manutenção de abastecimentos e a coordenação entre forças aliadas. A libertação de Paris em agosto foi um marco posterior desse processo. Para a população francesa, a perspectiva de liberdade conviveu com perdas, deslocamentos e a destruição causada pelos combates.

## A memória histórica

Estudar o Dia D exige distinguir o acontecimento de 6 de junho da campanha que se seguiu. Fotografias, cartas, registros civis e documentos oficiais permitem observar dimensões diferentes da mesma história. A fotografia de Sargent é especialmente útil para discutir a distância entre uma imagem emblemática e a experiência coletiva que ela representa.`,en:`## The European context

In 1944 Germany faced Soviet pressure in the east and an Allied campaign in Italy. Opening a front in occupied France increased this pressure and created conditions for the recovery of territory in western Europe. Forces from several countries participated, and the campaign cannot be understood through the actions of one army alone.

## From landing to liberation

The landing did not immediately end occupation. The Normandy campaign continued through the summer, requiring sustained supplies and coordination among Allied forces. The liberation of Paris in August was a later milestone in that process. For French civilians, the prospect of freedom existed alongside loss, displacement and destruction.

## Historical memory

Studying D-Day requires distinguishing the events of 6 June from the subsequent campaign. Photographs, letters, civilian records and official documents illuminate different dimensions of the same history. Sargent's photograph is particularly useful for discussing the distance between an iconic image and the collective experience it represents.`},
{pt:`## As relações entre Japão e Estados Unidos

A crise de dezembro de 1941 deve ser entendida no contexto da expansão japonesa na Ásia e do deterioramento das relações diplomáticas com Washington. A guerra já atingia diferentes continentes, e as decisões tomadas no Pacífico passaram a ter consequências diretas para a Europa.

## A mudança política

Após a declaração de guerra ao Japão em 8 de dezembro, a Alemanha declarou guerra aos Estados Unidos em 11 de dezembro. A participação americana passou a abranger os conflitos no Pacífico e na Europa. A mobilização exigiu mudanças profundas na produção industrial, na organização do trabalho e na vida cotidiana.

## Consequências para a sociedade

O período também expôs contradições da democracia americana. A remoção e o encarceramento de pessoas de ascendência japonesa, inclusive cidadãos dos Estados Unidos, demonstraram como o medo e a discriminação podem afetar direitos civis durante uma guerra. Preservar essa memória é parte indispensável de uma história que não se limita às decisões dos governos.

## Como estudar o episódio

O Memorial da Segunda Guerra Mundial e os registros do National Park Service oferecem caminhos para compreender tanto a transformação política quanto suas consequências sociais. Convém distinguir documentos contemporâneos, testemunhos posteriores e interpretações históricas.`,en:`## Relations between Japan and the United States

The December 1941 crisis must be understood in the context of Japanese expansion in Asia and deteriorating diplomatic relations with Washington. War had already reached several continents, and decisions in the Pacific increasingly had consequences for Europe.

## Political change

After the United States declared war on Japan on 8 December, Germany declared war on the United States on 11 December. American participation now encompassed the Pacific and European conflicts. Mobilization required major changes in industrial production, labor and everyday life.

## Social consequences

The period also exposed contradictions in American democracy. The removal and incarceration of people of Japanese ancestry, including United States citizens, demonstrated how fear and discrimination can undermine civil rights during wartime. Preserving this memory is essential to a history that extends beyond government decisions.

## Studying the event

The World War II Memorial and National Park Service records offer ways to understand political change and its social consequences. Contemporary documents, later testimony and historical interpretations should be distinguished.`},
{pt:`## Da neutralidade à participação

A posição americana no conflito europeu mudou ao longo dos primeiros anos da guerra. O anúncio alemão de guerra submarina irrestrita em 1917 contribuiu para a ruptura diplomática e para a decisão americana de declarar guerra à Alemanha em abril. A declaração contra a Áustria-Hungria ocorreu somente em dezembro.

## O significado da resolução de dezembro

Uma declaração de guerra estabelece formalmente uma relação entre Estados. Por isso, a resolução de dezembro não deve ser confundida com a entrada inicial dos Estados Unidos no conflito. A distinção permite compreender a formação de alianças, a diplomacia e as diferentes etapas jurídicas da participação americana.

## O fim de um império

Em novembro de 1918, a Áustria-Hungria concluiu um armistício com os Aliados, enquanto diferentes nacionalidades proclamavam sua independência. O fim do império transformou a organização política da Europa Central. A paz posterior precisou lidar com as fronteiras e os interesses dos novos Estados.

## Documentos e interpretação

A coleção do Departamento de Estado americano permite consultar a história diplomática desse período. Ao comparar as declarações de abril e dezembro de 1917 com os acontecimentos de 1918, o leitor percebe que a cronologia jurídica da guerra não é idêntica à cronologia das campanhas militares.`,en:`## From neutrality to participation

The American position on the European conflict changed during the opening years of the war. Germany's announcement of unrestricted submarine warfare in 1917 contributed to the diplomatic rupture and the American declaration of war against Germany in April. The declaration against Austria-Hungary followed only in December.

## The meaning of the December resolution

A declaration of war formally establishes a relationship between states. The December resolution should therefore not be confused with the initial American entry into the conflict. This distinction helps explain alliances, diplomacy and the separate legal stages of American participation.

## The end of an empire

In November 1918 Austria-Hungary concluded an armistice with the Allies while several nationalities proclaimed independence. The empire's collapse transformed the political organization of Central Europe. The subsequent peace had to address the borders and interests of newly established states.

## Documents and interpretation

The United States Department of State's historical collection provides access to the diplomatic history of the period. Comparing the April and December 1917 declarations with the events of 1918 reveals that the legal chronology of war is not identical to that of military campaigns.`}
];
articles.forEach((a,i)=>['pt','en'].forEach(l=>{a[l].body+='\n\n'+extensions[i][l]}));
articles[0].sources.push({title:'Imperial War Museums — D-Day',url:'https://www.iwm.org.uk/history'});
articles[1].sources.push({title:'National Park Service — Japanese Americans during World War II',url:'https://www.nps.gov/articles/000/timeline-japanese-americans-during-world-war-ii.htm'},{title:'National Park Service — The WWII Home Front',url:'https://www.nps.gov/articles/the-wwii-home-front.htm'});
articles[2].sources.push({title:'Office of the Historian — Austria',url:'https://history.state.gov/countries/austria'});

articles[1].image="https://upload.wikimedia.org/wikipedia/commons/b/ba/USS_Arizona_%28BB-39%29_burning_at_Pearl_Harbor_1941.jpg";
articles[1].imageMeta={"page": "https://commons.wikimedia.org/wiki/File:USS_Arizona_%28BB-39%29_burning_at_Pearl_Harbor_1941.jpg", "credit": "U.S. Navy / Wikimedia Commons", "license": "Public domain (US government work)"};
articles[1].sources.push({title:'Office of the Historian — Road to Pearl Harbor',url:'https://history.state.gov/milestones/1937-1945/pearl-harbor'});
articles[2].sources.push({title:'FRUS — Telegram of December 7, 1917',url:'https://history.state.gov/historicaldocuments/frus1917Supp02v01/d381'},{title:'Office of the Historian — American entry into World War I',url:'https://history.state.gov/milestones/1914-1920/wwi'});
