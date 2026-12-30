// Troca de telas, com animação, e histórico do navegador (botão Voltar).
import { GothicAudio } from './audio.js';
import { pulseAsh, releaseBats, updateSceneDim } from './cenario.js';
import { state } from './estado.js';
import { prefersReducedMotion } from './util.js';

// Função que desenha cada tela (registradas em main.js)
let renderers = {};
export function registerTabs(map) {
  renderers = map;
}
export const renderTab = (tab) => renderers[tab]?.();

// Verdadeiro enquanto uma troca de tela está em andamento: novos cliques são ignorados
export const isNavigating = () => state.isTransitioning || isGoingBack;

const viewOf = (tab) => document.getElementById(`view-${tab}`);

const TAB_ORDER = ['guide', 'classes', 'heroes', 'characters', 'story', 'selected', 'party'];

// Telas sem botão próprio no menu: a história destaca a aba de onde a pessoa veio, e os heróis, Personagens
function navTabOf(tabName) {
  if (tabName === 'heroes') return 'characters';
  return tabName === 'story' ? state.storyFrom : tabName;
}

export function updateTabIndicator() {
  const activeBtn = document.querySelector('.tab-btn.active');
  const indicator = document.getElementById('tab-indicator');
  if (!activeBtn || !indicator) return;
  const wrap = activeBtn.closest('.nav-wrapper');
  wrap?.scrollTo({ left: activeBtn.offsetLeft - (wrap.clientWidth - activeBtn.offsetWidth) / 2, behavior: 'smooth' });
  indicator.style.width = `${activeBtn.offsetWidth}px`;
  indicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
}

let currentRoute = null;

let isGoingBack = false;

let hasPendingRoute = false;

function makeRoute(tab) {
  const classId = tab === 'characters' ? state.activeClassId : null;
  const storyId = tab === 'story' ? state.storyCharacterId : null;
  // A mesma história aberta por outro caminho é outra tela, porque o botão Voltar dela muda
  const key = [tab, classId || storyId, storyId && state.storyFrom].filter(Boolean).join(':');
  return { tab, classId, storyId, storyFrom: state.storyFrom, key, index: 0, previousKey: null, scroll: 0 };
}

// Devolve true quando o destino é a tela anterior: aí o próprio navegador volta e o popstate desenha
function recordRoute(tab, replace) {
  const next = makeRoute(tab);
  if (next.key === currentRoute.key) return false;
  if (replace) {
    currentRoute = { ...next, index: currentRoute.index, previousKey: currentRoute.previousKey };
    history.replaceState(currentRoute, '');
    return false;
  }
  if (next.key === currentRoute.previousKey) {
    isGoingBack = true;
    history.back();
    return true;
  }
  history.replaceState({ ...currentRoute, scroll: window.scrollY }, '');
  currentRoute = { ...next, index: currentRoute.index + 1, previousKey: currentRoute.key };
  history.pushState(currentRoute, '');
  return false;
}

function openRoute(route, direction, instant = false) {
  const cameFromStory = state.activeTab === 'story' ? state.storyCharacterId : null;
  currentRoute = route;
  if (route.classId) state.activeClassId = route.classId;
  if (route.storyId) state.storyCharacterId = route.storyId;
  state.storyFrom = route.storyFrom;
  switchTab(route.tab, {
    fromHistory: true,
    force: true,
    direction,
    instant,
    scroll: route.scroll,
    // Quem volta de uma história cai no cartão daquele personagem
    anchor: cameFromStory && route.classId === cameFromStory.split('-')[0] ? `card-${cameFromStory}` : null,
  });
}

function handlePopState(event) {
  isGoingBack = false;
  if (!event.state?.key) {
    history.replaceState(currentRoute, '');
    return;
  }
  // Com uma janela aberta, Voltar só fecha a janela
  const dialogs = [...document.querySelectorAll('dialog[open]')];
  const dialog = dialogs.at(-1);
  if (dialog && event.state.index < currentRoute.index) {
    dialog.close();
    history.pushState(currentRoute, '');
    return;
  }
  dialogs.forEach((d) => d.close());
  if (state.isTransitioning) {
    hasPendingRoute = true;
    return;
  }
  openRoute(event.state, event.state.index < currentRoute.index ? 'back' : 'forward');
}

export function initHistory() {
  history.scrollRestoration = 'manual';
  window.addEventListener('popstate', handlePopState);
  const saved = history.state;
  if (saved?.key) {
    // Página recarregada: continua na mesma tela
    openRoute(saved, 'forward', true);
    return;
  }
  currentRoute = makeRoute('guide');
  history.replaceState(currentRoute, '');
}

function placeScroll({ scroll = 0, anchor }) {
  let top = scroll;
  const card = anchor && document.getElementById(anchor);
  if (card) {
    // offsetTop ignora a animação de entrada, que desloca o cartão por um instante
    top = -(document.querySelector('header').offsetHeight + 14);
    for (let el = card; el; el = el.offsetParent) top += el.offsetTop;
  }
  window.scrollTo({ top, behavior: 'instant' });
}

export function switchTab(targetTab, options = {}) {
  if (isNavigating()) return;
  if (state.activeTab === targetTab && !options.force) return;
  if (!options.fromHistory && recordRoute(targetTab, options.replace)) return;

  const prevTab = state.activeTab;
  const prevIdx = TAB_ORDER.indexOf(prevTab);
  const nextIdx = TAB_ORDER.indexOf(targetTab);
  const direction = options.direction || (nextIdx >= prevIdx ? 'forward' : 'back');
  const isForward = direction === 'forward';

  // Atualiza estado da navegação e indicador deslizante imediatamente
  document.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.remove('active'));
  document.getElementById(`tab-btn-${navTabOf(targetTab)}`)?.classList.add('active');
  updateTabIndicator();

  if (prefersReducedMotion() || options.instant || prevTab === targetTab) {
    viewOf(prevTab).className = 'view-section';
    state.activeTab = targetTab;
    updateSceneDim();
    renderTab(targetTab);
    viewOf(targetTab).className = 'view-section active';
    placeScroll(options);
    return;
  }

  state.isTransitioning = true;
  GothicAudio.playPageSwoosh(isForward);
  pulseAsh(isForward);

  // Véu de bruma e morcegos
  releaseBats(isForward);
  const mist = document.getElementById('mist-transition');
  mist.className = 'mist-transition';
  void mist.offsetWidth;
  mist.classList.add('active', isForward ? 'dir-forward' : 'dir-back');

  // Saída suave da página atual
  const outEl = viewOf(prevTab);
  outEl.classList.remove('enter-forward', 'enter-back', 'active');
  outEl.classList.add(isForward ? 'exit-forward' : 'exit-back');

  // Quando a página atual já sumiu, troca o conteúdo e faz scroll instantâneo
  setTimeout(() => {
    outEl.className = 'view-section';
    state.activeTab = targetTab;
    updateSceneDim();
    renderTab(targetTab);

    const inEl = viewOf(targetTab);
    inEl.className = 'view-section active';
    placeScroll(options);
    inEl.classList.add(isForward ? 'enter-forward' : 'enter-back');
  }, 250);

  // Libera trava ao fim da bruma (os morcegos terminam o voo sozinhos)
  setTimeout(() => {
    mist.className = 'mist-transition';
    const inEl = viewOf(targetTab);
    inEl.classList.remove('enter-forward', 'enter-back');
    state.isTransitioning = false;
    // Voltaram de novo no meio da animação: segue para onde o navegador já está
    if (hasPendingRoute) {
      hasPendingRoute = false;
      openRoute(history.state, history.state.index < currentRoute.index ? 'back' : 'forward');
    }
  }, 640);
}
