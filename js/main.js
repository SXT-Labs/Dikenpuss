// Ponto de partida: liga as telas, os cliques e os campos, e abre o site.
import { adminAdd, adminRemove, leaveAdminMode, tapPartyTitle } from './admin.js';
import { GothicAudio } from './audio.js';
import { initAshParticles, initScene } from './cenario.js';
import { handlePortraitError } from './componentes.js';
import { handleClearChoice, openGearDialog } from './escolha.js';
import { loadPlayerMeta, loadSavedCharacter, resetForLaunch, state, updatePlayerMeta } from './estado.js';
import { openMemorial } from './janelas.js';
import { initSyncPill, savePlayerMetaNow, setSyncPill, updateCampaignCode } from './mesa.js';
import { initHistory, registerTabs, renderTab, switchTab, updateTabIndicator } from './navegacao.js';
import { copyRecoveryCode, openRecovery } from './recuperacao.js';
import { renderClassesGrid } from './telas/classes.js';
import { renderGuideAttributes, rollFateDie } from './telas/guia.js';
import { renderHeroesView, sortHeroes } from './telas/herois.js';
import { closeStory, openStory, readStoryOf, renderStoryView } from './telas/historia.js';
import { copyPartySummary, renderPartyView } from './telas/mesa.js';
import { copyCharacterSummary, downloadOfficialSheet, renderSelectedView } from './telas/meu-personagem.js';
import { openCharacter, openClass, renderCharactersView, stepClass } from './telas/personagens.js';

registerTabs({
  classes: renderClassesGrid,
  heroes: renderHeroesView,
  characters: renderCharactersView,
  story: renderStoryView,
  selected: renderSelectedView,
  party: renderPartyView,
});

// Todo botão com data-action="..." cai aqui; os outros data-* do botão são os detalhes do clique
const ACTIONS = {
  'switch-tab': ({ tab }) => switchTab(tab),
  'read-guide': () => document.getElementById('guide-start').scrollIntoView({ behavior: 'smooth' }),
  'roll-die': rollFateDie,
  'toggle-audio': () => GothicAudio.toggle(),
  'open-memorial': openMemorial,
  'close-dialog': (_, button) => button.closest('dialog').close(),
  'filter-role': filterByRole,
  'sort-heroes': sortHeroes,
  'open-class': ({ id, direction }) => openClass(id, direction),
  'step-class': ({ offset }) => stepClass(Number(offset)),
  'open-character': ({ id }) => openCharacter(id),
  'open-story': ({ id, from }) => openStory(id, from),
  'read-story': ({ id }) => readStoryOf(id),
  'close-story': closeStory,
  'choose-character': ({ id }) => openGearDialog(id),
  'edit-gear': ({ id }) => openGearDialog(id, true),
  'clear-choice': handleClearChoice,
  'open-recovery': ({ id }) => openRecovery(id),
  'copy-code': copyRecoveryCode,
  'save-player': savePlayerMetaNow,
  'download-sheet': downloadOfficialSheet,
  'copy-character': copyCharacterSummary,
  'copy-party': copyPartySummary,
  'change-table': updateCampaignCode,
  'tap-party-title': tapPartyTitle,
  'admin-remove': ({ id }) => adminRemove(id),
  'admin-leave': leaveAdminMode,
};

function filterByRole({ role }, button) {
  state.roleFilter = role;
  button.parentElement.querySelector('.filter-btn.active').classList.remove('active');
  button.classList.add('active');
  GothicAudio.playFilterClick();
  renderTab('classes');
}

document.addEventListener('click', (e) => {
  const button = e.target.closest('[data-action]');
  if (button) ACTIONS[button.dataset.action](button.dataset, button);
});

document.addEventListener('submit', (e) => {
  if (e.target.id !== 'admin-panel') return;
  e.preventDefault();
  adminAdd();
});

document.addEventListener('input', ({ target }) => {
  if (target.id === 'class-search') {
    state.searchQuery = target.value;
    renderTab('classes');
  } else if (target.id === 'hero-search') {
    state.heroQuery = target.value;
    renderTab('heroes');
  } else if (target.dataset.playerField) {
    updatePlayerMeta(target.dataset.playerField, target.value);
  }
});

// Erros de imagem não sobem pela página: é preciso escutar na descida (capture)
document.addEventListener('error', ({ target }) => {
  if (target.dataset?.portrait) handlePortraitError(target);
}, true);

initScene();
renderGuideAttributes();
resetForLaunch();
loadPlayerMeta();
loadSavedCharacter();
initHistory();
initAshParticles();
initSyncPill();

// O sublinhado do menu depende da largura das letras: mede de novo quando a fonte chega
updateTabIndicator();
window.addEventListener('resize', updateTabIndicator);
document.fonts?.ready.then(updateTabIndicator);

// Por último e à parte: sem internet ou sem Firebase, o site segue em Modo Local
import('./firebase.js').catch((e) => {
  console.warn('Mesa compartilhada indisponível:', e);
  setSyncPill('local');
});
