// Pedaços de tela usados em mais de uma aba: retrato, medidores, etiquetas, atributos e ficha.
import { ATTRIBUTES_MAP, STAT_KEYS } from './dados/atributos.js';
import { CLASS_ICONS } from './dados/icones.js';
import { CHARACTER_IMAGES } from './dados/retratos.js';
import { escapeHtml, formatMod, getTopTwoKeys } from './util.js';

const PORTRAIT_SCENES = ['castelo', 'floresta-perto', 'cemiterio'];

const ARCH_OUTLINE = `
  <svg class="arch-outline" viewBox="0 0 300 400" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M1.5 398.5V150Q15 49 150 1.5Q285 49 298.5 150V398.5Z" stroke-width="2.5" vector-effect="non-scaling-stroke" />
    <path d="M10 391V153Q23 58 150 12Q277 58 290 153V391Z" stroke-width="1" opacity="0.55" vector-effect="non-scaling-stroke" />
  </svg>
`;

// Enquanto não houver foto em CHARACTER_IMAGES, mostra uma cena com o emblema da classe
function buildPortraitPlaceholderMarkup(characterId, classId) {
  const n = parseInt(characterId.split('-')[1], 10) || 1;
  const scene = PORTRAIT_SCENES[(n - 1) % PORTRAIT_SCENES.length];
  return `
    <div class="arch-moon"></div>
    <img class="arch-scene is-${scene}" src="assets/${scene}.svg" alt="" loading="lazy" />
    <div class="arch-emblem" aria-hidden="true">${CLASS_ICONS[classId] || ''}</div>
    <div class="arch-fog"></div>
  `;
}

// Só a imagem (ou a cena provisória), sem a moldura em arco
export function renderPortraitImage(character, cls) {
  const rawUrl = CHARACTER_IMAGES[character.id];
  const imageUrl = typeof rawUrl === 'string' ? rawUrl.trim() : '';
  return imageUrl
    ? `<img
        class="portrait-img"
        src="${imageUrl}"
        alt="Retrato de ${character.name} (${cls.name})"
        loading="lazy"
        data-portrait="${character.id}"
      />`
    : buildPortraitPlaceholderMarkup(character.id, cls.id);
}

export function renderCharacterPortrait(character, cls) {
  return `<div style="position: relative;"><div class="arch-window">${renderPortraitImage(character, cls)}</div>${ARCH_OUTLINE}</div>`;
}

// Se a foto não carregar, volta para a cena provisória
export function handlePortraitError(img) {
  const charId = img.dataset.portrait;
  img.closest('.arch-window, .thumb-art').innerHTML = buildPortraitPlaceholderMarkup(charId, charId.split('-')[0]);
}

export function animateStatBars(scopeEl) {
  setTimeout(() => {
    scopeEl.querySelectorAll('.stat-fill[data-target-width]').forEach((bar) => {
      bar.style.width = bar.dataset.targetWidth;
    });
  }, 120);
}

export function renderStatsRows(stats) {
  const topTwo = getTopTwoKeys(stats);
  return STAT_KEYS.map((key) => {
    const value = stats[key];
    const modStr = formatMod(value);
    const pct = Math.max(10, Math.min(100, Math.round((value / 20) * 100)));
    const isTop = topTwo.includes(key);
    const info = ATTRIBUTES_MAP[key];

    return `
      <div class="stat-row ${isTop ? 'is-top' : ''}">
        <span class="stat-label" tabindex="0">
          ${key}
          <span class="stat-tooltip">${info ? info.tooltip : key}</span>
        </span>
        <div class="stat-track">
          <div class="stat-fill" data-target-width="${pct}%"></div>
        </div>
        <span class="stat-value">${value} (${modStr})</span>
      </div>
    `;
  }).join('');
}

export function renderCharMetaPills(char) {
  const neutral = char.isNeutral ? ' is-neutral' : '';
  const pills = [
    [char.pronouns, ` is-pronoun${neutral}`],
    [char.race, ''],
    [char.subclass, ''],
    [char.background, ''],
  ]
    .filter(([text]) => text)
    .map(([text, extra]) => `<span class="meta-pill${extra}">${escapeHtml(text)}</span>`);
  return pills.length ? `<div class="char-meta-row">${pills.join('')}</div>` : '';
}

let vitalSeq = 0;

// Nível, vida e CA em medidores separados. O número é texto real; o desenho é decorativo.
export function renderCharVitals(char) {
  const id = `vital-${++vitalSeq}`;
  const HEART = 'M40 72C18 55 5 42 5 26C5 14 14 7 23 7C31 7 37 11 40 18C43 11 49 7 57 7C66 7 75 14 75 26C75 42 62 55 40 72Z';
  const SHIELD = 'M40 4C49 10 60 13 72 13C73 42 64 63 40 76C16 63 7 42 8 13C20 13 31 10 40 4Z';
  const items = [];
  if (char.level) items.push(['level', char.level, 'Nível', `
    <g class="level-ring" fill="none" stroke="#b7c9d9">
      <circle cx="40" cy="40" r="37" stroke-width="1.4" stroke-dasharray="2 6.3" opacity="0.8" />
    </g>
    <path d="M40 8L68 24V56L40 72L12 56V24Z" fill="#22303d" stroke="#b7c9d9" stroke-width="2" />
    <path d="M40 8L60 51H20ZM12 24L20 51L40 72L60 51L68 24M12 56L20 51M68 56L60 51" fill="none" stroke="#b7c9d9" stroke-width="1" opacity="0.38" />`]);
  if (char.hp) items.push(['hp', char.hp, 'Pontos de Vida', `
    <clipPath id="${id}-h"><path d="${HEART}" /></clipPath>
    <path d="${HEART}" fill="#2c0a11" />
    <g clip-path="url(#${id}-h)">
      <path class="blood-wave" d="M0 24q10 -6 20 0t20 0t20 0t20 0t20 0t20 0V80H0Z" fill="#b81d31" />
    </g>
    <path d="${HEART}" fill="none" stroke="#f0707f" stroke-width="2" />`]);
  if (char.ac) items.push(['ac', char.ac, 'Classe de Armadura', `
    <clipPath id="${id}-s"><path d="${SHIELD}" /></clipPath>
    <path d="${SHIELD}" fill="#3a4d60" />
    <g clip-path="url(#${id}-s)">
      <path d="M40 0H80V80H40Z" fill="#2b3b4b" />
      <path class="shield-glint" d="M0 -10H16L-8 90H-24Z" fill="#fff" opacity="0.28" />
    </g>
    <path d="${SHIELD}" fill="none" stroke="#dbe5ed" stroke-width="2.2" />`]);
  if (!items.length) return '';
  return `<div class="vitals">${items
    .map(
      ([key, value, label, art]) => `
        <div class="vital vital-${key}">
          <div class="vital-shape">
            <svg viewBox="0 0 80 80" aria-hidden="true">${art}</svg>
            <span class="vital-num tabular">${value}</span>
          </div>
          <span class="vital-label">${label}</span>
        </div>`
    )
    .join('')}</div>`;
}

export function renderCharPersonality(char) {
  if (!char.personality) return '';
  return `
    <div class="char-personality">
      <strong>Personalidade</strong>
      <p>${escapeHtml(char.personality)}</p>
    </div>
  `;
}

function renderSheetItem(label, value) {
  if (!value || value.length === 0) return '';
  const body = Array.isArray(value)
    ? `<ul>${value.map((v) => `<li>${escapeHtml(v)}</li>`).join('')}</ul>`
    : escapeHtml(value);
  return `<div class="sheet-detail-item full-span"><strong>${label}</strong>${body}</div>`;
}

export function renderCharSheetDetails(char) {
  if (!char.details) return '';
  const d = char.details;
  const items = [
    renderSheetItem('Combate', d.combat),
    renderSheetItem('Salvaguardas', d.saves),
    renderSheetItem('Ataques', d.attacks),
    renderSheetItem('Perícias', d.skills),
    renderSheetItem('Características de Classe', d.features),
    renderSheetItem('Truques e Magias', d.spells),
    renderSheetItem('Talentos', d.feats),
    renderSheetItem('Traços da Espécie', d.traits),
    renderSheetItem('Ferramentas e Instrumentos', d.tools),
    renderSheetItem('Idiomas', d.languages),
    renderSheetItem('Equipamento Inicial', d.equipment),
  ].join('');

  return `
    <div class="sheet-details-box">
      <div class="stats-header" style="margin-bottom: 4px;">
        <span>Ficha Completa${char.level ? ` (Nível ${char.level})` : ''}</span>
      </div>
      <div class="sheet-details-grid">${items}</div>
    </div>
  `;
}
