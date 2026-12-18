<p align="center">
  <img src="public/logo.webp" alt="Laundry 21" width="420">
</p>

<h1 align="center">Laundry 21 — Sistem Informasi Manajemen Layanan Laundry</h1>

<p align="center">
  <strong>"WE DO YOUR LAUNDRY"</strong> — Fabric Care and Kilo's<br>
  Sistem informasi manajemen laundry berbasis web dengan 5 role pengguna (RBAC),
  dashboard analitik, pembayaran Rupiah, dan dukungan akses dari HP via jaringan WiFi yang sama.
</p>

---

## 📸 Screenshot Aplikasi

### Halaman Publik

**Landing Page**

![Landing Page](screenshots/01-landing.png)

**Halaman Login**

![Halaman Login](screenshots/02-login.png)

**Halaman Registrasi**

![Halaman Registrasi](screenshots/03-register.png)

### Dashboard Admin

**Dashboard Admin**

![Dashboard Admin](screenshots/04-dashboard-admin.png)

**Manajemen Transaksi**

![Manajemen Transaksi](screenshots/05-transaksi.png)

**Modal Transaksi Baru**

![Modal Transaksi Baru](screenshots/06-transaksi-baru.png)

**Data Pelanggan**

![Data Pelanggan](screenshots/07-pelanggan.png)

**Modal Tambah Pelanggan**

![Modal Tambah Pelanggan](screenshots/08-tambah-pelanggan.png)

**Manajemen Layanan**

![Manajemen Layanan](screenshots/09-layanan.png)

**Status Laundry**

![Status Laundry](screenshots/10-status.png)

**Pembayaran**

![Pembayaran](screenshots/11-pembayaran.png)

**Laporan & Analitik**

![Laporan dan Analitik](screenshots/12-laporan.png)

**Manajemen Pengguna**

![Manajemen Pengguna](screenshots/13-pengguna.png)

**Profil Saya**

![Profil Saya](screenshots/14-profil.png)

### Dashboard Pelanggan

**Dashboard Pelanggan**

![Dashboard Pelanggan](screenshots/15-dashboard-pelanggan.png)

**Pesan Laundry (Pelanggan)**

![Pesan Laundry](screenshots/16-pesan-pelanggan.png)

---

## ✨ Fitur Utama

### 5 Role Pengguna (RBAC)

- **Pelanggan** — Registrasi, pesan laundry, pantau status cucian, riwayat transaksi, pembayaran, notifikasi
- **Admin** — Manajemen penuh: pengguna, pelanggan, layanan, transaksi, pembayaran, laporan
- **Kasir** — Input transaksi baru, pembayaran tunai/transfer, cetak nota
- **Pegawai Laundry** — Update status pengerjaan cucian
- **Pemilik Usaha** — Dashboard bisnis, analitik pendapatan, monitoring kinerja

### Status Laundry

`Diterima → Dicuci → Dikeringkan → Disetrika → Dikemas → Selesai → Diambil`

### Fitur Lainnya

- Landing page publik dengan katalog layanan (kiloan, satuan, dry cleaning, setrika uap)
- Form transaksi baru dalam modal yang konsisten dengan form tambah pelanggan
- Semua nominal uang dalam **Rupiah (Rp/IDR)**
- Dark Mode / Light Mode
- Notifikasi (laundry diterima, diproses, selesai, pembayaran)
- Pencarian & filter transaksi/pelanggan
- Export laporan PDF & Excel, cetak/unduh nota transaksi
- Frontend dapat diakses dari HP via IP WiFi (auto-deteksi, API lewat proxy Vite)

## 🛠️ Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite 6, Tailwind CSS 4, Recharts, Lucide Icons, Sonner, React Router |
| Backend | Node.js, Express 4, JWT Authentication |
| Database | SQLite (default, tanpa setup) / MySQL (opsional) |
| Laporan | Export PDF (PDFKit), Export Excel (ExcelJS) |

## 🚀 Cara Menjalankan

### Prasyarat
- Node.js 18+

### 1. Install Dependencies

```bash
# Frontend (di root proyek)
npm install

# Backend
cd backend
npm install
```

### 2. Siapkan Database

Database **SQLite aktif secara default** — tidak perlu setup MySQL. File database dibuat di `backend/data/aira_laundry.db`. Jika database masih kosong, backend akan menjalankan seed otomatis saat pertama kali start. Untuk menjalankan seed secara manual:

```bash
cd backend
npm run seed
```

> **Opsi MySQL/MariaDB:** set `DB_TYPE=mysql` di `backend/.env`, sesuaikan kredensial, lalu seed.
> Error `auth_gssapi_client` di XAMPP? Tetap pakai SQLite (`DB_TYPE=sqlite`) — sudah cukup untuk development, atau jalankan script perbaikan `backend/scripts/fix-xampp-mysql.ps1` (PowerShell, Administrator).

### 3. Jalankan Aplikasi

**Cara cepat — frontend & backend sekaligus dalam satu terminal:**

```bash
npm run dev:all
```

**Atau dua terminal terpisah:**

```bash
# Terminal 1 — Backend API (port 3001)
npm run dev:backend

# Terminal 2 — Frontend (port 5173)
npm run dev
```

Lalu buka **http://localhost:5173**.

### 📱 Akses dari HP via WiFi

Frontend berjalan dengan `host: true` (0.0.0.0). Saat `npm run dev` dijalankan, Vite mencetak URL jaringan, misalnya:

```
➜  Local:   http://localhost:5173/
➜  Network: http://192.168.x.x:5173/
```

Buka URL **Network** tersebut dari HP yang terhubung ke WiFi/router yang sama. Alamat API terdeteksi otomatis (frontend memakai `/api` lewat proxy Vite ke backend port 3001), jadi tidak ada yang perlu diubah di HP. Backend juga mencetak URL WiFi-nya sendiri (`http://192.168.x.x:3001`) saat start.

### Build Produksi

```bash
npm run build        # build frontend ke folder dist/
npm run preview:lan  # preview hasil build (port 4173, juga bisa diakses via WiFi)
```

## 🔑 Akun Demo

Password semua akun demo: **`password123`**

| Nama | Role | Email |
|------|------|-------|
| Agat Dwi Subaktiyan | Admin | admin@laundry21.com |
| Annisah Apriyati Rahma | Kasir | kasir@laundry21.com |
| M. Bintang Rajabbi | Pegawai | pegawai@laundry21.com |
| Galang Parmato | Pemilik | pemilik@laundry21.com |
| Yusi Putri Maharani | Pelanggan | pelanggan@laundry21.com |
| Andi Khairul Akbar | Pegawai | andi.khairul@laundry21.com |
| M. Rohid Abiyyu | Pegawai | rohid.abiyyu@laundry21.com |
| Shofi Marwaningrum | Pegawai | shofi@laundry21.com |
| Seliya Fajarwati | Pegawai | seliya@laundry21.com |

Akun demo juga tersedia sebagai tombol cepat di halaman login.

## 📁 Struktur Proyek

```
├── backend/
│   ├── database/schema.sql    # Skema MySQL (opsional)
│   └── src/
│       ├── routes/            # API endpoints (auth, customers, services, transactions, ...)
│       ├── middleware/        # JWT auth & RBAC
│       ├── config/            # Koneksi database (SQLite/MySQL)
│       └── seed.js            # Data demo (pengguna, layanan, pelanggan)
├── public/
│   ├── logo.webp              # Logo Laundry 21 (wordmark)
│   ├── logo-icon.webp         # Ikon gantungan + "21"
│   └── favicon.png/svg
├── screenshots/               # Screenshot semua halaman (ditampilkan di README ini)
├── src/
│   ├── app/App.tsx            # Router & layout utama
│   ├── components/            # Layout, sidebar, notifikasi, UI primitives, landing
│   ├── contexts/              # Auth context
│   ├── lib/                   # API client & types
│   └── pages/                 # Halaman per modul (Dashboard, Transaksi, Pelanggan, ...)
└── vite.config.ts             # Konfigurasi Vite (host WiFi + proxy /api ke backend)
```

## 🔌 API Endpoints

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/api/auth/register` | Registrasi pelanggan |
| POST | `/api/auth/login` | Login JWT |
| GET | `/api/dashboard` | Data dashboard per role |
| GET/POST | `/api/customers` | CRUD pelanggan |
| GET/POST | `/api/services` | CRUD layanan |
| GET/POST | `/api/transactions` | CRUD transaksi |
| PUT | `/api/transactions/:id/status` | Update status laundry |
| PUT | `/api/transactions/:id/payment` | Update pembayaran |
| GET | `/api/notifications` | Notifikasi pengguna |
| GET | `/api/reports/export/pdf` | Export laporan PDF |
| GET | `/api/reports/export/excel` | Export laporan Excel |
| GET | `/api/reports/receipt/:id` | Cetak nota transaksi |

## 📍 Lokasi & Kontak

- **Alamat:** Komp. Pertokoan Villa Gading, Mayang, Kota Jambi
- **WhatsApp:** [0811-7480-021](https://wa.me/628117480021)
- **Instagram:** [@laundry.21](https://instagram.com/laundry.21)

## 👥 Kredit

© Laundry 21 — Mayang, Kota Jambi. Created by **Kelompok Kelas C SI**.
