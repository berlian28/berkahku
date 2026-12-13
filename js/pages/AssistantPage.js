// Halaman 4: AI Assistant Syariah (AssistantPage.js) — Responsif Mobile & Desktop

window.AssistantPage = {
  isLoading: false,
  messages: [],

  welcomeMessage() {
    return {
      sender: 'ai',
      text: 'Assalamu\'alaikum! Saya **Asisten Syariah BarakahKu**. Ada yang bisa saya bantu terkait pengelolaan keuangan halal, zakat, atau perencanaan anggaran Anda hari ini?',
      principle: 'Prinsip Dasar: Harta adalah amanah yang harus dikelola secara halal, adil, dan penuh keberkahan.'
    };
  },

  resetChat() {
    this.messages = [this.welcomeMessage()];
    this.isLoading = false;
  },

  render() {
    if (this.messages.length === 0) this.messages = [this.welcomeMessage()];
    const H = window.BarakahHelpers;
    const I = window.BarakahIcons;
    const suggestions = window.BarakahData.aiSuggestions;

    return `
      <div class="animate-page flex flex-col min-h-full pb-4">
        <!-- Header -->
        <div class="bg-white border-b border-slate-100 px-5 pt-5 pb-3.5 sticky top-0 md:top-16 z-20">
          <div class="max-w-3xl mx-auto">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-2xl bg-emerald-700 text-gold-200 flex items-center justify-center shadow-sm relative shrink-0">
                ${I.sparkles('w-5 h-5')}
                <span class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white"></span>
              </div>
              <div class="flex-1 min-w-0">
                <h1 class="font-display text-base md:text-lg font-bold text-slate-800">AI Assistant Syariah</h1>
                <p class="text-[11px] md:text-xs text-emerald-700 font-medium">Didukung Gemini &bull; Khusus keuangan & hukum dasar keuangan syariah</p>
              </div>
              <button type="button" id="btn-ai-settings" class="shrink-0 px-2.5 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-[11px] font-semibold text-slate-600">
                ${window.getGeminiApiKey && window.getGeminiApiKey() ? 'API Key &#10003;' : 'Atur API Key'}
              </button>
            </div>

            <!-- Disclaimer Edukasi -->
            <div class="mt-3 px-3 py-2 rounded-xl bg-gold-50 border border-gold-200/80 text-[10px] md:text-[11px] text-amber-900 leading-snug">
              <strong>Disclaimer:</strong> Jawaban AI bersifat <em>edukasi keuangan syariah</em> (simulasi), bukan nasihat investasi resmi ataupun fatwa hukum mengikat.
            </div>
          </div>
        </div>

        <!-- Area Chat -->
        <div id="chat-messages" class="flex-1 w-full max-w-3xl mx-auto px-4 md:px-6 py-4 space-y-3.5">
          ${this.messages
            .map((msg) => {
              if (msg.sender === 'user') {
                return `
                  <div class="flex justify-end">
                    <div class="max-w-[82%] md:max-w-[70%] bg-emerald-700 text-white px-4 py-2.5 rounded-2xl rounded-tr-sm text-xs md:text-sm leading-relaxed shadow-sm">
                      ${H.escapeHtml(msg.text)}
                    </div>
                  </div>
                `;
              }
              return `
                <div class="flex items-start gap-2.5">
                  <div class="w-7 h-7 md:w-8 md:h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                    ${I.sparkles('w-4 h-4')}
                  </div>
                  <div class="max-w-[85%] md:max-w-[75%] bg-white border border-slate-100 rounded-2xl rounded-tl-sm p-3.5 md:p-4 shadow-card space-y-2">
                    <div class="text-xs md:text-sm text-slate-700 leading-relaxed whitespace-pre-line">${this.formatAiText(msg.text)}</div>
                    ${
                      msg.principle
                        ? `
                      <div class="pt-2 border-t border-slate-100">
                        <p class="text-[10px] md:text-[11px] font-semibold text-emerald-700">Rujukan Prinsip Syariah:</p>
                        <p class="text-[10px] md:text-[11px] text-slate-500 leading-snug mt-0.5">${H.escapeHtml(msg.principle)}</p>
                      </div>
                    `
                        : ''
                    }
                  </div>
                </div>
              `;
            })
            .join('')}
          ${
            this.isLoading
              ? `<div class="flex items-start gap-2.5">
                  <div class="w-7 h-7 md:w-8 md:h-8 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">${I.sparkles('w-4 h-4')}</div>
                  <div class="bg-white border border-slate-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-card text-xs text-slate-500 animate-pulse">Asisten sedang menyusun jawaban...</div>
                </div>`
              : ''
          }
        </div>

        <!-- 4 Tombol Saran Pertanyaan + Input Chat -->
        <div class="w-full max-w-3xl mx-auto px-4 md:px-6 pt-2 space-y-3 mt-auto">
          <div>
            <p class="text-[11px] font-semibold text-slate-500 mb-2">Saran Pertanyaan Populer:</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 md:gap-2">
              ${suggestions
                .map(
                  (q) => `
                  <button
                    type="button"
                    data-ai-suggest="${H.escapeHtml(q)}"
                    class="text-left px-3 py-2 rounded-xl bg-emerald-50/70 hover:bg-emerald-100/80 border border-emerald-200/70 text-xs font-medium text-emerald-800 transition-colors"
                  >
                    &ldquo;${H.escapeHtml(q)}&rdquo;
                  </button>
                `
                )
                .join('')}
            </div>
          </div>

          <form id="ai-chat-form" class="flex items-center gap-2 bg-white border border-slate-200 rounded-2xl p-1.5 shadow-sm">
            <input
              type="text"
              id="ai-input"
              maxlength="500"
              autocomplete="off"
              ${this.isLoading ? 'disabled' : ''}
              placeholder="Tulis pertanyaan keuangan syariah..."
              class="flex-1 px-3 py-2 text-xs md:text-sm text-slate-700 focus:outline-none bg-transparent"
            />
            <button
              type="submit"
              ${this.isLoading ? 'disabled' : ''}
              class="p-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white transition-colors shrink-0"
              title="Kirim pertanyaan"
            >
              ${I.send('w-4 h-4')}
            </button>
          </form>
        </div>
      </div>
    `;
  },

  formatAiText(text) {
    const escaped = window.BarakahHelpers.escapeHtml(text);
    return escaped
      .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-slate-900">$1</strong>')
      .replace(/`(.+?)`/g, '<code class="px-1 py-0.5 rounded bg-emerald-50 text-emerald-800 font-mono text-[11px]">$1</code>');
  },

  pushAi(text, principle = '') {
    this.messages.push({ sender: 'ai', text, principle });
  },

  async sendQuestion(question) {
    const q = question.trim();
    if (!q || this.isLoading) return;
    const H = window.BarakahHelpers;
    const GS = window.GeminiService;

    // Pertanyaan terlalu pendek/tak bermakna: tolak tanpa memanggil AI
    if (q.replace(/[^\p{L}\p{N}]/gu, '').length < 2) {
      this.messages.push({ sender: 'user', text: q });
      this.pushAi(GS.REFUSAL_TEXT);
      this.refresh();
      return;
    }

    const history = this.messages.slice(1); // tanpa pesan sambutan
    this.messages.push({ sender: 'user', text: q });
    this.isLoading = true;
    this.refresh();

    try {
      const res = await GS.askFinancialQuestion(q, history);
      this.pushAi(res.text, res.principle);
    } catch (err) {
      if (err.message === 'NO_GEMINI_KEY') {
        // Server belum punya key & pengguna belum memasukkan key sendiri
        this.messages.pop();
        this.isLoading = false;
        this.refresh();
        H.showToast('Masukkan API Key Gemini terlebih dahulu.', 'warning');
        GS.openKeySettings(() => {
          window.BarakahApp.renderCurrentPage();
          if (window.getGeminiApiKey()) this.sendQuestion(q);
        });
        return;
      }
      console.error('Gemini error:', err);
      let msg = 'Maaf, terjadi kendala saat menghubungi asisten. Silakan coba lagi.';
      if (err.message === 'NETWORK') msg = 'Tidak dapat terhubung ke internet/Gemini. Periksa koneksi Anda lalu coba lagi.';
      else if (err.status === 429) msg = 'Kuota Gemini sedang penuh. Tunggu beberapa saat lalu coba lagi.';
      else if (err.status === 400 || err.status === 403) msg = 'API Key Gemini tidak valid atau tidak punya akses. Periksa lewat tombol "API Key".';
      if (err.message && err.message !== 'NETWORK') msg += '\n\nDetail dari Google: ' + err.message;
      this.pushAi(msg);
    } finally {
      this.isLoading = false;
      this.refresh();
    }
  },

  refresh() {
    if (window.BarakahApp.currentPage !== 'assistant') return;
    window.BarakahApp.renderCurrentPage();
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    if (!this.isLoading) document.getElementById('ai-input')?.focus({ preventScroll: true });
  },

  mount() {
    if (this.messages.length === 0) this.messages = [this.welcomeMessage()];

    document.getElementById('btn-ai-settings')?.addEventListener('click', () => {
      window.GeminiService.openKeySettings(() => window.BarakahApp.renderCurrentPage());
    });

    document.querySelectorAll('[data-ai-suggest]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.sendQuestion(btn.getAttribute('data-ai-suggest'));
      });
    });

    document.getElementById('ai-chat-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('ai-input');
      if (input && input.value.trim()) {
        this.sendQuestion(input.value);
      }
    });
  }
};
