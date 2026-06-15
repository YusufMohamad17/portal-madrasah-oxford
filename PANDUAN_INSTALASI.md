# 📚 PANDUAN LENGKAP INSTALASI & DEPLOYMENT PORTAL MADRASAH
### React 19 + Vite + Tailwind CSS v4 + Cloudflare Pages (D1 + R2 + KV)
### Versi: 1.1 | Bahasa: Indonesia

Panduan ini disusun secara komprehensif untuk membantu Tim IT Madrasah melakukan instalasi di komputer lokal (Development) serta melakukan deployment secara online di infrastruktur Cloudflare (Production).

---

## 📋 DAFTAR ISI
1. [Persyaratan Sistem](#1-persyaratan-sistem)
2. [Langkah 1: Setup Proyek di Komputer Lokal (Development)](#2-langkah-1-setup-proyek-di-komputer-lokal-development)
3. [Langkah 2: Setup Database & Storage di Dashboard Cloudflare](#3-langkah-2-setup-database--storage-di-dashboard-cloudflare)
4. [Langkah 3: Deploy ke Cloudflare Pages via GitHub](#4-langkah-3-deploy-ke-cloudflare-pages-via-github)
5. [Langkah 4: Konfigurasi Binding (Koneksi) D1, R2, dan KV](#5-langkah-4-konfigurasi-binding-koneksi-d1-r2-dan-kv)
6. [Langkah 5: Verifikasi & Uji Coba Fitur](#6-langkah-5-verifikasi--uji-coba-fitur)
7. [F.A.Q & Troubleshooting](#7-faq--troubleshooting)

---

## 1. PERSYARATAN SISTEM

### A. Kebutuhan Perangkat Lunak Lokal
* **Node.js**: Versi 20 LTS (direkomendasikan) atau versi 18 ke atas.
* **NPM** (bawaan Node.js) atau **Yarn** / **PNPM**.
* **Git**: Untuk mengunggah kode ke GitHub.

### B. Kebutuhan Akun Layanan Cloud
* **Akun GitHub**: Untuk menyimpan repositori kode secara aman dan memicu otomatisasi CI/CD.
* **Akun Cloudflare**: Akses gratis ke Cloudflare Pages, D1 (SQL Database), R2 (Object Storage), dan KV (Key-Value) sudah lebih dari cukup untuk menampung traffic madrasah.

---

## 2. LANGKAH 1: SETUP PROYEK DI KOMPUTER LOKAL (DEVELOPMENT)

### 2.1 Ekstrak & Masuk ke Folder Proyek
1. Ekstrak file portal madrasah yang telah diunduh di komputer Anda.
2. Buka terminal (Command Prompt / PowerShell / Git Bash) dan arahkan ke folder proyek tersebut:
   ```bash
   cd /path/to/portal-mabl-main/portal-mabl-main
   ```

### 2.2 Install Dependencies
Install modul Node.js yang dibutuhkan oleh Vite, React, dan Tailwind CSS:
```bash
npm install
```

### 2.3 Konfigurasi Wrangler Lokal
Pastikan file `wrangler.toml` sudah ada di root folder proyek Anda. File ini mengonfigurasi emulator lokal Cloudflare agar binding KV, R2, dan D1 dapat berjalan di komputer Anda.

Isi bawaan file `wrangler.toml`:
```toml
name = "madrasah-oxford-portal"
pages_build_output_dir = "dist"

[[kv_namespaces]]
binding = "MADRASAH_KV_DB"
id = "YOUR_KV_NAMESPACE_ID"

[[r2_buckets]]
binding = "MADRASAH_R2_BUCKET"
bucket_name = "madrasah-storage-r2"

[[d1_databases]]
binding = "DB"
database_name = "MADRASAH_D1_PROD"
database_id = "YOUR_D1_DATABASE_ID"
database_internal_directory = ".wrangler/state/v3/d1"
```

### 2.4 Jalankan Server Emulator Lokal (Wrangler Dev)
Untuk menjalankan aplikasi secara penuh lengkap dengan backend serverless dan emulator database SQLite:
```bash
npx wrangler pages dev dist --d1=DB --kv=MADRASAH_KV_DB --r2=MADRASAH_R2_BUCKET
```
* **Catatan**: 
  - Wrangler akan mengompilasi folder `/functions` dan menyediakannya di alamat `http://localhost:8788`.
  - Database lokal, KV cache, dan R2 storage lokal akan tersimpan di dalam folder tersembunyi `.wrangler/` di proyek Anda.
  - Data berita, dewan guru, dan agenda akan dibuat dan diisi secara otomatis (**auto-seeding**) pada pemanggilan API pertama.

---

## 3. LANGKAH 2: SETUP DATABASE & STORAGE DI DASHBOARD CLOUDFLARE

Sebelum menghubungkan website ke Cloudflare Pages, kita harus menyiapkan database D1, KV, dan R2 di dasbor Cloudflare.

### 3.1 Membuat D1 SQL Database (Database Utama)
1. Login ke [dasbor Cloudflare](https://dash.cloudflare.com).
2. Di menu navigasi sebelah kiri, klik **Workers & Pages** → **D1**.
3. Klik tombol biru **Create database**.
4. Pilih opsi **Dashboard** (manual).
5. Masukkan nama database: `MADRASAH_D1_PROD`
6. Klik **Create**. Catat/salin **Database ID** yang muncul (berupa string acak panjang) untuk diinput ke `wrangler.toml` jika diperlukan kelak.

### 3.2 Membuat KV Namespace (Penyimpanan Key-Value)
1. Di dasbor Cloudflare, masuk ke **Workers & Pages** → **KV**.
2. Klik tombol **Create a namespace** di pojok kanan atas.
3. Beri nama namespace: `MADRASAH_KV_PROD`
4. Klik **Add**.

### 3.3 Membuat R2 Bucket (Penyimpanan Media & Gambar)
1. Di dasbor Cloudflare, klik menu **R2** di bilah kiri.
2. Klik **Create bucket**.
3. Beri nama bucket: `madrasah-storage-r2`
4. Klik **Create bucket**.

---

## 4. LANGKAH 3: DEPLOY KE CLOUDFLARE PAGES VIA GITHUB

### 4.1 Hubungkan Kode ke GitHub
1. Buat repositori baru di akun [GitHub](https://github.com) Anda dengan nama `portal-madrasah-oxford`. Jangan centang inisialisasi README atau gitignore.
2. Unggah seluruh folder proyek Anda ke repositori tersebut.
   * *Tips Cepat (Drag & Drop)*: Klik link **"uploading an existing file"** di halaman repositori kosong GitHub Anda, seret semua file proyek Anda **KECUALI** folder `node_modules`, `.wrangler`, dan `dist`, lalu klik **Commit changes**.

### 4.2 Koneksikan GitHub ke Cloudflare Pages
1. Buka dasbor Cloudflare → **Workers & Pages** → **Create application**.
2. Pilih tab **Pages** di atas, lalu klik tombol biru **Connect to Git**.
3. Selesaikan integrasi dengan masuk ke akun GitHub Anda, pilih repositori `portal-madrasah-oxford`, lalu klik **Begin setup**.
4. Konfigurasikan parameter build sebagai berikut:
   * **Framework preset**: `Vite`
   * **Build command**: `npm run build`
   * **Build output directory**: `dist`
5. Klik **Save and Deploy**. Tunggu 1-2 menit hingga status build berubah menjadi sukses.

---

## 5. LANGKAH 4: KONFIGURASI BINDING (KONEKSI) D1, R2, DAN KV

Setelah deployment statis awal berhasil, kita wajib mengaitkan (binding) resource D1, R2, dan KV yang telah kita buat pada Langkah 2 ke proyek Pages kita.

### 5.1 Menghubungkan KV Namespace
1. Buka halaman proyek Pages Anda di dasbor Cloudflare.
2. Klik tab **Settings** di menu atas → pilih **Functions** di bilah kiri.
3. Gulir ke bawah ke bagian **KV namespace bindings**, klik **Add binding** pada kolom **Production**:
   * **Variable name**: `MADRASAH_KV_DB` *(Harus ditulis sama persis)*
   * **KV namespace**: Pilih `MADRASAH_KV_PROD`
4. Klik **Save**.

### 5.2 Menghubungkan R2 Storage
1. Di halaman **Settings** → **Functions** yang sama, gulir ke bagian **R2 bucket bindings**.
2. Klik **Add binding** pada kolom **Production**:
   * **Variable name**: `MADRASAH_R2_BUCKET` *(Harus ditulis sama persis)*
   * **R2 bucket**: Pilih `madrasah-storage-r2`
3. Klik **Save**.

### 5.3 Menghubungkan D1 Database
1. Di halaman **Settings** → **Functions** yang sama, gulir ke bagian **D1 database bindings**.
2. Klik **Add binding** pada kolom **Production**:
   * **Variable name**: `DB` *(Penting: Harus bernama DB)*
   * **D1 database**: Pilih `MADRASAH_D1_PROD`
3. Klik **Save**.

### 5.4 ⚠️ LANGKAH WAJIB: Build Ulang Rilis (Retry Deployment)
Cloudflare tidak menerapkan perubahan binding secara otomatis ke rilis yang sedang berjalan. Anda wajib memicu build ulang rilis agar binding aktif:
1. Klik tab **Deployments** di bagian atas halaman proyek Pages Anda.
2. Cari rilis terbaru (paling atas), klik tombol titik tiga di sebelah kanan, dan pilih **Retry deployment**.
3. Tunggu hingga proses build selesai. Website Anda kini resmi terhubung ke database cloud D1, storage R2, dan KV secara live!

---

## 6. LANGKAH 5: VERIFIKASI & UJI COBA FITUR

### 6.1 Buka Website Anda
Buka alamat domain publik gratis yang disediakan Cloudflare Pages (misal: `https://madrasah-oxford-portal.pages.dev`).

### 6.2 Cek Sync Status Bar
Perhatikan bagian atas konten halaman utama, tepat di bawah Navbar. Anda akan melihat tulisan:
`Menyinkronkan data dengan database Cloudflare D1...` selama 1-2 detik, kemudian statusnya akan sukses. Ini menandakan data berita, dewan guru, dan agenda berhasil ditarik langsung dari database D1 Cloudflare.

### 6.3 Masuk ke Panel Administrator (CMS)
1. Klik menu **Admin Portal** di pojok kanan atas navbar.
2. Di sini Anda dapat mengelola:
   * **Warta Berita**: Tambahkan artikel baru.
   * **Agenda Kegiatan**: Tambahkan agenda rapat/kajian.
   * **Manajemen Dewan Guru**: Daftarkan nama guru baru.

### 6.4 Uji Coba Upload Gambar ke R2
1. Pada menu **Manajemen Dewan Guru**, klik tombol **Daftarkan Staff Guru**.
2. Klik tombol **Upload Foto ke R2** di bagian input avatar foto.
3. Pilih foto guru dari komputer Anda. Status tombol akan berubah menjadi `Mengupload...` lalu sukses ditandai dengan label hijau `✓ Tersimpan di R2`.
4. Isi data dewan guru lainnya dan klik **Simpan Staff**. Data guru baru beserta foto yang diupload ke R2 kini tersimpan permanen di cloud!

---

## 7. F.A.Q & TROUBLESHOOTING

### Q: Muncul error `Binding D1 'DB' tidak terdeteksi` di bar status atau log.
* **Solusi**: Anda belum menambahkan binding D1 di tab **Settings** → **Functions** atau Anda lupa melakukan **Retry deployment** setelah menyimpan konfigurasi binding. Ulangi [Langkah 5.4](#54--langkah-wajib-build-ulang-rilis-retry-deployment).

### Q: Bagaimana cara mengamankan bucket R2 saya agar gambarnya tidak dicuri/diakses oleh web lain?
* **Solusi**: API file proxy kami (`/api/files/[key]`) sudah membatasi CORS. Namun untuk perlindungan total, Anda dapat mengaktifkan CORS policy langsung di dasbor Cloudflare R2 untuk membatasi origin request hanya dari domain website madrasah Anda.

### Q: Di mana skema SQL untuk D1 database berada?
* **Solusi**: Skema SQL dikelola dan dijalankan secara otomatis oleh backend Pages Functions saat pertama kali mendeteksi tabel kosong. Anda tidak perlu mengimpor file SQL manual lewat terminal. Namun, skema mentah SQL tetap disediakan di tab **Setup Cloudflare D1 SQL** pada **Admin Dashboard** website untuk keperluan backup manual.
