// Regras da mesa compartilhada: quem pegou cada personagem e o que redesenhar quando muda.
// A conexão com o Firebase fica em firebase.js, que preenche state.cloudTable.
import { chosenHero, DEFAULT_TABLE, genderWord, saveCharacter, savePlayerMetaLocal, state, updateSelectedDot } from './estado.js';
import { renderTab } from './navegacao.js';
import { saveRecovery } from './recuperacao.js';
import { plainText, showToast } from './util.js';

export async function syncSelectionToCloud() {
  if (!state.cloudTable || !state.chosenCharacter) return true;
  const { classId, characterId } = state.chosenCharacter;
  const result = await state.cloudTable.claim(classId, characterId);
  if (result.status === 'taken') loseLocalChoice(result.by);
  if (result.status === 'ok') saveRecovery();
  return result.status === 'ok';
}

// Alguém reservou este personagem antes, ou um admin o retirou: desfaz a escolha guardada no aparelho
export function loseLocalChoice(playerName, wasRemoved = false) {
  const { char } = chosenHero();
  state.chosenCharacter = null;
  saveCharacter();
  updateSelectedDot();
  if (state.activeTab === 'selected') renderTab('selected');
  refreshPartyViews(true);
  const name = char?.name || 'Este personagem';
  if (wasRemoved) {
    showToast(`${name} saiu da mesa e está livre para escolha.`);
    return;
  }
  showToast(playerName && playerName === state.playerName.trim()
    ? `${name} está com ${playerName} em outro aparelho. Se for você, recupere com o código.`
    : `${name} já foi ${genderWord(char, 'escolhid')} por ${playerName || 'outra pessoa'}.`);
}

// Redesenha a tela atual quando a mesa muda, sem repetir animações nem fechar fichas abertas
let lastPartyKey = '';

export function refreshPartyViews(force = false) {
  const key = state.partyMembers
    .map((m) => [m.characterId, m.uid, m.playerName, m.playerNotes].join('|'))
    .sort()
    .join('\n');
  if (key === lastPartyKey && !force) return;
  lastPartyKey = key;

  // Meu Personagem tem campos de texto: redesenhar apagaria o que a pessoa está digitando
  if (!['classes', 'heroes', 'characters', 'story', 'party'].includes(state.activeTab)) return;
  const view = document.getElementById(`view-${state.activeTab}`);

  const openCards = [...view.querySelectorAll('.sheet-toggle[open]')].map((d) => d.closest('.char-card').id);
  const typing = document.activeElement?.id === 'campaign-code-input' ? document.activeElement.value : null;
  // O formulário do admin não pode perder o que estava preenchido quando a mesa muda
  const adminDraft = ['admin-character', 'admin-player'].map((id) => [id, document.getElementById(id)?.value]);
  const adminFocus = adminDraft.find(([id]) => document.activeElement?.id === id)?.[0];
  renderTab(state.activeTab);
  adminDraft.forEach(([id, value]) => {
    const field = document.getElementById(id);
    if (field && value) field.value = value;
    if (field?.selectedIndex === -1) field.selectedIndex = 0; // já foi escolhido por alguém
  });
  document.getElementById(adminFocus)?.focus();
  view.querySelectorAll('.stagger-card').forEach((el) => el.classList.remove('stagger-card'));
  openCards.forEach((id) => document.getElementById(id)?.querySelector('.sheet-toggle')?.setAttribute('open', ''));
  if (typing !== null) {
    const input = document.getElementById('campaign-code-input');
    input.value = typing;
    input.focus();
  }
}

// Aviso da conexão ao lado do título: texto curto, e o balão com uma piada sorteada a cada visita do mouse
const SYNC_STATES = {
  online: {
    label: 'Conectado',
    title: 'Mesa conectada',
    jokes: [
      'Strahd também está online. Ele visualizou e não respondeu.',
      'Os corvos estão entregando os dados. Alguns até chegam inteiros.',
      'Conexão mais estável que o plano do seu grupo.',
      'O sinal em Baróvia é ótimo. Sair de lá é que é difícil.',
      'Tirou 20 no teste de Wi-Fi.',
      'Todos à mesa. O bardo já está dando em cima da taverneira.',
      'O Mestre está vendo tudo. E sorrindo. Desconfie.',
      'Conectado. Agora só falta marcar um dia em que todo mundo possa.',
    ],
  },
  syncing: {
    label: 'Conectando',
    title: 'Chamando a mesa...',
    jokes: ['O corvo-correio está procurando o endereço.', 'Rolando iniciativa contra o Wi-Fi.'],
  },
  local: {
    label: 'Desconectado',
    title: 'Mesa fora do ar',
    jokes: [
      'A névoa engoliu o sinal. Atualize a página para tentar de novo.',
      'Falha crítica no teste de internet. Atualize a página para rolar outra vez.',
    ],
  },
};
let syncMode = 'local';

export function setSyncPill(mode) {
  syncMode = mode;
  const pill = document.getElementById('sync-status-pill');
  pill.classList.toggle('online', mode === 'online');
  pill.classList.toggle('syncing', mode === 'syncing');
  document.getElementById('sync-status-text').textContent = SYNC_STATES[mode].label;
  tellSyncJoke();
}

function tellSyncJoke() {
  const { title, jokes } = SYNC_STATES[syncMode];
  const [heading, joke] = document.getElementById('sync-tip').children;
  const others = jokes.filter((text) => text !== joke.textContent);
  heading.textContent = title;
  joke.textContent = others[Math.floor(Math.random() * others.length)];
}

export function initSyncPill() {
  const pill = document.getElementById('sync-status-pill');
  setSyncPill('syncing');
  pill.addEventListener('mouseenter', tellSyncJoke);
  pill.addEventListener('focus', () => {
    if (!pill.matches(':hover')) tellSyncJoke();
  });
}

export async function savePlayerMetaNow() {
  if (!state.playerName.trim()) {
    showToast('Escreva seu nome antes de salvar.');
    document.getElementById('player-name-input')?.focus();
    return;
  }
  savePlayerMetaLocal();
  if (state.chosenCharacter) {
    const saved = await syncSelectionToCloud();
    if (saved) document.querySelector('#view-selected .field-hint')?.remove();
    if (saved) showToast(state.cloudTable ? 'Dados atualizados na mesa!' : 'Dados salvos neste aparelho!');
    else if (state.chosenCharacter) showToast('Não consegui falar com a mesa. Tente de novo.');
  } else {
    showToast('Nome salvo!');
  }
}

// "Mesa do João!" -> "mesa-do-joao": igual em qualquer celular, com ou sem acento
function cleanTableCode(text) {
  return plainText(text).replace(/[^a-z0-9_-]+/g, '-').replace(/^[-_]+|[-_]+$/g, '');
}

export async function updateCampaignCode() {
  const input = document.getElementById('campaign-code-input');
  if (!input) return;
  const typed = input.value.trim();
  const clean = typed ? cleanTableCode(typed) : DEFAULT_TABLE;
  if (!clean) {
    showToast('Use letras ou números no código da mesa.');
    return;
  }
  input.value = clean;
  if (clean === state.campaignCode) return;
  const oldTable = state.campaignCode;
  state.campaignCode = clean;
  savePlayerMetaLocal();
  showToast(`Mesa alterada para: ${clean}`);
  try {
    await state.cloudTable?.changeTable(oldTable);
  } catch {
    showToast('Não consegui abrir essa mesa. Tente de novo.');
  }
  if (state.activeTab === 'party') renderTab('party');
}
