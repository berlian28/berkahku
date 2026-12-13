@'
// Konfigurasi Gemini API untuk BarakahKu
// Biarkan apiKey kosong. Masukkan key lewat tombol "Atur API Key" di halaman Asisten.
// Dapatkan API Key gratis di: https://aistudio.google.com/apikey

window.GEMINI_CONFIG = {
  apiKey: ''
};

window.getGeminiApiKey = function () {
  const saved = localStorage.getItem('barakahku_gemini_api_key');
  if (saved && saved.trim()) return saved.trim();
  if (window.GEMINI_CONFIG && window.GEMINI_CONFIG.apiKey && window.GEMINI_CONFIG.apiKey.trim()) {
    return window.GEMINI_CONFIG.apiKey.trim();
  }
  return '';
};
'@ | Set-Content -Encoding UTF8 js\config\gemini.js