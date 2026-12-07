export const mapYears={ww1:[1914,1915,1916,1917,1918],ww2:[1939,1940,1941,1942,1943,1944,1945]};

const commonPt={
  ww1:'Primeira Guerra Mundial',
  ww2:'Segunda Guerra Mundial',
  europe:'Europa',
  northAfrica:'Norte da África',
  pacific:'Pacífico',
  westFront:'Frente Ocidental',
  eastFront:'Frente Oriental'
};
const commonEn={
  ww1:'First World War',
  ww2:'Second World War',
  europe:'Europe',
  northAfrica:'North Africa',
  pacific:'Pacific',
  westFront:'Western Front',
  eastFront:'Eastern Front'
};

export const warMapData={
  ww1:{
    pt:{title:'Atlas interativo da Primeira Guerra',subtitle:'Territórios, frentes de batalha e cronologia visual de 1914 a 1918.'},
    en:{title:'Interactive First World War atlas',subtitle:'Territories, battlefronts and a visual chronology from 1914 to 1918.'},
    years:{
      1914:{
        summary:{pt:'A guerra começa após a crise de julho. O conflito se espalha da Europa central à frente ocidental e aos Bálcãs.',en:'War begins after the July Crisis. The conflict spreads from Central Europe to the Western Front and the Balkans.'},
        regions:[
          {id:'western-front',x:300,y:200,w:190,h:150,control:'allies',flag:'Tríplice Entente',flagCode:'🇫🇷 🇬🇧 🇧🇪',flagNote:{pt:'Área disputada entre França, Reino Unido, Bélgica e Alemanha.',en:'Contested zone involving France, Britain, Belgium and Germany.'},label:{pt:'Frente Ocidental',en:'Western Front'}},
          {id:'central-powers-core',x:500,y:180,w:180,h:160,control:'central',flag:'Império Alemão / Áustria-Hungria',flagCode:'⚑',flagNote:{pt:'Núcleo das Potências Centrais.',en:'Core territory of the Central Powers.'},label:{pt:'Potências Centrais',en:'Central Powers'}},
          {id:'eastern-front',x:700,y:150,w:260,h:180,control:'russian-empire',flag:'Império Russo',flagCode:'⚑',flagNote:{pt:'Fronte oriental em rápida mobilização.',en:'Eastern Front rapidly mobilizing.'},label:{pt:'Frente Oriental',en:'Eastern Front'}},
          {id:'balkans',x:620,y:355,w:160,h:90,control:'central',flag:'Império Austro-Húngaro',flagCode:'⚑',flagNote:{pt:'Crise balcânica e guerra contra a Sérvia.',en:'Balkan crisis and war against Serbia.'},label:{pt:'Bálcãs',en:'Balkans'}}
        ],
        battles:[
          {id:'marne',x:420,y:240,theater:'europe',title:{pt:'Primeira Batalha do Marne',en:'First Battle of the Marne'},date:'1914-09',image:'https://upload.wikimedia.org/wikipedia/commons/7/71/French_soldiers_during_Battle_of_the_Marne_1914.jpg',description:{pt:'A ofensiva alemã é contida e a guerra de movimento dá lugar a uma guerra de posições na frente ocidental.',en:'The German offensive is halted and the war of movement gives way to trench warfare on the Western Front.'}},
          {id:'tannenberg',x:760,y:210,theater:'europe',title:{pt:'Tannenberg',en:'Tannenberg'},date:'1914-08',image:'https://upload.wikimedia.org/wikipedia/commons/5/57/Bundesarchiv_Bild_183-R19147%2C_Paul_von_Hindenburg.jpg',description:{pt:'Vitória alemã contra a Rússia na Prússia Oriental.',en:'German victory over Russia in East Prussia.'}},
          {id:'serbia',x:660,y:390,theater:'europe',title:{pt:'Campanha da Sérvia',en:'Serbian campaign'},date:'1914',image:'https://upload.wikimedia.org/wikipedia/commons/1/19/Serbian_Army_retreat_1915.jpg',description:{pt:'Os Bálcãs tornam-se um dos primeiros centros de combate da guerra.',en:'The Balkans become one of the war’s earliest combat zones.'}}
        ]
      },
      1915:{
        summary:{pt:'O conflito se amplia com Gallipoli e as ofensivas no leste; a guerra já mobiliza vários teatros.',en:'The conflict expands with Gallipoli and eastern offensives; multiple theaters are now fully engaged.'},
        regions:[
          {id:'western-front',x:300,y:200,w:190,h:150,control:'contested',flag:'Entente / Alemanha',flagCode:'⚑',flagNote:{pt:'Frente estabilizada em trincheiras.',en:'Front stabilized in trenches.'},label:{pt:'Frente Ocidental',en:'Western Front'}},
          {id:'eastern-front',x:700,y:150,w:260,h:180,control:'central',flag:'Potências Centrais',flagCode:'⚑',flagNote:{pt:'Avanços alemães e austro-húngaros sobre o Império Russo.',en:'German and Austro-Hungarian advances against the Russian Empire.'},label:{pt:'Frente Oriental',en:'Eastern Front'}},
          {id:'ottoman',x:840,y:330,w:180,h:120,control:'ottoman',flag:'Império Otomano',flagCode:'⚑',flagNote:{pt:'O estreito de Dardanelos ganha centralidade.',en:'The Dardanelles become central to the conflict.'},label:{pt:'Império Otomano',en:'Ottoman Empire'}}
        ],
        battles:[
          {id:'gallipoli',x:875,y:350,theater:'europe',title:{pt:'Gallipoli',en:'Gallipoli'},date:'1915-04',image:'https://upload.wikimedia.org/wikipedia/commons/d/d4/Troops_disembark_on_the_beach%2C_25_April_1915.jpg',description:{pt:'Campanha anfíbia dos Aliados nos Dardanelos, com enorme custo humano.',en:'Allied amphibious campaign in the Dardanelles with enormous human cost.'}},
          {id:'ypres',x:360,y:205,theater:'europe',title:{pt:'Segunda Batalha de Ypres',en:'Second Battle of Ypres'},date:'1915-04',image:'https://upload.wikimedia.org/wikipedia/commons/5/50/Ypres_after_gas_attack.jpg',description:{pt:'Famosa pelo uso de gás tóxico em larga escala.',en:'Notorious for the large-scale use of poison gas.'}}
        ]
      },
      1916:{
        summary:{pt:'Verdun e Somme simbolizam a guerra de atrito. No mar, Jutlândia mostra o peso das marinhas.',en:'Verdun and the Somme symbolize attritional warfare. At sea, Jutland shows the weight of naval power.'},
        regions:[
          {id:'western-front',x:300,y:200,w:210,h:150,control:'contested',flag:'Entente / Alemanha',flagCode:'⚑',flagNote:{pt:'Grandes batalhas de desgaste.',en:'Major battles of attrition.'},label:{pt:'Frente Ocidental',en:'Western Front'}},
          {id:'north-sea',x:300,y:90,w:230,h:90,control:'contested',flag:'Mar do Norte',flagCode:'⚓',flagNote:{pt:'Guerra naval entre britânicos e alemães.',en:'Naval war between Britain and Germany.'},label:{pt:'Mar do Norte',en:'North Sea'}},
          {id:'eastern-front',x:700,y:150,w:260,h:180,control:'contested',flag:'Frente Oriental',flagCode:'⚑',flagNote:{pt:'A ofensiva Brusilov pressiona as Potências Centrais.',en:'The Brusilov Offensive pressures the Central Powers.'},label:{pt:'Frente Oriental',en:'Eastern Front'}}
        ],
        battles:[
          {id:'verdun',x:415,y:245,theater:'europe',title:{pt:'Verdun',en:'Verdun'},date:'1916-02',image:'https://upload.wikimedia.org/wikipedia/commons/1/1f/Bataille_de_Verdun_1916.jpg',description:{pt:'Uma das batalhas mais longas e simbólicas da guerra.',en:'One of the longest and most symbolic battles of the war.'}},
          {id:'somme',x:375,y:225,theater:'europe',title:{pt:'Somme',en:'Somme'},date:'1916-07',image:'https://upload.wikimedia.org/wikipedia/commons/f/f0/The_Battle_of_the_Somme%2C_July-november_1916_Q1610.jpg',description:{pt:'A ofensiva britânica e francesa produz perdas imensas.',en:'The British and French offensive causes immense losses.'}},
          {id:'jutland',x:395,y:110,theater:'europe',title:{pt:'Jutlândia',en:'Jutland'},date:'1916-05',image:'https://upload.wikimedia.org/wikipedia/commons/f/f0/HMS_Lion_Battlecruiser.jpg',description:{pt:'Maior batalha naval da guerra.',en:'The largest naval battle of the war.'}}
        ]
      },
      1917:{
        summary:{pt:'Revoluções na Rússia e entrada dos Estados Unidos alteram o equilíbrio global do conflito.',en:'Revolutions in Russia and the entry of the United States alter the global balance of the war.'},
        regions:[
          {id:'western-front',x:300,y:200,w:210,h:150,control:'contested',flag:'Entente / Alemanha',flagCode:'⚑',flagNote:{pt:'A guerra continua sem solução rápida no oeste.',en:'War continues without a quick solution in the west.'},label:{pt:'Frente Ocidental',en:'Western Front'}},
          {id:'russia',x:700,y:150,w:260,h:180,control:'russian-revolution',flag:'Rússia em revolução',flagCode:'⚑',flagNote:{pt:'As revoluções de 1917 abalam o front oriental.',en:'The 1917 revolutions shake the Eastern Front.'},label:{pt:'Rússia',en:'Russia'}},
          {id:'usa',x:90,y:180,w:160,h:140,control:'usa',flag:'Estados Unidos',flagCode:'🇺🇸',flagNote:{pt:'Entrada americana fortalece a Entente.',en:'American entry strengthens the Entente.'},label:{pt:'Estados Unidos',en:'United States'}}
        ],
        battles:[
          {id:'passchendaele',x:350,y:200,theater:'europe',title:{pt:'Passchendaele',en:'Passchendaele'},date:'1917-07',image:'https://upload.wikimedia.org/wikipedia/commons/8/8d/Bundesarchiv_Bild_183-R28866%2C_Passchendaele.jpg',description:{pt:'A lama e o desgaste tornam-se marcas da frente ocidental.',en:'Mud and attrition become hallmarks of the Western Front.'}},
          {id:'caporetto',x:575,y:350,theater:'europe',title:{pt:'Caporetto',en:'Caporetto'},date:'1917-10',image:'https://upload.wikimedia.org/wikipedia/commons/5/5b/Battle_of_Caporetto.jpg',description:{pt:'Vitória austro-germânica sobre a Itália.',en:'Austro-German victory over Italy.'}}
        ]
      },
      1918:{
        summary:{pt:'A guerra termina com as ofensivas finais, a exaustão das Potências Centrais e o armistício de novembro.',en:'The war ends with the final offensives, the exhaustion of the Central Powers and the November armistice.'},
        regions:[
          {id:'western-front',x:300,y:200,w:210,h:150,control:'allies',flag:'Entente',flagCode:'⚑',flagNote:{pt:'Contraofensivas aliadas ganham força.',en:'Allied counteroffensives gain momentum.'},label:{pt:'Frente Ocidental',en:'Western Front'}},
          {id:'germany',x:500,y:180,w:180,h:160,control:'unstable',flag:'Império Alemão',flagCode:'⚑',flagNote:{pt:'O colapso militar e político acelera o fim da guerra.',en:'Military and political collapse accelerate the end of the war.'},label:{pt:'Alemanha',en:'Germany'}},
          {id:'central-europe',x:650,y:250,w:200,h:160,control:'breaking',flag:'Áustria-Hungria',flagCode:'⚑',flagNote:{pt:'O império se fragmenta no fim do conflito.',en:'The empire fractures at the end of the conflict.'},label:{pt:'Europa Central',en:'Central Europe'}}
        ],
        battles:[
          {id:'spring-offensive',x:385,y:225,theater:'europe',title:{pt:'Ofensiva da Primavera',en:'Spring Offensive'},date:'1918-03',image:'https://upload.wikimedia.org/wikipedia/commons/0/0d/German_spring_offensive_1918.jpg',description:{pt:'Última grande tentativa alemã antes da reversão final.',en:'Germany’s final major attempt before the ultimate reversal.'}},
          {id:'armistice',x:530,y:225,theater:'europe',title:{pt:'Armistício de 11 de novembro',en:'Armistice of 11 November'},date:'1918-11-11',image:'https://upload.wikimedia.org/wikipedia/commons/1/11/Foch_train.jpg',description:{pt:'O armistício encerra os combates na frente ocidental.',en:'The armistice ends fighting on the Western Front.'}}
        ]
      }
    }
  },
  ww2:{
    pt:{title:'Atlas interativo da Segunda Guerra',subtitle:'Europa, Norte da África e Pacífico com marcos militares e mudanças territoriais de 1939 a 1945.'},
    en:{title:'Interactive Second World War atlas',subtitle:'Europe, North Africa and the Pacific with military milestones and territorial change from 1939 to 1945.'},
    years:{
      1939:{
        summary:{pt:'A invasão da Polônia desencadeia a guerra europeia. A Alemanha amplia rapidamente sua área de controle na Europa central.',en:'The invasion of Poland triggers the European war. Germany rapidly expands its control in Central Europe.'},
        regions:[
          {id:'germany-expansion',x:470,y:170,w:220,h:170,control:'axis',flag:'Alemanha nazista',flagCode:'⚑',flagNote:{pt:'Representação histórica do regime que dominava o território em 1939.',en:'Historical representation of the regime controlling the territory in 1939.'},label:{pt:'Expansão alemã',en:'German expansion'}},
          {id:'poland',x:650,y:190,w:120,h:110,control:'occupied',flag:'Polônia ocupada',flagCode:'⚑',flagNote:{pt:'A campanha de setembro divide o território entre Alemanha e União Soviética.',en:'The September campaign divides the territory between Germany and the Soviet Union.'},label:{pt:'Polônia',en:'Poland'}},
          {id:'western-allies',x:270,y:165,w:180,h:185,control:'allies',flag:'França / Reino Unido',flagCode:'🇫🇷 🇬🇧',flagNote:{pt:'As potências ocidentais declaram guerra à Alemanha.',en:'Western powers declare war on Germany.'},label:{pt:'Aliados ocidentais',en:'Western Allies'}},
          {id:'ussr',x:780,y:110,w:270,h:220,control:'ussr',flag:'União Soviética',flagCode:'⚑',flagNote:{pt:'A União Soviética amplia influência no leste europeu.',en:'The Soviet Union expands influence in eastern Europe.'},label:{pt:'União Soviética',en:'Soviet Union'}}
        ],
        battles:[
          {id:'warsaw',x:690,y:235,theater:'europe',title:{pt:'Cerco de Varsóvia',en:'Siege of Warsaw'},date:'1939-09',image:'https://upload.wikimedia.org/wikipedia/commons/2/24/Plac_Zamkowy_podczas_obl%C4%99%C5%BCenia_Warszawy_1939.jpg',description:{pt:'A capital polonesa sofre bombardeios e combate urbano durante a invasão.',en:'The Polish capital suffers bombardment and urban combat during the invasion.'}},
          {id:'atlantic-opening',x:200,y:220,theater:'europe',title:{pt:'Primeiros combates no Atlântico',en:'Opening actions in the Atlantic'},date:'1939',image:'https://upload.wikimedia.org/wikipedia/commons/4/47/HMS_Royal_Oak.jpg',description:{pt:'A guerra naval começa a afetar rotas e comboios no Atlântico.',en:'Naval warfare begins to affect routes and convoys in the Atlantic.'}}
        ],
        units:[
          {id:'panzers',icon:'🛡️',x:610,y:220,label:{pt:'Panzer',en:'Panzers'}},
          {id:'infantry',icon:'🪖',x:340,y:260,label:{pt:'Forças aliadas',en:'Allied forces'}}
        ]
      },
      1940:{
        summary:{pt:'A Alemanha domina grande parte da Europa ocidental; a França cai e o Reino Unido resiste.',en:'Germany dominates much of Western Europe; France falls and Britain resists.'},
        regions:[
          {id:'france-occupied',x:340,y:210,w:180,h:135,control:'axis',flag:'França ocupada',flagCode:'⚑',flagNote:{pt:'O norte e o litoral francês ficam sob ocupação alemã.',en:'Northern and coastal France come under German occupation.'},label:{pt:'França ocupada',en:'Occupied France'}},
          {id:'britain',x:250,y:140,w:90,h:120,control:'allies',flag:'Reino Unido',flagCode:'🇬🇧',flagNote:{pt:'A Batalha da Grã-Bretanha impede uma invasão imediata.',en:'The Battle of Britain prevents an immediate invasion.'},label:{pt:'Reino Unido',en:'United Kingdom'}},
          {id:'axis-core',x:470,y:160,w:230,h:180,control:'axis',flag:'Alemanha / Itália',flagCode:'⚑',flagNote:{pt:'O Eixo consolida domínio continental.',en:'The Axis consolidates continental control.'},label:{pt:'Eixo europeu',en:'European Axis'}},
          {id:'north-africa',x:480,y:410,w:260,h:95,control:'contested',flag:'Líbia italiana / Egito britânico',flagCode:'⚑',flagNote:{pt:'O Norte da África se torna frente ativa.',en:'North Africa becomes an active front.'},label:{pt:'Norte da África',en:'North Africa'}}
        ],
        battles:[
          {id:'dunkirk',x:355,y:205,theater:'europe',title:{pt:'Dunquerque',en:'Dunkirk'},date:'1940-05',image:'https://upload.wikimedia.org/wikipedia/commons/f/f3/The_British_Army_in_the_UK-_Evacuation_From_Dunkirk%2C_May-June_1940_H1620.jpg',description:{pt:'A evacuação salva grande número de soldados aliados.',en:'The evacuation saves a large number of Allied soldiers.'}},
          {id:'britain',x:285,y:150,theater:'europe',title:{pt:'Batalha da Grã-Bretanha',en:'Battle of Britain'},date:'1940-07',image:'https://upload.wikimedia.org/wikipedia/commons/0/0b/Spitfire_I_X4474.jpg',description:{pt:'A RAF resiste à ofensiva aérea alemã.',en:'The RAF withstands the German air offensive.'}}
        ],
        units:[{id:'air',icon:'✈️',x:300,y:125,label:{pt:'RAF',en:'RAF'}},{id:'afrika',icon:'🚛',x:585,y:445,label:{pt:'Frente do deserto',en:'Desert front'}}]
      },
      1941:{
        summary:{pt:'A guerra se torna verdadeiramente mundial com Barbarossa e Pearl Harbor. O Pacífico entra em destaque.',en:'The war becomes fully global with Barbarossa and Pearl Harbor. The Pacific comes to the fore.'},
        regions:[
          {id:'europe-axis',x:420,y:150,w:300,h:210,control:'axis',flag:'Alemanha nazista',flagCode:'⚑',flagNote:{pt:'O Eixo atinge sua maior extensão na Europa.',en:'The Axis reaches its widest extent in Europe.'},label:{pt:'Máxima expansão do Eixo',en:'Axis high tide'}},
          {id:'ussr',x:770,y:110,w:280,h:220,control:'ussr',flag:'União Soviética',flagCode:'⚑',flagNote:{pt:'A Operação Barbarossa abre o maior teatro terrestre da guerra.',en:'Operation Barbarossa opens the largest land theater of the war.'},label:{pt:'União Soviética',en:'Soviet Union'}},
          {id:'pacific-japan',x:1100,y:160,w:220,h:170,control:'japan',flag:'Império do Japão',flagCode:'⚑',flagNote:{pt:'O Japão amplia controle pelo Pacífico ocidental e sudeste asiático.',en:'Japan expands control across the western Pacific and Southeast Asia.'},label:{pt:'Expansão japonesa',en:'Japanese expansion'}},
          {id:'usa',x:30,y:170,w:170,h:150,control:'usa',flag:'Estados Unidos',flagCode:'🇺🇸',flagNote:{pt:'Os Estados Unidos entram na guerra após Pearl Harbor.',en:'The United States enters the war after Pearl Harbor.'},label:{pt:'Estados Unidos',en:'United States'}}
        ],
        battles:[
          {id:'barbarossa',x:840,y:185,theater:'eastFront',title:{pt:'Operação Barbarossa',en:'Operation Barbarossa'},date:'1941-06',image:'https://upload.wikimedia.org/wikipedia/commons/4/4f/Bundesarchiv_Bild_101I-135-0628-23%2C_Russland%2C_Vormarsch_bei_Elchna.jpg',description:{pt:'A invasão alemã da União Soviética abre uma nova fase decisiva.',en:'The German invasion of the Soviet Union opens a decisive new phase.'}},
          {id:'pearl-harbor',x:180,y:250,theater:'pacific',title:{pt:'Pearl Harbor',en:'Pearl Harbor'},date:'1941-12-07',image:'https://upload.wikimedia.org/wikipedia/commons/b/ba/USS_Arizona_%28BB-39%29_burning_at_Pearl_Harbor_1941.jpg',description:{pt:'O ataque japonês leva os Estados Unidos à guerra.',en:'The Japanese attack brings the United States into the war.'}},
          {id:'moscow',x:865,y:170,theater:'eastFront',title:{pt:'Batalha de Moscou',en:'Battle of Moscow'},date:'1941-10',image:'https://upload.wikimedia.org/wikipedia/commons/3/3b/Soviet_troops_in_battle_of_moscow.jpg',description:{pt:'A ofensiva alemã é contida diante da capital soviética.',en:'The German offensive is halted before the Soviet capital.'}}
        ],
        units:[{id:'fleet',icon:'🚢',x:235,y:260,label:{pt:'Frota do Pacífico',en:'Pacific Fleet'}},{id:'tanks',icon:'🛡️',x:785,y:210,label:{pt:'Blindados',en:'Armour'}}]
      },
      1942:{
        summary:{pt:'O ano marca o auge da expansão do Eixo, mas também as primeiras grandes viradas em Midway, El Alamein e Stalingrado.',en:'The year marks the height of Axis expansion but also the first major turning points at Midway, El Alamein and Stalingrad.'},
        regions:[
          {id:'east-front',x:720,y:120,w:320,h:230,control:'contested',flag:'Eixo / URSS',flagCode:'⚑',flagNote:{pt:'A frente oriental concentra batalhas decisivas.',en:'The Eastern Front concentrates decisive battles.'},label:{pt:'Frente Oriental',en:'Eastern Front'}},
          {id:'north-africa',x:480,y:410,w:260,h:95,control:'contested',flag:'Eixo / Aliados',flagCode:'⚑',flagNote:{pt:'A guerra do deserto chega ao clímax.',en:'Desert war reaches its climax.'},label:{pt:'Norte da África',en:'North Africa'}},
          {id:'pacific-japan',x:1040,y:130,w:300,h:220,control:'contested',flag:'Japão / EUA',flagCode:'⚑',flagNote:{pt:'O Pacífico muda após Midway.',en:'The Pacific shifts after Midway.'},label:{pt:'Pacífico',en:'Pacific'}}
        ],
        battles:[
          {id:'midway',x:1185,y:235,theater:'pacific',title:{pt:'Midway',en:'Midway'},date:'1942-06',image:'https://upload.wikimedia.org/wikipedia/commons/2/23/USS_Yorktown_%28CV-5%29_underway_at_Midway_1942.jpg',description:{pt:'Vitória americana que altera o equilíbrio no Pacífico.',en:'An American victory that alters the balance in the Pacific.'}},
          {id:'stalingrad',x:920,y:245,theater:'eastFront',title:{pt:'Stalingrado',en:'Stalingrad'},date:'1942-08',image:'https://upload.wikimedia.org/wikipedia/commons/b/b2/Stalingrad_aftermath.jpg',description:{pt:'Batalha decisiva na União Soviética.',en:'A decisive battle in the Soviet Union.'}},
          {id:'el-alamein',x:660,y:435,theater:'northAfrica',title:{pt:'El Alamein',en:'El Alamein'},date:'1942-10',image:'https://upload.wikimedia.org/wikipedia/commons/d/dd/British_tanks_El_Alamein.jpg',description:{pt:'A derrota do Eixo ajuda a inverter a guerra no Norte da África.',en:'Axis defeat helps turn the war in North Africa.'}}
        ],
        units:[{id:'carrier',icon:'🚢',x:1120,y:225,label:{pt:'Porta-aviões',en:'Carriers'}},{id:'desert',icon:'🪖',x:620,y:447,label:{pt:'8º Exército',en:'Eighth Army'}}]
      },
      1943:{
        summary:{pt:'O Eixo recua em várias frentes: Stalingrado termina, a Sicília é invadida e a Itália muda de lado.',en:'The Axis retreats on multiple fronts: Stalingrad ends, Sicily is invaded and Italy changes sides.'},
        regions:[
          {id:'italy',x:540,y:300,w:80,h:150,control:'contested',flag:'Itália em mudança',flagCode:'⚑',flagNote:{pt:'A queda de Mussolini e a campanha italiana redefinem o Mediterrâneo.',en:'Mussolini’s fall and the Italian campaign reshape the Mediterranean.'},label:{pt:'Itália',en:'Italy'}},
          {id:'east-front',x:720,y:120,w:320,h:230,control:'ussr',flag:'Contraofensiva soviética',flagCode:'⚑',flagNote:{pt:'A União Soviética assume a iniciativa estratégica.',en:'The Soviet Union takes the strategic initiative.'},label:{pt:'Frente Oriental',en:'Eastern Front'}},
          {id:'pacific',x:1040,y:130,w:300,h:220,control:'allies',flag:'Ofensiva aliada',flagCode:'⚑',flagNote:{pt:'Campanhas insulares começam a reduzir o império japonês.',en:'Island campaigns begin reducing the Japanese empire.'},label:{pt:'Pacífico',en:'Pacific'}}
        ],
        battles:[
          {id:'sicily',x:575,y:390,theater:'europe',title:{pt:'Invasão da Sicília',en:'Invasion of Sicily'},date:'1943-07',image:'https://upload.wikimedia.org/wikipedia/commons/3/3f/Gela_Sicily_1943.jpg',description:{pt:'A campanha abre caminho para a queda de Mussolini.',en:'The campaign paves the way for Mussolini’s fall.'}},
          {id:'kursk',x:875,y:195,theater:'eastFront',title:{pt:'Kursk',en:'Kursk'},date:'1943-07',image:'https://upload.wikimedia.org/wikipedia/commons/c/cf/Kursk_battle.jpg',description:{pt:'Grande batalha blindada, marcando a perda da iniciativa alemã.',en:'A great armored battle marking the loss of German initiative.'}},
          {id:'guadalcanal',x:1230,y:265,theater:'pacific',title:{pt:'Guadalcanal',en:'Guadalcanal'},date:'1943-02',image:'https://upload.wikimedia.org/wikipedia/commons/7/7b/Marines_resting_Guadalcanal.jpg',description:{pt:'O desgaste japonês acelera a virada no Pacífico.',en:'Japanese attrition accelerates the turn in the Pacific.'}}
        ],
        units:[{id:'allied-ships',icon:'🚢',x:1175,y:260,label:{pt:'Esquadras aliadas',en:'Allied fleets'}},{id:'soviet-tank',icon:'🛡️',x:835,y:205,label:{pt:'Blindados soviéticos',en:'Soviet armour'}}]
      },
      1944:{
        summary:{pt:'O ano das grandes ofensivas aliadas: Normandia, Bagration, libertação de Paris e recuo japonês no Pacífico.',en:'The year of great Allied offensives: Normandy, Bagration, the liberation of Paris and Japanese retreat in the Pacific.'},
        regions:[
          {id:'france-liberation',x:335,y:205,w:200,h:150,control:'allies',flag:'França libertada em avanço',flagCode:'🇫🇷',flagNote:{pt:'O controle alemão começa a recuar no oeste.',en:'German control begins to recede in the west.'},label:{pt:'França em libertação',en:'France under liberation'}},
          {id:'eastern-liberation',x:700,y:120,w:340,h:230,control:'ussr',flag:'Avanço soviético',flagCode:'⚑',flagNote:{pt:'A Operação Bagration desfaz grande parte do dispositivo alemão.',en:'Operation Bagration dismantles much of the German position.'},label:{pt:'Avanço soviético',en:'Soviet advance'}},
          {id:'pacific',x:1040,y:130,w:300,h:220,control:'allies',flag:'Contraofensiva aliada',flagCode:'⚑',flagNote:{pt:'Os Aliados se aproximam das Filipinas e das ilhas centrais do Pacífico.',en:'The Allies approach the Philippines and the central Pacific islands.'},label:{pt:'Pacífico',en:'Pacific'}}
        ],
        battles:[
          {id:'normandy',x:365,y:235,theater:'europe',title:{pt:'Dia D e Normandia',en:'D-Day and Normandy'},date:'1944-06-06',image:'https://upload.wikimedia.org/wikipedia/commons/a/a5/Into_the_Jaws_of_Death_23-0455M_edit.jpg',description:{pt:'A abertura da frente ocidental acelera a libertação da França.',en:'The opening of the Western Front accelerates the liberation of France.'}},
          {id:'bagration',x:800,y:210,theater:'eastFront',title:{pt:'Operação Bagration',en:'Operation Bagration'},date:'1944-06',image:'https://upload.wikimedia.org/wikipedia/commons/4/47/Belorussian_front_1944.jpg',description:{pt:'Grande ofensiva soviética na Bielorrússia.',en:'Major Soviet offensive in Belarus.'}},
          {id:'leyte',x:1270,y:250,theater:'pacific',title:{pt:'Golfo de Leyte',en:'Leyte Gulf'},date:'1944-10',image:'https://upload.wikimedia.org/wikipedia/commons/0/0d/Battle_of_Leyte_Gulf.jpg',description:{pt:'Uma das maiores batalhas navais da história.',en:'One of the largest naval battles in history.'}}
        ],
        units:[{id:'landing',icon:'🪖',x:378,y:253,label:{pt:'Desembarques',en:'Landings'}},{id:'fleet-pacific',icon:'🚢',x:1240,y:255,label:{pt:'Frotas no Pacífico',en:'Pacific fleets'}}]
      },
      1945:{
        summary:{pt:'O Eixo desmorona. A guerra termina na Europa em maio e no Pacífico em setembro.',en:'The Axis collapses. War ends in Europe in May and in the Pacific in September.'},
        regions:[
          {id:'germany-collapse',x:440,y:160,w:250,h:190,control:'allies',flag:'Alemanha derrotada',flagCode:'⚑',flagNote:{pt:'O território alemão é cercado e ocupado pelos Aliados.',en:'German territory is surrounded and occupied by the Allies.'},label:{pt:'Alemanha derrotada',en:'Defeated Germany'}},
          {id:'eastern-europe',x:700,y:120,w:340,h:230,control:'ussr',flag:'URSS',flagCode:'⚑',flagNote:{pt:'O Exército Vermelho ocupa grande parte da Europa oriental.',en:'The Red Army occupies much of Eastern Europe.'},label:{pt:'Europa Oriental',en:'Eastern Europe'}},
          {id:'japan-home',x:1160,y:150,w:120,h:120,control:'japan',flag:'Japão',flagCode:'⚑',flagNote:{pt:'O território japonês enfrenta bombardeios e isolamento.',en:'Japanese territory faces bombardment and isolation.'},label:{pt:'Japão',en:'Japan'}},
          {id:'pacific',x:1030,y:130,w:300,h:220,control:'allies',flag:'Aliados',flagCode:'⚑',flagNote:{pt:'O domínio aliado no mar e no ar decide a campanha.',en:'Allied dominance at sea and in the air decides the campaign.'},label:{pt:'Pacífico',en:'Pacific'}}
        ],
        battles:[
          {id:'berlin',x:575,y:185,theater:'europe',title:{pt:'Batalha de Berlim',en:'Battle of Berlin'},date:'1945-04',image:'https://upload.wikimedia.org/wikipedia/commons/9/93/Raising_a_flag_over_the_Reichstag_-_Restoration.jpg',description:{pt:'Combate final na capital alemã.',en:'Final combat in the German capital.'}},
          {id:'iwo-jima',x:1200,y:210,theater:'pacific',title:{pt:'Iwo Jima',en:'Iwo Jima'},date:'1945-02',image:'https://upload.wikimedia.org/wikipedia/commons/1/10/Raising_the_Flag_on_Iwo_Jima%2C_larger_-_edit1.jpg',description:{pt:'Batalha duríssima que aproxima os Aliados do arquipélago japonês.',en:'A brutal battle that brings the Allies closer to the Japanese home islands.'}},
          {id:'okinawa',x:1235,y:190,theater:'pacific',title:{pt:'Okinawa',en:'Okinawa'},date:'1945-04',image:'https://upload.wikimedia.org/wikipedia/commons/2/21/USMC_Okinawa.jpg',description:{pt:'Uma das campanhas mais sangrentas do Pacífico.',en:'One of the bloodiest campaigns in the Pacific.'}},
          {id:'surrender',x:1170,y:300,theater:'pacific',title:{pt:'Rendição japonesa',en:'Japanese surrender'},date:'1945-09-02',image:'https://upload.wikimedia.org/wikipedia/commons/2/27/Surrender_of_Japan_-_USS_Missouri.jpg',description:{pt:'A assinatura a bordo do USS Missouri encerra formalmente a guerra.',en:'The signing aboard USS Missouri formally ends the war.'}}
        ],
        units:[{id:'red-army',icon:'🪖',x:650,y:175,label:{pt:'Exército Vermelho',en:'Red Army'}},{id:'fleet',icon:'🚢',x:1185,y:280,label:{pt:'Aliados no Pacífico',en:'Allies in the Pacific'}}]
      }
    }
  }
};

export const historicalFlagLegend={
  pt:'As bandeiras e marcas territoriais têm função didática e representam regimes e forças dominantes do período, sem qualquer endosso ideológico.',
  en:'Flags and territorial marks are used for educational purposes to represent dominant wartime regimes and forces, without ideological endorsement.'
};
