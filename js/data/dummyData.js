// Data Dummy & Konfigurasi Awal BarakahKu

window.BarakahData = {
  profiles: {
    Mahasiswa: {
      name: 'Vania Qonita Sari',
      roleLabel: 'Mahasiswa',
      greetingSub: 'Semangat kuliah & jaga amanah keuanganmu',
      defaultBalance: 0,
      monthlyIncome: 0,
      monthlyExpense: 0,
      zakatTarget: 62500,
      zakatPaid: 0,
    },
    Pekerja: {
      name: 'Vania Qonita Sari',
      roleLabel: 'Pekerja Muda',
      greetingSub: 'Kelola gaji penuh berkah dan bebas riba',
      defaultBalance: 0,
      monthlyIncome: 0,
      monthlyExpense: 0,
      zakatTarget: 187500,
      zakatPaid: 0,
    },
    Keluarga: {
      name: 'Vania Qonita Sari',
      roleLabel: 'Keluarga',
      greetingSub: 'Wujudkan rumah tangga sakinah & mapan syariah',
      defaultBalance: 0,
      monthlyIncome: 0,
      monthlyExpense: 0,
      zakatTarget: 312500,
      zakatPaid: 0,
    }
  },

  categories: {
    pengeluaran: [
      { id: 'Makanan', label: 'Makanan', color: '#047857' },
      { id: 'Transportasi', label: 'Transportasi', color: '#0EA5E9' },
      { id: 'Pendidikan', label: 'Pendidikan', color: '#8B5CF6' },
      { id: 'Tagihan', label: 'Tagihan', color: '#F59E0B' },
      { id: 'Sedekah', label: 'Sedekah', color: '#D4A017' },
      { id: 'Belanja', label: 'Belanja', color: '#EC4899' },
      { id: 'Kesehatan', label: 'Kesehatan', color: '#14B8A6' },
      { id: 'Lainnya', label: 'Lainnya', color: '#64748B' }
    ],
    pemasukan: [
      { id: 'Gaji / Uang Saku', label: 'Gaji / Uang Saku', color: '#047857' },
      { id: 'Freelance', label: 'Freelance', color: '#10B981' },
      { id: 'Beasiswa', label: 'Beasiswa', color: '#0EA5E9' },
      { id: 'Bagi Hasil Syariah', label: 'Bagi Hasil Syariah', color: '#D4A017' },
      { id: 'Bonus', label: 'Bonus', color: '#8B5CF6' },
      { id: 'Lainnya', label: 'Lainnya', color: '#64748B' }
    ]
  },

  initialTransactions: [],

  savingsGoals: [
    {
      id: 'goal-1',
      title: 'Dana Darurat Halal',
      target: 10000000,
      current: 0,
      tag: 'Prioritas Utama',
      color: '#047857'
    },
    {
      id: 'goal-2',
      title: 'Tabungan Kurban 1448H',
      target: 3500000,
      current: 0,
      tag: 'Ibadah',
      color: '#D4A017'
    },
    {
      id: 'goal-3',
      title: 'Upgrade Laptop Kuliah/Kerja',
      target: 8000000,
      current: 0,
      tag: 'Produktivitas',
      color: '#0EA5E9'
    }
  ],

  monthlyReport6Months: [
    { month: 'Jul', income: 0, expense: 0 },
    { month: 'Agu', income: 0, expense: 0 },
    { month: 'Sep', income: 0, expense: 0 },
    { month: 'Okt', income: 0, expense: 0 },
    { month: 'Nov', income: 0, expense: 0 },
    { month: 'Des', income: 0, expense: 0 }
  ],

  ribaKeywords: [
    'bunga',
    'paylater',
    'pinjol',
    'riba',
    'rentenir',
    'kredit berbunga',
    'denda keterlambatan'
  ],

  aiSuggestions: [
    'Berapa zakat penghasilan saya?',
    'Apakah cicilan kartu kredit termasuk riba?',
    'Rekomendasi investasi syariah untuk pemula',
    'Cara menyusun anggaran bulanan'
  ],

  aiResponses: {
    'Berapa zakat penghasilan saya?': {
      answer:
        'Zakat penghasilan (zakat profesi) dihitung sebesar **2,5%** dari penghasilan bruto atau bersih apabila telah mencapai **nisab** setara **85 gram emas per tahun** (sekitar Rp 119.000.000/tahun atau ± Rp 9.916.000/bulan dengan asumsi emas Rp 1.400.000/gram).\n\nContoh: Jika penghasilan Anda Rp 10.000.000/bulan, maka zakatnya adalah `2,5% × Rp 10.000.000 = Rp 250.000/bulan`. Jika belum mencapai nisab, Anda tetap sangat dianjurkan bersedekah sesuai kemampuan.',
      principle:
        'QS. Al-Baqarah: 267 ("Nafkahkanlah sebagian dari hasil usahamu yang baik-baik") & Fatwa MUI No. 3 Tahun 2003 tentang Zakat Penghasilan.'
    },
    'Apakah cicilan kartu kredit termasuk riba?': {
      answer:
        'Kartu kredit konvensional pada umumnya mengandung unsur **riba (fadhl/nasi\'ah)** karena adanya bunga atas tagihan yang dicicil maupun denda keterlambatan yang menjadi pendapatan bank.\n\nSebagai alternatif yang aman secara syariah, Anda dapat menggunakan **kartu pembiayaan syariah (Syariah Card)** yang memakai akad *kafalah*, *qardh*, dan *ijarah* tanpa bunga berbunga, atau bertransaksi menggunakan kartu debit sesuai saldo tersedia.',
      principle:
        'QS. Al-Baqarah: 275 ("Allah telah menghalalkan jual beli dan mengharamkan riba") & Fatwa DSN-MUI No. 54/DSN-MUI/X/2006 tentang Syariah Card.'
    },
    'Rekomendasi investasi syariah untuk pemula': {
      answer:
        'Untuk pemula (termasuk mahasiswa dan pekerja muda), pilihlah instrumen yang **terdaftar di OJK, berlabel syariah (DES/DSN-MUI), dan risikonya terukur**:\n\n1. **Reksa Dana Pasar Uang Syariah**: modal mulai Rp 10.000–Rp 100.000, likuid, cocok untuk dana darurat.\n2. **Sukuk Ritel / Sukuk Tabungan (SBSN)**: dijamin negara, imbal hasil bagi hasil/ujrah.\n3. **Tabungan Emas Syariah**: menjaga nilai aset dari inflasi jangka panjang.\n4. **Saham Syariah (ISSI/JII)**: untuk tujuan jangka panjang > 5 tahun.',
      principle:
        'Prinsip Investasi Syariah: Bebas Maysir (judi), Gharar (ketidakjelasan), dan Riba, serta berinvestasi pada sektor halal.'
    },
    'Cara menyusun anggaran bulanan': {
      answer:
        'Anda dapat menerapkan metode **Anggaran Berkah 50-30-20 Syariah**:\n\n- **10% (Kewajiban & Kebaikan)**: Zakat (2,5% jika wajib), infaq, sedekah, dan bakti orang tua — sisihkan di awal gajian.\n- **50% (Kebutuhan Pokok)**: Makan, kos/kontrakan, transportasi, tagihan.\n- **20% (Tabungan & Investasi Halal)**: Dana darurat, tabungan kurban/umrah.\n- **20% (Gaya Hidup & Pengembangan Diri)**: Buku, kursus, hiburan wajar tanpa berutang/paylater.',
      principle:
        'QS. Al-Furqan: 67 — Prinsip *qawama* (pertengahan/seimbang), tidak boros (*israf*) dan tidak kikir.'
    }
  }
};
