/* =====================================================================
 * 0. CONFIGURAÇÃO FIREBASE PARA DEPLOY NA VERCEL (STANDALONE)
 * Quando subir na Vercel com seu próprio projeto Firebase, preencha os
 * campos abaixo. Se deixar vazio, o app usa automaticamente a config
 * do ambiente (se existir) ou funciona em Modo Local (localStorage).
 * ===================================================================== */
const STANDALONE_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
};

/* =====================================================================
 * 1. IMAGENS DOS PERSONAGENS (CONFIGURE AQUI)
 * Cole uma URL ou caminho local (ex.: "./imagens/mago-1.png") entre as
 * aspas de cada chave abaixo. Deixe vazio ("") para usar o placeholder.
 * ===================================================================== */
const CHARACTER_IMAGES = {
  // Bárbaro
  "barbaro-1": "", // Dvorak — O Lenador do Brejo
  "barbaro-2": "", // Olga — Quebra-Geada
  "barbaro-3": "", // Branko — Cinza-de-Ferro

  // Bardo
  "bardo-1": "", // Milena — Voz-de-Veludo
  "bardo-2": "", // Teodor — Viola-Sombria
  "bardo-3": "", // Janos — Da Taverna Queimada

  // Bruxo
  "bruxo-1": "", // Morian — Do Poço Seco
  "bruxo-2": "", // Catarina — Pacto-de-Cinzas
  "bruxo-3": "", // Viktor — Mão-de-Corvo

  // Clérigo (PDF Taverna Caneca Furada)
  "clerigo-1": "", // Euphemia Greenbottle — Ficha #489 (ela/dela)
  "clerigo-2": "", // Barendd Holderhek — Ficha #515 (ele/dele)
  "clerigo-3": "", // Enialis Meliamne — Ficha #463 (elu/delu)

  // Druida
  "druida-1": "", // Bóris — Raiz-Torta
  "druida-2": "", // Nadja — Da Serra Fria
  "druida-3": "", // Casimir — Musgo-Velho

  // Feiticeiro
  "feiticeiro-1": "", // Ignácio — Sangue-de-Brasa
  "feiticeiro-2": "", // Sofia — Neblina-Alva
  "feiticeiro-3": "", // Emil — Tempestade-Muda

  // Guerreiro (PDF Taverna Caneca Furada)
  "guerreiro-1": "", // Seraphina Falone — Ficha #469 (ela/dela)
  "guerreiro-2": "", // Evendur Evenwood — Ficha #480 (ele/dele)
  "guerreiro-3": "", // Geth Galanodel — Ficha #465 (elu/delu)

  // Ladino (PDF Taverna Caneca Furada)
  "ladino-1": "", // Meriele Amastacia — Ficha #501 (ela/dela)
  "ladino-2": "", // Thoradin Ungart — Ficha #492 (ele/dele)
  "ladino-3": "", // Rowan Evenwood — Ficha #452 (elu/delu)

  // Mago (PDF Taverna Caneca Furada)
  "mago-1": "", // Jhessail Greycastle — Ficha #488 (ela/dela)
  "mago-2": "", // Ander Liadon — Ficha #478 (ele/dele)
  "mago-3": "", // Dagnal Brushgather — Ficha #494 (elu/delu)

  // Monge
  "monge-1": "", // Tadeu — Punho-Mudo
  "monge-2": "", // Zofia — Do Claustro Alto
  "monge-3": "", // Marek — Pedra-Fria

  // Paladino
  "paladino-1": "", // Dama Isolda — Da Aurora
  "paladino-2": "", // Godfrey — Juramento-Pálido
  "paladino-3": "", // Estêvão — Cruz-de-Ferro

  // Patrulheiro
  "patrulheiro-1": "", // Lúcia — Rastro-de-Lobo
  "patrulheiro-2": "", // Gregor — Do Pinhal Negro
  "patrulheiro-3": "", // Tomás — Arco-de-Teixo
};

/* =====================================================================
 * 2. CLASSES E 36 PERSONAGENS (CENTRALIZADOS EM CLASSES_DATA)
 * ===================================================================== */
const CLASSES_DATA = [
  {
    id: 'barbaro', roman: 'I', name: 'Bárbaro', role: 'Linha de Frente',
    primaryStats: ['FOR', 'CON'],
    description: 'Combatente movido pela fúria primal. Suporta ferimentos terríveis e esmaga o inimigo antes que o pavor o alcance.',
    characters: [
      { id: 'barbaro-1', name: 'Dvorak', epithet: 'O Lenador do Brejo', quote: 'A névoa engole o som do aço, mas nunca o peso do meu machado.', stats: { FOR: 15, DES: 12, CON: 14, INT: 8, SAB: 13, CAR: 10 } },
      { id: 'barbaro-2', name: 'Olga', epithet: 'Quebra-Geada', quote: 'Passei sete invernos sob o vento uivante; não temo o silêncio daqui.', stats: { FOR: 14, DES: 13, CON: 15, INT: 8, SAB: 12, CAR: 10 } },
      { id: 'barbaro-3', name: 'Branko', epithet: 'Cinza-de-Ferro', quote: 'Quando o sangue ferve, nem os mortos ousam ficar no caminho.', stats: { FOR: 15, DES: 13, CON: 14, INT: 10, SAB: 12, CAR: 8 } },
    ],
  },
  {
    id: 'bardo', roman: 'II', name: 'Bardo', role: 'Suporte',
    primaryStats: ['CAR', 'DES'],
    description: 'Cronista e músico cuja voz mantém acesa a última chama de esperança em terras onde poucos se atrevem a cantar.',
    characters: [
      { id: 'bardo-1', name: 'Milena', epithet: 'Voz-de-Veludo', quote: 'Enquanto houver uma canção inteira, a noite ainda não venceu.', stats: { FOR: 8, DES: 14, CON: 12, INT: 13, SAB: 10, CAR: 15 } },
      { id: 'bardo-2', name: 'Teodor', epithet: 'Viola-Sombria', quote: 'Minhas cordas lembram os nomes que Baróvia tentou apagar.', stats: { FOR: 10, DES: 13, CON: 12, INT: 14, SAB: 8, CAR: 15 } },
      { id: 'bardo-3', name: 'Janos', epithet: 'Da Taverna Queimada', quote: 'A melhor saída de uma cripta ainda é uma boa mentira.', stats: { FOR: 8, DES: 15, CON: 12, INT: 10, SAB: 13, CAR: 14 } },
    ],
  },
  {
    id: 'bruxo', roman: 'III', name: 'Bruxo', role: 'Conjurador',
    primaryStats: ['CAR', 'CON'],
    description: 'Alma ligada a um pacto antigo e silencioso. Empunha poderes sombrios cobrados por entidades além das brumas.',
    characters: [
      { id: 'bruxo-1', name: 'Morian', epithet: 'Do Poço Seco', quote: 'Sussurrei minha dívida ao abismo, e ele me emprestou a própria sombra.', stats: { FOR: 8, DES: 13, CON: 14, INT: 12, SAB: 10, CAR: 15 } },
      { id: 'bruxo-2', name: 'Catarina', epithet: 'Pacto-de-Cinzas', quote: 'Não escolhi a voz que me responde à noite, mas sei quando chamá-la.', stats: { FOR: 8, DES: 12, CON: 15, INT: 13, SAB: 10, CAR: 14 } },
      { id: 'bruxo-3', name: 'Viktor', epithet: 'Mão-de-Corvo', quote: 'Toda vela acesa projeta uma sombra mais velha do que a chama.', stats: { FOR: 10, DES: 13, CON: 14, INT: 12, SAB: 8, CAR: 15 } },
    ],
  },
  {
    id: 'clerigo', roman: 'IV', name: 'Clérigo', role: 'Suporte',
    primaryStats: ['SAB', 'CON'],
    description: 'Servo da fé que sustenta os feridos e ergue o símbolo sagrado contra o desespero e os mortos-vivos.',
    characters: [
      {
        id: 'clerigo-1',
        name: 'Euphemia Greenbottle',
        epithet: 'Clériga de Chauntea · ex-Soldado (Oficial)',
        pronouns: 'ela/dela',
        isNeutral: false,
        sheetRef: 'Ficha #489',
        race: 'Halfling (Robusto)',
        hp: 10,
        background: 'ex-Soldado (Oficial)',
        quote: 'Pelo bem maior e pelos meus irmãos de armas, ninguém fica para trás.',
        stats: { FOR: 14, DES: 8, CON: 14, INT: 13, SAB: 16, CAR: 13 },
        details: {
          skills: 'Atletismo, História, Intuição, Intimidação',
          tools: 'Jogo dos três dragões, Veículos (Terrestres)',
          languages: 'Comum, Halfling',
          spells: 'Truques: luz, resistência, chama sagrada. Preparadas: bênção, curar ferimentos, detectar magia, palavra curativa, infligir ferimentos, escudo da fé.',
          equipment: 'Maça, cota de malhas, lança, pacote do sacerdote, escudo, símbolo sagrado (amuleto), insígnia de patente, troféu de inimigo caído, baralho de cartas, roupas comuns, algibeira, t44, 10 po.',
          personality: 'Traços: otimista, reservada · Ideal: bem maior · Vínculo: irmãos de armas · Defeito: julgadora.',
        },
      },
      {
        id: 'clerigo-2',
        name: 'Barendd Holderhek',
        epithet: 'Clérigo de Demeter · ex-Sábio (Bibliotecário)',
        pronouns: 'ele/dele',
        isNeutral: false,
        sheetRef: 'Ficha #515',
        race: 'Anão (Montanha)',
        hp: 10,
        background: 'ex-Sábio (Bibliotecário)',
        quote: 'Não julgo promessas, julgo ações — e protejo este texto com o meu martelo.',
        stats: { FOR: 16, DES: 7, CON: 15, INT: 9, SAB: 17, CAR: 13 },
        details: {
          skills: 'Arcanismo, História, Intuição, Religião',
          tools: '—',
          languages: 'Comum, Anão, Gnomo, Orc',
          spells: 'Truques: luz, chama sagrada, taumaturgia. Preparadas: bênção, comando, curar ferimentos, palavra curativa, santuário, escudo da fé.',
          equipment: 'Martelo de guerra, cota de malhas, azagaia, pacote do explorador, escudo, símbolo sagrado (emblema), tinta escura, pena, faca pequena, carta de colega morto, roupas comuns, algibeira, t71, 10 po.',
          personality: 'Traços: julga pelas ações, mente aberta · Ideal: crescimento pessoal · Vínculo: protetor de texto · Defeito: estuda demônios.',
        },
      },
      {
        id: 'clerigo-3',
        name: 'Enialis Meliamne',
        epithet: 'Clérigue de Lathander · ex-Soldade (Infantaria)',
        pronouns: 'elu/delu',
        isNeutral: true,
        sheetRef: 'Ficha #463',
        race: 'Elfe (Floresta)',
        hp: 10,
        background: 'ex-Soldade (Infantaria)',
        quote: 'Mantenho a fé na lógica e na aurora: enquanto eu estiver de pé, não abandono ninguém.',
        stats: { FOR: 15, DES: 10, CON: 15, INT: 6, SAB: 17, CAR: 15 },
        details: {
          skills: 'Atletismo, Intuição, Intimidação, Medicina, Percepção',
          tools: 'Xadrez do Dragão, Veículos (Terrestres)',
          languages: 'Comum, Élfico',
          spells: 'Truques: luz, resistência, estabilizar. Preparadas: bênção, comando, curar ferimentos, palavra curativa, infligir ferimentos, escudo da fé.',
          equipment: 'Maça, cota de malhas, azagaia, pacote do explorador, escudo, símbolo sagrado (emblema), insígnia de patente, troféu de inimigo caído, dados de osso, roupas comuns, algibeira, t8, 10 po.',
          personality: 'Traços: confiante, fala com palavras polissilábicas · Ideal: lógica · Vínculo: não abandona aliados · Defeito: pensamento inflexível. (Adaptade para gênero neutro.)',
        },
      },
    ],
  },
  {
    id: 'druida', roman: 'V', name: 'Druida', role: 'Suporte',
    primaryStats: ['SAB', 'CON'],
    description: 'Guardião das matas antigas capaz de ouvir o lamento das árvores e assumir a forma das feras selvagens.',
    characters: [
      { id: 'druida-1', name: 'Bóris', epithet: 'Raiz-Torta', quote: 'Até os pinheiros mortos de Svalich ainda guardam memória.', stats: { FOR: 10, DES: 12, CON: 14, INT: 13, SAB: 15, CAR: 8 } },
      { id: 'druida-2', name: 'Nadja', epithet: 'Da Serra Fria', quote: 'Quando o caminho fecha, a pele do lobo me leva além da serra.', stats: { FOR: 12, DES: 13, CON: 14, INT: 8, SAB: 15, CAR: 10 } },
      { id: 'druida-3', name: 'Casimir', epithet: 'Musgo-Velho', quote: 'O nevoeiro mente, mas a terra sob as botas nunca engana.', stats: { FOR: 8, DES: 14, CON: 13, INT: 12, SAB: 15, CAR: 10 } },
    ],
  },
  {
    id: 'feiticeiro', roman: 'VI', name: 'Feiticeiro', role: 'Conjurador',
    primaryStats: ['CAR', 'CON'],
    description: 'Portador de magia inata no sangue, moldando fogo, névoa e relâmpagos pela pura força do instinto.',
    characters: [
      { id: 'feiticeiro-1', name: 'Ignácio', epithet: 'Sangue-de-Brasa', quote: 'Não preciso de pergaminhos para lembrar que meu sangue queima.', stats: { FOR: 8, DES: 13, CON: 14, INT: 10, SAB: 12, CAR: 15 } },
      { id: 'feiticeiro-2', name: 'Sofia', epithet: 'Neblina-Alva', quote: 'A bruma tenta me prender, mas ela obedece quando eu ordeno.', stats: { FOR: 8, DES: 14, CON: 13, INT: 12, SAB: 10, CAR: 15 } },
      { id: 'feiticeiro-3', name: 'Emil', epithet: 'Tempestade-Muda', quote: 'Antes que o trovão chegue, o estrago já foi feito.', stats: { FOR: 10, DES: 12, CON: 15, INT: 8, SAB: 13, CAR: 14 } },
    ],
  },
  {
    id: 'guerreiro', roman: 'VII', name: 'Guerreiro', role: 'Linha de Frente',
    primaryStats: ['FOR', 'CON'],
    description: 'Veterano de aço e disciplina, pronto para segurar o corredor estreito enquanto o restante do grupo sobrevive.',
    characters: [
      {
        id: 'guerreiro-1',
        name: 'Seraphina Falone',
        epithet: 'Guerreira (Duelismo) · ex-Sábia (Pesquisadora)',
        pronouns: 'ela/dela',
        isNeutral: false,
        sheetRef: 'Ficha #469',
        race: 'Humana (Turami)',
        hp: 12,
        background: 'ex-Sábia (Pesquisadora)',
        quote: 'Guardo segredos melhores que tesouros — e minha espada cobra o preço de cada erro.',
        stats: { FOR: 14, DES: 17, CON: 14, INT: 10, SAB: 11, CAR: 12 },
        details: {
          skills: 'Acrobacia, Adestrar Animais, Arcanismo, História',
          tools: '—',
          languages: 'Comum, Halfling, Orc, Subcomum',
          spells: '',
          equipment: 'Cota de malhas, escudo, espada curta, besta leve, 20 virotes, pacote do explorador, tinta escura, pena, faca pequena, carta de colega morto, roupas comuns, algibeira, t45, 10 po.',
          personality: 'Traços: acumuladora secreta, amante misteriosa · Ideal: conhecimento · Vínculo: erro mortal · Defeito: se distrai facilmente.',
        },
      },
      {
        id: 'guerreiro-2',
        name: 'Evendur Evenwood',
        epithet: 'Guerreiro (Duas Armas) · ex-Soldado (Médico)',
        pronouns: 'ele/dele',
        isNeutral: false,
        sheetRef: 'Ficha #480',
        race: 'Humano (Tethyrian)',
        hp: 12,
        background: 'ex-Soldado (Médico)',
        quote: 'Viva e deixe viver — mas encoste em quem não pode se defender e conhecerá minhas duas lâminas.',
        stats: { FOR: 16, DES: 13, CON: 15, INT: 8, SAB: 14, CAR: 12 },
        details: {
          skills: 'Acrobacia, Atletismo, Intuição, Intimidação',
          tools: 'Cartas, Veículos (Terrestres)',
          languages: 'Comum, Halfling',
          spells: '',
          equipment: 'Cota de malhas, cimitarra, espada curta, 2 machadinhas, pacote do explorador, insígnia de patente, troféu de inimigo caído, dados de osso, roupas comuns, algibeira, t71, 10 po.',
          personality: 'Traços: inflexível, cita textos sagrados · Ideal: viva e deixe viver · Vínculo: defender indefesos · Defeito: fugindo de casa.',
        },
      },
      {
        id: 'guerreiro-3',
        name: 'Geth Galanodel',
        epithet: 'Guerreire (Arquearia) · ex-Criminose',
        pronouns: 'elu/delu',
        isNeutral: true,
        sheetRef: 'Ficha #465',
        race: 'Elfe (Floresta)',
        hp: 12,
        background: 'ex-Criminose (Batedore de carteira)',
        quote: 'Cito os textos sagrados, julgo pelas ações e nunca erro uma flecha quando a liberdade está em jogo.',
        stats: { FOR: 11, DES: 17, CON: 15, INT: 10, SAB: 15, CAR: 10 },
        details: {
          skills: 'Acrobacia, Enganação, Percepção, Furtividade, Sobrevivência',
          tools: 'Dados, Ferramentas de Ladino',
          languages: 'Comum, Élfico',
          spells: '',
          equipment: 'Armadura de couro, arco longo, 20 flechas, rede, tridente, 2 machadinhas, pacote do explorador, pé de cabra, roupas comuns escuras, algibeira, t29, 15 po.',
          personality: 'Traços: cita textos sagrados, julga pelas ações · Ideal: liberdade · Vínculo: culpa terrível · Defeito: ama muito o dinheiro. (Adaptade para gênero neutro.)',
        },
      },
    ],
  },
  {
    id: 'ladino', roman: 'VIII', name: 'Ladino', role: 'Especialista',
    primaryStats: ['DES', 'INT'],
    description: 'Sobrevivente ágil e observador. Encontra passagens ocultas, desarma armadilhas e ataca sem fazer ruído.',
    characters: [
      {
        id: 'ladino-1',
        name: 'Meriele Amastacia',
        epithet: 'Ladina · ex-Sábia (Aprendiz de mago)',
        pronouns: 'ela/dela',
        isNeutral: false,
        sheetRef: 'Ficha #501',
        race: 'Elfa (Alto)',
        hp: 8,
        background: 'ex-Sábia (Aprendiz de mago)',
        quote: 'Silêncio nos corredores, olhos nos pergaminhos e ferramentas sempre prontas.',
        stats: { FOR: 9, DES: 19, CON: 11, INT: 16, SAB: 11, CAR: 11 },
        details: {
          skills: 'Acrobacia, Arcanismo, Atletismo, História!, Investigação!, Percepção, Persuasão',
          tools: 'Ferramentas de Ladino',
          languages: 'Comum, Élfico, Gigante, Goblin, Orc, Gíria de Ladrão',
          spells: 'Truque: mãos mágicas.',
          equipment: 'Espada curta, arco curto, 20 flechas, pacote do assaltante, armadura de couro, 2 adagas, ferramentas de ladino, tinta escura, pena, faca pequena, carta de colega morto, roupas comuns, algibeira, t81, 10 po.',
          personality: 'Traços: reservada, acumuladora secreta · Ideal: fé · Vínculo: carrega as ferramentas · Defeito: condenou um inocente por um crime seu.',
        },
      },
      {
        id: 'ladino-2',
        name: 'Thoradin Ungart',
        epithet: 'Ladino · ex-Herói do Povo (Desafiou Tirano)',
        pronouns: 'ele/dele',
        isNeutral: false,
        sheetRef: 'Ficha #492',
        race: 'Anão (Colina)',
        hp: 11,
        background: 'ex-Herói do Povo (Desafiou Tirano)',
        quote: 'A justiça não pede licença ao tirano — às vezes ela entra pela janela.',
        stats: { FOR: 10, DES: 15, CON: 14, INT: 15, SAB: 10, CAR: 14 },
        details: {
          skills: 'Adestrar Animais, Atletismo, Investigação, Prestidigitação, Furtividade!, Sobrevivência',
          tools: 'Alquimista, Ferramentas de Ladino!, Veículos (Terrestres)',
          languages: 'Comum, Anão, Gíria de Ladrão',
          spells: '',
          equipment: 'Espada curta, arco curto, 20 flechas, pacote do aventureiro, armadura de couro, 2 adagas, ferramentas de ladino, suprimentos de alquimia, pá, panela de ferro, roupas comuns, algibeira, t31, 10 po.',
          personality: 'Traços: forte, encontra sinais · Ideal: justiça · Vínculo: derrota esmagadora · Defeito: caçado por tirano.',
        },
      },
      {
        id: 'ladino-3',
        name: 'Rowan Evenwood',
        epithet: 'Ladine · Defensore do Povo (Desafiou Tirano)',
        pronouns: 'elu/delu',
        isNeutral: true,
        sheetRef: 'Ficha #452',
        race: 'Humane (Tethyrian)',
        hp: 7,
        background: 'Defensore do Povo (Desafiou Tirano)',
        quote: 'Faço amigos com facilidade e enfrento tiranos sem hesitar — mesmo desconfiando até da própria sombra.',
        stats: { FOR: 11, DES: 18, CON: 9, INT: 15, SAB: 12, CAR: 13 },
        details: {
          skills: 'Adestrar Animais, Intuição, Percepção, Prestidigitação!, Furtividade, Sobrevivência',
          tools: 'Coureiro, Ferramentas de Ladino!, Veículos (Terrestres)',
          languages: 'Comum, Élfico, Gíria de Ladrão',
          spells: '',
          equipment: 'Rapieira, espada curta, pacote do explorador, armadura de couro, 2 adagas, ferramentas de ladino, ferramentas de coureiro, pá, panela de ferro, roupas comuns, algibeira, t85, 10 po.',
          personality: 'Traços: juste, fazedore de amigos · Ideal: poder · Vínculo: honrose · Defeito: desconfia de aliados. (Adaptade para gênero neutro.)',
        },
      },
    ],
  },
  {
    id: 'mago', roman: 'IX', name: 'Mago', role: 'Conjurador',
    primaryStats: ['INT', 'CON'],
    description: 'Erudito incansável que estuda tomos proibidos e decifra a mecânica oculta das maldições antigas.',
    characters: [
      {
        id: 'mago-1',
        name: 'Jhessail Greycastle',
        epithet: 'Maga · ex-Sábia (Acadêmica desacreditada)',
        pronouns: 'ela/dela',
        isNeutral: false,
        sheetRef: 'Ficha #488',
        race: 'Humana (Tethyrian)',
        hp: 7,
        background: 'ex-Sábia (Acadêmica desacreditada)',
        quote: 'A academia me expulsou por ler o que temia — agora só eu sei como fechar essas portas.',
        stats: { FOR: 11, DES: 15, CON: 13, INT: 16, SAB: 12, CAR: 11 },
        details: {
          skills: 'Arcanismo, História, Investigação, Religião',
          tools: '—',
          languages: 'Comum, Anão, Élfico, Gnomo',
          spells: 'Truques: globos de luz, luz, prestidigitação. Grimório (! preparadas): mãos flamejantes!, compreender idiomas!, armadura arcana, mísseis mágicos!, escudo arcano!, imagem silenciosa.',
          equipment: 'Adaga, bolsa de componentes, pacote do estudioso, grimório, tinta escura, pena, faca pequena, carta de colega morto, roupas comuns, algibeira, t72, 10 po.',
          personality: 'Traços: planejadora, mente aberta · Ideal: honra · Vínculo: honrosa · Defeito: estuda demônios.',
        },
      },
      {
        id: 'mago-2',
        name: 'Ander Liadon',
        epithet: 'Mago · ex-Soldado (Batedor)',
        pronouns: 'ele/dele',
        isNeutral: false,
        sheetRef: 'Ficha #478',
        race: 'Elfo (Floresta)',
        hp: 8,
        background: 'ex-Soldado (Batedor)',
        quote: 'A precisão da mente é tão letal quanto uma emboscada na floresta — e eu nunca sei mentir sobre isso.',
        stats: { FOR: 10, DES: 15, CON: 15, INT: 16, SAB: 9, CAR: 13 },
        details: {
          skills: 'Atletismo, História, Intimidação, Percepção, Religião',
          tools: 'Cartas, Veículos (Terrestres)',
          languages: 'Comum, Élfico',
          spells: 'Truques: luz, mãos mágicas, ilusão menor. Grimório (! preparadas): enfeitiçar pessoa!, detectar magia, mísseis mágicos!, escudo arcano!, imagem silenciosa!, sono.',
          equipment: 'Bastão/bordão, foco arcano (globo/esfera), pacote do explorador, grimório, insígnia de patente, troféu de inimigo caído, dados de osso, roupas comuns, algibeira, t83, 10 po.',
          personality: 'Traços: inspirador, fala com palavras polissilábicas · Ideal: aspiração · Vínculo: defender indefesos · Defeito: não sabe mentir.',
        },
      },
      {
        id: 'mago-3',
        name: 'Dagnal Brushgather',
        epithet: 'Mague · ex-Criminose (Assaltante)',
        pronouns: 'elu/delu',
        isNeutral: true,
        sheetRef: 'Ficha #494',
        race: 'Anãe (Montanha)',
        hp: 8,
        background: 'ex-Criminose (Assaltante)',
        quote: 'Viva e deixe viver — mas não espere que eu me lembre do plano depois que as chamas começarem.',
        stats: { FOR: 10, DES: 14, CON: 15, INT: 15, SAB: 13, CAR: 11 },
        details: {
          skills: 'Enganação, Intuição, Religião, Furtividade',
          tools: 'Dados, Ferramentas de Ladino',
          languages: 'Comum, Anão',
          spells: 'Truques: globos de luz, mãos mágicas, ilusão menor. Grimório (! preparadas): mãos flamejantes!, identificação!, armadura arcana, mísseis mágicos, escudo arcano!, sono.',
          equipment: 'Adaga, foco arcano (cajado), pacote do explorador, grimório, pé de cabra, roupas comuns escuras, algibeira, t24, 15 po.',
          personality: 'Traços: motivade, idólatre · Ideal: viva e deixe viver · Vínculo: erro mortal · Defeito: esquece os planos. (Adaptade para gênero neutro.)',
        },
      },
    ],
  },
  {
    id: 'monge', roman: 'X', name: 'Monge', role: 'Especialista',
    primaryStats: ['DES', 'SAB'],
    description: 'Asceta disciplinado que transforma silêncio, respiração e corpo em arma precisa contra o horror.',
    characters: [
      { id: 'monge-1', name: 'Tadeu', epithet: 'Punho-Mudo', quote: 'O medo agita o pulso; a quietude encontra a brecha.', stats: { FOR: 12, DES: 15, CON: 13, INT: 8, SAB: 14, CAR: 10 } },
      { id: 'monge-2', name: 'Zofia', epithet: 'Do Claustro Alto', quote: 'Nem a pedra fria nem a noite longa dobram uma mente firme.', stats: { FOR: 10, DES: 14, CON: 13, INT: 12, SAB: 15, CAR: 8 } },
      { id: 'monge-3', name: 'Marek', epithet: 'Pedra-Fria', quote: 'Meu corpo é o único templo que não pode ser saqueado.', stats: { FOR: 13, DES: 15, CON: 12, INT: 10, SAB: 14, CAR: 8 } },
    ],
  },
  {
    id: 'paladino', roman: 'XI', name: 'Paladino', role: 'Linha de Frente',
    primaryStats: ['FOR', 'CAR'],
    description: 'Cavaleiro vinculado a um voto solene. Seu aço sagrado corta a escuridão onde a coragem dos demais vacila.',
    characters: [
      { id: 'paladino-1', name: 'Dama Isolda', epithet: 'Da Aurora', quote: 'Se eu cair aqui, que seja de frente e com o juramento intacto.', stats: { FOR: 15, DES: 8, CON: 13, INT: 10, SAB: 12, CAR: 14 } },
      { id: 'paladino-2', name: 'Godfrey', epithet: 'Juramento-Pálido', quote: 'Prometi guardar este caminho, mesmo que o sol nunca mais volte.', stats: { FOR: 14, DES: 10, CON: 13, INT: 8, SAB: 12, CAR: 15 } },
      { id: 'paladino-3', name: 'Estêvão', epithet: 'Cruz-de-Ferro', quote: 'A misericórdia tem hora; diante da maldição, cabe apenas a justiça.', stats: { FOR: 15, DES: 8, CON: 14, INT: 10, SAB: 12, CAR: 13 } },
    ],
  },
  {
    id: 'patrulheiro', roman: 'XII', name: 'Patrulheiro', role: 'Especialista',
    primaryStats: ['DES', 'SAB'],
    description: 'Caçador solitário das florestas enevoadas, especialista em rastros, emboscadas e sobrevivência implacável.',
    characters: [
      { id: 'patrulheiro-1', name: 'Lúcia', epithet: 'Rastro-de-Lobo', quote: 'O sangue na neve seca devagar — e sempre aponta o covil.', stats: { FOR: 10, DES: 15, CON: 13, INT: 12, SAB: 14, CAR: 8 } },
      { id: 'patrulheiro-2', name: 'Gregor', epithet: 'Do Pinhal Negro', quote: 'Não acenda fogueira à noite se quiser ver o próximo dia.', stats: { FOR: 13, DES: 14, CON: 12, INT: 10, SAB: 15, CAR: 8 } },
      { id: 'patrulheiro-3', name: 'Tomás', epithet: 'Arco-de-Teixo', quote: 'Uma flecha bem posta poupa dez golpes no escuro.', stats: { FOR: 12, DES: 15, CON: 13, INT: 8, SAB: 14, CAR: 10 } },
    ],
  },
];

/* =====================================================================
 * 3. RENDERIZAÇÃO DE RETRATOS (FUNÇÕES ISOLADAS)
 * ===================================================================== */
function buildPortraitPlaceholderMarkup(characterId, classId) {
  const iconSvg = CLASS_ICONS[classId] || '';
  return `
    <div class="portrait-placeholder">
      <div class="portrait-watermark" aria-hidden="true">${iconSvg}</div>
      <span class="portrait-label">Espaço para Retrato</span>
      <span class="portrait-id-tag">${characterId}</span>
    </div>
  `;
}

function renderCharacterPortrait(character, cls) {
  const rawUrl = CHARACTER_IMAGES[character.id];
  const imageUrl = typeof rawUrl === 'string' ? rawUrl.trim() : '';

  if (imageUrl) {
    return `
      <div class="tarokka-portrait">
        <div class="tarokka-frame-inner has-image">
          <img
            class="portrait-img"
            src="${imageUrl}"
            alt="Retrato de ${character.name} (${cls.name})"
            loading="lazy"
            onerror="handlePortraitError(this, '${character.id}', '${cls.id}')"
          />
        </div>
      </div>
    `;
  }

  return `
    <div class="tarokka-portrait">
      <div class="tarokka-frame-inner">
        ${buildPortraitPlaceholderMarkup(character.id, cls.id)}
      </div>
    </div>
  `;
}

function handlePortraitError(img, charId) {
  const inner = img.closest('.tarokka-frame-inner');
  if (!inner) return;
  inner.classList.remove('has-image');
  const classId = charId.split('-')[0];
  inner.innerHTML = buildPortraitPlaceholderMarkup(charId, classId);
}

/* =====================================================================
 * 4. ÁUDIO AMBIENTE GÓTICO PROCEDURAL (100% Web Audio API)
 * ===================================================================== */
const GothicAudio = {
  ctx: null,
  masterGain: null,
  reverbNode: null,
  enabled: false,
  volume: 0.48,
  noteTimer: null,

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;
    this.masterGain.connect(this.ctx.destination);

    // Reverb de catedral
    const rate = this.ctx.sampleRate;
    const len = rate * 3.2;
    const impulse = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5);
      }
    }
    this.reverbNode = this.ctx.createConvolver();
    this.reverbNode.buffer = impulse;
    const revGain = this.ctx.createGain();
    revGain.gain.value = 0.55;
    this.reverbNode.connect(revGain);
    revGain.connect(this.masterGain);

    // Vento suave
    const wLen = rate * 4;
    const wBuf = this.ctx.createBuffer(1, wLen, rate);
    const wData = wBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < wLen; i++) {
      const white = Math.random() * 2 - 1;
      wData[i] = (last + 0.02 * white) / 1.02;
      last = wData[i];
      wData[i] *= 2.4;
    }
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = wBuf;
    windSrc.loop = true;

    const windFilter = this.ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 260;
    windFilter.Q.value = 1.5;

    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 110;
    lfo.connect(lfoGain);
    lfoGain.connect(windFilter.frequency);

    const windGain = this.ctx.createGain();
    windGain.gain.value = 0.28;
    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(this.reverbNode);
    windGain.connect(this.masterGain);
    windSrc.start();
    lfo.start();

    // Drone em Ré menor (D2, A2, F3)
    const dFilter = this.ctx.createBiquadFilter();
    dFilter.type = 'lowpass';
    dFilter.frequency.value = 320;
    const dGain = this.ctx.createGain();
    dGain.gain.value = 0.08;
    dFilter.connect(dGain);
    dGain.connect(this.reverbNode);

    [73.42, 110.0, 174.61].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.value = freq;
      osc.connect(dFilter);
      osc.start();
    });
  },

  scheduleNote() {
    if (!this.enabled || !this.ctx) return;
    const delay = 6500 + Math.random() * 5500;
    this.noteTimer = setTimeout(() => {
      if (!this.enabled) return;
      const freqs = [293.66, 311.13, 349.23, 440.0, 466.16, 587.33];
      const f = freqs[Math.floor(Math.random() * freqs.length)];
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.055, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 4.0);
      osc.connect(g);
      g.connect(this.reverbNode);
      osc.start(now);
      osc.stop(now + 4.2);
      this.scheduleNote();
    }, delay);
  },

  toggle() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended') this.ctx.resume();

    this.enabled = !this.enabled;
    const now = this.ctx.currentTime;
    const btn = document.getElementById('audio-toggle-btn');
    const label = document.getElementById('audio-label');

    if (this.enabled) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 1.6);
      btn.classList.add('playing');
      btn.setAttribute('aria-pressed', 'true');
      label.textContent = 'Som Ligado';
      this.scheduleNote();
    } else {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
      btn.classList.remove('playing');
      btn.setAttribute('aria-pressed', 'false');
      label.textContent = 'Som Ambiente';
      clearTimeout(this.noteTimer);
    }
  },

  playPageSwoosh(isForward = true) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const size = Math.floor(this.ctx.sampleRate * 0.24);
    const buf = this.ctx.createBuffer(1, size, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < size; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / size) * Math.PI);
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isForward ? 520 : 1200, now);
    filter.frequency.exponentialRampToValueAtTime(isForward ? 1550 : 380, now + 0.22);
    const g = this.ctx.createGain();
    g.gain.value = 0.14;
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
  },

  playSealStamp() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.2);
    g.gain.setValueAtTime(0.38, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.26);
  },

  playDiceTick() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.value = 720 + Math.random() * 480;
    g.gain.setValueAtTime(0.045, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.04);
  },

  playDiceOutcome(isCrit, isFail) {
    if (!this.enabled || !this.ctx || (!isCrit && !isFail)) return;
    const now = this.ctx.currentTime;
    if (isCrit) {
      [440, 554.37, 659.25].forEach((f, idx) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.0001, now + idx * 0.055);
        g.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.055 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
        osc.connect(g);
        g.connect(this.reverbNode);
        osc.start(now + idx * 0.055);
        osc.stop(now + 1.9);
      });
    } else {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(112, now);
      osc.frequency.exponentialRampToValueAtTime(78, now + 1.2);
      g.gain.setValueAtTime(0.09, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
      osc.connect(g);
      g.connect(this.reverbNode);
      osc.start(now);
      osc.stop(now + 1.5);
    }
  },

  playFilterClick() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.045);
    g.gain.setValueAtTime(0.055, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.055);
  },
};

/* =====================================================================
 * 5. DADOS DE ATRIBUTOS & ÍCONES SVG
 * ===================================================================== */
const ATTRIBUTES_GUIDE = [
  {
    code: 'FOR', name: 'Força',
    desc: 'Potência muscular bruta para erguer portões, carregar peso e desferir golpes pesados.',
    tooltip: 'FOR — Força: ataques corpo a corpo pesados, empurrar e carregar peso.',
    example: 'Machados, martelos, arrombar portas.',
    heroes: 'Bárbaro, Guerreiro, Paladino',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><line x1="5" y1="19" x2="18" y2="6"/><path d="M13 4c3 0 6 2 7 6-2.5 0-4.5-1-6-2.5"/><path d="M10 7c0 3 2 6 6 7 0-2.5-1-4.5-2.5-6"/></svg>`,
  },
  {
    code: 'DES', name: 'Destreza',
    desc: 'Agilidade, reflexos rápidos, pontaria e silêncio ao caminhar pela penumbra.',
    tooltip: 'DES — Destreza: furtividade, arcos, Iniciativa e desviar (CA).',
    example: 'Arcos, adagas, furtividade e esquiva.',
    heroes: 'Ladino, Monge, Patrulheiro',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M19 5 9 15"/><path d="m7 13 4 4"/><path d="m5 19 4-4"/><path d="M19 5c-1.5 3.5-3.5 6.5-6.5 9.5L9.5 11.5C12.5 8.5 15.5 6.5 19 5Z"/></svg>`,
  },
  {
    code: 'CON', name: 'Constituição',
    desc: 'Fôlego, saúde e resistência física contra ferimentos, frio intenso e venenos.',
    tooltip: 'CON — Constituição: Pontos de Vida (PV), fôlego e concentração.',
    example: 'Aguentar dano e manter magias ativas.',
    heroes: 'Importante para todos',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3 4 6v5c0 5 3.4 9.5 8 11 4.6-1.5 8-6 8-11V6l-8-3Z"/><path d="M12 9c1.2-1.4 3.5-1 3.5 1 0 2-3.5 4.2-3.5 4.2S8.5 12 8.5 10c0-2 2.3-2.4 3.5-1Z"/></svg>`,
  },
  {
    code: 'INT', name: 'Inteligência',
    desc: 'Memória, estudo, raciocínio lógico e domínio das fórmulas arcanas antigas.',
    tooltip: 'INT — Inteligência: investigação, história e magias de Mago.',
    example: 'Decifrar runas, investigar cenas.',
    heroes: 'Mago, Ladino estrategista',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="14" y2="11"/></svg>`,
  },
  {
    code: 'SAB', name: 'Sabedoria',
    desc: 'Percepção aguçada, intuição serena e conexão espiritual com a fé ou a floresta.',
    tooltip: 'SAB — Sabedoria: notar perigos, medicina, sobrevivência e fé.',
    example: 'Ouvir passos, curar, sentir mentiras.',
    heroes: 'Clérigo, Druida, Monge, Patrulheiro',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></svg>`,
  },
  {
    code: 'CAR', name: 'Carisma',
    desc: 'Presença magnética, lábia persuasiva e força de vontade capaz de dobrar corações.',
    tooltip: 'CAR — Carisma: persuasão, intimidação, enganação e pactos.',
    example: 'Negociar, intimidar e inspirar.',
    heroes: 'Bardo, Bruxo, Feiticeiro, Paladino',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 18h18"/><path d="M4 15 2 7l5 4 5-6 5 6 5-4-2 8H4Z"/></svg>`,
  },
];

const ATTRIBUTES_MAP = Object.fromEntries(ATTRIBUTES_GUIDE.map((a) => [a.code, a]));
const STAT_KEYS = ['FOR', 'DES', 'CON', 'INT', 'SAB', 'CAR'];

const CLASS_ICONS = {
  barbaro: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><line x1="5" y1="19" x2="17" y2="7"/><path d="M14 4c3.5 0 6 2 6 5-2.2 0-4.2-.8-5.5-2.2"/><path d="M11 7c0 3.5 2 6 5 6 0-2.2-.8-4.2-2.2-5.5"/></svg>`,
  bardo: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>`,
  bruxo: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v2M12 20v2"/></svg>`,
  clerigo: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8"/></svg>`,
  druida: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  feiticeiro: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2c.5 4-2 6.5-2 10a4 4 0 0 0 8 0c0-3.5-2.5-5-3-7 3.5 1.5 5 4.8 5 8a8 8 0 1 1-16 0c0-5 3.5-8.5 8-11Z"/></svg>`,
  guerreiro: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="21" y2="19"/></svg>`,
  ladino: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M19 5 9 15"/><path d="m7 13 4 4"/><path d="m5 19 4-4"/><path d="M19 5c-1.5 3.5-3.5 6.5-6.5 9.5L9.5 11.5C12.5 8.5 15.5 6.5 19 5Z"/></svg>`,
  mago: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7L12 3Z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></svg>`,
  monge: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9"/></svg>`,
  paladino: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Z"/><path d="M12 7v10M8 11h8"/></svg>`,
  patrulheiro: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M19 5c-5 0-9 4-9 9l-5 5"/><path d="M19 5c0 5-4 9-9 9"/><line x1="19" y1="5" x2="10" y2="14"/></svg>`,
};

function getWaxSealSvg(stampNow = false) {
  return `
    <svg class="wax-seal-floating ${stampNow ? 'stamp-now' : ''}" viewBox="0 0 80 80" aria-label="Escolhido">
      <path d="M40 5 C49 4, 56 10, 64 14 C71 18, 76 26, 75 35 C74 44, 77 52, 70 60 C63 68, 55 75, 45 75 C35 75, 25 76, 17 69 C9 62, 5 52, 6 42 C7 32, 4 23, 12 16 C20 9, 30 6, 40 5 Z" fill="#8b1e26" stroke="#c93842" stroke-width="2" />
      <circle cx="40" cy="40" r="22" fill="none" stroke="#d6ae65" stroke-width="1.2" opacity="0.7" />
      <path d="M40 24 L43 35 L54 35 L45 42 L48 53 L40 46 L32 53 L35 42 L26 35 L37 35 Z" fill="#f2eadb" opacity="0.88" />
    </svg>
  `;
}

/* =====================================================================
 * 6. ESTADO, PARTÍCULAS (COM PULSO NA TROCA) E UTILITÁRIOS
 * ===================================================================== */
const TAB_ORDER = ['guide', 'classes', 'characters', 'selected', 'party'];
const STORAGE_KEY = 'cronicas_brumas_character_v2';
const META_STORAGE_KEY = 'cronicas_brumas_meta_v1';

const state = {
  activeTab: 'guide',
  isTransitioning: false,
  roleFilter: 'Todas',
  searchQuery: '',
  activeClassId: null,
  chosenCharacter: null,
  playerName: '',
  playerNotes: '',
  campaignCode: 'barovia-principal',
  partyMembers: [],
  firebaseMode: 'local', // 'local' | 'platform' | 'standalone'
  currentUser: null,
  confirmingClear: false,
};

const ashSystem = {
  windBoost: 0,
  triggerPulse(direction) {
    this.windBoost = direction === 'forward' ? -14 : 14;
  },
};

function loadSavedCharacter() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed?.classId && parsed?.characterId) {
      const cls = CLASSES_DATA.find((c) => c.id === parsed.classId);
      const char = cls?.characters.find((ch) => ch.id === parsed.characterId);
      if (cls && char) {
        state.chosenCharacter = parsed;
        state.activeClassId = cls.id;
        updateSelectedDot();
      }
    }
  } catch (e) {
    console.warn('Erro ao ler localStorage:', e);
  }
}

function saveCharacter() {
  try {
    if (state.chosenCharacter) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.chosenCharacter));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch (e) {
    console.warn('Erro ao salvar localStorage:', e);
  }
}

function updateSelectedDot() {
  document.getElementById('selected-dot').classList.toggle('visible', !!state.chosenCharacter);
}

function calcMod(val) {
  return Math.floor((val - 10) / 2);
}

function formatMod(val) {
  const m = calcMod(val);
  return m >= 0 ? `+${m}` : `${m}`;
}

function getTopTwoKeys(stats) {
  return Object.entries(stats).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k]) => k);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/* =====================================================================
 * 7. INDICADOR DESLIZANTE DA BARRA DE NAVEGAÇÃO
 * ===================================================================== */
function updateTabIndicator(tabName) {
  const activeBtn = document.getElementById(`tab-btn-${tabName}`);
  const indicator = document.getElementById('tab-indicator');
  if (!activeBtn || !indicator) return;
  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
}

/* =====================================================================
 * 8. GERENCIADOR DE TRANSIÇÕES DIRECIONAIS (COREOGRAFIA)
 * ===================================================================== */
function switchTab(targetTab, options = {}) {
  if (state.isTransitioning) return;
  if (state.activeTab === targetTab && !options.force) return;

  const prevTab = state.activeTab;
  const prevIdx = TAB_ORDER.indexOf(prevTab);
  const nextIdx = TAB_ORDER.indexOf(targetTab);
  const direction = options.direction || (nextIdx >= prevIdx ? 'forward' : 'back');
  const isForward = direction === 'forward';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const views = {
    guide: document.getElementById('view-guide'),
    classes: document.getElementById('view-classes'),
    characters: document.getElementById('view-characters'),
    selected: document.getElementById('view-selected'),
    party: document.getElementById('view-party'),
  };

  const renderTarget = () => {
    if (targetTab === 'classes') renderClassesGrid();
    if (targetTab === 'characters') renderCharactersView();
    if (targetTab === 'selected') renderSelectedView();
    if (targetTab === 'party') renderPartyView();
  };

  // Atualiza estado da navegação e indicador deslizante imediatamente
  document.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.remove('active'));
  document.getElementById(`tab-btn-${targetTab}`)?.classList.add('active');
  updateTabIndicator(targetTab);

  if (reduced || prevTab === targetTab) {
    Object.values(views).forEach((v) => {
      v.className = 'view-section';
    });
    state.activeTab = targetTab;
    renderTarget();
    views[targetTab].classList.add('active');
    window.scrollTo({ top: 0 });
    return;
  }

  state.isTransitioning = true;
  GothicAudio.playPageSwoosh(isForward);
  ashSystem.triggerPulse(direction);

  // Dispara cortina dupla de bruma
  const mist = document.getElementById('mist-transition');
  mist.className = 'mist-transition';
  void mist.offsetWidth;
  mist.classList.add('active', isForward ? 'dir-forward' : 'dir-back');

  // Saída suave da página atual
  const outEl = views[prevTab];
  outEl.classList.remove('enter-forward', 'enter-back', 'active');
  outEl.classList.add(isForward ? 'exit-forward' : 'exit-back');

  // No pico opaco da cortina (~260ms), troca o conteúdo e faz scroll instantâneo
  setTimeout(() => {
    outEl.className = 'view-section';
    state.activeTab = targetTab;
    state.confirmingClear = false;
    renderTarget();
    window.scrollTo({ top: 0, behavior: 'auto' });

    const inEl = views[targetTab];
    inEl.className = 'view-section active';
    inEl.classList.add(isForward ? 'enter-forward' : 'enter-back');
  }, 250);

  // Libera trava ao fim da cortina
  setTimeout(() => {
    mist.className = 'mist-transition';
    const inEl = views[targetTab];
    inEl.classList.remove('enter-forward', 'enter-back');
    state.isTransitioning = false;
  }, 640);
}

/* =====================================================================
 * 9. SIMULADOR DE D20 COM ROTAÇÃO E NÚMEROS RÁPIDOS
 * ===================================================================== */
let diceSpinInterval = null;
function rollFateDie() {
  const mod = parseInt(document.getElementById('d20-mod').value, 10) || 0;
  const finalRoll = Math.floor(Math.random() * 20) + 1;
  const total = finalRoll + mod;
  const isCrit = finalRoll === 20;
  const isFail = finalRoll === 1;

  const btn = document.getElementById('d20-btn');
  const face = document.getElementById('d20-face');
  const out = document.getElementById('dice-output');

  btn.classList.remove('rolling');
  void btn.offsetWidth;
  btn.classList.add('rolling');

  clearInterval(diceSpinInterval);
  let ticks = 0;
  diceSpinInterval = setInterval(() => {
    face.textContent = Math.floor(Math.random() * 20) + 1;
    GothicAudio.playDiceTick();
    ticks++;
    if (ticks >= 7) {
      clearInterval(diceSpinInterval);
      face.textContent = finalRoll;
      out.classList.remove('crit-win', 'crit-fail');

      const modStr = mod >= 0 ? `+${mod}` : `${mod}`;
      if (isCrit) {
        out.classList.add('crit-win');
        out.innerHTML = `<span><strong>Crítico Natural!</strong> d20 (20) ${modStr} = <strong>${total}</strong></span>`;
      } else if (isFail) {
        out.classList.add('crit-fail');
        out.innerHTML = `<span><strong>Falha Crítica!</strong> d20 (1) ${modStr} = <strong>${total}</strong></span>`;
      } else {
        out.innerHTML = `<span>d20 (${finalRoll}) ${modStr} = <strong>${total}</strong></span>`;
      }
      GothicAudio.playDiceOutcome(isCrit, isFail);
    }
  }, 65);
}

/* =====================================================================
 * 10. RENDERIZAÇÃO DAS 4 ABAS
 * ===================================================================== */
function animateStatBars(scopeEl) {
  setTimeout(() => {
    scopeEl.querySelectorAll('.stat-fill[data-target-width]').forEach((bar) => {
      bar.style.width = bar.dataset.targetWidth;
    });
  }, 120);
}

function renderStatsRows(stats) {
  const topTwo = getTopTwoKeys(stats);
  return STAT_KEYS.map((key) => {
    const value = stats[key];
    const modStr = formatMod(value);
    const pct = Math.max(10, Math.min(100, Math.round((value / 20) * 100)));
    const isTop = topTwo.includes(key);
    const info = ATTRIBUTES_MAP[key];

    return `
      <div class="stat-row ${isTop ? 'is-top' : ''}">
        <span class="stat-label" tabindex="0">
          ${key}
          <span class="stat-tooltip">${info ? info.tooltip : key}</span>
        </span>
        <div class="stat-track">
          <div class="stat-fill" data-target-width="${pct}%"></div>
        </div>
        <span class="stat-value">${value} (${modStr})</span>
      </div>
    `;
  }).join('');
}

function renderGuideAttributes() {
  const grid = document.getElementById('guide-attributes-grid');
  grid.innerHTML = ATTRIBUTES_GUIDE.map(
    (attr, i) => `
      <article class="tome-card attr-card stagger-card" style="animation-delay: ${i * 50}ms;">
        <div class="attr-head">
          <div class="engraved-icon">${attr.icon}</div>
          <div>
            <div class="attr-code">${attr.code}</div>
            <div class="attr-name">${attr.name}</div>
          </div>
        </div>
        <p class="attr-desc">${attr.desc}</p>
        <div class="attr-meta">
          <span><strong>Em jogo:</strong> ${attr.example}</span>
          <span><strong>Prioridade:</strong> ${attr.heroes}</span>
        </div>
      </article>
    `
  ).join('');
}

function renderClassesGrid() {
  const grid = document.getElementById('classes-grid');
  const empty = document.getElementById('classes-empty');
  const countEl = document.getElementById('classes-count');
  const q = state.searchQuery.trim().toLowerCase();

  const filtered = CLASSES_DATA.filter((cls) => {
    const matchRole = state.roleFilter === 'Todas' || cls.role === state.roleFilter;
    const matchQuery =
      !q ||
      cls.name.toLowerCase().includes(q) ||
      cls.role.toLowerCase().includes(q) ||
      cls.description.toLowerCase().includes(q);
    return matchRole && matchQuery;
  });

  countEl.textContent = filtered.length === 1
    ? 'Exibindo 1 classe'
    : `Exibindo ${filtered.length} classes`;

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';
  grid.innerHTML = filtered
    .map(
      (cls, i) => `
        <button
          type="button"
          class="tome-card interactive-card class-card stagger-card"
          style="animation-delay: ${i * 42}ms;"
          onclick="openClass('${cls.id}')"
        >
          <span class="sheen-layer" aria-hidden="true"></span>
          <div class="class-card-head">
            <span class="class-roman">Senda ${cls.roman}</span>
            <span class="role-badge">${cls.role}</span>
          </div>
          <div class="class-title-row">
            <div class="engraved-icon">${CLASS_ICONS[cls.id] || ''}</div>
            <h3>${cls.name}</h3>
          </div>
          <p class="class-desc">${cls.description}</p>
          <div class="class-card-foot">
            <span class="stat-chip">${cls.primaryStats.join(' · ')}</span>
            <span class="class-cta">Ver 3 opções →</span>
          </div>
        </button>
      `
    )
    .join('');
}

function openClass(classId, direction = 'forward') {
  state.activeClassId = classId;
  switchTab('characters', { direction, force: true });
}

function stepClass(offset) {
  const idx = CLASSES_DATA.findIndex((c) => c.id === state.activeClassId);
  if (idx === -1) return;
  const nextIdx = (idx + offset + CLASSES_DATA.length) % CLASSES_DATA.length;
  openClass(CLASSES_DATA[nextIdx].id, offset > 0 ? 'forward' : 'back');
}

function renderCharMetaPills(char) {
  const pills = [];
  if (char.pronouns) {
    const neutralCls = char.isNeutral ? ' is-neutral' : '';
    pills.push(`<span class="meta-pill is-pronoun${neutralCls}">${escapeHtml(char.pronouns)}</span>`);
  }
  if (char.race) pills.push(`<span class="meta-pill">${escapeHtml(char.race)}</span>`);
  if (char.hp) pills.push(`<span class="meta-pill tabular">${char.hp} PV</span>`);
  if (char.sheetRef) pills.push(`<span class="meta-pill">${escapeHtml(char.sheetRef)}</span>`);
  if (!pills.length) return '';
  return `<div class="char-meta-row">${pills.join('')}</div>`;
}

function renderCharSheetDetails(char) {
  if (!char.details) return '';
  const d = char.details;
  const items = [
    d.skills ? `<div class="sheet-detail-item"><strong>Perícias</strong>${escapeHtml(d.skills)}</div>` : '',
    d.tools ? `<div class="sheet-detail-item"><strong>Ferramentas</strong>${escapeHtml(d.tools)}</div>` : '',
    d.languages ? `<div class="sheet-detail-item full-span"><strong>Idiomas</strong>${escapeHtml(d.languages)}</div>` : '',
    d.spells ? `<div class="sheet-detail-item full-span"><strong>Truques e Magias</strong>${escapeHtml(d.spells)}</div>` : '',
    d.equipment ? `<div class="sheet-detail-item full-span"><strong>Equipamento Inicial</strong>${escapeHtml(d.equipment)}</div>` : '',
    d.personality ? `<div class="sheet-detail-item full-span"><strong>Personalidade</strong>${escapeHtml(d.personality)}</div>` : '',
  ].filter(Boolean).join('');

  return `
    <div class="sheet-details-box">
      <div class="stats-header" style="margin-bottom: 4px;">
        <span>Detalhes da Ficha (Nível 1${char.sheetRef ? ` · ${escapeHtml(char.sheetRef)}` : ''})</span>
      </div>
      <div class="sheet-details-grid">${items}</div>
    </div>
  `;
}

function renderCharactersView() {
  const container = document.getElementById('view-characters');
  if (!state.activeClassId) {
    container.innerHTML = `
      <div class="tome-card empty-state">
        <h2>Nenhuma classe selecionada</h2>
        <p>Escolha uma das doze classes para visualizar seus três personagens.</p>
        <button type="button" class="btn btn-crimson" onclick="switchTab('classes')">
          Ir para as Classes →
        </button>
      </div>
    `;
    return;
  }

  const idx = CLASSES_DATA.findIndex((c) => c.id === state.activeClassId);
  const cls = CLASSES_DATA[idx];
  const prevCls = CLASSES_DATA[(idx - 1 + CLASSES_DATA.length) % CLASSES_DATA.length];
  const nextCls = CLASSES_DATA[(idx + 1) % CLASSES_DATA.length];

  container.innerHTML = `
    <div class="char-nav-bar">
      <button type="button" class="btn btn-ghost" onclick="switchTab('classes')">
        ← Voltar às Classes
      </button>
      <div class="class-switch-group">
        <button type="button" class="btn btn-ghost" onclick="stepClass(-1)" title="Classe anterior: ${prevCls.name}">
          ← ${prevCls.name}
        </button>
        <button type="button" class="btn btn-ghost" onclick="stepClass(1)" title="Próxima classe: ${nextCls.name}">
          ${nextCls.name} →
        </button>
      </div>
    </div>

    <div class="tome-card class-banner stagger-card">
      <div class="class-banner-left">
        <div class="engraved-icon" style="width: 54px; height: 54px;">${CLASS_ICONS[cls.id] || ''}</div>
        <div>
          <h2>${cls.name}</h2>
          <p>${cls.description}</p>
        </div>
      </div>
      <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 6px;">
        <span class="role-badge">${cls.role}</span>
        <span class="stat-chip">${cls.primaryStats.join(' · ')}</span>
      </div>
    </div>

    <div class="characters-grid">
      ${cls.characters
        .map((char, i) => {
          const isSelected =
            state.chosenCharacter?.classId === cls.id &&
            state.chosenCharacter?.characterId === char.id;
          const myUid = state.currentUser?.uid || null;
          const claimedByOther = state.partyMembers.find(
            (m) =>
              m.campaignCode === state.campaignCode &&
              m.classId === cls.id &&
              m.characterId === char.id &&
              m.uid !== myUid
          );

          return `
            <article
              id="card-${char.id}"
              class="tome-card interactive-card char-card stagger-card ${isSelected ? 'is-selected' : ''}"
              style="animation-delay: ${i * 60 + 50}ms;"
            >
              <span class="sheen-layer" aria-hidden="true"></span>
              <div style="position: relative;" class="portrait-wrap">
                ${claimedByOther ? `<span class="claimed-badge">Reivindicado por ${escapeHtml(claimedByOther.playerName || 'Jogador')}</span>` : ''}
                ${renderCharacterPortrait(char, cls)}
                ${isSelected ? getWaxSealSvg(false) : ''}
              </div>

              <div>
                <h3 class="char-name">${char.name}</h3>
                <div class="char-epithet">${char.epithet}</div>
                ${renderCharMetaPills(char)}
              </div>

              <blockquote class="char-quote">“${char.quote}”</blockquote>

              <div>
                <div class="stats-header">
                  <span>Atributos (toque na sigla)</span>
                  <span>Valor (Mod.)</span>
                </div>
                <div class="stats-list">
                  ${renderStatsRows(char.stats)}
                </div>
              </div>

              <div class="card-actions">
                <button
                  type="button"
                  class="btn ${isSelected ? '' : 'btn-crimson'}"
                  style="width: 100%;"
                  onclick="chooseCharacter('${cls.id}', '${char.id}')"
                >
                  ${isSelected ? 'Escolhido' : 'Escolher Personagem'}
                </button>
                ${isSelected ? `
                  <button type="button" class="btn btn-ghost" style="width: 100%;" onclick="switchTab('selected')">
                    Abrir em Meu Personagem →
                  </button>
                ` : ''}
              </div>
            </article>
          `;
        })
        .join('')}
    </div>
  `;

  animateStatBars(container);
}

function chooseCharacter(classId, characterId) {
  if (state.isTransitioning) return;

  state.chosenCharacter = { classId, characterId };
  saveCharacter();
  syncSelectionToCloud();
  updateSelectedDot();
  GothicAudio.playSealStamp();

  const cls = CLASSES_DATA.find((c) => c.id === classId);
  const char = cls?.characters.find((ch) => ch.id === characterId);

  // Efeito visual de carimbo no próprio cartão antes de avançar
  const cardEl = document.getElementById(`card-${characterId}`);
  if (cardEl) {
    cardEl.classList.add('is-selected', 'card-stamp-shake');
    const wrap = cardEl.querySelector('.portrait-wrap');
    wrap?.querySelector('.wax-seal-floating')?.remove();
    wrap?.insertAdjacentHTML('beforeend', getWaxSealSvg(true));
  }

  if (char) showToast(`${char.name} foi selado pelas Brumas!`);

  setTimeout(() => {
    switchTab('selected');
  }, 420);
}

function handleClearChoice() {
  if (!state.confirmingClear) {
    state.confirmingClear = true;
    renderSelectedView();
    return;
  }
  state.chosenCharacter = null;
  state.confirmingClear = false;
  saveCharacter();
  removeSelectionFromCloud();
  updateSelectedDot();
  GothicAudio.playFilterClick();
  showToast('Escolha limpa. Pronto para um novo herói.');
  renderSelectedView();
}

function renderSelectedView() {
  const container = document.getElementById('view-selected');

  if (!state.chosenCharacter) {
    container.innerHTML = `
      <div class="tome-card empty-state stagger-card">
        <h2>Nenhum personagem escolhido ainda</h2>
        <p>Explore as 12 classes e sele seu herói para exibir a ficha resumida aqui.</p>
        <button type="button" class="btn btn-crimson" onclick="switchTab('classes')">
          Explorar as Classes →
        </button>
      </div>
    `;
    return;
  }

  const cls = CLASSES_DATA.find((c) => c.id === state.chosenCharacter.classId);
  const char = cls?.characters.find((ch) => ch.id === state.chosenCharacter.characterId);
  if (!cls || !char) return;

  const [top1, top2] = getTopTwoKeys(char.stats);
  const info1 = ATTRIBUTES_MAP[top1];
  const info2 = ATTRIBUTES_MAP[top2];

  container.innerHTML = `
    <div class="selected-wrapper">
      <div class="selected-head stagger-card">
        <span class="wax-seal-badge">Escolhido</span>
        <h2>${char.name}</h2>
        <p>${cls.name} · ${char.epithet} · ${cls.role}</p>
      </div>

      <div class="tome-card selected-layout stagger-card" style="animation-delay: 70ms;">
        <div class="selected-portrait-col">
          ${renderCharacterPortrait(char, cls)}
          ${getWaxSealSvg(true)}
        </div>

        <div class="selected-info">
          ${renderCharMetaPills(char)}
          <blockquote class="char-quote" style="font-size: 1.08rem;">“${char.quote}”</blockquote>

          <div>
            <div class="stats-header" style="margin-bottom: 8px;">
              <span>Dois Maiores Trunfos</span>
            </div>
            <div class="trumps-grid">
              <div class="trump-crest">
                <div>
                  <div class="label">1º Trunfo</div>
                  <div class="name">${info1.name} (${top1})</div>
                </div>
                <div class="value tabular">${formatMod(char.stats[top1])}</div>
              </div>
              <div class="trump-crest">
                <div>
                  <div class="label">2º Trunfo</div>
                  <div class="name">${info2.name} (${top2})</div>
                </div>
                <div class="value tabular">${formatMod(char.stats[top2])}</div>
              </div>
            </div>
          </div>

          <div>
            <div class="stats-header">
              <span>Atributos Completos</span>
              <span>Valor (Mod.)</span>
            </div>
            <div class="stats-list">
              ${renderStatsRows(char.stats)}
            </div>
          </div>

          ${renderCharSheetDetails(char)}

          <div class="player-fields-grid">
            <div>
              <label class="field-label" for="player-name-input">Seu Nome na Mesa</label>
              <input
                id="player-name-input"
                type="text"
                class="gothic-input"
                maxlength="40"
                placeholder="Ex.: Lucas"
                value="${escapeHtml(state.playerName)}"
                oninput="updatePlayerMeta('name', this.value)"
              />
            </div>
            <div>
              <label class="field-label" for="player-notes-input">Anotações / História (Opcional)</label>
              <textarea
                id="player-notes-input"
                class="gothic-textarea"
                maxlength="240"
                placeholder="Um detalhe rápido sobre seu personagem..."
                oninput="updatePlayerMeta('notes', this.value)"
              >${escapeHtml(state.playerNotes)}</textarea>
            </div>
            <div style="display: flex; justify-content: flex-end;">
              <button type="button" class="btn btn-ghost" onclick="savePlayerMetaNow()">
                Salvar na Mesa
              </button>
            </div>
          </div>

          <div class="actions-row">
            <button type="button" class="btn btn-crimson" onclick="copyCharacterSummary()">
              Copiar Resumo
            </button>
            <button type="button" class="btn" onclick="switchTab('party')">
              Ver A Mesa →
            </button>
            <button type="button" class="btn" onclick="openClass('${cls.id}', 'back')">
              Outras Opções de ${cls.name}
            </button>
            <button
              type="button"
              class="btn ${state.confirmingClear ? 'btn-danger-confirm' : 'btn-ghost'}"
              onclick="handleClearChoice()"
            >
              ${state.confirmingClear ? 'Confirmar Limpeza?' : 'Limpar Escolha'}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  animateStatBars(container);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadPlayerMeta() {
  try {
    const raw = localStorage.getItem(META_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (typeof parsed.playerName === 'string') state.playerName = parsed.playerName;
    if (typeof parsed.playerNotes === 'string') state.playerNotes = parsed.playerNotes;
    if (typeof parsed.campaignCode === 'string' && parsed.campaignCode.trim()) {
      state.campaignCode = parsed.campaignCode.trim();
    }
  } catch (e) {
    console.warn('Erro ao ler metadados:', e);
  }
}

function savePlayerMetaLocal() {
  try {
    localStorage.setItem(
      META_STORAGE_KEY,
      JSON.stringify({
        playerName: state.playerName,
        playerNotes: state.playerNotes,
        campaignCode: state.campaignCode,
      })
    );
  } catch (e) {
    console.warn('Erro ao salvar metadados:', e);
  }
}

function updatePlayerMeta(field, value) {
  if (field === 'name') state.playerName = value;
  if (field === 'notes') state.playerNotes = value;
  savePlayerMetaLocal();
}

function savePlayerMetaNow() {
  savePlayerMetaLocal();
  if (state.chosenCharacter) {
    syncSelectionToCloud();
    showToast('Dados atualizados na mesa!');
  } else {
    showToast('Nome salvo!');
  }
}

function updateCampaignCode() {
  const input = document.getElementById('campaign-code-input');
  if (!input) return;
  const clean = input.value.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-') || 'barovia-principal';
  state.campaignCode = clean;
  savePlayerMetaLocal();
  if (state.chosenCharacter) syncSelectionToCloud();
  renderPartyView();
  showToast(`Mesa alterada para: ${clean}`);
}

function renderPartyView() {
  const container = document.getElementById('view-party');
  const members = state.partyMembers.filter((m) => m.campaignCode === state.campaignCode);
  const myUid = state.currentUser?.uid || null;

  // Se estiver em Modo Local e houver escolha local, exibe a própria ficha na mesa
  const displayMembers =
    members.length > 0
      ? members
      : state.chosenCharacter
        ? [
            {
              uid: myUid || 'local',
              campaignCode: state.campaignCode,
              classId: state.chosenCharacter.classId,
              characterId: state.chosenCharacter.characterId,
              playerName: state.playerName || 'Você (Local)',
              playerNotes: state.playerNotes || '',
            },
          ]
        : [];

  container.innerHTML = `
    <div class="section-top-bar">
      <div>
        <h2>A Mesa</h2>
        <p>Acompanhe em tempo real os personagens já reivindicados pelo seu grupo.</p>
      </div>
      <button type="button" class="btn btn-crimson" onclick="copyPartySummary()">
        Copiar Resumo da Mesa
      </button>
    </div>

    <div class="tome-card party-toolbar stagger-card">
      <div style="flex: 1; min-width: 210px;">
        <label class="field-label" for="campaign-code-input">Código da Campanha / Mesa</label>
        <div style="display: flex; gap: 8px;">
          <input id="campaign-code-input" type="text" class="gothic-input" value="${escapeHtml(state.campaignCode)}" placeholder="barovia-principal" />
          <button type="button" class="btn btn-ghost" onclick="updateCampaignCode()">Aplicar</button>
        </div>
      </div>
      <div style="font-family: var(--font-ui); font-size: 0.88rem; color: var(--ink-muted);">
        <strong>${displayMembers.length}</strong> ${displayMembers.length === 1 ? 'personagem na mesa' : 'personagens na mesa'}
      </div>
    </div>

    ${
      displayMembers.length === 0
        ? `
          <div class="tome-card empty-state stagger-card">
            <h2>A mesa ainda está vazia</h2>
            <p>Escolha um personagem para ser o primeiro a selar sua presença em <strong>${escapeHtml(state.campaignCode)}</strong>.</p>
            <button type="button" class="btn btn-crimson" onclick="switchTab('classes')">
              Explorar as Classes →
            </button>
          </div>
        `
        : `
          <div class="party-grid">
            ${displayMembers
              .map((m, i) => {
                const cls = CLASSES_DATA.find((c) => c.id === m.classId);
                const char = cls?.characters.find((ch) => ch.id === m.characterId);
                if (!cls || !char) return '';
                const isMine = (myUid && m.uid === myUid) || m.uid === 'local';
                return `
                  <article class="tome-card party-card stagger-card ${isMine ? 'is-selected' : ''}" style="animation-delay: ${i * 55}ms;">
                    <div style="position: relative;">
                      ${renderCharacterPortrait(char, cls)}
                      ${isMine ? getWaxSealSvg(false) : `<span class="claimed-badge">Jogador</span>`}
                    </div>
                    <div>
                      <h3 class="char-name">${char.name}</h3>
                      <div class="char-epithet">${cls.name} · ${char.epithet}</div>
                    </div>
                    <div style="font-family: var(--font-ui); font-size: 0.9rem; color: var(--ink-primary);">
                      <strong>Jogador:</strong> ${escapeHtml(m.playerName || 'Anônimo')} ${isMine ? '<span style="color:var(--brass);">(Você)</span>' : ''}
                    </div>
                    ${
                      m.playerNotes
                        ? `<p style="font-size: 0.88rem; color: var(--ink-secondary); border-left: 2px solid var(--brass-dim); padding-left: 8px;">${escapeHtml(m.playerNotes)}</p>`
                        : ''
                    }
                  </article>
                `;
              })
              .join('')}
          </div>
        `
    }
  `;
}

function copyPartySummary() {
  const members = state.partyMembers.filter((m) => m.campaignCode === state.campaignCode);
  const list =
    members.length > 0
      ? members
      : state.chosenCharacter
        ? [
            {
              classId: state.chosenCharacter.classId,
              characterId: state.chosenCharacter.characterId,
              playerName: state.playerName || 'Você',
              playerNotes: state.playerNotes || '',
            },
          ]
        : [];

  if (list.length === 0) {
    showToast('Nenhum personagem na mesa para copiar.');
    return;
  }

  const lines = list
    .map((m) => {
      const cls = CLASSES_DATA.find((c) => c.id === m.classId);
      const char = cls?.characters.find((ch) => ch.id === m.characterId);
      if (!cls || !char) return '';
      const note = m.playerNotes ? ` — "${m.playerNotes}"` : '';
      return `• ${m.playerName || 'Jogador'}: ${char.name} (${cls.name} · ${char.epithet})${note}`;
    })
    .filter(Boolean);

  const text = [`📜 Mesa: ${state.campaignCode} (Crônicas das Brumas)`, ...lines].join('\n');
  copyRawText(text, 'Resumo da mesa copiado!');
}

function copyRawText(text, successMsg) {
  try {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    showToast(ok ? successMsg : 'Não foi possível copiar.');
  } catch (e) {
    showToast('Erro ao copiar.');
  }
}

function copyTextSnippet(elementId, successMsg) {
  const el = document.getElementById(elementId);
  if (el) copyRawText(el.innerText, successMsg);
}

function openConfigModal() {
  const statusText = document.getElementById('modal-firebase-status');
  if (statusText) {
    statusText.textContent =
      state.firebaseMode === 'platform'
        ? 'Nuvem Sincronizada (Firebase da Plataforma)'
        : state.firebaseMode === 'standalone'
          ? 'Nuvem Sincronizada (Firebase Próprio / Vercel)'
          : 'Modo Local (localStorage — preencha STANDALONE_FIREBASE_CONFIG para sincronizar na nuvem)';
  }
  document.getElementById('config-modal').classList.add('open');
}

function closeConfigModal() {
  document.getElementById('config-modal').classList.remove('open');
}

/* =====================================================================
 * 11. HOOKS FIREBASE (SUBSTITUÍDOS PELO MÓDULO ES ABAIXO QUANDO ATIVO)
 * ===================================================================== */
let syncSelectionToCloud = () => {};
let removeSelectionFromCloud = () => {};
let handleAuthClick = () => showToast('Configure o Firebase para entrar com sua conta.');

function setSyncPill(mode, label) {
  const pill = document.getElementById('sync-status-pill');
  const text = document.getElementById('sync-status-text');
  if (!pill || !text) return;
  pill.classList.remove('online', 'syncing');
  if (mode === 'online') pill.classList.add('online');
  if (mode === 'syncing') pill.classList.add('syncing');
  text.textContent = label;
}

function copyCharacterSummary() {
  if (!state.chosenCharacter) return;
  const cls = CLASSES_DATA.find((c) => c.id === state.chosenCharacter.classId);
  const char = cls?.characters.find((ch) => ch.id === state.chosenCharacter.characterId);
  if (!cls || !char) return;

  const statsLine = STAT_KEYS.map(
    (key) => `${key} ${char.stats[key]} (${formatMod(char.stats[key])})`
  ).join(' | ');

  const text = [
    `${char.name} — ${char.epithet} (${cls.name} · ${cls.role})${char.sheetRef ? ` [${char.sheetRef}]` : ''}`,
    char.pronouns || char.race || char.hp
      ? [char.pronouns, char.race, char.hp ? `${char.hp} PV` : ''].filter(Boolean).join(' · ')
      : '',
    `"${char.quote}"`,
    `Atributos: ${statsLine}`,
    char.details?.skills ? `Perícias: ${char.details.skills}` : '',
    char.details?.spells ? `Magias: ${char.details.spells}` : '',
    char.details?.equipment ? `Equipamento: ${char.details.equipment}` : '',
  ].filter(Boolean).join('\n');

  try {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    showToast(ok ? 'Resumo copiado!' : 'Não foi possível copiar.');
  } catch (e) {
    showToast('Erro ao copiar o resumo.');
  }
}

/* =====================================================================
 * 11. PARTÍCULAS DISCRETAS DE CINZA/BRASA (COM ACELERAÇÃO NA TRANSIÇÃO)
 * ===================================================================== */
function initAshParticles() {
  const canvas = document.getElementById('ash-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  const particles = [];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  resize();
  window.addEventListener('resize', () => {
    resize();
    updateTabIndicator(state.activeTab);
  });

  const count = Math.min(42, Math.floor(window.innerWidth / 34));
  for (let i = 0; i < count; i++) {
    const isEmber = Math.random() < 0.25;
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.5 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -(Math.random() * 0.4 + 0.12),
      alpha: Math.random() * 0.45 + 0.18,
      isEmber,
    });
  }

  function step() {
    ctx.clearRect(0, 0, width, height);
    ashSystem.windBoost *= 0.92;

    for (const p of particles) {
      p.x += p.vx + ashSystem.windBoost * (0.45 + p.r * 0.28);
      p.y += p.vy;

      if (p.y < -12) { p.y = height + 12; p.x = Math.random() * width; }
      if (p.x < -12) p.x = width + 12;
      if (p.x > width + 12) p.x = -12;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.isEmber
        ? `rgba(214, 152, 85, ${p.alpha})`
        : `rgba(220, 210, 196, ${p.alpha * 0.7})`;
      ctx.fill();
    }
    requestAnimationFrame(step);
  }

  step();
}

/* =====================================================================
 * 12. INICIALIZAÇÃO
 * ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  renderGuideAttributes();
  loadPlayerMeta();
  loadSavedCharacter();
  initAshParticles();

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.roleFilter = btn.dataset.role;
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      GothicAudio.playFilterClick();
      renderClassesGrid();
    });
  });

  document.getElementById('class-search').addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderClassesGrid();
  });

  // Posiciona indicador deslizante na aba inicial após o layout carregar
  requestAnimationFrame(() => updateTabIndicator('guide'));
  setTimeout(() => updateTabIndicator('guide'), 180);
});

