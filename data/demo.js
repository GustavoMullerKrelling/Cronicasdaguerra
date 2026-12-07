export const articles = [
  {
    slug:'normandia-nova-frente-europa', war:'ww2', year:1944,
    image:'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Into_the_Jaws_of_Death_23-0455M_edit.jpg/1280px-Into_the_Jaws_of_Death_23-0455M_edit.jpg',
    pt:{category:'Dossiê especial', title:'Normandia: o dia que abriu uma nova frente na Europa', excerpt:'Planejamento, dimensão militar e impacto histórico dos desembarques aliados.', body:'Este registro demonstra a futura página editorial. O conteúdo final será alimentado pelo banco de dados, com fontes, autoria, revisão e créditos de imagem.'},
    en:{category:'Special dossier', title:'Normandy: the day a new front opened in Europe', excerpt:'Planning, military scale and historical impact of the Allied landings.', body:'This entry demonstrates the future editorial page. Final content will come from the database with sources, authorship, review status and image credits.'}
  },
  {
    slug:'vida-nas-trincheiras', war:'ww1', year:1916,
    image:'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Cheshire_Regiment_trench_Somme_1916.jpg/1280px-Cheshire_Regiment_trench_Somme_1916.jpg',
    pt:{category:'Primeira Guerra', title:'A vida nas trincheiras da Frente Ocidental', excerpt:'Condições, rotina, tecnologia e resistência dos soldados durante a guerra de posições.', body:'Página de demonstração baseada no conteúdo do protótipo original.'},
    en:{category:'First World War', title:'Life in the trenches of the Western Front', excerpt:'Conditions, daily life, technology and soldiers’ endurance during trench warfare.', body:'Demo page based on the original prototype content.'}
  },
  {
    slug:'pearl-harbor-entrada-eua', war:'ww2', year:1941,
    image:'https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Pearl_Harbor_1941.jpg/1280px-Pearl_Harbor_1941.jpg',
    pt:{category:'Segunda Guerra', title:'Pearl Harbor e a entrada dos Estados Unidos na guerra', excerpt:'Contexto político e militar de um ataque que alterou o curso global do conflito.', body:'Página de demonstração. Na versão de produção, o artigo terá referências bibliográficas e fontes primárias ou institucionais.'},
    en:{category:'Second World War', title:'Pearl Harbor and the United States entering the war', excerpt:'Political and military context of an attack that changed the global course of the conflict.', body:'Demo page. In production, the article will include bibliographic references and primary or institutional sources.'}
  }
];

export const events = [
  {
    month:12, day:7, year:1941, war:'ww2', related:['pearl-harbor-entrada-eua'],
    pt:{title:'Ataque a Pearl Harbor', summary:'O ataque japonês à base naval dos Estados Unidos no Havaí levou à entrada americana na Segunda Guerra Mundial.'},
    en:{title:'Attack on Pearl Harbor', summary:'Japan’s attack on the U.S. naval base in Hawaii led to America’s entry into the Second World War.'}
  },
  {
    month:12, day:7, year:1917, war:'ww1', related:[],
    pt:{title:'Os Estados Unidos declaram guerra à Áustria-Hungria', summary:'A declaração ampliou formalmente a participação americana contra as Potências Centrais na Primeira Guerra Mundial.'},
    en:{title:'The United States declares war on Austria-Hungary', summary:'The declaration formally expanded American participation against the Central Powers in the First World War.'}
  }
];

export const books = [
  {
    key:'longest-day', year:1959, author:'Cornelius Ryan', url:'#affiliate-link',
    pt:{title:'O Mais Longo dos Dias', note:'Clássico de história oral sobre o Dia D, construído a partir de entrevistas com participantes aliados e alemães.'},
    en:{title:'The Longest Day', note:'A classic oral history of D-Day, built from interviews with Allied and German participants.'}
  }
];
