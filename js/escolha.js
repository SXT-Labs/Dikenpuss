// Escolher, trocar e largar um personagem.
import { GothicAudio } from './audio.js';
import { getWaxSealSvg } from './dados/icones.js';
import { applyGear, DEFAULT_GEAR, normalizeGear } from './equipamento.js';
import { chosenHero, findHero, genderWord, saveCharacter, state, updatePlayerMeta, updateSelectedDot } from './estado.js';
import { askConfirm } from './janelas.js';
import { renderTab, switchTab } from './navegacao.js';
import { escapeHtml, showToast, upperFirst } from './util.js';

function gearOption(group, value, title, text, checked) {
  return `
    <label class="gear-option">
      <input type="radio" name="gear-${group}" value="${value}" ${checked ? 'checked' : ''} />
      <span class="gear-option-body">
        <strong>${title}</strong>
        <span>${escapeHtml(text)}</span>
      </span>
    </label>
  `;
}

let isChoosing = false;

// editOnly: já é o personagem da pessoa e ela só quer trocar o equipamento
export async function openGearDialog(characterId, editOnly = false) {
  if (state.isTransitioning || isChoosing) return;
  const { cls, char } = findHero(characterId);
  if (!char) return;

  const { char: mine } = chosenHero();
  if (mine && mine.id !== characterId) {
    const confirmed = await askConfirm({
      title: `Trocar ${mine.name} por ${char.name}?`,
      text: `Você já escolheu ${mine.name}. Se continuar e confirmar a nova escolha, ${mine.name} fica livre para outra pessoa.`,
      confirmLabel: 'Quero trocar',
    });
    if (!confirmed) return;
  }

  const g = char.gear;
  const current =
    state.chosenCharacter?.characterId === characterId ? normalizeGear(state.chosenCharacter.gear) : DEFAULT_GEAR;
  const coinsText = (n) => (n >= 0 ? ` e ${n} PO` : `. Custa ${-n} PO a mais, pagas com o dinheiro do antecedente`);
  const dialog = document.getElementById('gear-dialog');

  dialog.innerHTML = `
    <form method="dialog" class="gear-form">
      <h2 id="gear-title">${editOnly ? 'Equipamento de' : 'Escolher'} ${escapeHtml(char.name)}</h2>
      ${editOnly ? '' : `
        <div class="gear-name">
          <label class="field-label" for="gear-player-name">Seu nome (obrigatório)</label>
          <input id="gear-player-name" type="text" class="gothic-input" maxlength="40" required autocomplete="given-name" ${state.playerName.trim() ? '' : 'autofocus'}
            placeholder="Quem vai jogar?" value="${escapeHtml(state.playerName.trim())}" />
        </div>
      `}
      <p class="gear-intro">Pegue o material pronto ou fique com o dinheiro para fazer suas próprias compras.</p>

      <fieldset class="gear-group">
        <legend>Da classe: ${cls.name}</legend>
        ${gearOption('cls', 'kit', 'Material básico', `${upperFirst(g.classKit)}${coinsText(g.classCoins)}.`, current.cls === 'kit')}
        ${gearOption('cls', 'gold', `${g.classGold} PO em dinheiro`, 'Nenhum item. Você compra tudo.', current.cls === 'gold')}
      </fieldset>

      <fieldset class="gear-group">
        <legend>Do antecedente: ${escapeHtml(char.background)}</legend>
        ${gearOption('origin', 'kit', 'Material básico', `${upperFirst(g.originKit)}${coinsText(g.originCoins)}.`, current.origin === 'kit')}
        ${gearOption('origin', 'gold', `${g.originGold} PO em dinheiro`, 'Nenhum item. Você compra tudo.', current.origin === 'gold')}
      </fieldset>

      <p id="gear-summary" class="gear-summary" aria-live="polite"></p>

      <div class="gear-actions">
        <button type="button" class="btn btn-ghost" data-close ${editOnly || state.playerName.trim() ? 'autofocus' : ''}>Cancelar</button>
        <button type="submit" class="btn btn-crimson">${editOnly ? 'Salvar equipamento' : `Escolher ${escapeHtml(char.name)}`}</button>
      </div>
    </form>
  `;

  const form = dialog.querySelector('form');
  const readGear = () => {
    const data = new FormData(form);
    return normalizeGear({ cls: data.get('gear-cls'), origin: data.get('gear-origin') });
  };
  const updateSummary = () => {
    const gear = readGear();
    const result = applyGear(char, gear);
    const missing =
      gear.cls === 'gold'
        ? ` Compre armas${result.ac < char.ac ? ', armadura' : ''}${cls.id === 'mago' ? ', livro de magias' : ''} e o que mais precisar antes da aventura.`
        : '';
    dialog.querySelector('#gear-summary').innerHTML =
      `Você começa com <strong>${result.coins} PO</strong> e <strong>CA ${result.ac}</strong>.${missing}`;
  };
  updateSummary();
  form.addEventListener('change', updateSummary);
  const nameInput = form.querySelector('#gear-player-name');
  // Só espaços não conta como nome
  const checkName = () =>
    nameInput?.setCustomValidity(nameInput.value.trim() ? '' : 'Escreva seu nome para a mesa saber quem está com o personagem.');
  checkName();
  nameInput?.addEventListener('input', checkName);
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', () => {
    const gear = readGear();
    if (editOnly) {
      state.chosenCharacter = { classId: cls.id, characterId, gear };
      // A tela é redesenhada: preserva o que foi digitado e ainda não foi salvo
      state.playerName = document.getElementById('player-name-input')?.value ?? state.playerName;
      state.playerNotes = document.getElementById('player-notes-input')?.value ?? state.playerNotes;
      saveCharacter();
      renderTab('selected');
      showToast('Equipamento atualizado!');
    } else {
      updatePlayerMeta('name', nameInput.value.trim());
      chooseCharacter(characterId, gear);
    }
  });
  dialog.showModal();
}

async function chooseCharacter(characterId, gear) {
  if (state.isTransitioning || isChoosing) return;
  const { cls, char } = findHero(characterId);

  // Com a mesa conectada, a escolha só vale depois que o banco confirma a reserva
  if (state.cloudTable) {
    isChoosing = true;
    const result = await state.cloudTable.claim(cls.id, characterId);
    isChoosing = false;
    if (result.status === 'taken') {
      showToast(`Tarde demais: ${result.by || 'outra pessoa'} já escolheu ${char.name}.`);
      return;
    }
    if (result.status === 'error') {
      showToast('Não consegui falar com a mesa. Confira a internet e tente de novo.');
      return;
    }
  }

  state.chosenCharacter = { classId: cls.id, characterId, gear };
  saveCharacter();
  updateSelectedDot();
  GothicAudio.playSealStamp();

  // Efeito visual de carimbo no próprio cartão antes de avançar
  const cardEl = document.getElementById(`card-${characterId}`);
  if (cardEl) {
    cardEl.classList.add('is-selected', 'card-stamp-shake');
    const wrap = cardEl.querySelector('.portrait-wrap');
    wrap?.querySelector('.wax-seal-floating')?.remove();
    wrap?.insertAdjacentHTML('beforeend', getWaxSealSvg(true));
  }

  showToast(`${char.name} foi ${genderWord(char, 'selad')} pelas Brumas!`);

  setTimeout(() => {
    switchTab('selected');
  }, 420);
}

export async function handleClearChoice() {
  const { char } = chosenHero();
  if (!char) return;
  const confirmed = await askConfirm({
    title: `Abrir mão de ${char.name}?`,
    text: `${char.name} fica livre para outra pessoa escolher, e você perde a escolha de equipamento.`,
    confirmLabel: 'Limpar escolha',
  });
  if (!confirmed || !state.chosenCharacter) return;
  if (state.cloudTable && !(await state.cloudTable.release(state.campaignCode, state.chosenCharacter.characterId))) {
    showToast('Não consegui falar com a mesa. Confira a internet e tente de novo.');
    return;
  }
  state.chosenCharacter = null;
  saveCharacter();
  updateSelectedDot();
  GothicAudio.playFilterClick();
  showToast('Escolha limpa. Quem será agora?');
  renderTab('selected');
}
