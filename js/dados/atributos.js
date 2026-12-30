// Os seis atributos: textos do Guia Rápido e das dicas nas fichas.

export const ATTRIBUTES_GUIDE = [
  {
    code: 'FOR', name: 'Força',
    desc: 'Potência muscular bruta para erguer portões, carregar peso e desferir golpes pesados.',
    tooltip: 'FOR — Força: ataques corpo a corpo pesados, empurrar e carregar peso.',
    example: 'Machados, martelos, arrombar portas.',
    heroes: 'Bárbaro, Guerreiro, Paladino',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><line x1="5" y1="19" x2="18" y2="6"/><path d="M13 4c3 0 6 2 7 6-2.5 0-4.5-1-6-2.5"/><path d="M10 7c0 3 2 6 6 7 0-2.5-1-4.5-2.5-6"/></svg>`,
  },
  {
    code: 'DES', name: 'Destreza',
    desc: 'Agilidade, reflexos rápidos, pontaria e silêncio ao caminhar pela penumbra.',
    tooltip: 'DES — Destreza: furtividade, arcos, Iniciativa e desviar (CA).',
    example: 'Arcos, adagas, furtividade e esquiva.',
    heroes: 'Ladino, Monge, Patrulheiro',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M19 5 9 15"/><path d="m7 13 4 4"/><path d="m5 19 4-4"/><path d="M19 5c-1.5 3.5-3.5 6.5-6.5 9.5L9.5 11.5C12.5 8.5 15.5 6.5 19 5Z"/></svg>`,
  },
  {
    code: 'CON', name: 'Constituição',
    desc: 'Fôlego, saúde e resistência física contra ferimentos, frio intenso e venenos.',
    tooltip: 'CON — Constituição: Pontos de Vida (PV), fôlego e concentração.',
    example: 'Aguentar dano e manter magias ativas.',
    heroes: 'Importante para todos',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 3 4 6v5c0 5 3.4 9.5 8 11 4.6-1.5 8-6 8-11V6l-8-3Z"/><path d="M12 9c1.2-1.4 3.5-1 3.5 1 0 2-3.5 4.2-3.5 4.2S8.5 12 8.5 10c0-2 2.3-2.4 3.5-1Z"/></svg>`,
  },
  {
    code: 'INT', name: 'Inteligência',
    desc: 'Memória, estudo, raciocínio lógico e domínio das fórmulas arcanas antigas.',
    tooltip: 'INT — Inteligência: investigação, história e magias de Mago.',
    example: 'Decifrar runas, investigar cenas.',
    heroes: 'Mago, Ladino estrategista',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="14" y2="11"/></svg>`,
  },
  {
    code: 'SAB', name: 'Sabedoria',
    desc: 'Percepção aguçada, intuição serena e conexão espiritual com a fé ou a floresta.',
    tooltip: 'SAB — Sabedoria: notar perigos, medicina, sobrevivência e fé.',
    example: 'Ouvir passos, curar, sentir mentiras.',
    heroes: 'Clérigo, Druida, Monge, Patrulheiro',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></svg>`,
  },
  {
    code: 'CAR', name: 'Carisma',
    desc: 'Presença magnética, lábia persuasiva e força de vontade capaz de dobrar corações.',
    tooltip: 'CAR — Carisma: persuasão, intimidação, enganação e pactos.',
    example: 'Negociar, intimidar e inspirar.',
    heroes: 'Bardo, Bruxo, Feiticeiro, Paladino',
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M3 18h18"/><path d="M4 15 2 7l5 4 5-6 5 6 5-4-2 8H4Z"/></svg>`,
  },
];

export const ATTRIBUTES_MAP = Object.fromEntries(ATTRIBUTES_GUIDE.map((a) => [a.code, a]));

export const STAT_KEYS = ['FOR', 'DES', 'CON', 'INT', 'SAB', 'CAR'];
