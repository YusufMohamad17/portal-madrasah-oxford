interface Env {
  DB: D1Database;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json",
};

const MOCK_EVENTS = [
  {
    id: "event-1",
    title: "Tabligh Akbar & Doa Bersama Jelang Tahun Ajaran Baru",
    description: "Kajian spiritual bersama wali murid, siswa baru, dan masyarakat umum dalam rangka memperkuat bekal spiritualitas dan ketakwaan mental menyambut tahun ajaran modern.",
    date: "15 Juli 2026",
    time: "08:00 - 11:30 WIB",
    location: "Masjid Raya Al-Barokah Madrasah",
    category: "keagamaan",
    organizer: "OSIS & Majelis Ta'lim Madrasah",
    registrationLink: "#"
  },
  {
    id: "event-2",
    title: "workshop Pembinaan Olimpiade Sains Nasional (OSN) 2026",
    description: "Pendampingan intensif bersama dosen-dosen expert dari Institut Teknologi Bandung (ITB) dan Universitas Gadjah Mada (UGM) untuk cabang Matematika, Fisika, dan Informatika.",
    date: "21 Juli 2026",
    time: "09:00 - 15:00 WIB",
    location: "Aula Pertemuan Utama Lantai 3",
    category: "akademik",
    organizer: "Dinas Pendidikan & Waka Kesiswaan",
    registrationLink: "#"
  },
  {
    id: "event-3",
    title: "Pekan Kreasi Seni dan Festival Kuliner Halal Antar Kelas",
    description: "Ajang unjuk kreativitas seni bela diri, kaligrafi, robotika berbasis IoT, pameran ilmiah, serta stan kuliner masakan tradisional sehat.",
    date: "02 Agustus 2026",
    time: "08:00 - 16:30 WIB",
    location: "Lapangan Utama & Selasar Gedung B",
    category: "ekskul",
    organizer: "Unit Kegiatan Ekstrakurikuler Madrasah",
    registrationLink: "#"
  },
  {
    id: "event-4",
    title: "Program Bakti Sosial Kemasyarakatan & Khitanan Massal",
    description: "Kegiatan rutin tahunan dalam mengaplikasikan nilai kepedulian sosial madrasah, menyediakan layanan pemeriksaan gratis serta penyaluran sembako dhuafa.",
    date: "12 Agustus 2026",
    time: "07:30 - 14:00 WIB",
    location: "Ruang Serbaguna Madrasah & Lingkungan Sekitar",
    category: "sosial",
    organizer: "Komite Madrasah & Lembaga Zakat Al-Fatih",
    registrationLink: "#"
  }
];

async function initializeTable(DB: D1Database) {
  await DB.exec(`
    CREATE TABLE IF NOT EXISTS school_events (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      location TEXT NOT NULL,
      category TEXT CHECK(category IN ('akademik', 'sosial', 'keagamaan', 'ekskul')) DEFAULT 'akademik',
      organizer TEXT NOT NULL,
      registrationLink TEXT
    );
  `);

  const countResult = await DB.prepare("SELECT COUNT(*) as count FROM school_events").first<{ count: number }>();
  if (countResult && countResult.count === 0) {
    for (const item of MOCK_EVENTS) {
      await DB.prepare(
        "INSERT INTO school_events (id, title, description, date, time, location, category, organizer, registrationLink) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
      )
      .bind(
        item.id,
        item.title,
        item.description,
        item.date,
        item.time,
        item.location,
        item.category,
        item.organizer,
        item.registrationLink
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
    const { results } = await DB.prepare("SELECT * FROM school_events ORDER BY id DESC").all();
    return new Response(JSON.stringify(results), { headers: CORS_HEADERS });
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
    
    if (!body.title || !body.description || !body.date || !body.time || !body.location || !body.organizer) {
      return new Response(JSON.stringify({ error: "Bidang wajib tidak lengkap." }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }

    const id = body.id || "event-" + Date.now();

    await DB.prepare(
      "INSERT INTO school_events (id, title, description, date, time, location, category, organizer, registrationLink) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
    )
    .bind(
      id,
      body.title,
      body.description,
      body.date,
      body.time,
      body.location,
      body.category || "akademik",
      body.organizer,
      body.registrationLink || "#"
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
    
    if (!body.id || !body.title || !body.description || !body.date || !body.time || !body.location || !body.organizer) {
      return new Response(JSON.stringify({ error: "Bidang wajib tidak lengkap." }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }

    await DB.prepare(
      "UPDATE school_events SET title = ?, description = ?, date = ?, time = ?, location = ?, category = ?, organizer = ?, registrationLink = ? WHERE id = ?"
    )
    .bind(
      body.title,
      body.description,
      body.date,
      body.time,
      body.location,
      body.category || "akademik",
      body.organizer,
      body.registrationLink || "#",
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

    await DB.prepare("DELETE FROM school_events WHERE id = ?").bind(id).run();

    return new Response(JSON.stringify({ success: true }), { headers: CORS_HEADERS });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
};
