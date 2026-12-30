// Aba Meu Personagem: ficha da escolha atual, PDF e resumo para copiar.
import {
  animateStatBars, renderCharacterPortrait, renderCharMetaPills, renderCharPersonality,
  renderCharSheetDetails, renderCharVitals, renderStatsRows,
} from '../componentes.js';
import { ATTRIBUTES_MAP, STAT_KEYS } from '../dados/atributos.js';
import { getWaxSealSvg } from '../dados/icones.js';
import { applyGear } from '../equipamento.js';
import { chosenHero, genderWord, state } from '../estado.js';
import { renderRecoveryBox } from '../recuperacao.js';
import { copyText, escapeHtml, formatMod, getTopTwoKeys, showToast } from '../util.js';
export function renderSelectedView() {
  const container = document.getElementById('view-selected');

  if (!state.chosenCharacter) {
    container.innerHTML = `
      <div class="tome-card empty-state stagger-card">
        <h2>Nenhum personagem escolhido ainda</h2>
        <p>Explore as 12 classes e sele seu herói para exibir a ficha resumida aqui.</p>
        <button type="button" class="btn btn-crimson" data-action="switch-tab" data-tab="classes">
          Explorar as Classes →
        </button>
        <button type="button" class="btn btn-ghost" data-action="open-recovery">
          Já escolhi em outro aparelho
        </button>
      </div>
    `;
    return;
  }

  const { cls, char: baseChar } = chosenHero();
  if (!baseChar) return;
  const char = applyGear(baseChar, state.chosenCharacter.gear);

  const [top1, top2] = getTopTwoKeys(char.stats);
  const info1 = ATTRIBUTES_MAP[top1];
  const info2 = ATTRIBUTES_MAP[top2];

  container.innerHTML = `
    <div class="selected-wrapper">
      <div class="selected-head stagger-card">
        <span class="wax-seal-badge">${genderWord(char, 'Escolhid')}</span>
        <h2>${char.name}</h2>
        <p>${cls.name} · ${char.epithet} · ${cls.role}</p>
      </div>

      <div class="tome-card selected-layout stagger-card" style="animation-delay: 70ms;">
        <div class="selected-portrait-col">
          ${renderCharacterPortrait(char, cls)}
          ${getWaxSealSvg(true)}
        </div>

        <div class="selected-info">
          ${renderCharMetaPills(char)}
          ${renderCharVitals(char)}
          <blockquote class="char-quote" style="font-size: 1.08rem;">“${char.quote}”</blockquote>
          ${renderCharPersonality(char)}

          <div>
            <div class="stats-header" style="margin-bottom: 8px;">
              <span>Dois Maiores Trunfos</span>
            </div>
            <div class="trumps-grid">
              <div class="trump-crest">
                <div>
                  <div class="label">1º Trunfo</div>
                  <div class="name">${info1.name} (${top1})</div>
                </div>
                <div class="value tabular">${formatMod(char.stats[top1])}</div>
              </div>
              <div class="trump-crest">
                <div>
                  <div class="label">2º Trunfo</div>
                  <div class="name">${info2.name} (${top2})</div>
                </div>
                <div class="value tabular">${formatMod(char.stats[top2])}</div>
              </div>
            </div>
          </div>

          <div>
            <div class="stats-header">
              <span>Atributos Completos</span>
              <span>Valor (Mod.)</span>
            </div>
            <div class="stats-list">
              ${renderStatsRows(char.stats)}
            </div>
          </div>

          ${renderCharSheetDetails(char)}

          <div class="player-fields-grid">
            <div>
              <label class="field-label" for="player-name-input">Seu Nome na Mesa</label>
              <input
                id="player-name-input"
                type="text"
                class="gothic-input"
                maxlength="40"
                required
                placeholder="Ex.: Lucas"
                value="${escapeHtml(state.playerName)}"
                data-player-field="name"
              />
              ${state.playerName.trim() ? '' : '<p class="field-hint">Falta seu nome. Escreva aqui e toque em Salvar na Mesa.</p>'}
            </div>
            <div>
              <label class="field-label" for="player-notes-input">Anotações / História (Opcional)</label>
              <textarea
                id="player-notes-input"
                class="gothic-textarea"
                maxlength="240"
                placeholder="Um detalhe rápido sobre seu personagem..."
                data-player-field="notes"
              >${escapeHtml(state.playerNotes)}</textarea>
            </div>
            <div style="display: flex; justify-content: flex-end;">
              <button type="button" class="btn btn-ghost" data-action="save-player">
                Salvar na Mesa
              </button>
            </div>
          </div>

          <div id="recovery-box">${renderRecoveryBox()}</div>

          <div class="actions-row">
            <button id="sheet-btn" type="button" class="btn btn-crimson" data-action="download-sheet">
              Baixar Ficha Oficial (PDF)
            </button>
            ${baseChar.gear ? `
              <button type="button" class="btn" data-action="edit-gear" data-id="${char.id}">
                Trocar Equipamento
              </button>
            ` : ''}
            ${char.story ? `
              <button type="button" class="btn" data-action="open-story" data-id="${char.id}" data-from="selected">
                História
              </button>
            ` : ''}
            <button type="button" class="btn" data-action="copy-character">
              Copiar Resumo
            </button>
            <button type="button" class="btn" data-action="switch-tab" data-tab="party">
              Ver A Mesa →
            </button>
            <button type="button" class="btn" data-action="open-class" data-id="${cls.id}" data-direction="back">
              Outras Opções de ${cls.name}
            </button>
            <button
              type="button"
              class="btn btn-ghost"
              data-action="clear-choice"
            >
              Limpar Escolha
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  animateStatBars(container);
}

export async function downloadOfficialSheet() {
  const btn = document.getElementById('sheet-btn');
  const { cls, char: base } = chosenHero();
  if (!btn || !base || btn.disabled) return;
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Escrevendo a ficha...';
  let sheet = null;
  try {
    sheet = await import('../ficha.js');
    const { lostSymbols } = await sheet.downloadSheet({
      char: applyGear(base, state.chosenCharacter.gear),
      cls,
      playerName: document.getElementById('player-name-input')?.value ?? state.playerName,
      playerNotes: document.getElementById('player-notes-input')?.value ?? state.playerNotes,
    });
    showToast(lostSymbols ? 'Ficha pronta! Só os emojis e símbolos especiais ficaram de fora.' : 'Ficha pronta! Ela continua editável.');
  } catch (e) {
    console.warn('Falha ao gerar a ficha:', e);
    showToast(
      !sheet || e.isNetwork
        ? 'Não consegui baixar a ficha. Confira a internet e tente de novo.'
        : 'Não consegui montar a ficha. O problema é do site, não da sua internet.'
    );
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}

export function copyCharacterSummary() {
  const { cls, char: baseChar } = chosenHero();
  if (!baseChar) return;
  const char = applyGear(baseChar, state.chosenCharacter.gear);

  const statsLine = STAT_KEYS.map(
    (key) => `${key} ${char.stats[key]} (${formatMod(char.stats[key])})`
  ).join(' | ');

  const text = [
    `${char.name} — ${char.epithet} (${cls.name}${char.level ? ` nível ${char.level}` : ''}${char.subclass ? ` · ${char.subclass}` : ''})`,
    char.pronouns || char.race || char.background
      ? [char.pronouns, char.race, char.background].filter(Boolean).join(' · ')
      : '',
    `"${char.quote}"`,
    char.personality ? `Personalidade: ${char.personality}` : '',
    `Atributos: ${statsLine}`,
    char.details?.combat ? `Combate: ${char.details.combat}` : '',
    char.details?.saves ? `Salvaguardas: ${char.details.saves}` : '',
    char.details?.attacks ? `Ataques: ${char.details.attacks}` : '',
    char.details?.skills ? `Perícias: ${char.details.skills}` : '',
    char.details?.features ? `Características: ${char.details.features.join(' ')}` : '',
    char.details?.spells ? `Magias: ${char.details.spells}` : '',
    char.details?.feats ? `Talentos: ${char.details.feats.join(' ')}` : '',
    char.details?.traits ? `Traços da espécie: ${char.details.traits}` : '',
    char.details?.tools ? `Ferramentas: ${char.details.tools}` : '',
    char.details?.languages ? `Idiomas: ${char.details.languages}` : '',
    char.details?.equipment ? `Equipamento: ${char.details.equipment}` : '',
  ].filter(Boolean).join('\n');

  copyText(text, 'Resumo copiado!');
}
