// Service Firebase Authentication (Google) & Cloud Firestore untuk BarakahKu
//
// Struktur data (satu akun Google, data terpisah per profil):
//   users/{uid}                                  -> name, email, photoURL, activeProfile
//   users/{uid}/profiles/{Mahasiswa|Pekerja|Keluarga}
//        -> balance, monthlyIncome, monthlyExpense, zakatTarget, zakatPaid, savingsGoals[]
//   users/{uid}/profiles/{profil}/transactions/{id}
//
// Aturan Firestore yang disarankan:
//   match /users/{uid}/{document=**} { allow read, write: if request.auth != null && request.auth.uid == uid; }

window.FirebaseService = {
  auth: null,
  db: null,
  initialized: false,

  init() {
    if (this.initialized) return true;
    if (!window.isFirebaseConfigured() || typeof firebase === 'undefined') {
      return false;
    }
    if (!firebase.apps.length) {
      firebase.initializeApp(window.FIREBASE_CONFIG);
    }
    this.auth = firebase.auth();
    this.db = firebase.firestore();
    this.initialized = true;
    return true;
  },

  async signInWithGoogle() {
    if (!this.init()) throw new Error('FIREBASE_NOT_CONFIGURED');
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const result = await this.auth.signInWithPopup(provider);
    return result.user;
  },

  async signOut() {
    if (this.auth) await this.auth.signOut();
  },

  _userRef(uid) {
    return this.db.collection('users').doc(uid);
  },

  _profileRef(uid, profileKey) {
    return this._userRef(uid).collection('profiles').doc(profileKey);
  },

  // Dokumen akun (level Google account). Dibuat jika belum ada.
  async loadOrCreateUser(user, fallbackProfile = 'Mahasiswa') {
    const ref = this._userRef(user.uid);
    const snap = await ref.get();
    if (!snap.exists) {
      const data = {
        uid: user.uid,
        name: user.displayName || 'Pengguna',
        email: user.email || '',
        photoURL: user.photoURL || '',
        activeProfile: fallbackProfile,
        createdAt: firebase.firestore.FieldValue.serverTimestamp(),
        updatedAt: firebase.firestore.FieldValue.serverTimestamp()
      };
      await ref.set(data);
      return { ...data, isNew: true };
    }
    return { ...snap.data(), isNew: false };
  },

  async setActiveProfile(uid, profileKey) {
    await this._userRef(uid).set(
      { activeProfile: profileKey, updatedAt: firebase.firestore.FieldValue.serverTimestamp() },
      { merge: true }
    );
  },

  // Muat data satu profil. Jika belum ada, dibuat dari saldo awal profil tsb.
  // Data lama (struktur lama: saldo di dokumen user) dimigrasikan sekali ke profil lamanya.
  async loadProfileData(uid, profileKey, userDoc) {
    const defaults = window.BarakahApp.newProfileData(profileKey);
    const pRef = this._profileRef(uid, profileKey);
    const snap = await pRef.get();

    if (!snap.exists) {
      const legacy =
        userDoc &&
        !userDoc.migratedToProfiles &&
        typeof userDoc.balance !== 'undefined' &&
        (userDoc.profile || 'Mahasiswa') === profileKey;

      if (legacy) {
        const migrated = {
          balance: Number(userDoc.balance) || 0,
          monthlyIncome: Number(userDoc.monthlyIncome) || 0,
          monthlyExpense: Number(userDoc.monthlyExpense) || 0,
          zakatTarget: Number(userDoc.zakatTarget) || defaults.zakatTarget,
          zakatPaid: Number(userDoc.zakatPaid) || 0,
          savingsGoals: defaults.savingsGoals
        };
        await pRef.set({ ...migrated, createdAt: firebase.firestore.FieldValue.serverTimestamp() });

        const oldTx = await this._userRef(uid).collection('transactions').orderBy('createdAt', 'desc').limit(50).get();
        if (!oldTx.empty) {
          const batch = this.db.batch();
          oldTx.docs.forEach((d) => batch.set(pRef.collection('transactions').doc(d.id), d.data()));
          await batch.commit();
        }
        await this._userRef(uid).set({ migratedToProfiles: true }, { merge: true });
      } else {
        await pRef.set({
          balance: defaults.balance,
          monthlyIncome: defaults.monthlyIncome,
          monthlyExpense: defaults.monthlyExpense,
          zakatTarget: defaults.zakatTarget,
          zakatPaid: defaults.zakatPaid,
          savingsGoals: defaults.savingsGoals,
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
      }
    }

    const fresh = snap.exists ? snap : await pRef.get();
    const d = fresh.data() || {};

    const txSnap = await pRef.collection('transactions').orderBy('createdAt', 'desc').limit(50).get();
    const transactions = txSnap.docs.map((t) => {
      const { createdAt, ...rest } = t.data();
      return { id: t.id, ...rest };
    });

    return {
      balance: Number(d.balance) || 0,
      monthlyIncome: Number(d.monthlyIncome) || 0,
      monthlyExpense: Number(d.monthlyExpense) || 0,
      zakatTarget: Number(d.zakatTarget) || defaults.zakatTarget,
      zakatPaid: Number(d.zakatPaid) || 0,
      savingsGoals: Array.isArray(d.savingsGoals) ? d.savingsGoals : defaults.savingsGoals,
      transactions
    };
  },

  async saveTransaction(uid, profileKey, txData, summary) {
    if (!this.db || !uid) return;
    const pRef = this._profileRef(uid, profileKey);
    await pRef.collection('transactions').add({
      ...txData,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    await this.saveProfileSummary(uid, profileKey, summary);
  },

  async saveProfileSummary(uid, profileKey, summary) {
    if (!this.db || !uid) return;
    await this._profileRef(uid, profileKey).set(
      { ...summary, updatedAt: firebase.firestore.FieldValue.serverTimestamp() },
      { merge: true }
    );
  },

  async updateUserProfile(uid, updates) {
    if (!this.db || !uid) return;
    const payload = { updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
    if (typeof updates.name === 'string' && updates.name.trim()) payload.name = updates.name.trim();
    if (typeof updates.photoURL === 'string') payload.photoURL = updates.photoURL;
    await this._userRef(uid).set(payload, { merge: true });
  }
};
