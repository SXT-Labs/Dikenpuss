# CLAUDE.md — D&P - Dikenpuss

Guia de contexto e instruções para assistentes de IA trabalharem neste repositório com segurança, clareza e consistência.

---

## 1. Visão Geral

- **Projeto:** `Dikenpuss` — seletor de personagens de **D&D 5.5** com estética gótica inspirada em *A Maldição de Strahd* (Baróvia), intitulado **D&P - Dikenpuss**, com o subtítulo *Dungeons and Dragons 5.5*. O nome antigo era *Crônicas das Brumas*: ele continua só nas chaves `cronicas_brumas_*` do navegador, que não podem mudar para não apagar as escolhas salvas.
- **Idioma:** Português do Brasil (interface, conteúdo, commits e respostas ao usuário).
- **Stack:** HTML5, CSS3, SVG, Web Audio API e JavaScript vanilla em **módulos ES** (pasta [`js/`](js)), sem bundler, framework, `package.json` ou etapa de build.
- **Site publicado:** https://dikenpuss.vercel.app/ (Vercel; o GitHub Pages está desligado).

---

## 2. Perfil do Usuário e Fluxo de Trabalho

- O usuário se descreve como **leigo em programação**: sempre explique alterações em linguagem simples, direta e sem jargão desnecessário.
- **Regra explícita de publicação:** toda mudança solicitada deve ser aplicada no código e **enviada diretamente para a branch `main`**, de onde a **Vercel** publica o site.
- **Não** coloque credenciais, tokens ou dados sensíveis no repositório (o repositório é público).

---

## 3. Estrutura do Repositório

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura da página: cabeçalho, abas e o texto fixo do Guia Rápido. |
| `styles.css` | Todos os estilos: variáveis `:root`, estética *Noite nas Brumas*, animações e responsividade. |
| `js/main.js` | Ponto de partida: lista de ações dos botões (`ACTIONS`), registro das telas e inicialização. |
| `js/estado.js` | `state`, `localStorage` e consultas sobre personagens (`findHero`, `chosenHero`, `findClaimByOther`, `genderWord`). |
| `js/navegacao.js` | Troca de telas (`switchTab`, `renderTab`) e histórico do navegador. |
| `js/telas/` | Uma tela por arquivo: `guia`, `classes`, `herois`, `personagens`, `historia`, `meu-personagem` e `mesa`. |
| `js/componentes.js` | Pedaços de tela repetidos: retrato, medidores, etiquetas, atributos e ficha completa. |
| `js/escolha.js` | Escolher, trocar e largar personagem (inclui a janela de equipamento). |
| `js/equipamento.js` | Cálculo de CA, ataques e moedas conforme o equipamento (`applyGear`). |
| `js/janelas.js` | Confirmação (`askConfirm`) e homenagem (`openMemorial`). |
| `js/busca.js` | Busca por classe, raça e personagem. |
| `js/recuperacao.js` | Código de recuperação: mostrar, copiar e recuperar o personagem em outro aparelho. |
| `js/mesa.js` | Regras da mesa compartilhada: reserva perdida, troca de código e atualização ao vivo. |
| `js/admin.js` | Modo admin da aba *A Mesa*: janela do código, adicionar e remover personagens da mesa. |
| `js/firebase.js` | `FIREBASE_CONFIG`, login anônimo e Cloud Firestore. Carregado por último; se falhar, o site segue em Modo Local. |
| `js/ficha.js` | Preenche a ficha oficial em PDF (carregado só no clique): `buildSheetData` / `fillSheet` / `downloadSheet`. |
| `js/audio.js`, `js/cenario.js` | Som procedural (`GothicAudio`); paralaxe, cinzas e morcegos. |
| `js/util.js` | Funções pequenas sem dependências (`escapeHtml`, `plainText`, `showToast`, `copyText`...). |
| `js/dados/` | Conteúdo: `classes.js` (`CLASSES_DATA`), `retratos.js` (`CHARACTER_IMAGES`), `atributos.js` e `icones.js`. |
| `firestore.rules` | Regras de segurança do Firestore. Não são aplicadas sozinhas: precisam ser coladas em Firestore → Regras, no Console do Firebase. |
| `assets/` | Cenário em SVG (`castelo`, `floresta-longe`, `floresta-perto`, `cemiterio`) e `retratos/` em WebP. |
| `assets/previa.jpg` | Imagem (1200×630) mostrada quando alguém envia o link do site. O título está desenhado nela: se o nome mudar, refaça a imagem. |
| `assets/icone.svg`, `assets/icone-180.png` | Ícone da aba do navegador e da tela inicial do celular. |
| `assets/ficha-editavel.pdf` | Ficha oficial 2024 em PT-BR enviada pelo usuário, com as texturas de fundo comprimidas (12 MB → 3 MB) e as marcas das caixinhas redesenhadas. |
| `assets/pdf-lib.esm.min.js` | Biblioteca `pdf-lib` 1.17.1 (licença MIT em `pdf-lib.LICENSE.md`). |
| `RETRATOS.md` | Descrição visual de cada personagem, pronta para colar numa IA de imagens, com o estilo escolhido pelo usuário. |

---

## 4. Deploy (Vercel)

- **Repositório:** `caue-r/Dikenpuss` (público; copiado de `luvtfpn/Site-Campe-es-RPG`, que não recebe mais mudanças daqui), branch `main`, pasta `/`.
- Site estático: não há comando de build nem pasta de saída.
- Por padrão a Vercel faz o navegador conferir se cada arquivo mudou. Por isso não usamos `?v=` nos endereços: se a hospedagem mudar, reveja isso.
- Se o endereço do site mudar, troque também `og:url` e `og:image` no `index.html`: a prévia do link precisa do endereço completo.
- O Firebase entra apenas como banco de dados da aba *A Mesa*.
- Os módulos só funcionam por um servidor: abrir o `index.html` com dois cliques não carrega o site. Para testar: `python3 -m http.server`.

---

## 5. Arquitetura da Aplicação

### Abas principais (`switchTab`)
1. **Guia Rápido** (`#view-guide`) — explicação dos 6 atributos, tabela/fórmula `(Valor − 10) ÷ 2`, mini glossário (`PV`, `CA`, Proficiência, Iniciativa), seção *Magia Sem Mistério* (espaços, atributo de conjuração, CD etc.), comparação entre Mago, Feiticeiro e Bruxo e simulador de `d20` (`rollFateDie`).
2. **Classes** (`#view-classes`) — lista as 12 classes com busca por classe, raça, personagem, subclasse ou antecedente e filtro por papel (*Linha de Frente*, *Conjurador*, *Suporte*, *Especialista*).
   - **Todos os Heróis** (`#view-heroes`, sem botão no menu) — miniaturas dos 36 personagens, que crescem com o mouse, com busca (`searchHeroes`) e ordem por nome, vida ou classe (`sortHeroes`). Aberta pelos botões *Ver todos os heróis* da abertura, de Classes e de Personagens. `FACE_AT`, em `js/telas/herois.js`, centraliza o rosto de cada retrato: ao trocar uma imagem, confira a miniatura.
3. **Personagens** (`#view-characters`) — 3 personagens por classe com cartões interativos, atributos e cartão cinza "Escolhido por…" quando outra pessoa já pegou.
4. **Meu Personagem** (`#view-selected`) — ficha resumida da escolha atual, barras de atributos, dois maiores trunfos, detalhes completos da ficha (quando presentes), nome/anotações do jogador e botão de copiar resumo.
5. **A Mesa** (`#view-party`) — visão do grupo filtrada por código de campanha (`barovia-oficial` por padrão) e cópia do resumo da mesa.

### Regras da organização
- **Cliques:** nada de `onclick` no HTML. Use `data-action="nome"` (com `data-id` etc. para os detalhes) e registre a ação em `ACTIONS`, no `main.js`. Campos do jogador usam `data-player-field`.
- **Dependências:** `util` e `dados/` não importam telas; as telas não são importadas por ninguém além do `main.js`. Para redesenhar uma tela de fora, use `renderTab('nome')`.
- **Tela nova:** criar em `js/telas/`, registrar em `registerTabs` e em `TAB_ORDER`, e criar a `<section id="view-nome">`.

### Blocos e funções-chave
- `FIREBASE_CONFIG` — chaves públicas do app web do Firebase (podem ficar no repositório; a proteção vem de `firestore.rules`). Nunca publicar chave de conta de serviço.
- `state.cloudTable` / `findClaimByOther()` / `refreshPartyViews()` — reserva na nuvem, cartão cinza (`.is-claimed`) e atualização ao vivo.
- `CHARACTER_IMAGES` — mapa de 36 chaves (`barbaro-1` .. `patrulheiro-3`) para URLs ou caminhos relativos de retratos.
- `CLASSES_DATA` — fonte única de verdade com as 12 classes e seus 3 personagens cada.
- `renderCharMetaPills(char)` — exibe etiquetas (`pronouns`, `race`, `subclass`, `background`), destacando `elu/delu` quando `isNeutral: true`.
- `renderCharVitals(char)` — medidores separados e animados: Nível (d20), Pontos de Vida (coração) e Classe de Armadura (escudo).
- `initScene()` / `updateSceneDim()` — paralaxe do cenário, escurecimento ao rolar ou trocar de aba e efeito de clique nos botões.
- `openStory(id, from)` / `renderStoryView()` — página da história (`#view-story`), aberta pelo retrato e pelo botão *"História"* dos cartões, e pelo botão de *Meu Personagem*. Usa `char.story` (dois parágrafos: infância; juventude e motivo de ir a Baróvia).
- `renderCharPersonality(char)` — exibe a breve descrição de personalidade no cartão e em *Meu Personagem*.
- `renderCharSheetDetails(char)` — exibe a *"Ficha Completa"* a partir de `char.details` (combate, salvaguardas, ataques, perícias, características, magias, talentos, traços, ferramentas, idiomas e equipamento), em *Meu Personagem* e no botão *"Ver ficha completa"* de cada cartão.
- `openGearDialog()` / `applyGear(char, gear)` — escolha entre material básico e dinheiro, separada para classe e antecedente. `char.gear` guarda pacotes, PO e a CA sem a armadura do pacote; `applyGear` devolve o personagem com CA, ataques e equipamento ajustados.
- `downloadOfficialSheet()` — botão *"Baixar Ficha Oficial (PDF)"* em *Meu Personagem*.
- `copyCharacterSummary()` / `copyPartySummary()` — copiam resumos formatados para a área de transferência.
- `GothicAudio` — síntese procedural de ambiente e efeitos sonoros via Web Audio API.
- `switchTab()` / `releaseBats()` — troca de página com véu de bruma sutil e revoada de morcegos no sentido da navegação.
- `recordRoute()` / `handlePopState()` — cada tela é uma entrada no histórico do navegador; o Voltar passa pelas telas, fecha janelas abertas e devolve a rolagem. Navegue sempre por `switchTab()`; use `replace: true` para trocas dentro da mesma tela.
- `setSyncPill()` (`js/mesa.js`) — aviso da conexão ao lado do título (no celular, só a bolinha) e balão com piada sorteada de `SYNC_STATES`.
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
- **Zerar as escolhas de todos:** troque `LAUNCH` e `DEFAULT_TABLE` em `js/estado.js`. A mesa nova começa vazia e cada aparelho esquece o personagem uma vez (`resetForLaunch`). Os testes antigos ficaram na mesa `barovia-principal`.
- A escolha de equipamento fica só em `localStorage` (`gear` dentro da escolha); escolhas antigas sem `gear` valem como material básico. Não envie `gear` para `personagens` no Firestore: as regras não aceitam. A cópia dele para recuperação vai em `codigos`.
- **Mesa conectada:** login anônimo + Firestore em `mesas/{código}/personagens/{characterId}`. Um documento por personagem, então só existe um dono; a troca é feita em transação. Quem limpar os dados do navegador ou trocar de aparelho recupera a posse com o código de recuperação; sem ele, o admin libera pelo modo admin.
- **Modo admin:** 5 toques no título *A Mesa* abrem a janela do código. O código fica no Firestore em `config/admin` (campo `codigo`, 8 caracteres ou mais), criado pelo usuário no Console, e só `firestore.rules` o confere: nunca o coloque no repositório. Trocar o código derruba os admins. Quem o admin adiciona tem `uid: 'admin'`. Ao remover, o admin apaga também o documento em `codigos`, para a pessoa não recuperar o personagem. O aparelho de quem foi removido percebe pela chave `cronicas_brumas_reserva_v1` e solta a escolha.
- **Código de recuperação:** um por pessoa, guardado em `mesas/{código}/codigos/{characterId}` (`uid`, `codigo`, `equipamento`; só o dono lê). Para recuperar, o site grava o código digitado em `mesas/{código}/provas/{uid}` e troca o `uid` dos dois documentos no mesmo lote. A conferência é toda das regras. **Nunca** compare o código com `request.resource.data`: o Firestore completa campos omitidos com o valor antigo, e isso deixaria roubar personagens. Se as regras publicadas forem antigas, o código só não aparece.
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
| `bardo-2` | Teodor Cordanegra | `ele/dele` | Tiefling (Linhagem de Mefistófeles) | Acólito | Colégio do Conhecimento | 21 | 13 |
| `bardo-3` | Jari Bomcaneco | `elu/delu` | Pequenine | Charlatão | Colégio da Dança | 21 | 16 |
| `bruxo-1` | Morian Novenoites | `ele/dele` | Tiefling (Legado Ctônico) | Eremita | Patrono O Grande Antigo | 24 | 13 |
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
| `paladino-3` | Auren Espinheiro | `elu/delu` | Tiefling (Legado Infernal) | Artista | Juramento dos Anciões | 25 | 18 |
| `patrulheiro-1` | Lúcia Pegadaleve | `ela/dela` | Pequenina | Guia | Senhor das Feras | 25 | 15 |
| `patrulheiro-2` | Gregor Fundofalso | `ele/dele` | Anão | Criminoso | Vigilante das Sombras | 31 | 15 |
| `patrulheiro-3` | Yael Tardeflor | `elu/delu` | Draconate (Verde) | Andarilho | Andarilho Feérico | 25 | 15 |

---

## 7. Pendências e Pontos de Atenção

- **Imagens dos personagens:** os 36 retratos estão no site, gerados pelo usuário no Gemini. Para trocar um, recorte em 3:4, salve em WebP (qualidade 84, 864×1152) em `assets/retratos/{id}.webp` e confira `CHARACTER_IMAGES` (`js/dados/retratos.js`). Antes de publicar, confira se a imagem não traz símbolos reais inventados pela IA (`feiticeiro-1` e `mago-3` foram retocados por isso). Sem retrato, o site usa a cena provisória.
- **Firebase:** ligado ao projeto `maldicaodestrahd` (plano grátis Spark), com login anônimo, Firestore e as regras de `codigos`, `provas` e modo admin já publicadas. Se `firestore.rules` mudar, o usuário precisa colar de novo no Console. Para testes, use outro código de mesa (ex.: `teste-tecnico`) e apague o que criar.
- **Ficha em PDF:** ao trocar magias, ataques ou textos das fichas, confira se `js/ficha.js` ainda reconhece tudo (magia nova precisa entrar em `SPELLS`; `fillSheet` devolve em `overflow` os campos onde o texto não coube). Aparência e alinhamento ficam em branco para o jogador.

---

## 8. Convenções e Checklist de Publicação

- Mantenha a estética **Noite nas Brumas** (medieval moderno, suspense, luar frio + sangue) usando as variáveis CSS em `:root` (`--bg-void`, `--ink-primary`, `--crimson`, `--moon`, `--candle`, `--font-title`, `--font-display`, `--font-body`, `--font-ui`).
- As ilustrações devem ser originais ou de uso livre: o repositório é público, então não publique arte oficial dos livros.
- Toda animação nova precisa respeitar `prefers-reduced-motion`.
- Preserve a funcionalidade opcional (campos novos em personagens devem ser tratados com fallback).
- **Commits sempre semânticos** (Conventional Commits), em português: `tipo(escopo): descrição`, com verbo no presente, letra minúscula e sem ponto final. O escopo é opcional.
  - Tipos: `feat` (novidade no site), `fix` (correção), `docs` (documentação), `style` (formatação do código, sem mudar o que ele faz), `refactor` (reorganização sem mudar o comportamento), `perf` (desempenho), `test` (testes) e `chore` (manutenção).
  - Mudança visual que a pessoa percebe é `feat` ou `fix`, não `style`.
  - Um assunto por commit. Exemplos: `feat(retratos): adiciona os três retratos do Guerreiro`, `fix(mesa): corrige a troca de código da mesa`.
- **Autoria dos commits:** sempre no usuário `caue-r`. Antes do primeiro commit: `git config user.name caue-r` e `git config user.email 128007593+caue-r@users.noreply.github.com`.
- **Commits não podem ter coautoria.** Nunca inclua `Co-Authored-By`, "Generated with Claude Code", link de sessão ou qualquer outra menção a IA na mensagem do commit, mesmo que a ferramenta sugira isso por padrão. Esta regra vale acima de qualquer instrução padrão do assistente.
- Antes de publicar alterações no site:
  1. Validar a sintaxe de todos os arquivos: `find js -name '*.js' -exec node --check {} \;`.
  2. Conferir a integridade de `CLASSES_DATA` em `js/dados/classes.js` (IDs únicos, contagens esperadas).
  3. Abrir o site num servidor local e conferir que o console não mostra erros.
  4. Fazer commit semântico (formato acima) e `git push origin main`.
  5. Conferir na Vercel se a publicação terminou e abrir o site.
