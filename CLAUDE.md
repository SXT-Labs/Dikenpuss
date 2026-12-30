# CLAUDE.md — Crônicas das Brumas (Site-Campe-es-RPG)

Guia de contexto e instruções para assistentes de IA trabalharem neste repositório com segurança, clareza e consistência.

---

## 1. Visão Geral

- **Projeto:** `Site-Campe-es-RPG` — seletor de personagens de **D&D 5e** com estética gótica inspirada em *A Maldição de Strahd* (Baróvia), intitulado **Crônicas das Brumas**.
- **Idioma:** Português do Brasil (interface, conteúdo, commits e respostas ao usuário).
- **Stack:** HTML5, CSS3, SVG, Web Audio API e JavaScript vanilla em **arquivos separados** ([`index.html`](index.html), [`styles.css`](styles.css), [`script.js`](script.js) e [`firebase.js`](firebase.js)), sem bundler, framework, `package.json` ou etapa de build.
- **Site publicado:** https://luvtfpn.github.io/Site-Campe-es-RPG/

---

## 2. Perfil do Usuário e Fluxo de Trabalho

- O usuário se descreve como **leigo em programação**: sempre explique alterações em linguagem simples, direta e sem jargão desnecessário.
- **Regra explícita de publicação:** toda mudança solicitada deve ser aplicada no código e **enviada diretamente para a branch `main`**, confirmando a atualização automática no **GitHub Pages** (`pages-build-deployment` + verificação `HTTP 200`).
- **Não** coloque credenciais, tokens ou dados sensíveis no repositório (o repositório é público).

---

## 3. Estrutura do Repositório

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura HTML da página (~302 linhas, ~14 KB): cabeçalho, 5 abas e importação de `styles.css`, `script.js` e `firebase.js`. |
| `styles.css` | Estilos CSS completos (~2277 linhas, ~51 KB): variáveis `:root`, estética *Noite nas Brumas*, animações e responsividade. |
| `script.js` | JavaScript principal (~3661 linhas, ~183 KB): `FIREBASE_CONFIG`, `CHARACTER_IMAGES`, `CLASSES_DATA`, renderização das abas, `localStorage`, áudio procedural (`GothicAudio`) e partículas em `<canvas>`. |
| `firebase.js` | Módulo ES da mesa compartilhada: login anônimo + Cloud Firestore, com reserva exclusiva de personagem (só conecta com `FIREBASE_CONFIG` preenchido). |
| `ficha.js` | Módulo ES que preenche a ficha oficial em PDF no navegador (carregado só no clique): mapa dos campos do PDF, tabela de magias e `buildSheetData` / `fillSheet` / `downloadSheet`. |
| `firestore.rules` | Regras de segurança do Firestore. Não são aplicadas sozinhas: precisam ser coladas em Firestore → Regras, no Console do Firebase. |
| `assets/` | Ilustrações originais em SVG: `castelo`, `floresta-longe`, `floresta-perto` e `cemiterio` (cenário de fundo e retratos provisórios). |
| `assets/ficha-editavel.pdf` | Ficha oficial 2024 em PT-BR enviada pelo usuário, com as texturas de fundo comprimidas (12 MB → 3 MB) e as marcas das caixinhas redesenhadas. |
| `assets/pdf-lib.esm.min.js` | Biblioteca `pdf-lib` 1.17.1 (licença MIT em `pdf-lib.LICENSE.md`). |
| `.nojekyll` | Arquivo vazio para o GitHub Pages servir arquivos estáticos diretamente, sem processamento Jekyll. |
| `RETRATOS.md` | Descrição visual de cada personagem, pronta para colar numa IA de imagens, com o estilo escolhido pelo usuário. |
| `README.md` | Descrição curta do projeto (ainda mínima). |
| `CLAUDE.md` | Este arquivo de contexto e instruções para agentes de IA. |

---

## 4. Deploy (GitHub Pages)

- **Repositório:** `luvtfpn/Site-Campe-es-RPG` (público)
- **Branch / pasta:** `main` / `/` (`build_type: legacy`)
- **HTTPS:** forçado (`https_enforced: true`)
- **URL pública:** https://luvtfpn.github.io/Site-Campe-es-RPG/
- **Workflow:** `pages-build-deployment` (executado automaticamente a cada push em `main`).
- Hospedagem fica só no GitHub Pages; a Vercel não é necessária. O Firebase entra apenas como banco de dados da aba *A Mesa*.

---

## 5. Arquitetura da Aplicação

### Abas principais (`switchTab`)
1. **Guia Rápido** (`#view-guide`) — explicação dos 6 atributos, tabela/fórmula `(Valor − 10) ÷ 2`, mini glossário (`PV`, `CA`, Proficiência, Iniciativa), seção *Magia Sem Mistério* (espaços, atributo de conjuração, CD etc.), comparação entre Mago, Feiticeiro e Bruxo e simulador de `d20` (`rollFateDie`).
2. **Classes** (`#view-classes`) — lista as 12 classes com busca por classe, raça, personagem, subclasse ou antecedente e filtro por papel (*Linha de Frente*, *Conjurador*, *Suporte*, *Especialista*).
3. **Personagens** (`#view-characters`) — 3 personagens por classe com cartões interativos, atributos e cartão cinza "Escolhido por…" quando outra pessoa já pegou.
4. **Meu Personagem** (`#view-selected`) — ficha resumida da escolha atual, barras de atributos, dois maiores trunfos, detalhes completos da ficha (quando presentes), nome/anotações do jogador e botão de copiar resumo.
5. **A Mesa** (`#view-party`) — visão do grupo filtrada por código de campanha (`barovia-principal` por padrão) e cópia do resumo da mesa.

### Blocos e funções-chave
- `FIREBASE_CONFIG` — chaves públicas do app web do Firebase (podem ficar no repositório; a proteção vem de `firestore.rules`). Nunca publicar chave de conta de serviço.
- `cloudTable` / `findClaimByOther()` / `refreshPartyViews()` — reserva na nuvem, cartão cinza (`.is-claimed`) e atualização ao vivo.
- `CHARACTER_IMAGES` — mapa de 36 chaves (`barbaro-1` .. `patrulheiro-3`) para URLs ou caminhos relativos de retratos.
- `CLASSES_DATA` — fonte única de verdade com as 12 classes e seus 3 personagens cada.
- `renderCharMetaPills(char)` — exibe etiquetas (`pronouns`, `race`, `subclass`, `background`), destacando `elu/delu` quando `isNeutral: true`.
- `renderCharVitals(char)` — medidores separados e animados: Nível (d20), Pontos de Vida (coração) e Classe de Armadura (escudo).
- `initScene()` / `updateSceneDim()` — paralaxe do cenário, escurecimento ao rolar ou trocar de aba e efeito de clique nos botões.
- `openStory(id, from)` / `renderStoryView()` — página da história (`#view-story`), aberta pelo botão *"História"* dos cartões e de *Meu Personagem*. Usa `char.story` (dois parágrafos: infância; juventude e motivo de ir a Baróvia).
- `renderCharPersonality(char)` — exibe a breve descrição de personalidade no cartão e em *Meu Personagem*.
- `renderCharSheetDetails(char)` — exibe a *"Ficha Completa"* a partir de `char.details` (combate, salvaguardas, ataques, perícias, características, magias, talentos, traços, ferramentas, idiomas e equipamento), em *Meu Personagem* e no botão *"Ver ficha completa"* de cada cartão.
- `openGearDialog()` / `applyGear(char, gear)` — escolha entre material básico e dinheiro, separada para classe e antecedente. `char.gear` guarda pacotes, PO e a CA sem a armadura do pacote; `applyGear` devolve o personagem com CA, ataques e equipamento ajustados.
- `downloadOfficialSheet()` — botão *"Baixar Ficha Oficial (PDF)"* em *Meu Personagem*.
- `copyCharacterSummary()` / `copyPartySummary()` — copiam resumos formatados para a área de transferência.
- `GothicAudio` — síntese procedural de ambiente e efeitos sonoros via Web Audio API.
- `switchTab()` / `releaseBats()` — troca de página com véu de bruma sutil e revoada de morcegos no sentido da navegação.
- `recordRoute()` / `handlePopState()` — cada tela é uma entrada no histórico do navegador; o Voltar passa pelas telas, fecha janelas abertas e devolve a rolagem. Navegue sempre por `switchTab()`; use `replace: true` para trocas dentro da mesma tela.
- `askConfirm()` — janela de confirmação ao limpar ou trocar de personagem. `genderWord(char, 'escolhid')` faz a concordância com os pronomes: use em todo texto sobre um personagem.
- `searchAll()` — busca sem acento, gênero ou plural, com tolerância a uma letra errada. Ao criar uma raça nova, inclua os outros nomes dela em `RACE_ALIASES`.
- `openMemorial()` — homenagem *"Sempre aqui"* (botão branco na barra). O visual claro e angelical destoa do site de propósito, a pedido do usuário.
- `cleanTableCode()` — código da mesa sem acento nem símbolos.
- O nome do jogador é obrigatório na janela de escolha (`openGearDialog`).
- `initAshParticles()` — partículas de cinza/brasa em `<canvas>`.

### Dependências externas (CDN)
- Google Fonts: `Grenze Gotisch` (só marca, abertura e nomes de classe) e `Grenze` (todo o resto).
- Firebase JS SDK `11.6.1` (`firebase-app.js`, `firebase-auth.js`, `firebase-firestore.js`) via `gstatic.com` — ativado apenas quando `FIREBASE_CONFIG` estiver preenchido.

### Persistência
- **Modo Local (`localStorage`):** chaves `cronicas_brumas_character_v2` e `cronicas_brumas_meta_v1`.
- A escolha de equipamento fica só em `localStorage` (`gear` dentro da escolha); escolhas antigas sem `gear` valem como material básico. Não envie `gear` ao Firestore: as regras só aceitam os campos atuais.
- **Mesa conectada:** login anônimo + Firestore em `mesas/{código}/personagens/{characterId}`. Um documento por personagem, então só existe um dono; a troca é feita em transação. Quem limpar os dados do navegador perde a posse: o Mestre libera apagando o documento no Console.
- **Importante:** preserve sempre os IDs das classes (`barbaro`, `clerigo`, etc.) e personagens (`clerigo-1`, `mago-3`, etc.) para não quebrar escolhas salvas em `localStorage` ou Firestore.

---

## 6. Estado Atual das Fichas (`CLASSES_DATA`)

Total: **12 classes × 3 personagens = 36 personagens, todos de nível 3**. Cada classe tem 1 mulher (`ela/dela`), 1 homem (`ele/dele`) e 1 personagem agênero (`elu/delu`).

Regras usadas (fonte: Livro do Jogador 2024, que **não fica no repositório**: foi removido também do histórico a pedido do usuário; se precisar consultar, peça o arquivo e nunca o publique):
- Conjunto Padrão (15, 14, 13, 12, 10, 8) + ajuste do antecedente; PV pelos valores fixos por nível; Bônus de Proficiência +2.
- Equipamento inicial normal de classe e antecedente (opção A; Barendd usa a opção B do Clérigo para comprar a cota de malha). O item mágico Comum sugerido para níveis 2–4 fica a critério do Mestre.
- Raças de `barbaro-1`, `bardo-1`, `bardo-2`, `feiticeiro-2`, `guerreiro-1`, `guerreiro-3`, `ladino-3` e `monge-2` vêm do *Tomo do Mordenkainen sobre Inimigos* (PDF do usuário, não publicado). Conforme a regra "Espécies de Livros Antigos", os aumentos de atributo da raça são ignorados.
- A classe `patrulheiro` do site é o "Guardião" do livro.
- Os números de `details` são texto já calculado: ao mudar atributo, talento ou equipamento, recalcule PV, CA, perícias, ataques e CD (e o bloco `gear`).

| ID | Nome | Pronomes | Espécie | Antecedente | Subclasse | PV | CA |
|---|---|---|---|---|---|---|---|
| `barbaro-1` | Dvorak Elo-Partido | `ele/dele` | Anão Cinzento (Duergar) | Fazendeiro | Trilha do Berserker | 41 | 13 |
| `barbaro-2` | Olga Neveterna | `ela/dela` | Golias (Gigante do Gelo) | Guarda | Trilha do Coração Selvagem | 32 | 13 |
| `barbaro-3` | Sasha Nonaguarda | `elu/delu` | Orc | Soldado | Trilha do Fanático | 32 | 13 |
| `bardo-1` | Milena Florabril | `ela/dela` | Eladrin (Primavera) | Artista | Colégio do Glamour | 21 | 13 |
| `bardo-2` | Teodor Cordanegra | `ele/dele` | Tiferino (Linhagem de Mefistófeles) | Acólito | Colégio do Conhecimento | 21 | 13 |
| `bardo-3` | Jari Bomcaneco | `elu/delu` | Pequenine | Charlatão | Colégio da Dança | 21 | 16 |
| `bruxo-1` | Morian Novenoites | `ele/dele` | Tiferino (Legado Ctônico) | Eremita | Patrono O Grande Antigo | 24 | 13 |
| `bruxo-2` | Catarina Cinzamar | `ela/dela` | Humana | Nobre | Patrono Ínfero | 21 | 13 |
| `bruxo-3` | Vesper Semninho | `elu/delu` | Elfe (Drow) | Andarilho | Patrono Arquifada | 21 | 13 |
| `clerigo-1` | Euphemia Greenbottle | `ela/dela` | Pequenina | Fazendeira | Domínio da Vida | 30 | 16 |
| `clerigo-2` | Barendd Holderhek | `ele/dele` | Anão | Guarda | Domínio da Guerra | 24 | 18 |
| `clerigo-3` | Enialis Meliamne | `elu/delu` | Alte Elfe | Acólite | Domínio da Luz | 21 | 17 |
| `druida-1` | Bóris Micélio | `ele/dele` | Gnomo do Bosque | Eremita | Círculo da Terra | 24 | 14 |
| `druida-2` | Nadja Presa-Mansa | `ela/dela` | Orc | Fazendeira | Círculo da Lua | 30 | 14 |
| `druida-3` | Cedro Sete-Estrelo | `elu/delu` | Aasimar | Sábie | Círculo das Estrelas | 24 | 15 |
| `feiticeiro-1` | Ignácio Rubravalle | `ele/dele` | Draconato (Vermelho) | Nobre | Feitiçaria Dracônica | 20 | 15 |
| `feiticeiro-2` | Sofia Veio-de-Prata | `ela/dela` | Gnoma das Profundezas | Mercadora | Feitiçaria Aberrante | 20 | 12 |
| `feiticeiro-3` | Ariel Calatrovão | `elu/delu` | Golias (Gigante da Tempestade) | Artista | Feitiçaria Selvagem | 17 | 12 |
| `guerreiro-1` | Seraphina Falone | `ela/dela` | Githyanki | Nobre | Cavaleiro Místico | 25 | 17 |
| `guerreiro-2` | Evendur Evenwood | `ele/dele` | Orc | Soldado | Campeão | 28 | 15 |
| `guerreiro-3` | Geth Galanodel | `elu/delu` | Githzerai | Criminose | Mestre da Batalha | 28 | 15 |
| `ladino-1` | Meriele Amastacia | `ela/dela` | Alta Elfa | Escriba | Trapaceiro Arcano | 21 | 14 |
| `ladino-2` | Thoradin Ungart | `ele/dele` | Anão | Artesão | Ladrão | 27 | 14 |
| `ladino-3` | Rowan Evenwood | `elu/delu` | Elfe do Mar | Marinheire | Adaga Espiritual | 21 | 14 |
| `mago-1` | Jhessail Greycastle | `ela/dela` | Humana | Sábia | Evocador | 20 | 12 |
| `mago-2` | Ander Liadon | `ele/dele` | Elfo Silvestre | Escriba | Adivinhador | 17 | 12 |
| `mago-3` | Dagnal Brushgather | `elu/delu` | Anãe | Artesãe | Abjurador | 23 | 12 |
| `monge-1` | Tadeu Maré-Mansa | `ele/dele` | Draconato (Prata) | Marinheiro | Combatente da Mão Espalmada | 21 | 15 |
| `monge-2` | Zofia Penanoite | `ela/dela` | Shadar-kai | Guia | Combatente da Misericórdia | 21 | 15 |
| `monge-3` | Noa Lascapedra | `elu/delu` | Gnome das Rochas | Andarilho | Combatente das Sombras | 21 | 15 |
| `paladino-1` | Dama Isolda Claraval | `ela/dela` | Aasimar | Nobre | Juramento da Devoção | 25 | 18 |
| `paladino-2` | Godfrey Macieira | `ele/dele` | Humano | Soldado | Juramento da Vingança | 34 | 18 |
| `paladino-3` | Auren Espinheiro | `elu/delu` | Tiferine (Legado Infernal) | Artista | Juramento dos Anciões | 25 | 18 |
| `patrulheiro-1` | Lúcia Pegadaleve | `ela/dela` | Pequenina | Guia | Senhor das Feras | 25 | 15 |
| `patrulheiro-2` | Gregor Fundofalso | `ele/dele` | Anão | Criminoso | Vigilante das Sombras | 31 | 15 |
| `patrulheiro-3` | Yael Tardeflor | `elu/delu` | Draconate (Verde) | Andarilho | Andarilho Feérico | 25 | 15 |

---

## 7. Pendências e Pontos de Atenção

- **Imagens dos personagens:** o usuário gera os retratos no Gemini, em lotes, e envia. Já no site: Bárbaro, Bardo, Bruxo, Clérigo, Druida e Feiticeiro completos (18); os demais têm entrada vazia em `CHARACTER_IMAGES` e usam a cena provisória. Ao receber, recortar em 3:4, salvar em WebP (qualidade 84, 864×1152) em `assets/retratos/{id}.webp` e preencher `CHARACTER_IMAGES`.
- **Firebase:** ligado ao projeto `maldicaodestrahd` (plano grátis Spark), com login anônimo, Firestore e regras publicadas e testadas. Se `firestore.rules` mudar, o usuário precisa colar de novo no Console. Para testes, use outro código de mesa (ex.: `teste-tecnico`) e apague o que criar.
- **Ficha em PDF:** ao trocar magias, ataques ou textos das fichas, confira se `ficha.js` ainda reconhece tudo (magia nova precisa entrar em `SPELLS`; `fillSheet` devolve em `overflow` os campos onde o texto não coube). Aparência e alinhamento ficam em branco para o jogador.
- **README.md:** ainda contém apenas uma frase curta; pode ser atualizado futuramente com o link do GitHub Pages e instruções básicas.

---

## 8. Convenções e Checklist de Publicação

- Mantenha a estética **Noite nas Brumas** (medieval moderno, suspense, luar frio + sangue) usando as variáveis CSS em `:root` (`--bg-void`, `--ink-primary`, `--crimson`, `--moon`, `--candle`, `--font-title`, `--font-display`, `--font-body`, `--font-ui`).
- As ilustrações devem ser originais ou de uso livre: o repositório é público, então não publique arte oficial dos livros.
- Toda animação nova precisa respeitar `prefers-reduced-motion`.
- Preserve a funcionalidade opcional (campos novos em personagens devem ser tratados com fallback).
- Antes de publicar alterações no site:
  1. Validar a sintaxe de `script.js`, `firebase.js` e `ficha.js` com `node --check`.
  2. Conferir a integridade de `CLASSES_DATA` em `script.js` (IDs únicos, contagens esperadas).
  3. Trocar a versão `?v=` (data + letra) de `styles.css`, `script.js` e `firebase.js` no `index.html` e de `ficha.js` no `script.js`. Sem isso o navegador pode misturar a página nova com arquivos antigos guardados.
  4. Fazer commit descritivo em português e `git push origin main`.
  5. Acompanhar o workflow `pages-build-deployment` até concluir e confirmar `HTTP 200` em https://luvtfpn.github.io/Site-Campe-es-RPG/.
