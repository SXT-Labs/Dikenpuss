// O que o site precisa lembrar: a tela aberta, a escolha da pessoa e quem está na mesa.
import { CLASSES_DATA } from './dados/classes.js';
import { escapeHtml } from './util.js';

const STORAGE_KEY = 'cronicas_brumas_character_v2';

const META_STORAGE_KEY = 'cronicas_brumas_meta_v1';

export const DEFAULT_TABLE = 'barovia-oficial';

// Zera as escolhas de todos: mude LAUNCH e DEFAULT_TABLE juntos. Cada aparelho esquece o
// personagem uma única vez, na próxima visita, e passa para a mesa nova. O nome continua salvo.
const LAUNCH = 'oficial-1';
const LAUNCH_KEY = 'cronicas_brumas_lancamento_v1';

export const state = {
  activeTab: 'guide',
  isTransitioning: false,
  storyCharacterId: null,
  storyFrom: 'characters',
  roleFilter: 'Todas',
  searchQuery: '',
  heroQuery: '',
  heroSort: { key: 'name', reverse: false },
  activeClassId: null,
  chosenCharacter: null,
  playerName: '',
  playerNotes: '',
  recoveryCode: '',
  recoverySavedFor: null, // personagem cujo código já está guardado na mesa
  campaignCode: DEFAULT_TABLE,
  partyMembers: [],
  currentUser: null,
  isAdmin: false, // só mostra os controles: quem autoriza é o firestore.rules
  cloudTable: null, // preenchido por firebase.js quando a mesa conecta
};

// Devolve a classe e o personagem pelo id ("mago-1"), ou {} se não existir
export function findHero(characterId) {
  const cls = CLASSES_DATA.find((c) => c.id === characterId?.split('-')[0]);
  const char = cls?.characters.find((ch) => ch.id === characterId);
  return char ? { cls, char } : {};
}

export const chosenHero = () => findHero(state.chosenCharacter?.characterId);

// Quem mais, nesta mesa, já está com o personagem
export function findClaimByOther(characterId) {
  const myUid = state.currentUser?.uid || null;
  return state.partyMembers.find(
    (m) => m.campaignCode === state.campaignCode && m.characterId === characterId && m.uid !== myUid
  );
}

export const claimedByText = (char, claim) =>
  `${genderWord(char, 'Escolhid')} por ${escapeHtml(claim.playerName || 'outra pessoa')}`;

// Concorda com os pronomes: genderWord(char, 'escolhid') -> escolhido, escolhida ou escolhide
export function genderWord(char, stem) {
  return stem + ({ 'ela/dela': 'a', 'elu/delu': 'e' }[char?.pronouns] || 'o');
}

export function resetForLaunch() {
  try {
    if (localStorage.getItem(LAUNCH_KEY) === LAUNCH) return;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('cronicas_brumas_reserva_v1');
    localStorage.setItem(LAUNCH_KEY, LAUNCH);
    const { playerName } = JSON.parse(localStorage.getItem(META_STORAGE_KEY)) || {};
    localStorage.setItem(META_STORAGE_KEY, JSON.stringify({ playerName }));
  } catch (e) {
    console.warn('Erro ao zerar as escolhas de teste:', e);
  }
}

export function loadSavedCharacter() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    const { cls } = findHero(parsed?.characterId);
    if (!cls || cls.id !== parsed.classId) return;
    state.chosenCharacter = parsed;
    state.activeClassId = cls.id;
    updateSelectedDot();
  } catch (e) {
    console.warn('Erro ao ler localStorage:', e);
  }
}

export function saveCharacter() {
  try {
    if (state.chosenCharacter) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.chosenCharacter));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch (e) {
    console.warn('Erro ao salvar localStorage:', e);
  }
}

export function updateSelectedDot() {
  document.getElementById('selected-dot').classList.toggle('visible', !!state.chosenCharacter);
}

export function loadPlayerMeta() {
  try {
    const raw = localStorage.getItem(META_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (typeof parsed.playerName === 'string') state.playerName = parsed.playerName;
    if (typeof parsed.playerNotes === 'string') state.playerNotes = parsed.playerNotes;
    if (typeof parsed.recoveryCode === 'string') state.recoveryCode = parsed.recoveryCode;
    // Uma aba aberta desde antes do lançamento pode ter gravado de novo a mesa de testes
    if (typeof parsed.campaignCode === 'string' && !['', 'barovia-principal'].includes(parsed.campaignCode.trim())) {
      state.campaignCode = parsed.campaignCode.trim();
    }
  } catch (e) {
    console.warn('Erro ao ler metadados:', e);
  }
}

export function savePlayerMetaLocal() {
  try {
    localStorage.setItem(
      META_STORAGE_KEY,
      JSON.stringify({
        playerName: state.playerName,
        playerNotes: state.playerNotes,
        campaignCode: state.campaignCode,
        recoveryCode: state.recoveryCode,
      })
    );
  } catch (e) {
    console.warn('Erro ao salvar metadados:', e);
  }
}

export function updatePlayerMeta(field, value) {
  if (field === 'name') state.playerName = value;
  if (field === 'notes') state.playerNotes = value;
  savePlayerMetaLocal();
}
