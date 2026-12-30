// Busca por classe, raça, nome, subclasse ou antecedente. Ignora acentos, gênero e plural.
import { CLASSES_DATA } from './dados/classes.js';
import { plainText } from './util.js';

// Outros nomes de cada raça: o primeiro item é comparado com `race`, sem acentos
const RACE_ALIASES = [
  [/^an(ao|ae)\b/, 'anao ana anae dwarf'],
  [/duergar/, 'duegar'],
  [/^(elf|alt[aeo] elf)/, 'elfo elfa elfe elf'],
  [/^alt[aeo] elf/, 'alto alta alte high'],
  [/drow/, 'negro negra negre escuro escura escure'],
  [/silvestre/, 'floresta wood'],
  [/^elf[aeo] do mar/, 'aquatico aquatica aquatique marinho sea'],
  [/^eladrin/, 'elfo elfa elfe feerico'],
  [/^shadar/, 'shadarkai elfo elfa elfe sombras'],
  [/^gnom/, 'gnomo gnoma gnome'],
  [/bosque/, 'floresta'],
  [/profundezas/, 'svirfneblin profundo profunda'],
  [/^pequenin/, 'pequenino pequenina pequenine halfling'],
  [/^tiefling/, 'tiferino tiferina tiferine tieflino tieflina tiefling'],
  [/^draconat/, 'draconato draconata draconate dragonborn dragao'],
  [/^human/, 'humano humana humane human'],
  [/^golias/, 'goliath gigante'],
  [/^orc/, 'meio'],
  [/^gith/, 'gith'],
];

const SEARCH_IGNORED = new Set(['de', 'do', 'da', 'dos', 'das', 'e', 'o', 'a', 'os', 'as']);

const wordsOf = (text) => plainText(text).split(/[^a-z0-9]+/).filter(Boolean);

function searchTerms(query) {
  return wordsOf(query)
    .filter((w) => !SEARCH_IGNORED.has(w))
    .map((w) => (w.length > 3 ? w.replace(/oes$/, 'ao').replace(/s$/, '') : w));
}

// Uma letra trocada, faltando ou sobrando
function isTypoOf(term, word) {
  if (Math.abs(term.length - word.length) > 1) return false;
  let i = 0;
  while (i < term.length && term[i] === word[i]) i += 1;
  return (
    term.slice(i + 1) === word.slice(i + 1) || term.slice(i) === word.slice(i + 1) || term.slice(i + 1) === word.slice(i)
  );
}

const termMatches = (term, words, allowTypos) =>
  words.some((w) => w.startsWith(term) || (allowTypos && term.length >= 5 && isTypoOf(term, w)));

function characterWords(char) {
  const race = plainText(char.race);
  const aliases = RACE_ALIASES.filter(([pattern]) => pattern.test(race)).map(([, names]) => names);
  return wordsOf([char.name, char.race, char.subclass, char.background, ...aliases].join(' '));
}

// Tela Todos os Heróis: cada palavra pode ser da classe, do papel, da raça ou do personagem
export function searchHeroes(query) {
  const all = CLASSES_DATA.flatMap((cls) => cls.characters.map((char) => ({ cls, char })));
  if (!query.trim()) return all;
  const terms = searchTerms(query);
  if (!terms.length) return [];
  const run = (allowTypos) => all.filter(({ cls, char }) => {
    const words = [...characterWords(char), ...wordsOf(`${cls.name} ${cls.role}`)];
    return terms.every((t) => termMatches(t, words, allowTypos));
  });
  const exact = run(false);
  return exact.length ? exact : run(true);
}

export function searchAll(query, role) {
  const terms = searchTerms(query);
  const inRole = CLASSES_DATA.filter((cls) => role === 'Todas' || cls.role === role);
  if (!query.trim()) return { classes: inRole, characters: [] };
  if (!terms.length) return { classes: [], characters: [] };

  const run = (allowTypos) => ({
    classes: inRole.filter((cls) => {
      const words = wordsOf(`${cls.name} ${cls.role} ${cls.description}`);
      return terms.every((t) => termMatches(t, words, allowTypos));
    }),
    characters: inRole.flatMap((cls) => {
      const className = wordsOf(cls.name);
      return cls.characters
        .filter((char) => {
          const words = characterWords(char);
          // "anão guerreiro" combina raça e classe; só "guerreiro" mostra apenas a classe
          return (
            terms.some((t) => termMatches(t, words, allowTypos)) &&
            terms.every((t) => termMatches(t, words, allowTypos) || termMatches(t, className, allowTypos))
          );
        })
        .map((char) => ({ cls, char }));
    }),
  });
  const exact = run(false);
  return exact.classes.length || exact.characters.length ? exact : run(true);
}
