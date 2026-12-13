// Helper formatting & UI utilities untuk BarakahKu

window.BarakahHelpers = {
  formatRupiah(amount) {
    const num = Number(amount) || 0;
    const abs = Math.abs(Math.round(num));
    const formatted = abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (num < 0 ? '-Rp ' : 'Rp ') + formatted;
  },

  formatDateIndo(dateStr) {
    if (!dateStr) return '-';
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
      'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
    ];
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    const year = parts[0];
    const monthIdx = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    return `${day} ${months[monthIdx] || ''} ${year}`;
  },

  checkRibaPotential(text) {
    if (!text) return false;
    const lower = text.toLowerCase();
    return window.BarakahData.ribaKeywords.some((kw) => lower.includes(kw));
  },

  escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  },

  showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const styles = {
      success: 'bg-emerald-700 text-white border-emerald-800',
      warning: 'bg-amber-500 text-white border-amber-600',
      info: 'bg-slate-800 text-white border-slate-900'
    };

    const toast = document.createElement('div');
    toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-lg border text-sm font-medium transition-all duration-300 opacity-0 -translate-y-2 ${styles[type] || styles.success}`;
    toast.innerHTML = `
      <span class="shrink-0">${type === 'warning' ? window.BarakahIcons.alert('w-4 h-4') : window.BarakahIcons.checkCircle('w-4 h-4')}</span>
      <span class="flex-1 leading-snug">${window.BarakahHelpers.escapeHtml(message)}</span>
    `;

    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.remove('opacity-0', '-translate-y-2');
    });

    setTimeout(() => {
      toast.classList.add('opacity-0', '-translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  },

  openModal(htmlContent) {
    const modal = document.getElementById('modal-container');
    if (!modal) return;
    modal.innerHTML = htmlContent;
    modal.classList.remove('hidden');
  },

  closeModal() {
    const modal = document.getElementById('modal-container');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.innerHTML = '';
  }
};
