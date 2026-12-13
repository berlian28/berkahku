// Halaman 3: Input Transaksi (TransactionPage.js) — Responsif Mobile & Desktop

window.TransactionPage = {
  txType: 'pengeluaran',
  selectedCategory: 'Makanan',
  amount: '',
  date: new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10),
  note: '',

  render() {
    const H = window.BarakahHelpers;
    const I = window.BarakahIcons;
    const categories = window.BarakahData.categories[this.txType] || [];
    const hasRibaWarning = H.checkRibaPotential(this.selectedCategory) || H.checkRibaPotential(this.note);

    return `
      <div class="animate-page pb-6">
        <!-- Header -->
        <div class="bg-white border-b border-slate-100 px-5 pt-6 pb-4 sticky top-0 md:top-16 z-20">
          <div class="max-w-4xl mx-auto flex items-center justify-between">
            <div>
              <h1 class="font-display text-lg md:text-xl font-bold text-slate-800">Catat Transaksi</h1>
              <p class="text-xs text-slate-500">Pastikan setiap transaksi halal & tercatat rapi</p>
            </div>
            <button
              type="button"
              id="btn-scan-receipt"
              class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs font-semibold transition-colors"
            >
              ${I.camera('w-4 h-4')}
              Scan Struk
            </button>
          </div>
        </div>

        <div class="max-w-4xl mx-auto px-4 md:px-6 pt-4 md:pt-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
          <form id="transaction-form" class="md:col-span-7 bg-white rounded-3xl shadow-card border border-slate-100 p-4 md:p-6 space-y-4">
            <!-- Pilih Jenis: Pemasukan / Pengeluaran -->
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-2">Jenis Transaksi</label>
              <div class="grid grid-cols-2 bg-slate-100 p-1 rounded-2xl">
                <button
                  type="button"
                  data-tx-type="pengeluaran"
                  class="py-2.5 text-xs font-bold rounded-xl transition-all ${
                    this.txType === 'pengeluaran'
                      ? 'bg-white text-rose-600 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }"
                >
                  Pengeluaran
                </button>
                <button
                  type="button"
                  data-tx-type="pemasukan"
                  class="py-2.5 text-xs font-bold rounded-xl transition-all ${
                    this.txType === 'pemasukan'
                      ? 'bg-white text-emerald-700 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }"
                >
                  Pemasukan
                </button>
              </div>
            </div>

            <!-- Nominal -->
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1.5">Nominal (Rp)</label>
              <div class="relative">
                <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">Rp</span>
                <input
                  type="number"
                  id="tx-amount"
                  min="100"
                  step="100"
                  required
                  value="${H.escapeHtml(this.amount)}"
                  placeholder="0"
                  class="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 font-display text-lg font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700"
                />
              </div>
              <div class="flex flex-wrap gap-1.5 mt-2">
                ${[25000, 50000, 100000, 250000]
                  .map(
                    (val) => `
                    <button
                      type="button"
                      data-quick-amount="${val}"
                      class="px-2.5 py-1 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-[11px] font-medium text-slate-600 hover:text-emerald-700 transition-colors"
                    >
                      ${H.formatRupiah(val)}
                    </button>
                  `
                  )
                  .join('')}
              </div>
            </div>

            <!-- Kategori -->
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-2">Kategori</label>
              <div class="grid grid-cols-3 sm:grid-cols-4 gap-2">
                ${categories
                  .map((cat) => {
                    const active = this.selectedCategory === cat.id;
                    return `
                      <button
                        type="button"
                        data-tx-cat="${H.escapeHtml(cat.id)}"
                        class="px-2 py-2 rounded-xl border text-xs font-medium truncate transition-all ${
                          active
                            ? 'border-emerald-700 bg-emerald-50 text-emerald-800 font-semibold ring-1 ring-emerald-700/20'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-emerald-300'
                        }"
                      >
                        ${H.escapeHtml(cat.label)}
                      </button>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <!-- Tanggal -->
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1.5">Tanggal</label>
              <input
                type="date"
                id="tx-date"
                value="${H.escapeHtml(this.date)}"
                required
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700"
              />
            </div>

            <!-- Catatan -->
            <div>
              <label class="block text-xs font-semibold text-slate-600 mb-1.5">Catatan</label>
              <textarea
                id="tx-note"
                rows="2"
                placeholder="Contoh: Makan siang, infaq masjid, atau coba ketik 'paylater' / 'bunga'..."
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-700"
              >${H.escapeHtml(this.note)}</textarea>
            </div>

            <!-- Peringatan Potensi Riba -->
            <div
              id="riba-warning-box"
              class="${hasRibaWarning ? 'flex' : 'hidden'} items-start gap-2.5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800"
            >
              <span class="shrink-0 mt-0.5 text-rose-600">${I.alert('w-5 h-5')}</span>
              <div>
                <p class="text-xs font-bold">Transaksi ini berpotensi mengandung riba.</p>
                <p class="text-[11px] text-rose-700 mt-0.5 leading-relaxed">
                  Hindari skema bunga, denda keterlambatan, paylater berbunga, atau pinjol konvensional. Pertimbangkan pembayaran tunai atau akad syariah tanpa bunga.
                </p>
              </div>
            </div>

            <!-- Tombol Simpan -->
            <button
              type="submit"
              class="w-full py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 active:scale-[0.99] text-white font-semibold text-sm shadow-soft transition-all"
            >
              Simpan Transaksi
            </button>
          </form>

          <!-- Panel Samping Info Syariah (Desktop & Mobile) -->
          <div class="md:col-span-5 space-y-4">
            <div class="bg-emerald-50/80 border border-emerald-200/70 rounded-2xl p-4 flex items-start gap-3">
              <span class="text-emerald-700 shrink-0 mt-0.5">${I.shieldCheck('w-5 h-5')}</span>
              <div>
                <h2 class="font-display text-xs font-bold text-emerald-900">Detektor Riba Otomatis</h2>
                <p class="text-[11px] text-emerald-800 mt-1 leading-relaxed">
                  BarakahKu memindai catatan transaksi Anda untuk mendeteksi kata kunci seperti <em>bunga</em>, <em>paylater</em>, atau <em>pinjol</em> demi menjaga keberkahan harta.
                </p>
              </div>
            </div>

            <div class="bg-white rounded-2xl shadow-card border border-slate-100 p-4 space-y-2">
              <h2 class="font-display text-xs font-bold text-slate-800">Panduan Pencatatan Berkah</h2>
              <ul class="text-[11px] text-slate-600 space-y-1.5 list-disc pl-4">
                <li>Catat pengeluaran sekecil apa pun agar arus kas transparan.</li>
                <li>Gunakan fitur <strong>Scan Struk</strong> untuk mengisi nominal, kategori, dan catatan secara otomatis dari foto struk.</li>
                <li>Sisihkan kategori <strong>Sedekah</strong> secara rutin untuk menambah progres kebaikan di Dashboard.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  /* ================= Scan Struk ================= */

  // Perkecil gambar (maks 1600px) agar upload ke Gemini cepat; kembalikan data URL JPEG
  compressImage(fileOrBlob) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(fileOrBlob);
      const img = new Image();
      img.onload = () => {
        const max = 1600;
        const ratio = Math.min(1, max / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * ratio);
        canvas.height = Math.round(img.height * ratio);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('BAD_IMAGE'));
      };
      img.src = url;
    });
  },

  applyScanResult(r) {
    const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    this.txType = 'pengeluaran';
    this.selectedCategory = r.category;
    this.amount = String(r.amount);
    this.date = r.date || today;
    this.note = (r.note || 'Hasil scan struk') + (r.ribaHint ? ' [struk memuat bunga/denda]' : '');
  },

  openScanModal() {
    const H = window.BarakahHelpers;
    const I = window.BarakahIcons;
    const self = this;
    const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    let stream = null;

    const stopCamera = () => {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
        stream = null;
      }
    };
    const closeAll = () => {
      stopCamera();
      H.closeModal();
    };
    const shell = (inner) => `
      <div class="bg-white w-full max-w-[420px] rounded-t-3xl md:rounded-3xl p-5 shadow-2xl animate-page max-h-[92vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-display text-sm font-bold text-slate-800">Scan Struk dengan AI</h3>
          <button type="button" id="close-scan-modal" class="text-xs text-slate-400 hover:text-slate-600">Tutup</button>
        </div>
        ${inner}
      </div>`;
    const bindClose = () => document.getElementById('close-scan-modal')?.addEventListener('click', closeAll);

    // Proses file/blob -> kompres -> kirim ke Gemini
    const processFile = async (file) => {
      if (!file) return;
      if (!/^image\//.test(file.type) && !/\.(jpe?g|png|webp|heic|heif)$/i.test(file.name || '')) {
        H.showToast('Pilih file gambar (JPG, PNG, atau WEBP).', 'warning');
        return;
      }
      stopCamera();
      let dataUrl;
      try {
        dataUrl = await self.compressImage(file);
      } catch (e) {
        H.showToast('Gambar tidak bisa dibaca. Coba format JPG/PNG.', 'warning');
        showPick();
        return;
      }
      showProcessing(dataUrl);
      const res = await window.GeminiService.scanReceiptImage(dataUrl);
      if (res.ok) showResult(dataUrl, res.data);
      else showError(dataUrl, res.reason);
    };

    const showPick = () => {
      stopCamera();
      H.openModal(
        shell(`
        <div id="scan-drop" class="rounded-2xl border-2 border-dashed border-emerald-200 bg-emerald-50/50 p-5 text-center">
          <div class="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-2">${I.camera('w-5 h-5')}</div>
          <p class="text-xs font-semibold text-slate-700">Foto atau unggah struk belanja Anda</p>
          <p class="text-[11px] text-slate-500 mt-1">${isTouch ? 'Ambil foto langsung atau pilih dari galeri/penyimpanan.' : 'Pilih file dari komputer, seret ke sini, atau pakai webcam.'}</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
            <button type="button" id="scan-camera-btn" class="py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold">${isTouch ? 'Ambil Foto' : 'Gunakan Kamera'}</button>
            <button type="button" id="scan-file-btn" class="py-2.5 rounded-xl bg-white border border-emerald-300 hover:bg-emerald-50 text-emerald-800 text-xs font-semibold">Pilih dari Penyimpanan</button>
          </div>
        </div>
        <input type="file" id="scan-file-input" accept="image/*,.heic,.heif" class="hidden" />
        <input type="file" id="scan-capture-input" accept="image/*" capture="environment" class="hidden" />
        <p class="text-[11px] text-slate-400 text-center mt-3">Pastikan seluruh struk terlihat jelas dan tidak buram.</p>
      `)
      );
      bindClose();

      const fileInput = document.getElementById('scan-file-input');
      const capInput = document.getElementById('scan-capture-input');
      document.getElementById('scan-file-btn')?.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => processFile(e.target.files?.[0]));
      capInput.addEventListener('change', (e) => processFile(e.target.files?.[0]));

      document.getElementById('scan-camera-btn')?.addEventListener('click', () => {
        if (isTouch) capInput.click(); // kamera bawaan HP
        else showWebcam(); // webcam desktop
      });

      const drop = document.getElementById('scan-drop');
      ['dragenter', 'dragover'].forEach((ev) =>
        drop.addEventListener(ev, (e) => {
          e.preventDefault();
          drop.classList.add('bg-emerald-100');
        })
      );
      ['dragleave', 'drop'].forEach((ev) =>
        drop.addEventListener(ev, (e) => {
          e.preventDefault();
          drop.classList.remove('bg-emerald-100');
        })
      );
      drop.addEventListener('drop', (e) => processFile(e.dataTransfer?.files?.[0]));
    };

    const showWebcam = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        H.showToast('Kamera tidak tersedia di browser ini. Pilih file dari penyimpanan.', 'warning');
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1920 } }, audio: false });
      } catch (e) {
        H.showToast('Akses kamera ditolak/tidak ada. Pilih file dari penyimpanan.', 'warning');
        return;
      }
      H.openModal(
        shell(`
        <div class="rounded-2xl overflow-hidden bg-black"><video id="scan-video" autoplay playsinline muted class="w-full max-h-[55vh] object-contain"></video></div>
        <div class="grid grid-cols-2 gap-2 mt-3">
          <button type="button" id="scan-back-btn" class="py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Kembali</button>
          <button type="button" id="scan-shot-btn" class="py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold">Ambil Gambar</button>
        </div>
      `)
      );
      bindClose();
      const video = document.getElementById('scan-video');
      video.srcObject = stream;
      document.getElementById('scan-back-btn')?.addEventListener('click', showPick);
      document.getElementById('scan-shot-btn')?.addEventListener('click', () => {
        if (!video.videoWidth) return;
        const c = document.createElement('canvas');
        c.width = video.videoWidth;
        c.height = video.videoHeight;
        c.getContext('2d').drawImage(video, 0, 0);
        c.toBlob((blob) => processFile(blob), 'image/jpeg', 0.92);
      });
    };

    const showProcessing = (dataUrl) => {
      H.openModal(
        shell(`
        <div class="relative rounded-2xl overflow-hidden bg-slate-900 border border-emerald-500/40">
          <img src="${dataUrl}" alt="Struk" class="w-full max-h-[48vh] object-contain opacity-80" />
          <div class="scan-line absolute top-2 left-4 right-4 h-0.5 bg-emerald-400 shadow-[0_0_10px_#34d399]"></div>
        </div>
        <p class="text-xs font-semibold text-emerald-700 text-center mt-3">Gemini sedang membaca struk...</p>
      `)
      );
      bindClose();
    };

    const showResult = (dataUrl, r) => {
      H.openModal(
        shell(`
        <div class="flex gap-3">
          <img src="${dataUrl}" alt="Struk" class="w-20 h-20 rounded-xl object-cover border border-slate-200 shrink-0" />
          <div class="min-w-0 flex-1 text-xs space-y-1">
            <p class="text-[11px] font-semibold text-emerald-700">Struk berhasil dibaca</p>
            <p class="font-display text-lg font-bold text-slate-800">${H.formatRupiah(r.amount)}</p>
            <p class="text-slate-600">${H.escapeHtml(r.category)}${r.date ? ' &bull; ' + H.escapeHtml(H.formatDateIndo(r.date)) : ''}</p>
            <p class="text-slate-500 truncate">${H.escapeHtml(r.note || '-')}</p>
          </div>
        </div>
        ${r.ribaHint ? '<p class="mt-3 text-[11px] text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-2.5">Struk ini tampak memuat bunga/denda. Periksa kehalalannya.</p>' : ''}
        <p class="text-[11px] text-slate-400 mt-3">Hasil AI bisa keliru &mdash; periksa kembali di formulir sebelum menyimpan.</p>
        <div class="grid grid-cols-2 gap-2 mt-3">
          <button type="button" id="scan-retry-btn" class="py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Scan Ulang</button>
          <button type="button" id="apply-scan-result" class="py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold">Gunakan Hasil Scan</button>
        </div>
      `)
      );
      bindClose();
      document.getElementById('scan-retry-btn')?.addEventListener('click', showPick);
      document.getElementById('apply-scan-result')?.addEventListener('click', () => {
        self.applyScanResult(r);
        closeAll();
        window.BarakahApp.renderCurrentPage();
        H.showToast('Struk berhasil dipindai! Silakan periksa & simpan.');
      });
    };

    const showError = (dataUrl, reason) => {
      const msgs = {
        NO_GEMINI_KEY: 'API Key Gemini belum diatur. Atur dulu agar AI bisa membaca struk.',
        NOT_RECEIPT: 'Gambar ini tidak tampak seperti struk/nota. Coba foto struk yang lebih jelas.',
        NO_AMOUNT: 'Total pembayaran tidak terbaca. Foto ulang dengan pencahayaan lebih baik.',
        UNREADABLE: 'Hasil AI tidak bisa dipahami. Coba scan ulang.',
        NETWORK: 'Tidak dapat terhubung ke Gemini. Periksa koneksi internet Anda.',
        API_ERROR: 'Gemini menolak permintaan (API Key tidak valid atau kuota habis).',
        BAD_IMAGE: 'Format gambar tidak didukung.'
      };
      H.openModal(
        shell(`
        <img src="${dataUrl}" alt="Struk" class="w-full max-h-[30vh] object-contain rounded-xl border border-slate-200 bg-slate-50" />
        <p class="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl p-3 mt-3 leading-relaxed">${H.escapeHtml(msgs[reason] || 'Scan gagal.')}</p>
        <div class="grid grid-cols-2 gap-2 mt-3">
          <button type="button" id="scan-retry-btn" class="py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50">Coba Lagi</button>
          ${
            reason === 'NO_GEMINI_KEY' || reason === 'API_ERROR'
              ? '<button type="button" id="scan-key-btn" class="py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold">Atur API Key</button>'
              : '<button type="button" id="scan-manual-btn" class="py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold">Isi Manual</button>'
          }
        </div>
      `)
      );
      bindClose();
      document.getElementById('scan-retry-btn')?.addEventListener('click', showPick);
      document.getElementById('scan-manual-btn')?.addEventListener('click', closeAll);
      document.getElementById('scan-key-btn')?.addEventListener('click', () =>
        window.GeminiService.openKeySettings(() => self.openScanModal())
      );
    };

    showPick();
  },

  mount() {
    const H = window.BarakahHelpers;

    document.querySelectorAll('[data-tx-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.txType = btn.getAttribute('data-tx-type');
        const firstCat = window.BarakahData.categories[this.txType][0]?.id || 'Lainnya';
        this.selectedCategory = firstCat;
        window.BarakahApp.renderCurrentPage();
      });
    });

    document.querySelectorAll('[data-tx-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedCategory = btn.getAttribute('data-tx-cat');
        window.BarakahApp.renderCurrentPage();
      });
    });

    document.querySelectorAll('[data-quick-amount]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.amount = btn.getAttribute('data-quick-amount');
        const input = document.getElementById('tx-amount');
        if (input) input.value = this.amount;
      });
    });

    document.getElementById('tx-amount')?.addEventListener('input', (e) => {
      this.amount = e.target.value;
    });

    document.getElementById('tx-date')?.addEventListener('change', (e) => {
      this.date = e.target.value;
    });

    document.getElementById('tx-note')?.addEventListener('input', (e) => {
      this.note = e.target.value;
      const warnBox = document.getElementById('riba-warning-box');
      const isRiba = H.checkRibaPotential(this.selectedCategory) || H.checkRibaPotential(this.note);
      if (warnBox) {
        warnBox.classList.toggle('hidden', !isRiba);
        warnBox.classList.toggle('flex', isRiba);
      }
    });

    // Scan Struk (kamera / pilih file dari penyimpanan) -> dibaca Gemini
    document.getElementById('btn-scan-receipt')?.addEventListener('click', () => this.openScanModal());

    // Submit form
    document.getElementById('transaction-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const numAmount = Number(this.amount);
      if (!numAmount || numAmount <= 0) {
        H.showToast('Masukkan nominal transaksi yang valid.', 'warning');
        return;
      }

      const ribaFlag = H.checkRibaPotential(this.selectedCategory) || H.checkRibaPotential(this.note);

      window.BarakahApp.addTransaction({
        type: this.txType,
        amount: numAmount,
        category: this.selectedCategory,
        date: this.date || new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10),
        note: this.note.trim() || this.selectedCategory,
        ribaFlag
      });

      this.amount = '';
      this.note = '';
      window.BarakahApp.renderCurrentPage();

      if (ribaFlag) {
        H.showToast('Transaksi disimpan dengan peringatan potensi riba.', 'warning');
      } else {
        H.showToast('Alhamdulillah, transaksi berhasil disimpan!');
      }
    });
  }
};
