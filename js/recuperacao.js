// Código de recuperação: devolve o personagem à pessoa em outro celular ou navegador.
// O código fica guardado no Firestore num documento que só o dono consegue ler.
import { chosenHero, claimedByText, findClaimByOther, findHero, saveCharacter, savePlayerMetaLocal, state, updateSelectedDot } from './estado.js';
import { askSwap } from './janelas.js';
import { isNavigating, renderTab, switchTab } from './navegacao.js';
import { copyText, escapeHtml, showToast } from './util.js';

// Sem I, O, 0 e 1, que se confundem na hora de copiar à mão
const LETTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 12;

const formatCode = (code) => code.match(/.{1,4}/g).join('-');
const cleanCode = (text) => text.toUpperCase().replace(/[^A-Z0-9]/g, '');

// Cada pessoa tem um código só, que vale para qualquer personagem que ela escolher
function myCode() {
  if (!state.recoveryCode) {
    const bytes = crypto.getRandomValues(new Uint8Array(CODE_LENGTH));
    state.recoveryCode = [...bytes].map((b) => LETTERS[b % LETTERS.length]).join('');
    savePlayerMetaLocal();
  }
  return state.recoveryCode;
}

// Guarda o código na mesa; ele só aparece na tela depois de confirmado
export async function saveRecovery() {
  if (!state.cloudTable || !state.chosenCharacter) return;
  const { characterId, gear } = state.chosenCharacter;
  const saved = await state.cloudTable.saveCode(characterId, myCode(), gear);
  state.recoverySavedFor = saved ? characterId : null;
  const box = document.getElementById('recovery-box');
  if (box) box.innerHTML = renderRecoveryBox();
}

export function renderRecoveryBox() {
  const { char } = chosenHero();
  if (!char || state.recoverySavedFor !== char.id) return '';
  return `
    <div class="recovery-box">
      <strong>Código de recuperação</strong>
      <div class="recovery-row">
        <span class="recovery-code">${formatCode(state.recoveryCode)}</span>
        <button type="button" class="btn btn-ghost" data-action="copy-code">Copiar código</button>
      </div>
      <p>Guarde num lugar seguro. Se trocar de celular ou limpar o navegador, é com ele que você recupera ${char.name}. Não mostre a ninguém.</p>
    </div>
  `;
}

export function copyRecoveryCode() {
  copyText(formatCode(state.recoveryCode), 'Código copiado! Guarde num lugar seguro.');
}

export async function openRecovery(characterId) {
  if (isNavigating()) return;
  if (!state.cloudTable) {
    showToast('A mesa não está conectada. Confira a internet e tente de novo.');
    return;
  }
  const claimed = state.partyMembers.filter((m) => findClaimByOther(m.characterId) && findHero(m.characterId).char);
  if (!claimed.length) {
    showToast(`Não há personagem para recuperar na mesa "${state.campaignCode}". Confira o código em A Mesa.`);
    return;
  }

  const dialog = document.getElementById('recovery-dialog');
  dialog.innerHTML = `
    <form>
      <h2 id="recovery-title">Recuperar personagem</h2>
      <p>Escolheu em outro celular ou navegador? Digite o código que aparece em Meu Personagem.</p>
      <label class="field-label" for="recovery-character">Personagem na mesa ${escapeHtml(state.campaignCode)}</label>
      <select id="recovery-character" class="gothic-input">
        ${claimed.map((m) => {
          const { char } = findHero(m.characterId);
          return `<option value="${char.id}" ${char.id === characterId ? 'selected' : ''}>${char.name} · ${claimedByText(char, m)}</option>`;
        }).join('')}
      </select>
      <label class="field-label" for="recovery-code">Código de recuperação</label>
      <input id="recovery-code" type="text" class="gothic-input recovery-input" required maxlength="24"
        autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX" autofocus />
      <p id="recovery-error" class="field-hint" role="alert"></p>
      <div class="gear-actions">
        <button type="button" class="btn btn-ghost" data-action="close-dialog">Cancelar</button>
        <button type="submit" class="btn btn-crimson">Recuperar</button>
      </div>
    </form>
  `;
  const form = dialog.querySelector('form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitRecovery(dialog, form);
  });
  dialog.showModal();
}

async function submitRecovery(dialog, form) {
  const button = form.querySelector('[type=submit]');
  const error = form.querySelector('#recovery-error');
  const code = cleanCode(form.querySelector('#recovery-code').value);
  const { cls, char } = findHero(form.querySelector('#recovery-character').value);
  if (button.disabled) return;
  if (code.length !== CODE_LENGTH) {
    error.textContent = `O código tem ${CODE_LENGTH} letras e números. Confira se copiou inteiro.`;
    return;
  }
  if (!(await askSwap(chosenHero().char, char))) return;

  button.disabled = true;
  error.textContent = '';
  const result = await state.cloudTable.recover(char.id, code);
  button.disabled = false;
  if (result.status !== 'ok') {
    error.textContent = result.status === 'wrong'
      ? `Este código não é o de ${char.name}. Confira o personagem e o código.`
      : 'Não consegui falar com a mesa. Confira a internet e tente de novo.';
    return;
  }

  state.chosenCharacter = { classId: cls.id, characterId: char.id, gear: result.gear };
  state.playerName = result.playerName;
  state.playerNotes = result.playerNotes;
  state.recoveryCode = code;
  state.recoverySavedFor = char.id;
  saveCharacter();
  savePlayerMetaLocal();
  updateSelectedDot();
  dialog.close();
  showToast(`${char.name} voltou para você!`);
  if (state.activeTab === 'selected') renderTab('selected');
  else switchTab('selected');
}
