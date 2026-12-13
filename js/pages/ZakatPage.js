// Halaman 6: Kalkulator Zakat & Sedekah (ZakatPage.js) — Responsif Mobile & Desktop

window.ZakatPage = {
  activeTab: 'penghasilan', // 'penghasilan' | 'emas' | 'perdagangan'
  goldPricePerGram: 1400000,

  incomeMonthly: 10500000,
  incomeBonus: 500000,

  goldGrams: 95,
  goldHaulPassed: true,

  tradeCapital: 120000000,
  tradeProfit: 25000000,
  tradeReceivable: 10000000,
  tradeDebt: 15000000,
  tradeHaulPassed: true,

  calculate() {
    const nisabGoldGrams = 85;
    const nisabAnnualRupiah = nisabGoldGrams * this.goldPricePerGram;
    const nisabMonthlyRupiah = Math.round(nisabAnnualRupiah / 12);

    if (this.activeTab === 'penghasilan') {
      const totalMonthly = (Number(this.incomeMonthly) || 0) + (Number(this.incomeBonus) || 0);
      const meetsNisab = totalMonthly >= nisabMonthlyRupiah;
      const zakatDue = meetsNisab ? Math.round(totalMonthly * 0.025) : 0;
      return {
        hartaLabel: 'Total Penghasilan Bulanan',
        hartaValue: totalMonthly,
        nisabText: `${window.BarakahHelpers.formatRupiah(nisabMonthlyRupiah)} / bulan (setara 85 gr emas/thn)`,
        meetsNisab,
        haulLabel: 'Tidak disyaratkan haul (ditunaikan saat menerima penghasilan)',
        meetsHaul: true,
        zakatDue
      };
    }

    if (this.activeTab === 'emas') {
      const grams = Number(this.goldGrams) || 0;
      const totalValue = grams * this.goldPricePerGram;
      const meetsNisab = grams >= nisabGoldGrams;
      const meetsHaul = this.goldHaulPassed;
      const zakatDue = meetsNisab && meetsHaul ? Math.round(totalValue * 0.025) : 0;
      return {
        hartaLabel: `Nilai Emas (${grams} gram)`,
        hartaValue: totalValue,
        nisabText: `85 gram emas (${window.BarakahHelpers.formatRupiah(nisabAnnualRupiah)})`,
        meetsNisab,
        haulLabel: meetsHaul ? 'Sudah mencapai haul (1 tahun hijriah)' : 'Belum mencapai haul 1 tahun',
        meetsHaul,
        zakatDue
      };
    }

    const netTrade =
      (Number(this.tradeCapital) || 0) +
      (Number(this.tradeProfit) || 0) +
      (Number(this.tradeReceivable) || 0) -
      (Number(this.tradeDebt) || 0);
    const safeNet = Math.max(0, netTrade);
    const meetsNisab = safeNet >= nisabAnnualRupiah;
    const meetsHaul = this.tradeHaulPassed;
    const zakatDue = meetsNisab && meetsHaul ? Math.round(safeNet * 0.025) : 0;

    return {
      hartaLabel: 'Harta Bersih Perdagangan',
      hartaValue: safeNet,
      nisabText: `Setara 85 gram emas (${window.BarakahHelpers.formatRupiah(nisabAnnualRupiah)})`,
      meetsNisab,
      haulLabel: meetsHaul ? 'Sudah mencapai haul (1 tahun hijriah)' : 'Belum mencapai haul 1 tahun',
      meetsHaul,
      zakatDue
    };
  },

  render() {
    const H = window.BarakahHelpers;
    const I = window.BarakahIcons;
    const res = this.calculate();

    const tabs = [
      { id: 'penghasilan', label: 'Penghasilan' },
      { id: 'emas', label: 'Emas' },
      { id: 'perdagangan', label: 'Perdagangan' }
    ];

    return `
      <div class="animate-page pb-6">
        <!-- Header -->
        <div class="bg-white border-b border-slate-100 px-5 pt-6 pb-4 sticky top-0 md:top-16 z-20">
          <div class="max-w-5xl mx-auto">
            <h1 class="font-display text-lg md:text-xl font-bold text-slate-800">Kalkulator Zakat & Sedekah</h1>
            <p class="text-xs text-slate-500">Hitung kewajiban zakat 2,5% sesuai nisab & haul</p>

            <!-- 3 Tab Zakat -->
            <div class="grid grid-cols-3 bg-slate-100 p-1 rounded-2xl mt-3.5 max-w-md">
              ${tabs
                .map((t) => {
                  const active = this.activeTab === t.id;
                  return `
                    <button
                      type="button"
                      data-zakat-tab="${t.id}"
                      class="py-2 text-xs font-semibold rounded-xl transition-all ${
                        active ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                      }"
                    >
                      ${t.label}
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>
        </div>

        <div class="max-w-5xl mx-auto px-4 md:px-6 pt-4 md:pt-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
          <!-- Form Input Dinamis per Tab -->
          <div class="md:col-span-7 bg-white rounded-3xl shadow-card border border-slate-100 p-4 md:p-6 space-y-3.5">
            ${this.renderTabInputs()}
          </div>

          <!-- Hasil Perhitungan Zakat -->
          <div class="md:col-span-5 islamic-pattern text-white rounded-3xl p-5 md:p-6 shadow-soft space-y-3.5">
            <div class="flex items-center justify-between">
              <span class="text-xs text-emerald-100 font-medium">${H.escapeHtml(res.hartaLabel)}</span>
              <span class="text-xs md:text-sm font-bold text-white">${H.formatRupiah(res.hartaValue)}</span>
            </div>

            <div class="pt-3 border-t border-white/15">
              <p class="text-xs text-emerald-100">Kewajiban Zakat (2,5%)</p>
              <p class="font-display text-2xl md:text-3xl font-bold text-gold-200 mt-0.5">${H.formatRupiah(res.zakatDue)}</p>
            </div>

            <!-- Status Nisab & Haul -->
            <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-3.5 space-y-2 border border-white/15 text-xs">
              <div class="flex items-start justify-between gap-2">
                <span class="text-emerald-100 shrink-0">Status Nisab:</span>
                <span class="font-semibold text-right ${res.meetsNisab ? 'text-emerald-200' : 'text-amber-200'}">
                  ${res.meetsNisab ? '✓ Memenuhi Nisab' : '✗ Belum Mencapai Nisab'}
                </span>
              </div>
              <p class="text-[10px] text-emerald-100/80">Patokan Nisab: ${H.escapeHtml(res.nisabText)}</p>

              <div class="flex items-start justify-between gap-2 pt-1.5 border-t border-white/10">
                <span class="text-emerald-100 shrink-0">Status Haul:</span>
                <span class="font-semibold text-right ${res.meetsHaul ? 'text-emerald-200' : 'text-amber-200'}">
                  ${H.escapeHtml(res.haulLabel)}
                </span>
              </div>
            </div>

            <!-- Tombol Tunaikan Zakat -->
            <button
              type="button"
              id="btn-pay-zakat"
              class="w-full py-3 rounded-2xl bg-gold-500 hover:bg-gold-600 active:scale-[0.99] text-emerald-950 font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              ${I.coins('w-4 h-4')}
              ${res.zakatDue > 0 ? 'Tunaikan Zakat Sekarang' : 'Tunaikan Sebagai Sedekah'}
            </button>
          </div>
        </div>
      </div>
    `;
  },

  renderTabInputs() {
    if (this.activeTab === 'penghasilan') {
      return `
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1.5">Penghasilan Bulanan (Rp)</label>
          <input type="number" id="inp-income-monthly" value="${this.incomeMonthly}" min="0" step="50000"
            class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1.5">Bonus / Penghasilan Lainnya (Rp)</label>
          <input type="number" id="inp-income-bonus" value="${this.incomeBonus}" min="0" step="50000"
            class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1.5">Asumsi Harga Emas / Gram (Rp)</label>
          <input type="number" id="inp-gold-price" value="${this.goldPricePerGram}" min="100000" step="10000"
            class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700" />
        </div>
      `;
    }

    if (this.activeTab === 'emas') {
      return `
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1.5">Berat Emas yang Dimiliki (gram)</label>
          <input type="number" id="inp-gold-grams" value="${this.goldGrams}" min="0" step="1"
            class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1.5">Harga Emas per Gram Saat Ini (Rp)</label>
          <input type="number" id="inp-gold-price" value="${this.goldPricePerGram}" min="100000" step="10000"
            class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700" />
        </div>
        <label class="flex items-center gap-2.5 pt-1 cursor-pointer">
          <input type="checkbox" id="chk-gold-haul" ${this.goldHaulPassed ? 'checked' : ''} class="w-4 h-4 accent-emerald-700 rounded" />
          <span class="text-xs font-medium text-slate-700">Sudah dimiliki selama 1 tahun hijriah (Haul)</span>
        </label>
      `;
    }

    return `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Modal & Aset Lancar</label>
          <input type="number" id="inp-trade-capital" value="${this.tradeCapital}" min="0" step="500000"
            class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm font-semibold text-slate-800 focus:outline-none focus:border-emerald-700" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Keuntungan</label>
          <input type="number" id="inp-trade-profit" value="${this.tradeProfit}" min="0" step="500000"
            class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm font-semibold text-slate-800 focus:outline-none focus:border-emerald-700" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Piutang Lancar</label>
          <input type="number" id="inp-trade-receivable" value="${this.tradeReceivable}" min="0" step="500000"
            class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm font-semibold text-slate-800 focus:outline-none focus:border-emerald-700" />
        </div>
        <div>
          <label class="block text-xs font-semibold text-slate-600 mb-1">Utang Jatuh Tempo</label>
          <input type="number" id="inp-trade-debt" value="${this.tradeDebt}" min="0" step="500000"
            class="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs md:text-sm font-semibold text-slate-800 focus:outline-none focus:border-emerald-700" />
        </div>
      </div>
      <label class="flex items-center gap-2.5 pt-1 cursor-pointer">
        <input type="checkbox" id="chk-trade-haul" ${this.tradeHaulPassed ? 'checked' : ''} class="w-4 h-4 accent-emerald-700 rounded" />
        <span class="text-xs font-medium text-slate-700">Usaha sudah berjalan 1 tahun hijriah (Haul)</span>
      </label>
    `;
  },

  mount() {
    const H = window.BarakahHelpers;

    document.querySelectorAll('[data-zakat-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.getAttribute('data-zakat-tab');
        window.BarakahApp.renderCurrentPage();
      });
    });

    const bindInput = (id, prop, isCheck = false) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(isCheck ? 'change' : 'input', (e) => {
        this[prop] = isCheck ? e.target.checked : Number(e.target.value) || 0;
        if (isCheck) {
          window.BarakahApp.renderCurrentPage();
        }
      });
      if (!isCheck) {
        el.addEventListener('change', () => window.BarakahApp.renderCurrentPage());
      }
    };

    bindInput('inp-income-monthly', 'incomeMonthly');
    bindInput('inp-income-bonus', 'incomeBonus');
    bindInput('inp-gold-price', 'goldPricePerGram');
    bindInput('inp-gold-grams', 'goldGrams');
    bindInput('chk-gold-haul', 'goldHaulPassed', true);
    bindInput('inp-trade-capital', 'tradeCapital');
    bindInput('inp-trade-profit', 'tradeProfit');
    bindInput('inp-trade-receivable', 'tradeReceivable');
    bindInput('inp-trade-debt', 'tradeDebt');
    bindInput('chk-trade-haul', 'tradeHaulPassed', true);

    document.getElementById('btn-pay-zakat')?.addEventListener('click', () => {
      const res = this.calculate();
      const payAmount = res.zakatDue > 0 ? res.zakatDue : 50000;
      const jenis = res.zakatDue > 0 ? `Zakat ${this.activeTab}` : 'Sedekah';

      H.openModal(`
        <div class="bg-white w-full max-w-[380px] rounded-t-3xl md:rounded-3xl p-5 shadow-2xl animate-page">
          <div class="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-3">
            ${window.BarakahIcons.coins('w-6 h-6')}
          </div>
          <h3 class="font-display text-base font-bold text-slate-800 text-center">Konfirmasi Penunaian (Simulasi)</h3>
          <p class="text-xs text-slate-500 text-center mt-1">
            Anda akan menunaikan <strong class="text-emerald-700 capitalize">${H.escapeHtml(jenis)}</strong> sebesar:
          </p>
          <p class="font-display text-xl font-bold text-emerald-800 text-center my-3">${H.formatRupiah(payAmount)}</p>
          <div class="bg-cream-50 rounded-2xl p-3 text-[11px] text-slate-600 border border-slate-100">
            Penyaluran simulasi melalui Mitra LAZ Terpercaya (BAZNAS / Dompet Dhuafa). Progres zakat di Dashboard akan otomatis bertambah.
          </div>
          <div class="grid grid-cols-2 gap-2.5 mt-4">
            <button type="button" id="cancel-zakat" class="py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600">Batal</button>
            <button type="button" id="confirm-zakat" class="py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-xs font-semibold text-white">Tunaikan</button>
          </div>
        </div>
      `);

      document.getElementById('cancel-zakat')?.addEventListener('click', () => H.closeModal());
      document.getElementById('confirm-zakat')?.addEventListener('click', () => {
        window.BarakahApp.payZakat(payAmount, jenis);
        H.closeModal();
        H.showToast(`Alhamdulillah! ${jenis} sebesar ${H.formatRupiah(payAmount)} berhasil ditunaikan (simulasi).`);
      });
    });
  }
};
