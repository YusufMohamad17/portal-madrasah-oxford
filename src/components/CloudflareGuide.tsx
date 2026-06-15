import { useState } from "react";
import { 
  Cloud, 
  Github, 
  Database, 
  GitBranch, 
  Terminal, 
  FileCode, 
  CheckCircle2, 
  Copy, 
  Share2, 
  Wrench, 
  FileText, 
  Info,
  Server,
  RefreshCw,
  FolderTree
} from "lucide-react";
import { motion } from "motion/react";

export default function CloudflareGuide() {
  const [activeTab, setActiveTab] = useState<string>("manual");
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const actionYaml = `name: Deploy to Cloudflare Pages

on:
  push:
    branches:
      - main     # Triggers build on push to main branch

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: read
      deployments: write
    steps:
      - name: Checkout Repository
        uses: actions/checkout@v4

      - name: Setup Node.js (V3.x)
        uses: actions/setup-node@v4
        with:
          node-version: 19

      - name: Install Dependencies
        run: npm ci

      - name: Build Static Files
        run: npm run build

      - name: Deploy to Cloudflare Pages
        uses: cloudflare/wrangler-action@v3
        with:
          apiToken: \${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: \${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
          projectName: 'madrasah-oxford-portal'
          directory: 'dist'
          gitBranch: 'main'`;

  const devProdScript = `// Contoh script sinkronisasi data dari Local/Staging KV ke Production KV (Node.js)
import { GoogleGenAI } from "@google/genai";
import fetch from "node-fetch";

const ACCOUNT_ID = "YOUR_CLOUDFLARE_ACCOUNT_ID";
const KV_NAMESPACE_ID = "YOUR_PRODUCTION_KV_NAMESPACE_ID";
const API_TOKEN = "YOUR_CLOUDFLARE_API_TOKEN";

// Data lokal hasil pengembangan
const devData = {
  "academic:announcement:1": { title: "PPDB Gelombang I", active: true },
  "academic:syllabus:xi-mipa": { slots: 150, location: "Gedung B" }
};

async function migrate() {
  console.log("Memulai migrasi data ke Cloudflare KV...");
  
  for (const [key, value] of Object.entries(devData)) {
    const url = \`https://api.cloudflare.com/client/v4/accounts/\${ACCOUNT_ID}/storage/kv/namespaces/\${KV_NAMESPACE_ID}/values/\${key}\`;
    
    const response = await fetch(url, {
      method: "PUT",
      headers: {
        "Authorization": \`Bearer \${API_TOKEN}\`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(value)
    });
    
    if (response.ok) {
      console.log(\`✅ Berhasil mengunggah key: \${key}\`);
    } else {
      console.error(\`❌ Gagal mengunggah key: \${key}. Status: \${response.status}\`);
    }
  }
}`;

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto rounded-none">
      
      {/* Title */}
      <div className="border-b pb-6 border-stone-200 mb-8">
        <div className="flex items-center space-x-2 text-madrasah-yellow-600 mb-2">
          <Cloud className="w-5 h-5 text-madrasah-green-600" />
          <span className="font-mono text-xs font-bold tracking-widest uppercase">CLOUD OPERATIONS CENTER</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-black text-stone-900 leading-tight">
          Panduan Penerbitan & Arsitektur Cloudflare
        </h1>
        <p className="text-stone-500 text-xs mt-1">
          Tata kelola komprehensif migrasi repositori GitHub, database KV, penyimpanan R2, dan Pages tanpa CLI (Web Dashboard Manual) serta integrasi CI/CD otomatis.
        </p>
      </div>

      {/* Notice */}
      <div className="bg-amber-50 border-l-4 border-madrasah-yellow-500 p-4 mb-8 text-xs text-amber-900 leading-relaxed">
        <strong>Penting bagi Tenaga Teknis (IT Madrasah):</strong> Seluruh dokumen panduan ini dirangkum menggunakan Bahasa Indonesia ramah-pemula dan bersandarkan standar keamanan Cloudflare Pages. Pastikan kredensial API Key tidak pernah dicatat langsung di berkas repositori publik.
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-4 mb-8">
        <button
          onClick={() => setActiveTab("manual")}
          className={`px-4 py-2.5 text-xs uppercase tracking-wider font-bold border transition-all ${
            activeTab === "manual"
              ? "bg-madrasah-green-750 text-white border-madrasah-green-750 shadow-sm"
              : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
          }`}
        >
          <Github className="w-3.5 h-3.5 inline mr-1.5" /> 1. Upload GitHub & Cloudflare Manual (Tanpa CLI)
        </button>

        <button
          onClick={() => setActiveTab("github-actions")}
          className={`px-4 py-2.5 text-xs uppercase tracking-wider font-bold border transition-all ${
            activeTab === "github-actions"
              ? "bg-madrasah-green-750 text-white border-madrasah-green-750 shadow-sm"
              : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
          }`}
        >
          <GitBranch className="w-3.5 h-3.5 inline mr-1.5" /> 2. GitHub Actions CI/CD (Otomatis)
        </button>

        <button
          onClick={() => setActiveTab("cloudflare-integrasi")}
          className={`px-4 py-2.5 text-xs uppercase tracking-wider font-bold border transition-all ${
            activeTab === "cloudflare-integrasi"
              ? "bg-madrasah-green-750 text-white border-madrasah-green-750 shadow-sm"
              : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
          }`}
        >
          <Database className="w-3.5 h-3.5 inline mr-1.5" /> 3. Integrasi KV, R2 & Migrasi Aman
        </button>

        <button
          onClick={() => setActiveTab("struktur-proyek")}
          className={`px-4 py-2.5 text-xs uppercase tracking-wider font-bold border transition-all ${
            activeTab === "struktur-proyek"
              ? "bg-madrasah-green-750 text-white border-madrasah-green-750 shadow-sm"
              : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
          }`}
        >
          <FolderTree className="w-3.5 h-3.5 inline mr-1.5" /> 4. Dokumentasi Kode & Pemeliharaan
        </button>
      </div>

      {/* Tab Area */}
      <div>
        
        {/* Tab 1: Manual Web Dashboard Deployment */}
        {activeTab === "manual" && (
          <div className="space-y-8 animate-fade-in text-stone-850">
            <div>
              <h2 className="text-xl font-serif font-black text-stone-900 border-b pb-2 mb-4">
                Langkah A: Unggah Repositori ke GitHub Web (Tanpa Git Terminal/CLI)
              </h2>
              
              <ol className="list-decimal list-inside space-y-4 text-xs leading-relaxed">
                <li className="pl-2">
                  <strong>Masuk ke Akun GitHub:</strong> Buka situs <a href="https://github.com" target="_blank" rel="noreferrer" className="text-madrasah-green-700 font-bold hover:underline">github.com</a> dan masuk menggunakan akun tim IT madrasah Anda.
                </li>
                <li className="pl-2">
                  <strong>Buat Repositori Baru:</strong> Klik tombol hijau <strong>"New"</strong> di sebelah kiri atas dashboard Anda. Beri nama repositori, misal: <code className="bg-stone-100 p-0.5 px-1 rounded">portal-madrasah-oxford</code>. Pilih akses <strong>Private</strong> demi keamanan kode dasar admin atau <strong>Public</strong> sesuai kesepakatan. Lalu klik <strong>"Create repository"</strong> (Biarkan opsi add README, gitignore, dan license dalam keadaan kosong).
                </li>
                <li className="pl-2">
                  <strong>Metode Seret (Drag and Drop):</strong> Pada halaman repositori kosong tersebut, carilah pranala kecil mengarah bertuliskan <strong>"uploading an existing file"</strong>. Tarik seluruh file proyek Anda (Dikecualikan folder <code className="bg-stone-100 p-0.5 rounded text-red-600">node_modules</code> dan folder <code className="bg-stone-100 p-0.5 rounded text-red-600">dist</code> karena merupakan file generate dari build) langsung ke area browser tersebut.
                </li>
                <li className="pl-2">
                  <strong>Simpan Perubahan:</strong> Setelah seluruh file terdaftar, isi deskripsi commit box dengan teks "Inisiasi Web Madrasah Oxford" di bagian bawah, kemudian klik tombol hijau <strong>"Commit changes"</strong>. Repositori Anda kini online!
                </li>
              </ol>
            </div>

            <div>
              <h2 className="text-xl font-serif font-black text-stone-900 border-b pb-2 mb-4">
                Langkah B: Pembuatan Serta Aktivasi KV, R2 & Pages di Cloudflare Portal (Tanpa CLI)
              </h2>
              
              <div className="space-y-6 text-xs leading-relaxed">
                
                {/* CF Pages */}
                <div className="p-5 border border-stone-200 bg-stone-50">
                  <h3 className="font-serif font-bold text-sm text-madrasah-green-700 flex items-center gap-1.5 mb-2">
                    <Cloud className="w-4 h-4" /> 1. Membuat Cloudflare Pages Terkoneksi GitHub
                  </h3>
                  <p className="mb-3">Pages bertindak selaku hosting aset statis murni yang akan menerjemahkan output kode Vite (Vite Compile) secara gratis dan berskala global.</p>
                  <ul className="list-disc list-inside space-y-2 pl-2">
                    <li>Masuk ke <a href="https://dash.cloudflare.com" target="_blank" rel="noreferrer" className="text-madrasah-green-700 font-bold hover:underline">dash.cloudflare.com</a>.</li>
                    <li>Pada bilah navigasi kiri, pilih menu <strong>"Workers & Pages"</strong> lalu klik tombol <strong>"Create application"</strong> di bagian atas.</li>
                    <li>Pilih tab <strong>"Pages"</strong> di bagian kanan atas, kemudian klik tombol <strong>"Connect to Git"</strong>.</li>
                    <li>Selesaikan otorisasi akun GitHub Anda, pilih repositori <code className="bg-stone-200 px-1 py-0.5 rounded">portal-madrasah-oxford</code> yang telah dibuat tadi dan klik <strong>"Begin setup"</strong>.</li>
                    <li>
                      <strong>Pengaturan Build Instan:</strong>
                      <ul className="list-circle list-inside pl-4 mt-1.5 space-y-1 text-stone-600">
                        <li>Framework Preset: Pilih <strong>Vite</strong>.</li>
                        <li>Build Command (Perintah Build): <code className="bg-stone-100 p-0.5 px-1 rounded text-stone-800 font-mono">npm run build</code></li>
                        <li>Build Output Directory (Direktori Output): <code className="bg-stone-100 p-0.5 px-1 rounded text-stone-800 font-mono">dist</code></li>
                      </ul>
                    </li>
                    <li>Klik <strong>"Save and Deploy"</strong>. Cloudflare akan memulai proses instalasi modul node dan mempublikasikan versi perdana portal Madrasah Anda!</li>
                  </ul>
                </div>

                {/* CF KV Database */}
                <div className="p-5 border border-stone-200 bg-stone-50">
                  <h3 className="font-serif font-bold text-sm text-madrasah-green-700 flex items-center gap-1.5 mb-2">
                    <Database className="w-4 h-4" /> 2. Mengaktifkan KV Namespace (Bukan SQL/Firebase alternatif)
                  </h3>
                  <p className="mb-3">KV Namespace berfungsi menyimpan data kunci/konfigurasi, isian pengumuman berkas dinamis atau jadwal ujian sela yang tidak membutuhkan relasi kompleks secara ultra-cepat.</p>
                  <ul className="list-disc list-inside space-y-1.5 pl-2">
                    <li>Masuk ke dashboard akun Cloudflare Anda, lalu ke menu <strong>"Workers & Pages" → "KV"</strong>.</li>
                    <li>Klik tombol <strong>"Create a namespace"</strong> di pojok kanan atas.</li>
                    <li>Beri nama kontainer KV Anda, misalnya: <code className="bg-stone-200 px-1 py-0.5 rounded text-stone-800 font-mono">MADRASAH_KV_PROD</code>, kemudian klik <strong>"Add"</strong>.</li>
                    <li>Kontainer database KV Anda siap digunakan! Tanpa perlu menulis kueri SQL rumit. Anda bisa menyimpan data statis web yang bisa dirubah sewaktu-waktu oleh portal Admin.</li>
                  </ul>
                </div>

                {/* CF R2 Bucket */}
                <div className="p-5 border border-stone-200 bg-stone-50">
                  <h3 className="font-serif font-bold text-sm text-madrasah-green-700 flex items-center gap-1.5 mb-2">
                    <Server className="w-4 h-4" /> 3. Mengaktifkan R2 Object Storage (Penyimpanan Berkas/Logo & Bukti Daftar)
                  </h3>
                  <p className="mb-3">R2 adalah penyimpanan file biner berukuran besar (setara AWS S3) yang sangat pas untuk menampung scan Rapor murid baru, pas foto, sertifikat hafiz PDF, serta berkas lampiran lain secara ekonomis.</p>
                  <ul className="list-disc list-inside space-y-1.5 pl-2">
                    <li>Masuk ke dasboard akun Cloudflare Anda, ke menu <strong>"R2"</strong> pada bilah kiri layar.</li>
                    <li>Klik tombol biru <strong>"Create bucket"</strong>.</li>
                    <li>Beri nama bucket penyimpanan, misalnya: <code className="bg-stone-200 px-1 py-0.5 rounded text-stone-800 font-mono">madrasah-storage-r2</code>.</li>
                    <li>Klik <strong>"Create bucket"</strong>. Penyimpanan penyimpanan biner Anda sekarang siap menampung seluruh lampiran PPDB digital!</li>
                  </ul>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* Tab 2: GitHub Actions Automated CI/CD */}
        {activeTab === "github-actions" && (
          <div className="space-y-6 animate-fade-in text-stone-850 text-xs">
            <div>
              <h2 className="text-xl font-serif font-black text-stone-900 border-b pb-2 mb-4">
                Otomatisasi Penerbitan Mandiri via GitHub Actions CI/CD
              </h2>
              <p className="leading-relaxed mb-4 text-stone-500">
                Penerbitan otomatis (Auto-deploy) sangat disukai karena setiap kali Anda mengunggah atau merubah kode di GitHub, sistem eksternal akan mengompres, menguji dan menerbitkannya secara langsung ke server Cloudflare Pages tanpa repot melakukan seret-tarik file lagi.
              </p>
            </div>

            {/* Secret Variables Guide */}
            <div className="p-5 border border-amber-300 bg-amber-50 leading-relaxed space-y-2">
              <h4 className="font-serif font-bold text-stone-900 flex items-center gap-1">
                <Wrench className="w-4.5 h-4.5 text-madrasah-yellow-750" /> Langkah 1: Kunci Rahasia Repositori (GitHub Secrets)
              </h4>
              <p>Sebelum mengunggah berkas konfigurasi otomatis, pastikan Anda menambahkan Kunci API Token Cloudflare di folder pengaturan rahasia GitHub Anda:</p>
              <ul className="list-disc list-inside pl-3 space-y-1 mt-1.5">
                <li>Buka Repositori GitHub Anda → lalu tab <strong>"Settings"</strong> → di kolom kiri pilih <strong>"Secrets and variables"</strong> → klik <strong>"Actions"</strong>.</li>
                <li>Buat Secret baru dengan klik <strong>"New repository secret"</strong>:</li>
                <li className="pl-4"><strong>Nama Secret:</strong> <code className="bg-white px-1.5 py-0.5 rounded border">CLOUDFLARE_API_TOKEN</code> (Generate token ini dari profil Cloudflare Anda dengan akses Pages Edit).</li>
                <li className="pl-4"><strong>Nama Secret:</strong> <code className="bg-white px-1.5 py-0.5 rounded border">CLOUDFLARE_ACCOUNT_ID</code> (Dapat disalin langsung dari halaman muka dash Cloudflare, di bagian kanan bawah berupa baris teks acak).</li>
              </ul>
            </div>

            {/* YAML Code Block */}
            <div className="relative">
              <div className="bg-stone-900 rounded-none p-5 text-zinc-100 font-mono leading-relaxed overflow-x-auto text-xs selection:bg-madrasah-green-700">
                <div className="flex justify-between items-center text-zinc-400 border-b border-zinc-800 pb-3 mb-3">
                  <span className="flex items-center gap-1.5"><FileCode className="w-4 h-4 text-madrasah-yellow-500" /> .github/workflows/deploy.yml</span>
                  <button 
                    onClick={() => copyToClipboard(actionYaml, "yaml-copy")}
                    className="hover:text-white transition-colors bg-zinc-800 px-2 py-1 rounded text-[10px] flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    {copiedText === "yaml-copy" ? "Tersalin!" : "Salin Kode"}
                  </button>
                </div>
                <pre className="whitespace-pre">{actionYaml}</pre>
              </div>
            </div>

            <div className="p-5 border border-stone-200">
              <h3 className="font-serif font-bold text-sm text-stone-900 mb-2">Cara Mengaktifkan File Ini:</h3>
              <ol className="list-decimal list-inside space-y-2 leading-relaxed">
                <li>Di dalam proyek Anda, buat struktur folder baru: <code className="bg-stone-100 p-0.5 rounded">.github/workflows/</code>.</li>
                <li>Buat file bernama <code className="bg-stone-100 p-0.5 rounded">deploy.yml</code> di dalam folder tersebut.</li>
                <li>Tempelkan seluruh kode yaml di atas ke dalam file tersebut.</li>
                <li>Unggah (push / commit) file tersebut ke GitHub. Sekarang, setiap perbuahan di branch <strong>main</strong> akan ditindaklanjuti dengan build dan publikasi otomatis!</li>
              </ol>
            </div>
          </div>
        )}

        {/* Tab 3: CF Unified Pages Bindings & Secure States Migration */}
        {activeTab === "cloudflare-integrasi" && (
          <div className="space-y-8 animate-fade-in text-stone-850 text-xs">
            
            {/* Integrated Bindings */}
            <div>
              <h2 className="text-xl font-serif font-black text-stone-900 border-b pb-2 mb-4">
                Penyambungan Terintegrasi (Bindings) KV & R2 pada Cloudflare Pages
              </h2>
              <p className="leading-relaxed mb-3 text-stone-500">
                Setelah hosting Pages, database KV, dan bucket R2 terbuat di Cloudflare, Anda harus menghubungkannya (binding) pada menu pengaturan Pages agar kode Worker / Serverless kita dapat menginstansiasi namespace tersebut secara langsung dalam satu klik dasboard.
              </p>

              <div className="bg-stone-50 p-5 border border-stone-200 space-y-3 leading-relaxed">
                <h4 className="font-serif font-bold text-stone-900 flex items-center gap-1">
                  <CheckCircle2 className="w-4.5 h-4.5 text-madrasah-green-700" /> Langkah Penyambungan (Bindings Setup):
                </h4>
                <ol className="list-decimal list-inside pl-1 space-y-2">
                  <li>Kembali ke Cloudflare Dashboard → pilih menu <strong>"Workers & Pages"</strong> di bilah kiri, lalu klik nama projek Pages portal Anda (misal: <code className="bg-white px-1 py-0.5 rounded">madrasah-oxford-portal</code>).</li>
                  <li>Arahkan ke tab <strong>"Settings"</strong> (Pengaturan) di bawah bilah bar navigasi atas projek Pages tersebut.</li>
                  <li>Di menu sebelah kiri Settings, klik item <strong>"Functions"</strong> (Fungsi).</li>
                  <li>Gulir ke bawah ke bagian <strong>"KV namespace bindings"</strong>, lalu klik tombol <strong>"Add binding"</strong> di bagian Production:</li>
                  <ul className="list-disc list-inside pl-4 mt-1 space-y-1 text-stone-600">
                    <li><strong>Variable name (Nama Variabel):</strong> Isikan <code className="bg-white px-1 py-0.5 rounded text-stone-800 font-mono">MADRASAH_KV_DB</code> (Nilai ini yang akan diakses di code admin).</li>
                    <li><strong>KV namespace (Pilih ruang):</strong> Pilih kontainer KV yang telah dibuat sebelumnya: <code className="bg-white px-1 py-0.5 rounded text-stone-800">MADRASAH_KV_PROD</code>.</li>
                  </ul>
                  <li>Kembali gulir ke bawah ke bagian <strong>"R2 bucket bindings"</strong>, lalu klik tombol <strong>"Add binding"</strong> di bagian Production:</li>
                  <ul className="list-disc list-inside pl-4 mt-1 space-y-1 text-stone-600">
                    <li><strong>Variable name (Nama Variabel):</strong> Isikan <code className="bg-white px-1 py-0.5 rounded text-stone-850 font-mono">MADRASAH_R2_BUCKET</code>.</li>
                    <li><strong>R2 bucket (Pilih bucket):</strong> Pilih bucket yang telah dibuat sebelumnya: <code className="bg-white px-1 py-0.5 rounded text-stone-850">madrasah-storage-r2</code>.</li>
                  </ul>
                  <li>Klik tombol biru <strong>"Save"</strong>. Lakukan penyebaran ulang / Redeploy agar binding berjalan aktif sempurna!</li>
                </ol>
              </div>
            </div>

            {/* Secure Data Migration */}
            <div>
              <h2 className="text-xl font-serif font-black text-stone-900 border-b pb-2 mb-4 text-stone-950">
                Panduan Migrasi Data yang Aman Antar Lingkungan (Dev vs Prod)
              </h2>
              <p className="leading-relaxed text-stone-500 mb-4">
                Migrasi data yang aman mencegah tertukarnya data manipulasi simulasi uji coba di komputer lokal developer terkirim secara luas ke portal produksi publik madrasah yang diakses oleh wali murid.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Dev Sandbox rules */}
                <div className="p-5 border border-stone-200">
                  <h4 className="font-serif font-bold text-sm text-stone-900 border-b pb-1.5 mb-2.5 flex items-center gap-1.5">
                    <Terminal className="w-4 h-4 text-stone-500" /> Lingkungan Lokal / Pengembangan (Development)
                  </h4>
                  <ul className="list-disc list-inside pl-1 space-y-2 leading-relaxed text-stone-600">
                    <li>Gunakan database emulator lokal (seperti <code className="bg-stone-100 p-0.5 px-1 rounded text-stone-800">wrangler dev --local</code>) untuk menyimpan data skrip uji coba pendaftaran acak.</li>
                    <li>Untuk file biner gambar uji coba, simpan pada repositori dalam folder lokal <code className="bg-stone-100 p-0.5 px-1 rounded">/public/assets/uploads/</code>, jangan gunakan URL R2 produksi langsung guna menghemat kuota operasi gratisan Cloudflare.</li>
                    <li>Gunakan file <code className="bg-stone-100 p-0.5 px-1 rounded">.env.local</code> untuk mengatur kunci API simulasi.</li>
                  </ul>
                </div>

                {/* Production rules */}
                <div className="p-5 border border-stone-200 border-t-4 border-madrasah-green-750 bg-stone-50/50">
                  <h4 className="font-serif font-bold text-sm text-madrasah-green-800 border-b pb-1.5 mb-2.5 flex items-center gap-1.5">
                    <Server className="w-4 h-4 text-madrasah-green-700" /> Lingkungan Produksi (Production Live)
                  </h4>
                  <ul className="list-disc list-inside pl-1 space-y-2 leading-relaxed text-stone-600">
                    <li>Hanya muat data pendaftaran asli, bukti slip transfer yang tervalidasi oleh sistem keuangan keagamaan, serta kurikulum permanen madrasah.</li>
                    <li>Kunci dan amankan bucket R2 produksi dengan membatasi CORS policy hanya menerima asal domain publik madrasah Anda (misal: <code className="bg-stone-100 p-0.5 px-1 rounded">school-domain.co.id</code>).</li>
                    <li>Lalukan pencadangan mingguan (weekly backup) data database KV menggunakan API Cloudflare Eksternal Node.js.</li>
                  </ul>
                </div>

              </div>
            </div>

            {/* Sync script template */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-base text-stone-900 flex items-center gap-1">
                <RefreshCw className="w-4 h-4 text-madrasah-green-600" /> Kerangka Skrip Sinkronisasi & Migrasi (Node.js API)
              </h3>
              <p className="text-stone-500">
                Gunakan kerangka berikut di lingkungan internal IT Anda jika ingin mengklik upload data master jadwal pelajaran dalam format JSON dari komputer lokal Anda ke Cloudflare KV produksi aman via REST API:
              </p>

              <div className="relative">
                <div className="bg-stone-900 rounded-none p-5 text-zinc-100 font-mono leading-relaxed overflow-x-auto text-xs">
                  <div className="flex justify-between items-center text-zinc-400 border-b border-zinc-855 pb-3 mb-3">
                    <span><FileCode className="w-3.5 h-3.5 text-orange-400 inline mr-1.5" /> migrate.ts (Skrip Otomasi Seeding)</span>
                    <button 
                      onClick={() => copyToClipboard(devProdScript, "migrate-copy")}
                      className="hover:text-white transition-colors bg-zinc-800 px-2 py-1 rounded text-[10px] flex items-center gap-1 cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                      {copiedText === "migrate-copy" ? "Tersalin!" : "Salin Kode"}
                    </button>
                  </div>
                  <pre className="whitespace-pre overflow-x-auto">{devProdScript}</pre>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Tab 4: Project Structure Documentations */}
        {activeTab === "struktur-proyek" && (
          <div className="space-y-8 animate-fade-in text-stone-850 text-xs">
            
            <div>
              <h2 className="text-xl font-serif font-black text-stone-900 border-b pb-2 mb-4 text-stone-101">
                Struktur Dokumentasi Proyek yang Komprehensif
              </h2>
              <p className="leading-relaxed text-stone-500 mb-4">
                Dokumentasi struktur ini disusun secara mendalam agar tim IT pengganti, koordinator kurikulum, maupun pengembang pihak ketiga di masa mendatang dapat memahami hubungan modul-modul data di ekosistem digital madrasah ini dalam hitungan menit.
              </p>

              {/* Folder structure mapping */}
              <div className="bg-stone-50 p-6 border border-stone-200">
                <h4 className="font-serif font-bold text-sm text-stone-950 mb-3 flex items-center gap-1.5 border-b pb-2">
                  <FolderTree className="w-4.5 h-4.5 text-madrasah-green-700" /> Peta Direktori & File Proyek (Madrasah Architecture Tree)
                </h4>
                
                <pre className="font-mono text-xs leading-relaxed text-stone-700 whitespace-pre overflow-x-auto p-4 bg-zinc-100">
{`portal-madrasah-oxford/
├── .github/
│   └── workflows/
│       └── deploy.yml          # Alur otomasi CI/CD GitHub Actions terhubung Cloudflare
├── public/                     
│   └── assets/                 # Aset multimedia statis umum (banner, logo madrasah)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Navigasi Oxford Style, menu drawer, & search bar
│   │   ├── Hero.tsx            # Selamat datang, statistik sekolah, & quick access
│   │   ├── AnnouncementsAndEvents.tsx   # Menampilkan daftar Berita, Pinned & Agenda
│   │   ├── KurikulumSchedules.tsx       # Jadwal & silabus mata pelajaran (XI MIPA / Rencana)
│   │   ├── PpdbSection.tsx     # Fitur pendaftaran & kalkulator beasiswa hafalan Qur'an
│   │   ├── KoreksiJawaban.tsx  # Alat pendidik koreksi LJK mandiri dengan bobot
│   │   ├── CloudflareGuide.tsx # Pusat implementasi IT madrasah (Buku panduan ini)
│   │   ├── Footer.tsx          # Informasi dasar, jalinan asrama, & alumni testimoni
│   │   └── ContentModals.tsx   # Modifikasi modal pembaca detail pengumuman
│   ├── App.tsx                 # Orkestrasi internal state navigasi screen & pencarian
│   ├── data.ts                 # Kumpulan database statis (Master schedule, News, Teachers)
│   ├── types.ts                # Deklarasi Type-Safety TypeScript global
│   ├── index.css               # Pusat style tailwind & impor font Google Playfair
│   └── main.tsx                # Entry point utama React virtual DOM rendering
├── package.json                # Pendaftaran dependensi (Vite, React, Lucide, Motion)
├── tsconfig.json               # Aturan standar kompilasi tipe ketat TypeScript
└── vite.config.ts              # Konfigurasi plugin React & Tailwind CSS compiler`}
                </pre>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-serif font-black text-stone-900 border-b pb-2 mb-4 text-stone-101">
                Panduan Pemeliharaan Kode Jangka Panjang (Maintenance Guidelines)
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 border border-stone-200">
                  <h4 className="font-serif font-bold text-sm text-stone-900 mb-2">1. Manajemen Kode Modul</h4>
                  <p className="text-stone-500 leading-relaxed text-[11px]">
                    Hindari mengelompokkan logika data di dalam berkas <code className="bg-stone-100 p-0.5 rounded">App.tsx</code>. Letakkan berkas pembantu baru pada folder <code className="bg-stone-100 p-0.5 rounded">src/utils.ts</code> atau buat subkomponen terpisah di <code className="bg-stone-100 p-0.5 rounded">src/components/</code> agar beban build terbagi seimbang (modularity).
                  </p>
                </div>

                <div className="p-5 border border-stone-200">
                  <h4 className="font-serif font-bold text-sm text-stone-900 mb-2">2. Standarisasi Tipe</h4>
                  <p className="text-stone-500 leading-relaxed text-[11px]">
                    Setiap penambahan properti data santri baru, data guru, atau modul presensi wajib diregistrasikan di berkas <code className="bg-stone-100 p-0.5 rounded">src/types.ts</code> agar compiler pendeteksi tipe (npm run lint) dapat menangkap potensi eror sedini mungkin sebelum diluncurkan ke server Pages.
                  </p>
                </div>
              </div>
              
              <div className="bg-madrasah-green-50 p-5 mt-6 border-l-4 border-madrasah-green-700">
                <p className="text-xs text-madrasah-green-800 leading-relaxed font-semibold">
                  Misi Pemeliharaan Digital: "Teknologi adalah wankah dakwah yang mempermudah urusan umat. Dengan kode modul yang terstruktur rapi, kita melahirkan sistem pendidikan madrasah yang andal dan bermartabat."
                </p>
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
