/* =====================================================================
 * A MESA COMPARTILHADA (Firebase Auth anônimo + Cloud Firestore)
 * Caminho: mesas/{código da mesa}/personagens/{id do personagem}
 * O id do documento é o próprio personagem, então ele só pode ter um dono.
 * As regras de segurança ficam em firestore.rules.
 * ===================================================================== */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
  getAuth,
  signInAnonymously,
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import {
  getFirestore,
  doc,
  deleteDoc,
  collection,
  onSnapshot,
  runTransaction,
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';

if (FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId) {
  setSyncPill('syncing', 'Conectando...');
  try {
    const app = initializeApp(FIREBASE_CONFIG);
    const auth = getAuth(app);
    const db = getFirestore(app);
    const { user } = await signInAnonymously(auth);
    state.currentUser = user;

    const heroRef = (table, characterId) => doc(db, 'mesas', table, 'personagens', characterId);
    // Corta no limite das regras sem deixar meio emoji no final
    const cutText = (text, max) => text.slice(0, max).replace(/[\uD800-\uDBFF]$/, '');
    let stopListening = null;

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
            resolve();
          },
          (err) => {
            console.warn('Erro ao acompanhar a mesa:', err);
            setSyncPill('local', 'Mesa fora do ar');
            reject(err);
          }
        );
      });

    // Reserva o personagem e libera o anterior de uma vez só: ou tudo acontece, ou nada
    const claim = async (classId, characterId) => {
      const table = state.campaignCode;
      const previous = state.partyMembers.filter(
        (m) => m.uid === user.uid && m.characterId !== characterId
      );
      try {
        return await runTransaction(db, async (tx) => {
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
      } catch (e) {
        console.warn('Falha ao reservar personagem:', e);
        return { status: 'error' };
      }
    };

    const release = async (table, characterId) => {
      try {
        await deleteDoc(heroRef(table, characterId));
        return true;
      } catch (e) {
        console.warn('Falha ao liberar personagem:', e);
        return false;
      }
    };

    // Reenvia a escolha guardada neste aparelho; se alguém já a pegou, limpa
    const confirmLocalChoice = async () => {
      if (!state.chosenCharacter) return;
      const { classId, characterId } = state.chosenCharacter;
      const result = await claim(classId, characterId);
      if (result.status === 'taken') loseLocalChoice(result.by);
    };

    await listenTable(state.campaignCode);
    cloudTable = {
      claim,
      release,
      async changeTable(oldTable) {
        if (state.chosenCharacter) await release(oldTable, state.chosenCharacter.characterId);
        state.partyMembers = [];
        await listenTable(state.campaignCode);
        await confirmLocalChoice();
      },
    };
    await confirmLocalChoice();
  } catch (e) {
    console.warn('Mesa compartilhada indisponível:', e);
    setSyncPill('local', 'Mesa fora do ar');
  }
}
