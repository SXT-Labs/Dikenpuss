// Aba A Mesa: quem já escolheu o quê.
import { renderAdminPanel } from '../admin.js';
import { renderCharacterPortrait } from '../componentes.js';
import { getWaxSealSvg } from '../dados/icones.js';
import { DEFAULT_TABLE, findHero, state } from '../estado.js';
import { copyText, escapeHtml, showToast } from '../util.js';

// Sem ninguém na nuvem (ou em Modo Local), mostra a própria escolha da pessoa
function tableMembers() {
  const members = state.partyMembers.filter((m) => m.campaignCode === state.campaignCode);
  if (members.length || !state.chosenCharacter) return members;
  return [
    {
      uid: state.currentUser?.uid || 'local',
      characterId: state.chosenCharacter.characterId,
      playerName: state.playerName || 'Você',
      playerNotes: state.playerNotes,
    },
  ];
}
export function renderPartyView() {
  const container = document.getElementById('view-party');
  const displayMembers = tableMembers();

  container.innerHTML = `
    <div class="section-top-bar">
      <div>
        <h2 class="party-title" data-action="tap-party-title">A Mesa</h2>
        <p>Acompanhe em tempo real os personagens já escolhidos pelo seu grupo.</p>
      </div>
      <button type="button" class="btn btn-crimson" data-action="copy-party">
        Copiar Resumo da Mesa
      </button>
    </div>

    <div class="tome-card party-toolbar stagger-card">
      <div style="flex: 1; min-width: 210px;">
        <label class="field-label" for="campaign-code-input">Código da Campanha / Mesa</label>
        <div style="display: flex; gap: 8px;">
          <input id="campaign-code-input" type="text" class="gothic-input" value="${escapeHtml(state.campaignCode)}" placeholder="${DEFAULT_TABLE}" />
          <button type="button" class="btn btn-ghost" data-action="change-table">Aplicar</button>
        </div>
      </div>
      <div style="font-family: var(--font-ui); font-size: 0.88rem; color: var(--ink-muted);">
        <strong>${displayMembers.length}</strong> ${displayMembers.length === 1 ? 'personagem na mesa' : 'personagens na mesa'}
      </div>
    </div>

    ${state.isAdmin ? renderAdminPanel(state.partyMembers) : ''}

    ${
      displayMembers.length === 0
        ? `
          <div class="tome-card empty-state stagger-card">
            <h2>A mesa ainda está vazia</h2>
            <p>Escolha um personagem para ser o primeiro a selar sua presença em <strong>${escapeHtml(state.campaignCode)}</strong>.</p>
            <button type="button" class="btn btn-crimson" data-action="switch-tab" data-tab="classes">
              Explorar as Classes →
            </button>
          </div>
        `
        : `
          <div class="party-grid">
            ${displayMembers
              .map((m, i) => {
                const { cls, char } = findHero(m.characterId);
                if (!char) return '';
                const isMine = m.uid === (state.currentUser?.uid || 'local');
                return `
                  <article class="tome-card party-card stagger-card ${isMine ? 'is-selected' : ''}" style="animation-delay: ${i * 55}ms;">
                    <div style="position: relative;">
                      ${renderCharacterPortrait(char, cls)}
                      ${isMine ? getWaxSealSvg(false) : ''}
                    </div>
                    <div>
                      <h3 class="char-name">${char.name}</h3>
                      <div class="char-epithet">${cls.name} · ${char.epithet}</div>
                    </div>
                    <div style="font-family: var(--font-ui); font-size: 0.9rem; color: var(--ink-primary);">
                      <strong>Jogador:</strong> ${escapeHtml(m.playerName || 'Anônimo')} ${isMine ? '<span style="color:var(--moon);">(Você)</span>' : ''}
                    </div>
                    ${
                      m.playerNotes
                        ? `<p style="font-size: 0.88rem; color: var(--ink-secondary); border-left: 2px solid var(--moon-dim); padding-left: 8px;">${escapeHtml(m.playerNotes)}</p>`
                        : ''
                    }
                    ${
                      state.isAdmin && state.partyMembers.length > 0
                        ? `<button type="button" class="btn btn-ghost admin-remove" data-action="admin-remove" data-id="${char.id}">Remover da mesa</button>`
                        : ''
                    }
                  </article>
                `;
              })
              .join('')}
          </div>
        `
    }
  `;
}

export function copyPartySummary() {
  const list = tableMembers();

  if (list.length === 0) {
    showToast('Nenhum personagem na mesa para copiar.');
    return;
  }

  const lines = list
    .map((m) => {
      const { cls, char } = findHero(m.characterId);
      if (!char) return '';
      const note = m.playerNotes ? ` — "${m.playerNotes}"` : '';
      return `• ${m.playerName || 'Jogador'}: ${char.name} (${cls.name} · ${char.epithet})${note}`;
    })
    .filter(Boolean);

  const text = [`📜 Mesa: ${state.campaignCode} (D&P - Dikenpuss)`, ...lines].join('\n');
  copyText(text, 'Resumo da mesa copiado!');
}
