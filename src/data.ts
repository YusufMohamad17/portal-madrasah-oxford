import { SchoolNews, SchoolEvent, Teacher, AlumniProfile, ScheduleDay } from "./types";

export const SCHOOL_STATS = [
  { label: "Siswa Aktif", value: "850+" },
  { label: "Tenaga Pengajar", value: "48" },
  { label: "Akreditasi", value: "A (Unggul)" },
  { label: "Rasio Kelulusan PTN/Luar Negeri", value: "94%" }
];

export const MOCK_NEWS: SchoolNews[] = [
  {
    id: "news-1",
    title: "Penerimaan Peserta Didik Baru (PPDB) Jalur Prestasi Tahun Diklat 2026/2027 Resmi Dibuka",
    excerpt: "Madrasah membuka seleksi PPDB Jalur Prestasi Akademik dan Non-Akademik mulai Juni hingga Juli 2026 dengan beasiswa pendidikan penuh bagi hafiz Qur'an.",
    content: "Penerimaan Peserta Didik Baru (PPDB) Madrasah Aliyah Unggulan kembali dibuka untuk tahun ajaran 2026/2027. Pada gelombang ini, pihak panitia mengutamakan Jalur Prestasi khusus bagi calon siswa yang memiliki rekam jejak juara kelas di sekolah asal, juara kejuaraaan minimal tingkat kabupaten, serta program khusus Beasiswa Hafiz (penghafal Al-Qur'an minimal 5 Juz). Proses pendaftaran dilakukan secara online melalui link portal PPDB terintegrasi kami, dan verifikasi fisik berkas akan dijadwalkan secara bertahap demi menjaga kenyamanan peserta dan panitia.",
    category: "ppdb",
    date: "12 Juni 2026",
    imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=1000",
    author: "Panitia PPDB Madrasah",
    isPinned: true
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
    isPinned: true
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
    isPinned: false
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
    isPinned: false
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
    isPinned: false
  }
];

export const MOCK_EVENTS: SchoolEvent[] = [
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

export const MOCK_TEACHERS: Teacher[] = [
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

export const MOCK_ALUMNI: AlumniProfile[] = [
  {
    id: "a-1",
    name: "Muhammad Rizky, B.Sc.",
    graduationYear: "2020",
    currentProfession: "Software Engineer at Cloudflare (Singapura)",
    testimony: "Integrasi ilmu sains dengan nilai mulia akhlak di Madrasah memberi saya pondasi mental yang luar biasa kuat saat kuliah di luar negeri. Di sini kami tidak sekadar belajar, tetapi dibimbing untuk mandiri, berintegritas, dan inovatif.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "a-2",
    name: "dr. Nayla Az-Zahra",
    graduationYear: "2018",
    currentProfession: "Residen Dokter Anak & Aktivis Medis (RSUP Dr. Sardjito / UGM)",
    testimony: "Di Madrasah, saya dibekali program akselerasi olimpiade serta pendalaman Al-Qur'an melalui beasiswa hafiz. Kemampuan mengatur waktu yang telah terlatih sejak bangku asrama sangat membantu saya dalam mengarungi studi kedokteran yang padat.",
    avatarUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "a-3",
    name: "Farhan Ma'ruf, M.A.",
    graduationYear: "2017",
    currentProfession: "Kandidat Ph.D Hukum Islam (King Abdulaziz University, Jeddah)",
    testimony: "Struktur kurikulum Aliyah Unggulan setara dengan standar Timur Tengah dan Eropa. Guru-gurunya sangat suportif membimbing santri untuk lolos seleksi beasiswa luar negeri. Alun-alun ilmu madrasah ini selalu kurindukan.",
    avatarUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150"
  }
];

export const MOCK_SCHEDULES: ScheduleDay[] = [
  {
    day: "Senin",
    items: [
      { time: "07:15 - 07:30", subject: "Dhuha Berjamaah & Dzikir Pagi", teacher: "Tim Asrama", room: "Masjid Jami'" },
      { time: "07:30 - 09:00", subject: "Al-Qur'an Hadits", teacher: "Ustadzah Siti Aminah, Lc., M.A.", room: "XI-A MIPA" },
      { time: "09:00 - 10:30", subject: "Matematika Peminatan", teacher: "Drs. Joko Susilo, M.Pd.", room: "XI-A MIPA" },
      { time: "10:30 - 11:00", subject: "Istirahat Ke-1", teacher: "-", room: "Selasar" },
      { time: "11:00 - 12:30", subject: "Fisika Kebumian", teacher: "Heru Prasetyo, M.Si.", room: "Lab Fisika" },
      { time: "12:30 - 13:30", subject: "Sholat Dzuhur & Makan Siang", teacher: "Pendamping Asrama", room: "Masjid & Kantin" },
      { time: "13:30 - 15:00", subject: "Bahasa Arab Sastra", teacher: "Ustadzah Siti Aminah, Lc., M.A.", room: "XI-A MIPA" }
    ],
  },
  {
    day: "Selasa",
    items: [
      { time: "07:15 - 07:30", subject: "Tahfidz Al-Qur'an (Murajaah)", teacher: "Ustad Syarif", room: "Masjid Jami'" },
      { time: "07:30 - 09:00", subject: "Aqidah Akhlak", teacher: "Ustadz H. Lukman, Lc.", room: "XI-A MIPA" },
      { time: "09:00 - 10:30", subject: "Bahasa Inggris (IELTS Prep)", teacher: "Kania Dewi, M.Pd.", room: "XI-A MIPA" },
      { time: "10:30 - 11:00", subject: "Istirahat Ke-1", teacher: "-", room: "Selasar" },
      { time: "11:00 - 12:30", subject: "Biologi Genetika", teacher: "Riana Lestari, S.Si.", room: "Lab Biologi" },
      { time: "12:30 - 13:30", subject: "Sholat Dzuhur & Makan Siang", teacher: "-", room: "Masjid & Kantin" },
      { time: "13:30 - 15:00", subject: "Sejarah Kebudayaan Islam (SKI)", teacher: "Ustadz Hilman, S.Ag.", room: "XI-A MIPA" }
    ],
  },
  {
    day: "Rabu",
    items: [
      { time: "07:15 - 07:30", subject: "Kultum Pagi Siswa (Kultum)", teacher: "Wali Kelas", room: "Masjid Jami'" },
      { time: "07:30 - 09:00", subject: "Kimia Organik", teacher: "Dra. Elvy Sukaesih", room: "Lab Kimia" },
      { time: "09:00 - 10:30", subject: "Ushul Fiqih", teacher: "Dr. H. Ahmad Fauzi, M.Pd.", room: "XI-A MIPA" },
      { time: "10:30 - 11:00", subject: "Istirahat Ke-1", teacher: "-", room: "Selasar" },
      { time: "11:00 - 12:30", subject: "Informatika & Pemrograman", teacher: "Arif Hidayat, M.T.", room: "Lab Komputer" },
      { time: "12:30 - 13:30", subject: "Sholat Dzuhur & Makan Siang", teacher: "-", room: "Masjid & Kantin" },
      { time: "13:30 - 15:00", subject: "Bahasa Indonesia", teacher: "Sitti Nurbaya, M.Pd.", room: "XI-A MIPA" }
    ],
  },
  {
    day: "Kamis",
    items: [
      { time: "07:15 - 07:30", subject: "Dhuha Berjamaah & Pembacaan Surah Al-Kahfi", teacher: "Tim Keagamaan", room: "Masjid Jami'" },
      { time: "07:30 - 09:00", subject: "Ekonomi Syariah & IPS", teacher: "Budi Santoso, M.E.", room: "XI-A MIPA" },
      { time: "09:00 - 10:30", subject: "Bahasa Inggris (Debating)", teacher: "Kania Dewi, M.Pd.", room: "XI-A MIPA" },
      { time: "10:30 - 11:00", subject: "Istirahat Ke-1", teacher: "-", room: "Selasar" },
      { time: "11:00 - 12:30", subject: "Seni Kaligrafi Islam", teacher: "Ustadz Khatthoti", room: "Studio Seni" },
      { time: "12:30 - 13:30", subject: "Sholat Dzuhur & Makan Siang", teacher: "-", room: "Masjid & Kantin" },
      { time: "13:30 - 15:00", subject: "Pendidikan Kewarganegaraan (PKn)", teacher: "Sudjatmiko, M.H.", room: "XI-A MIPA" }
    ],
  }
];
