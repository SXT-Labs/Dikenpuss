// Equipamento inicial: material básico ("kit") ou dinheiro ("gold"), escolhidos separadamente
// para a classe e para o antecedente, como no Livro do Jogador.
import { calcMod, plainText, upperFirst } from './util.js';

export const DEFAULT_GEAR = { cls: 'kit', origin: 'kit' };

export function normalizeGear(gear) {
  return {
    cls: gear?.cls === 'gold' ? 'gold' : 'kit',
    origin: gear?.origin === 'gold' ? 'gold' : 'kit',
  };
}

// Devolve o personagem com CA, ataques e equipamento de acordo com a escolha
export function applyGear(char, rawGear) {
  const g = char.gear;
  if (!g || !char.details) return char;
  const gear = normalizeGear(rawGear);
  const hasClassKit = gear.cls === 'kit';
  const hasOriginKit = gear.origin === 'kit';
  const items = [hasClassKit ? g.classKit : '', hasOriginKit ? g.originKit : ''].filter(Boolean);
  const coins = (hasClassKit ? g.classCoins : g.classGold) + (hasOriginKit ? g.originCoins : g.originGold);

  // Ataques que não dependem de comprar arma continuam sempre na ficha
  const natural = /^(Golpe dançante|Ataque Desarmado|Lâmina Psíquica)|arma de pacto/;
  const owned = plainText(items.join(' '));
  const mainAttacks = char.details.attacks
    .replace(/\.$/, '')
    .split(/; (?![^(]*\))/)
    .filter((a) => natural.test(a) || owned.includes(plainText(a.split(/ [+−]\d/)[0])));
  const spareAttacks = hasOriginKit ? g.originAttacks || [] : [];
  if (mainAttacks.length + spareAttacks.length === 0) {
    const str = calcMod(char.stats.FOR);
    mainAttacks.push(`Ataque Desarmado ${str + 2 >= 0 ? '+' : '−'}${Math.abs(str + 2)} (${Math.max(0, 1 + str)} contundente)`);
  }

  const ac = hasClassKit ? char.ac : g.bareAc;
  const combat = hasClassKit
    ? char.details.combat
    : char.details.combat.replace(/CA \d+( \([^)]*\))?/, `CA ${ac}${g.bareAcNote ? ` (${g.bareAcNote})` : ''}`);
  const equipment = `${upperFirst([...items, `${coins} PO`].join('; '))}.`;

  return {
    ...char,
    ac,
    coins,
    mainAttacks,
    spareAttacks,
    details: { ...char.details, combat, equipment, attacks: `${[...mainAttacks, ...spareAttacks].join('; ')}.` },
  };
}
