# Bubu & Dudu ($BUBUDU) — Web3 Meme Coin PWA

Landing page **Web3 Meme Coin Progressive Web App (PWA)** bergaya **Retro Groovy Neo-Brutalist** untuk komunitas **Bubu & Dudu ($BUBUDU)**, dibangun dengan **React 19 + Vite + Express + TypeScript**, **Tailwind CSS v4**, **Recharts**, **Lucide React**, **Firebase Authentication**, dan **PostgreSQL (Cloud SQL + Drizzle ORM)**.

---

## Fitur Utama

1. **Navbar & PWA Install Prompt**
   - Navigasi smooth-scroll (`About`, `Tokenomics`, `Roadmap`, `How to Buy`).
   - Tombol **Install App** berbasis `beforeinstallprompt` + modal panduan instalasi iOS Safari / Desktop.
2. **Hero Section & Contract Address (CA)**
   - Headline **Fredoka** dengan ilustrasi roket Bubu & Dudu.
   - Tombol **Copy CA** dengan state feedback `Copied!`.
   - Modal simulasi **Connect Wallet** (Phantom & MetaMask UI demo).
3. **Marquee Ticker Berjalan**
   - Informasi token tanpa putus (`$BUBUDU`, `0% TAX`, `LP BURNED`, `100% COMMUNITY`).
4. **Tokenomics & Kalkulator Konversi USD/SOL**
   - Grafik donat interaktif **Recharts** (`70% LP Burned`, `15% Community`, `10% Marketing`, `5% Team`).
   - Kalkulator estimasi cepat `USD / SOL → $BUBUDU` + tombol **Simpan Simulasi** ke database PostgreSQL.
5. **Roadmap 3 Fase**
   - Kartu berjenjang (`Phase 1: Launch`, `Phase 2: Spread the Love`, `Phase 3: Moon Mission`) dengan stiker Astronot.
6. **How to Buy (4 Langkah Ramah Pemula)**
   - Panduan lengkap dari menyiapkan wallet hingga swap ke `$BUBUDU`.
7. **Papan Pesan Komunitas (PostgreSQL + Google Sign-In)**
   - Pengunjung dapat membaca pesan komunitas secara publik.
   - Pengguna yang login dengan Google dapat mengirim pesan dukungan, memberi *like*, serta menghapus pesan sendiri dan melihat riwayat simulasi kalkulator tersimpan.
8. **Dukungan PWA Lengkap**
   - `public/manifest.json`, service worker auto-update (`vite-plugin-pwa`), indikator mode offline, dan ikon PNG lengkap (`192×192`, `512×512`, `maskable 512×512`, `apple-touch-icon.png`).

---

## Tampilan Asset

Semua aset branding dan pratinjau fitur tersimpan di folder [`Tampilan Asset/`](./Tampilan%20Asset/):

- `logo-bubudu-1x1.png` (`1024 × 1024`, rasio 1:1) — Logo koin + nama `$BUBUDU`.
- `thumbnail-1920x720.png` (`1920 × 720`, landscape) — Thumbnail banner lengkap dengan teks fitur aplikasi.
- `01-hero-rocket-showcase.png` (`1280 × 720`) — Showcase Hero, Copy CA & Connect Wallet.
- `02-tokenomics-showcase.png` (`1280 × 720`) — Showcase Tokenomics & Kalkulator.
- `03-roadmap-showcase.png` (`1280 × 720`) — Showcase Roadmap 3 Fase & Komunitas.
- `04-coin-logo-original.png` (`2048 × 2048`) — File logo koin resolusi penuh.

---

## Struktur Database PostgreSQL

Skema database didefinisikan di `src/db/schema.ts` menggunakan **Drizzle ORM** (`dialect: 'postgresql'`):

- **`users`** — menyimpan `id`, `uid` (Firebase Auth UID unik), `email`, `display_name`, `created_at`.
- **`community_messages`** — menyimpan pesan komunitas (`user_id`, `author_name`, `mood`, `message`, `likes_count`, `created_at`).
- **`saved_estimates`** — menyimpan riwayat simulasi kalkulator pengguna (`user_id`, `currency`, `amount`, `usd_value`, `estimated_bubudu`, `note`, `created_at`).

---

## Cara Instalasi & Menjalankan Secara Lokal

### Prasyarat
- **Node.js** versi `20+` (disarankan LTS)
- **npm** versi `10+`
- **PostgreSQL** `14+` (atau Google Cloud SQL for PostgreSQL)

### 1. Clone & Install Dependensi
```bash
npm install
```

### 2. Siapkan Environment Variables
Salin `.env.example` menjadi `.env` lalu isi kredensial PostgreSQL milikmu:
```bash
cp .env.example .env
```

Variabel yang digunakan:
```env
SQL_HOST="localhost"
SQL_DB_NAME="bubudu_db"
SQL_USER="nama_user_aplikasi"
SQL_PASSWORD="password_user_aplikasi"
SQL_ADMIN_USER="postgres"
SQL_ADMIN_PASSWORD="password_admin_postgres"
```

> Di lingkungan AI Studio / Cloud Run, variabel `SQL_*` dan koneksi Unix socket Cloud SQL disuntikkan otomatis.

### 3. Terapkan Skema Database PostgreSQL
```bash
npm run db:push
```

### 4. Jalankan Server Development (Full-Stack Express + Vite)
```bash
npm run dev
```
Buka aplikasi di browser: `http://localhost:3000`

### 5. Build & Jalankan Produksi
```bash
npm run build
NODE_ENV=production npm start
```

---

## Cara Install sebagai PWA (Aplikasi)

- **Android (Chrome):** Buka website → ketuk tombol **Install App** di navbar (atau menu `⋮` → **Install app**).
- **iOS (Safari):** Buka website → ketuk ikon **Share** → pilih **Add to Home Screen** → ketuk **Add**.
- **Desktop (Chrome / Edge):** Klik tombol **Install App** di navbar atau ikon **Install** di sisi kanan address bar.

---

## Disclaimer

`$BUBUDU` adalah proyek meme coin berbasis komunitas yang dibuat untuk tujuan hiburan dan demo aplikasi Web3 PWA. Token ini tidak memiliki nilai intrinsik dan tidak menjanjikan imbal hasil finansial. Selalu lakukan riset mandiri (DYOR).
