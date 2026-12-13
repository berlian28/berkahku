// Halaman 1: Login Akun Google (LoginPage.js) — Responsif Mobile & Desktop

window.LoginPage = {
  selectedProfile: 'Mahasiswa',
  isLoading: false,

  googleIcon() {
    return `<svg class="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>`;
  },

  render() {
    const isConfigured = window.isFirebaseConfigured && window.isFirebaseConfigured();
    const isFileProtocol = window.location.protocol === 'file:';
    const profiles = [
      { id: 'Mahasiswa', title: 'Mahasiswa', desc: 'Uang saku & kuliah' },
      { id: 'Pekerja', title: 'Pekerja', desc: 'Gaji & investasi' },
      { id: 'Keluarga', title: 'Keluarga', desc: 'Anggaran rumah tangga' }
    ];

    return `
      <div class="animate-page min-h-screen flex flex-col md:items-center md:justify-center bg-cream-50 md:p-6">
        <div class="w-full md:max-w-4xl md:bg-white md:rounded-[32px] md:shadow-xl md:border md:border-emerald-900/10 md:overflow-hidden md:grid md:grid-cols-12 flex-1 md:flex-none flex flex-col">
          
          <!-- Panel Kiri / Header Mobile dengan ornamen geometris islami -->
          <div class="islamic-pattern text-white px-6 pt-10 pb-12 md:p-10 rounded-b-[32px] md:rounded-none md:col-span-5 flex flex-col items-center md:items-start justify-center text-center md:text-left shadow-soft md:shadow-none">
            <div class="p-1.5 bg-white/15 rounded-2xl backdrop-blur-sm border border-gold-400/30 mb-4">
              ${window.BarakahIcons.logo('w-14 h-14')}
            </div>
            <h1 class="font-display text-2xl md:text-3xl font-bold tracking-tight text-white">BarakahKu</h1>
            <p class="text-gold-200 text-sm md:text-base font-medium mt-1">"Atur uang, raih berkah."</p>
            <span class="mt-3 inline-flex items-center gap-1.5 text-[11px] bg-white/10 border border-white/15 px-3 py-1 rounded-full text-emerald-50">
              ${window.BarakahIcons.shieldCheck('w-3.5 h-3.5 text-gold-400')}
              Pengelolaan Keuangan Syariah Berbasis AI
            </span>
          </div>

          <!-- Panel Kanan / Login Card -->
          <div class="px-5 -mt-6 pb-8 md:mt-0 md:p-8 md:col-span-7 flex-1 flex flex-col justify-center">
            <div class="bg-white md:bg-transparent rounded-3xl md:rounded-none shadow-card md:shadow-none border border-slate-100 md:border-0 p-5 md:p-0 space-y-5">
              <div>
                <h2 class="font-display text-lg md:text-xl font-bold text-slate-800">Masuk ke BarakahKu</h2>
                <p class="text-xs text-slate-500 mt-1">
                  Silakan pilih profil dan masuk menggunakan akun Google Anda.
                </p>
              </div>

              <!-- Pilihan Profil -->
              <div>
                <label class="block text-xs font-semibold text-slate-600 mb-2">Pilih Profil Keuangan</label>
                <div class="grid grid-cols-3 gap-2">
                  ${profiles
                    .map((p) => {
                      const active = this.selectedProfile === p.id;
                      return `
                        <button
                          type="button"
                          data-profile="${p.id}"
                          class="text-left p-2.5 rounded-2xl border transition-all ${
                            active
                              ? 'border-emerald-700 bg-emerald-50/80 ring-2 ring-emerald-700/15'
                              : 'border-slate-200 bg-white hover:border-emerald-300'
                          }"
                        >
                          <p class="text-xs font-bold ${active ? 'text-emerald-800' : 'text-slate-700'}">${p.title}</p>
                          <p class="text-[10px] text-slate-500 leading-tight mt-0.5">${p.desc}</p>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </div>

              <!-- Status Konfigurasi Firebase -->
              ${
                !isConfigured || isFileProtocol
                  ? `
                <div class="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-[11px] leading-relaxed space-y-1">
                  <p class="font-bold">Info Setup:</p>
                  ${
                    !isConfigured
                      ? '<p>&bull; Masukkan <code>firebaseConfig</code> project Anda di <code>js/config/firebase.js</code>.</p>'
                      : ''
                  }
                  ${
                    isFileProtocol
                      ? '<p>&bull; Google Login membutuhkan server lokal (<code>http://localhost</code>), bukan <code>file://</code>. Jalankan <code>python -m http.server 8080</code>.</p>'
                      : ''
                  }
                </div>
              `
                  : ''
              }

              <!-- Tombol Utama Login Google -->
              <div class="space-y-2.5 pt-1">
                <button
                  type="button"
                  id="btn-google-login"
                  ${this.isLoading ? 'disabled' : ''}
                  class="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-slate-50 active:scale-[0.99] border border-slate-200 shadow-sm text-slate-800 font-semibold text-sm transition-all flex items-center justify-center gap-3 disabled:opacity-60"
                >
                  ${this.googleIcon()}
                  <span>${this.isLoading ? 'Menghubungkan ke Google...' : 'Masuk dengan Akun Google'}</span>
                </button>

                ${
                  !isConfigured || isFileProtocol
                    ? `
                  <button
                    type="button"
                    id="btn-demo-fallback"
                    class="w-full py-2.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs transition-all"
                  >
                    Uji Coba Mode Demo Lokal
                  </button>
                `
                    : ''
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  mount() {
    const H = window.BarakahHelpers;

    document.querySelectorAll('[data-profile]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedProfile = btn.getAttribute('data-profile');
        window.BarakahApp.renderCurrentPage();
      });
    });

    document.getElementById('btn-google-login')?.addEventListener('click', async () => {
      if (window.location.protocol === 'file:') {
        H.showToast('Login gagal. Buka melalui http://localhost.', 'warning');
        return;
      }

      if (!window.isFirebaseConfigured()) {
        H.showToast('Login gagal.', 'warning');
        return;
      }

      this.isLoading = true;
      window.BarakahApp.renderCurrentPage();

      try {
        const user = await window.FirebaseService.signInWithGoogle();
        await window.BarakahApp.handleFirebaseUser(user, this.selectedProfile);
      } catch (err) {
        H.showToast('Login gagal', 'warning');
      } finally {
        this.isLoading = false;
        if (window.BarakahApp.currentPage === 'login') {
          window.BarakahApp.renderCurrentPage();
        }
      }
    });

    document.getElementById('btn-demo-fallback')?.addEventListener('click', () => {
      window.BarakahApp.loginWithProfile(this.selectedProfile, 'Vania Qonita Sari');
    });
  }
};
