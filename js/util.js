// Funções pequenas usadas em várias telas. Não dependem de nenhum outro arquivo.

export function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const plainText = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export const upperFirst = (s) => s[0].toUpperCase() + s.slice(1);

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const formatSigned = (n) => (n >= 0 ? `+${n}` : `${n}`);

export function calcMod(val) {
  return Math.floor((val - 10) / 2);
}

export const formatMod = (val) => formatSigned(calcMod(val));

export function getTopTwoKeys(stats) {
  return Object.entries(stats).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([k]) => k);
}

let toastTimer = null;

export function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

export function copyText(text, successMsg) {
  try {
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.setAttribute('readonly', '');
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(temp);
    showToast(ok ? successMsg : 'Não foi possível copiar.');
  } catch {
    showToast('Erro ao copiar.');
  }
}
