// Komponen Navigasi Responsif (Top Navbar di Desktop & Bottom Nav di Mobile)

window.BottomNav = {
  items: [
    { id: 'dashboard', label: 'Beranda', icon: () => window.BarakahIcons.home('w-5 h-5') },
    { id: 'transaksi', label: 'Transaksi', icon: () => window.BarakahIcons.plusCircle('w-5 h-5') },
    { id: 'assistant', label: 'AI Assistant', icon: () => window.BarakahIcons.sparkles('w-5 h-5') },
    { id: 'laporan', label: 'Laporan', icon: () => window.BarakahIcons.barChart('w-5 h-5') },
    { id: 'zakat', label: 'Zakat', icon: () => window.BarakahIcons.coins('w-5 h-5') }
  ],

  render(activePage) {
    const bottomEl = document.getElementById('bottom-nav');
    const topEl = document.getElementById('top-nav');

    if (activePage === 'login') {
      if (bottomEl) {
        bottomEl.className = 'hidden';
        bottomEl.innerHTML = '';
      }
      if (topEl) {
        topEl.className = 'hidden';
        topEl.innerHTML = '';
      }
      return;
    }

    // 1. Desktop Top Navbar (md:block)
    if (topEl) {
      topEl.className = 'hidden md:block sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm';
      topEl.innerHTML = `
        <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <button type="button" data-nav="dashboard" class="flex items-center gap-2.5 text-left">
            ${window.BarakahIcons.logo('w-9 h-9')}
            <div>
              <span class="font-display text-base font-bold text-emerald-800 block leading-none">BarakahKu</span>
              <span class="text-[11px] text-gold-600 font-medium">Atur uang, raih berkah.</span>
            </div>
          </button>

          <div class="flex items-center gap-1.5">
            ${this.items
              .map((item) => {
                const isActive = activePage === item.id;
                return `
                  <button
                    type="button"
                    data-nav="${item.id}"
                    class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-emerald-700 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
                    }"
                  >
                    ${item.icon()}
                    <span>${item.label}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          <button
            type="button"
            id="desktop-logout-btn"
            class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:border-rose-200 hover:bg-rose-50 text-xs font-semibold text-slate-600 hover:text-rose-700 transition-colors"
          >
            ${window.BarakahIcons.logout('w-4 h-4')}
            <span>Keluar</span>
          </button>
        </div>
      `;
    }

    // 2. Mobile Bottom Navigation (md:hidden)
    if (bottomEl) {
      bottomEl.className = 'md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200/80 shadow-nav z-40 px-2 py-1.5';
      bottomEl.innerHTML = `
        <div class="grid grid-cols-5 items-center max-w-md mx-auto">
          ${this.items
            .map((item) => {
              const isActive = activePage === item.id;
              const activeClass = isActive
                ? 'text-emerald-700 font-semibold'
                : 'text-slate-400 hover:text-emerald-600 font-medium';
              const pillBg = isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-transparent';
              return `
                <button
                  type="button"
                  data-nav="${item.id}"
                  class="flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl transition-colors ${activeClass}"
                >
                  <span class="px-2.5 py-1 rounded-full transition-colors ${pillBg}">
                    ${item.icon()}
                  </span>
                  <span class="text-[11px] leading-tight tracking-tight">${item.label}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }

    document.querySelectorAll('[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.BarakahApp.navigate(btn.getAttribute('data-nav'));
      });
    });

    document.getElementById('desktop-logout-btn')?.addEventListener('click', () => {
      window.BarakahApp.confirmLogout();
    });
  }
};
