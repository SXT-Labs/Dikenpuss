// Aba Classes: lista das 12 classes, filtro por papel e resultados da busca.
import { searchAll } from '../busca.js';
import { renderCharacterPortrait } from '../componentes.js';
import { CLASS_ICONS } from '../dados/icones.js';
import { claimedByText, findClaimByOther, state } from '../estado.js';

function renderCharacterResults(results) {
  document.getElementById('character-results').innerHTML = !results.length ? '' : `
    <h3 class="character-results-title">Personagens</h3>
    <div class="character-results-grid">
      ${results.map(({ cls, char }) => {
        const claimed = findClaimByOther(char.id);
        const isMine = state.chosenCharacter?.characterId === char.id;
        const status = claimed
          ? claimedByText(char, claimed)
          : isMine ? 'Seu personagem' : '';
        return `
          <button type="button" class="character-result ${claimed ? 'is-taken' : ''}" data-action="open-character" data-id="${char.id}">
            <span class="character-result-portrait" aria-hidden="true">${renderCharacterPortrait(char, cls)}</span>
            <span class="character-result-text">
              <strong>${char.name}</strong>
              <span>${char.race}</span>
              <span>${cls.name} · ${char.pronouns}</span>
              ${status ? `<em>${status}</em>` : ''}
            </span>
          </button>
        `;
      }).join('')}
    </div>
  `;
}

export function renderClassesGrid() {
  const grid = document.getElementById('classes-grid');
  const empty = document.getElementById('classes-empty');
  const countEl = document.getElementById('classes-count');
  const { classes: filtered, characters } = searchAll(state.searchQuery, state.roleFilter);

  const count = (n, one, many) => (n ? `${n} ${n === 1 ? one : many}` : '');
  const found = [
    count(filtered.length, 'classe', 'classes'),
    count(characters.length, 'personagem', 'personagens'),
  ].filter(Boolean).join(' e ');
  countEl.textContent = found ? `Exibindo ${found}` : 'Nenhum resultado';

  empty.style.display = found ? 'none' : 'block';
  renderCharacterResults(characters);
  grid.innerHTML = filtered
    .map(
      (cls, i) => `
        <button
          type="button"
          class="tome-card interactive-card class-card stagger-card"
          style="animation-delay: ${i * 42}ms;"
          data-action="open-class" data-id="${cls.id}"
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
  return free === 0 ? 'Sem opções livres' : `${free} de ${total} ${free === 1 ? 'livre' : 'livres'}`;
}
