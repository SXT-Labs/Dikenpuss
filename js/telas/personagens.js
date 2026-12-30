// Aba Personagens: os três personagens da classe aberta.
import {
  animateStatBars, renderCharacterPortrait, renderCharMetaPills, renderCharPersonality,
  renderCharSheetDetails, renderCharVitals, renderStatsRows,
} from '../componentes.js';
import { CLASSES_DATA } from '../dados/classes.js';
import { CLASS_ICONS, getWaxSealSvg } from '../dados/icones.js';
import { claimedByText, findClaimByOther, genderWord, state } from '../estado.js';
import { isNavigating, switchTab } from '../navegacao.js';
import { escapeHtml } from '../util.js';

// Abre a classe já no cartão do personagem encontrado
export function openCharacter(characterId) {
  if (isNavigating()) return;
  state.activeClassId = characterId.split('-')[0];
  switchTab('characters', { direction: 'forward', force: true, anchor: `card-${characterId}` });
}

export function openClass(classId, direction = 'forward', replace = false) {
  if (isNavigating()) return;
  state.activeClassId = classId;
  switchTab('characters', { direction, force: true, replace });
}

export function stepClass(offset) {
  const idx = CLASSES_DATA.findIndex((c) => c.id === state.activeClassId);
  if (idx === -1) return;
  const nextIdx = (idx + offset + CLASSES_DATA.length) % CLASSES_DATA.length;
  openClass(CLASSES_DATA[nextIdx].id, offset > 0 ? 'forward' : 'back', true);
}

export function renderCharactersView() {
  const container = document.getElementById('view-characters');
  if (!state.activeClassId) {
    container.innerHTML = `
      <div class="tome-card empty-state">
        <h2>Nenhuma classe selecionada</h2>
        <p>Escolha uma das doze classes para visualizar seus três personagens.</p>
        <button type="button" class="btn btn-crimson" data-action="switch-tab" data-tab="classes">
          Ir para as Classes →
        </button>
        <button type="button" class="btn" data-action="switch-tab" data-tab="heroes">
          Ver Todos os Heróis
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
      <button type="button" class="btn btn-ghost" data-action="switch-tab" data-tab="classes">
        ← Voltar às Classes
      </button>
      <div class="class-switch-group">
        <button type="button" class="btn btn-ghost" data-action="switch-tab" data-tab="heroes">
          Todos os Heróis
        </button>
        <button type="button" class="btn btn-ghost" data-action="step-class" data-offset="-1" title="Classe anterior: ${prevCls.name}">
          ← ${prevCls.name}
        </button>
        <button type="button" class="btn btn-ghost" data-action="step-class" data-offset="1" title="Próxima classe: ${nextCls.name}">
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
          const isSelected = state.chosenCharacter?.characterId === char.id;
          const claimedByOther = findClaimByOther(char.id);

          return `
            <article
              id="card-${char.id}"
              class="tome-card interactive-card char-card stagger-card ${isSelected ? 'is-selected' : ''} ${claimedByOther ? 'is-claimed' : ''}"
              style="animation-delay: ${i * 60 + 50}ms;"
            >
              <span class="sheen-layer" aria-hidden="true"></span>
              <div style="position: relative;" class="portrait-wrap">
                ${claimedByOther ? `<span class="claimed-badge">${claimedByText(char, claimedByOther)}</span>` : ''}
                ${char.story ? `
                  <button type="button" class="portrait-btn" data-action="open-story" data-id="${char.id}" title="Ler a história" aria-label="Ler a história de ${escapeHtml(char.name)}">
                    ${renderCharacterPortrait(char, cls)}
                  </button>
                ` : renderCharacterPortrait(char, cls)}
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
                ${char.story ? `
                  <button type="button" class="btn story-btn" data-action="open-story" data-id="${char.id}" aria-label="Ler a história de ${escapeHtml(char.name)}">
                    História
                  </button>
                ` : ''}
                <button
                  type="button"
                  class="btn ${isSelected || claimedByOther ? '' : 'btn-crimson'}"
                  ${claimedByOther ? 'disabled' : ''}
                  style="width: 100%;"
                  data-action="choose-character" data-id="${char.id}"
                >
                  ${claimedByOther ? 'Indisponível' : isSelected ? genderWord(char, 'Escolhid') : 'Escolher Personagem'}
                </button>
                ${claimedByOther ? `
                  <button type="button" class="btn btn-ghost" style="width: 100%;" data-action="open-recovery" data-id="${char.id}">
                    É você? Recuperar
                  </button>
                ` : ''}
                ${isSelected ? `
                  <button type="button" class="btn btn-ghost" style="width: 100%;" data-action="switch-tab" data-tab="selected">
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
