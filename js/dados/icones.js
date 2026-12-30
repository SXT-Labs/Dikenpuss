// Desenhos em SVG usados nos cartões.

export const CLASS_ICONS = {
  barbaro: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><line x1="5" y1="19" x2="17" y2="7"/><path d="M14 4c3.5 0 6 2 6 5-2.2 0-4.2-.8-5.5-2.2"/><path d="M11 7c0 3.5 2 6 5 6 0-2.2-.8-4.2-2.2-5.5"/></svg>`,
  bardo: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M9 18V5l10-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>`,
  bruxo: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/><path d="M12 2v2M12 20v2"/></svg>`,
  clerigo: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8"/></svg>`,
  druida: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  feiticeiro: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2c.5 4-2 6.5-2 10a4 4 0 0 0 8 0c0-3.5-2.5-5-3-7 3.5 1.5 5 4.8 5 8a8 8 0 1 1-16 0c0-5 3.5-8.5 8-11Z"/></svg>`,
  guerreiro: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" y1="19" x2="19" y2="13"/><line x1="16" y1="16" x2="20" y2="20"/><line x1="19" y1="21" x2="21" y2="19"/></svg>`,
  ladino: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M19 5 9 15"/><path d="m7 13 4 4"/><path d="m5 19 4-4"/><path d="M19 5c-1.5 3.5-3.5 6.5-6.5 9.5L9.5 11.5C12.5 8.5 15.5 6.5 19 5Z"/></svg>`,
  mago: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3l1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7L12 3Z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></svg>`,
  monge: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9"/></svg>`,
  paladino: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 2 4 5v6c0 5 3.4 9.7 8 11 4.6-1.3 8-6 8-11V5l-8-3Z"/><path d="M12 7v10M8 11h8"/></svg>`,
  patrulheiro: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M19 5c-5 0-9 4-9 9l-5 5"/><path d="M19 5c0 5-4 9-9 9"/><line x1="19" y1="5" x2="10" y2="14"/></svg>`,
};

export function getWaxSealSvg(stampNow = false) {
  return `
    <svg class="wax-seal-floating ${stampNow ? 'stamp-now' : ''}" viewBox="0 0 80 80" aria-hidden="true">
      <path d="M40 5 C49 4, 56 10, 64 14 C71 18, 76 26, 75 35 C74 44, 77 52, 70 60 C63 68, 55 75, 45 75 C35 75, 25 76, 17 69 C9 62, 5 52, 6 42 C7 32, 4 23, 12 16 C20 9, 30 6, 40 5 Z" fill="#a3182a" stroke="#d42f43" stroke-width="2" />
      <circle cx="40" cy="40" r="22" fill="none" stroke="#f3c3c9" stroke-width="1.2" opacity="0.7" />
      <path d="M40 24 L43 35 L54 35 L45 42 L48 53 L40 46 L32 53 L35 42 L26 35 L37 35 Z" fill="#f2eadb" opacity="0.88" />
    </svg>
  `;
}
