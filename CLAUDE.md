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
| `index.html` | Estrutura HTML da página (~398 linhas, ~19 KB): cabeçalho, 5 abas, modal de configuração e importação de `styles.css`, `script.js` e `firebase.js`. |
| `styles.css` | Estilos CSS completos (~1.998 linhas, ~42 KB): variáveis `:root`, estética *Tomo Sombrio de Baróvia*, animações, selo de teste e responsividade. |
| `script.js` | JavaScript principal (~1.885 linhas, ~81 KB): `STANDALONE_FIREBASE_CONFIG`, `CHARACTER_IMAGES`, `CLASSES_DATA`, renderização das abas, `localStorage`, áudio procedural (`GothicAudio`) e partículas em `<canvas>`. |
| `firebase.js` | Módulo ES opcional (~116 linhas, ~4 KB): integração com Firebase Auth e Cloud Firestore (carregado via `type="module"`). |
| `.nojekyll` | Arquivo vazio para o GitHub Pages servir arquivos estáticos diretamente, sem processamento Jekyll. |
| `README.md` | Descrição curta do projeto (ainda mínima). |
| `CLAUDE.md` | Este arquivo de contexto e instruções para agentes de IA. |

---

## 4. Deploy (GitHub Pages)

- **Repositório:** `luvtfpn/Site-Campe-es-RPG` (público)
- **Branch / pasta:** `main` / `/` (`build_type: legacy`)
- **HTTPS:** forçado (`https_enforced: true`)
- **URL pública:** https://luvtfpn.github.io/Site-Campe-es-RPG/
- **Workflow:** `pages-build-deployment` (executado automaticamente a cada push em `main`).
- O modal interno *"Vercel & Firebase (Config)"* mantém instruções para quem quiser hospedar também na Vercel com banco em nuvem.

---

## 5. Arquitetura da Aplicação

### Abas principais (`switchTab`)
1. **Guia Rápido** (`#view-guide`) — explicação dos 6 atributos, tabela/fórmula `(Valor − 10) ÷ 2`, mini glossário (`PV`, `CA`, Proficiência, Iniciativa) e simulador de `d20` (`rollFateDie`).
2. **Classes** (`#view-classes`) — lista as 12 classes com busca por texto e filtro por papel (*Linha de Frente*, *Conjurador*, *Suporte*, *Especialista*).
3. **Personagens** (`#view-characters`) — 3 personagens por classe com cartões interativos, atributos e selo de reivindicação quando conectado à nuvem.
4. **Meu Personagem** (`#view-selected`) — ficha resumida da escolha atual, barras de atributos, dois maiores trunfos, detalhes completos da ficha (quando presentes), nome/anotações do jogador e botão de copiar resumo.
5. **A Mesa** (`#view-party`) — visão do grupo filtrada por código de campanha (`barovia-principal` por padrão) e cópia do resumo da mesa.

### Blocos e funções-chave
- `STANDALONE_FIREBASE_CONFIG` — configuração opcional do Firebase para deploy independente.
- `CHARACTER_IMAGES` — mapa de 36 chaves (`barbaro-1` .. `patrulheiro-3`) para URLs ou caminhos relativos de retratos.
- `CLASSES_DATA` — fonte única de verdade com as 12 classes e seus 3 personagens cada.
- `renderCharMetaPills(char)` — exibe etiquetas opcionais (`pronouns`, `race`, `hp`, `sheetRef`), destacando `elu/delu` quando `isNeutral: true`.
- `renderCharSheetDetails(char)` — exibe o painel *"Detalhes da Ficha (Nível 1)"* (`skills`, `tools`, `languages`, `spells`, `equipment`, `personality`) na aba *Meu Personagem* quando `char.details` existe.
- `copyCharacterSummary()` / `copyPartySummary()` — copiam resumos formatados para a área de transferência.
- `GothicAudio` — síntese procedural de ambiente e efeitos sonoros via Web Audio API.
- `initAshParticles()` — partículas de cinza/brasa em `<canvas>`.

### Dependências externas (CDN)
- Google Fonts: `Cinzel`, `Lora` e `Source Sans 3`.
- Firebase JS SDK `11.6.1` (`firebase-app.js`, `firebase-auth.js`, `firebase-firestore.js`) via `gstatic.com` — ativado apenas quando `__firebase_config` ou `STANDALONE_FIREBASE_CONFIG` estiver preenchido.

### Persistência
- **Modo Local (`localStorage`):** chaves `cronicas_brumas_character_v2` e `cronicas_brumas_meta_v1`.
- **Modo Nuvem (opcional):** Firebase Auth (anônimo ou custom token) + Firestore em `artifacts/{appId}/public/data/campaigns/{uid}`.
- **Importante:** preserve sempre os IDs das classes (`barbaro`, `clerigo`, etc.) e personagens (`clerigo-1`, `mago-3`, etc.) para não quebrar escolhas salvas em `localStorage` ou Firestore.

---

## 6. Estado Atual das Fichas (`CLASSES_DATA`)

Total: **12 classes × 3 personagens = 36 personagens**.

### 4 classes atualizadas com o PDF *Mil Fichas Prontas — Taverna Caneca Furada*
*(O PDF contém apenas as 4 classes das Regras Básicas do D&D 5e. Foram escolhidas fichas equilibradas do meio do documento, `#452` a `#515`: 1 mulher `ela/dela`, 1 homem `ele/dele` e 1 adaptade para gênero neutro `elu/delu` por classe.)*

| Classe | ID | Ficha PDF | Nome | Pronomes | Raça | PV |
|---|---|---|---|---|---|---|
| Clérigo | `clerigo-1` | `#489` | Euphemia Greenbottle | `ela/dela` | Halfling (Robusto) | 10 |
| Clérigo | `clerigo-2` | `#515` | Barendd Holderhek | `ele/dele` | Anão (Montanha) | 10 |
| Clérigo | `clerigo-3` | `#463` | Enialis Meliamne | `elu/delu` | Elfe (Floresta) | 10 |
| Guerreiro | `guerreiro-1` | `#469` | Seraphina Falone | `ela/dela` | Humana (Turami) | 12 |
| Guerreiro | `guerreiro-2` | `#480` | Evendur Evenwood | `ele/dele` | Humano (Tethyrian) | 12 |
| Guerreiro | `guerreiro-3` | `#465` | Geth Galanodel | `elu/delu` | Elfe (Floresta) | 12 |
| Ladino | `ladino-1` | `#501` | Meriele Amastacia | `ela/dela` | Elfa (Alto) | 8 |
| Ladino | `ladino-2` | `#492` | Thoradin Ungart | `ele/dele` | Anão (Colina) | 11 |
| Ladino | `ladino-3` | `#452` | Rowan Evenwood | `elu/delu` | Humane (Tethyrian) | 7 |
| Mago | `mago-1` | `#488` | Jhessail Greycastle | `ela/dela` | Humana (Tethyrian) | 7 |
| Mago | `mago-2` | `#478` | Ander Liadon | `ele/dele` | Elfo (Floresta) | 8 |
| Mago | `mago-3` | `#494` | Dagnal Brushgather | `elu/delu` | Anãe (Montanha) | 8 |

### 8 classes ainda com personagens originais
`Bárbaro`, `Bardo`, `Bruxo`, `Druida`, `Feiticeiro`, `Monge`, `Paladino` e `Patrulheiro` ainda não foram atualizadas com o PDF (pois não existem nele) e aguardam decisão do usuário: manter como estão + adaptar 1 para gênero neutro e adicionar detalhes de nível 1, remover/ocultar para deixar só as 4 classes do PDF, ou receber outro PDF com essas classes.

---

## 7. Pendências e Pontos de Atenção

- **Selo de teste ativo:** `.test-badge` (`✦ Teste de Modificação Ativo`) ainda está visível no card inicial (`#view-guide`) e pode ser removido quando o usuário pedir.
- **Imagens dos personagens:** todas as 36 entradas de `CHARACTER_IMAGES` estão vazias (`""`), usando placeholders SVG.
- **Firebase:** `STANDALONE_FIREBASE_CONFIG` está vazio; o site funciona hoje apenas em **Modo Local**.
- **Outras 8 classes:** decisão pendente descrita na seção 6.
- **README.md:** ainda contém apenas uma frase curta; pode ser atualizado futuramente com o link do GitHub Pages e instruções básicas.

---

## 8. Convenções e Checklist de Publicação

- Mantenha a estética **Tomo Sombrio de Baróvia** usando as variáveis CSS em `:root` (`--bg-void`, `--ink-primary`, `--crimson`, `--brass`, `--font-display`, `--font-body`, `--font-ui`).
- Preserve a funcionalidade opcional (campos novos em personagens devem ser tratados com fallback para não quebrar as 8 classes originais).
- Antes de publicar alterações no site:
  1. Validar a sintaxe de `script.js` e `firebase.js` com `node --check`.
  2. Conferir a integridade de `CLASSES_DATA` em `script.js` (IDs únicos, contagens esperadas).
  3. Fazer commit descritivo em português e `git push origin main`.
  4. Acompanhar o workflow `pages-build-deployment` até concluir e confirmar `HTTP 200` em https://luvtfpn.github.io/Site-Campe-es-RPG/.
