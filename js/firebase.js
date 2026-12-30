/* =====================================================================
 * A MESA COMPARTILHADA (Firebase Auth anônimo + Cloud Firestore)
 * Caminho: mesas/{código da mesa}/personagens/{id do personagem}
 * O id do documento é o próprio personagem, então ele só pode ter um dono.
 * O código de recuperação fica em mesas/{mesa}/codigos/{personagem}.
 * As regras de segurança ficam em firestore.rules.
 * ===================================================================== */
import { setAdminMode } from './admin.js';
import { normalizeGear } from './equipamento.js';
import { state } from './estado.js';
import { loseLocalChoice, refreshPartyViews, setSyncPill, syncSelectionToCloud } from './mesa.js';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
  getAuth,
  signInAnonymously,
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import {
  getFirestore,
  doc,
  deleteDoc,
  getDoc,
  setDoc,
  writeBatch,
  collection,
  onSnapshot,
  runTransaction,
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';

// Chaves públicas por natureza: quem protege os dados é o firestore.rules.
// Vazio = cada pessoa vê só a própria escolha, guardada no aparelho.
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyC7kzQkbPgd2w3k6g8GzetYjyoR4Vp7N6I",
  authDomain: "maldicaodestrahd.firebaseapp.com",
  projectId: "maldicaodestrahd",
  storageBucket: "maldicaodestrahd.firebasestorage.app",
  messagingSenderId: "791698712292",
  appId: "1:791698712292:web:1e08a4bb486eaa79ccaef1",
};

if (FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId) {
  setSyncPill('syncing', 'Conectando...');
  try {
    const app = initializeApp(FIREBASE_CONFIG);
    const auth = getAuth(app);
    const db = getFirestore(app);
    const { user } = await signInAnonymously(auth);
    state.currentUser = user;

    const heroRef = (table, characterId) => doc(db, 'mesas', table, 'personagens', characterId);
    const codeRef = (table, characterId) => doc(db, 'mesas', table, 'codigos', characterId);
    // Corta no limite das regras sem deixar meio emoji no final
    const cutText = (text, max) => text.slice(0, max).replace(/[\uD800-\uDBFF]$/, '');
    let stopListening = null;

    // Lembra qual reserva o banco já confirmou, para saber se um admin a retirou depois
    const RESERVED_KEY = 'cronicas_brumas_reserva_v1';
    const ADMIN_KEY = 'cronicas_brumas_admin_v1';
    const remember = (key, value) => {
      try {
        if (value) localStorage.setItem(key, value);
        else localStorage.removeItem(key);
      } catch (e) {
        console.warn('Erro ao salvar neste aparelho:', e);
      }
    };
    const recall = (key) => {
      try {
        return localStorage.getItem(key);
      } catch (e) {
        return null;
      }
    };
    const hasMine = () => state.partyMembers.some((m) => m.uid === user.uid);
    let ownChanges = 0; // reservas e liberações deste aparelho em andamento

    // Escuta uma mesa e só termina quando a primeira lista chega
    const listenTable = (table) =>
      new Promise((resolve, reject) => {
        stopListening?.();
        stopListening = onSnapshot(
          collection(db, 'mesas', table, 'personagens'),
          (snap) => {
            state.partyMembers = snap.docs.map((d) => ({ ...d.data(), campaignCode: table }));
            setSyncPill('online', 'Mesa conectada');
            refreshPartyViews();
            const removed = snap.docChanges().some(
              (c) =>
                c.type === 'removed' &&
                c.doc.data().uid === user.uid &&
                c.doc.id === state.chosenCharacter?.characterId
            );
            if (removed && !ownChanges && !hasMine()) {
              remember(RESERVED_KEY, null);
              loseLocalChoice(null, true);
            }
            resolve();
          },
          (err) => {
            console.warn('Erro ao acompanhar a mesa:', err);
            setSyncPill('local', 'Mesa fora do ar');
            reject(err);
          }
        );
      });

    const myOthers = (characterId) =>
      state.partyMembers.filter((m) => m.uid === user.uid && m.characterId !== characterId);

    // Apagar o código é só limpeza: se falhar, a próxima reserva do personagem o substitui
    const dropCode = (table, characterId) => deleteDoc(codeRef(table, characterId)).catch(() => {});

    // Reserva o personagem e libera o anterior de uma vez só: ou tudo acontece, ou nada
    const claim = async (classId, characterId) => {
      const table = state.campaignCode;
      const previous = myOthers(characterId);
      ownChanges++;
      try {
        const result = await runTransaction(db, async (tx) => {
          const ref = heroRef(table, characterId);
          const current = await tx.get(ref);
          if (current.exists() && current.data().uid !== user.uid) {
            return { status: 'taken', by: current.data().playerName };
          }
          previous.forEach((m) => tx.delete(heroRef(table, m.characterId)));
          tx.set(ref, {
            uid: user.uid,
            classId,
            characterId,
            playerName: cutText(state.playerName.trim() || 'Aventureiro', 40),
            playerNotes: cutText(state.playerNotes, 240),
            updatedAt: Date.now(),
          });
          return { status: 'ok' };
        });
        if (result.status === 'ok') {
          remember(RESERVED_KEY, `${table}/${characterId}`);
          previous.forEach((m) => dropCode(table, m.characterId));
        }
        return result;
      } catch (e) {
        console.warn('Falha ao reservar personagem:', e);
        return { status: 'error' };
      } finally {
        ownChanges--;
      }
    };

    const release = async (table, characterId) => {
      ownChanges++;
      try {
        await deleteDoc(heroRef(table, characterId));
        remember(RESERVED_KEY, null);
        dropCode(table, characterId);
        return true;
      } catch (e) {
        console.warn('Falha ao liberar personagem:', e);
        return false;
      } finally {
        ownChanges--;
      }
    };

    const saveCode = async (characterId, codigo, gear) => {
      const { cls, origin } = normalizeGear(gear);
      try {
        await setDoc(codeRef(state.campaignCode, characterId), { uid: user.uid, codigo, equipamento: `${cls}-${origin}` });
        return true;
      } catch (e) {
        console.warn('Código de recuperação não foi guardado:', e);
        return false;
      }
    };

    // Passa o personagem para este aparelho. Quem confere o código é o firestore.rules
    const recover = async (characterId, codigo) => {
      const table = state.campaignCode;
      const previous = myOthers(characterId);
      const batch = writeBatch(db);
      batch.set(doc(db, 'mesas', table, 'provas', user.uid), { codigo });
      batch.update(codeRef(table, characterId), { uid: user.uid });
      batch.update(heroRef(table, characterId), { uid: user.uid, updatedAt: Date.now() });
      previous.forEach((m) => batch.delete(heroRef(table, m.characterId)));
      ownChanges++;
      try {
        await batch.commit();
        remember(RESERVED_KEY, `${table}/${characterId}`);
      } catch (e) {
        return { status: ['permission-denied', 'not-found'].includes(e.code) ? 'wrong' : 'error' };
      } finally {
        ownChanges--;
      }
      previous.forEach((m) => dropCode(table, m.characterId));
      // Já é da pessoa: se a leitura falhar, só o equipamento volta ao padrão
      const [code, hero] = await Promise.all(
        [codeRef(table, characterId), heroRef(table, characterId)].map((ref) => getDoc(ref).catch(() => null))
      );
      const [cls, origin] = (code?.data()?.equipamento || '').split('-');
      const { playerName = '', playerNotes = '' } = hero?.data() || {};
      return { status: 'ok', gear: normalizeGear({ cls, origin }), playerName, playerNotes };
    };

    // Reenvia a escolha guardada neste aparelho; se alguém já a pegou ou um admin a retirou, limpa
    const confirmLocalChoice = async () => {
      const id = state.chosenCharacter?.characterId;
      const onTable = state.partyMembers.some((m) => m.characterId === id);
      if (id && !onTable && !hasMine() && recall(RESERVED_KEY) === `${state.campaignCode}/${id}`) {
        remember(RESERVED_KEY, null);
        loseLocalChoice(null, true);
        return;
      }
      await syncSelectionToCloud();
    };

    // Modo admin: quem confere o código e as permissões é o banco (firestore.rules)
    const adminRef = doc(db, 'admins', user.uid);
    const adminAction = async (action) => {
      try {
        return await runTransaction(db, action);
      } catch (e) {
        console.warn('Falha no modo admin:', e);
        return { status: e.code === 'permission-denied' ? 'denied' : 'error' };
      }
    };
    const admin = {
      async enter(codigo) {
        const result = await adminAction(async (tx) => {
          tx.set(adminRef, { codigo });
          return { status: 'ok' };
        });
        if (result.status === 'ok') remember(ADMIN_KEY, '1');
        return result;
      },
      async leave() {
        remember(ADMIN_KEY, null);
        await adminAction(async (tx) => {
          tx.delete(adminRef);
        });
      },
      add: (classId, characterId, playerName) =>
        adminAction(async (tx) => {
          const ref = heroRef(state.campaignCode, characterId);
          const current = await tx.get(ref);
          if (current.exists()) return { status: 'taken', by: current.data().playerName };
          tx.delete(codeRef(state.campaignCode, characterId));
          tx.set(ref, {
            uid: 'admin',
            classId,
            characterId,
            playerName: cutText(playerName, 40),
            playerNotes: '',
            updatedAt: Date.now(),
          });
          return { status: 'ok' };
        }),
      // Só retira se ainda for a mesma pessoa que o admin viu na tela
      remove: (characterId, uid) =>
        adminAction(async (tx) => {
          const ref = heroRef(state.campaignCode, characterId);
          const current = await tx.get(ref);
          if (current.exists() && current.data().uid !== uid) return { status: 'changed' };
          tx.delete(ref);
          // Sem isto, quem saiu poderia voltar com o código de recuperação
          tx.delete(codeRef(state.campaignCode, characterId));
          return { status: 'ok' };
        }),
    };

    await listenTable(state.campaignCode);
    state.cloudTable = {
      admin,
      claim,
      release,
      saveCode,
      recover,
      async changeTable(oldTable) {
        if (state.chosenCharacter) await release(oldTable, state.chosenCharacter.characterId);
        state.partyMembers = [];
        await listenTable(state.campaignCode);
        await confirmLocalChoice();
      },
    };
    await confirmLocalChoice();
    if (recall(ADMIN_KEY)) {
      try {
        setAdminMode((await getDoc(adminRef)).exists());
      } catch (e) {
        // O código foi trocado: este aparelho deixa de ser admin
        if (e.code === 'permission-denied') remember(ADMIN_KEY, null);
      }
    }
  } catch (e) {
    console.warn('Mesa compartilhada indisponível:', e);
    setSyncPill('local', 'Mesa fora do ar');
  }
}
