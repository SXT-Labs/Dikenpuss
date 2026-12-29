/* =====================================================================
 * 0. CONFIGURAÇÃO DO FIREBASE (ABA "A MESA" COMPARTILHADA)
 * Cole aqui o firebaseConfig do Console do Firebase. Esses valores são
 * públicos por natureza; quem protege os dados é o firestore.rules.
 * Vazio = cada pessoa vê só a própria escolha, guardada no aparelho.
 * ===================================================================== */
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyC7kzQkbPgd2w3k6g8GzetYjyoR4Vp7N6I",
  authDomain: "maldicaodestrahd.firebaseapp.com",
  projectId: "maldicaodestrahd",
  storageBucket: "maldicaodestrahd.firebasestorage.app",
  messagingSenderId: "791698712292",
  appId: "1:791698712292:web:1e08a4bb486eaa79ccaef1",
};

/* =====================================================================
 * 1. IMAGENS DOS PERSONAGENS (CONFIGURE AQUI)
 * Cole uma URL ou caminho local (ex.: "./imagens/mago-1.png") entre as
 * aspas de cada chave abaixo. Deixe vazio ("") para usar o placeholder.
 * ===================================================================== */
const CHARACTER_IMAGES = {
  // Bárbaro
  "barbaro-1": "", // Dvorak — O Lenhador do Brejo (ele/dele)
  "barbaro-2": "", // Olga — Quebra-Geada (ela/dela)
  "barbaro-3": "", // Sasha — Cinza-de-Ferro (elu/delu)

  // Bardo
  "bardo-1": "", // Milena — Voz-de-Veludo (ela/dela)
  "bardo-2": "", // Teodor — Viola-Sombria (ele/dele)
  "bardo-3": "", // Jari — Da Taverna Queimada (elu/delu)

  // Bruxo
  "bruxo-1": "", // Morian — Do Poço Seco (ele/dele)
  "bruxo-2": "", // Catarina — Pacto-de-Cinzas (ela/dela)
  "bruxo-3": "", // Vesper — Mão-de-Corvo (elu/delu)

  // Clérigo
  "clerigo-1": "", // Euphemia Greenbottle — Mãos-de-Mel (ela/dela)
  "clerigo-2": "", // Barendd Holderhek — Martelo-do-Arquivo (ele/dele)
  "clerigo-3": "", // Enialis Meliamne — Luz-da-Aurora (elu/delu)

  // Druida
  "druida-1": "", // Bóris — Raiz-Torta (ele/dele)
  "druida-2": "", // Nadja — Da Serra Fria (ela/dela)
  "druida-3": "", // Cedro — Musgo-Velho (elu/delu)

  // Feiticeiro
  "feiticeiro-1": "", // Ignácio — Sangue-de-Brasa (ele/dele)
  "feiticeiro-2": "", // Sofia — Neblina-Alva (ela/dela)
  "feiticeiro-3": "", // Ariel — Tempestade-Muda (elu/delu)

  // Guerreiro
  "guerreiro-1": "", // Seraphina Falone — Lâmina-de-Segredos (ela/dela)
  "guerreiro-2": "", // Evendur Evenwood — Duas-Lâminas (ele/dele)
  "guerreiro-3": "", // Geth Galanodel — Flecha-Certa (elu/delu)

  // Ladino
  "ladino-1": "", // Meriele Amastacia — Passo-de-Pergaminho (ela/dela)
  "ladino-2": "", // Thoradin Ungart — Quebra-Cadeado (ele/dele)
  "ladino-3": "", // Rowan Evenwood — Sem-Algemas (elu/delu)

  // Mago
  "mago-1": "", // Jhessail Greycastle — Da Academia Perdida (ela/dela)
  "mago-2": "", // Ander Liadon — Olho-na-Névoa (ele/dele)
  "mago-3": "", // Dagnal Brushgather — Runa-Viva (elu/delu)

  // Monge
  "monge-1": "", // Tadeu — Punho-Mudo (ele/dele)
  "monge-2": "", // Zofia — Do Claustro Alto (ela/dela)
  "monge-3": "", // Noa — Pedra-Fria (elu/delu)

  // Paladino
  "paladino-1": "", // Dama Isolda — Da Aurora (ela/dela)
  "paladino-2": "", // Godfrey — Juramento-Pálido (ele/dele)
  "paladino-3": "", // Auren — Cruz-de-Ferro (elu/delu)

  // Patrulheiro
  "patrulheiro-1": "", // Lúcia — Rastro-de-Lobo (ela/dela)
  "patrulheiro-2": "", // Gregor — Do Pinhal Negro (ele/dele)
  "patrulheiro-3": "", // Yael — Arco-de-Teixo (elu/delu)
};

/* =====================================================================
 * 2. CLASSES E 36 PERSONAGENS DE NÍVEL 3 (CENTRALIZADOS EM CLASSES_DATA)
 * Fichas montadas com o Livro do Jogador 2024 (arquivo .md na raiz).
 * ===================================================================== */
const CLASSES_DATA = [
  {
    id: 'barbaro', roman: 'I', name: 'Bárbaro', role: 'Linha de Frente',
    primaryStats: ['FOR', 'CON'],
    description: 'Combatente movido pela fúria primal. Suporta ferimentos terríveis e esmaga o inimigo antes que o pavor o alcance.',
    characters: [
      {
        id: 'barbaro-1',
        name: 'Dvorak',
        epithet: 'O Lenhador do Brejo',
        pronouns: 'ele/dele',
        isNeutral: false,
        level: 3,
        subclass: 'Trilha do Berserker',
        race: 'Humano',
        background: 'Fazendeiro',
        hp: 38,
        ac: 13,
        quote: 'A névoa engole o som do aço, mas nunca o peso do meu machado.',
        personality: 'Calado e teimoso, resolve quase tudo com trabalho duro e poucas palavras. Divide o último pedaço de pão sem pensar duas vezes, mas perde a cabeça quando alguém ameaça gente simples. No fundo, teme gostar demais da própria fúria.',
        stats: { FOR: 17, DES: 13, CON: 15, INT: 8, SAB: 12, CAR: 10 },
        gear: {
          classKit: '4 machadinhas, machado grande, Kit de Aventureiro',
          classCoins: 15,
          classGold: 75,
          originKit: 'foice, Ferramentas de Carpinteiro, Kit de Curandeiro, balde de ferro, pá',
          originCoins: 30,
          originGold: 50,
          originAttacks: ['Foice +5 (1d4+3 cortante)'],
          bareAc: 13,
          bareAcNote: 'Defesa sem Armadura',
        },
        details: {
          combat: 'PV 38 · CA 13 (Defesa sem Armadura) · Iniciativa +1 · Deslocamento 9 m · Percepção Passiva 13 · Dados de Vida 3d12 · Bônus de Proficiência +2',
          saves: 'FOR +5, DES +1, CON +4, INT −1, SAB +1, CAR +0 (treinadas: FOR e CON)',
          attacks: 'Machado Grande +5 (1d12+3 cortante, Duas Mãos); Machadinha +5 (1d6+3 cortante, arremesso 6/18 m).',
          skills: 'Atletismo +5, Intimidação +2, Lidar com Animais +3, Natureza +1, Percepção +3, Sobrevivência +3',
          features: [
            'Fúria 3/Descanso Longo (recupera 1 no Curto): resistência a dano físico, +2 de dano e Vantagem em testes de Força.',
            'Ataque Imprudente: Vantagem para atacar com Força, mas os inimigos também a têm contra você.',
            'Sentido de Perigo: Vantagem em salvaguardas de Destreza.',
            'Conhecimento Primordial: em Fúria, usa Força em Acrobacia, Furtividade, Intimidação, Percepção e Sobrevivência.',
            'Frenesi: com Ataque Imprudente em Fúria, causa +2d6 no primeiro acerto do turno.',
            'Maestria em Arma: Machado Grande (Trespassar), Machadinha (Afligir).',
          ],
          feats: [
            'Vigoroso: +6 PV máximos (já incluídos).',
            'Atacante Selvagem: 1 vez por turno, joga o dano da arma duas vezes e escolhe o melhor.',
          ],
          traits: 'Eficiente (Inspiração Heroica após cada Descanso Longo).',
          tools: 'Ferramentas de Carpinteiro.',
          languages: 'Comum, Anão, Orc.',
          equipment: '4 machadinhas, machado grande, Kit de Aventureiro; foice, Ferramentas de Carpinteiro, Kit de Curandeiro, balde de ferro, pá; 45 PO.',
        },
      },
      {
        id: 'barbaro-2',
        name: 'Olga',
        epithet: 'Quebra-Geada',
        pronouns: 'ela/dela',
        isNeutral: false,
        level: 3,
        subclass: 'Trilha do Coração Selvagem',
        race: 'Golias (Gigante do Gelo)',
        background: 'Guarda',
        hp: 32,
        ac: 13,
        quote: 'Passei sete invernos sob o vento uivante; não temo o silêncio daqui.',
        personality: 'Paciente como a neve e direta como uma avalanche. Vigia o sono do grupo sem que ninguém peça, conversa com os bichos como se fossem parentes e ri alto nas piores horas. Desconfia de portas fechadas e de quem fala baixo demais.',
        stats: { FOR: 17, DES: 13, CON: 14, INT: 8, SAB: 13, CAR: 10 },
        gear: {
          classKit: '4 machadinhas, machado grande, Kit de Aventureiro',
          classCoins: 15,
          classGold: 75,
          originKit: 'lança, besta leve, 20 virotes, dados, aljava, grilhões, lanterna coberta, roupas de viagem',
          originCoins: 12,
          originGold: 50,
          originAttacks: ['Lança +5 (1d6+3 perfurante, arremesso 6/18 m)'],
          bareAc: 13,
          bareAcNote: 'Defesa sem Armadura',
        },
        details: {
          combat: 'PV 32 · CA 13 (Defesa sem Armadura) · Iniciativa +3 · Deslocamento 10,5 m · Percepção Passiva 13 · Dados de Vida 3d12 · Bônus de Proficiência +2',
          saves: 'FOR +5, DES +1, CON +4, INT −1, SAB +1, CAR +0 (treinadas: FOR e CON)',
          attacks: 'Machado Grande +5 (1d12+3 cortante, Duas Mãos); Machadinha +5 (1d6+3 cortante, arremesso 6/18 m); Besta Leve +3 (1d8+1 perfurante, 24/96 m).',
          skills: 'Atletismo +5, Lidar com Animais +3, Natureza +1, Percepção +3, Sobrevivência +3',
          features: [
            'Fúria 3/Descanso Longo (recupera 1 no Curto): resistência a dano físico, +2 de dano e Vantagem em testes de Força.',
            'Ataque Imprudente: Vantagem para atacar com Força, mas os inimigos também a têm contra você.',
            'Sentido de Perigo: Vantagem em salvaguardas de Destreza.',
            'Conhecimento Primordial: em Fúria, usa Força em Acrobacia, Furtividade, Intimidação, Percepção e Sobrevivência.',
            'Fúria dos Selvagens: ao entrar em Fúria, escolhe Águia (mobilidade), Lobo (Vantagem para aliados) ou Urso (resistência a quase todo dano).',
            'Arauto da Fauna: conjura Falar com Animais e Sentido Feral como rituais.',
            'Maestria em Arma: Machado Grande (Trespassar), Machadinha (Afligir).',
          ],
          feats: [
            'Alerta: soma +2 na Iniciativa e pode trocá-la com a de um aliado.',
          ],
          traits: 'Porte Poderoso (Vantagem para se soltar da condição Imobilizado; carrega mais peso); Arrepio do Gelo (+1d6 de dano Gélido e −3 m de Deslocamento do alvo, 2/Descanso Longo).',
          tools: 'Dados.',
          languages: 'Comum, Gigante, Linguagem de Sinais Comum.',
          equipment: '4 machadinhas, machado grande, Kit de Aventureiro; lança, besta leve, 20 virotes, dados, aljava, grilhões, lanterna coberta, roupas de viagem; 27 PO.',
        },
      },
      {
        id: 'barbaro-3',
        name: 'Sasha',
        epithet: 'Cinza-de-Ferro',
        pronouns: 'elu/delu',
        isNeutral: true,
        level: 3,
        subclass: 'Trilha do Fanático',
        race: 'Orc',
        background: 'Soldado',
        hp: 32,
        ac: 13,
        quote: 'Quando o sangue ferve, nem os mortos ousam ficar no caminho.',
        personality: 'Sobreviveu a uma batalha que matou todo o seu batalhão e acredita que isso não foi por acaso. Fala dos que caíram como se ainda marchassem ao seu lado. É leal até o absurdo, tem humor ácido e não sabe pedir ajuda.',
        stats: { FOR: 17, DES: 13, CON: 15, INT: 8, SAB: 12, CAR: 10 },
        gear: {
          classKit: '4 machadinhas, machado grande, Kit de Aventureiro',
          classCoins: 15,
          classGold: 75,
          originKit: 'lança, arco curto, 20 flechas, Kit de Curandeiro, baralho, aljava, roupas de viagem',
          originCoins: 14,
          originGold: 50,
          originAttacks: ['Lança +5 (1d6+3 perfurante, arremesso 6/18 m)'],
          bareAc: 13,
          bareAcNote: 'Defesa sem Armadura',
        },
        details: {
          combat: 'PV 32 · CA 13 (Defesa sem Armadura) · Iniciativa +1 · Deslocamento 9 m · Percepção Passiva 13 · Dados de Vida 3d12 · Bônus de Proficiência +2',
          saves: 'FOR +5, DES +1, CON +4, INT −1, SAB +1, CAR +0 (treinadas: FOR e CON)',
          attacks: 'Machado Grande +5 (1d12+3 cortante, Duas Mãos); Machadinha +5 (1d6+3 cortante, arremesso 6/18 m); Arco Curto +3 (1d6+1 perfurante, 24/96 m).',
          skills: 'Atletismo +5, Intimidação +2, Natureza +1, Percepção +3, Sobrevivência +3',
          features: [
            'Fúria 3/Descanso Longo (recupera 1 no Curto): resistência a dano físico, +2 de dano e Vantagem em testes de Força.',
            'Ataque Imprudente: Vantagem para atacar com Força, mas os inimigos também a têm contra você.',
            'Sentido de Perigo: Vantagem em salvaguardas de Destreza.',
            'Conhecimento Primordial: em Fúria, usa Força em Acrobacia, Furtividade, Intimidação, Percepção e Sobrevivência.',
            'Fúria Divina: em Fúria, o primeiro acerto do turno causa +1d6+1 de dano Necrótico ou Radiante.',
            'Campeão dos Deuses: reserva de 4d12 de cura por Descanso Longo.',
            'Maestria em Arma: Machado Grande (Trespassar), Machadinha (Afligir).',
          ],
          feats: [
            'Atacante Selvagem: 1 vez por turno, joga o dano da arma duas vezes e escolhe o melhor.',
          ],
          traits: 'Visão no Escuro 36 m; Pico de Adrenalina (Correr como Ação Bônus e 2 PV Temporários, 2/Descanso Curto ou Longo); Vigor Implacável (fica com 1 PV em vez de cair a 0, 1/Descanso Longo).',
          tools: 'Baralho.',
          languages: 'Comum, Orc, Goblin.',
          equipment: '4 machadinhas, machado grande, Kit de Aventureiro; lança, arco curto, 20 flechas, Kit de Curandeiro, baralho, aljava, roupas de viagem; 29 PO.',
        },
      },
    ],
  },
  {
    id: 'bardo', roman: 'II', name: 'Bardo', role: 'Suporte',
    primaryStats: ['CAR', 'DES'],
    description: 'Cronista e músico cuja voz mantém acesa a última chama de esperança em terras onde poucos se atrevem a cantar.',
    characters: [
      {
        id: 'bardo-1',
        name: 'Milena',
        epithet: 'Voz-de-Veludo',
        pronouns: 'ela/dela',
        isNeutral: false,
        level: 3,
        subclass: 'Colégio do Glamour',
        race: 'Humana',
        background: 'Artista',
        hp: 21,
        ac: 13,
        quote: 'Enquanto houver uma canção inteira, a noite ainda não venceu.',
        personality: 'Calorosa, vaidosa e atenta a cada rosto da plateia. Usa o charme para acalmar brigas e descobrir segredos, sempre com um sorriso ensaiado. Só quem a conhece bem percebe que ela canta mais alto quando está com medo.',
        stats: { FOR: 8, DES: 15, CON: 13, INT: 12, SAB: 10, CAR: 17 },
        gear: {
          classKit: 'Armadura de couro, 2 adagas, flauta, Kit de Artista',
          classCoins: 19,
          classGold: 90,
          originKit: 'lira, espelho, 2 fantasias, perfume, roupas de viagem',
          originCoins: 11,
          originGold: 50,
          bareAc: 12,
        },
        details: {
          combat: 'PV 21 · CA 13 · Iniciativa +3 · Deslocamento 9 m · Percepção Passiva 12 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +4, CON +1, INT +1, SAB +0, CAR +5 (treinadas: DES e CAR)',
          attacks: 'Adaga +4 (1d4+2 perfurante, arremesso 6/18 m).',
          skills: 'Acrobacia +4, Atuação +7 ★, Enganação +5, Intuição +2, Percepção +2, Persuasão +7 ★ (★ = Especialização)',
          features: [
            'Inspiração de Bardo: d6, 3/Descanso Longo.',
            'Pau pra Toda Obra: +1 em testes de perícias sem proficiência.',
            'Magia Fascinante: após Encantamento ou Ilusão, pode deixar uma criatura Amedrontada ou Enfeitiçada, 1/Descanso Longo.',
            'Manto de Inspiração: gasta uma Inspiração para dar PV Temporários e movimento a até 3 aliados.',
          ],
          feats: [
            'Músico: após um descanso, uma canção dá Inspiração Heroica a 2 aliados.',
            'Sortudo: 2 Pontos de Sorte por Descanso Longo para ter Vantagem ou impor Desvantagem.',
          ],
          traits: 'Eficiente (Inspiração Heroica após cada Descanso Longo).',
          spells: 'CD 13 · ataque mágico +5 (CAR) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Zombaria Perversa, Luzes Dançantes. Preparadas: Palavra Curativa, Sono, Heroísmo, Sussurros Dissonantes, Sugestão, Paralisar Pessoa. Sempre preparadas: Enfeitiçar Pessoa, Reflexos.',
          tools: 'Lira, Flauta, Alaúde, Violino, Tambor, Oboé, Flauta de Pan.',
          languages: 'Comum, Élfico, Anão.',
          equipment: 'Armadura de couro, 2 adagas, flauta, Kit de Artista; lira, espelho, 2 fantasias, perfume, roupas de viagem; 30 PO.',
        },
      },
      {
        id: 'bardo-2',
        name: 'Teodor',
        epithet: 'Viola-Sombria',
        pronouns: 'ele/dele',
        isNeutral: false,
        level: 3,
        subclass: 'Colégio do Conhecimento',
        race: 'Alto Elfo',
        background: 'Acólito',
        hp: 21,
        ac: 13,
        quote: 'Minhas cordas lembram os nomes que Baróvia tentou apagar.',
        personality: 'Melancólico, culto e incapaz de deixar uma história pela metade. Anota nomes de mortos em um caderno e os toca em voz baixa antes de dormir. Corrige os outros mais do que deveria, mas guarda segredos como ninguém.',
        stats: { FOR: 8, DES: 14, CON: 12, INT: 14, SAB: 10, CAR: 17 },
        gear: {
          classKit: 'Armadura de couro, 2 adagas, violino, Kit de Artista',
          classCoins: 19,
          classGold: 90,
          originKit: 'Suprimentos de Calígrafo, livro de orações, símbolo sagrado, 10 folhas de pergaminho, túnica',
          originCoins: 8,
          originGold: 50,
          bareAc: 12,
        },
        details: {
          combat: 'PV 21 · CA 13 · Iniciativa +3 · Deslocamento 9 m · Percepção Passiva 12 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +4, CON +1, INT +2, SAB +0, CAR +5 (treinadas: DES e CAR)',
          attacks: 'Adaga +4 (1d4+2 perfurante, arremesso 6/18 m).',
          skills: 'Arcanismo +4, Atuação +7 ★, História +6 ★, Intuição +2, Investigação +4, Medicina +2, Percepção +2, Persuasão +5, Religião +4 (★ = Especialização)',
          features: [
            'Inspiração de Bardo: d6, 3/Descanso Longo.',
            'Pau pra Toda Obra: +1 em testes de perícias sem proficiência.',
            'Palavras de Interrupção: Reação gasta uma Inspiração e subtrai 1d6 do teste, ataque ou dano de um inimigo.',
          ],
          feats: [
            'Iniciado em Magia (Clérigo): dois truques e uma magia de 1º círculo (já incluídos).',
          ],
          traits: 'Visão no Escuro 18 m; Vantagem contra a condição Enfeitiçado; Transe (Descanso Longo em 4 horas).',
          spells: 'CD 13 · ataque mágico +5 (CAR) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Zombaria Perversa, Ilusão Menor. Preparadas: Palavra Curativa, Sussurros Dissonantes, Fogo das Fadas, Identificar, Silêncio, Despedaçar. Pelo talento Iniciado em Magia (Clérigo, CAR): Orientação, Chama Sagrada; Bênção (1 vez grátis por Descanso Longo). Linhagem élfica (CAR): Prestidigitação Arcana; Detectar Magia (1 vez grátis por Descanso Longo).',
          tools: 'Suprimentos de Calígrafo, Violino, Alaúde, Lira.',
          languages: 'Comum, Élfico, Dracônico.',
          equipment: 'Armadura de couro, 2 adagas, violino, Kit de Artista; Suprimentos de Calígrafo, livro de orações, símbolo sagrado, 10 folhas de pergaminho, túnica; 27 PO.',
        },
      },
      {
        id: 'bardo-3',
        name: 'Jari',
        epithet: 'Da Taverna Queimada',
        pronouns: 'elu/delu',
        isNeutral: true,
        level: 3,
        subclass: 'Colégio da Dança',
        race: 'Pequenine',
        background: 'Charlatão',
        hp: 21,
        ac: 16,
        quote: 'A melhor saída de uma cripta ainda é uma boa mentira.',
        personality: 'Agitade, brincalhone e sempre com três versões da mesma história. Jura que não teve culpa no incêndio da taverna, mas muda de assunto rápido demais. Mente para estranhos sem piscar e nunca para os amigos.',
        stats: { FOR: 8, DES: 16, CON: 13, INT: 10, SAB: 12, CAR: 16 },
        gear: {
          classKit: 'Armadura de couro, 2 adagas, tambor, Kit de Artista',
          classCoins: 19,
          classGold: 90,
          originKit: 'Kit de Falsificação, fantasia, roupas finas',
          originCoins: 15,
          originGold: 50,
          bareAc: 16,
          bareAcNote: 'dançando sem armadura',
        },
        details: {
          combat: 'PV 21 · CA 16 (dançando sem armadura) · Iniciativa +4 · Deslocamento 9 m · Percepção Passiva 13 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +5, CON +1, INT +0, SAB +1, CAR +5 (treinadas: DES e CAR)',
          attacks: 'Golpe dançante (desarmado) +5 (1d6+3 contundente); Adaga +5 (1d4+3 perfurante, arremesso 6/18 m).',
          skills: 'Acrobacia +5, Atuação +7 ★, Enganação +7 ★, Furtividade +5, Percepção +3, Persuasão +5, Prestidigitação +5 (★ = Especialização)',
          features: [
            'Inspiração de Bardo: d6, 3/Descanso Longo.',
            'Pau pra Toda Obra: +1 em testes de perícias sem proficiência.',
            'Ginga Fascinante: sem armadura nem escudo, luta dançando com Destreza e ganha um golpe desarmado sempre que gasta uma Inspiração.',
            'Dança Virtuosa: Vantagem em Atuação ao dançar.',
          ],
          feats: [
            'Habilidoso: três proficiências extras (já incluídas na ficha).',
          ],
          traits: 'Sorte (joga de novo todo 1 no d20); Vantagem contra a condição Amedrontado; passa pelo espaço de criaturas maiores; Furtividade Natural (esconde-se atrás de criaturas maiores).',
          spells: 'CD 13 · ataque mágico +5 (CAR) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Amigos, Zombaria Perversa. Preparadas: Palavra Curativa, Disfarçar-se, Gargalhada Nefasta de Tasha, Queda Suave, Invisibilidade, Sugestão.',
          tools: 'Kit de Falsificação, Tambor, Flauta, Alaúde, Kit de Disfarce.',
          languages: 'Comum, Pequenino, Goblin.',
          equipment: 'Armadura de couro, 2 adagas, tambor, Kit de Artista; Kit de Falsificação, fantasia, roupas finas; 34 PO.',
        },
      },
    ],
  },
  {
    id: 'bruxo', roman: 'III', name: 'Bruxo', role: 'Conjurador',
    primaryStats: ['CAR', 'CON'],
    description: 'Alma ligada a um pacto antigo e silencioso. Empunha poderes sombrios cobrados por entidades além das brumas.',
    characters: [
      {
        id: 'bruxo-1',
        name: 'Morian',
        epithet: 'Do Poço Seco',
        pronouns: 'ele/dele',
        isNeutral: false,
        level: 3,
        subclass: 'Patrono O Grande Antigo',
        race: 'Tiferino (Legado Ctônico)',
        background: 'Eremita',
        hp: 24,
        ac: 13,
        quote: 'Sussurrei minha dívida ao abismo, e ele me emprestou a própria sombra.',
        personality: 'Educado, distante e um pouco fora do ritmo das conversas, como quem escuta outra voz ao mesmo tempo. Coleciona perguntas sem resposta e cuida dos doentes com uma delicadeza inesperada. Tem pavor de poços e não explica por quê.',
        stats: { FOR: 8, DES: 14, CON: 14, INT: 12, SAB: 10, CAR: 17 },
        gear: {
          classKit: 'Armadura de couro, foice, 2 adagas, foco arcano (orbe), livro de conhecimento oculto, Kit de Erudito',
          classCoins: 15,
          classGold: 100,
          originKit: 'cajado, Kit de Herbalismo, lâmpada, livro de filosofia, 3 frascos de óleo, roupas de viagem, saco de dormir',
          originCoins: 16,
          originGold: 50,
          originAttacks: ['Cajado +1 (1d6−1 contundente)'],
          bareAc: 12,
        },
        details: {
          combat: 'PV 24 · CA 13 · Iniciativa +2 · Deslocamento 9 m · Percepção Passiva 10 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +2, CON +2, INT +1, SAB +2, CAR +5 (treinadas: SAB e CAR)',
          attacks: 'Adaga +4 (1d4+2 perfurante, arremesso 6/18 m).',
          skills: 'Arcanismo +3, Investigação +3, Medicina +2, Religião +3',
          features: [
            'Astúcia Mágica: um rito de 1 minuto recupera 1 espaço de magia, 1/Descanso Longo.',
            'Invocações: Pacto do Tomo, Explosão Agonizante (Raio Místico causa 1d10+3) e Visão Diabólica (enxerga 36 m em qualquer Escuridão).',
            'Mente Desperta: conversa por telepatia com uma criatura por 3 minutos.',
            'Magias Psíquicas: pode trocar o dano das magias para Psíquico e ocultar encantamentos e ilusões.',
          ],
          feats: [
            'Curandeiro: com um Kit de Curandeiro, trata feridas em combate; rejoga resultados 1 em dados de cura.',
          ],
          traits: 'Visão no Escuro 18 m; Resistência a dano Necrótico (legado ctônico).',
          spells: 'CD 13 · ataque mágico +5 (CAR) · espaços: 2º círculo ×2 (voltam em Descanso Curto ou Longo). Truques: Raio Místico, Ilusão Menor. Preparadas: Danação, Braços de Hadar, Escuridão, Reflexos. Sempre preparadas: Detectar Pensamentos, Força Espectral, Gargalhada Nefasta de Tasha, Sussurros Dissonantes. Livro das Sombras: Luz, Mensagem, Orientação; rituais Compreender Idiomas e Identificar. Legado ínfero (CAR): Toque Necrótico, Taumaturgia; Vitalidade Vazia (1 vez grátis por Descanso Longo).',
          tools: 'Kit de Herbalismo.',
          languages: 'Comum, Dracônico, Élfico.',
          equipment: 'Armadura de couro, foice, 2 adagas, foco arcano (orbe), livro de conhecimento oculto, Kit de Erudito; cajado, Kit de Herbalismo, lâmpada, livro de filosofia, 3 frascos de óleo, roupas de viagem, saco de dormir; 31 PO.',
        },
      },
      {
        id: 'bruxo-2',
        name: 'Catarina',
        epithet: 'Pacto-de-Cinzas',
        pronouns: 'ela/dela',
        isNeutral: false,
        level: 3,
        subclass: 'Patrono Ínfero',
        race: 'Humana',
        background: 'Nobre',
        hp: 21,
        ac: 13,
        quote: 'Não escolhi a voz que me responde à noite, mas sei quando chamá-la.',
        personality: 'Herdeira de uma casa em ruínas, manteve a postura e perdeu a paciência. É irônica, estratégica e detesta dever favores, justamente por já dever o maior de todos. Protege os mais novos com uma ternura que nega até o fim.',
        stats: { FOR: 8, DES: 14, CON: 13, INT: 13, SAB: 10, CAR: 17 },
        gear: {
          classKit: 'Armadura de couro, foice, 2 adagas, foco arcano (orbe), livro de conhecimento oculto, Kit de Erudito',
          classCoins: 15,
          classGold: 100,
          originKit: 'xadrez-do-Dragão, perfume, roupas finas',
          originCoins: 29,
          originGold: 50,
          bareAc: 12,
          bareAcNote: '15 com Armadura Arcana',
        },
        details: {
          combat: 'PV 21 · CA 13 (15 com Armadura Arcana, sem vestir o couro) · Iniciativa +4 · Deslocamento 9 m · Percepção Passiva 12 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +2, CON +1, INT +1, SAB +2, CAR +5 (treinadas: SAB e CAR)',
          attacks: 'Espada Longa (arma de pacto) +5 (1d8+3 cortante); Adaga +4 (1d4+2 perfurante, arremesso 6/18 m).',
          skills: 'Arcanismo +3, Enganação +5, História +3, Intimidação +5, Intuição +2, Percepção +2, Persuasão +5, Religião +3',
          features: [
            'Astúcia Mágica: um rito de 1 minuto recupera 1 espaço de magia, 1/Descanso Longo.',
            'Invocações: Pacto da Lâmina (conjura uma arma com Ação Bônus e ataca com Carisma), Explosão Agonizante (Raio Místico causa 1d10+3) e Armadura de Sombras (Armadura Arcana em si, à vontade).',
            'Bênção do Tenebroso: ganha 6 PV Temporários ao derrubar um inimigo.',
          ],
          feats: [
            'Habilidoso: três proficiências extras (já incluídas na ficha).',
            'Alerta: soma +2 na Iniciativa e pode trocá-la com a de um aliado.',
          ],
          traits: 'Eficiente (Inspiração Heroica após cada Descanso Longo).',
          spells: 'CD 13 · ataque mágico +5 (CAR) · espaços: 2º círculo ×2 (voltam em Descanso Curto ou Longo). Truques: Raio Místico, Toque Necrótico. Preparadas: Danação, Armadura de Agathys, Repreensão Diabólica, Passo Nebuloso. Sempre preparadas: Comando, Mãos Flamejantes, Raio Ardente, Sugestão.',
          tools: 'Xadrez-do-Dragão.',
          languages: 'Comum, Dracônico, Élfico.',
          equipment: 'Armadura de couro, foice, 2 adagas, foco arcano (orbe), livro de conhecimento oculto, Kit de Erudito; xadrez-do-Dragão, perfume, roupas finas; 44 PO.',
        },
      },
      {
        id: 'bruxo-3',
        name: 'Vesper',
        epithet: 'Mão-de-Corvo',
        pronouns: 'elu/delu',
        isNeutral: true,
        level: 3,
        subclass: 'Patrono Arquifada',
        race: 'Elfe (Drow)',
        background: 'Andarilho',
        hp: 21,
        ac: 13,
        quote: 'Toda vela acesa projeta uma sombra mais velha do que a chama.',
        personality: 'Fala por enigmas, ri nas horas erradas e trata seu corvo como conselheiro. Cresceu na rua, então divide comida antes de dividir confiança. Adora barganhas e nunca, jamais, diz “obrigade” a uma fada.',
        stats: { FOR: 8, DES: 15, CON: 13, INT: 12, SAB: 10, CAR: 17 },
        gear: {
          classKit: 'Armadura de couro, foice, 2 adagas, foco arcano (orbe), livro de conhecimento oculto, Kit de Erudito',
          classCoins: 15,
          classGold: 100,
          originKit: '2 adagas, Ferramentas de Ladrão, baralho, 2 algibeiras, roupas de viagem, saco de dormir',
          originCoins: 16,
          originGold: 50,
          bareAc: 12,
        },
        details: {
          combat: 'PV 21 · CA 13 · Iniciativa +2 · Deslocamento 9 m · Percepção Passiva 12 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +2, CON +1, INT +1, SAB +2, CAR +5 (treinadas: SAB e CAR)',
          attacks: 'Adaga +4 (1d4+2 perfurante, arremesso 6/18 m).',
          skills: 'Arcanismo +3, Enganação +5, Furtividade +4, Intuição +2, Percepção +2',
          features: [
            'Astúcia Mágica: um rito de 1 minuto recupera 1 espaço de magia, 1/Descanso Longo.',
            'Invocações: Pacto da Corrente (familiar em forma de corvo), Explosão Agonizante (Raio Místico causa 1d10+3) e Máscara das Muitas Faces.',
            'Passos Feéricos: Passo Nebuloso grátis 3/Descanso Longo, que também provoca inimigos ou dá 1d10 PV Temporários.',
          ],
          feats: [
            'Sortudo: 2 Pontos de Sorte por Descanso Longo para ter Vantagem ou impor Desvantagem.',
          ],
          traits: 'Visão no Escuro 18 m; Vantagem contra a condição Enfeitiçado; Transe (Descanso Longo em 4 horas); linhagem drow (alcance da Visão no Escuro sobe para 36 m).',
          spells: 'CD 13 · ataque mágico +5 (CAR) · espaços: 2º círculo ×2 (voltam em Descanso Curto ou Longo). Truques: Raio Místico, Mãos Mágicas. Preparadas: Danação, Enfeitiçar Pessoa, Invisibilidade, Reflexos. Sempre preparadas: Acalmar Emoções, Fogo das Fadas, Força Espectral, Passo Nebuloso, Sono. Linhagem élfica (CAR): Luzes Dançantes; Fogo das Fadas (1 vez grátis por Descanso Longo). Pelas invocações, à vontade: Convocar Familiar e Disfarçar-se.',
          tools: 'Ferramentas de Ladrão.',
          languages: 'Comum, Élfico, Goblin.',
          equipment: 'Armadura de couro, foice, 2 adagas, foco arcano (orbe), livro de conhecimento oculto, Kit de Erudito; 2 adagas, Ferramentas de Ladrão, baralho, 2 algibeiras, roupas de viagem, saco de dormir; 31 PO.',
        },
      },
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
        epithet: 'Mãos-de-Mel',
        pronouns: 'ela/dela',
        isNeutral: false,
        level: 3,
        subclass: 'Domínio da Vida',
        race: 'Pequenina',
        background: 'Fazendeira',
        hp: 30,
        ac: 16,
        quote: 'Primeiro a sopa, depois a reza, e ninguém fica para trás.',
        personality: 'Otimista, maternal e mandona na medida certa. Acredita que ninguém enfrenta a escuridão de barriga vazia e faz amizade com qualquer pessoa em cinco minutos. Quando julga alguém, demora a mudar de ideia.',
        stats: { FOR: 13, DES: 12, CON: 15, INT: 8, SAB: 17, CAR: 10 },
        gear: {
          classKit: 'Cota de malha parcial, escudo, maça, símbolo sagrado, Kit de Sacerdote',
          classCoins: 7,
          classGold: 110,
          originKit: 'foice, Ferramentas de Carpinteiro, Kit de Curandeiro, balde de ferro, pá',
          originCoins: 30,
          originGold: 50,
          originAttacks: ['Foice +3 (1d4+1 cortante)'],
          bareAc: 11,
        },
        details: {
          combat: 'PV 30 · CA 16 · Iniciativa +1 · Deslocamento 9 m · Percepção Passiva 13 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR +1, DES +1, CON +2, INT −1, SAB +5, CAR +2 (treinadas: SAB e CAR)',
          attacks: 'Maça +3 (1d6+1 contundente).',
          skills: 'Arcanismo +2, Lidar com Animais +5, Medicina +5, Natureza +1, Persuasão +2, Religião +2',
          features: [
            'Ordem Divina: Taumaturga (um truque extra e +3 em Arcanismo e Religião, já incluído).',
            'Canalizar Divindade 2 usos (recupera 1 no Descanso Curto): Centelha Divina (1d8+3 de cura ou dano) ou Expulsar Mortos-Vivos.',
            'Discípula da Vida: magias de cura restauram 2 + o círculo do espaço em PV extras.',
            'Preservar a Vida: Canalizar Divindade distribui 15 PV entre aliados feridos.',
          ],
          feats: [
            'Vigoroso: +6 PV máximos (já incluídos).',
          ],
          traits: 'Sorte (joga de novo todo 1 no d20); Vantagem contra a condição Amedrontado; passa pelo espaço de criaturas maiores; Furtividade Natural (esconde-se atrás de criaturas maiores).',
          spells: 'CD 13 · ataque mágico +5 (SAB) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Chama Sagrada, Orientação, Luz, Acudir os Moribundos. Preparadas: Palavra Curativa, Escudo da Fé, Santuário, Raio Guia, Oração de Cura, Arma Espiritual. Sempre preparadas: Auxílio, Bênção, Curar Ferimentos, Restauração Menor.',
          tools: 'Ferramentas de Carpinteiro.',
          languages: 'Comum, Pequenino, Anão.',
          equipment: 'Cota de malha parcial, escudo, maça, símbolo sagrado, Kit de Sacerdote; foice, Ferramentas de Carpinteiro, Kit de Curandeiro, balde de ferro, pá; 37 PO.',
        },
      },
      {
        id: 'clerigo-2',
        name: 'Barendd Holderhek',
        epithet: 'Martelo-do-Arquivo',
        pronouns: 'ele/dele',
        isNeutral: false,
        level: 3,
        subclass: 'Domínio da Guerra',
        race: 'Anão',
        background: 'Guarda',
        hp: 24,
        ac: 18,
        quote: 'Não julgo promessas, julgo ações, e protejo este livro com o meu martelo.',
        personality: 'Antigo guarda de uma biblioteca sagrada, leva regras e juramentos muito a sério. Resmunga de tudo, menos do trabalho. Escuta com atenção antes de decidir, e quando decide é mais fácil mover a montanha.',
        stats: { FOR: 15, DES: 8, CON: 13, INT: 10, SAB: 17, CAR: 12 },
        gear: {
          classKit: 'Cota de malha, escudo, martelo de guerra, símbolo sagrado (emblema no escudo), Kit de Aventureiro',
          classCoins: -5,
          classGold: 110,
          originKit: 'lança, besta leve, 20 virotes, conjunto do Jogo dos Três Dragões, aljava, grilhões, lanterna coberta, roupas de viagem',
          originCoins: 12,
          originGold: 50,
          originAttacks: ['Besta Leve +1 (1d8−1 perfurante, 24/96 m)'],
          bareAc: 9,
        },
        details: {
          combat: 'PV 24 · CA 18 · Iniciativa +1 · Deslocamento 9 m · Percepção Passiva 15 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR +2, DES −1, CON +1, INT +0, SAB +5, CAR +3 (treinadas: SAB e CAR)',
          attacks: 'Martelo de Guerra +4 (1d8+2 contundente); Lança +4 (1d6+2 perfurante, arremesso 6/18 m).',
          skills: 'Atletismo +4, História +2, Percepção +5, Religião +2',
          features: [
            'Ordem Divina: Protetor (armas Marciais e armadura Pesada).',
            'Canalizar Divindade 2 usos (recupera 1 no Descanso Curto): Centelha Divina (1d8+3 de cura ou dano) ou Expulsar Mortos-Vivos.',
            'Sacerdote da Guerra: ataque com Ação Bônus, 3/Descanso Curto ou Longo.',
            'Ataque Direcionado: Canalizar Divindade dá +10 a um ataque que errou.',
          ],
          feats: [
            'Alerta: soma +2 na Iniciativa e pode trocá-la com a de um aliado.',
          ],
          traits: 'Visão no Escuro 36 m; Resistência a dano Venenoso e Vantagem contra a condição Envenenado; Tenacidade Anã (+3 PV, já incluídos); Conhecimento de Pedras (sentir vibrações na pedra, 2/Descanso Longo).',
          spells: 'CD 13 · ataque mágico +5 (SAB) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Chama Sagrada, Luz, Palavra de Radiância. Preparadas: Bênção, Comando, Curar Ferimentos, Palavra Curativa, Silêncio, Auxílio. Sempre preparadas: Arma Espiritual, Arma Mágica, Escudo da Fé, Raio Guia.',
          tools: 'Conjunto do Jogo dos Três Dragões.',
          languages: 'Comum, Anão, Gigante.',
          equipment: 'Cota de malha, escudo, martelo de guerra, símbolo sagrado (emblema no escudo), Kit de Aventureiro; lança, besta leve, 20 virotes, conjunto do Jogo dos Três Dragões, aljava, grilhões, lanterna coberta, roupas de viagem; 7 PO.',
        },
      },
      {
        id: 'clerigo-3',
        name: 'Enialis Meliamne',
        epithet: 'Luz-da-Aurora',
        pronouns: 'elu/delu',
        isNeutral: true,
        level: 3,
        subclass: 'Domínio da Luz',
        race: 'Alte Elfe',
        background: 'Acólite',
        hp: 21,
        ac: 17,
        quote: 'Mantenho a fé na lógica e na aurora: enquanto eu estiver de pé, não abandono ninguém.',
        personality: 'Sereno por fora, inquiete por dentro: precisa entender por que a luz falha em Baróvia. Usa palavras compridas quando fica nervose e acorda antes de todos para saudar um sol que quase nunca aparece. Não sabe desistir das pessoas.',
        stats: { FOR: 10, DES: 14, CON: 13, INT: 13, SAB: 17, CAR: 8 },
        gear: {
          classKit: 'Cota de malha parcial, escudo, maça, símbolo sagrado, Kit de Sacerdote',
          classCoins: 7,
          classGold: 110,
          originKit: 'Suprimentos de Calígrafo, livro de orações, símbolo sagrado, 10 folhas de pergaminho, túnica',
          originCoins: 8,
          originGold: 50,
          bareAc: 12,
        },
        details: {
          combat: 'PV 21 · CA 17 · Iniciativa +2 · Deslocamento 9 m · Percepção Passiva 15 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR +0, DES +2, CON +1, INT +1, SAB +5, CAR +1 (treinadas: SAB e CAR)',
          attacks: 'Maça +2 (1d6 contundente).',
          skills: 'Arcanismo +4, História +3, Intuição +5, Medicina +5, Percepção +5, Religião +6',
          features: [
            'Ordem Divina: Taumaturge (um truque extra e +3 em Arcanismo e Religião, já incluído).',
            'Canalizar Divindade 2 usos (recupera 1 no Descanso Curto): Centelha Divina (1d8+3 de cura ou dano) ou Expulsar Mortos-Vivos.',
            'Brilho do Amanhecer: Canalizar Divindade causa 2d10+3 de dano Radiante em 9 m e dissipa Escuridão mágica.',
            'Labareda Protetora: Reação impõe Desvantagem em um ataque, 3/Descanso Longo.',
          ],
          feats: [
            'Iniciado em Magia (Clérigo): dois truques e uma magia de 1º círculo (já incluídos).',
          ],
          traits: 'Visão no Escuro 18 m; Vantagem contra a condição Enfeitiçado; Transe (Descanso Longo em 4 horas).',
          spells: 'CD 13 · ataque mágico +5 (SAB) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Chama Sagrada, Luz, Orientação, Taumaturgia. Preparadas: Bênção, Curar Ferimentos, Palavra Curativa, Raio Guia, Silêncio, Restauração Menor. Sempre preparadas: Fogo das Fadas, Mãos Flamejantes, Raio Ardente, Ver o Invisível. Pelo talento Iniciado em Magia (Clérigo, SAB): Resistência, Palavra de Radiância; Santuário (1 vez grátis por Descanso Longo). Linhagem élfica (SAB): Prestidigitação Arcana; Detectar Magia (1 vez grátis por Descanso Longo).',
          tools: 'Suprimentos de Calígrafo.',
          languages: 'Comum, Élfico, Dracônico.',
          equipment: 'Cota de malha parcial, escudo, maça, símbolo sagrado, Kit de Sacerdote; Suprimentos de Calígrafo, livro de orações, símbolo sagrado, 10 folhas de pergaminho, túnica; 15 PO.',
        },
      },
    ],
  },
  {
    id: 'druida', roman: 'V', name: 'Druida', role: 'Suporte',
    primaryStats: ['SAB', 'CON'],
    description: 'Guardião das matas antigas capaz de ouvir o lamento das árvores e assumir a forma das feras selvagens.',
    characters: [
      {
        id: 'druida-1',
        name: 'Bóris',
        epithet: 'Raiz-Torta',
        pronouns: 'ele/dele',
        isNeutral: false,
        level: 3,
        subclass: 'Círculo da Terra',
        race: 'Gnomo do Bosque',
        background: 'Eremita',
        hp: 24,
        ac: 14,
        quote: 'Até os pinheiros mortos de Svalich ainda guardam memória.',
        personality: 'Rabugento com gente e carinhoso com cogumelos. Viveu tanto tempo sozinho que ainda responde às próprias perguntas em voz alta. Conhece remédio para tudo, menos para a saudade que finge não sentir.',
        stats: { FOR: 8, DES: 13, CON: 15, INT: 12, SAB: 17, CAR: 10 },
        gear: {
          classKit: 'Armadura de couro, escudo, foice, foco druídico (cajado), Kit de Explorador, Kit de Herbalismo',
          classCoins: 9,
          classGold: 50,
          originKit: 'cajado, Kit de Herbalismo, lâmpada, livro de filosofia, 3 frascos de óleo, roupas de viagem, saco de dormir',
          originCoins: 16,
          originGold: 50,
          originAttacks: ['Cajado +1 (1d6−1 contundente)'],
          bareAc: 11,
        },
        details: {
          combat: 'PV 24 · CA 14 · Iniciativa +1 · Deslocamento 9 m · Percepção Passiva 13 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +1, CON +2, INT +3, SAB +5, CAR +0 (treinadas: INT e SAB)',
          attacks: 'Foice +1 (1d4−1 cortante).',
          skills: 'Arcanismo +4, Medicina +5, Natureza +6, Religião +3, Sobrevivência +5',
          features: [
            'Ordem Primal: Xamã (um truque extra e +3 em Arcanismo e Natureza, já incluído).',
            'Forma Selvagem 2 usos (recupera 1 no Descanso Curto).',
            'Companheiro Selvagem: gasta um uso de Forma Selvagem ou um espaço de magia para Convocar Familiar.',
            'Formas conhecidas: Aranha, Cavalo de Montaria, Lobo e Rato.',
            'Auxílio da Terra: gasta Forma Selvagem para causar 2d6 de dano Necrótico em área e curar 2d6 PV de um aliado.',
          ],
          feats: [
            'Curandeiro: com um Kit de Curandeiro, trata feridas em combate; rejoga resultados 1 em dados de cura.',
          ],
          traits: 'Visão no Escuro 18 m; Vantagem em salvaguardas de INT, SAB e CAR.',
          spells: 'CD 13 · ataque mágico +5 (SAB) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Orientação, Chicote de Espinhos, Criar Chamas. Preparadas: Curar Ferimentos, Emaranhar, Bom Fruto, Detectar Magia, Crescer Espinhos, Raio Lunar. Sempre preparadas: Falar com Animais. Círculo da Terra (terreno temperado, trocável a cada Descanso Longo): Passo Nebuloso, Sono, Toque Chocante. Linhagem gnômica (SAB): Ilusão Menor; Falar com Animais grátis 2/Descanso Longo.',
          tools: 'Kit de Herbalismo.',
          languages: 'Comum, Gnômico, Élfico, Druídico.',
          equipment: 'Armadura de couro, escudo, foice, foco druídico (cajado), Kit de Explorador, Kit de Herbalismo; cajado, Kit de Herbalismo, lâmpada, livro de filosofia, 3 frascos de óleo, roupas de viagem, saco de dormir; 25 PO.',
        },
      },
      {
        id: 'druida-2',
        name: 'Nadja',
        epithet: 'Da Serra Fria',
        pronouns: 'ela/dela',
        isNeutral: false,
        level: 3,
        subclass: 'Círculo da Lua',
        race: 'Humana',
        background: 'Fazendeira',
        hp: 30,
        ac: 14,
        quote: 'Quando o caminho fecha, a pele do lobo me leva além da serra.',
        personality: 'Prática, protetora e pouco paciente com conversa fiada. Fareja mentira com o mesmo instinto com que fareja chuva. Sente-se mais ela mesma na pele do lobo, e isso a preocupa um pouco mais a cada lua cheia.',
        stats: { FOR: 12, DES: 13, CON: 15, INT: 8, SAB: 17, CAR: 10 },
        gear: {
          classKit: 'Armadura de couro, escudo, foice, foco druídico (cajado), Kit de Explorador, Kit de Herbalismo',
          classCoins: 9,
          classGold: 50,
          originKit: 'foice, Ferramentas de Carpinteiro, Kit de Curandeiro, balde de ferro, pá',
          originCoins: 30,
          originGold: 50,
          bareAc: 11,
        },
        details: {
          combat: 'PV 30 · CA 14 · Iniciativa +3 · Deslocamento 9 m · Percepção Passiva 15 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR +1, DES +1, CON +2, INT +1, SAB +5, CAR +0 (treinadas: INT e SAB)',
          attacks: 'Foice +3 (1d4+1 cortante).',
          skills: 'Atletismo +3, Lidar com Animais +5, Natureza +1, Percepção +5, Sobrevivência +5',
          features: [
            'Ordem Primal: Protetora (armas Marciais e armadura Média).',
            'Forma Selvagem 2 usos (recupera 1 no Descanso Curto).',
            'Companheiro Selvagem: gasta um uso de Forma Selvagem ou um espaço de magia para Convocar Familiar.',
            'Formas do Círculo da Lua: feras de ND até 1, CA 16 (se a da fera for menor) e 9 PV Temporários; conjura as magias do círculo transformada.',
            'Formas conhecidas: Urso Pardo, Lobo Atroz, Aranha Gigante e Cavalo de Montaria.',
          ],
          feats: [
            'Vigoroso: +6 PV máximos (já incluídos).',
            'Alerta: soma +2 na Iniciativa e pode trocá-la com a de um aliado.',
          ],
          traits: 'Eficiente (Inspiração Heroica após cada Descanso Longo).',
          spells: 'CD 13 · ataque mágico +5 (SAB) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Criar Chamas, Bordão Místico. Preparadas: Palavra Curativa, Emaranhar, Névoa Obscurecente, Salto, Pele-casca, Sentido Feral. Sempre preparadas: Curar Ferimentos, Fagulha Estelar, Raio Lunar, Falar com Animais.',
          tools: 'Ferramentas de Carpinteiro, Kit de Herbalismo.',
          languages: 'Comum, Élfico, Gigante, Druídico.',
          equipment: 'Armadura de couro, escudo, foice, foco druídico (cajado), Kit de Explorador, Kit de Herbalismo; foice, Ferramentas de Carpinteiro, Kit de Curandeiro, balde de ferro, pá; 39 PO.',
        },
      },
      {
        id: 'druida-3',
        name: 'Cedro',
        epithet: 'Musgo-Velho',
        pronouns: 'elu/delu',
        isNeutral: true,
        level: 3,
        subclass: 'Círculo das Estrelas',
        race: 'Aasimar',
        background: 'Sábie',
        hp: 24,
        ac: 15,
        quote: 'O nevoeiro mente, mas a terra sob as botas nunca engana.',
        personality: 'Contemplative e gentil, some por horas para olhar um céu que a névoa esconde. Tem memória de elefante para constelações e nenhuma para compromissos. Acredita que todo desvio do caminho já estava desenhado nas estrelas.',
        stats: { FOR: 8, DES: 14, CON: 14, INT: 12, SAB: 17, CAR: 10 },
        gear: {
          classKit: 'Armadura de couro, escudo, foice, foco druídico (cajado), Kit de Explorador, Kit de Herbalismo',
          classCoins: 9,
          classGold: 50,
          originKit: 'cajado, Suprimentos de Calígrafo, livro de história, 8 folhas de pergaminho, túnica',
          originCoins: 8,
          originGold: 50,
          originAttacks: ['Cajado +1 (1d6−1 contundente)'],
          bareAc: 12,
        },
        details: {
          combat: 'PV 24 · CA 15 · Iniciativa +2 · Deslocamento 9 m · Percepção Passiva 15 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +2, CON +2, INT +3, SAB +5, CAR +0 (treinadas: INT e SAB)',
          attacks: 'Foice +1 (1d4−1 cortante).',
          skills: 'Arcanismo +6, História +3, Natureza +6, Percepção +5',
          features: [
            'Ordem Primal: Xamã (um truque extra e +3 em Arcanismo e Natureza, já incluído).',
            'Forma Selvagem 2 usos (recupera 1 no Descanso Curto).',
            'Companheiro Selvagem: gasta um uso de Forma Selvagem ou um espaço de magia para Convocar Familiar.',
            'Formas conhecidas: Aranha, Gato, Lobo e Rato.',
            'Mapa Estelar: Raio Guia grátis 3/Descanso Longo.',
            'Forma Estrelada: gasta Forma Selvagem e escolhe Arqueiro (flecha de 1d8+3), Dragão (mínimo 10 em testes de INT, SAB e Concentração) ou Taça (cura extra de 1d8+3).',
          ],
          feats: [
            'Iniciado em Magia (Mago): dois truques e uma magia de 1º círculo (já incluídos).',
          ],
          traits: 'Visão no Escuro 18 m; Resistência a dano Necrótico e Radiante; Mãos Curativas (cura 2d4 PV, 1/Descanso Longo); Revelação Celestial (transforma-se por 1 minuto e causa +2 de dano, 1/Descanso Longo).',
          spells: 'CD 13 · ataque mágico +5 (SAB) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Fagulha Estelar, Elementalismo, Mensagem. Preparadas: Curar Ferimentos, Palavra Curativa, Fogo das Fadas, Faca de Gelo, Esfera Flamejante, Visão no Escuro. Sempre preparadas: Falar com Animais, Orientação, Raio Guia. Pelo talento Iniciado em Magia (Mago, SAB): Mãos Mágicas, Toque Chocante; Queda Suave (1 vez grátis por Descanso Longo). Traço de aasimar (CAR): Luz.',
          tools: 'Suprimentos de Calígrafo, Kit de Herbalismo.',
          languages: 'Comum, Élfico, Anão, Druídico.',
          equipment: 'Armadura de couro, escudo, foice, foco druídico (cajado), Kit de Explorador, Kit de Herbalismo; cajado, Suprimentos de Calígrafo, livro de história, 8 folhas de pergaminho, túnica; 17 PO.',
        },
      },
    ],
  },
  {
    id: 'feiticeiro', roman: 'VI', name: 'Feiticeiro', role: 'Conjurador',
    primaryStats: ['CAR', 'CON'],
    description: 'Portador de magia inata no sangue, moldando fogo, névoa e relâmpagos pela pura força do instinto.',
    characters: [
      {
        id: 'feiticeiro-1',
        name: 'Ignácio',
        epithet: 'Sangue-de-Brasa',
        pronouns: 'ele/dele',
        isNeutral: false,
        level: 3,
        subclass: 'Feitiçaria Dracônica',
        race: 'Draconato (Vermelho)',
        background: 'Nobre',
        hp: 20,
        ac: 15,
        quote: 'Não preciso de pergaminhos para lembrar que meu sangue queima.',
        personality: 'Orgulhoso, generoso e dramático como um pôr do sol. Faz questão de entrar por último e falar primeiro. Esconde de todos que já perdeu o controle do fogo uma vez, e que ainda sonha com as cinzas.',
        stats: { FOR: 8, DES: 14, CON: 13, INT: 11, SAB: 12, CAR: 17 },
        gear: {
          classKit: 'Lança, 2 adagas, foco arcano (cristal), Kit de Explorador de Masmorras',
          classCoins: 28,
          classGold: 50,
          originKit: 'baralho, perfume, roupas finas',
          originCoins: 29,
          originGold: 50,
          bareAc: 15,
          bareAcNote: 'escamas dracônicas',
        },
        details: {
          combat: 'PV 20 · CA 15 (escamas dracônicas) · Iniciativa +2 · Deslocamento 9 m · Percepção Passiva 13 · Dados de Vida 3d6 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +2, CON +3, INT +0, SAB +1, CAR +5 (treinadas: CON e CAR)',
          attacks: 'Adaga +4 (1d4+2 perfurante, arremesso 6/18 m).',
          skills: 'Arcanismo +2, Enganação +5, História +2, Intimidação +5, Percepção +3, Persuasão +5',
          features: [
            'Feitiçaria Inata 2/Descanso Longo: por 1 minuto, CD +1 e Vantagem em ataques mágicos.',
            '3 Pontos de Feitiçaria por Descanso Longo.',
            'Metamagia: Magia Potencializada (rejoga até 3 dados de dano) e Magia Acelerada (conjura com Ação Bônus).',
            'Resiliência Dracônica: +3 PV e CA 10 + DES + CAR sem armadura (já incluídos).',
          ],
          feats: [
            'Habilidoso: três proficiências extras (já incluídas na ficha).',
          ],
          traits: 'Visão no Escuro 18 m; Resistência a dano Ígneo; Ataque de Sopro (1d10 Ígneo, CD 11, 2/Descanso Longo).',
          spells: 'CD 13 · ataque mágico +5 (CAR) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Raio de Fogo, Explosão Elemental, Luz, Prestidigitação Arcana. Preparadas: Mãos Flamejantes, Escudo Arcano, Retirada Acelerada, Raio Ardente, Teia, Passo Nebuloso. Sempre preparadas: Alterar-se, Comando, Orbe Cromático, Sopro de Dragão.',
          tools: 'Baralho, Ferramentas de Ferreiro.',
          languages: 'Comum, Dracônico, Anão.',
          equipment: 'Lança, 2 adagas, foco arcano (cristal), Kit de Explorador de Masmorras; baralho, perfume, roupas finas; 57 PO.',
        },
      },
      {
        id: 'feiticeiro-2',
        name: 'Sofia',
        epithet: 'Neblina-Alva',
        pronouns: 'ela/dela',
        isNeutral: false,
        level: 3,
        subclass: 'Feitiçaria Aberrante',
        race: 'Humana',
        background: 'Mercadora',
        hp: 20,
        ac: 12,
        quote: 'A bruma tenta me prender, mas ela obedece quando eu ordeno.',
        personality: 'Voz baixa, olhar firme e um talento incômodo para terminar a frase dos outros. Cresceu em caravanas e negocia até com o destino. Precisa de silêncio para não ouvir pensamentos demais, por isso ama a neve.',
        stats: { FOR: 8, DES: 14, CON: 14, INT: 12, SAB: 10, CAR: 17 },
        gear: {
          classKit: 'Lança, 2 adagas, foco arcano (cristal), Kit de Explorador de Masmorras',
          classCoins: 28,
          classGold: 50,
          originKit: 'Ferramentas de Navegador, 2 algibeiras, roupas de viagem',
          originCoins: 22,
          originGold: 50,
          bareAc: 12,
          bareAcNote: '15 com Armadura Arcana',
        },
        details: {
          combat: 'PV 20 · CA 12 (15 com Armadura Arcana) · Iniciativa +2 · Deslocamento 9 m · Percepção Passiva 12 · Dados de Vida 3d6 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +2, CON +4, INT +1, SAB +0, CAR +5 (treinadas: CON e CAR)',
          attacks: 'Adaga +4 (1d4+2 perfurante, arremesso 6/18 m).',
          skills: 'Arcanismo +3, Furtividade +4, Intuição +2, Investigação +3, Lidar com Animais +2, Percepção +2, Persuasão +5',
          features: [
            'Feitiçaria Inata 2/Descanso Longo: por 1 minuto, CD +1 e Vantagem em ataques mágicos.',
            '3 Pontos de Feitiçaria por Descanso Longo.',
            'Metamagia: Magia Sutil (conjura sem falar nem gesticular) e Magia Distante (dobra o alcance).',
            'Fala Telepática: conversa em silêncio com uma criatura por 3 minutos, a até 4,5 km.',
          ],
          feats: [
            'Sortudo: 2 Pontos de Sorte por Descanso Longo para ter Vantagem ou impor Desvantagem.',
            'Habilidoso: três proficiências extras (já incluídas na ficha).',
          ],
          traits: 'Eficiente (Inspiração Heroica após cada Descanso Longo).',
          spells: 'CD 13 · ataque mágico +5 (CAR) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Raio de Gelo, Ilusão Menor, Mensagem, Luzes Dançantes. Preparadas: Névoa Obscurecente, Armadura Arcana, Escudo Arcano, Sono, Passo Nebuloso, Invisibilidade. Sempre preparadas: Acalmar Emoções, Braços de Hadar, Detectar Pensamentos, Sussurros Dissonantes, Talho Mental.',
          tools: 'Ferramentas de Navegador, Kit de Disfarce.',
          languages: 'Comum, Élfico, Pequenino.',
          equipment: 'Lança, 2 adagas, foco arcano (cristal), Kit de Explorador de Masmorras; Ferramentas de Navegador, 2 algibeiras, roupas de viagem; 50 PO.',
        },
      },
      {
        id: 'feiticeiro-3',
        name: 'Ariel',
        epithet: 'Tempestade-Muda',
        pronouns: 'elu/delu',
        isNeutral: true,
        level: 3,
        subclass: 'Feitiçaria Selvagem',
        race: 'Golias (Gigante da Tempestade)',
        background: 'Artista',
        hp: 17,
        ac: 12,
        quote: 'Antes que o trovão chegue, o estrago já foi feito.',
        personality: 'Enorme, tímide e cercade de pequenos desastres elétricos. Prefere sinais e tambor a palavras, e pede desculpas aos móveis que quebra. Quando enfim levanta a voz, até a chuva faz silêncio.',
        stats: { FOR: 8, DES: 15, CON: 13, INT: 10, SAB: 12, CAR: 17 },
        gear: {
          classKit: 'Lança, 2 adagas, foco arcano (cristal), Kit de Explorador de Masmorras',
          classCoins: 28,
          classGold: 50,
          originKit: 'tambor, espelho, 2 fantasias, perfume, roupas de viagem',
          originCoins: 11,
          originGold: 50,
          bareAc: 12,
          bareAcNote: '15 com Armadura Arcana',
        },
        details: {
          combat: 'PV 17 · CA 12 (15 com Armadura Arcana) · Iniciativa +2 · Deslocamento 10,5 m · Percepção Passiva 11 · Dados de Vida 3d6 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +2, CON +3, INT +0, SAB +1, CAR +5 (treinadas: CON e CAR)',
          attacks: 'Adaga +4 (1d4+2 perfurante, arremesso 6/18 m).',
          skills: 'Acrobacia +4, Arcanismo +2, Atuação +5, Intuição +3',
          features: [
            'Feitiçaria Inata 2/Descanso Longo: por 1 minuto, CD +1 e Vantagem em ataques mágicos.',
            '3 Pontos de Feitiçaria por Descanso Longo.',
            'Metamagia: Magia Buscadora (rejoga um ataque mágico que errou) e Magia Transmutada (troca o elemento do dano).',
            'Surto de Magia Selvagem: um 20 no d20 após conjurar gera um efeito imprevisível.',
            'Marés do Caos: Vantagem em um teste, e a próxima magia provoca um Surto.',
          ],
          feats: [
            'Músico: após um descanso, uma canção dá Inspiração Heroica a 2 aliados.',
          ],
          traits: 'Porte Poderoso (Vantagem para se soltar da condição Imobilizado; carrega mais peso); Trovão da Tempestade (Reação: 1d8 Trovejante em quem o feriu, 2/Descanso Longo).',
          spells: 'CD 13 · ataque mágico +5 (CAR) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Toque Chocante, Trovão, Explosão Elemental, Elementalismo. Preparadas: Onda Trovejante, Orbe Cromático, Armadura Arcana, Leque Cromático, Despedaçar, Levitação.',
          tools: 'Tambor, Flauta, Trombeta, Gaita de Foles.',
          languages: 'Comum, Gigante, Linguagem de Sinais Comum.',
          equipment: 'Lança, 2 adagas, foco arcano (cristal), Kit de Explorador de Masmorras; tambor, espelho, 2 fantasias, perfume, roupas de viagem; 39 PO.',
        },
      },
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
        epithet: 'Lâmina-de-Segredos',
        pronouns: 'ela/dela',
        isNeutral: false,
        level: 3,
        subclass: 'Cavaleiro Místico',
        race: 'Humana',
        background: 'Nobre',
        hp: 25,
        ac: 17,
        quote: 'Guardo segredos melhores que tesouros, e minha espada cobra o preço de cada erro.',
        personality: 'Elegante, curiosa e reservada, trocou os salões da família por ruínas e livros proibidos. Estuda o inimigo antes de sacar a espada e raramente perde uma aposta. Distrai-se com inscrições antigas nos piores momentos.',
        stats: { FOR: 17, DES: 12, CON: 13, INT: 15, SAB: 10, CAR: 8 },
        gear: {
          classKit: 'Cota de malha, espada grande, mangual, 8 azagaias, Kit de Explorador de Masmorras',
          classCoins: 4,
          classGold: 155,
          originKit: 'xadrez-do-Dragão, perfume, roupas finas',
          originCoins: 29,
          originGold: 50,
          bareAc: 11,
        },
        details: {
          combat: 'PV 25 · CA 17 · Iniciativa +3 · Deslocamento 9 m · Percepção Passiva 12 · Dados de Vida 3d10 · Bônus de Proficiência +2',
          saves: 'FOR +5, DES +1, CON +3, INT +2, SAB +0, CAR −1 (treinadas: FOR e CON)',
          attacks: 'Espada Grande +5 (2d6+3 cortante, Duas Mãos); Azagaia +5 (1d6+3 perfurante, arremesso 9/36 m).',
          skills: 'Arcanismo +4, Atletismo +5, História +4, Intimidação +1, Intuição +2, Investigação +4, Percepção +2, Persuasão +1',
          features: [
            'Estilo de Luta: Defensivo (+1 na CA, já incluído).',
            'Recuperar Fôlego 2 usos: cura 1d10+3 com Ação Bônus.',
            'Surto de Ação: uma ação extra, 1/Descanso Curto ou Longo.',
            'Mente Tática: gasta Recuperar Fôlego para somar 1d10 a um teste de atributo que falhou.',
            'Vínculo com Arma: não pode ser desarmada e invoca a arma vinculada com Ação Bônus.',
            'Maestria em Arma: Espada Grande (Garantido), Azagaia (Lentidão), Mangual (Drenar).',
          ],
          feats: [
            'Habilidoso: três proficiências extras (já incluídas na ficha).',
            'Alerta: soma +2 na Iniciativa e pode trocá-la com a de um aliado.',
          ],
          traits: 'Eficiente (Inspiração Heroica após cada Descanso Longo).',
          spells: 'CD 12 · ataque mágico +4 (INT) · espaços: 1º círculo ×2. Truques: Toque Chocante, Raio de Gelo. Preparadas: Escudo Arcano, Mísseis Mágicos, Detectar Magia.',
          tools: 'Xadrez-do-Dragão.',
          languages: 'Comum, Élfico, Dracônico.',
          equipment: 'Cota de malha, espada grande, mangual, 8 azagaias, Kit de Explorador de Masmorras; xadrez-do-Dragão, perfume, roupas finas; 33 PO.',
        },
      },
      {
        id: 'guerreiro-2',
        name: 'Evendur Evenwood',
        epithet: 'Duas-Lâminas',
        pronouns: 'ele/dele',
        isNeutral: false,
        level: 3,
        subclass: 'Campeão',
        race: 'Orc',
        background: 'Soldado',
        hp: 28,
        ac: 15,
        quote: 'Viva e deixe viver. Mas encoste em quem não pode se defender e conhecerá minhas duas lâminas.',
        personality: 'Orc criado pela família Evenwood, é irmão de coração de Rowan e se apresenta com o sobrenome cheio de orgulho. Bem-humorado, disciplinado e coruja com crianças. Não suporta valentões e nunca recusa um duelo justo.',
        stats: { FOR: 13, DES: 17, CON: 15, INT: 8, SAB: 12, CAR: 10 },
        gear: {
          classKit: 'Armadura de couro batido, cimitarra, espada curta, arco longo, 20 flechas, aljava, Kit de Explorador de Masmorras',
          classCoins: 11,
          classGold: 155,
          originKit: 'lança, arco curto, 20 flechas, Kit de Curandeiro, dados, aljava, roupas de viagem',
          originCoins: 14,
          originGold: 50,
          originAttacks: ['Lança +3 (1d6+1 perfurante, arremesso 6/18 m)', 'Arco Curto +5 (1d6+3 perfurante, 24/96 m)'],
          bareAc: 13,
        },
        details: {
          combat: 'PV 28 · CA 15 · Iniciativa +3 · Deslocamento 9 m · Percepção Passiva 13 · Dados de Vida 3d10 · Bônus de Proficiência +2',
          saves: 'FOR +3, DES +3, CON +4, INT −1, SAB +1, CAR +0 (treinadas: FOR e CON)',
          attacks: 'Cimitarra +5 (1d6+3 cortante); Espada Curta +5 (1d6+3 perfurante); Arco Longo +5 (1d8+3 perfurante, 45/180 m).',
          skills: 'Atletismo +3, Intimidação +2, Percepção +3, Sobrevivência +3',
          features: [
            'Estilo de Luta: Combate com Duas Armas (soma o modificador ao dano do segundo ataque).',
            'Recuperar Fôlego 2 usos: cura 1d10+3 com Ação Bônus.',
            'Surto de Ação: uma ação extra, 1/Descanso Curto ou Longo.',
            'Mente Tática: gasta Recuperar Fôlego para somar 1d10 a um teste de atributo que falhou.',
            'Crítico Aprimorado: acerto crítico com 19 ou 20.',
            'Atleta Extraordinário: Vantagem na Iniciativa e em Atletismo; move-se após um crítico.',
            'Maestria em Arma: Cimitarra (Ágil), Espada Curta (Afligir), Arco Longo (Lentidão).',
          ],
          feats: [
            'Atacante Selvagem: 1 vez por turno, joga o dano da arma duas vezes e escolhe o melhor.',
          ],
          traits: 'Visão no Escuro 36 m; Pico de Adrenalina (Correr como Ação Bônus e 2 PV Temporários, 2/Descanso Curto ou Longo); Vigor Implacável (fica com 1 PV em vez de cair a 0, 1/Descanso Longo).',
          tools: 'Dados.',
          languages: 'Comum, Orc, Pequenino.',
          equipment: 'Armadura de couro batido, cimitarra, espada curta, arco longo, 20 flechas, aljava, Kit de Explorador de Masmorras; lança, arco curto, 20 flechas, Kit de Curandeiro, dados, aljava, roupas de viagem; 25 PO.',
        },
      },
      {
        id: 'guerreiro-3',
        name: 'Geth Galanodel',
        epithet: 'Flecha-Certa',
        pronouns: 'elu/delu',
        isNeutral: true,
        level: 3,
        subclass: 'Mestre da Batalha',
        race: 'Elfe Silvestre',
        background: 'Criminose',
        hp: 28,
        ac: 15,
        quote: 'Julgo pelas ações e não erro uma flecha quando a liberdade está em jogo.',
        personality: 'Observadore e econômique com as palavras, conta as saídas de todo lugar em que entra. Roubou por fome, depois por hábito, e agora tenta equilibrar a balança. Tem um fraco por moedas brilhantes e causas perdidas.',
        stats: { FOR: 10, DES: 17, CON: 15, INT: 12, SAB: 13, CAR: 8 },
        gear: {
          classKit: 'Armadura de couro batido, cimitarra, espada curta, arco longo, 20 flechas, aljava, Kit de Explorador de Masmorras',
          classCoins: 11,
          classGold: 155,
          originKit: '2 adagas, Ferramentas de Ladrão, 2 algibeiras, pé de cabra, roupas de viagem',
          originCoins: 16,
          originGold: 50,
          originAttacks: ['Adaga +5 (1d4+3 perfurante, arremesso 6/18 m)'],
          bareAc: 13,
        },
        details: {
          combat: 'PV 28 · CA 15 · Iniciativa +5 · Deslocamento 10,5 m · Percepção Passiva 13 · Dados de Vida 3d10 · Bônus de Proficiência +2',
          saves: 'FOR +2, DES +3, CON +4, INT +1, SAB +1, CAR −1 (treinadas: FOR e CON)',
          attacks: 'Arco Longo +7 (1d8+3 perfurante, 45/180 m); Espada Curta +5 (1d6+3 perfurante); Cimitarra +5 (1d6+3 cortante).',
          skills: 'Acrobacia +5, Furtividade +5, Intuição +3, Percepção +3, Prestidigitação +5, Sobrevivência +3',
          features: [
            'Estilo de Luta: Arquearia (+2 para acertar com arcos, já incluído).',
            'Recuperar Fôlego 2 usos: cura 1d10+3 com Ação Bônus.',
            'Surto de Ação: uma ação extra, 1/Descanso Curto ou Longo.',
            'Mente Tática: gasta Recuperar Fôlego para somar 1d10 a um teste de atributo que falhou.',
            'Superioridade em Combate: 4 dados d8 por Descanso Curto ou Longo (CD 13).',
            'Manobras: Ataque Preciso, Ataque para Distrair e Emboscada.',
            'Maestria em Arma: Arco Longo (Lentidão), Espada Curta (Afligir), Cimitarra (Ágil).',
          ],
          feats: [
            'Alerta: soma +2 na Iniciativa e pode trocá-la com a de um aliado.',
          ],
          traits: 'Visão no Escuro 18 m; Vantagem contra a condição Enfeitiçado; Transe (Descanso Longo em 4 horas).',
          spells: 'Linhagem élfica (SAB): Arte Druídica; Passos Largos (1 vez grátis por Descanso Longo).',
          tools: 'Ferramentas de Ladrão, Ferramentas de Coureiro.',
          languages: 'Comum, Élfico, Goblin.',
          equipment: 'Armadura de couro batido, cimitarra, espada curta, arco longo, 20 flechas, aljava, Kit de Explorador de Masmorras; 2 adagas, Ferramentas de Ladrão, 2 algibeiras, pé de cabra, roupas de viagem; 27 PO.',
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
        epithet: 'Passo-de-Pergaminho',
        pronouns: 'ela/dela',
        isNeutral: false,
        level: 3,
        subclass: 'Trapaceiro Arcano',
        race: 'Alta Elfa',
        background: 'Escriba',
        hp: 21,
        ac: 14,
        quote: 'Silêncio nos corredores, olhos nos pergaminhos e ferramentas sempre prontas.',
        personality: 'Metódica, irônica e apaixonada por bibliotecas alheias. Só rouba o que merece ser lido e devolve o que não presta. Carrega a culpa de um inocente condenado em seu lugar, e guarda o nome dele costurado na luva.',
        stats: { FOR: 8, DES: 17, CON: 13, INT: 15, SAB: 12, CAR: 10 },
        gear: {
          classKit: 'Armadura de couro, 2 adagas, espada curta, arco curto, 20 flechas, aljava, Ferramentas de Ladrão, Kit de Assaltante',
          classCoins: 8,
          classGold: 100,
          originKit: 'Suprimentos de Calígrafo, lâmpada, 3 frascos de óleo, 12 folhas de pergaminho, roupas finas',
          originCoins: 23,
          originGold: 50,
          bareAc: 13,
        },
        details: {
          combat: 'PV 21 · CA 14 · Iniciativa +3 · Deslocamento 9 m · Percepção Passiva 13 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +5, CON +1, INT +4, SAB +1, CAR +0 (treinadas: DES e INT)',
          attacks: 'Espada Curta +5 (1d6+3 perfurante); Arco Curto +5 (1d6+3 perfurante, 24/96 m); Adaga +5 (1d4+3 perfurante, arremesso 6/18 m).',
          skills: 'Acrobacia +5, Arcanismo +4, Enganação +2, Furtividade +7 ★, História +4, Intuição +3, Investigação +6 ★, Percepção +3, Persuasão +2, Prestidigitação +5 (★ = Especialização)',
          features: [
            'Ataque Furtivo: +2d6 de dano, 1 vez por turno.',
            'Ação Ardilosa: Correr, Desengajar ou Esconder com Ação Bônus.',
            'Mira Firme: Vantagem no próximo ataque se não se mover no turno.',
            'Mãos Mágicas Ligeiras: a mão espectral é invisível, age com Ação Bônus e pode furtar ou abrir fechaduras.',
            'Maestria em Arma: Espada Curta (Afligir), Arco Curto (Afligir).',
          ],
          feats: [
            'Habilidoso: três proficiências extras (já incluídas na ficha).',
          ],
          traits: 'Visão no Escuro 18 m; Vantagem contra a condição Enfeitiçado; Transe (Descanso Longo em 4 horas).',
          spells: 'CD 12 · ataque mágico +4 (INT) · espaços: 1º círculo ×2. Truques: Mãos Mágicas, Ilusão Menor, Talho Mental. Preparadas: Disfarçar-se, Névoa Obscurecente, Enfeitiçar Pessoa. Linhagem élfica (INT): Prestidigitação Arcana; Detectar Magia (1 vez grátis por Descanso Longo).',
          tools: 'Suprimentos de Calígrafo, Ferramentas de Ladrão.',
          languages: 'Comum, Élfico, Dracônico, Goblin, Gíria dos Ladrões.',
          equipment: 'Armadura de couro, 2 adagas, espada curta, arco curto, 20 flechas, aljava, Ferramentas de Ladrão, Kit de Assaltante; Suprimentos de Calígrafo, lâmpada, 3 frascos de óleo, 12 folhas de pergaminho, roupas finas; 31 PO.',
        },
      },
      {
        id: 'ladino-2',
        name: 'Thoradin Ungart',
        epithet: 'Quebra-Cadeado',
        pronouns: 'ele/dele',
        isNeutral: false,
        level: 3,
        subclass: 'Ladrão',
        race: 'Anão',
        background: 'Artesão',
        hp: 27,
        ac: 14,
        quote: 'A justiça não pede licença ao tirano: às vezes ela entra pela janela.',
        personality: 'Serralheiro de mão cheia que cansou de fazer trancas para tiranos e passou a abri-las. Fala alto, trabalha em silêncio e avalia portas como outros avaliam vinho. Não perdoa quem lucra com o medo dos outros.',
        stats: { FOR: 13, DES: 17, CON: 14, INT: 13, SAB: 10, CAR: 8 },
        gear: {
          classKit: 'Armadura de couro, 2 adagas, espada curta, arco curto, 20 flechas, aljava, Ferramentas de Ladrão, Kit de Assaltante',
          classCoins: 8,
          classGold: 100,
          originKit: 'Ferramentas de Ferreiro, 2 algibeiras, roupas de viagem',
          originCoins: 32,
          originGold: 50,
          bareAc: 13,
        },
        details: {
          combat: 'PV 27 · CA 14 · Iniciativa +3 · Deslocamento 9 m · Percepção Passiva 12 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR +1, DES +5, CON +2, INT +3, SAB +0, CAR −1 (treinadas: DES e INT)',
          attacks: 'Espada Curta +5 (1d6+3 perfurante); Arco Curto +5 (1d6+3 perfurante, 24/96 m); Adaga +5 (1d4+3 perfurante, arremesso 6/18 m).',
          skills: 'Atletismo +3, Furtividade +7 ★, Investigação +3, Percepção +2, Persuasão +1, Prestidigitação +7 ★ (★ = Especialização)',
          features: [
            'Ataque Furtivo: +2d6 de dano, 1 vez por turno.',
            'Ação Ardilosa: Correr, Desengajar ou Esconder com Ação Bônus.',
            'Mira Firme: Vantagem no próximo ataque se não se mover no turno.',
            'Mão Leve: usa Ferramentas de Ladrão, furta ou usa objetos com Ação Bônus.',
            'Andarilho de Telhados: escala na velocidade normal (9 m) e salta usando Destreza.',
            'Maestria em Arma: Espada Curta (Afligir), Arco Curto (Afligir).',
          ],
          feats: [
            'Artifista: fabrica um item simples a cada Descanso Longo e tem 20% de desconto em itens não mágicos.',
          ],
          traits: 'Visão no Escuro 36 m; Resistência a dano Venenoso e Vantagem contra a condição Envenenado; Tenacidade Anã (+3 PV, já incluídos); Conhecimento de Pedras (sentir vibrações na pedra, 2/Descanso Longo).',
          tools: 'Ferramentas de Ferreiro, Ferramentas de Carpinteiro, Ferramentas de Funileiro, Ferramentas de Pedreiro, Ferramentas de Ladrão.',
          languages: 'Comum, Anão, Gnômico, Orc, Gíria dos Ladrões.',
          equipment: 'Armadura de couro, 2 adagas, espada curta, arco curto, 20 flechas, aljava, Ferramentas de Ladrão, Kit de Assaltante; Ferramentas de Ferreiro, 2 algibeiras, roupas de viagem; 40 PO.',
        },
      },
      {
        id: 'ladino-3',
        name: 'Rowan Evenwood',
        epithet: 'Sem-Algemas',
        pronouns: 'elu/delu',
        isNeutral: true,
        level: 3,
        subclass: 'Adaga Espiritual',
        race: 'Humane',
        background: 'Marinheire',
        hp: 21,
        ac: 14,
        quote: 'Faço amigos com facilidade e enfrento tiranos sem hesitar, mesmo desconfiando até da própria sombra.',
        personality: 'Simpátique com todo mundo e desconfiade de quase todos. Fugiu de um navio-prisão com a força da mente e ainda não sabe explicar como. Sente falta do mar e do irmão Evendur, com quem troca cartas cheias de piadas ruins.',
        stats: { FOR: 10, DES: 17, CON: 13, INT: 12, SAB: 15, CAR: 8 },
        gear: {
          classKit: 'Armadura de couro, 2 adagas, espada curta, arco curto, 20 flechas, aljava, Ferramentas de Ladrão, Kit de Assaltante',
          classCoins: 8,
          classGold: 100,
          originKit: 'adaga, Ferramentas de Navegador, corda, roupas de viagem',
          originCoins: 20,
          originGold: 50,
          originAttacks: ['Adaga +5 (1d4+3 perfurante, arremesso 6/18 m)'],
          bareAc: 13,
        },
        details: {
          combat: 'PV 21 · CA 14 · Iniciativa +3 · Deslocamento 9 m · Percepção Passiva 16 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR +0, DES +5, CON +1, INT +3, SAB +2, CAR −1 (treinadas: DES e INT)',
          attacks: 'Lâmina Psíquica +5 (1d6+3 psíquico, arremesso 18/36 m; segunda lâmina 1d4 com Ação Bônus); Espada Curta +5 (1d6+3 perfurante); Arco Curto +5 (1d6+3 perfurante, 24/96 m).',
          skills: 'Acrobacia +5, Furtividade +7 ★, Intuição +4, Investigação +3, Percepção +6 ★, Persuasão +1, Prestidigitação +5 (★ = Especialização)',
          features: [
            'Ataque Furtivo: +2d6 de dano, 1 vez por turno.',
            'Ação Ardilosa: Correr, Desengajar ou Esconder com Ação Bônus.',
            'Mira Firme: Vantagem no próximo ataque se não se mover no turno.',
            'Lâminas Psíquicas: cria lâminas de energia nas mãos livres.',
            'Poder Psiônico: 4 dados d6 por Descanso Longo (recupera 1 no Curto) para salvar testes que falharam ou falar por telepatia.',
            'Maestria em Arma: Espada Curta (Afligir), Arco Curto (Afligir).',
          ],
          feats: [
            'Valentão de Taverna: soco de 1d4 que rejoga resultados 1 e empurra 1,5 m; proficiência com armas improvisadas.',
            'Sortudo: 2 Pontos de Sorte por Descanso Longo para ter Vantagem ou impor Desvantagem.',
          ],
          traits: 'Eficiente (Inspiração Heroica após cada Descanso Longo).',
          tools: 'Ferramentas de Navegador, Ferramentas de Ladrão.',
          languages: 'Comum, Pequenino, Orc, Goblin, Gíria dos Ladrões.',
          equipment: 'Armadura de couro, 2 adagas, espada curta, arco curto, 20 flechas, aljava, Ferramentas de Ladrão, Kit de Assaltante; adaga, Ferramentas de Navegador, corda, roupas de viagem; 28 PO.',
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
        epithet: 'Da Academia Perdida',
        pronouns: 'ela/dela',
        isNeutral: false,
        level: 3,
        subclass: 'Evocador',
        race: 'Humana',
        background: 'Sábia',
        hp: 20,
        ac: 12,
        quote: 'A academia me expulsou por ler o que temia. Agora só eu sei como fechar essas portas.',
        personality: 'Brilhante, impaciente e com três planos para cada problema, o terceiro sempre envolvendo fogo. Finge que não se importa com a expulsão, mas ainda usa o broche da academia. Respeita quem admite que não sabe.',
        stats: { FOR: 8, DES: 14, CON: 14, INT: 17, SAB: 12, CAR: 10 },
        gear: {
          classKit: '2 adagas, foco arcano (cajado), Kit de Erudito, livro de magias, túnica',
          classCoins: 5,
          classGold: 55,
          originKit: 'cajado, Suprimentos de Calígrafo, livro de história, 8 folhas de pergaminho, túnica',
          originCoins: 8,
          originGold: 50,
          originAttacks: ['Cajado +1 (1d6−1 contundente)'],
          bareAc: 12,
          bareAcNote: '15 com Armadura Arcana',
        },
        details: {
          combat: 'PV 20 · CA 12 (15 com Armadura Arcana) · Iniciativa +4 · Deslocamento 9 m · Percepção Passiva 13 · Dados de Vida 3d6 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +2, CON +2, INT +5, SAB +3, CAR +0 (treinadas: INT e SAB)',
          attacks: 'Adaga +4 (1d4+2 perfurante, arremesso 6/18 m).',
          skills: 'Arcanismo +7 ★, História +5, Intuição +3, Investigação +5, Percepção +3 (★ = Especialização)',
          features: [
            'Recuperação Arcana: recupera até 2 círculos de espaços em um Descanso Curto, 1/Descanso Longo.',
            'Adepto de Ritual: conjura rituais direto do livro.',
            'Acadêmica: Especialização em Arcanismo.',
            'Truque Potente: truques de dano causam metade mesmo quando erram.',
          ],
          feats: [
            'Iniciado em Magia (Mago): dois truques e uma magia de 1º círculo (já incluídos).',
            'Alerta: soma +2 na Iniciativa e pode trocá-la com a de um aliado.',
          ],
          traits: 'Eficiente (Inspiração Heroica após cada Descanso Longo).',
          spells: 'CD 13 · ataque mágico +5 (INT) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Raio de Fogo, Toque Chocante, Mãos Mágicas. Preparadas: Armadura Arcana, Mísseis Mágicos, Onda Trovejante, Passo Nebuloso, Despedaçar, Raio Ardente. Também no livro de magias: Detectar Magia, Queda Suave, Identificar, Compreender Idiomas, Convocar Familiar, Teia. Pelo talento Iniciado em Magia (Mago, INT): Luz, Mensagem; Escudo Arcano (1 vez grátis por Descanso Longo).',
          tools: 'Suprimentos de Calígrafo.',
          languages: 'Comum, Dracônico, Élfico.',
          equipment: '2 adagas, foco arcano (cajado), Kit de Erudito, livro de magias, túnica; cajado, Suprimentos de Calígrafo, livro de história, 8 folhas de pergaminho, túnica; 13 PO.',
        },
      },
      {
        id: 'mago-2',
        name: 'Ander Liadon',
        epithet: 'Olho-na-Névoa',
        pronouns: 'ele/dele',
        isNeutral: false,
        level: 3,
        subclass: 'Adivinhador',
        race: 'Elfo Silvestre',
        background: 'Escriba',
        hp: 17,
        ac: 12,
        quote: 'Já vi como esta noite termina. Por isso trouxe uma segunda corda.',
        personality: 'Calmo, gentil e péssimo mentiroso: quando prevê algo ruim, o rosto entrega. Registra sonhos em um diário e anda pela mata como se lesse um livro. Tem medo do dia em que olhar para o futuro e não ver nada.',
        stats: { FOR: 8, DES: 15, CON: 13, INT: 17, SAB: 12, CAR: 10 },
        gear: {
          classKit: '2 adagas, foco arcano (cajado), Kit de Erudito, livro de magias, túnica',
          classCoins: 5,
          classGold: 55,
          originKit: 'Suprimentos de Calígrafo, lâmpada, 3 frascos de óleo, 12 folhas de pergaminho, roupas finas',
          originCoins: 23,
          originGold: 50,
          bareAc: 12,
          bareAcNote: '15 com Armadura Arcana',
        },
        details: {
          combat: 'PV 17 · CA 12 (15 com Armadura Arcana) · Iniciativa +2 · Deslocamento 10,5 m · Percepção Passiva 13 · Dados de Vida 3d6 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +2, CON +1, INT +5, SAB +3, CAR +0 (treinadas: INT e SAB)',
          attacks: 'Adaga +4 (1d4+2 perfurante, arremesso 6/18 m).',
          skills: 'Arcanismo +5, Furtividade +4, História +7 ★, Investigação +5, Natureza +5, Percepção +3, Sobrevivência +3 (★ = Especialização)',
          features: [
            'Recuperação Arcana: recupera até 2 círculos de espaços em um Descanso Curto, 1/Descanso Longo.',
            'Adepto de Ritual: conjura rituais direto do livro.',
            'Acadêmico: Especialização em História.',
            'Prodígio: após cada Descanso Longo, guarda dois resultados de d20 para trocar por qualquer teste.',
          ],
          feats: [
            'Habilidoso: três proficiências extras (já incluídas na ficha).',
          ],
          traits: 'Visão no Escuro 18 m; Vantagem contra a condição Enfeitiçado; Transe (Descanso Longo em 4 horas).',
          spells: 'CD 13 · ataque mágico +5 (INT) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Raio de Gelo, Golpe Certeiro, Mãos Mágicas. Preparadas: Armadura Arcana, Escudo Arcano, Sono, Raio de Bruxa, Paralisar Pessoa, Detectar Pensamentos. Também no livro de magias: Detectar Magia, Névoa Obscurecente, Identificar, Queda Suave, Invisibilidade, Ver o Invisível. Linhagem élfica (INT): Arte Druídica; Passos Largos (1 vez grátis por Descanso Longo).',
          tools: 'Suprimentos de Calígrafo, Kit de Herbalismo.',
          languages: 'Comum, Élfico, Anão.',
          equipment: '2 adagas, foco arcano (cajado), Kit de Erudito, livro de magias, túnica; Suprimentos de Calígrafo, lâmpada, 3 frascos de óleo, 12 folhas de pergaminho, roupas finas; 28 PO.',
        },
      },
      {
        id: 'mago-3',
        name: 'Dagnal Brushgather',
        epithet: 'Runa-Viva',
        pronouns: 'elu/delu',
        isNeutral: true,
        level: 3,
        subclass: 'Abjurador',
        race: 'Anãe',
        background: 'Artesãe',
        hp: 23,
        ac: 12,
        quote: 'Entalhei seu nome na minha muralha. Agora é problema meu manter você vivo.',
        personality: 'Pacífique e metódique, conversa com pedras enquanto grava runas. Mostra afeto consertando as coisas dos outros sem avisar. Esquece o plano no meio da luta, mas nunca esquece de proteger quem está ao lado.',
        stats: { FOR: 8, DES: 14, CON: 14, INT: 17, SAB: 12, CAR: 10 },
        gear: {
          classKit: '2 adagas, foco arcano (cajado), Kit de Erudito, livro de magias, túnica',
          classCoins: 5,
          classGold: 55,
          originKit: 'Ferramentas de Pedreiro, 2 algibeiras, roupas de viagem',
          originCoins: 32,
          originGold: 50,
          bareAc: 12,
          bareAcNote: '15 com Armadura Arcana',
        },
        details: {
          combat: 'PV 23 · CA 12 (15 com Armadura Arcana) · Iniciativa +2 · Deslocamento 9 m · Percepção Passiva 11 · Dados de Vida 3d6 · Bônus de Proficiência +2',
          saves: 'FOR −1, DES +2, CON +2, INT +5, SAB +3, CAR +0 (treinadas: INT e SAB)',
          attacks: 'Adaga +4 (1d4+2 perfurante, arremesso 6/18 m).',
          skills: 'Arcanismo +7 ★, História +5, Investigação +5, Persuasão +2 (★ = Especialização)',
          features: [
            'Recuperação Arcana: recupera até 2 círculos de espaços em um Descanso Curto, 1/Descanso Longo.',
            'Adepto de Ritual: conjura rituais direto do livro.',
            'Acadêmique: Especialização em Arcanismo.',
            'Proteção Arcana: ao conjurar Abjuração, cria um escudo de 9 PV que absorve dano por você.',
          ],
          feats: [
            'Artifista: fabrica um item simples a cada Descanso Longo e tem 20% de desconto em itens não mágicos.',
          ],
          traits: 'Visão no Escuro 36 m; Resistência a dano Venenoso e Vantagem contra a condição Envenenado; Tenacidade Anã (+3 PV, já incluídos); Conhecimento de Pedras (sentir vibrações na pedra, 2/Descanso Longo).',
          spells: 'CD 13 · ataque mágico +5 (INT) · espaços: 1º círculo ×4, 2º círculo ×2. Truques: Bolha Ácida, Proteção Contra Lâminas, Reparar. Preparadas: Armadura Arcana, Escudo Arcano, Graxa, Mísseis Mágicos, Teia, Vigor Arcano. Também no livro de magias: Detectar Magia, Queda Suave, Identificar, Disco Flutuante de Tenser, Aumentar/Reduzir, Alarme.',
          tools: 'Ferramentas de Pedreiro, Ferramentas de Ferreiro, Ferramentas de Entalhador, Ferramentas de Oleiro.',
          languages: 'Comum, Anão, Gnômico.',
          equipment: '2 adagas, foco arcano (cajado), Kit de Erudito, livro de magias, túnica; Ferramentas de Pedreiro, 2 algibeiras, roupas de viagem; 37 PO.',
        },
      },
    ],
  },
  {
    id: 'monge', roman: 'X', name: 'Monge', role: 'Especialista',
    primaryStats: ['DES', 'SAB'],
    description: 'Asceta disciplinado que transforma silêncio, respiração e corpo em arma precisa contra o horror.',
    characters: [
      {
        id: 'monge-1',
        name: 'Tadeu',
        epithet: 'Punho-Mudo',
        pronouns: 'ele/dele',
        isNeutral: false,
        level: 3,
        subclass: 'Combatente da Mão Espalmada',
        race: 'Draconato (Prata)',
        background: 'Marinheiro',
        hp: 21,
        ac: 15,
        quote: 'O medo agita o pulso; a quietude encontra a brecha.',
        personality: 'Fez voto de falar só quando for indispensável, e conversa por sinais e pela flauta. Já foi o marinheiro mais briguento do porto, e a calma de hoje é treino diário. Seu silêncio consola mais do que muito discurso.',
        stats: { FOR: 12, DES: 17, CON: 13, INT: 10, SAB: 15, CAR: 8 },
        gear: {
          classKit: 'Lança, 5 adagas, flauta, Kit de Aventureiro',
          classCoins: 11,
          classGold: 50,
          originKit: 'adaga, Ferramentas de Navegador, corda, roupas de viagem',
          originCoins: 20,
          originGold: 50,
          bareAc: 15,
          bareAcNote: 'Defesa sem Armadura',
        },
        details: {
          combat: 'PV 21 · CA 15 (Defesa sem Armadura) · Iniciativa +3 · Deslocamento 12 m · Percepção Passiva 14 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR +3, DES +5, CON +1, INT +0, SAB +2, CAR −1 (treinadas: FOR e DES)',
          attacks: 'Ataque Desarmado +5 (1d6+3 contundente); Lança +5 (1d6+3 perfurante, arremesso 6/18 m); Adaga +5 (1d6+3 perfurante, arremesso 6/18 m).',
          skills: 'Acrobacia +5, Atletismo +3, Percepção +4, Religião +2',
          features: [
            'Artes Marciais: ataque desarmado extra com Ação Bônus.',
            '3 Pontos de Foco por Descanso Curto ou Longo: Torrente de Golpes, Defesa Paciente e Passo do Vento.',
            'Defletir Ataques: Reação reduz o dano em 1d10+6.',
            'Metabolismo Incomum: na Iniciativa, recupera todo o Foco e 1d6+3 PV, 1/Descanso Longo.',
            'Técnica da Mão Espalmada: cada acerto da Torrente de Golpes pode derrubar, empurrar 4,5 m ou desorientar (CD 12).',
          ],
          feats: [
            'Valentão de Taverna: soco de 1d4 que rejoga resultados 1 e empurra 1,5 m; proficiência com armas improvisadas.',
          ],
          traits: 'Visão no Escuro 18 m; Resistência a dano Gélido; Ataque de Sopro (1d10 Gélido, CD 11, 2/Descanso Longo).',
          tools: 'Ferramentas de Navegador, Flauta.',
          languages: 'Comum, Dracônico, Linguagem de Sinais Comum.',
          equipment: 'Lança, 5 adagas, flauta, Kit de Aventureiro; adaga, Ferramentas de Navegador, corda, roupas de viagem; 31 PO.',
        },
      },
      {
        id: 'monge-2',
        name: 'Zofia',
        epithet: 'Do Claustro Alto',
        pronouns: 'ela/dela',
        isNeutral: false,
        level: 3,
        subclass: 'Combatente da Misericórdia',
        race: 'Humana',
        background: 'Guia',
        hp: 21,
        ac: 15,
        quote: 'Nem a pedra fria nem a noite longa dobram uma mente firme.',
        personality: 'Firme, compassiva e sem nenhuma ilusão sobre a morte. Usa uma máscara branca ao lutar e a tira para curar, até mesmo inimigos rendidos. É perfeccionista e trata o próprio cansaço como falha de caráter.',
        stats: { FOR: 10, DES: 17, CON: 13, INT: 12, SAB: 15, CAR: 8 },
        gear: {
          classKit: 'Lança, 5 adagas, Suprimentos de Calígrafo, Kit de Aventureiro',
          classCoins: 11,
          classGold: 50,
          originKit: 'arco curto, 20 flechas, Ferramentas de Cartógrafo, aljava, roupas de viagem, saco de dormir, tenda',
          originCoins: 3,
          originGold: 50,
          originAttacks: ['Arco Curto +5 (1d6+3 perfurante, 24/96 m)'],
          bareAc: 15,
          bareAcNote: 'Defesa sem Armadura',
        },
        details: {
          combat: 'PV 21 · CA 15 (Defesa sem Armadura) · Iniciativa +3 · Deslocamento 12 m · Percepção Passiva 14 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR +2, DES +5, CON +1, INT +1, SAB +2, CAR −1 (treinadas: FOR e DES)',
          attacks: 'Ataque Desarmado +5 (1d6+3 contundente); Lança +5 (1d6+3 perfurante, arremesso 6/18 m); Adaga +5 (1d6+3 perfurante, arremesso 6/18 m).',
          skills: 'Furtividade +5, História +3, Intuição +4, Medicina +4, Percepção +4, Religião +3, Sobrevivência +4',
          features: [
            'Artes Marciais: ataque desarmado extra com Ação Bônus.',
            '3 Pontos de Foco por Descanso Curto ou Longo: Torrente de Golpes, Defesa Paciente e Passo do Vento.',
            'Defletir Ataques: Reação reduz o dano em 1d10+6.',
            'Metabolismo Incomum: na Iniciativa, recupera todo o Foco e 1d6+3 PV, 1/Descanso Longo.',
            'Mão de Cura: 1 Ponto de Foco cura 1d6+2 PV com um toque.',
            'Mão de Dolo: 1 Ponto de Foco soma 1d6+2 de dano Necrótico a um soco.',
          ],
          feats: [
            'Iniciado em Magia (Druida): dois truques e uma magia de 1º círculo (já incluídos).',
            'Curandeiro: com um Kit de Curandeiro, trata feridas em combate; rejoga resultados 1 em dados de cura.',
          ],
          traits: 'Eficiente (Inspiração Heroica após cada Descanso Longo).',
          spells: 'Pelo talento Iniciado em Magia (Druida, SAB): Orientação, Acudir os Moribundos; Curar Ferimentos (1 vez grátis por Descanso Longo).',
          tools: 'Ferramentas de Cartógrafo, Suprimentos de Calígrafo, Kit de Herbalismo.',
          languages: 'Comum, Élfico, Anão.',
          equipment: 'Lança, 5 adagas, Suprimentos de Calígrafo, Kit de Aventureiro; arco curto, 20 flechas, Ferramentas de Cartógrafo, aljava, roupas de viagem, saco de dormir, tenda; 14 PO.',
        },
      },
      {
        id: 'monge-3',
        name: 'Noa',
        epithet: 'Pedra-Fria',
        pronouns: 'elu/delu',
        isNeutral: true,
        level: 3,
        subclass: 'Combatente das Sombras',
        race: 'Gnome das Rochas',
        background: 'Andarilho',
        hp: 21,
        ac: 15,
        quote: 'Meu corpo é o único templo que não pode ser saqueado.',
        personality: 'Pequene, imóvel e fácil de esquecer em um canto, exatamente como prefere. Entalha bichinhos de madeira e os deixa nos bolsos de quem parece triste. Não aceita ordens, só pedidos, e guarda rancor com notável organização.',
        stats: { FOR: 10, DES: 17, CON: 13, INT: 12, SAB: 15, CAR: 8 },
        gear: {
          classKit: 'Lança, 5 adagas, Ferramentas de Entalhador, Kit de Aventureiro',
          classCoins: 11,
          classGold: 50,
          originKit: '2 adagas, Ferramentas de Ladrão, baralho, 2 algibeiras, roupas de viagem, saco de dormir',
          originCoins: 16,
          originGold: 50,
          bareAc: 15,
          bareAcNote: 'Defesa sem Armadura',
        },
        details: {
          combat: 'PV 21 · CA 15 (Defesa sem Armadura) · Iniciativa +3 · Deslocamento 12 m · Percepção Passiva 12 · Dados de Vida 3d8 · Bônus de Proficiência +2',
          saves: 'FOR +2, DES +5, CON +1, INT +1, SAB +2, CAR −1 (treinadas: FOR e DES)',
          attacks: 'Ataque Desarmado +5 (1d6+3 contundente); Lança +5 (1d6+3 perfurante, arremesso 6/18 m); Adaga +5 (1d6+3 perfurante, arremesso 6/18 m).',
          skills: 'Acrobacia +5, Furtividade +5, História +3, Intuição +4',
          features: [
            'Artes Marciais: ataque desarmado extra com Ação Bônus.',
            '3 Pontos de Foco por Descanso Curto ou Longo: Torrente de Golpes, Defesa Paciente e Passo do Vento.',
            'Defletir Ataques: Reação reduz o dano em 1d10+6.',
            'Metabolismo Incomum: na Iniciativa, recupera todo o Foco e 1d6+3 PV, 1/Descanso Longo.',
            'Artes das Sombras: Visão no Escuro de 36 m no total e enxerga dentro da própria Escuridão, que pode mover a cada turno.',
          ],
          feats: [
            'Sortudo: 2 Pontos de Sorte por Descanso Longo para ter Vantagem ou impor Desvantagem.',
          ],
          traits: 'Visão no Escuro 18 m; Vantagem em salvaguardas de INT, SAB e CAR.',
          spells: 'Linhagem gnômica (SAB): Prestidigitação Arcana, Reparar. Artes das Sombras (SAB): Ilusão Menor; Escuridão por 1 Ponto de Foco.',
          tools: 'Ferramentas de Ladrão, Ferramentas de Entalhador.',
          languages: 'Comum, Gnômico, Goblin.',
          equipment: 'Lança, 5 adagas, Ferramentas de Entalhador, Kit de Aventureiro; 2 adagas, Ferramentas de Ladrão, baralho, 2 algibeiras, roupas de viagem, saco de dormir; 27 PO.',
        },
      },
    ],
  },
  {
    id: 'paladino', roman: 'XI', name: 'Paladino', role: 'Linha de Frente',
    primaryStats: ['FOR', 'CAR'],
    description: 'Cavaleiro vinculado a um voto solene. Seu aço sagrado corta a escuridão onde a coragem dos demais vacila.',
    characters: [
      {
        id: 'paladino-1',
        name: 'Dama Isolda',
        epithet: 'Da Aurora',
        pronouns: 'ela/dela',
        isNeutral: false,
        level: 3,
        subclass: 'Juramento da Devoção',
        race: 'Aasimar',
        background: 'Nobre',
        hp: 25,
        ac: 18,
        quote: 'Se eu cair aqui, que seja de frente e com o juramento intacto.',
        personality: 'Nobre no berço e no trato, cumpre a palavra dada mesmo quando custa caro. Inspira confiança imediata, embora seja dura demais consigo mesma. Canta baixinho ao polir a armadura e fica vermelha se alguém escuta.',
        stats: { FOR: 17, DES: 10, CON: 13, INT: 8, SAB: 12, CAR: 15 },
        gear: {
          classKit: 'Cota de malha, escudo, espada longa, 6 azagaias, símbolo sagrado, Kit de Sacerdote',
          classCoins: 9,
          classGold: 150,
          originKit: 'xadrez-do-Dragão, perfume, roupas finas',
          originCoins: 29,
          originGold: 50,
          bareAc: 10,
        },
        details: {
          combat: 'PV 25 · CA 18 · Iniciativa +0 · Deslocamento 9 m · Percepção Passiva 11 · Dados de Vida 3d10 · Bônus de Proficiência +2',
          saves: 'FOR +3, DES +0, CON +1, INT −1, SAB +3, CAR +4 (treinadas: SAB e CAR)',
          attacks: 'Espada Longa +5 (1d8+3 cortante); Azagaia +5 (1d6+3 perfurante, arremesso 9/36 m).',
          skills: 'Atletismo +5, História +1, Intimidação +4, Intuição +3, Medicina +3, Persuasão +4, Religião +1',
          features: [
            'Estilo de Luta: Protetivo (usa o escudo para impor Desvantagem em ataques contra aliados vizinhos).',
            'Mãos Consagradas: reserva de 15 PV de cura por Descanso Longo.',
            'Destruição Divina: 1 uso grátis por Descanso Longo.',
            'Canalizar Divindade 2 usos (recupera 1 no Descanso Curto): inclui Sentido Divino.',
            'Arma Sagrada: Canalizar Divindade soma +2 aos ataques por 10 minutos, com dano Radiante opcional e luz.',
            'Maestria em Arma: Espada Longa (Drenar), Azagaia (Lentidão).',
          ],
          feats: [
            'Habilidoso: três proficiências extras (já incluídas na ficha).',
          ],
          traits: 'Visão no Escuro 18 m; Resistência a dano Necrótico e Radiante; Mãos Curativas (cura 2d4 PV, 1/Descanso Longo); Revelação Celestial (transforma-se por 1 minuto e causa +2 de dano, 1/Descanso Longo).',
          spells: 'CD 12 · ataque mágico +4 (CAR) · espaços: 1º círculo ×3. Preparadas: Bênção, Curar Ferimentos, Comando, Heroísmo. Sempre preparadas: Destruição Divina, Escudo da Fé, Proteção Contra o Bem e o Mal. Traço de aasimar (CAR): Luz.',
          tools: 'Xadrez-do-Dragão.',
          languages: 'Comum, Élfico, Dracônico.',
          equipment: 'Cota de malha, escudo, espada longa, 6 azagaias, símbolo sagrado, Kit de Sacerdote; xadrez-do-Dragão, perfume, roupas finas; 38 PO.',
        },
      },
      {
        id: 'paladino-2',
        name: 'Godfrey',
        epithet: 'Juramento-Pálido',
        pronouns: 'ele/dele',
        isNeutral: false,
        level: 3,
        subclass: 'Juramento da Vingança',
        race: 'Humano',
        background: 'Soldado',
        hp: 34,
        ac: 18,
        quote: 'Prometi guardar este caminho, mesmo que o sol nunca mais volte.',
        personality: 'Veterano cansado que segue em pé por pura promessa. Fala pouco do passado, dorme mal e acorda pronto. É severo com os cruéis, paciente com os assustados e secretamente louco por torta de maçã.',
        stats: { FOR: 17, DES: 10, CON: 14, INT: 8, SAB: 12, CAR: 14 },
        gear: {
          classKit: 'Cota de malha, escudo, espada longa, 6 azagaias, símbolo sagrado, Kit de Sacerdote',
          classCoins: 9,
          classGold: 150,
          originKit: 'lança, arco curto, 20 flechas, Kit de Curandeiro, baralho, aljava, roupas de viagem',
          originCoins: 14,
          originGold: 50,
          originAttacks: ['Lança +5 (1d6+3 perfurante, arremesso 6/18 m)', 'Arco Curto +2 (1d6 perfurante, 24/96 m)'],
          bareAc: 10,
        },
        details: {
          combat: 'PV 34 · CA 18 · Iniciativa +0 · Deslocamento 9 m · Percepção Passiva 13 · Dados de Vida 3d10 · Bônus de Proficiência +2',
          saves: 'FOR +3, DES +0, CON +2, INT −1, SAB +3, CAR +4 (treinadas: SAB e CAR)',
          attacks: 'Espada Longa +5 (1d8+5 cortante); Azagaia +5 (1d6+3 perfurante, arremesso 9/36 m).',
          skills: 'Atletismo +5, Intimidação +4, Intuição +3, Percepção +3, Religião +1',
          features: [
            'Estilo de Luta: Duelismo (+2 de dano com arma em uma mão, já incluído).',
            'Mãos Consagradas: reserva de 15 PV de cura por Descanso Longo.',
            'Destruição Divina: 1 uso grátis por Descanso Longo.',
            'Canalizar Divindade 2 usos (recupera 1 no Descanso Curto): inclui Sentido Divino.',
            'Voto de Inimizade: Canalizar Divindade dá Vantagem nos ataques contra um inimigo por 1 minuto.',
            'Maestria em Arma: Espada Longa (Drenar), Azagaia (Lentidão).',
          ],
          feats: [
            'Atacante Selvagem: 1 vez por turno, joga o dano da arma duas vezes e escolhe o melhor.',
            'Vigoroso: +6 PV máximos (já incluídos).',
          ],
          traits: 'Eficiente (Inspiração Heroica após cada Descanso Longo).',
          spells: 'CD 12 · ataque mágico +4 (CAR) · espaços: 1º círculo ×3. Preparadas: Favor Divino, Curar Ferimentos, Duelo Compelido, Destruição Colérica. Sempre preparadas: Destruição Divina, Marca do Predador, Perdição.',
          tools: 'Baralho.',
          languages: 'Comum, Anão, Orc.',
          equipment: 'Cota de malha, escudo, espada longa, 6 azagaias, símbolo sagrado, Kit de Sacerdote; lança, arco curto, 20 flechas, Kit de Curandeiro, baralho, aljava, roupas de viagem; 23 PO.',
        },
      },
      {
        id: 'paladino-3',
        name: 'Auren',
        epithet: 'Cruz-de-Ferro',
        pronouns: 'elu/delu',
        isNeutral: true,
        level: 3,
        subclass: 'Juramento dos Anciões',
        race: 'Tiferine (Legado Infernal)',
        background: 'Artista',
        hp: 25,
        ac: 18,
        quote: 'Dizem que nasci das trevas. Por isso aprendi a acender velas.',
        personality: 'Radiante e teimose, decidiu que sua origem não escreve seu destino. Planta flores nos chifres da armadura e toca alaúde nas noites ruins. Perdoa rápido demais, menos a si mesme.',
        stats: { FOR: 17, DES: 10, CON: 13, INT: 8, SAB: 12, CAR: 15 },
        gear: {
          classKit: 'Cota de malha, escudo, espada longa, 6 azagaias, símbolo sagrado, Kit de Sacerdote',
          classCoins: 9,
          classGold: 150,
          originKit: 'alaúde, espelho, 2 fantasias, perfume, roupas de viagem',
          originCoins: 11,
          originGold: 50,
          bareAc: 10,
        },
        details: {
          combat: 'PV 25 · CA 18 · Iniciativa +0 · Deslocamento 9 m · Percepção Passiva 11 · Dados de Vida 3d10 · Bônus de Proficiência +2',
          saves: 'FOR +3, DES +0, CON +1, INT −1, SAB +3, CAR +4 (treinadas: SAB e CAR)',
          attacks: 'Espada Longa +5 (1d8+3 cortante); Azagaia +5 (1d6+3 perfurante, arremesso 9/36 m).',
          skills: 'Acrobacia +2, Atuação +4, Medicina +3, Persuasão +4',
          features: [
            'Estilo de Luta: Interceptação (Reação para reduzir em 1d10+2 o dano sofrido por um aliado vizinho).',
            'Mãos Consagradas: reserva de 15 PV de cura por Descanso Longo.',
            'Destruição Divina: 1 uso grátis por Descanso Longo.',
            'Canalizar Divindade 2 usos (recupera 1 no Descanso Curto): inclui Sentido Divino.',
            'A Ira da Natureza: Canalizar Divindade prende inimigos a até 4,5 m com videiras espectrais (salvaguarda de Força, CD 12).',
            'Maestria em Arma: Espada Longa (Drenar), Azagaia (Lentidão).',
          ],
          feats: [
            'Músico: após um descanso, uma canção dá Inspiração Heroica a 2 aliados.',
          ],
          traits: 'Visão no Escuro 18 m; Resistência a dano Ígneo (legado infernal).',
          spells: 'CD 12 · ataque mágico +4 (CAR) · espaços: 1º círculo ×3. Preparadas: Bênção, Curar Ferimentos, Comando, Destruição Cauterizante. Sempre preparadas: Destruição Divina, Falar com Animais, Golpe Constritor. Legado ínfero (CAR): Raio de Fogo, Taumaturgia; Repreensão Diabólica (1 vez grátis por Descanso Longo).',
          tools: 'Alaúde, Flauta, Lira, Violino.',
          languages: 'Comum, Élfico, Anão.',
          equipment: 'Cota de malha, escudo, espada longa, 6 azagaias, símbolo sagrado, Kit de Sacerdote; alaúde, espelho, 2 fantasias, perfume, roupas de viagem; 20 PO.',
        },
      },
    ],
  },
  {
    id: 'patrulheiro', roman: 'XII', name: 'Patrulheiro', role: 'Especialista',
    primaryStats: ['DES', 'SAB'],
    description: 'Caçador das florestas enevoadas (o “Guardião” do Livro do Jogador 2024), especialista em rastros, emboscadas e sobrevivência implacável.',
    characters: [
      {
        id: 'patrulheiro-1',
        name: 'Lúcia',
        epithet: 'Rastro-de-Lobo',
        pronouns: 'ela/dela',
        isNeutral: false,
        level: 3,
        subclass: 'Senhor das Feras',
        race: 'Pequenina',
        background: 'Guia',
        hp: 25,
        ac: 15,
        quote: 'O sangue na neve seca devagar, e sempre aponta o covil.',
        personality: 'Miúda, destemida e inseparável de Cinza, a loba que monta como se fosse um pônei. Fala com animais em tom normal e com nobres em tom de bronca. Tem riso fácil, faro excelente e zero senso de perigo.',
        stats: { FOR: 12, DES: 17, CON: 13, INT: 8, SAB: 15, CAR: 10 },
        gear: {
          classKit: 'Armadura de couro batido, cimitarra, espada curta, arco longo, 20 flechas, aljava, foco druídico (ramo de visco), Kit de Aventureiro',
          classCoins: 7,
          classGold: 150,
          originKit: 'arco curto, 20 flechas, Ferramentas de Cartógrafo, aljava, roupas de viagem, saco de dormir, tenda',
          originCoins: 3,
          originGold: 50,
          originAttacks: ['Arco Curto +7 (1d6+3 perfurante, 24/96 m)'],
          bareAc: 13,
        },
        details: {
          combat: 'PV 25 · CA 15 · Iniciativa +3 · Deslocamento 9 m · Percepção Passiva 14 · Dados de Vida 3d10 · Bônus de Proficiência +2',
          saves: 'FOR +3, DES +5, CON +1, INT −1, SAB +2, CAR +0 (treinadas: FOR e DES)',
          attacks: 'Arco Longo +7 (1d8+3 perfurante, 45/180 m); Espada Curta +5 (1d6+3 perfurante); Cimitarra +5 (1d6+3 cortante).',
          skills: 'Furtividade +5, Lidar com Animais +4, Natureza +1, Percepção +4, Sobrevivência +6 ★ (★ = Especialização)',
          features: [
            'Estilo de Luta: Arquearia (+2 para acertar com arcos, já incluído).',
            'Inimigo Favorito: Marca do Predador grátis 2/Descanso Longo.',
            'Explorador Hábil: uma Especialização e dois idiomas extras.',
            'Companheiro Primal: loba Cinza (Fera da Terra), CA 15, PV 20, mordida +4 (1d8+4), +1d6 e derruba após correr 6 m; age com sua Ação Bônus.',
            'Maestria em Arma: Arco Longo (Lentidão), Espada Curta (Afligir).',
          ],
          feats: [
            'Iniciado em Magia (Druida): dois truques e uma magia de 1º círculo (já incluídos).',
          ],
          traits: 'Sorte (joga de novo todo 1 no d20); Vantagem contra a condição Amedrontado; passa pelo espaço de criaturas maiores; Furtividade Natural (esconde-se atrás de criaturas maiores).',
          spells: 'CD 12 · ataque mágico +4 (SAB) · espaços: 1º círculo ×3. Preparadas: Bom Fruto, Emaranhar, Amizade Animal, Golpe Constritor. Sempre preparadas: Marca do Predador. Pelo talento Iniciado em Magia (Druida, SAB): Orientação, Fagulha Estelar; Curar Ferimentos (1 vez grátis por Descanso Longo).',
          tools: 'Ferramentas de Cartógrafo.',
          languages: 'Comum, Pequenino, Élfico, Orc, Silvestre.',
          equipment: 'Armadura de couro batido, cimitarra, espada curta, arco longo, 20 flechas, aljava, foco druídico (ramo de visco), Kit de Aventureiro; arco curto, 20 flechas, Ferramentas de Cartógrafo, aljava, roupas de viagem, saco de dormir, tenda; 10 PO.',
        },
      },
      {
        id: 'patrulheiro-2',
        name: 'Gregor',
        epithet: 'Do Pinhal Negro',
        pronouns: 'ele/dele',
        isNeutral: false,
        level: 3,
        subclass: 'Vigilante das Sombras',
        race: 'Anão',
        background: 'Criminoso',
        hp: 31,
        ac: 15,
        quote: 'Não acenda fogueira à noite se quiser ver o próximo dia.',
        personality: 'Ex-contrabandista paranoico que transformou a paranoia em profissão. Dorme sentado, come frio e conhece cada trilha do pinhal pelo cheiro. Reclama do grupo o tempo inteiro e é sempre o último a recuar.',
        stats: { FOR: 12, DES: 17, CON: 14, INT: 8, SAB: 14, CAR: 10 },
        gear: {
          classKit: 'Armadura de couro batido, cimitarra, espada curta, arco longo, 20 flechas, aljava, foco druídico (ramo de visco), Kit de Aventureiro',
          classCoins: 7,
          classGold: 150,
          originKit: '2 adagas, Ferramentas de Ladrão, 2 algibeiras, pé de cabra, roupas de viagem',
          originCoins: 16,
          originGold: 50,
          originAttacks: ['Adaga +5 (1d4+3 perfurante, arremesso 6/18 m)'],
          bareAc: 13,
        },
        details: {
          combat: 'PV 31 · CA 15 · Iniciativa +7 · Deslocamento 9 m · Percepção Passiva 14 · Dados de Vida 3d10 · Bônus de Proficiência +2',
          saves: 'FOR +3, DES +5, CON +2, INT −1, SAB +2, CAR +0 (treinadas: FOR e DES)',
          attacks: 'Espada Curta +5 (1d6+3 perfurante); Cimitarra +5 (1d6+3 cortante); Arco Longo +5 (1d8+3 perfurante, 45/180 m).',
          skills: 'Atletismo +3, Furtividade +7 ★, Percepção +4, Prestidigitação +5, Sobrevivência +4 (★ = Especialização)',
          features: [
            'Estilo de Luta: Combate com Duas Armas (soma o modificador ao dano do segundo ataque).',
            'Inimigo Favorito: Marca do Predador grátis 2/Descanso Longo.',
            'Explorador Hábil: uma Especialização e dois idiomas extras.',
            'Emboscador das Sombras: +2 na Iniciativa (já incluído), +3 m no primeiro turno e +2d6 de dano Psíquico em um acerto, 2/Descanso Longo.',
            'Visão Umbrosa: invisível na Escuridão para quem depende de Visão no Escuro.',
            'Maestria em Arma: Espada Curta (Afligir), Cimitarra (Ágil).',
          ],
          feats: [
            'Alerta: soma +2 na Iniciativa e pode trocá-la com a de um aliado.',
          ],
          traits: 'Visão no Escuro 36 m; Resistência a dano Venenoso e Vantagem contra a condição Envenenado; Tenacidade Anã (+3 PV, já incluídos); Conhecimento de Pedras (sentir vibrações na pedra, 2/Descanso Longo); alcance total da Visão no Escuro: 54 m, pela Visão Umbrosa.',
          spells: 'CD 12 · ataque mágico +4 (SAB) · espaços: 1º círculo ×3. Preparadas: Curar Ferimentos, Golpe Constritor, Névoa Obscurecente, Passos Largos. Sempre preparadas: Marca do Predador, Disfarçar-se.',
          tools: 'Ferramentas de Ladrão.',
          languages: 'Comum, Anão, Goblin, Élfico, Subcomum.',
          equipment: 'Armadura de couro batido, cimitarra, espada curta, arco longo, 20 flechas, aljava, foco druídico (ramo de visco), Kit de Aventureiro; 2 adagas, Ferramentas de Ladrão, 2 algibeiras, pé de cabra, roupas de viagem; 23 PO.',
        },
      },
      {
        id: 'patrulheiro-3',
        name: 'Yael',
        epithet: 'Arco-de-Teixo',
        pronouns: 'elu/delu',
        isNeutral: true,
        level: 3,
        subclass: 'Andarilho Feérico',
        race: 'Draconate (Verde)',
        background: 'Andarilho',
        hp: 25,
        ac: 15,
        quote: 'Uma flecha bem posta poupa dez golpes no escuro.',
        personality: 'Voltou de um passeio de uma tarde em Faéria e descobriu que dez anos tinham passado. Desde então vive sem pressa, com um encanto meio triste e uma mira assustadora. Guarda promessas como quem guarda relíquias.',
        stats: { FOR: 12, DES: 17, CON: 13, INT: 8, SAB: 15, CAR: 10 },
        gear: {
          classKit: 'Armadura de couro batido, cimitarra, espada curta, arco longo, 20 flechas, aljava, foco druídico (ramo de visco), Kit de Aventureiro',
          classCoins: 7,
          classGold: 150,
          originKit: '2 adagas, Ferramentas de Ladrão, baralho, 2 algibeiras, roupas de viagem, saco de dormir',
          originCoins: 16,
          originGold: 50,
          originAttacks: ['Adaga +5 (1d4+3 perfurante, arremesso 6/18 m)'],
          bareAc: 13,
        },
        details: {
          combat: 'PV 25 · CA 15 · Iniciativa +3 · Deslocamento 9 m · Percepção Passiva 16 · Dados de Vida 3d10 · Bônus de Proficiência +2',
          saves: 'FOR +3, DES +5, CON +1, INT −1, SAB +2, CAR +0 (treinadas: FOR e DES)',
          attacks: 'Arco Longo +7 (1d8+3 perfurante, 45/180 m); Espada Curta +5 (1d6+3 perfurante); Cimitarra +5 (1d6+3 cortante).',
          skills: 'Atletismo +3, Furtividade +5, Intuição +4, Percepção +6 ★, Persuasão +4, Sobrevivência +4 (★ = Especialização)',
          features: [
            'Estilo de Luta: Arquearia (+2 para acertar com arcos, já incluído).',
            'Inimigo Favorito: Marca do Predador grátis 2/Descanso Longo.',
            'Explorador Hábil: uma Especialização e dois idiomas extras.',
            'Golpes Terríveis: +1d4 de dano Psíquico, 1 vez por turno.',
            'Glamour Transcendental: +2 em todos os testes de Carisma (já incluído em Persuasão).',
            'Dádiva de Faéria: flores desabrocham na cabeça a cada amanhecer.',
            'Maestria em Arma: Arco Longo (Lentidão), Espada Curta (Afligir).',
          ],
          feats: [
            'Sortudo: 2 Pontos de Sorte por Descanso Longo para ter Vantagem ou impor Desvantagem.',
          ],
          traits: 'Visão no Escuro 18 m; Resistência a dano Venenoso; Ataque de Sopro (1d10 Venenoso, CD 11, 2/Descanso Longo).',
          spells: 'CD 12 · ataque mágico +4 (SAB) · espaços: 1º círculo ×3. Preparadas: Curar Ferimentos, Saraivada de Espinhos, Emaranhar, Detectar Magia. Sempre preparadas: Marca do Predador, Enfeitiçar Pessoa.',
          tools: 'Ferramentas de Ladrão.',
          languages: 'Comum, Dracônico, Élfico, Gnômico, Silvestre.',
          equipment: 'Armadura de couro batido, cimitarra, espada curta, arco longo, 20 flechas, aljava, foco druídico (ramo de visco), Kit de Aventureiro; 2 adagas, Ferramentas de Ladrão, baralho, 2 algibeiras, roupas de viagem, saco de dormir; 23 PO.',
        },
      },
    ],
  },
];

/* =====================================================================
 * 3. RENDERIZAÇÃO DE RETRATOS (FUNÇÕES ISOLADAS)
 * ===================================================================== */
const PORTRAIT_SCENES = ['castelo', 'floresta-perto', 'cemiterio'];

const ARCH_OUTLINE = `
  <svg class="arch-outline" viewBox="0 0 300 400" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M1.5 398.5V150Q15 49 150 1.5Q285 49 298.5 150V398.5Z" stroke-width="2.5" vector-effect="non-scaling-stroke" />
    <path d="M10 391V153Q23 58 150 12Q277 58 290 153V391Z" stroke-width="1" opacity="0.55" vector-effect="non-scaling-stroke" />
  </svg>
`;

// Enquanto não houver foto em CHARACTER_IMAGES, mostra uma cena com o emblema da classe
function buildPortraitPlaceholderMarkup(characterId, classId) {
  const n = parseInt(characterId.split('-')[1], 10) || 1;
  const scene = PORTRAIT_SCENES[(n - 1) % PORTRAIT_SCENES.length];
  return `
    <div class="arch-moon"></div>
    <img class="arch-scene is-${scene}" src="assets/${scene}.svg" alt="" loading="lazy" />
    <div class="arch-emblem" aria-hidden="true">${CLASS_ICONS[classId] || ''}</div>
    <div class="arch-fog"></div>
  `;
}

function renderCharacterPortrait(character, cls) {
  const rawUrl = CHARACTER_IMAGES[character.id];
  const imageUrl = typeof rawUrl === 'string' ? rawUrl.trim() : '';
  const inner = imageUrl
    ? `<img
        class="portrait-img"
        src="${imageUrl}"
        alt="Retrato de ${character.name} (${cls.name})"
        loading="lazy"
        onerror="handlePortraitError(this, '${character.id}')"
      />`
    : buildPortraitPlaceholderMarkup(character.id, cls.id);
  return `<div style="position: relative;"><div class="arch-window">${inner}</div>${ARCH_OUTLINE}</div>`;
}

function handlePortraitError(img, charId) {
  const inner = img.closest('.arch-window');
  if (!inner) return;
  inner.innerHTML = buildPortraitPlaceholderMarkup(charId, charId.split('-')[0]);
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
      <path d="M40 5 C49 4, 56 10, 64 14 C71 18, 76 26, 75 35 C74 44, 77 52, 70 60 C63 68, 55 75, 45 75 C35 75, 25 76, 17 69 C9 62, 5 52, 6 42 C7 32, 4 23, 12 16 C20 9, 30 6, 40 5 Z" fill="#a3182a" stroke="#d42f43" stroke-width="2" />
      <circle cx="40" cy="40" r="22" fill="none" stroke="#f3c3c9" stroke-width="1.2" opacity="0.7" />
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
  const wrap = activeBtn.closest('.nav-wrapper');
  wrap?.scrollTo({ left: activeBtn.offsetLeft - (wrap.clientWidth - activeBtn.offsetWidth) / 2, behavior: 'smooth' });
  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
}

/* =====================================================================
 * 8. GERENCIADOR DE TRANSIÇÕES DIRECIONAIS (COREOGRAFIA)
 * ===================================================================== */
// Pequena revoada que cruza a tela no sentido da navegação
function releaseBats(isForward) {
  const flock = document.getElementById('bat-flock');
  const shape = document.querySelector('.bat svg');
  if (!flock || !shape) return;
  const count = window.innerWidth < 700 ? 4 : 6;
  const rand = (min, max) => min + Math.random() * (max - min);
  for (let i = 0; i < count; i++) {
    const bat = document.createElement('span');
    bat.className = `flock-bat${isForward ? '' : ' to-right'}`;
    bat.style.setProperty('--y', `${14 + ((i + Math.random()) / count) * 58}vh`);
    bat.style.setProperty('--size', `${rand(20, 46)}px`);
    bat.style.setProperty('--time', `${rand(0.9, 1.35)}s`);
    bat.style.setProperty('--wait', `${rand(0, 0.22)}s`);
    bat.style.setProperty('--drift', `${rand(-9, 9)}vh`);
    bat.appendChild(shape.cloneNode(true));
    bat.addEventListener('animationend', () => bat.remove());
    flock.appendChild(bat);
  }
}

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
    updateSceneDim();
    renderTarget();
    views[targetTab].classList.add('active');
    window.scrollTo({ top: 0 });
    return;
  }

  state.isTransitioning = true;
  GothicAudio.playPageSwoosh(isForward);
  ashSystem.triggerPulse(direction);

  // Véu de bruma e morcegos
  releaseBats(isForward);
  const mist = document.getElementById('mist-transition');
  mist.className = 'mist-transition';
  void mist.offsetWidth;
  mist.classList.add('active', isForward ? 'dir-forward' : 'dir-back');

  // Saída suave da página atual
  const outEl = views[prevTab];
  outEl.classList.remove('enter-forward', 'enter-back', 'active');
  outEl.classList.add(isForward ? 'exit-forward' : 'exit-back');

  // Quando a página atual já sumiu, troca o conteúdo e faz scroll instantâneo
  setTimeout(() => {
    outEl.className = 'view-section';
    state.activeTab = targetTab;
    updateSceneDim();
    state.confirmingClear = false;
    renderTarget();
    window.scrollTo({ top: 0, behavior: 'auto' });

    const inEl = views[targetTab];
    inEl.className = 'view-section active';
    inEl.classList.add(isForward ? 'enter-forward' : 'enter-back');
  }, 250);

  // Libera trava ao fim da bruma (os morcegos terminam o voo sozinhos)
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
            <span class="class-cta">${classAvailability(cls)} →</span>
          </div>
        </button>
      `
    )
    .join('');
}

function classAvailability(cls) {
  const total = cls.characters.length;
  const free = cls.characters.filter((ch) => !findClaimByOther(ch.id)).length;
  if (free === total) return `Ver ${total} opções`;
  return free === 0 ? 'Todos escolhidos' : `${free} de ${total} ${free === 1 ? 'livre' : 'livres'}`;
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
  if (char.subclass) pills.push(`<span class="meta-pill">${escapeHtml(char.subclass)}</span>`);
  if (char.background) pills.push(`<span class="meta-pill">${escapeHtml(char.background)}</span>`);
  if (!pills.length) return '';
  return `<div class="char-meta-row">${pills.join('')}</div>`;
}

let vitalSeq = 0;
// Nível, vida e CA em medidores separados. O número é texto real; o desenho é decorativo.
function renderCharVitals(char) {
  const id = `vital-${++vitalSeq}`;
  const HEART = 'M40 72C18 55 5 42 5 26C5 14 14 7 23 7C31 7 37 11 40 18C43 11 49 7 57 7C66 7 75 14 75 26C75 42 62 55 40 72Z';
  const SHIELD = 'M40 4C49 10 60 13 72 13C73 42 64 63 40 76C16 63 7 42 8 13C20 13 31 10 40 4Z';
  const items = [];
  if (char.level) items.push(['level', char.level, 'Nível', `
    <g class="level-ring" fill="none" stroke="#b7c9d9">
      <circle cx="40" cy="40" r="37" stroke-width="1.4" stroke-dasharray="2 6.3" opacity="0.8" />
    </g>
    <path d="M40 8L68 24V56L40 72L12 56V24Z" fill="#22303d" stroke="#b7c9d9" stroke-width="2" />
    <path d="M40 8L60 51H20ZM12 24L20 51L40 72L60 51L68 24M12 56L20 51M68 56L60 51" fill="none" stroke="#b7c9d9" stroke-width="1" opacity="0.38" />`]);
  if (char.hp) items.push(['hp', char.hp, 'Pontos de Vida', `
    <clipPath id="${id}-h"><path d="${HEART}" /></clipPath>
    <path d="${HEART}" fill="#2c0a11" />
    <g clip-path="url(#${id}-h)">
      <path class="blood-wave" d="M0 24q10 -6 20 0t20 0t20 0t20 0t20 0t20 0V80H0Z" fill="#b81d31" />
    </g>
    <path d="${HEART}" fill="none" stroke="#f0707f" stroke-width="2" />`]);
  if (char.ac) items.push(['ac', char.ac, 'Classe de Armadura', `
    <clipPath id="${id}-s"><path d="${SHIELD}" /></clipPath>
    <path d="${SHIELD}" fill="#3a4d60" />
    <g clip-path="url(#${id}-s)">
      <path d="M40 0H80V80H40Z" fill="#2b3b4b" />
      <path class="shield-glint" d="M0 -10H16L-8 90H-24Z" fill="#fff" opacity="0.28" />
    </g>
    <path d="${SHIELD}" fill="none" stroke="#dbe5ed" stroke-width="2.2" />`]);
  if (!items.length) return '';
  return `<div class="vitals">${items
    .map(
      ([key, value, label, art]) => `
        <div class="vital vital-${key}">
          <div class="vital-shape">
            <svg viewBox="0 0 80 80" aria-hidden="true">${art}</svg>
            <span class="vital-num tabular">${value}</span>
          </div>
          <span class="vital-label">${label}</span>
        </div>`
    )
    .join('')}</div>`;
}

function renderCharPersonality(char) {
  if (!char.personality) return '';
  return `
    <div class="char-personality">
      <strong>Personalidade</strong>
      <p>${escapeHtml(char.personality)}</p>
    </div>
  `;
}

function renderSheetItem(label, value) {
  if (!value || value.length === 0) return '';
  const body = Array.isArray(value)
    ? `<ul>${value.map((v) => `<li>${escapeHtml(v)}</li>`).join('')}</ul>`
    : escapeHtml(value);
  return `<div class="sheet-detail-item full-span"><strong>${label}</strong>${body}</div>`;
}

function renderCharSheetDetails(char) {
  if (!char.details) return '';
  const d = char.details;
  const items = [
    renderSheetItem('Combate', d.combat),
    renderSheetItem('Salvaguardas', d.saves),
    renderSheetItem('Ataques', d.attacks),
    renderSheetItem('Perícias', d.skills),
    renderSheetItem('Características de Classe', d.features),
    renderSheetItem('Truques e Magias', d.spells),
    renderSheetItem('Talentos', d.feats),
    renderSheetItem('Traços da Espécie', d.traits),
    renderSheetItem('Ferramentas e Instrumentos', d.tools),
    renderSheetItem('Idiomas', d.languages),
    renderSheetItem('Equipamento Inicial', d.equipment),
  ].join('');

  return `
    <div class="sheet-details-box">
      <div class="stats-header" style="margin-bottom: 4px;">
        <span>Ficha Completa${char.level ? ` (Nível ${char.level})` : ''}</span>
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
          const claimedByOther = findClaimByOther(char.id);

          return `
            <article
              id="card-${char.id}"
              class="tome-card interactive-card char-card stagger-card ${isSelected ? 'is-selected' : ''} ${claimedByOther ? 'is-claimed' : ''}"
              style="animation-delay: ${i * 60 + 50}ms;"
            >
              <span class="sheen-layer" aria-hidden="true"></span>
              <div style="position: relative;" class="portrait-wrap">
                ${claimedByOther ? `<span class="claimed-badge">Escolhido por ${escapeHtml(claimedByOther.playerName || 'outra pessoa')}</span>` : ''}
                ${renderCharacterPortrait(char, cls)}
                ${isSelected ? getWaxSealSvg(false) : ''}
              </div>

              <div>
                <h3 class="char-name">${char.name}</h3>
                <div class="char-epithet">${char.epithet}</div>
                ${renderCharMetaPills(char)}
              </div>

              ${renderCharVitals(char)}

              <blockquote class="char-quote">“${char.quote}”</blockquote>
              ${renderCharPersonality(char)}

              <div>
                <div class="stats-header">
                  <span>Atributos (toque na sigla)</span>
                  <span>Valor (Mod.)</span>
                </div>
                <div class="stats-list">
                  ${renderStatsRows(char.stats)}
                </div>
              </div>

              ${char.details ? `
                <details class="sheet-toggle">
                  <summary>Ver ficha completa</summary>
                  ${renderCharSheetDetails(char)}
                </details>
              ` : ''}

              <div class="card-actions">
                <button
                  type="button"
                  class="btn ${isSelected || claimedByOther ? '' : 'btn-crimson'}"
                  ${claimedByOther ? 'disabled' : ''}
                  style="width: 100%;"
                  onclick="openGearDialog('${cls.id}', '${char.id}')"
                >
                  ${claimedByOther ? 'Indisponível' : isSelected ? 'Escolhido' : 'Escolher Personagem'}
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

/* Equipamento inicial: pacote pronto ("kit") ou dinheiro ("gold"), separadamente
   para a classe e para o antecedente, como no Livro do Jogador. */
const DEFAULT_GEAR = { cls: 'kit', origin: 'kit' };

function normalizeGear(gear) {
  return {
    cls: gear?.cls === 'gold' ? 'gold' : 'kit',
    origin: gear?.origin === 'gold' ? 'gold' : 'kit',
  };
}

const plainText = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

const upperFirst = (s) => s[0].toUpperCase() + s.slice(1);

// Devolve o personagem com CA, ataques e equipamento de acordo com a escolha
function applyGear(char, rawGear) {
  const g = char.gear;
  if (!g || !char.details) return char;
  const gear = normalizeGear(rawGear);
  const hasClassKit = gear.cls === 'kit';
  const hasOriginKit = gear.origin === 'kit';
  const items = [hasClassKit ? g.classKit : '', hasOriginKit ? g.originKit : ''].filter(Boolean);
  const coins = (hasClassKit ? g.classCoins : g.classGold) + (hasOriginKit ? g.originCoins : g.originGold);

  // Ataques que não dependem de comprar arma continuam sempre na ficha
  const natural = /^(Golpe dançante|Ataque Desarmado|Lâmina Psíquica)|arma de pacto/;
  const owned = plainText(items.join(' '));
  const mainAttacks = char.details.attacks
    .replace(/\.$/, '')
    .split(/; (?![^(]*\))/)
    .filter((a) => natural.test(a) || owned.includes(plainText(a.split(/ [+−]\d/)[0])));
  const spareAttacks = hasOriginKit ? g.originAttacks || [] : [];
  if (mainAttacks.length + spareAttacks.length === 0) {
    const str = calcMod(char.stats.FOR);
    mainAttacks.push(`Ataque Desarmado ${str + 2 >= 0 ? '+' : '−'}${Math.abs(str + 2)} (${Math.max(0, 1 + str)} contundente)`);
  }

  const ac = hasClassKit ? char.ac : g.bareAc;
  const combat = hasClassKit
    ? char.details.combat
    : char.details.combat.replace(/CA \d+( \([^)]*\))?/, `CA ${ac}${g.bareAcNote ? ` (${g.bareAcNote})` : ''}`);
  const equipment = `${upperFirst([...items, `${coins} PO`].join('; '))}.`;

  return {
    ...char,
    ac,
    coins,
    mainAttacks,
    spareAttacks,
    details: { ...char.details, combat, equipment, attacks: `${[...mainAttacks, ...spareAttacks].join('; ')}.` },
  };
}

function gearOption(group, value, title, text, checked) {
  return `
    <label class="gear-option">
      <input type="radio" name="gear-${group}" value="${value}" ${checked ? 'checked' : ''} />
      <span class="gear-option-body">
        <strong>${title}</strong>
        <span>${escapeHtml(text)}</span>
      </span>
    </label>
  `;
}

// editOnly: já é o personagem da pessoa e ela só quer trocar o equipamento
function openGearDialog(classId, characterId, editOnly = false) {
  if (state.isTransitioning || isChoosing) return;
  const cls = CLASSES_DATA.find((c) => c.id === classId);
  const char = cls?.characters.find((ch) => ch.id === characterId);
  if (!char) return;
  if (!char.gear) {
    chooseCharacter(classId, characterId);
    return;
  }

  const g = char.gear;
  const current =
    state.chosenCharacter?.characterId === characterId ? normalizeGear(state.chosenCharacter.gear) : DEFAULT_GEAR;
  const coinsText = (n) => (n >= 0 ? ` e ${n} PO` : `. Custa ${-n} PO a mais, pagas com o dinheiro do antecedente`);
  const dialog = document.getElementById('gear-dialog');

  dialog.innerHTML = `
    <form method="dialog" class="gear-form">
      <h2 id="gear-title">Equipamento de ${escapeHtml(char.name)}</h2>
      <p class="gear-intro">Pegue o material pronto ou fique com o dinheiro para fazer suas próprias compras.</p>

      <fieldset class="gear-group">
        <legend>Da classe: ${cls.name}</legend>
        ${gearOption('cls', 'kit', 'Material básico', `${upperFirst(g.classKit)}${coinsText(g.classCoins)}.`, current.cls === 'kit')}
        ${gearOption('cls', 'gold', `${g.classGold} PO em dinheiro`, 'Nenhum item. Você compra tudo.', current.cls === 'gold')}
      </fieldset>

      <fieldset class="gear-group">
        <legend>Do antecedente: ${escapeHtml(char.background)}</legend>
        ${gearOption('origin', 'kit', 'Material básico', `${upperFirst(g.originKit)}${coinsText(g.originCoins)}.`, current.origin === 'kit')}
        ${gearOption('origin', 'gold', `${g.originGold} PO em dinheiro`, 'Nenhum item. Você compra tudo.', current.origin === 'gold')}
      </fieldset>

      <p id="gear-summary" class="gear-summary" aria-live="polite"></p>

      <div class="gear-actions">
        <button type="button" class="btn btn-ghost" data-close>Cancelar</button>
        <button type="submit" class="btn btn-crimson">${editOnly ? 'Salvar equipamento' : `Escolher ${escapeHtml(char.name)}`}</button>
      </div>
    </form>
  `;

  const form = dialog.querySelector('form');
  const readGear = () => {
    const data = new FormData(form);
    return normalizeGear({ cls: data.get('gear-cls'), origin: data.get('gear-origin') });
  };
  const updateSummary = () => {
    const gear = readGear();
    const result = applyGear(char, gear);
    const missing =
      gear.cls === 'gold'
        ? ` Compre armas${result.ac < char.ac ? ', armadura' : ''}${classId === 'mago' ? ', livro de magias' : ''} e o que mais precisar antes da aventura.`
        : '';
    dialog.querySelector('#gear-summary').innerHTML =
      `Você começa com <strong>${result.coins} PO</strong> e <strong>CA ${result.ac}</strong>.${missing}`;
  };
  updateSummary();
  form.addEventListener('change', updateSummary);
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', () => {
    const gear = readGear();
    if (editOnly) {
      state.chosenCharacter = { classId, characterId, gear };
      // A tela é redesenhada: preserva o que foi digitado e ainda não foi salvo
      state.playerName = document.getElementById('player-name-input')?.value ?? state.playerName;
      state.playerNotes = document.getElementById('player-notes-input')?.value ?? state.playerNotes;
      saveCharacter();
      renderSelectedView();
      showToast('Equipamento atualizado!');
    } else {
      chooseCharacter(classId, characterId, gear);
    }
  });
  dialog.showModal();
}

let isChoosing = false;
async function chooseCharacter(classId, characterId, gear = DEFAULT_GEAR) {
  if (state.isTransitioning || isChoosing) return;

  // Com a mesa conectada, a escolha só vale depois que o banco confirma a reserva
  if (cloudTable) {
    isChoosing = true;
    const result = await cloudTable.claim(classId, characterId);
    isChoosing = false;
    if (result.status === 'taken') {
      showToast(`Tarde demais: ${result.by || 'outra pessoa'} já escolheu este personagem.`);
      return;
    }
    if (result.status === 'error') {
      showToast('Não consegui falar com a mesa. Confira a internet e tente de novo.');
      return;
    }
  }

  state.chosenCharacter = { classId, characterId, gear: normalizeGear(gear) };
  saveCharacter();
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

  if (char) {
    const sealed = { 'ela/dela': 'selada', 'elu/delu': 'selade' }[char.pronouns] || 'selado';
    showToast(`${char.name} foi ${sealed} pelas Brumas!`);
  }

  setTimeout(() => {
    switchTab('selected');
  }, 420);
}

async function handleClearChoice() {
  if (!state.confirmingClear) {
    state.confirmingClear = true;
    renderSelectedView();
    return;
  }
  if (cloudTable && !(await cloudTable.release(state.campaignCode, state.chosenCharacter.characterId))) {
    showToast('Não consegui falar com a mesa. Confira a internet e tente de novo.');
    return;
  }
  state.chosenCharacter = null;
  state.confirmingClear = false;
  saveCharacter();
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
  const baseChar = cls?.characters.find((ch) => ch.id === state.chosenCharacter.characterId);
  if (!cls || !baseChar) return;
  const char = applyGear(baseChar, state.chosenCharacter.gear);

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
          ${renderCharVitals(char)}
          <blockquote class="char-quote" style="font-size: 1.08rem;">“${char.quote}”</blockquote>
          ${renderCharPersonality(char)}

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
            <button id="sheet-btn" type="button" class="btn btn-crimson" onclick="downloadOfficialSheet()">
              Baixar Ficha Oficial (PDF)
            </button>
            ${baseChar.gear ? `
              <button type="button" class="btn" onclick="openGearDialog('${cls.id}', '${char.id}', true)">
                Trocar Equipamento
              </button>
            ` : ''}
            <button type="button" class="btn" onclick="copyCharacterSummary()">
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

async function savePlayerMetaNow() {
  savePlayerMetaLocal();
  if (state.chosenCharacter) {
    const saved = await syncSelectionToCloud();
    if (saved) showToast(cloudTable ? 'Dados atualizados na mesa!' : 'Dados salvos neste aparelho!');
    else if (state.chosenCharacter) showToast('Não consegui falar com a mesa. Tente de novo.');
  } else {
    showToast('Nome salvo!');
  }
}

async function updateCampaignCode() {
  const input = document.getElementById('campaign-code-input');
  if (!input) return;
  const clean = input.value.trim().toLowerCase().replace(/[^a-z0-9-_]/g, '-') || 'barovia-principal';
  if (clean === state.campaignCode) return;
  const oldTable = state.campaignCode;
  state.campaignCode = clean;
  savePlayerMetaLocal();
  showToast(`Mesa alterada para: ${clean}`);
  try {
    await cloudTable?.changeTable(oldTable);
  } catch (e) {
    showToast('Não consegui abrir essa mesa. Tente de novo.');
  }
  if (state.activeTab === 'party') renderPartyView();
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
              playerName: state.playerName || 'Você',
              playerNotes: state.playerNotes || '',
            },
          ]
        : [];

  container.innerHTML = `
    <div class="section-top-bar">
      <div>
        <h2>A Mesa</h2>
        <p>Acompanhe em tempo real os personagens já escolhidos pelo seu grupo.</p>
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
                      ${isMine ? getWaxSealSvg(false) : ''}
                    </div>
                    <div>
                      <h3 class="char-name">${char.name}</h3>
                      <div class="char-epithet">${cls.name} · ${char.epithet}</div>
                    </div>
                    <div style="font-family: var(--font-ui); font-size: 0.9rem; color: var(--ink-primary);">
                      <strong>Jogador:</strong> ${escapeHtml(m.playerName || 'Anônimo')} ${isMine ? '<span style="color:var(--moon);">(Você)</span>' : ''}
                    </div>
                    ${
                      m.playerNotes
                        ? `<p style="font-size: 0.88rem; color: var(--ink-secondary); border-left: 2px solid var(--moon-dim); padding-left: 8px;">${escapeHtml(m.playerNotes)}</p>`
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

/* =====================================================================
 * 11. MESA COMPARTILHADA (firebase.js preenche cloudTable quando conecta)
 * ===================================================================== */
let cloudTable = null;

function findClaimByOther(characterId) {
  const myUid = state.currentUser?.uid || null;
  return state.partyMembers.find(
    (m) => m.campaignCode === state.campaignCode && m.characterId === characterId && m.uid !== myUid
  );
}

async function syncSelectionToCloud() {
  if (!cloudTable || !state.chosenCharacter) return true;
  const { classId, characterId } = state.chosenCharacter;
  const result = await cloudTable.claim(classId, characterId);
  if (result.status === 'taken') loseLocalChoice(result.by);
  return result.status === 'ok';
}

// Alguém reservou este personagem antes: desfaz a escolha guardada no aparelho
function loseLocalChoice(playerName) {
  const { classId, characterId } = state.chosenCharacter;
  const cls = CLASSES_DATA.find((c) => c.id === classId);
  const char = cls?.characters.find((ch) => ch.id === characterId);
  state.chosenCharacter = null;
  saveCharacter();
  updateSelectedDot();
  if (state.activeTab === 'selected') renderSelectedView();
  refreshPartyViews(true);
  showToast(`${char?.name || 'Este personagem'} já foi escolhido por ${playerName || 'outra pessoa'}.`);
}

// Redesenha a tela atual quando a mesa muda, sem repetir animações nem fechar fichas abertas
let lastPartyKey = '';
function refreshPartyViews(force = false) {
  const key = state.partyMembers
    .map((m) => [m.characterId, m.uid, m.playerName, m.playerNotes].join('|'))
    .sort()
    .join('\n');
  if (key === lastPartyKey && !force) return;
  lastPartyKey = key;

  const view = document.getElementById(`view-${state.activeTab}`);
  const render = { classes: renderClassesGrid, characters: renderCharactersView, party: renderPartyView }[state.activeTab];
  if (!render) return;

  const openCards = [...view.querySelectorAll('.sheet-toggle[open]')].map((d) => d.closest('.char-card').id);
  const typing = document.activeElement?.id === 'campaign-code-input' ? document.activeElement.value : null;
  render();
  view.querySelectorAll('.stagger-card').forEach((el) => el.classList.remove('stagger-card'));
  openCards.forEach((id) => document.getElementById(id)?.querySelector('.sheet-toggle')?.setAttribute('open', ''));
  if (typing !== null) {
    const input = document.getElementById('campaign-code-input');
    input.value = typing;
    input.focus();
  }
}

function setSyncPill(mode, label) {
  const pill = document.getElementById('sync-status-pill');
  const text = document.getElementById('sync-status-text');
  if (!pill || !text) return;
  pill.classList.remove('online', 'syncing');
  if (mode === 'online') pill.classList.add('online');
  if (mode === 'syncing') pill.classList.add('syncing');
  text.textContent = label;
}

async function downloadOfficialSheet() {
  const btn = document.getElementById('sheet-btn');
  const cls = CLASSES_DATA.find((c) => c.id === state.chosenCharacter?.classId);
  const base = cls?.characters.find((ch) => ch.id === state.chosenCharacter.characterId);
  if (!btn || !base || btn.disabled) return;
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Escrevendo a ficha...';
  try {
    const { downloadSheet } = await import('./ficha.js');
    await downloadSheet({
      char: applyGear(base, state.chosenCharacter.gear),
      cls,
      playerName: document.getElementById('player-name-input')?.value ?? state.playerName,
      playerNotes: document.getElementById('player-notes-input')?.value ?? state.playerNotes,
    });
    showToast('Ficha pronta! Ela continua editável.');
  } catch (e) {
    console.warn('Falha ao gerar a ficha:', e);
    showToast('Não consegui gerar a ficha. Confira a internet e tente de novo.');
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}

function copyCharacterSummary() {
  if (!state.chosenCharacter) return;
  const cls = CLASSES_DATA.find((c) => c.id === state.chosenCharacter.classId);
  const baseChar = cls?.characters.find((ch) => ch.id === state.chosenCharacter.characterId);
  if (!cls || !baseChar) return;
  const char = applyGear(baseChar, state.chosenCharacter.gear);

  const statsLine = STAT_KEYS.map(
    (key) => `${key} ${char.stats[key]} (${formatMod(char.stats[key])})`
  ).join(' | ');

  const text = [
    `${char.name} — ${char.epithet} (${cls.name}${char.level ? ` nível ${char.level}` : ''}${char.subclass ? ` · ${char.subclass}` : ''})`,
    char.pronouns || char.race || char.background
      ? [char.pronouns, char.race, char.background].filter(Boolean).join(' · ')
      : '',
    `"${char.quote}"`,
    char.personality ? `Personalidade: ${char.personality}` : '',
    `Atributos: ${statsLine}`,
    char.details?.combat ? `Combate: ${char.details.combat}` : '',
    char.details?.saves ? `Salvaguardas: ${char.details.saves}` : '',
    char.details?.attacks ? `Ataques: ${char.details.attacks}` : '',
    char.details?.skills ? `Perícias: ${char.details.skills}` : '',
    char.details?.features ? `Características: ${char.details.features.join(' ')}` : '',
    char.details?.spells ? `Magias: ${char.details.spells}` : '',
    char.details?.feats ? `Talentos: ${char.details.feats.join(' ')}` : '',
    char.details?.traits ? `Traços da espécie: ${char.details.traits}` : '',
    char.details?.tools ? `Ferramentas: ${char.details.tools}` : '',
    char.details?.languages ? `Idiomas: ${char.details.languages}` : '',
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
 * 11.1 CENÁRIO: PARALAXE, ESCURECIMENTO AO ROLAR E GOTA NOS BOTÕES
 * ===================================================================== */
function updateSceneDim() {
  const scene = document.querySelector('.world-backdrop');
  if (!scene) return;
  const progress = Math.min(1, window.scrollY / (window.innerHeight * 0.7));
  scene.style.setProperty('--scene-dim', state.activeTab === 'guide' ? (progress * 0.72).toFixed(2) : '0.72');
}

function initScene() {
  updateSceneDim();
  window.addEventListener('scroll', updateSceneDim, { passive: true });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const scene = document.querySelector('.world-backdrop');
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    scene.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3));
    scene.style.setProperty('--py', ((e.clientY / window.innerHeight - 0.5) * 0.4).toFixed(3));
  }, { passive: true });

  document.addEventListener('pointerdown', (e) => {
    const btn = e.target.closest('.btn');
    if (!btn) return;
    const box = btn.getBoundingClientRect();
    const drop = document.createElement('span');
    drop.className = 'click-ripple';
    drop.style.left = `${e.clientX - box.left}px`;
    drop.style.top = `${e.clientY - box.top}px`;
    drop.addEventListener('animationend', () => drop.remove());
    btn.appendChild(drop);
  });
}

/* =====================================================================
 * 12. INICIALIZAÇÃO
 * ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initScene();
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
  setTimeout(() => updateTabIndicator(state.activeTab), 180);
  document.fonts?.ready.then(() => updateTabIndicator(state.activeTab));
});

