// Main App Controller & State Management (Firebase Auth & Firestore, data terpisah per profil)

window.BarakahApp = {
  currentPage: 'login',
  isAuthenticating: false,
  isSwitchingProfile: false,

  GOAL_COLORS: ['#047857', '#D4A017', '#0EA5E9', '#8B5CF6', '#EC4899', '#14B8A6', '#F59E0B'],
  DEMO_KEY: 'barakahku_demo_v2',

  state: {
    uid: null,
    isFirebaseMode: false,
    profile: 'Mahasiswa',
    userName: 'Pengguna',
    userEmail: '',
    userPhoto: '',
    balance: 0,
    monthlyIncome: 0,
    monthlyExpense: 0,
    zakatTarget: 0,
    zakatPaid: 0,
    transactions: [],
    savingsGoals: []
  },

  pages: {
    login: window.LoginPage,
    dashboard: window.DashboardPage,
    transaksi: window.TransactionPage,
    assistant: window.AssistantPage,
    laporan: window.ReportPage,
    zakat: window.ZakatPage
  },

  /* ---------- Data per profil ---------- */

  // Data awal (saldo awal) untuk sebuah profil. Setiap profil dimulai dari sini.
  newProfileData(profileKey) {
    const p = window.BarakahData.profiles[profileKey] || window.BarakahData.profiles.Mahasiswa;
    return {
      balance: p.defaultBalance,
      monthlyIncome: p.monthlyIncome,
      monthlyExpense: p.monthlyExpense,
      zakatTarget: p.zakatTarget,
      zakatPaid: p.zakatPaid,
      transactions: [],
      savingsGoals: JSON.parse(JSON.stringify(window.BarakahData.savingsGoals))
    };
  },

  applyProfileData(profileKey, data) {
    const s = this.state;
    s.profile = profileKey;
    s.balance = Number(data.balance) || 0;
    s.monthlyIncome = Number(data.monthlyIncome) || 0;
    s.monthlyExpense = Number(data.monthlyExpense) || 0;
    s.zakatTarget = Number(data.zakatTarget) || 0;
    s.zakatPaid = Number(data.zakatPaid) || 0;
    s.transactions = data.transactions || [];
    s.savingsGoals = data.savingsGoals || [];
  },

  summary() {
    const s = this.state;
    return {
      balance: s.balance,
      monthlyIncome: s.monthlyIncome,
      monthlyExpense: s.monthlyExpense,
      zakatTarget: s.zakatTarget,
      zakatPaid: s.zakatPaid,
      savingsGoals: s.savingsGoals
    };
  },

  // --- Mode demo (localStorage) ---
  readDemoStore() {
    try {
      return JSON.parse(localStorage.getItem(this.DEMO_KEY)) || { profiles: {} };
    } catch (e) {
      return { profiles: {} };
    }
  },

  persistDemo() {
    if (this.state.isFirebaseMode) return;
    try {
      const store = this.readDemoStore();
      store.profiles[this.state.profile] = { ...this.summary(), transactions: this.state.transactions.slice(0, 50) };
      localStorage.setItem(this.DEMO_KEY, JSON.stringify(store));
    } catch (e) {
      /* storage penuh / diblokir: abaikan */
    }
  },

  // Simpan ringkasan profil aktif (Firestore atau lokal)
  persistSummary() {
    if (this.state.isFirebaseMode && this.state.uid) {
      const key = this.state.profile;
      window.FirebaseService.saveProfileSummary(this.state.uid, key, this.summary()).catch((err) => {
        console.error('Firestore saveProfileSummary error:', err);
        window.BarakahHelpers.showToast('Gagal sinkronisasi ke Firestore.', 'warning');
      });
    } else {
      this.persistDemo();
    }
  },

  /* ---------- Lifecycle ---------- */

  init() {
    this.renderCurrentPage();

    if (window.FirebaseService && window.FirebaseService.init()) {
      window.FirebaseService.auth.onAuthStateChanged(async (user) => {
        if (user && !this.state.uid && !this.isAuthenticating) {
          // Sesi dipulihkan: pakai profil terakhir yang aktif
          await this.handleFirebaseUser(user, null);
        }
      });
    }
  },

  navigate(pageId) {
    if (!this.pages[pageId]) return;
    this.currentPage = pageId;
    this.renderCurrentPage();
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  async handleFirebaseUser(user, selectedProfile) {
    if (!user || this.isAuthenticating || this.state.uid === user.uid) return;
    this.isAuthenticating = true;
    try {
      const FS = window.FirebaseService;
      const userDoc = await FS.loadOrCreateUser(user, selectedProfile || 'Mahasiswa');
      const profileKey = selectedProfile || userDoc.activeProfile || 'Mahasiswa';
      const data = await FS.loadProfileData(user.uid, profileKey, userDoc);
      if (profileKey !== userDoc.activeProfile) await FS.setActiveProfile(user.uid, profileKey);

      this.state.uid = user.uid;
      this.state.isFirebaseMode = true;
      this.state.userName = userDoc.name || user.displayName || 'Pengguna';
      this.state.userEmail = userDoc.email || user.email || '';
      this.state.userPhoto = userDoc.photoURL || user.photoURL || '';
      this.applyProfileData(profileKey, data);

      this.navigate('dashboard');
      window.BarakahHelpers.showToast(`Selamat datang, ${this.state.userName}!`);
    } catch (err) {
      console.error('Gagal memuat data Firestore:', err);
      window.BarakahHelpers.showToast('Gagal memuat data dari Firestore.', 'warning');
    } finally {
      this.isAuthenticating = false;
    }
  },

  // Mode demo lokal (tanpa Firebase config / saat offline)
  loginWithProfile(profileKey, customName) {
    const profile = window.BarakahData.profiles[profileKey] || window.BarakahData.profiles.Mahasiswa;
    const store = this.readDemoStore();
    const data = store.profiles[profileKey] || this.newProfileData(profileKey);

    this.state.uid = null;
    this.state.isFirebaseMode = false;
    this.state.userName = customName || profile.name;
    this.state.userEmail = 'demo@barakahku.local';
    this.state.userPhoto = '';
    this.applyProfileData(profileKey, data);
    this.persistDemo();

    this.navigate('dashboard');
    window.BarakahHelpers.showToast(`Selamat datang, ${this.state.userName}!`);
  },

  // Ganti profil (Mahasiswa / Pekerja / Keluarga) dalam akun Google yang sama.
  // Setiap profil punya saldo, transaksi, zakat, dan target tabungan sendiri.
  async switchProfile(newKey) {
    if (!newKey || newKey === this.state.profile || this.isSwitchingProfile) return;
    this.isSwitchingProfile = true;
    const H = window.BarakahHelpers;
    try {
      let data;
      if (this.state.isFirebaseMode && this.state.uid) {
        const FS = window.FirebaseService;
        data = await FS.loadProfileData(this.state.uid, newKey, null);
        await FS.setActiveProfile(this.state.uid, newKey);
      } else {
        this.persistDemo();
        const store = this.readDemoStore();
        data = store.profiles[newKey] || this.newProfileData(newKey);
      }
      this.applyProfileData(newKey, data);
      if (!this.state.isFirebaseMode) this.persistDemo();
      window.DashboardPage.hideBalance = false;
      this.renderCurrentPage();
      const label = (window.BarakahData.profiles[newKey] || {}).roleLabel || newKey;
      H.showToast(`Beralih ke profil ${label}.`);
    } catch (err) {
      console.error('Gagal berpindah profil:', err);
      H.showToast('Gagal berpindah profil. Periksa koneksi Anda.', 'warning');
    } finally {
      this.isSwitchingProfile = false;
    }
  },

  confirmLogout() {
    const H = window.BarakahHelpers;
    H.openModal(`
      <div class="bg-white w-full max-w-[380px] rounded-t-3xl md:rounded-3xl p-5 shadow-2xl animate-page">
        <div class="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-3">
          ${window.BarakahIcons.logout('w-6 h-6')}
        </div>
        <h3 class="font-display text-base font-bold text-slate-800 text-center">Konfirmasi Keluar</h3>
        <p class="text-xs text-slate-500 text-center mt-1.5 leading-relaxed">
          Apakah Anda yakin ingin keluar dari akun <strong>BarakahKu</strong>?
        </p>
        <div class="grid grid-cols-2 gap-2.5 mt-5">
          <button type="button" id="cancel-logout-btn" class="py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600 transition-colors">
            Batal
          </button>
          <button type="button" id="confirm-logout-btn" class="py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-xs font-semibold text-white transition-colors">
            Ya, Keluar
          </button>
        </div>
      </div>
    `);

    document.getElementById('cancel-logout-btn')?.addEventListener('click', () => H.closeModal());
    document.getElementById('confirm-logout-btn')?.addEventListener('click', () => {
      H.closeModal();
      this.logout();
    });
  },

  async logout() {
    try {
      if (this.state.isFirebaseMode && window.FirebaseService) {
        await window.FirebaseService.signOut();
      }
    } catch (err) {
      console.error('Sign out error:', err);
    }

    this.state.uid = null;
    this.state.isFirebaseMode = false;
    this.applyProfileData('Mahasiswa', { transactions: [], savingsGoals: [] });
    if (window.AssistantPage && window.AssistantPage.resetChat) window.AssistantPage.resetChat();
    this.navigate('login');
  },

  /* ---------- Transaksi & Zakat ---------- */

  addTransaction(txData) {
    const newTx = { id: 'tx-' + Date.now(), ...txData };
    this.state.transactions.unshift(newTx);

    if (newTx.type === 'pemasukan') {
      this.state.balance += newTx.amount;
      this.state.monthlyIncome += newTx.amount;
    } else {
      this.state.balance -= newTx.amount;
      this.state.monthlyExpense += newTx.amount;
      if (newTx.category === 'Sedekah') {
        this.state.zakatPaid += newTx.amount;
      }
    }
    this.saveTx(txData);
  },

  saveTx(txData) {
    if (this.state.isFirebaseMode && this.state.uid) {
      window.FirebaseService.saveTransaction(this.state.uid, this.state.profile, txData, this.summary()).catch((err) => {
        console.error('Firestore saveTransaction error:', err);
        window.BarakahHelpers.showToast('Gagal sinkronisasi transaksi ke Firestore.', 'warning');
      });
    } else {
      this.persistDemo();
    }
  },

  payZakat(amount, jenis) {
    const txData = {
      type: 'pengeluaran',
      amount,
      category: 'Sedekah',
      date: new Date().toISOString().slice(0, 10),
      note: `Penunaian ${jenis}`,
      ribaFlag: false
    };

    this.state.zakatPaid += amount;
    this.state.balance -= amount;
    this.state.monthlyExpense += amount;
    this.state.transactions.unshift({ id: 'tx-' + Date.now(), ...txData });
    this.saveTx(txData);
  },

  /* ---------- Target Tabungan Halal ---------- */

  // Tambah (tanpa id) atau ubah (dengan id) target tabungan.
  saveGoal({ id, title, target, tag }) {
    const goals = this.state.savingsGoals;
    if (id) {
      const g = goals.find((x) => x.id === id);
      if (!g) return false;
      g.title = title;
      g.target = target;
      g.tag = tag || g.tag;
    } else {
      goals.push({
        id: 'goal-' + Date.now(),
        title,
        target,
        current: 0,
        tag: tag || 'Target Pribadi',
        color: this.GOAL_COLORS[goals.length % this.GOAL_COLORS.length]
      });
    }
    this.persistSummary();
    return true;
  },

  // Hapus target. Dana yang sudah terkumpul dikembalikan ke saldo.
  deleteGoal(id) {
    const goals = this.state.savingsGoals;
    const idx = goals.findIndex((x) => x.id === id);
    if (idx === -1) return 0;
    const refund = goals[idx].current || 0;
    this.state.balance += refund;
    goals.splice(idx, 1);
    this.persistSummary();
    return refund;
  },

  // Tabung: pindahkan saldo ke sebuah target. Return { ok, reason }.
  depositToGoal(id, amount) {
    const g = this.state.savingsGoals.find((x) => x.id === id);
    if (!g) return { ok: false, reason: 'Target tidak ditemukan.' };
    if (!(amount > 0)) return { ok: false, reason: 'Masukkan nominal yang valid.' };
    if (amount > this.state.balance) return { ok: false, reason: 'Saldo tidak cukup untuk menabung sebesar itu.' };
    this.state.balance -= amount;
    g.current = (g.current || 0) + amount;
    this.persistSummary();
    return { ok: true };
  },

  // Tarik dana dari target kembali ke saldo.
  withdrawFromGoal(id, amount) {
    const g = this.state.savingsGoals.find((x) => x.id === id);
    if (!g) return { ok: false, reason: 'Target tidak ditemukan.' };
    if (!(amount > 0)) return { ok: false, reason: 'Masukkan nominal yang valid.' };
    if (amount > (g.current || 0)) return { ok: false, reason: 'Dana di target ini tidak cukup.' };
    g.current -= amount;
    this.state.balance += amount;
    this.persistSummary();
    return { ok: true };
  },

  /* ---------- Profil akun ---------- */

  // Nama & foto berlaku untuk akun; profil keuangan berganti dengan data terpisah.
  async updateProfileSettings({ name, photoURL, profile }) {
    const H = window.BarakahHelpers;
    if (name && name.trim()) this.state.userName = name.trim();
    if (typeof photoURL === 'string') this.state.userPhoto = photoURL;

    if (this.state.isFirebaseMode && this.state.uid && window.FirebaseService) {
      window.FirebaseService.updateUserProfile(this.state.uid, {
        name: this.state.userName,
        photoURL: this.state.userPhoto
      }).catch((err) => {
        console.error('Firestore updateUserProfile error:', err);
        H.showToast('Gagal menyimpan perubahan profil ke Firestore.', 'warning');
      });
    }

    if (profile && profile !== this.state.profile) {
      await this.switchProfile(profile);
    } else {
      this.renderCurrentPage();
      H.showToast('Profil berhasil diperbarui!');
    }
  },

  renderCurrentPage() {
    const pageObj = this.pages[this.currentPage];
    const container = document.getElementById('page-content');
    if (!pageObj || !container) return;

    container.innerHTML = pageObj.render(this.state);
    if (typeof pageObj.mount === 'function') {
      pageObj.mount(this.state);
    }

    window.BottomNav.render(this.currentPage);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.BarakahApp.init();
});
