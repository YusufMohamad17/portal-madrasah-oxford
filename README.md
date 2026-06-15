# 🕌 Portal Madrasah Aliyah Unggulan & Panduan Deployment Cloudflare

Selamat datang di repositori resmi **Portal Madrasah Aliyah Unggulan (MAU)**. Aplikasi web ini mengusung desain bersih, modern, dan akademis tingkat tinggi yang terinspirasi oleh standar estetika **Oxford University (`ox.ac.uk`)**. 

Unduhan ini mencakup portal interaktif publik (berita, agenda, profil sekolah), rancangan jadwal pelajaran (kurikulum), kalkulator simulasi beasiswa masuk (PPDB), asisten koreksi lembar jawaban (CBT), serta panduan implementasi infrastruktur Cloudflare (KV, R2, Pages) terintegrasi secara komprehensif.

---

## 🗺️ Peta Dokumentasi & Struktur Direktori

Dokumentasi ini disusun dengan seksama agar memudahkan tim pengembang melanjutkan pemeliharaan jangka panjang:

```bash
portal-madrasah-oxford/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Otomatisasi CI/CD GitHub Actions terhubung Cloudflare Pages
├── public/                     
│   └── assets/                 # Aset umum (logo madrasah, dokumen lampiran digital)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Navigasi Oxford Style, menu drawer, & bilah pencarian
│   │   ├── Hero.tsx            # Selamat datang, stats sekolah, & tombol pintas (bento)
│   │   ├── AnnouncementsAndEvents.tsx   # Pengisi daftar Pengumuman & Agenda kegiatan
│   │   ├── KurikulumSchedules.tsx       # Jadwal belajar & syllabus integrasi asrama harian
│   │   ├── PpdbSection.tsx     # Bor pendaftaran & kalkulator beasiswa hafalan Qur'an
│   │   ├── KoreksiJawaban.tsx  # Alat bantu asesmen (grader) lembar jawaban
│   │   ├── CloudflareGuide.tsx # Dasbor panduan teknis operasional (Panduan ini)
│   │   └── Footer.tsx          # Kontak Humas, jalinan asrama, alumni, & dewan guru
│   ├── App.tsx                 # Orkestrasi router internal state menu utama
│   ├── data.ts                 # Database mock static (Tenaga pengajar, Berita, Event)
│   ├── types.ts                # Deklarasi tipe data TypeScript (Type-Safety)
│   ├── index.css               # Setup Tailwind CSS v4 & Google Font "Playfair Display"
│   └── main.tsx                # Titik masuk rendering React virtual DOM
├── package.json                # Daftar modul/dependensi & skrip kompilasi
├── tsconfig.json               # Konfigurasi compiler ketat TypeScript
└── vite.config.ts              # Konfigurasi plugin React & Tailwind CSS compiler
```

---

## 🚀 Panduan Penerbitan Manual (Web Dashboard - Tanpa CLI)

Sesuai tuntutan efisiensi operasional tim IT Madrasah, peluncuran dapat dilangsungkan sepenuhnya melalui browser tanpa mengetikkan perintah terminal hitam (No-CLI):

### 1. Unggah Kode ke GitHub (Metode Drag and Drop)
1. Buat repositori baru di [GitHub](https://github.com) dengan nama `portal-madrasah-oxford`. Biarkan opsi *Initialize this repository with* dalam keadaan kosong.
2. Pada halaman repositori kosong, klik pranala kecil bertuliskan **"uploading an existing file"**.
3. Seret dan letakkan (drag & drop) seluruh berkas proyek Anda ke area unggah, **KECUALI** folder `node_modules` dan folder `dist`.
4. Isi kotak komentar di bagian paling bawah dengan teks `"Peluncuran Perdana Portal Madrasah"`, kemudian klik tombol hijau **"Commit changes"**.

### 2. Hubungkan ke Cloudflare Pages
1. Masuk ke [Cloudflare Dashboard](https://dash.cloudflare.com).
2. Di menu kiri, pilih **"Workers & Pages"** → **"Create application"**.
3. Tekan tab **"Pages"** di sudut kanan atas, lalu klik tombol biru **"Connect to Git"**.
4. Selesaikan otentikasi akun GitHub Anda, pilih repositori `portal-madrasah-oxford` yang baru saja dibuat, lalu klik **"Begin setup"**.
5. Sesuaikan isian kompilasi (Vite Preset):
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
6. Klik **"Save and Deploy"** dan tunggu 1-2 menit hingga proses hosting selesai.

### 3. Mengaktifkan KV & R2 di Cloudflare
- **KV Namespace (Database Kunci):** Ke menu **"Workers & Pages" → "KV"** → klik **"Create a namespace"** → beri nama `MADRASAH_KV_PROD` → tekan **"Add"**.
- **R2 Storage (Penyimpanan Berkas):** Ke menu **"R2"** → klik **"Create bucket"** → beri nama `madrasah-storage-r2` → tekan **"Create bucket"**.

### 4. Menghubungkan (Binding) KV & R2 ke Pages
1. Klik nama projek Pages Anda di dasbor Cloudflare Pages.
2. Arahkan ke tab **"Settings"** → pilih menu samping **"Functions"**.
3. Cari bagian **"KV namespace bindings"** → klik **"Add binding"** di bagian Production:
   - **Variable name:** `MADRASAH_KV_DB`
   - **KV namespace:** `MADRASAH_KV_PROD`
4. Cari bagian **"R2 bucket bindings"** → klik **"Add binding"** di bagian Production:
   - **Variable name:** `MADRASAH_R2_BUCKET`
   - **R2 bucket:** `madrasah-storage-r2`
5. Tekan **"Save"** dan lakukan redeploy agar binding aktif secara sempurna.

---

## 🤖 Otomatisasi Penerbitan dengan GitHub Actions (CI/CD)

Sebagai alternatif proses manual, Anda dapat mengaktifkan integrasi berkelanjutan agar setiap kali Anda melakukan perbuahan kode di GitHub, aplikasi Anda akan dikompilasi secara otomatis:

### 1. Daftarkan Rahasia Repositori di GitHub Secrets
Buka Repositori GitHub Anda → pilih tab **"Settings"** → kolom kiri **"Secrets and variables"** → **"Actions"** → klik **"New repository secret"**:
- **Secret 1:** `CLOUDFLARE_API_TOKEN` (Dapatkan token ini dari halaman profil akun Cloudflare Pages Anda).
- **Secret 2:** `CLOUDFLARE_ACCOUNT_ID` (Dapat disalin dari halaman muka dasbor utama Cloudflare).

### 2. File Konfigurasi Kerja (Workflow)
File ini telah disediakan di dalam repositori pada jalur `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Cloudflare Pages

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      deployments: write
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js (V20)
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install Dependencies
        run: npm ci

      - name: Build Static Files
        run: npm run build

      - name: Deploy to Cloudflare Pages
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: 'madrasah-oxford-portal'
          directory: 'dist'
          gitBranch: 'main'
```

---

## 🔒 Panduan Migrasi Data yang Aman (Dev ⇆ Prod)

1. **Pemisahan Lingkungan:** Selalu gunakan `.env.local` saat menguji integrasi API atau database simulasi di komputer lokal. Jangan arahkan API Key atau bucket R2 Produksi ke server lokal guna menghemat operasional gratis bulanan.
2. **Pembatasan Akses (CORS):** Batasi kebijakan CORS pada bucket produksi R2 agar hanya menerima permintaan asal domain utama madrasah Anda (misalnya `aliyahunggulan.sch.id`).
3. **Pencadangan Rutin:** Manfaatkan jalur REST API Cloudflare luar untuk mengunduh salinan berkas KV secara terencana (backup mingguan).

---

## 🛠️ Langkah Menjalankan Aplikasi di Komputer Lokal

1. Ekstrak berkas proyek di komputer Anda.
2. Buka aplikasi terminal/command prompt pada folder proyek tersebut dan jalankan:
   ```bash
   npm install
   ```
3. Mulai server pengembangan lokal:
   ```bash
   npm run dev
   ```
4. Buka peramban browser Anda di alamat `http://localhost:3000` untuk berinteraksi langsung.

---

*Amanah, Unggul, Kompetitif, Berwawasan Teknologi Global & Rujukan Oxford-Style Web Framework.*
