// Janelas que abrem por cima do site: confirmação e homenagem.
import { escapeHtml } from './util.js';

// Janela de confirmação; devolve true só se a pessoa clicar no botão vermelho
export function askConfirm({ title, text, confirmLabel }) {
  const dialog = document.getElementById('confirm-dialog');
  if (dialog.open) return Promise.resolve(false);
  dialog.innerHTML = `
    <h2 id="confirm-title">${escapeHtml(title)}</h2>
    <p id="confirm-text">${escapeHtml(text)}</p>
    <div class="gear-actions">
      <button type="button" class="btn btn-ghost" data-no autofocus>Cancelar</button>
      <button type="button" class="btn btn-crimson" data-yes>${escapeHtml(confirmLabel)}</button>
    </div>
  `;
  return new Promise((resolve) => {
    let answer = false;
    const openedAt = performance.now();
    dialog.querySelector('[data-no]').addEventListener('click', () => dialog.close());
    dialog.querySelector('[data-yes]').addEventListener('click', () => {
      // Ignora o segundo toque de um clique duplo no botão que abriu a janela
      if (performance.now() - openedAt < 500) return;
      answer = true;
      dialog.close();
    });
    dialog.addEventListener('close', () => resolve(answer), { once: true });
    dialog.showModal();
  });
}

// Confirma antes de largar o personagem atual (mine) por outro; sem troca, já devolve true
export function askSwap(mine, next) {
  if (!mine || mine.id === next.id) return Promise.resolve(true);
  return askConfirm({
    title: `Trocar ${mine.name} por ${next.name}?`,
    text: `Você já escolheu ${mine.name}. Se continuar e confirmar a nova escolha, ${mine.name} fica livre para outra pessoa.`,
    confirmLabel: 'Quero trocar',
  });
}

// Homenagem "Sempre aqui"; tocar fora da carta também fecha
export function openMemorial() {
  const dialog = document.getElementById('memorial-dialog');
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };
  dialog.showModal();
}
