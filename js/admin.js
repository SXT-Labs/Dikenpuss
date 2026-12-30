// Modo admin da aba A Mesa: adicionar e remover personagens da mesa.
// Abre com 5 toques seguidos no título. Aqui só aparecem os controles; quem confere o código
// e autoriza cada mudança é o firestore.rules.
import { CLASSES_DATA } from './dados/classes.js';
import { findHero, state } from './estado.js';
import { askConfirm } from './janelas.js';
import { refreshPartyViews } from './mesa.js';
import { showToast } from './util.js';

let partyTitleTaps = [];
export function tapPartyTitle() {
  const now = Date.now();
  partyTitleTaps = [...partyTitleTaps.filter((t) => now - t < 3000), now];
  if (partyTitleTaps.length < 5) return;
  partyTitleTaps = [];
  if (state.isAdmin) return;
  if (!state.cloudTable) {
    showToast('O modo admin precisa da mesa conectada.');
    return;
  }
  openAdminLogin();
}

export function setAdminMode(isOn) {
  state.isAdmin = isOn;
  if (state.activeTab === 'party') refreshPartyViews(true);
}

function openAdminLogin() {
  const dialog = document.getElementById('confirm-dialog');
  if (dialog.open) return;
  dialog.innerHTML = `
    <form id="admin-form">
      <h2 id="confirm-title">Modo Admin</h2>
      <p id="confirm-text">Digite o código para adicionar ou remover personagens da mesa.</p>
      <label class="field-label" for="admin-code">Código</label>
      <input id="admin-code" type="password" class="gothic-input" autocomplete="off" required autofocus />
      <p id="admin-error" class="field-hint" role="alert"></p>
      <div class="gear-actions">
        <button type="button" class="btn btn-ghost" data-action="close-dialog">Cancelar</button>
        <button type="submit" class="btn btn-crimson">Entrar</button>
      </div>
    </form>
  `;
  dialog.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const submit = dialog.querySelector('[type=submit]');
    const error = dialog.querySelector('#admin-error');
    submit.disabled = true;
    error.textContent = '';
    const { status } = await state.cloudTable.admin.enter(dialog.querySelector('#admin-code').value.trim());
    submit.disabled = false;
    if (status === 'ok') {
      dialog.close();
      setAdminMode(true);
      showToast('Modo admin ligado.');
    } else {
      error.textContent =
        status === 'denied' ? 'Código incorreto.' : 'Não consegui falar com a mesa. Tente de novo.';
    }
  });
  dialog.showModal();
}

export function renderAdminPanel(members) {
  const taken = new Set(members.map((m) => m.characterId));
  const groups = CLASSES_DATA.map((cls) => {
    const free = cls.characters.filter((ch) => !taken.has(ch.id));
    return free.length
      ? `<optgroup label="${cls.name}">${free.map((ch) => `<option value="${ch.id}">${ch.name}</option>`).join('')}</optgroup>`
      : '';
  }).join('');
  return `
    <form id="admin-panel" class="tome-card admin-panel stagger-card">
      <div class="admin-head">
        <h3>Modo Admin</h3>
        <button type="button" class="btn btn-ghost" data-action="admin-leave">Sair do modo admin</button>
      </div>
      <div>
        <label class="field-label" for="admin-character">Personagem livre</label>
        <select id="admin-character" class="gothic-input" required>
          <option value="">Escolha...</option>
          ${groups}
        </select>
      </div>
      <div>
        <label class="field-label" for="admin-player">Nome do jogador</label>
        <input id="admin-player" type="text" class="gothic-input" maxlength="40" autocomplete="off" required />
      </div>
      <button type="submit" class="btn btn-crimson">Adicionar à mesa</button>
    </form>
  `;
}

// Se o código foi trocado no banco, este aparelho deixa de ser admin
function handleAdminFailure(status) {
  if (status === 'denied') {
    state.cloudTable.admin.leave();
    setAdminMode(false);
    showToast('Seu acesso de admin não vale mais. Entre de novo com o código atual.');
  } else {
    showToast('Não consegui falar com a mesa. Confira a internet e tente de novo.');
  }
}

let isAdminBusy = false;
export async function adminAdd() {
  const { cls, char } = findHero(document.getElementById('admin-character').value);
  const playerName = document.getElementById('admin-player').value.trim();
  if (!char || isAdminBusy) return;
  if (!playerName) {
    showToast('Escreva o nome do jogador.');
    return;
  }
  isAdminBusy = true;
  const { status, by } = await state.cloudTable.admin.add(cls.id, char.id, playerName);
  isAdminBusy = false;
  if (status === 'ok') {
    const input = document.getElementById('admin-player');
    if (input) input.value = '';
    showToast(`${char.name} entrou na mesa com ${playerName}.`);
  } else if (status === 'taken') {
    showToast(`${char.name} já está com ${by || 'outra pessoa'}.`);
  } else {
    handleAdminFailure(status);
  }
}

export async function adminRemove(characterId) {
  const { char } = findHero(characterId);
  const member = state.partyMembers.find((m) => m.characterId === characterId);
  if (!char || !member || isAdminBusy) return;
  const confirmed = await askConfirm({
    title: `Remover ${char.name}?`,
    text: `${member.playerName || 'A pessoa'} perde este personagem, e ele fica livre para outra pessoa escolher.`,
    confirmLabel: 'Remover da mesa',
  });
  if (!confirmed) return;
  isAdminBusy = true;
  const { status } = await state.cloudTable.admin.remove(characterId, member.uid);
  isAdminBusy = false;
  if (status === 'ok') showToast(`${char.name} saiu da mesa.`);
  else if (status === 'changed') showToast(`${char.name} mudou de dono agora mesmo. Confira a mesa.`);
  else handleAdminFailure(status);
}

export function leaveAdminMode() {
  state.cloudTable?.admin.leave();
  setAdminMode(false);
  showToast('Modo admin desligado.');
}
