import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js';
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged,
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import {
  getFirestore,
  doc,
  setDoc,
  deleteDoc,
  collection,
  onSnapshot,
} from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';

const hasPlatformConfig = typeof __firebase_config !== 'undefined' && __firebase_config;
const hasStandaloneConfig =
  typeof STANDALONE_FIREBASE_CONFIG !== 'undefined' &&
  Boolean(STANDALONE_FIREBASE_CONFIG.apiKey && STANDALONE_FIREBASE_CONFIG.projectId);

if (hasPlatformConfig || hasStandaloneConfig) {
  const firebaseConfig = hasPlatformConfig
    ? JSON.parse(__firebase_config)
    : STANDALONE_FIREBASE_CONFIG;
  const appId = typeof __app_id !== 'undefined' ? __app_id : 'cronicas-das-brumas';
  state.firebaseMode = hasPlatformConfig ? 'platform' : 'standalone';

  try {
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const db = getFirestore(app);
    const campaignsCol = collection(db, 'artifacts', appId, 'public', 'data', 'campaigns');

    let unsubscribeParty = null;

    const initAuth = async () => {
      if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
        await signInWithCustomToken(auth, __initial_auth_token);
      } else {
        await signInAnonymously(auth);
      }
    };

    await initAuth();

    onAuthStateChanged(auth, (user) => {
      state.currentUser = user;
      if (!user) {
        setSyncPill('local', 'Modo Local');
        return;
      }
      setSyncPill('online', 'Nuvem Sincronizada');

      // Se já havia escolha local, sincroniza automaticamente
      if (state.chosenCharacter) syncSelectionToCloud();

      if (unsubscribeParty) unsubscribeParty();
      unsubscribeParty = onSnapshot(
        campaignsCol,
        (snap) => {
          const rows = [];
          snap.forEach((d) => rows.push(d.data()));
          state.partyMembers = rows;
          if (state.activeTab === 'party') renderPartyView();
          if (state.activeTab === 'characters') renderCharactersView();
        },
        (err) => {
          console.warn('Erro no listener da mesa:', err);
          setSyncPill('local', 'Modo Local');
        }
      );
    });

    syncSelectionToCloud = async () => {
      const user = auth.currentUser;
      if (!user || !state.chosenCharacter) return;
      try {
        setSyncPill('syncing', 'Sincronizando...');
        const ref = doc(db, 'artifacts', appId, 'public', 'data', 'campaigns', user.uid);
        await setDoc(ref, {
          uid: user.uid,
          campaignCode: state.campaignCode || 'barovia-principal',
          classId: state.chosenCharacter.classId,
          characterId: state.chosenCharacter.characterId,
          playerName: state.playerName || user.displayName || 'Aventureiro',
          playerNotes: state.playerNotes || '',
          updatedAt: Date.now(),
        });
        setSyncPill('online', 'Nuvem Sincronizada');
      } catch (e) {
        console.warn('Falha ao sincronizar com Firestore:', e);
        setSyncPill('local', 'Modo Local');
      }
    };

    removeSelectionFromCloud = async () => {
      const user = auth.currentUser;
      if (!user) return;
      try {
        setSyncPill('syncing', 'Sincronizando...');
        const ref = doc(db, 'artifacts', appId, 'public', 'data', 'campaigns', user.uid);
        await deleteDoc(ref);
        setSyncPill('online', 'Nuvem Sincronizada');
      } catch (e) {
        console.warn('Falha ao remover do Firestore:', e);
        setSyncPill('local', 'Modo Local');
      }
    };
  } catch (e) {
    console.warn('Firebase em fallback local:', e);
    state.firebaseMode = 'local';
    setSyncPill('local', 'Modo Local');
  }
}

