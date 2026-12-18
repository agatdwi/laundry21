import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import os from 'node:os';

import authRoutes from './routes/auth.js';
import customerRoutes from './routes/customers.js';
import serviceRoutes from './routes/services.js';
import transactionRoutes from './routes/transactions.js';
import userRoutes from './routes/users.js';
import notificationRoutes from './routes/notifications.js';
import dashboardRoutes from './routes/dashboard.js';
import pool from './config/db.js';
import { seedDatabase } from './seed.js';

if (!process.env.VERCEL) {
  dotenv.config();
}

const app = express();

const allowedOrigins = [
  'http://localhost:5173', 'http://localhost:5174',
  'http://127.0.0.1:5173', 'http://127.0.0.1:5174',
  'http://localhost:3000',
];

if (process.env.VERCEL) {
  allowedOrigins.push('https://aira-laundry.vercel.app');
}

if (process.env.CORS_ORIGIN) {
  allowedOrigins.push(process.env.CORS_ORIGIN);
}

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(null, true);
    }
  },
  credentials: true,
}));
app.use(express.json());

app.get('/api/health', (_, res) => {
  res.json({ success: true, message: 'Laundry 21 API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/users', userRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/dashboard', dashboardRoutes);
// Lazy-load route laporan (PDFKit/ExcelJS berat) agar cold-start function ringan
let reportsRouter;
app.use('/api/reports', async (req, res, next) => {
  try {
    reportsRouter ??= (await import('./routes/reports.js')).default;
    return reportsRouter(req, res, next);
  } catch (err) {
    return next(err);
  }
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ success: false, message: 'Terjadi kesalahan server' });
});

async function start() {
  try {
    const [svc] = await pool.query('SELECT COUNT(*) as count FROM services');
    if (Number(svc[0]?.count ?? 0) === 0) {
      console.log('🌱 Database empty, running seed...');
      await seedDatabase();
    }
  } catch (err) {
    console.error('Seed check failed:', err.message);
  }

  if (!process.env.VERCEL) {
    const PORT = process.env.PORT || 3001;
    // Bind semua interface (0.0.0.0) agar bisa diakses via IP WiFi/LAN dari HP/device lain
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🧺 Laundry 21 API running on http://localhost:${PORT}`);
      const lanUrls = Object.values(os.networkInterfaces())
        .flat()
        .filter((i) => i && i.family === 'IPv4' && !i.internal)
        .map((i) => `http://${i.address}:${PORT}`);
      for (const url of lanUrls) console.log(`   ➜ Network: ${url}`);
    });
  }
}

const ready = start();

export { ready };
export default app;
