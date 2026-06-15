import React, { useState } from "react";
import { 
  motion, 
  AnimatePresence 
} from "motion/react";
import { 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Database, 
  Info, 
  FileText, 
  Calendar, 
  User, 
  Sparkles, 
  CloudLightning, 
  Terminal, 
  Image,
  Tag,
  Clock,
  MapPin,
  RefreshCw,
  TrendingUp,
  AlertCircle
} from "lucide-react";
import { SchoolNews, SchoolEvent, Teacher } from "../types";

interface AdminDashboardProps {
  news: SchoolNews[];
  setNews: React.Dispatch<React.SetStateAction<SchoolNews[]>>;
  events: SchoolEvent[];
  setEvents: React.Dispatch<React.SetStateAction<SchoolEvent[]>>;
  teachers: Teacher[];
  setTeachers: React.Dispatch<React.SetStateAction<Teacher[]>>;
}

export default function AdminDashboard({
  news,
  setNews,
  events,
  setEvents,
  teachers,
  setTeachers
}: AdminDashboardProps) {
  // Navigation tabs
  const [activeTab, setActiveTab] = useState<"news" | "events" | "teachers" | "d1-schema">("news");
  
  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Modal forms states
  const [newsModal, setNewsModal] = useState<{
    show: boolean;
    mode: "add" | "edit";
    data: Partial<SchoolNews>;
  }>({
    show: false,
    mode: "add",
    data: {}
  });

  const [eventModal, setEventModal] = useState<{
    show: boolean;
    mode: "add" | "edit";
    data: Partial<SchoolEvent>;
  }>({
    show: false,
    mode: "add",
    data: {}
  });

  const [teacherModal, setTeacherModal] = useState<{
    show: boolean;
    mode: "add" | "edit";
    data: Partial<Teacher>;
  }>({
    show: false,
    mode: "add",
    data: {}
  });

  // Save triggers and alerts
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const triggerAlert = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  // Handler for uploading files directly to Cloudflare R2 proxy
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, target: "news" | "teacher") => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success && data.url) {
        if (target === "news") {
          setNewsModal(prev => ({
            ...prev,
            data: { ...prev.data, imageUrl: data.url }
          }));
        } else {
          setTeacherModal(prev => ({
            ...prev,
            data: { ...prev.data, avatarUrl: data.url }
          }));
        }
        triggerAlert("Media berhasil diupload ke Cloudflare R2!");
      } else {
        alert("Gagal mengupload gambar: " + (data.error || "Kesalahan tidak diketahui"));
      }
    } catch (err: any) {
      console.error("Gagal mengupload:", err);
      alert("Gagal mengupload ke Cloudflare R2: " + err.message);
    } finally {
      setIsUploading(false);
    }
  };

  // ----------------------------------------
  // NEWS CRUD HANDLERS
  // ----------------------------------------
  const handleOpenNewsModal = (mode: "add" | "edit", item?: SchoolNews) => {
    setNewsModal({
      show: true,
      mode,
      data: item || {
        title: "",
        excerpt: "",
        content: "",
        category: "pengumuman",
        date: new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
        imageUrl: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=1000",
        author: "Tim Administrasi",
        isPinned: false
      }
    });
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    const d = newsModal.data;
    if (!d.title || !d.excerpt || !d.content) {
      alert("Harap lengkapi semua bidang wajib!");
      return;
    }

    setIsSaving(true);
    try {
      const isAdd = newsModal.mode === "add";
      const method = isAdd ? "POST" : "PUT";
      const payload = {
        ...d,
        id: isAdd ? "news-" + Date.now() : d.id,
        imageUrl: d.imageUrl || "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=1000",
        date: d.date || new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }),
      };

      const res = await fetch("/api/news", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Gagal menyimpan data ke D1");

      let updatedNews: SchoolNews[];
      if (isAdd) {
        updatedNews = [payload as SchoolNews, ...news];
        triggerAlert("Berita baru berhasil ditambahkan!");
      } else {
        updatedNews = news.map(item => 
          item.id === d.id ? (payload as SchoolNews) : item
        );
        triggerAlert("Berita berhasil diperbarui!");
      }

      setNews(updatedNews);
      localStorage.setItem("madrasah_news", JSON.stringify(updatedNews));
      setNewsModal({ show: false, mode: "add", data: {} });
    } catch (err: any) {
      console.error(err);
      alert("Gagal mengoperasikan D1: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteNews = async (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus warta/pengumuman ini?")) {
      try {
        const res = await fetch(`/api/news?id=${id}`, {
          method: "DELETE"
        });
        if (!res.ok) throw new Error("Gagal menghapus data dari D1");

        const updated = news.filter(item => item.id !== id);
        setNews(updated);
        localStorage.setItem("madrasah_news", JSON.stringify(updated));
        triggerAlert("Berita berhasil dihapus!");
      } catch (err: any) {
        console.error(err);
        alert("Gagal menghapus dari D1: " + err.message);
      }
    }
  };

  // ----------------------------------------
  // EVENTS CRUD HANDLERS
  // ----------------------------------------
  const handleOpenEventModal = (mode: "add" | "edit", item?: SchoolEvent) => {
    setEventModal({
      show: true,
      mode,
      data: item || {
        title: "",
        description: "",
        date: "20 Juli 2026",
        time: "08:00 - 12:00 WIB",
        location: "Aula Madrasah Utama",
        category: "akademik",
        organizer: "Komite Madrasah",
        registrationLink: "#"
      }
    });
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    const d = eventModal.data;
    if (!d.title || !d.description) {
      alert("Harap lengkapi semua bidang wajib!");
      return;
    }

    setIsSaving(true);
    try {
      const isAdd = eventModal.mode === "add";
      const method = isAdd ? "POST" : "PUT";
      const payload = {
        ...d,
        id: isAdd ? "event-" + Date.now() : d.id,
        date: d.date || "20 Juli 2026",
        time: d.time || "08:00 - 12:00 WIB",
        location: d.location || "Aula Madrasah Utama",
        category: d.category || "akademik",
        organizer: d.organizer || "Komite Madrasah",
        registrationLink: d.registrationLink || "#"
      };

      const res = await fetch("/api/events", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Gagal menyimpan data ke D1");

      let updatedEvents: SchoolEvent[];
      if (isAdd) {
        updatedEvents = [...events, payload as SchoolEvent];
        triggerAlert("Agenda kegiatan baru berhasil ditambahkan!");
      } else {
        updatedEvents = events.map(item => 
          item.id === d.id ? (payload as SchoolEvent) : item
        );
        triggerAlert("Agenda kegiatan berhasil diperbarui!");
      }

      setEvents(updatedEvents);
      localStorage.setItem("madrasah_events", JSON.stringify(updatedEvents));
      setEventModal({ show: false, mode: "add", data: {} });
    } catch (err: any) {
      console.error(err);
      alert("Gagal mengoperasikan D1: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus agenda kegiatan ini?")) {
      try {
        const res = await fetch(`/api/events?id=${id}`, {
          method: "DELETE"
        });
        if (!res.ok) throw new Error("Gagal menghapus data dari D1");

        const updated = events.filter(item => item.id !== id);
        setEvents(updated);
        localStorage.setItem("madrasah_events", JSON.stringify(updated));
        triggerAlert("Agenda kegiatan berhasil dihapus!");
      } catch (err: any) {
        console.error(err);
        alert("Gagal menghapus dari D1: " + err.message);
      }
    }
  };

  // ----------------------------------------
  // TEACHERS CRUD HANDLERS
  // ----------------------------------------
  const handleOpenTeacherModal = (mode: "add" | "edit", item?: Teacher) => {
    setTeacherModal({
      show: true,
      mode,
      data: item || {
        name: "",
        role: "Guru Bidang Studi",
        subject: "",
        education: "",
        avatarUrl: "https://images.unsplash.com/photo-1544168190-79c17527004f?auto=format&fit=crop&q=80&w=150"
      }
    });
  };

  const handleSaveTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    const d = teacherModal.data;
    if (!d.name || !d.subject || !d.education) {
      alert("Harap lengkapi nama guru, mata pelajaran, dan latar belakang pendidikan!");
      return;
    }

    setIsSaving(true);
    try {
      const isAdd = teacherModal.mode === "add";
      const method = isAdd ? "POST" : "PUT";
      const payload = {
        ...d,
        id: isAdd ? "t-" + Date.now() : d.id,
        role: d.role || "Guru Bidang Studi",
        avatarUrl: d.avatarUrl || "https://images.unsplash.com/photo-1544168190-79c17527004f?auto=format&fit=crop&q=80&w=150"
      };

      const res = await fetch("/api/teachers", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Gagal menyimpan data ke D1");

      let updatedTeachers: Teacher[];
      if (isAdd) {
        updatedTeachers = [...teachers, payload as Teacher];
        triggerAlert("Data pengajar baru berhasil ditambahkan!");
      } else {
        updatedTeachers = teachers.map(item => 
          item.id === d.id ? (payload as Teacher) : item
        );
        triggerAlert("Data pengajar berhasil diperbarui!");
      }

      setTeachers(updatedTeachers);
      localStorage.setItem("madrasah_teachers", JSON.stringify(updatedTeachers));
      setTeacherModal({ show: false, mode: "add", data: {} });
    } catch (err: any) {
      console.error(err);
      alert("Gagal mengoperasikan D1: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteTeacher = async (id: string) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus data pengajar ini dari daftar dewan guru?")) {
      try {
        const res = await fetch(`/api/teachers?id=${id}`, {
          method: "DELETE"
        });
        if (!res.ok) throw new Error("Gagal menghapus data dari D1");

        const updated = teachers.filter(item => item.id !== id);
        setTeachers(updated);
        localStorage.setItem("madrasah_teachers", JSON.stringify(updated));
        triggerAlert("Data guru berhasil dihapus!");
      } catch (err: any) {
        console.error(err);
        alert("Gagal menghapus dari D1: " + err.message);
      }
    }
  };

  // SQL code preview for D1 table creations
  const d1SqlSchema = `-- 1. SKEMA INisialisasi Database Cloudflare D1 SQL
-- D1 merupakan Relational SQL Database Serverless berbasis SQLite dari Cloudflare.
-- Salin dan eksekusi skema ini di Cloudflare Dashboard Anda untuk mempersiapkan tabel.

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

CREATE TABLE IF NOT EXISTS school_teachers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  subject TEXT NOT NULL,
  education TEXT NOT NULL,
  avatarUrl TEXT NOT NULL
);

-- 2. CONTOH SEED DATA AWAL (INSERT STATEMENT)
INSERT OR IGNORE INTO school_news (id, title, excerpt, content, category, date, author, isPinned) VALUES 
('news-1', 'PPDB Jalur Prestasi 2026 Resmi Dibuka', 'Pembukaan jalur ujian khusus calon hafiz...', 'Isi lengkap berita...', 'ppdb', '12 Juni 2026', 'Panitia Penerimaan', 1);`;

  return (
    <div className="bg-stone-50 py-10" id="admin-main-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="bg-white p-6 md:p-8 border-t-8 border-madrasah-yellow-500 shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-madrasah-green-700 font-mono text-xs font-bold tracking-widest uppercase">
              <Database className="w-4 h-4" /> SECURE ADMINISTRATOR CONTROL CENTER
            </div>
            <h1 className="text-3xl font-serif font-black text-stone-900 mt-1">
              Dasbor Manajemen Konten Portal
            </h1>
            <p className="text-stone-500 text-xs mt-1.5 leading-relaxed max-w-2xl">
              Gunakan panel ini untuk mengedit serta memanipulasi Berita Utama, Agenda Kajian & Kegiatan, dan Profil Dewan Guru secara live. Seluruh mutasi data tersimpan langsung di browser Anda.
            </p>
          </div>
          <div className="bg-madrasah-green-50 border border-madrasah-green-200 p-4 shrink-0 flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <div className="text-xs">
              <div className="font-bold text-madrasah-green-800">State Connection: Active</div>
              <div className="text-[10px] text-stone-500 font-mono">Persistence: LocalLocalStorage + D1 Prepared</div>
            </div>
          </div>
        </div>

        {/* Success alert banner */}
        <AnimatePresence>
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 mb-6 text-xs flex items-center justify-between rounded-sm"
              id="admin-alert-banner"
            >
              <span className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 font-bold" />
                <strong>Sistem Notifikasi:</strong> {successMsg}
              </span>
              <button onClick={() => setSuccessMsg(null)} className="text-emerald-500 hover:text-emerald-700">Tutup</button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Overview Stats Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 border-t-4 border-madrasah-green-700 shadow-sm">
            <div className="text-xs font-mono text-stone-400 uppercase">Warta Berita</div>
            <div className="text-3xl font-serif font-black text-stone-900 mt-1">{news.length} Artikel</div>
            <p className="text-[9px] text-stone-500 mt-1 leading-none">Aktif tayang di Portal</p>
          </div>

          <div className="bg-white p-5 border-t-4 border-madrasah-yellow-500 shadow-sm">
            <div className="text-xs font-mono text-stone-400 uppercase">Agenda Kegiatan</div>
            <div className="text-3xl font-serif font-black text-stone-900 mt-1">{events.length} Terdaftar</div>
            <p className="text-[9px] text-stone-500 mt-1 leading-none">Kajian, OSN & Sosial</p>
          </div>

          <div className="bg-white p-5 border-t-4 border-madrasah-green-700 shadow-sm">
            <div className="text-xs font-mono text-stone-400 uppercase">Dewan Guru</div>
            <div className="text-3xl font-serif font-black text-stone-900 mt-1">{teachers.length} Asatidzah</div>
            <p className="text-[9px] text-stone-500 mt-1 leading-none">Profil Tenaga Pendidik</p>
          </div>

          <div className="bg-white p-5 border-t-4 border-emerald-500 bg-emerald-50/20 shadow-sm">
            <div className="text-xs font-mono text-stone-400 uppercase">Platform Relasi</div>
            <div className="text-xl font-serif font-bold text-emerald-800 mt-2">D1 SQLite Sync</div>
            <p className="text-[9px] text-emerald-600 mt-1 select-none font-bold">Cloudflare Core Ready</p>
          </div>
        </div>

        {/* TAB CONTROLS */}
        <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-4 mb-8">
          <button 
            id="tab-news-admin"
            onClick={() => { setActiveTab("news"); setSearchTerm(""); }}
            className={`px-4 py-2.5 text-xs text-center uppercase tracking-wider font-bold border transition-all cursor-pointer ${
              activeTab === "news" 
                ? "bg-madrasah-green-700 text-white border-madrasah-green-700 shadow-sm" 
                : "bg-white text-stone-700 border-stone-200 hover:bg-stone-50"
            }`}
          >
            <FileText className="w-3.5 h-3.5 inline mr-1.5" /> Kelola Berita / Warta ({news.length})
          </button>

          <button 
            id="tab-events-admin"
            onClick={() => { setActiveTab("events"); setSearchTerm(""); }}
            className={`px-4 py-2.5 text-xs text-center uppercase tracking-wider font-bold border transition-all cursor-pointer ${
              activeTab === "events" 
                ? "bg-madrasah-green-700 text-white border-madrasah-green-700 shadow-sm" 
                : "bg-white text-stone-700 border-stone-200 hover:bg-stone-50"
            }`}
          >
            <Calendar className="w-3.5 h-3.5 inline mr-1.5" /> Kelola Agenda Kajian ({events.length})
          </button>

          <button 
            id="tab-teachers-admin"
            onClick={() => { setActiveTab("teachers"); setSearchTerm(""); }}
            className={`px-4 py-2.5 text-xs text-center uppercase tracking-wider font-bold border transition-all cursor-pointer ${
              activeTab === "teachers" 
                ? "bg-madrasah-green-700 text-white border-madrasah-green-700 shadow-sm" 
                : "bg-white text-stone-700 border-stone-200 hover:bg-stone-50"
            }`}
          >
            <User className="w-3.5 h-3.5 inline mr-1.5" /> Manajemen Dewan Guru ({teachers.length})
          </button>

          <button 
            id="tab-d1-admin"
            onClick={() => { setActiveTab("d1-schema"); setSearchTerm(""); }}
            className={`px-4 py-2.5 text-xs text-center uppercase tracking-wider font-bold border transition-all cursor-pointer bg-madrasah-yellow-101 hover:bg-madrasah-yellow-600 text-madrasah-green-950 ${
              activeTab === "d1-schema" 
                ? "ring-2 ring-madrasah-green-700 font-black" 
                : "border-stone-200"
            }`}
          >
            <Database className="w-3.5 h-3.5 inline mr-1.5" /> Setup Cloudflare D1 SQL & Fix Bindings 🛠️
          </button>
        </div>

        {/* SEARCH AND ADD BUTTON BAR */}
        {activeTab !== "d1-schema" && (
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 bg-white p-4 border border-stone-200 mb-6">
            <div className="relative flex-1">
              <input 
                type="text" 
                placeholder={`Cari data berdasarkan judul, kategori, atau subjek nama...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-xs p-2.5 pl-8 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 rounded-none text-stone-800"
              />
              <span className="absolute left-2.5 top-3 text-stone-400">🔍</span>
            </div>
            
            {activeTab === "news" && (
              <button
                type="button"
                onClick={() => handleOpenNewsModal("add")}
                className="bg-madrasah-green-700 hover:bg-madrasah-green-800 text-white font-bold py-2.5 px-4 text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer rounded-none shrink-0"
              >
                <Plus className="w-4 h-4" /> Tambah Warta Baru
              </button>
            )}

            {activeTab === "events" && (
              <button
                type="button"
                onClick={() => handleOpenEventModal("add")}
                className="bg-madrasah-green-700 hover:bg-madrasah-green-800 text-white font-bold py-2.5 px-4 text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer rounded-none shrink-0"
              >
                <Plus className="w-4 h-4" /> Tambah Agenda Baru
              </button>
            )}

            {activeTab === "teachers" && (
              <button
                type="button"
                onClick={() => handleOpenTeacherModal("add")}
                className="bg-madrasah-green-700 hover:bg-madrasah-green-800 text-white font-bold py-2.5 px-4 text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer rounded-none shrink-0"
              >
                <Plus className="w-4 h-4" /> Daftarkan Staff Guru
              </button>
            )}
          </div>
        )}

        {/* ========================================================
            TAB CONTENT: NEWS
            ======================================================== */}
        {activeTab === "news" && (
          <div className="bg-white border border-stone-200 overflow-hidden shadow-sm" id="admin-news-panel">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-stone-200 text-left text-xs text-stone-600">
                <thead className="bg-stone-50 text-[10px] font-mono uppercase text-stone-500 tracking-wider">
                  <tr>
                    <th scope="col" className="p-4 w-12">No</th>
                    <th scope="col" className="p-4">Visual</th>
                    <th scope="col" className="p-4">Judul Artikel & Tanggal</th>
                    <th scope="col" className="p-4">Kategori</th>
                    <th scope="col" className="p-4">Penulis (Author)</th>
                    <th scope="col" className="p-4">Prioritas</th>
                    <th scope="col" className="p-4 text-center w-28">Aksi Kontrol</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 bg-white">
                  {news
                    .filter(item => 
                      item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                      item.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      item.category.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((item, index) => (
                      <tr key={item.id} className="hover:bg-stone-50/50 transition-colors">
                        <td className="p-4 font-mono text-stone-400">{index + 1}</td>
                        <td className="p-4">
                          <div className="w-12 h-10 border border-stone-300 bg-stone-100 overflow-hidden shrink-0">
                            <img src={item.imageUrl} alt="" className="w-full h-full object-cover" />
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="font-bold text-stone-900 leading-snug">{item.title}</div>
                          <div className="text-[10px] text-stone-400 mt-1">{item.date}</div>
                        </td>
                        <td className="p-4">
                          <span className="bg-stone-100 border text-stone-600 font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-sm">
                            {item.category}
                          </span>
                        </td>
                        <td className="p-4 text-stone-700">{item.author}</td>
                        <td className="p-4">
                          {item.isPinned ? (
                            <span className="bg-madrasah-yellow-100 border border-madrasah-yellow-400 text-madrasah-yellow-800 text-[9px] font-bold px-1.5 py-0.5 rounded-sm">
                              PINNED
                            </span>
                          ) : (
                            <span className="text-stone-300 font-mono text-[9px]">Standar</span>
                          )}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => handleOpenNewsModal("edit", item)}
                              className="p-1 px-2 border hover:bg-stone-100 text-stone-600 hover:text-stone-900 cursor-pointer"
                              title="Edit Warta"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteNews(item.id)}
                              className="p-1 px-2 border border-red-250 bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                              title="Hapus Warta"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  {news.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-stone-400">
                        Tidak ada warta kabar yang terdaftar. Silakan buat murni melalui tombol "Tambah Warta Baru".
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB CONTENT: EVENTS
            ======================================================== */}
        {activeTab === "events" && (
          <div className="bg-white border border-stone-200 overflow-hidden shadow-sm" id="admin-events-panel">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-stone-200 text-left text-xs text-stone-600">
                <thead className="bg-stone-50 text-[10px] font-mono uppercase text-stone-500 tracking-wider">
                  <tr>
                    <th scope="col" className="p-4 w-12">No</th>
                    <th scope="col" className="p-4">Judul Agenda</th>
                    <th scope="col" className="p-4">Waktu Pelaksanaan</th>
                    <th scope="col" className="p-4">Lokasi & Tempat</th>
                    <th scope="col" className="p-4">Kategori</th>
                    <th scope="col" className="p-4">Sponsor/Penyelenggara</th>
                    <th scope="col" className="p-4 text-center w-28">Aksi Kontrol</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 bg-white">
                  {events
                    .filter(item => 
                      item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      item.category.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((item, index) => (
                      <tr key={item.id} className="hover:bg-stone-50/50 transition-colors">
                        <td className="p-4 font-mono text-stone-400">{index + 1}</td>
                        <td className="p-4">
                          <div className="font-bold text-stone-900 leading-snug">{item.title}</div>
                        </td>
                        <td className="p-4">
                          <div className="font-bold text-stone-700">{item.date}</div>
                          <div className="text-[10px] text-stone-400 font-mono mt-0.5">{item.time}</div>
                        </td>
                        <td className="p-4 text-stone-600">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3 h-3 text-stone-400" />
                            <span>{item.location}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="bg-stone-100 border text-stone-600 font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-sm">
                            {item.category}
                          </span>
                        </td>
                        <td className="p-4 text-stone-700">{item.organizer}</td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => handleOpenEventModal("edit", item)}
                              className="p-1 px-2 border hover:bg-stone-100 text-stone-600 hover:text-stone-900 cursor-pointer"
                              title="Edit Agenda"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteEvent(item.id)}
                              className="p-1 px-2 border border-red-250 bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                              title="Hapus Agenda"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  {events.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-stone-400">
                        Tidak ada agenda kegiatan terdaftar.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB CONTENT: TEACHERS
            ======================================================== */}
        {activeTab === "teachers" && (
          <div className="bg-white border border-stone-200 overflow-hidden shadow-sm" id="admin-teachers-panel">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-stone-200 text-left text-xs text-stone-600">
                <thead className="bg-stone-50 text-[10px] font-mono uppercase text-stone-500 tracking-wider">
                  <tr>
                    <th scope="col" className="p-4 w-12">No</th>
                    <th scope="col" className="p-4">Foto Profile</th>
                    <th scope="col" className="p-4">Nama Lengkap & Gelar</th>
                    <th scope="col" className="p-4">Jabatan Struktural</th>
                    <th scope="col" className="p-4">Spesialis Bidang Studi</th>
                    <th scope="col" className="p-4">Riwayat Pendidikan</th>
                    <th scope="col" className="p-4 text-center w-28">Aksi Kontrol</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 bg-white">
                  {teachers
                    .filter(item => 
                      item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                      item.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                      item.subject.toLowerCase().includes(searchTerm.toLowerCase())
                    )
                    .map((item, index) => (
                      <tr key={item.id} className="hover:bg-stone-50/50 transition-colors">
                        <td className="p-4 font-mono text-stone-400">{index + 1}</td>
                        <td className="p-4">
                          <div className="w-10 h-10 rounded-full border border-stone-300 bg-stone-100 overflow-hidden shrink-0">
                            <img src={item.avatarUrl} alt="" className="w-full h-full object-cover" />
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="font-bold text-stone-900 leading-snug">{item.name}</div>
                        </td>
                        <td className="p-4 text-stone-700 font-medium">{item.role}</td>
                        <td className="p-4">
                          <span className="bg-madrasah-green-50 text-madrasah-green-800 text-[10px] font-bold px-2 py-0.5 border border-madrasah-green-200 rounded-sm">
                            {item.subject}
                          </span>
                        </td>
                        <td className="p-4 text-stone-500 font-light leading-snug">{item.education}</td>
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => handleOpenTeacherModal("edit", item)}
                              className="p-1 px-2 border hover:bg-stone-100 text-stone-600 hover:text-stone-900 cursor-pointer"
                              title="Edit Guru"
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteTeacher(item.id)}
                              className="p-1 px-2 border border-red-250 bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer"
                              title="Hapus Guru"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  {teachers.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-stone-400">
                        Tidak ada guru pengajar terdaftar.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB CONTENT: D1 DATABASE MANUAL GUIDE & TROUBLESHOOTING
            ======================================================== */}
        {activeTab === "d1-schema" && (
          <div className="space-y-6 text-xs text-stone-700" id="admin-d1-panel">
            
            {/* Error Binder Explanation */}
            <div className="p-5 border-l-4 border-red-500 bg-red-50 leading-relaxed text-stone-800 space-y-2">
              <h4 className="font-serif font-bold text-stone-900 text-sm flex items-center gap-1">
                <AlertCircle className="w-4.5 h-4.5 text-red-600" /> Mengapa Binding KV dan R2 Kerap Gagal di Cloudflare?
              </h4>
              <p>
                Kegagalan binding (misal: error <code className="bg-white px-1 font-mono">KV_NAMESPACE is undefined</code>) umumnya terjadi karena dua sebab berikut:
              </p>
              <ul className="list-decimal list-inside space-y-1.5 pl-2 mt-1">
                <li>
                  <strong>Sebab 1 (Redeployment):</strong> Di Cloudflare Pages, setelah Anda membuat database KV/R2 dan mendaftarkan "add binding" pada tab Settings → Functions, Anda <strong>wajib melakukan redeploy / deploy ulang</strong> agar kontainer serverless mematangkan dependensinya. Versi deploy sebelumnya tidak akan mendeteksi binding yang baru saja diklik.
                </li>
                <li>
                  <strong>Sebab 2 (Wrangler local):</strong> Pengujian lokal membutuhkan deklarasi file <code className="bg-white px-1 font-mono">wrangler.toml</code> yang berisi ID binding KV/R2 yang divalidasi. Tanpa file ini, parser lokal Vite tidak dapat memproses binding produksi.
                </li>
              </ul>
            </div>

            {/* D1 Intro */}
            <div className="p-5 border border-stone-200 bg-white space-y-3">
              <h4 className="font-serif font-black text-stone-900 text-base flex items-center gap-1.5">
                <Database className="w-5 h-5 text-madrasah-green-700" /> Solusi Alternatif: Integrasi Cloudflare D1 SQL Database
              </h4>
              <p className="leading-relaxed">
                Sebagai pengganti atau penunjang KV, <strong>Cloudflare D1</strong> menyediakan relational database SQL (SQLite) terkelola secara native tanpa limitasi skema. D1 sangat tangguh untuk relasi data kompleks (seperti data pendaftaran PPDB bersanding dengan detail nilai CBT atau data absensi).
              </p>

              <div className="bg-stone-50 border p-4 space-y-3">
                <h5 className="font-bold text-stone-900">Cara Pengaturan D1 via Dash / Tanpa CLI:</h5>
                <ol className="list-decimal list-inside space-y-1.5 pl-1 leading-relaxed">
                  <li>Buka Dasbor Cloudflare → pilih <strong>"Workers & Pages"</strong> → pilih menu <strong>"D1"</strong> pada bilah kiri layar.</li>
                  <li>Klik biru <strong>"Create database"</strong>. Pilih opsi "Dashboard" → Beri nama <code className="bg-stone-200 px-1 rounded font-mono">MADRASAH_D1_PROD</code> → Tekan <strong>"Create"</strong>.</li>
                  <li>Masuk ke dalam database D1 yang baru dibuat, arahkan ke tab <strong>"Console"</strong>.</li>
                  <li>Tempelkan SQL instansiasi skema tabel di bawah ini ke dalam editor konsol tersebut, lalu klik <strong>"Execute"</strong>.</li>
                </ol>
              </div>
            </div>

            {/* D1 SQL Script View */}
            <div className="space-y-2">
              <div className="flex justify-between items-center bg-stone-100 p-2 border border-b-0 border-stone-200">
                <span className="font-mono text-[10px] uppercase font-bold text-stone-600 flex items-center gap-1">
                  <Terminal className="w-3.5 h-3.5 text-madrasah-green-700" /> D1_SCHEMA_INITIALIZER.sql
                </span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(d1SqlSchema);
                    alert("Skema SQL D1 berhasil disalin ke clipboard!");
                  }}
                  className="bg-white border text-[10px] font-mono hover:bg-stone-50 py-1 px-2.5"
                >
                  Salin Skema SQL
                </button>
              </div>
              <pre className="p-4 bg-zinc-900 text-zinc-100 font-mono text-xs leading-relaxed overflow-x-auto selection:bg-madrasah-green-700 max-h-96">
                {d1SqlSchema}
              </pre>
            </div>

            {/* Connecting D1 to Cloudflare Pages */}
            <div className="p-5 border border-stone-200 bg-white space-y-3 leading-relaxed">
              <h4 className="font-serif font-bold text-stone-900 text-sm flex items-center gap-1.5">
                <CloudLightning className="w-4 h-4 text-yellow-500 animate-pulse" /> Langkah Menyambungkan D1 ke Pages (Binding):
              </h4>
              <p>Sama halnya dengan KV dan R2, hubungkan relational D1 Dabase agar bisa terbaca oleh script asisten digital:</p>
              <ol className="list-decimal list-inside space-y-1.5 pl-1">
                <li>Buka Cloudflare Pages milik Anda → tab <strong>"Settings"</strong> → kolom kiri <strong>"Functions"</strong>.</li>
                <li>Gulir ke bawah mencari bagian <strong>"D1 database bindings"</strong>.</li>
                <li>Klik tombol <strong>"Add binding"</strong> di baris Production:</li>
                <ul className="list-disc list-inside pl-4 mt-1 text-stone-600">
                  <li><strong>Variable name:</strong> Isikan <code className="bg-stone-100 p-0.5 rounded text-stone-800 font-mono">DB</code></li>
                  <li><strong>D1 Database:</strong> Pilih kontainer D1 Anda: <code className="bg-stone-100 p-0.5 rounded text-stone-800">MADRASAH_D1_PROD</code></li>
                </ul>
                <li>Tekan tombol biru <strong>"Save"</strong>.</li>
                <li><strong>CRITICAL ACTION:</strong> Arahkan ke tab <strong>"Deployments"</strong> dari Pages Anda, klik tombol di sebelah kanan rilis terkini, dan pilih <strong>"Retry deployment"</strong> agar kontainer Pages melakukan build ulang dan mengenali binding <code className="bg-stone-100 p-0.5 font-mono text-xs">DB</code> yang baru saja dibentuk!</li>
              </ol>
            </div>

          </div>
        )}

      </div>

      {/* ========================================================
          NEWS FORM MODAL
          ======================================================== */}
      <AnimatePresence>
        {newsModal.show && (
          <div className="fixed inset-0 z-55 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
            <div className="absolute inset-0" onClick={() => setNewsModal({ show: false, mode: "add", data: {} })} />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white text-stone-900 max-w-2xl w-full relative z-10 border-t-8 border-madrasah-green-700 shadow-2xl flex flex-col max-h-[90vh]"
            >
              <form onSubmit={handleSaveNews} className="flex flex-col h-full overflow-hidden">
                
                {/* Header */}
                <div className="p-6 border-b border-stone-200 flex justify-between items-center shrink-0">
                  <h3 className="text-xl font-serif font-black text-stone-900 flex items-center gap-1.5">
                    {newsModal.mode === "add" ? "Tambah Warta Madrasah Baru" : "Edit Warta Madrasah"}
                  </h3>
                  <button 
                    type="button"
                    onClick={() => setNewsModal({ show: false, mode: "add", data: {} })}
                    className="text-stone-400 hover:text-stone-600 font-bold"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Form fields scroll container */}
                <div className="p-6 overflow-y-auto space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="block text-stone-700 font-bold">Judul Berita / Pengumuman *</label>
                    <input 
                      type="text"
                      required
                      placeholder="Masukkan judul artikel..."
                      value={newsModal.data.title || ""}
                      onChange={(e) => setNewsModal({ ...newsModal, data: { ...newsModal.data, title: e.target.value } })}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-stone-700 font-bold">Kategori Warta *</label>
                      <select
                        value={newsModal.data.category || "pengumuman"}
                        onChange={(e) => setNewsModal({ ...newsModal, data: { ...newsModal.data, category: e.target.value as any } })}
                        className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                      >
                        <option value="pengumuman">PEMBERITAHUAN / ANNOUNCEMENT</option>
                        <option value="ppdb">PPDB / PENERIMAAN SISWA</option>
                        <option value="akademik">AKADEMIK & PRESTASI</option>
                        <option value="umum">INFORMASI UMUM / KAMPUS</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-700 font-bold">Penulis (Author/Bagian) *</label>
                      <input 
                        type="text"
                        required
                        placeholder="Contoh: Humas Akademik"
                        value={newsModal.data.author || ""}
                        onChange={(e) => setNewsModal({ ...newsModal, data: { ...newsModal.data, author: e.target.value } })}
                        className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-stone-700 font-bold">Tanggal Tayang *</label>
                      <input 
                        type="text"
                        required
                        placeholder="Contoh: 14 Juni 2026"
                        value={newsModal.data.date || ""}
                        onChange={(e) => setNewsModal({ ...newsModal, data: { ...newsModal.data, date: e.target.value } })}
                        className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-700 font-bold">Image URL Utama *</label>
                      <input 
                        type="text"
                        required
                        placeholder="Tautan URL gambar ilustrasi..."
                        value={newsModal.data.imageUrl || ""}
                        onChange={(e) => setNewsModal({ ...newsModal, data: { ...newsModal.data, imageUrl: e.target.value } })}
                        className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-950 font-mono"
                      />
                      <div className="mt-1 flex items-center gap-2">
                        <label className="bg-stone-250 hover:bg-stone-300 text-stone-700 px-3 py-1 cursor-pointer text-[10px] font-bold inline-block border border-stone-300 select-none">
                          {isUploading ? "Mengupload..." : "Upload Gambar ke R2"}
                          <input 
                            type="file" 
                            accept="image/*"
                            disabled={isUploading}
                            onChange={(e) => handleFileUpload(e, "news")} 
                            className="hidden" 
                          />
                        </label>
                        {newsModal.data.imageUrl?.startsWith("/api/files/") && (
                          <span className="text-[10px] text-emerald-600 font-bold">✓ Tersimpan di R2</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-stone-400 font-bold uppercase tracking-wider text-[10px]">Ringkasan Pendek (Excerpt) *</label>
                    <textarea 
                      rows={2}
                      required
                      placeholder="Ringkasan 1 kalimat yang akan tampil di halaman depan..."
                      value={newsModal.data.excerpt || ""}
                      onChange={(e) => setNewsModal({ ...newsModal, data: { ...newsModal.data, excerpt: e.target.value } })}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-stone-700 font-bold">Konten Artikel Lengkap *</label>
                    <textarea 
                      rows={6}
                      required
                      placeholder="Tuliskan berita secara mendalam..."
                      value={newsModal.data.content || ""}
                      onChange={(e) => setNewsModal({ ...newsModal, data: { ...newsModal.data, content: e.target.value } })}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-2 select-none">
                    <input 
                      type="checkbox"
                      id="news-is-pinned"
                      checked={!!newsModal.data.isPinned}
                      onChange={(e) => setNewsModal({ ...newsModal, data: { ...newsModal.data, isPinned: e.target.checked } })}
                      className="w-4 h-4 text-madrasah-green-700 focus:ring-madrasah-green-600 border-stone-300 rounded"
                    />
                    <label htmlFor="news-is-pinned" className="text-stone-800 font-bold text-xs cursor-pointer">
                      Sematkan di Bilah Pengumuman Utama (Pinned Announcement)
                    </label>
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="p-4 bg-stone-101 border-t border-stone-200 flex justify-end gap-2 shrink-0">
                  <button 
                    type="button"
                    onClick={() => setNewsModal({ show: false, mode: "add", data: {} })}
                    className="px-4 py-2 border hover:bg-stone-50 text-stone-600 transition-all font-bold text-xs rounded-none"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit"
                    disabled={isSaving}
                    className="px-6 py-2 bg-madrasah-green-700 hover:bg-madrasah-green-800 text-white font-bold text-xs uppercase tracking-wider transition-all rounded-none disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? "Menyimpan..." : "Simpan Perubahan"}
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================
          EVENT FORM MODAL
          ======================================================== */}
      <AnimatePresence>
        {eventModal.show && (
          <div className="fixed inset-0 z-55 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
            <div className="absolute inset-0" onClick={() => setEventModal({ show: false, mode: "add", data: {} })} />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white text-stone-900 max-w-xl w-full relative z-10 border-t-8 border-madrasah-green-700 shadow-2xl flex flex-col max-h-[90vh]"
            >
              <form onSubmit={handleSaveEvent} className="flex flex-col h-full overflow-hidden">
                
                {/* Header */}
                <div className="p-6 border-b border-stone-200 flex justify-between items-center shrink-0">
                  <h3 className="text-xl font-serif font-black text-stone-900 flex items-center gap-1.5">
                    {eventModal.mode === "add" ? "Tambah Agenda Kegiatan Baru" : "Edit Agenda Kegiatan"}
                  </h3>
                  <button 
                    type="button"
                    onClick={() => setEventModal({ show: false, mode: "add", data: {} })}
                    className="text-stone-400 hover:text-stone-600 font-bold"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Form fields scroll container */}
                <div className="p-6 overflow-y-auto space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="block text-stone-700 font-bold">Judul Agenda Kegiatan *</label>
                    <input 
                      type="text"
                      required
                      placeholder="Contoh: Kuliah Umum Astronomi & Geografi..."
                      value={eventModal.data.title || ""}
                      onChange={(e) => setEventModal({ ...eventModal, data: { ...eventModal.data, title: e.target.value } })}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-stone-700 font-bold">Kategori Kegiatan *</label>
                      <select
                        value={eventModal.data.category || "akademik"}
                        onChange={(e) => setEventModal({ ...eventModal, data: { ...eventModal.data, category: e.target.value as any } })}
                        className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                      >
                        <option value="akademik">AKADEMIK / WORKSHOP PENELITIAN</option>
                        <option value="keagamaan">KAJIAN KEAGAMAAN / TABLIGH AKBAR</option>
                        <option value="sosial">KEGIATAN SOSIAL / BAKSOS</option>
                        <option value="ekskul">EKSTREKURIKULER / PEKAN SENI</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-700 font-bold">Pihak Penyelenggara/Korlap *</label>
                      <input 
                        type="text"
                        required
                        placeholder="Contoh: OSIS Madrasah / Tim Keagamaan"
                        value={eventModal.data.organizer || ""}
                        onChange={(e) => setEventModal({ ...eventModal, data: { ...eventModal.data, organizer: e.target.value } })}
                        className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="block text-stone-700 font-bold">Tanggal Acara *</label>
                      <input 
                        type="text"
                        required
                        placeholder="Format: 21 Juli 2026"
                        value={eventModal.data.date || ""}
                        onChange={(e) => setEventModal({ ...eventModal, data: { ...eventModal.data, date: e.target.value } })}
                        className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="block text-stone-700 font-bold">Waktu & Jam Pelaksanaan *</label>
                      <input 
                        type="text"
                        required
                        placeholder="Format: 08:00 - 15:00 WIB"
                        value={eventModal.data.time || ""}
                        onChange={(e) => setEventModal({ ...eventModal, data: { ...eventModal.data, time: e.target.value } })}
                        className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-stone-700 font-bold">Tempat & Lokasi Acara *</label>
                    <input 
                      type="text"
                      required
                      placeholder="Format: Aula Masjid Al-Barokah Lantai Dasar"
                      value={eventModal.data.location || ""}
                      onChange={(e) => setEventModal({ ...eventModal, data: { ...eventModal.data, location: e.target.value } })}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-stone-700 font-bold">Deskripsi Singkat Acara *</label>
                    <textarea 
                      rows={4}
                      required
                      placeholder="Uraikan rangkaian kegiatan secara komunikatif..."
                      value={eventModal.data.description || ""}
                      onChange={(e) => setEventModal({ ...eventModal, data: { ...eventModal.data, description: e.target.value } })}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                    />
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="p-4 bg-stone-101 border-t border-stone-200 flex justify-end gap-2 shrink-0">
                  <button 
                    type="button"
                    onClick={() => setEventModal({ show: false, mode: "add", data: {} })}
                    className="px-4 py-2 border hover:bg-stone-50 text-stone-600 transition-all font-bold text-xs rounded-none"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit"
                    disabled={isSaving}
                    className="px-6 py-2 bg-madrasah-green-700 hover:bg-madrasah-green-800 text-white font-bold text-xs uppercase tracking-wider transition-all rounded-none disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? "Menyimpan..." : "Simpan Agenda"}
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================
          TEACHER FORM MODAL
          ======================================================== */}
      <AnimatePresence>
        {teacherModal.show && (
          <div className="fixed inset-0 z-55 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
            <div className="absolute inset-0" onClick={() => setTeacherModal({ show: false, mode: "add", data: {} })} />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white text-stone-900 max-w-lg w-full relative z-10 border-t-8 border-madrasah-green-700 shadow-2xl flex flex-col max-h-[90vh]"
            >
              <form onSubmit={handleSaveTeacher} className="flex flex-col h-full overflow-hidden">
                
                {/* Header */}
                <div className="p-6 border-b border-stone-200 flex justify-between items-center shrink-0">
                  <h3 className="text-xl font-serif font-black text-stone-900 flex items-center gap-1.5">
                    {teacherModal.mode === "add" ? "Daftarkan Staff Guru Baru" : "Edit Profil Dewan Guru"}
                  </h3>
                  <button 
                    type="button"
                    onClick={() => setTeacherModal({ show: false, mode: "add", data: {} })}
                    className="text-stone-400 hover:text-stone-600 font-bold"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Form fields scroll container */}
                <div className="p-6 overflow-y-auto space-y-4 text-xs">
                  <div className="space-y-1">
                    <label className="block text-stone-700 font-bold">Nama Lengkap & Gelar Akademik *</label>
                    <input 
                      type="text"
                      required
                      placeholder="Contoh: Dr. H. Ali Ridwan, M.A."
                      value={teacherModal.data.name || ""}
                      onChange={(e) => setTeacherModal({ ...teacherModal, data: { ...teacherModal.data, name: e.target.value } })}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-stone-700 font-bold">Jabatan Struktural / Peran *</label>
                    <input 
                      type="text"
                      required
                      placeholder="Contoh: Waka Kesiswaan & Pengajar SKI"
                      value={teacherModal.data.role || ""}
                      onChange={(e) => setTeacherModal({ ...teacherModal, data: { ...teacherModal.data, role: e.target.value } })}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-stone-700 font-bold">Spesialis Mata Pelajaran Utama *</label>
                    <input 
                      type="text"
                      required
                      placeholder="Contoh: Fisika Astronomi & Logika"
                      value={teacherModal.data.subject || ""}
                      onChange={(e) => setTeacherModal({ ...teacherModal, data: { ...teacherModal.data, subject: e.target.value } })}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-stone-700 font-bold">Riwayat Pendidikan Tertinggi (Almamater) *</label>
                    <input 
                      type="text"
                      required
                      placeholder="Contoh: S2 Kajian Islam di Al-Azhar Kairo, Mesir"
                      value={teacherModal.data.education || ""}
                      onChange={(e) => setTeacherModal({ ...teacherModal, data: { ...teacherModal.data, education: e.target.value } })}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-stone-700 font-bold">Avatar Profile Image URL</label>
                    <input 
                      type="text"
                      required
                      placeholder="Tautan foto profil..."
                      value={teacherModal.data.avatarUrl || ""}
                      onChange={(e) => setTeacherModal({ ...teacherModal, data: { ...teacherModal.data, avatarUrl: e.target.value } })}
                      className="w-full text-xs p-2.5 bg-stone-50 border border-stone-200 focus:outline-none focus:border-madrasah-green-600 text-stone-900 font-mono"
                    />
                    <div className="mt-1 flex items-center gap-2">
                      <label className="bg-stone-250 hover:bg-stone-300 text-stone-700 px-3 py-1 cursor-pointer text-[10px] font-bold inline-block border border-stone-300 select-none">
                        {isUploading ? "Mengupload..." : "Upload Foto ke R2"}
                        <input 
                          type="file" 
                          accept="image/*"
                          disabled={isUploading}
                          onChange={(e) => handleFileUpload(e, "teacher")} 
                          className="hidden" 
                        />
                      </label>
                      {teacherModal.data.avatarUrl?.startsWith("/api/files/") && (
                        <span className="text-[10px] text-emerald-600 font-bold">✓ Tersimpan di R2</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Footer buttons */}
                <div className="p-4 bg-stone-101 border-t border-stone-200 flex justify-end gap-2 shrink-0">
                  <button 
                    type="button"
                    onClick={() => setTeacherModal({ show: false, mode: "add", data: {} })}
                    className="px-4 py-2 border hover:bg-stone-50 text-stone-600 transition-all font-bold text-xs rounded-none"
                  >
                    Batal
                  </button>
                  <button 
                    type="submit"
                    disabled={isSaving}
                    className="px-6 py-2 bg-madrasah-green-700 hover:bg-madrasah-green-800 text-white font-bold text-xs uppercase tracking-wider transition-all rounded-none disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSaving ? "Menyimpan..." : "Simpan Staff"}
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
