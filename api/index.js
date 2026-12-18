import app, { ready } from '../backend/src/index.js';

// Tunggu seed/startup selesai (penting di Vercel: instance cold-start dengan DB /tmp kosong)
export default async (req, res) => {
  await ready;
  return app(req, res);
};
