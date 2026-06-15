interface Env {
  DB: D1Database;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json",
};

const MOCK_TEACHERS = [
  {
    id: "t-1",
    name: "Dr. H. Ahmad Fauzi, M.Pd.",
    role: "Kepala Madrasah & Pengajar Fiqih Muamalah",
    subject: "Hukum Fiqih & Manajemen Pendidikan",
    education: "S3 Manajemen Pendidikan Islam (UIN Syarif Hidayatullah Jakarta)",
    avatarUrl: "https://images.unsplash.com/photo-1544168190-79c17527004f?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t-2",
    name: "Ustadzah Siti Aminah, Lc., M.A.",
    role: "Guru Bidang Studi Al-Qur'an Hadits & Bahasa Arab",
    subject: "Tafsir, Uluumul Quran, dan Sastra Arab",
    education: "S2 Sastra Arab (Lembaga Ilmu Pengetahuan Islam dan Arab & Universitas Al-Azhar, Kairo)",
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t-3",
    name: "Heru Prasetyo, M.Si.",
    role: "Koordinator Riset Sains & Guru Fisika Astronomi",
    subject: "Fisika Kebumian, Astronomi, & Olimpiade Sains",
    education: "S2 Fisika Teoritis (Institut Teknologi Bandung)",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "t-4",
    name: "Kania Dewi, M.Pd.",
    role: "Guru Bahasa Inggris & Koordinator Debat Bahasa",
    subject: "English Literature, TOEFL/IELTS Preparation",
    education: "S2 Pendidikan Bahasa Inggris (Universitas Pendidikan Indonesia)",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150"
  }
];

async function initializeTable(DB: D1Database) {
  await DB.exec(`
    CREATE TABLE IF NOT EXISTS school_teachers (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      subject TEXT NOT NULL,
      education TEXT NOT NULL,
      avatarUrl TEXT NOT NULL
    );
  `);

  const countResult = await DB.prepare("SELECT COUNT(*) as count FROM school_teachers").first<{ count: number }>();
  if (countResult && countResult.count === 0) {
    for (const item of MOCK_TEACHERS) {
      await DB.prepare(
        "INSERT INTO school_teachers (id, name, role, subject, education, avatarUrl) VALUES (?, ?, ?, ?, ?, ?)"
      )
      .bind(
        item.id,
        item.name,
        item.role,
        item.subject,
        item.education,
        item.avatarUrl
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
    const { results } = await DB.prepare("SELECT * FROM school_teachers ORDER BY id ASC").all();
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
    
    if (!body.name || !body.role || !body.subject || !body.education || !body.avatarUrl) {
      return new Response(JSON.stringify({ error: "Bidang wajib tidak lengkap." }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }

    const id = body.id || "t-" + Date.now();

    await DB.prepare(
      "INSERT INTO school_teachers (id, name, role, subject, education, avatarUrl) VALUES (?, ?, ?, ?, ?, ?)"
    )
    .bind(
      id,
      body.name,
      body.role,
      body.subject,
      body.education,
      body.avatarUrl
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
    
    if (!body.id || !body.name || !body.role || !body.subject || !body.education || !body.avatarUrl) {
      return new Response(JSON.stringify({ error: "Bidang wajib tidak lengkap." }), {
        status: 400,
        headers: CORS_HEADERS
      });
    }

    await DB.prepare(
      "UPDATE school_teachers SET name = ?, role = ?, subject = ?, education = ?, avatarUrl = ? WHERE id = ?"
    )
    .bind(
      body.name,
      body.role,
      body.subject,
      body.education,
      body.avatarUrl,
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

    await DB.prepare("DELETE FROM school_teachers WHERE id = ?").bind(id).run();

    return new Response(JSON.stringify({ success: true }), { headers: CORS_HEADERS });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: CORS_HEADERS
    });
  }
};
