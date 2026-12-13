// Proxy serverless Vercel untuk Gemini. API key disimpan di Environment Variable
// GEMINI_API_KEY (Vercel -> Settings -> Environment Variables), tidak pernah dikirim ke browser.

// Urutan pertama = model default (dipakai juga jika frontend mengirim model lama/tidak dikenal).
// Bisa diganti tanpa edit kode lewat Environment Variable GEMINI_MODELS (pisahkan dengan koma).
const ALLOWED_MODELS = (process.env.GEMINI_MODELS || 'gemini-3.8-flash,gemini-2.5-flash')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const MAX_BODY_CHARS = 4 * 1024 * 1024; // ±4 MB (foto struk yang sudah dikompres)
const WINDOW_MS = 60 * 1000;
const MAX_REQ_PER_WINDOW = 20; // per IP per menit (best-effort, in-memory)
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > MAX_REQ_PER_WINDOW;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.status(405).json({ error: { message: 'Method not allowed' } });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(503).json({ error: { message: 'NO_SERVER_KEY' } });
    return;
  }

  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) {
    res.status(429).json({ error: { message: 'Terlalu banyak permintaan. Coba lagi sebentar lagi.' } });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch (e) {
      body = null;
    }
  }
  if (!body || typeof body !== 'object' || !body.payload || typeof body.payload !== 'object') {
    res.status(400).json({ error: { message: 'Permintaan tidak valid.' } });
    return;
  }
  if (JSON.stringify(body.payload).length > MAX_BODY_CHARS) {
    res.status(413).json({ error: { message: 'Data terlalu besar.' } });
    return;
  }

  const model = ALLOWED_MODELS.includes(body.model) ? body.model : ALLOWED_MODELS[0];
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

  try {
    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify(body.payload)
    });
    const data = await upstream.json().catch(() => ({}));
    res.status(upstream.status).json(data);
  } catch (e) {
    res.status(502).json({ error: { message: 'Gagal menghubungi Gemini.' } });
  }
};
