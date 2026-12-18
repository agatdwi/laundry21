import app, { ready } from '../backend/src/index.js';

// Handler bersama untuk semua route /api di Vercel.
// Tunggu startup/seed selesai dulu (penting di cold-start dengan DB /tmp kosong).
export default async (req, res) => {
  await ready;
  // Pulihkan path asli jika routing Vercel pernah memangkasnya ke '/api'
  const matched = req.headers?.['x-matched-path'];
  if (matched && matched.startsWith('/api/') && !req.url?.startsWith('/api/')) {
    const qIndex = req.url?.indexOf('?') ?? -1;
    req.url = matched + (qIndex >= 0 ? req.url.slice(qIndex) : '');
  }
  return app(req, res);
};
