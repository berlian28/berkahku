// Halaman 2: Dashboard Utama (DashboardPage.js) — Responsif Mobile & Desktop

window.DashboardPage = {
  hideBalance: false,

  render(state) {
    const H = window.BarakahHelpers;
    const I = window.BarakahIcons;
    const profile = window.BarakahData.profiles[state.profile] || window.BarakahData.profiles.Mahasiswa;
    const displayName = state.userName || profile.name;

    // Hitung skor kesehatan keuangan syariah (0-100)
    const hasRibaTx = state.transactions.some((t) => t.ribaFlag);
    const savingRatio = state.monthlyIncome > 0
      ? Math.max(0, (state.monthlyIncome - state.monthlyExpense) / state.monthlyIncome)
      : 0;
    const zakatRatio = state.zakatTarget > 0 ? Math.min(1, state.zakatPaid / state.zakatTarget) : 1;

    let score = 70;
    if (!hasRibaTx) score += 15;
    if (savingRatio >= 0.2) score += 10;
    else if (savingRatio >= 0.1) score += 5;
    if (zakatRatio >= 0.8) score += 5;
    score = Math.min(100, Math.max(0, score));

    const scoreConfig =
      score >= 80
        ? { label: 'Sangat Baik & Berkah', bar: 'bg-emerald-600', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' }
        : score >= 60
        ? { label: 'Cukup Sehat', bar: 'bg-gold-500', badge: 'bg-gold-50 text-gold-600 border-gold-200' }
        : { label: 'Perlu Perhatian', bar: 'bg-rose-500', badge: 'bg-rose-50 text-rose-700 border-rose-200' };

    const zakatPercent = Math.min(100, Math.round((state.zakatPaid / Math.max(1, state.zakatTarget)) * 100));
    const recentTx = state.transactions.slice(0, 5);

    return `
      <div class="animate-page pb-6">
        <!-- Header & Kartu Saldo -->
        <div class="islamic-pattern text-white px-5 pt-6 pb-8 md:py-8 rounded-b-[28px] md:rounded-none shadow-soft">
          <div class="max-w-6xl mx-auto">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-3">
                <button
                  type="button"
                  id="btn-avatar-profile"
                  title="Edit Foto & Profil"
                  class="relative group shrink-0 rounded-2xl focus:outline-none"
                >
                  ${
                    state.userPhoto
                      ? `<img src="${H.escapeHtml(state.userPhoto)}" alt="Avatar" class="w-12 h-12 rounded-2xl object-cover border-2 border-gold-400/60" />`
                      : `<div class="w-12 h-12 rounded-2xl bg-gold-500/25 border-2 border-gold-400/50 flex items-center justify-center font-display font-bold text-base text-gold-200">${H.escapeHtml((displayName || 'V').charAt(0).toUpperCase())}</div>`
                  }
                  <span class="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white text-emerald-700 flex items-center justify-center shadow text-[10px] font-bold group-hover:scale-110 transition-transform">&#9998;</span>
                </button>
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-xs md:text-sm text-emerald-100 font-medium">Assalamu'alaikum,</span>
                    <button
                      type="button"
                      id="btn-switch-profile"
                      title="Klik untuk edit profil"
                      class="inline-flex items-center gap-1 text-[10px] md:text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gold-500/25 hover:bg-gold-500/40 text-gold-200 border border-gold-400/40 transition-colors cursor-pointer"
                    >
                      <span>${H.escapeHtml(profile.roleLabel)}</span>
                      <span class="text-[9px] opacity-85">&#9998; Edit</span>
                    </button>
                  </div>
                  <h1 class="font-display text-lg md:text-2xl font-bold text-white mt-0.5">${H.escapeHtml(displayName)}</h1>
                  <p class="text-[11px] md:text-xs text-emerald-100/80">${H.escapeHtml(state.userEmail || profile.greetingSub)}</p>
                </div>
              </div>
              <button
                type="button"
                id="btn-logout"
                title="Keluar"
                class="md:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
              >
                ${I.logout('w-4 h-4')}
              </button>
            </div>

            <!-- Total Saldo & Ringkasan Bulan Ini -->
            <div class="mt-5 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 md:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-xs text-emerald-100 font-medium">Total Saldo Halal</span>
                  <button type="button" id="toggle-balance" class="text-emerald-100 hover:text-white p-1">
                    ${this.hideBalance ? I.eyeOff('w-4 h-4') : I.eye('w-4 h-4')}
                  </button>
                </div>
                <div class="font-display text-2xl md:text-3xl font-bold text-white mt-1 tracking-tight">
                  ${this.hideBalance ? 'Rp ••••••••' : H.formatRupiah(state.balance)}
                </div>
              </div>

              <!-- Ringkasan Pemasukan & Pengeluaran Bulan Ini -->
              <div class="grid grid-cols-2 gap-3 md:gap-6 pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-white/15 md:pl-6">
                <div class="flex items-center gap-2.5">
                  <span class="w-8 h-8 rounded-xl bg-emerald-500/30 flex items-center justify-center text-emerald-200 shrink-0">
                    ${I.arrowDownLeft('w-4 h-4')}
                  </span>
                  <div>
                    <p class="text-[10px] md:text-xs text-emerald-100/80">Pemasukan Bln Ini</p>
                    <p class="text-xs md:text-sm font-bold text-white">${this.hideBalance ? '••••••' : H.formatRupiah(state.monthlyIncome)}</p>
                  </div>
                </div>
                <div class="flex items-center gap-2.5">
                  <span class="w-8 h-8 rounded-xl bg-amber-500/25 flex items-center justify-center text-gold-200 shrink-0">
                    ${I.arrowUpRight('w-4 h-4')}
                  </span>
                  <div>
                    <p class="text-[10px] md:text-xs text-emerald-100/80">Pengeluaran Bln Ini</p>
                    <p class="text-xs md:text-sm font-bold text-white">${this.hideBalance ? '••••••' : H.formatRupiah(state.monthlyExpense)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Konten Grid Responsif -->
        <div class="max-w-6xl mx-auto px-4 md:px-6 -mt-3 md:mt-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          <!-- Kolom Kiri (Skor Syariah & Progres Zakat) -->
          <div class="md:col-span-5 space-y-4">
            <!-- Kartu Skor Kesehatan Keuangan Syariah -->
            <div class="bg-white rounded-2xl shadow-card border border-slate-100 p-4 md:p-5">
              <div class="flex items-center justify-between mb-2.5">
                <div class="flex items-center gap-2.5">
                  <span class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    ${I.shieldCheck('w-5 h-5')}
                  </span>
                  <div>
                    <h2 class="font-display text-sm font-bold text-slate-800">Skor Kesehatan Keuangan Syariah</h2>
                    <p class="text-[11px] text-slate-500">Evaluasi bebas riba, tabungan & zakat</p>
                  </div>
                </div>
                <div class="text-right shrink-0">
                  <span class="font-display text-xl font-bold text-emerald-700">${score}</span>
                  <span class="text-xs text-slate-400">/100</span>
                </div>
              </div>

              <div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full ${scoreConfig.bar} rounded-full transition-all duration-500" style="width: ${score}%"></div>
              </div>

              <div class="flex flex-wrap items-center justify-between gap-2 mt-2.5">
                <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${scoreConfig.badge}">
                  ${scoreConfig.label}
                </span>
                <span class="text-[11px] text-slate-500">
                  ${hasRibaTx ? '⚠️ Ada catatan berpotensi riba' : '✓ 100% Transaksi Bebas Riba'}
                </span>
              </div>
            </div>

            <!-- Progres Zakat Bulan Ini -->
            <div class="bg-gradient-to-br from-emerald-50 to-gold-50/60 rounded-2xl border border-emerald-200/70 p-4 md:p-5">
              <div class="flex items-center justify-between mb-2">
                <div class="flex items-center gap-2">
                  <span class="w-7 h-7 rounded-lg bg-gold-500/20 text-gold-600 flex items-center justify-center">
                    ${I.coins('w-4 h-4')}
                  </span>
                  <h2 class="font-display text-sm font-bold text-slate-800">Progres Zakat & Sedekah</h2>
                </div>
                <button type="button" data-go="zakat" class="text-xs font-semibold text-emerald-700 hover:underline">
                  Hitung & Tunaikan &rarr;
                </button>
              </div>
              <div class="flex justify-between text-xs text-slate-600 mb-1.5">
                <span>Tertunaikan: <strong class="text-emerald-800">${H.formatRupiah(state.zakatPaid)}</strong></span>
                <span>Target: <strong>${H.formatRupiah(state.zakatTarget)}</strong></span>
              </div>
              <div class="w-full h-2 bg-white rounded-full overflow-hidden border border-emerald-100">
                <div class="h-full bg-gold-500 rounded-full transition-all duration-500" style="width: ${zakatPercent}%"></div>
              </div>
              <p class="text-[11px] text-slate-500 mt-1.5">${zakatPercent}% dari target zakat & infaq bulan ini tercapai.</p>
            </div>

            <!-- Progres Target Tabungan -->
            <div class="bg-white rounded-2xl shadow-card border border-slate-100 p-4 md:p-5">
              <div class="flex items-center justify-between mb-3 gap-2">
                <div>
                  <h2 class="font-display text-sm font-bold text-slate-800">Target Tabungan Halal</h2>
                  <span class="text-[11px] text-emerald-700 font-medium">${state.savingsGoals.length} Target Aktif</span>
                </div>
                <button type="button" id="btn-add-goal" class="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold text-emerald-700 transition-colors">
                  + Target Baru
                </button>
              </div>
              <div class="space-y-3">
                ${
                  state.savingsGoals.length === 0
                    ? `<div class="py-6 text-center text-[11px] text-slate-400">Belum ada target. Buat target tabungan pertamamu.</div>`
                    : state.savingsGoals
                        .map((goal) => {
                          const pct = goal.target > 0 ? Math.min(100, Math.round((goal.current / goal.target) * 100)) : 0;
                          return `
                      <div class="p-3 rounded-xl bg-slate-50/80 border border-slate-100">
                        <div class="flex items-center justify-between gap-2 mb-1">
                          <span class="text-xs font-semibold text-slate-800 truncate">${H.escapeHtml(goal.title)}</span>
                          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600 shrink-0">${H.escapeHtml(goal.tag)}</span>
                        </div>
                        <div class="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden my-1.5">
                          <div class="h-full rounded-full" style="width: ${pct}%; background-color: ${H.escapeHtml(goal.color)};"></div>
                        </div>
                        <div class="flex justify-between text-[11px] text-slate-500">
                          <span>${H.formatRupiah(goal.current)}</span>
                          <span class="font-semibold text-slate-700">${pct}% dari ${H.formatRupiah(goal.target)}</span>
                        </div>
                        <div class="grid grid-cols-2 gap-2 mt-2.5">
                          <button type="button" data-goal-deposit="${H.escapeHtml(goal.id)}" class="py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-semibold transition-colors">
                            Tabung / Tarik
                          </button>
                          <button type="button" data-goal-edit="${H.escapeHtml(goal.id)}" class="py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-600 text-[11px] font-semibold transition-colors">
                            Ubah Target
                          </button>
                        </div>
                      </div>
                    `;
                        })
                        .join('')
                }
              </div>
            </div>
          </div>

          <!-- Kolom Kanan (5 Transaksi Terakhir) -->
          <div class="md:col-span-7">
            <div class="bg-white rounded-2xl shadow-card border border-slate-100 p-4 md:p-5 h-full">
              <div class="flex items-center justify-between mb-3">
                <div>
                  <h2 class="font-display text-sm md:text-base font-bold text-slate-800">5 Transaksi Terakhir</h2>
                  <p class="text-[11px] text-slate-400">Riwayat pemasukan & pengeluaran terbaru</p>
                </div>
                <button type="button" data-go="transaksi" class="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-xs font-semibold text-emerald-700 transition-colors">
                  + Catat Baru
                </button>
              </div>
              <div class="divide-y divide-slate-100">
                ${
                  recentTx.length === 0
                    ? `
                    <div class="py-10 text-center space-y-2.5">
                      <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
                        ${I.plusCircle('w-6 h-6')}
                      </div>
                      <p class="text-xs md:text-sm font-semibold text-slate-700">Belum ada transaksi</p>
                      <p class="text-[11px] text-slate-400 max-w-xs mx-auto">Saldo, pemasukan, dan pengeluaran dimulai dari Rp 0. Catat transaksi pertamamu untuk uji coba!</p>
                      <button type="button" data-go="transaksi" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors">
                        + Catat Transaksi Pertama
                      </button>
                    </div>
                  `
                    : recentTx
                        .map((tx) => {
                          const isIncome = tx.type === 'pemasukan';
                          return `
                      <div class="py-3 flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3 min-w-0">
                          <div class="w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center shrink-0 ${
                            tx.ribaFlag
                              ? 'bg-rose-50 text-rose-600'
                              : isIncome
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-amber-50 text-amber-600'
                          }">
                            ${isIncome ? I.arrowDownLeft('w-4 h-4') : I.arrowUpRight('w-4 h-4')}
                          </div>
                          <div class="min-w-0">
                            <div class="flex items-center gap-1.5">
                              <p class="text-xs md:text-sm font-semibold text-slate-800 truncate">${H.escapeHtml(tx.category)}</p>
                              ${
                                tx.ribaFlag
                                  ? '<span class="text-[9px] font-bold px-1.5 py-0.5 rounded bg-rose-100 text-rose-700">Riba?</span>'
                                  : ''
                              }
                            </div>
                            <p class="text-[11px] md:text-xs text-slate-500 truncate">${H.escapeHtml(tx.note || '-')}</p>
                            <p class="text-[10px] text-slate-400">${H.formatDateIndo(tx.date)}</p>
                          </div>
                        </div>
                        <div class="text-right shrink-0">
                          <p class="text-xs md:text-sm font-bold ${isIncome ? 'text-emerald-700' : 'text-slate-800'}">
                            ${isIncome ? '+' : '-'}${H.formatRupiah(tx.amount)}
                          </p>
                        </div>
                      </div>
                    `;
                        })
                        .join('')
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  /* ---------- Target Tabungan: modal tambah/ubah ---------- */
  openGoalModal(goalId) {
    const H = window.BarakahHelpers;
    const App = window.BarakahApp;
    const goal = goalId ? App.state.savingsGoals.find((g) => g.id === goalId) : null;

    H.openModal(`
      <div class="bg-white w-full max-w-[400px] rounded-t-3xl md:rounded-3xl p-5 shadow-2xl animate-page max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-display text-base font-bold text-slate-800">${goal ? 'Ubah Target Tabungan' : 'Target Tabungan Baru'}</h3>
          <button type="button" id="close-goal-modal" class="text-xs text-slate-400 hover:text-slate-600">Tutup</button>
        </div>
        <form id="goal-form" class="space-y-3.5">
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1.5">Nama Target</label>
            <input type="text" id="goal-title" required maxlength="40" value="${H.escapeHtml(goal ? goal.title : '')}" placeholder="Contoh: Umrah, Laptop, Dana Nikah"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1.5">Nominal Target (Rp)</label>
            <input type="number" id="goal-target" required min="1000" step="1000" inputmode="numeric" value="${goal ? goal.target : ''}" placeholder="0"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-600 mb-1.5">Label (opsional)</label>
            <input type="text" id="goal-tag" maxlength="20" value="${H.escapeHtml(goal ? goal.tag : '')}" placeholder="Contoh: Ibadah, Prioritas"
              class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700" />
          </div>
          ${
            goal
              ? `<button type="button" id="goal-delete" class="w-full py-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold transition-colors">
                  Hapus Target${goal.current > 0 ? ' (dana ' + H.formatRupiah(goal.current) + ' dikembalikan ke saldo)' : ''}
                </button>`
              : ''
          }
          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <button type="button" id="cancel-goal-btn" class="py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Batal</button>
            <button type="submit" class="py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-xs font-semibold text-white">Simpan</button>
          </div>
        </form>
      </div>
    `);

    document.getElementById('close-goal-modal')?.addEventListener('click', () => H.closeModal());
    document.getElementById('cancel-goal-btn')?.addEventListener('click', () => H.closeModal());

    document.getElementById('goal-delete')?.addEventListener('click', () => {
      if (!window.confirm('Hapus target tabungan ini?')) return;
      const refund = App.deleteGoal(goal.id);
      H.closeModal();
      App.renderCurrentPage();
      H.showToast(refund > 0 ? `Target dihapus. ${H.formatRupiah(refund)} dikembalikan ke saldo.` : 'Target dihapus.');
    });

    document.getElementById('goal-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('goal-title').value.trim();
      const target = Math.round(Number(document.getElementById('goal-target').value));
      const tag = document.getElementById('goal-tag').value.trim();
      if (!title || !(target > 0)) {
        H.showToast('Isi nama dan nominal target dengan benar.', 'warning');
        return;
      }
      App.saveGoal({ id: goal ? goal.id : null, title, target, tag });
      H.closeModal();
      App.renderCurrentPage();
      H.showToast(goal ? 'Target tabungan diperbarui.' : 'Target tabungan ditambahkan.');
    });
  },

  /* ---------- Target Tabungan: modal tabung / tarik ---------- */
  openDepositModal(goalId) {
    const H = window.BarakahHelpers;
    const App = window.BarakahApp;
    const goal = App.state.savingsGoals.find((g) => g.id === goalId);
    if (!goal) return;
    let mode = 'tabung';

    const body = () => `
      <div class="bg-white w-full max-w-[400px] rounded-t-3xl md:rounded-3xl p-5 shadow-2xl animate-page max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-1">
          <h3 class="font-display text-base font-bold text-slate-800">${H.escapeHtml(goal.title)}</h3>
          <button type="button" id="close-dep-modal" class="text-xs text-slate-400 hover:text-slate-600">Tutup</button>
        </div>
        <p class="text-[11px] text-slate-500 mb-3">Terkumpul ${H.formatRupiah(goal.current)} dari ${H.formatRupiah(goal.target)}</p>

        <div class="grid grid-cols-2 bg-slate-100 p-1 rounded-2xl mb-3">
          <button type="button" data-dep-mode="tabung" class="py-2 text-xs font-bold rounded-xl transition-all ${mode === 'tabung' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500'}">Tabung</button>
          <button type="button" data-dep-mode="tarik" class="py-2 text-xs font-bold rounded-xl transition-all ${mode === 'tarik' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500'}">Tarik</button>
        </div>

        <form id="deposit-form" class="space-y-3">
          <div class="text-[11px] text-slate-600 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2">
            ${
              mode === 'tabung'
                ? `Saldo tersedia: <strong>${H.formatRupiah(App.state.balance)}</strong> (akan dipindahkan ke target ini)`
                : `Dana di target: <strong>${H.formatRupiah(goal.current)}</strong> (akan dikembalikan ke saldo)`
            }
          </div>
          <div class="relative">
            <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">Rp</span>
            <input type="number" id="dep-amount" min="1" step="1" inputmode="numeric" required placeholder="0"
              class="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 font-display text-lg font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700" />
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${[10000, 50000, 100000, 500000]
              .map((v) => `<button type="button" data-dep-quick="${v}" class="px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 text-[11px] font-medium text-slate-600">${H.formatRupiah(v)}</button>`)
              .join('')}
            <button type="button" data-dep-quick="max" class="px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 text-[11px] font-medium text-slate-600">Semua</button>
          </div>
          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <button type="button" id="cancel-dep-btn" class="py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Batal</button>
            <button type="submit" class="py-2.5 rounded-xl ${mode === 'tabung' ? 'bg-emerald-700 hover:bg-emerald-800' : 'bg-rose-600 hover:bg-rose-700'} text-xs font-semibold text-white">${mode === 'tabung' ? 'Tabung Sekarang' : 'Tarik Dana'}</button>
          </div>
        </form>
      </div>`;

    const draw = () => {
      H.openModal(body());
      document.getElementById('close-dep-modal')?.addEventListener('click', () => H.closeModal());
      document.getElementById('cancel-dep-btn')?.addEventListener('click', () => H.closeModal());
      document.querySelectorAll('[data-dep-mode]').forEach((b) =>
        b.addEventListener('click', () => {
          mode = b.getAttribute('data-dep-mode');
          draw();
        })
      );
      document.querySelectorAll('[data-dep-quick]').forEach((b) =>
        b.addEventListener('click', () => {
          const v = b.getAttribute('data-dep-quick');
          const input = document.getElementById('dep-amount');
          if (!input) return;
          input.value = v === 'max' ? (mode === 'tabung' ? App.state.balance : goal.current) : v;
        })
      );
      document.getElementById('deposit-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = Math.round(Number(document.getElementById('dep-amount').value));
        const res = mode === 'tabung' ? App.depositToGoal(goal.id, amount) : App.withdrawFromGoal(goal.id, amount);
        if (!res.ok) {
          H.showToast(res.reason, 'warning');
          return;
        }
        H.closeModal();
        App.renderCurrentPage();
        H.showToast(
          mode === 'tabung'
            ? `Alhamdulillah, ${H.formatRupiah(amount)} masuk ke "${goal.title}".`
            : `${H.formatRupiah(amount)} dikembalikan ke saldo.`
        );
      });
      document.getElementById('dep-amount')?.focus();
    };
    draw();
  },

  mount(state) {
    const H = window.BarakahHelpers;

    document.getElementById('btn-add-goal')?.addEventListener('click', () => this.openGoalModal(null));
    document.querySelectorAll('[data-goal-edit]').forEach((b) =>
      b.addEventListener('click', () => this.openGoalModal(b.getAttribute('data-goal-edit')))
    );
    document.querySelectorAll('[data-goal-deposit]').forEach((b) =>
      b.addEventListener('click', () => this.openDepositModal(b.getAttribute('data-goal-deposit')))
    );

    document.getElementById('toggle-balance')?.addEventListener('click', () => {
      this.hideBalance = !this.hideBalance;
      window.BarakahApp.renderCurrentPage();
    });

    const openProfileModal = () => {
      const appState = state || window.BarakahApp.state;
      let draftProfile = appState.profile || 'Mahasiswa';
      let draftPhoto = appState.userPhoto || '';
      const currentName = appState.userName || 'Vania Qonita Sari';

      const profiles = [
        { id: 'Mahasiswa', title: 'Mahasiswa', desc: 'Uang saku & kuliah' },
        { id: 'Pekerja', title: 'Pekerja', desc: 'Gaji & investasi' },
        { id: 'Keluarga', title: 'Keluarga', desc: 'Anggaran rumah tangga' }
      ];

      const renderPreview = (photo, name) => {
        if (photo) {
          return `<img src="${H.escapeHtml(photo)}" alt="Preview" class="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-600" />`;
        }
        return `<div class="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-display font-bold text-xl border-2 border-emerald-200">${H.escapeHtml((name || 'V').charAt(0).toUpperCase())}</div>`;
      };

      H.openModal(`
        <div class="bg-white w-full max-w-[400px] rounded-t-3xl md:rounded-3xl p-5 shadow-2xl animate-page max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-display text-base font-bold text-slate-800">Pengaturan Profil</h3>
            <button type="button" id="close-profile-modal" class="text-xs text-slate-400 hover:text-slate-600">Tutup</button>
          </div>

          <form id="profile-settings-form" class="space-y-4">
            <!-- Foto Profil -->
            <div class="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 border border-slate-100">
              <div id="profile-photo-preview" class="shrink-0">
                ${renderPreview(draftPhoto, currentName)}
              </div>
              <div class="flex-1 space-y-2">
                <p class="text-xs font-semibold text-slate-700">Foto Profil</p>
                <div class="flex flex-wrap gap-2">
                  <label class="cursor-pointer px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-semibold transition-colors">
                    Pilih Foto
                    <input type="file" id="inp-profile-photo" accept="image/*" class="hidden" />
                  </label>
                  <button type="button" id="btn-remove-photo" class="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-rose-50 hover:text-rose-600 text-slate-600 text-[11px] font-semibold transition-colors">
                    Hapus
                  </button>
                </div>
              </div>
            </div>

            <!-- Username -->
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1.5">Username / Nama Tampilan</label>
              <input
                type="text"
                id="inp-profile-username"
                value="${H.escapeHtml(currentName)}"
                required
                maxlength="40"
                placeholder="Masukkan nama Anda"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700"
              />
            </div>

            <!-- Pilihan Profil Keuangan -->
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-2">Profil Keuangan</label>
              <div class="grid grid-cols-3 gap-2">
                ${profiles
                  .map((p) => {
                    const active = draftProfile === p.id;
                    return `
                      <button
                        type="button"
                        data-choose-profile="${p.id}"
                        class="text-left p-2.5 rounded-2xl border transition-all ${
                          active
                            ? 'border-emerald-700 bg-emerald-50 ring-2 ring-emerald-700/15'
                            : 'border-slate-200 hover:border-emerald-300 bg-white'
                        }"
                      >
                        <p class="text-xs font-bold ${active ? 'text-emerald-800' : 'text-slate-800'}">${p.title}</p>
                        <p class="text-[10px] text-slate-500 leading-tight mt-0.5">${p.desc}</p>
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <p class="text-[11px] text-slate-500 leading-relaxed bg-emerald-50/70 border border-emerald-100 rounded-xl p-2.5">
              Setiap profil punya <strong>saldo, transaksi, zakat, dan target tabungan sendiri</strong>, meski memakai satu akun Google yang sama.
            </p>

            <div class="grid grid-cols-2 gap-2.5 pt-2">
              <button type="button" id="cancel-profile-btn" class="py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                Batal
              </button>
              <button type="submit" class="py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-xs font-semibold text-white">
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      `);

      const closeModal = () => H.closeModal();
      document.getElementById('close-profile-modal')?.addEventListener('click', closeModal);
      document.getElementById('cancel-profile-btn')?.addEventListener('click', closeModal);

      // Kompresi foto ke 160x160 JPEG Data URL agar ringan disimpan di Firestore
      document.getElementById('inp-profile-photo')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const size = 160;
            canvas.width = size;
            canvas.height = size;
            const ctx = canvas.getContext('2d');
            const minDim = Math.min(img.width, img.height);
            const sx = (img.width - minDim) / 2;
            const sy = (img.height - minDim) / 2;
            ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
            draftPhoto = canvas.toDataURL('image/jpeg', 0.8);
            const previewEl = document.getElementById('profile-photo-preview');
            if (previewEl) previewEl.innerHTML = renderPreview(draftPhoto, currentName);
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      });

      document.getElementById('btn-remove-photo')?.addEventListener('click', () => {
        draftPhoto = '';
        const previewEl = document.getElementById('profile-photo-preview');
        const nameVal = document.getElementById('inp-profile-username')?.value || currentName;
        if (previewEl) previewEl.innerHTML = renderPreview('', nameVal);
      });

      document.querySelectorAll('[data-choose-profile]').forEach((btn) => {
        btn.addEventListener('click', () => {
          draftProfile = btn.getAttribute('data-choose-profile');
          document.querySelectorAll('[data-choose-profile]').forEach((b) => {
            const isAct = b.getAttribute('data-choose-profile') === draftProfile;
            b.className = `text-left p-2.5 rounded-2xl border transition-all ${
              isAct
                ? 'border-emerald-700 bg-emerald-50 ring-2 ring-emerald-700/15'
                : 'border-slate-200 hover:border-emerald-300 bg-white'
            }`;
          });
        });
      });

      document.getElementById('profile-settings-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const newName = document.getElementById('inp-profile-username')?.value?.trim();
        if (!newName) {
          H.showToast('Username tidak boleh kosong.', 'warning');
          return;
        }
        closeModal();
        window.BarakahApp.updateProfileSettings({
          name: newName,
          photoURL: draftPhoto,
          profile: draftProfile
        });
      });
    };

    document.getElementById('btn-switch-profile')?.addEventListener('click', openProfileModal);
    document.getElementById('btn-avatar-profile')?.addEventListener('click', openProfileModal);

    document.getElementById('btn-logout')?.addEventListener('click', () => {
      window.BarakahApp.confirmLogout();
    });

    document.querySelectorAll('[data-go]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.BarakahApp.navigate(btn.getAttribute('data-go'));
      });
    });
  }
};
