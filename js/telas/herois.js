// Todos os Heróis: miniaturas dos 36 personagens, com busca e ordenação por nome, vida ou classe.
import { GothicAudio } from '../audio.js';
import { searchHeroes } from '../busca.js';
import { renderPortraitImage } from '../componentes.js';
import { CLASS_ICONS } from '../dados/icones.js';
import { claimedByText, findClaimByOther, state } from '../estado.js';
import { renderTab } from '../navegacao.js';
import { prefersReducedMotion } from '../util.js';

const byName = (a, b) => a.char.name.localeCompare(b.char.name, 'pt-BR');

// Empate sempre segue a ordem alfabética
const SORTS = {
  name: { compare: byName, tag: () => '' },
  hp: { compare: (a, b) => a.char.hp - b.char.hp, tag: ({ char }) => `${char.hp} PV` },
  class: { compare: (a, b) => a.cls.name.localeCompare(b.cls.name, 'pt-BR'), tag: ({ cls }) => cls.name },
};

// Altura (em %) do recorte de cada retrato, para o rosto ficar no centro da miniatura deitada
const FACE_AT = {
  'barbaro-1': 14, 'bardo-1': 14, 'bruxo-2': 10, 'bruxo-3': 12, 'bruxo-1': 24, 'druida-3': 14,
  'feiticeiro-3': 12, 'monge-1': 6, 'monge-2': 26, 'monge-3': 24, 'patrulheiro-1': 40,
  'paladino-3': 24, 'patrulheiro-2': 24, 'mago-3': 22, 'ladino-3': 24, 'ladino-1': 16,
};

// Cada miniatura é criada uma vez só: ao ordenar, ela muda de lugar em vez de ser redesenhada
const thumbs = new Map();

function thumbOf({ cls, char }) {
  if (!thumbs.has(char.id)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'thumb';
    button.dataset.action = 'open-character';
    button.dataset.id = char.id;
    button.innerHTML = `
      <span class="thumb-card" style="--face: ${FACE_AT[char.id] ?? 18}%;">
        <span class="thumb-art" aria-hidden="true">${renderPortraitImage(char, cls)}</span>
        <span class="thumb-tag tabular" aria-hidden="true"></span>
        <span class="thumb-info">
          <span class="thumb-icon" aria-hidden="true">${CLASS_ICONS[cls.id] || ''}</span>
          <span class="thumb-text">
            <strong>${char.name}</strong>
            <span>${cls.name} · ${char.hp} PV</span>
            <em></em>
          </span>
        </span>
      </span>
    `;
    thumbs.set(char.id, button);
  }
  return thumbs.get(char.id);
}

export function renderHeroesView() {
  const { key, reverse } = state.heroSort;
  const { compare, tag } = SORTS[key];
  const heroes = searchHeroes(state.heroQuery)
    .sort((a, b) => (reverse ? -1 : 1) * compare(a, b) || byName(a, b));

  document.querySelectorAll('#hero-sort .filter-btn').forEach((btn) => {
    const isActive = btn.dataset.sort === key;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive);
    btn.querySelector('.sort-arrow').textContent = isActive ? (reverse ? '↓' : '↑') : '';
  });
  document.getElementById('heroes-count').textContent = heroes.length
    ? `Exibindo ${heroes.length} ${heroes.length === 1 ? 'personagem' : 'personagens'}`
    : 'Nenhum resultado';
  document.getElementById('heroes-empty').hidden = heroes.length > 0;

  const next = heroes.map((hero) => {
    const thumb = thumbOf(hero);
    const claimed = findClaimByOther(hero.char.id);
    const isMine = state.chosenCharacter?.characterId === hero.char.id;
    thumb.classList.toggle('is-taken', !!claimed);
    thumb.classList.toggle('is-mine', isMine);
    thumb.querySelector('em').innerHTML = claimed ? claimedByText(hero.char, claimed) : isMine ? 'Seu personagem' : '';
    thumb.querySelector('.thumb-tag').textContent = tag(hero);
    return thumb;
  });

  const grid = document.getElementById('heroes-grid');
  const current = [...grid.children];
  if (current.length === next.length && current.every((el, i) => el === next[i])) return;

  const before = new Map(current.map((el) => [el, [el.offsetLeft, el.offsetTop]]));
  grid.replaceChildren(...next);
  if (!prefersReducedMotion()) animateThumbs(next, before);
}

// Quem já estava na tela desliza até o lugar novo; quem chegou agora aparece em cascata
function animateThumbs(list, before) {
  const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
  list
    .map((el) => [el, before.get(el), el.offsetLeft, el.offsetTop])
    .forEach(([el, from, x, y], i) => {
      el.getAnimations().forEach((a) => a.cancel());
      if (from) {
        if (from[0] === x && from[1] === y) return;
        el.animate({ translate: [`${from[0] - x}px ${from[1] - y}px`, '0px 0px'] }, { duration: 520, easing });
      } else {
        el.animate(
          { opacity: [0, 1], translate: ['0px 16px', '0px 0px'] },
          { duration: 420, delay: Math.min(i, 20) * 22, easing, fill: 'backwards' }
        );
      }
    });
}

// Clicar de novo na mesma opção inverte a ordem. Vida começa da maior para a menor
export function sortHeroes({ sort }) {
  const { key, reverse } = state.heroSort;
  state.heroSort = { key: sort, reverse: sort === key ? !reverse : sort === 'hp' };
  GothicAudio.playFilterClick();
  renderTab('heroes');
}
