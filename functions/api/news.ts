interface Env {
  DB: D1Database;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json",
};

const MOCK_NEWS = [
  {
    id: "news-1",
    title: "Penerimaan Peserta Didik Baru (PPDB) Jalur Prestasi Tahun Diklat 2026/2027 Resmi Dibuka",
    excerpt: "Madrasah membuka seleksi PPDB Jalur Prestasi Akademik dan Non-Akademik mulai Juni hingga Juli 2026 dengan beasiswa pendidikan penuh bagi hafiz Qur'an.",
    content: "Penerimaan Peserta Didik Baru (PPDB) Madrasah Aliyah Unggulan kembali dibuka untuk tahun ajaran 2026/2027. Pada gelombang ini, pihak panitia mengutamakan Jalur Prestasi khusus bagi calon siswa yang memiliki rekam jejak juara kelas di sekolah asal, juara kejuaraaan minimal tingkat kabupaten, serta program khusus Beasiswa Hafiz (penghafal Al-Qur'an minimal 5 Juz). Proses pendaftaran dilakukan secara online melalui link portal PPDB terintegrasi kami, dan verifikasi fisik berkas akan dijadwalkan secara bertahap demi menjaga kenyamanan peserta dan panitia.",
    category: "ppdb",
    date: "12 Juni 2026",
    imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=1000",
    author: "Panitia PPDB Madrasah",
    isPinned: 1
  },
  {
    id: "news-2",
    title: "Pengumuman Hasil Olimpiade Sains Nasional Tingkat Provinsi",
    excerpt: "Selamat kepada 4 utusan Madrasah kita yang berhasil meraih medali emas bidang Astronomi, Kimia, dan Matematika, serta lolos ke tingkat nasional.",
    content: "Alhamdulillah, rasa syukur yang luar biasa kami panjatkan atas pencapaian luar biasa dari tim kompetisi sains Madrasah. Berdasarkan surat keputusan Pusat Prestasi Nasional, empat siswa kami dinyatakan lolos ke tingkat nasional setelah menjuarai seleksi ketat tingkat provinsi. Pencapaian ini merupakan kerja keras guru pembimbing, doa orang tua, serta disiplin belajar mandiri dari para siswa. Pembinaan intensif karantina akan segera disiapkan menjelang perlombaan nasional bulan depan.",
    category: "akademik",
    date: "10 Juni 2026",
    imageUrl: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=1000",
    author: "Humas Akademik",
    isPinned: 1
  },
  {
    id: "news-3",
    title: "Pelaksanaan Penilaian Akhir Semester (PAS) Genap Berbasis Digital",
    excerpt: "Ujian semester akhir dilaksanakan menggunakan tablet masing-masing siswa melalui platform e-learning madrasah yang terintegrasi.",
    content: "Dalam upaya meminimalkan penggunaan kertas (paperless movement) dan mengoptimalkan transparansi penilaian secara real-time, Madrasah akan kembali melangsungkan Penilaian Akhir Semester (PAS) Genap Berbasis Digital. Seluruh siswa diharapkan memastikan kesiapan gawai masing-masing, memperbarui browser Chrome, dan memastikan kuota internal atau koneksi internet lokal di ruang ujian dalam kondisi prima. Bagi siswa yang mengalami kendala teknis, madrasah telah menyiapkan laboratorium komputer representatif dengan pengawasan khusus.",
    category: "pengumuman",
    date: "05 Juni 2026",
    imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1000",
    author: "Waka Kurikulum",
    isPinned: 0
  },
  {
    id: "news-4",
    title: "Kunjungan Studi Banding dari Madrasah Pembangunan Jakarta",
    excerpt: "Kegiatan ini berfokus pada integrasi kurikulum kepesantrenan modern, literasi digital, dan sistem kontrol administrasi Madrasah.",
    content: "Madrasah mendapat kehormatan dikunjungi oleh tim manajemen Madrasah Pembangunan Jakarta untuk bertukar pikiran mengenai best-practices integrasi sistem akuntansi berbasis cloud, pengelolaan asrama berwawasan ramah lingkungan, serta model pembelajaran digital yang kami terapkan. Studi banding ini diharapkan mampu merajut ukhuwah serta melahirkan kolaborasi riset ilmiah antar-siswa di masa depan.",
    category: "umum",
    date: "28 Mei 2026",
    imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1000",
    author: "Humas Madrasah",
    isPinned: 0
  },
  {
    id: "news-5",
    title: "Peluncuran Fitur 'Koreksi Jawaban Digital' untuk Guru dan Siswa",
    excerpt: "Fitur baru ini mempermudah proses asesmen mandiri, memungkinkan koreksi lembar jawaban secara instan melalui sistem kecerdasan web.",
    content: "Sebagai bagian dari pilar digitalisasi Madrasah, tim IT kami resmi meluncurkan modul 'Koreksi Jawaban' dalam dahboard web ini. Guru dapat mengunggah kunci jawaban dengan bobot tertentu, dan siswa dapat secara instan memasukkan jawaban mereka untuk memperoleh nilai, persentase kebenaran, serta feedback analisis butir soal yang salah secara instan. Fitur ini dirancang responsif, aman, dan sangat mudah digunakan baik lewat ponsel maupun laptop.",
    category: "akademik",
    date: "20 Mei 2026",
    imageUrl: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?auto=format&fit=crop&q=80&w=1000",
    author: "Tim IT Madrasah",
    isPinned: 0
  }
];

// Inisialisasi tabel jika belum ada
async function initializeTable(DB: D1Database) {
  await DB.exec(`
    CREATE TABLE IF NOT EXISTS school_news (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      excerpt TEXT NOT NULL,
      content TEXT NOT NULL,
      category TEXT CHECK(category IN ('akademik', 'ppdb', 'pengumuman', 'umum')) DEFAULT 'umum',
      date TEXT NOT NULL,
      imageUrl TEXT,
      author TEXT NOT NULL,
      isPinned INTEGER DEFAULT 0
    );
  `);

  // Cek apakah tabel kosong
  const countResult = await DB.prepare("SELECT COUNT(*) as count FROM school_news").first<{ count: number }>();
  if (countResult && countResult.count === 0) {
    // Masukkan seed data
    for (const item of MOCK_NEWS) {
      await DB.prepare(
        "INSERT INTO school_news (id, title, excerpt, content, category, date, imageUrl, author, isPinned) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
      )
      .bind(
        item.id,
        item.title,
        item.excerpt,
        item.content,
        item.category,
        item.date,
        item.imageUrl,
        item.author,
        item.isPinned
      )
      .run();
    }
  }
}

export const onRequestOptions: PagesFunction<Env> = async () => {
  return new Response(null, { headers: CORS_HEADERS });
};

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { DB } = context.env;
  if (!DB) {
    return new Response(JSON.stringify({ error: "Binding D1 'DB' tidak terdeteksi." }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }

  try {
    await initializeTable(DB);
    const { results } = await DB.prepare("SELECT * FROM school_news ORDER BY isPinned DESC, id DESC").all();
    
    // Konversi isPinned dari integer (0/1) ke boolean
    const news = results.map((row: any) => ({
      ...row,
      isPinned: row.isPinned === 1
    }));

    return new Response(JSON.stringify(news), { headers: CORS_HEADERS });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
};

export const onRequestPost: PagesFunction<Env> = async (context) => {
  const { DB } = context.env;
  if (!DB) {
    return new Response(JSON.stringify({ error: "Binding D1 'DB' tidak terdeteksi." }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }

  try {
    await initializeTable(DB);
    const body = await context.request.json<any>();
    
    if (!body.title || !body.excerpt || !body.content || !body.author) {
      return new Response(JSON.stringify({ error: "Bidang wajib tidak lengkap." }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }

    const id = body.id || "news-" + Date.now();
    const isPinned = body.isPinned ? 1 : 0;

    await DB.prepare(
      "INSERT INTO school_news (id, title, excerpt, content, category, date, imageUrl, author, isPinned) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    )
    .bind(
      id,
      body.title,
      body.excerpt,
      body.content,
      body.category || "umum",
      body.date || new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
      body.imageUrl || "",
      body.author,
      isPinned
    )
    .run();

    return new Response(JSON.stringify({ success: true, id }), { headers: CORS_HEADERS });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
};

export const onRequestPut: PagesFunction<Env> = async (context) => {
  const { DB } = context.env;
  if (!DB) {
    return new Response(JSON.stringify({ error: "Binding D1 'DB' tidak terdeteksi." }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }

  try {
    await initializeTable(DB);
    const body = await context.request.json<any>();
    
    if (!body.id || !body.title || !body.excerpt || !body.content || !body.author) {
      return new Response(JSON.stringify({ error: "Bidang wajib tidak lengkap." }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }

    const isPinned = body.isPinned ? 1 : 0;

    await DB.prepare(
      "UPDATE school_news SET title = ?, excerpt = ?, content = ?, category = ?, date = ?, imageUrl = ?, author = ?, isPinned = ? WHERE id = ?"
    )
    .bind(
      body.title,
      body.excerpt,
      body.content,
      body.category || "umum",
      body.date,
      body.imageUrl || "",
      body.author,
      isPinned,
      body.id
    )
    .run();

    return new Response(JSON.stringify({ success: true }), { headers: CORS_HEADERS });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
};

export const onRequestDelete: PagesFunction<Env> = async (context) => {
  const { DB } = context.env;
  if (!DB) {
    return new Response(JSON.stringify({ error: "Binding D1 'DB' tidak terdeteksi." }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }

  try {
    await initializeTable(DB);
    const url = new URL(context.request.url);
    const id = url.searchParams.get("id");

    if (!id) {
      return new Response(JSON.stringify({ error: "Parameter ID diperlukan." }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }

    await DB.prepare("DELETE FROM school_news WHERE id = ?").bind(id).run();

    return new Response(JSON.stringify({ success: true }), { headers: CORS_HEADERS });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
};
