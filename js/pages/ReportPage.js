// Halaman 5: Laporan Keuangan (ReportPage.js) — Responsif Mobile & Desktop

window.ReportPage = {
  selectedMonthIndex: 5, // Default bulan terakhir (Des)

  render(state) {
    const H = window.BarakahHelpers;
    const I = window.BarakahIcons;
    const months = window.BarakahData.monthlyReport6Months.map((m, idx, arr) =>
      idx === arr.length - 1
        ? { ...m, income: state.monthlyIncome, expense: state.monthlyExpense }
        : m
    );
    const selectedMonth = months[this.selectedMonthIndex] || months[months.length - 1];

    const maxVal = Math.max(...months.flatMap((m) => [m.income, m.expense]), 1);

    const expenseTxs = state.transactions.filter((t) => t.type === 'pengeluaran');
    const totalExpense = expenseTxs.reduce((sum, t) => sum + t.amount, 0) || 1;
    const catMeta = window.BarakahData.categories.pengeluaran;

    const catTotalsMap = {};
    expenseTxs.forEach((t) => {
      catTotalsMap[t.category] = (catTotalsMap[t.category] || 0) + t.amount;
    });

    const categoryBreakdown = Object.entries(catTotalsMap)
      .map(([cat, amount]) => {
        const meta = catMeta.find((c) => c.id === cat);
        return {
          category: cat,
          amount,
          percent: Math.round((amount / totalExpense) * 100),
          color: meta ? meta.color : '#64748B'
        };
      })
      .sort((a, b) => b.amount - a.amount);

    const radius = 40;
    const circumference = 2 * Math.PI * radius;
    let cumulativeOffset = 0;
    const donutSegments = categoryBreakdown
      .map((item) => {
        const segLen = (item.amount / totalExpense) * circumference;
        const dashArray = `${segLen} ${circumference - segLen}`;
        const dashOffset = -cumulativeOffset;
        cumulativeOffset += segLen;
        return `<circle cx="55" cy="55" r="${radius}" fill="transparent" stroke="${item.color}" stroke-width="16" stroke-dasharray="${dashArray}" stroke-dashoffset="${dashOffset}" />`;
      })
      .join('');

    const surplus = state.monthlyIncome - state.monthlyExpense;
    const savingRate = state.monthlyIncome > 0 ? Math.max(0, Math.round((surplus / state.monthlyIncome) * 100)) : 0;

    return `
      <div class="animate-page pb-6">
        <!-- Header -->
        <div class="bg-white border-b border-slate-100 px-5 pt-6 pb-4 sticky top-0 md:top-16 z-20">
          <div class="max-w-6xl mx-auto flex items-center justify-between gap-3">
            <div>
              <h1 class="font-display text-lg md:text-xl font-bold text-slate-800">Laporan Keuangan</h1>
              <p class="text-xs text-slate-500">Analisis arus kas & pengeluaran syariah</p>
            </div>
            <button
              type="button"
              id="btn-download-report"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-sm transition-colors"
            >
              ${I.download('w-4 h-4')}
              Unduh Laporan
            </button>
          </div>
        </div>

        <div class="max-w-6xl mx-auto px-4 md:px-6 pt-4 md:pt-6 space-y-4 md:space-y-5">
          <!-- Ringkasan Bulanan -->
          <div class="bg-white rounded-3xl shadow-card border border-slate-100 p-4 md:p-5">
            <div class="flex items-center justify-between mb-3">
              <h2 class="font-display text-sm md:text-base font-bold text-slate-800">Ringkasan Bulan Ini</h2>
              <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Rasio Tabungan ${savingRate}%
              </span>
            </div>
            <div class="grid grid-cols-3 gap-2 md:gap-4">
              <div class="p-2.5 md:p-4 rounded-2xl bg-emerald-50/70 border border-emerald-100">
                <p class="text-[10px] md:text-xs text-slate-500">Pemasukan</p>
                <p class="text-xs md:text-base font-bold text-emerald-800 mt-0.5">${H.formatRupiah(state.monthlyIncome)}</p>
              </div>
              <div class="p-2.5 md:p-4 rounded-2xl bg-amber-50/70 border border-amber-100">
                <p class="text-[10px] md:text-xs text-slate-500">Pengeluaran</p>
                <p class="text-xs md:text-base font-bold text-amber-800 mt-0.5">${H.formatRupiah(state.monthlyExpense)}</p>
              </div>
              <div class="p-2.5 md:p-4 rounded-2xl bg-slate-50 border border-slate-200/70">
                <p class="text-[10px] md:text-xs text-slate-500">Surplus</p>
                <p class="text-xs md:text-base font-bold ${surplus >= 0 ? 'text-emerald-700' : 'text-rose-600'} mt-0.5">${H.formatRupiah(surplus)}</p>
              </div>
            </div>
          </div>

          <!-- Grid 2 Kolom untuk Grafik Batang & Grafik Donat di Desktop -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
            <!-- Grafik Batang Pemasukan vs Pengeluaran 6 Bulan -->
            <div class="bg-white rounded-3xl shadow-card border border-slate-100 p-4 md:p-5 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-1">
                  <h2 class="font-display text-sm md:text-base font-bold text-slate-800">Arus Kas 6 Bulan Terakhir</h2>
                  <div class="flex items-center gap-3 text-[10px] md:text-xs font-medium text-slate-600">
                    <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-sm bg-emerald-700"></span>Masuk</span>
                    <span class="flex items-center gap-1"><span class="w-2.5 h-2.5 rounded-sm bg-gold-500"></span>Keluar</span>
                  </div>
                </div>
                <p class="text-[11px] text-slate-400 mb-4">Ketuk bulan untuk melihat rincian nominal</p>

                <!-- Bar Chart -->
                <div class="grid grid-cols-6 gap-2 items-end h-40 pt-2 border-b border-slate-100 pb-2">
                  ${months
                    .map((m, idx) => {
                      const incHeight = Math.max(12, Math.round((m.income / maxVal) * 100));
                      const expHeight = Math.max(12, Math.round((m.expense / maxVal) * 100));
                      const isSelected = idx === this.selectedMonthIndex;
                      return `
                        <button
                          type="button"
                          data-month-idx="${idx}"
                          class="flex flex-col items-center justify-end h-full group rounded-xl p-1 transition-colors ${
                            isSelected ? 'bg-emerald-50/80 ring-1 ring-emerald-200' : 'hover:bg-slate-50'
                          }"
                        >
                          <div class="flex items-end gap-1.5 h-28 w-full justify-center">
                            <div class="w-2.5 md:w-3.5 rounded-t-md bg-emerald-700 transition-all" style="height: ${incHeight}%"></div>
                            <div class="w-2.5 md:w-3.5 rounded-t-md bg-gold-500 transition-all" style="height: ${expHeight}%"></div>
                          </div>
                          <span class="text-[10px] md:text-xs mt-1.5 font-semibold ${isSelected ? 'text-emerald-800' : 'text-slate-500'}">${m.month}</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </div>

              <!-- Detail Bulan Terpilih -->
              <div class="mt-3 flex items-center justify-between text-xs bg-slate-50 rounded-xl px-3 py-2.5">
                <span class="font-semibold text-slate-700">Bulan ${selectedMonth.month} 2026</span>
                <div class="flex items-center gap-3">
                  <span class="text-emerald-700 font-bold">+${H.formatRupiah(selectedMonth.income)}</span>
                  <span class="text-amber-700 font-bold">-${H.formatRupiah(selectedMonth.expense)}</span>
                </div>
              </div>
            </div>

            <!-- Grafik Donat Pengeluaran per Kategori -->
            <div class="bg-white rounded-3xl shadow-card border border-slate-100 p-4 md:p-5">
              <h2 class="font-display text-sm md:text-base font-bold text-slate-800 mb-4">Pengeluaran per Kategori</h2>
              <div class="flex flex-col sm:flex-row items-center gap-5">
                <div class="relative w-[130px] h-[130px] shrink-0">
                  <svg viewBox="0 0 110 110" class="w-full h-full -rotate-90">
                    <circle cx="55" cy="55" r="${radius}" fill="transparent" stroke="#F1F5F9" stroke-width="16" />
                    ${donutSegments}
                  </svg>
                  <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span class="text-[10px] text-slate-400 font-medium">Total</span>
                    <span class="text-xs font-bold text-slate-800">${categoryBreakdown.length} Kat.</span>
                  </div>
                </div>

                <div class="flex-1 w-full space-y-2.5 min-w-0">
                  ${
                    categoryBreakdown.length === 0
                      ? '<p class="text-xs text-slate-400 text-center sm:text-left">Belum ada data pengeluaran. Catat pengeluaran di menu Transaksi untuk melihat grafik kategori.</p>'
                      : categoryBreakdown
                          .map(
                            (item) => `
                      <div class="flex items-center justify-between gap-2 text-xs">
                        <div class="flex items-center gap-2 min-w-0">
                          <span class="w-2.5 h-2.5 rounded-full shrink-0" style="background-color: ${item.color};"></span>
                          <span class="text-slate-700 font-medium truncate">${H.escapeHtml(item.category)}</span>
                        </div>
                        <div class="text-right shrink-0">
                          <span class="font-bold text-slate-800">${item.percent}%</span>
                          <span class="text-[10px] text-slate-400 block">${H.formatRupiah(item.amount)}</span>
                        </div>
                      </div>
                    `
                          )
                          .join('')
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  mount(state) {
    const H = window.BarakahHelpers;

    document.querySelectorAll('[data-month-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedMonthIndex = parseInt(btn.getAttribute('data-month-idx'), 10);
        window.BarakahApp.renderCurrentPage();
      });
    });

    document.getElementById('btn-download-report')?.addEventListener('click', () => {
      this.downloadPdfReport(state || window.BarakahApp.state);
    });
  },

  downloadPdfReport(state) {
    const H = window.BarakahHelpers;
    if (!window.jspdf || !window.jspdf.jsPDF) {
      window.print();
      H.showToast('Menyiapkan tampilan cetak PDF.');
      return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();

    // Header Emerald
    doc.setFillColor(4, 120, 87);
    doc.rect(0, 0, pageWidth, 34, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('BarakahKu - Laporan Keuangan Syariah', 14, 16);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text('"Atur uang, raih berkah."', 14, 23);
    doc.text(`Dicetak: ${new Date().toLocaleDateString('id-ID')}`, pageWidth - 14, 23, { align: 'right' });

    // Info Pengguna
    let y = 44;
    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text(`Nama: ${state.userName || '-'}`, 14, y);
    doc.setFont('helvetica', 'normal');
    doc.text(`Profil: ${state.profile || 'Mahasiswa'}  |  Email: ${state.userEmail || '-'}`, 14, y + 6);

    // Ringkasan Keuangan
    y += 16;
    doc.setFillColor(236, 253, 245);
    doc.roundedRect(14, y, pageWidth - 28, 28, 3, 3, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(4, 120, 87);
    doc.text('Ringkasan Keuangan Bulan Ini', 18, y + 7);

    const surplus = state.monthlyIncome - state.monthlyExpense;
    const savingRate = state.monthlyIncome > 0 ? Math.max(0, Math.round((surplus / state.monthlyIncome) * 100)) : 0;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(30, 41, 59);
    doc.text(`Total Saldo Halal : ${H.formatRupiah(state.balance)}`, 18, y + 14);
    doc.text(`Pemasukan         : ${H.formatRupiah(state.monthlyIncome)}`, 18, y + 20);
    doc.text(`Pengeluaran       : ${H.formatRupiah(state.monthlyExpense)}`, 110, y + 14);
    doc.text(`Surplus (Rasio)   : ${H.formatRupiah(surplus)} (${savingRate}%)`, 110, y + 20);

    // Pengeluaran per Kategori
    y += 38;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Pengeluaran per Kategori', 14, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);

    const expenseTxs = state.transactions.filter((t) => t.type === 'pengeluaran');
    const totalExpense = expenseTxs.reduce((s, t) => s + t.amount, 0) || 1;
    const catMap = {};
    expenseTxs.forEach((t) => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount;
    });
    const cats = Object.entries(catMap).sort((a, b) => b[1] - a[1]);

    if (cats.length === 0) {
      doc.setTextColor(100, 116, 139);
      doc.text('Belum ada data pengeluaran.', 14, y);
      y += 8;
    } else {
      cats.forEach(([cat, amt]) => {
        const pct = Math.round((amt / totalExpense) * 100);
        doc.setTextColor(30, 41, 59);
        doc.text(`- ${cat}: ${H.formatRupiah(amt)} (${pct}%)`, 16, y);
        y += 6;
      });
    }

    // Riwayat Transaksi Terbaru
    y += 6;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 41, 59);
    doc.text('Riwayat Transaksi (Maks. 15 Terbaru)', 14, y);
    y += 7;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);

    const txs = state.transactions.slice(0, 15);
    if (txs.length === 0) {
      doc.setTextColor(100, 116, 139);
      doc.text('Belum ada transaksi tercatat.', 14, y);
    } else {
      txs.forEach((tx, idx) => {
        if (y > 275) {
          doc.addPage();
          y = 20;
        }
        const sign = tx.type === 'pemasukan' ? '+' : '-';
        const line = `${idx + 1}. [${H.formatDateIndo(tx.date)}] ${tx.category} - ${tx.note || '-'} (${sign}${H.formatRupiah(tx.amount)})`;
        doc.setTextColor(30, 41, 59);
        doc.text(line.slice(0, 95), 14, y);
        y += 6;
      });
    }

    doc.save('BarakahKu_Laporan_Keuangan.pdf');
    H.showToast('File PDF BarakahKu_Laporan_Keuangan.pdf berhasil diunduh!');
  }
};
