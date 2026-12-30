// Guia Rápido: cartões dos atributos e simulador de d20 (o resto do texto está no index.html).
import { GothicAudio } from '../audio.js';
import { ATTRIBUTES_GUIDE } from '../dados/atributos.js';

export function renderGuideAttributes() {
  const grid = document.getElementById('guide-attributes-grid');
  grid.innerHTML = ATTRIBUTES_GUIDE.map(
    (attr, i) => `
      <article class="tome-card attr-card stagger-card" style="animation-delay: ${i * 50}ms;">
        <div class="attr-head">
          <div class="engraved-icon">${attr.icon}</div>
          <div>
            <div class="attr-code">${attr.code}</div>
            <div class="attr-name">${attr.name}</div>
          </div>
        </div>
        <p class="attr-desc">${attr.desc}</p>
        <div class="attr-meta">
          <span><strong>Em jogo:</strong> ${attr.example}</span>
          <span><strong>Prioridade:</strong> ${attr.heroes}</span>
        </div>
      </article>
    `
  ).join('');
}

let diceSpinInterval = null;

// Sorteio de 1 a 20 com o gerador de segurança do navegador, em que cada face tem a mesma chance.
// 256 não divide por 20: os números de 240 em diante são descartados para não favorecer as faces baixas.
export function rollD20() {
  const byte = new Uint8Array(1);
  do crypto.getRandomValues(byte); while (byte[0] >= 240);
  return (byte[0] % 20) + 1;
}

// Face de passagem durante o giro: nunca repete a que já está à mostra, para o dado não parecer travado
function nextSpinFace(shown) {
  let face = rollD20();
  while (face === shown) face = rollD20();
  return face;
}

export function rollFateDie() {
  const mod = parseInt(document.getElementById('d20-mod').value, 10) || 0;
  const finalRoll = rollD20();
  const total = finalRoll + mod;
  const isCrit = finalRoll === 20;
  const isFail = finalRoll === 1;

  const btn = document.getElementById('d20-btn');
  const face = document.getElementById('d20-face');
  const out = document.getElementById('dice-output');

  btn.classList.remove('rolling');
  void btn.offsetWidth;
  btn.classList.add('rolling');

  clearInterval(diceSpinInterval);
  let ticks = 0;
  diceSpinInterval = setInterval(() => {
    face.textContent = nextSpinFace(Number(face.textContent));
    GothicAudio.playDiceTick();
    ticks++;
    if (ticks >= 7) {
      clearInterval(diceSpinInterval);
      face.textContent = finalRoll;
      out.classList.remove('crit-win', 'crit-fail');

      const modStr = mod >= 0 ? `+${mod}` : `${mod}`;
      if (isCrit) {
        out.classList.add('crit-win');
        out.innerHTML = `<span><strong>Crítico Natural!</strong> d20 (20) ${modStr} = <strong>${total}</strong></span>`;
      } else if (isFail) {
        out.classList.add('crit-fail');
        out.innerHTML = `<span><strong>Falha Crítica!</strong> d20 (1) ${modStr} = <strong>${total}</strong></span>`;
      } else {
        out.innerHTML = `<span>d20 (${finalRoll}) ${modStr} = <strong>${total}</strong></span>`;
      }
      GothicAudio.playDiceOutcome(isCrit, isFail);
    }
  }, 65);
}
