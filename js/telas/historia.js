// Página com a história de um personagem.
import { renderCharacterPortrait, renderCharMetaPills } from '../componentes.js';
import { claimedByText, findClaimByOther, findHero, state } from '../estado.js';
import { isNavigating, switchTab } from '../navegacao.js';
import { escapeHtml } from '../util.js';
export function openStory(characterId, from = 'characters') {
  if (isNavigating()) return;
  state.storyCharacterId = characterId;
  state.storyFrom = from;
  switchTab('story', { direction: 'forward' });
}

export function closeStory() {
  if (isNavigating()) return;
  const { storyFrom, storyCharacterId } = state;
  state.activeClassId = storyCharacterId.split('-')[0];
  // Volta para o mesmo cartão, em vez do topo da lista
  switchTab(storyFrom, { direction: 'back', anchor: storyFrom === 'characters' ? `card-${storyCharacterId}` : null });
}

// Vai para a história de outro personagem da mesma classe
export function readStoryOf(characterId) {
  if (isNavigating()) return;
  state.storyCharacterId = characterId;
  state.storyFrom = 'characters';
  switchTab('story', { force: true, replace: true });
}

export function renderStoryView() {
  const id = state.storyCharacterId;
  const { cls, char } = findHero(id);
  if (!char?.story) return;
  const isSelected = state.chosenCharacter?.characterId === id;
  const claimedByOther = findClaimByOther(id);
  const others = cls.characters.filter((ch) => ch.id !== id && ch.story);

  document.getElementById('view-story').innerHTML = `
    <div class="char-nav-bar">
      <button type="button" class="btn btn-ghost" data-action="close-story">
        ← ${state.storyFrom === 'selected' ? 'Voltar ao Meu Personagem' : 'Voltar aos Personagens'}
      </button>
    </div>

    <article class="story-page">
      <div class="story-portrait">${renderCharacterPortrait(char, cls)}</div>

      <div class="story-body">
        <header class="story-head">
          <h2>${char.name}</h2>
          <p>${char.epithet} · ${cls.name}</p>
          ${renderCharMetaPills(char)}
        </header>

        <div class="story-text">
          ${char.story.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        </div>

        <blockquote class="char-quote">“${char.quote}”</blockquote>

        <div class="story-actions">
          ${isSelected ? `
            <button type="button" class="btn btn-crimson" data-action="switch-tab" data-tab="selected">Abrir em Meu Personagem →</button>
          ` : `
            <button type="button" class="btn btn-crimson" ${claimedByOther ? 'disabled' : ''} data-action="choose-character" data-id="${char.id}">
              ${claimedByOther ? `${claimedByText(char, claimedByOther)}` : 'Escolher Personagem'}
            </button>
          `}
        </div>
      </div>
    </article>

    ${others.length ? `
      <nav class="story-others" aria-label="Outras histórias desta classe">
        <h3>Outras histórias de ${cls.name}</h3>
        <div>
          ${others.map((ch) => `
            <button type="button" class="story-other" data-action="read-story" data-id="${ch.id}">
              <strong>${ch.name}</strong>
              <span>${ch.epithet} · ${ch.race}</span>
            </button>
          `).join('')}
        </div>
      </nav>
    ` : ''}
  `;
}
