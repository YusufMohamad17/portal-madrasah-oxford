/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { 
  motion, 
  AnimatePresence 
} from "motion/react";
import { 
  ArrowRight, 
  GraduationCap, 
  CheckCircle2, 
  Award, 
  Sparkles, 
  Compass, 
  Languages, 
  BookOpen, 
  Clock, 
  MapPin, 
  User, 
  ShieldCheck, 
  Heart, 
  Award as Diploma
} from "lucide-react";
import { ActiveView, SchoolNews, SchoolEvent, Teacher } from "./types";
import { MOCK_NEWS, MOCK_EVENTS, MOCK_TEACHERS } from "./data";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AnnouncementsAndEvents from "./components/AnnouncementsAndEvents";
import KurikulumSchedules from "./components/KurikulumSchedules";
import PpdbSection from "./components/PpdbSection";
import KoreksiJawaban from "./components/KoreksiJawaban";
import CloudflareGuide from "./components/CloudflareGuide";
import AdminDashboard from "./components/AdminDashboard";
import Footer from "./components/Footer";
import ContentModals from "./components/ContentModals";

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>("home");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedNews, setSelectedNews] = useState<SchoolNews | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<SchoolEvent | null>(null);

  // Dynamic States with localStorage backplane persistent layer
  const [news, setNews] = useState<SchoolNews[]>(() => {
    const saved = localStorage.getItem("madrasah_news");
    return saved ? JSON.parse(saved) : MOCK_NEWS;
  });

  const [events, setEvents] = useState<SchoolEvent[]>(() => {
    const saved = localStorage.getItem("madrasah_events");
    return saved ? JSON.parse(saved) : MOCK_EVENTS;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    const saved = localStorage.getItem("madrasah_teachers");
    return saved ? JSON.parse(saved) : MOCK_TEACHERS;
  });

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [apiError, setApiError] = useState<string | null>(null);

  // Load live data from Cloudflare D1/KV APIs
  useEffect(() => {
    const loadCloudflareData = async () => {
      setIsLoading(true);
      setApiError(null);
      try {
        const [newsRes, eventsRes, teachersRes] = await Promise.all([
          fetch("/api/news").then(r => r.ok ? r.json() : Promise.reject("Gagal memuat berita")),
          fetch("/api/events").then(r => r.ok ? r.json() : Promise.reject("Gagal memuat agenda")),
          fetch("/api/teachers").then(r => r.ok ? r.json() : Promise.reject("Gagal memuat dewan guru"))
        ]);

        setNews(newsRes);
        setEvents(eventsRes);
        setTeachers(teachersRes);

        localStorage.setItem("madrasah_news", JSON.stringify(newsRes));
        localStorage.setItem("madrasah_events", JSON.stringify(eventsRes));
        localStorage.setItem("madrasah_teachers", JSON.stringify(teachersRes));
      } catch (err: any) {
        console.error("Gagal menyinkronkan data dari Cloudflare Pages Functions:", err);
        setApiError("Menggunakan data cache lokal (Cloudflare offline atau belum di-binding).");
      } finally {
        setIsLoading(false);
      }
    };

    loadCloudflareData();
  }, []);

  // Scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeView]);

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col justify-between selection:bg-madrasah-yellow-100 selection:text-madrasah-green-900">
      
      {/* 1. Header & Navigation System */}
      <Navbar 
        activeView={activeView} 
        setActiveView={setActiveView}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* 2. Main Container Router */}
      <main className="flex-grow">
        {/* Cloudflare Sync Status Bar */}
        {(isLoading || apiError) && (
          <div className="bg-stone-100 border-b border-stone-200 py-1.5 px-4 text-[10px] font-mono flex items-center justify-between">
            <div className="flex items-center gap-2">
              {isLoading ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                  <span className="text-stone-500">Menyinkronkan data dengan database Cloudflare D1...</span>
                </>
              ) : (
                <>
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  <span className="text-stone-600">{apiError}</span>
                </>
              )}
            </div>
            {isLoading && (
              <span className="text-stone-400">⏳</span>
            )}
          </div>
        )}
        <AnimatePresence mode="wait">
          
          {/* HOME VIEW */}
          {activeView === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Hero setActiveView={setActiveView} />
              
              <AnnouncementsAndEvents 
                news={news}
                events={events}
                searchQuery={searchQuery}
                onSelectNews={setSelectedNews}
                onSelectEvent={setSelectedEvent}
              />

              {/* Outstanding Madrasah Identity bento section */}
              <section className="bg-stone-100 py-16 border-b border-stone-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-xl mx-auto mb-12">
                    <span className="text-madrasah-green-650 font-mono text-xs font-bold tracking-widest uppercase">PHILOSOPHY & VISION</span>
                    <h2 className="text-3xl font-serif font-black text-stone-900 mt-2">Integrasi Sains & Adab Mulia</h2>
                    <p className="text-stone-500 text-xs mt-2 leading-relaxed">
                      Mengapa kurikulum madrasah kami dikagumi? Kami menyeimbangkan kecerdasan nalar dengan kedalaman ruhani.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Bento Card 1: Aqidah & Akhlak */}
                    <div className="bg-white p-6 border-t-4 border-madrasah-green-700 shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="w-10 h-10 bg-madrasah-green-50 rounded flex items-center justify-center text-madrasah-green-700 mb-4">
                          <Heart className="w-5 h-5" />
                        </div>
                        <h4 className="font-serif font-bold text-lg text-stone-900">Pembiasaan Akhlakul Karimah</h4>
                        <p className="text-stone-500 text-xs mt-2 leading-relaxed">
                          Siswa dibimbing untuk mengamalkan adab islami dalam keseharian. Berbakti kepada orang tua, menghormati guru, sopan santun, serta peduli sesama melalui aksi kemanusiaan.
                        </p>
                      </div>
                      <button 
                        onClick={() => setActiveView("about")}
                        className="text-xs text-madrasah-green-700 font-bold mt-6 hover:underline flex items-center gap-1 group w-max"
                      >
                        Baca Visi Misi <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>

                    {/* Bento Card 2: Riset & Sains */}
                    <div className="bg-white p-6 border-t-4 border-madrasah-yellow-500 shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="w-10 h-10 bg-madrasah-yellow-50 rounded flex items-center justify-center text-madrasah-yellow-700 mb-4">
                          <Compass className="w-5 h-5" />
                        </div>
                        <h4 className="font-serif font-bold text-lg text-stone-900">Kurikulum STEM & Riset Terpadu</h4>
                        <p className="text-stone-500 text-xs mt-2 leading-relaxed">
                          Eksperimen robotika, olimpiade matematika, astronomi, dan penelitian ilmiah lingkungan hidup. Melatih logika berpikit analitis dalam melihat tanda-tanda kebesaran Pencipta.
                        </p>
                      </div>
                      <button 
                        onClick={() => setActiveView("akademik")}
                        className="text-xs text-madrasah-green-700 font-bold mt-6 hover:underline flex items-center gap-1 group w-max"
                      >
                        Eksplorasi Kurikulum <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>

                    {/* Bento Card 3: Billingual Track */}
                    <div className="bg-white p-6 border-t-4 border-madrasah-green-750 shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="w-10 h-10 bg-madrasah-green-50 rounded flex items-center justify-center text-madrasah-green-700 mb-4">
                          <Languages className="w-5 h-5" />
                        </div>
                        <h4 className="font-serif font-bold text-lg text-stone-900">Percakapan Bahasa Asing Aktif</h4>
                        <p className="text-stone-500 text-xs mt-2 leading-relaxed">
                          Bahasa Inggris dan Bahasa Arab dijadikan bahasa komunikasi formal harian baik di asrama maupun lingkungan madrasah, membekali santri bersaing di kancah internasional.
                        </p>
                      </div>
                      <button 
                        onClick={() => setActiveView("about")}
                        className="text-xs text-madrasah-green-700 font-bold mt-6 hover:underline flex items-center gap-1 group w-max"
                      >
                        Detail Program <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>

                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* AKADEMIK VIEW */}
          {activeView === "akademik" && (
            <motion.div
              key="akademik"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-white py-12"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="border-b pb-6 border-stone-200 mb-8">
                  <span className="text-madrasah-green-650 font-mono text-xs font-bold tracking-widest uppercase">ACADEMIC CATALOG</span>
                  <h1 className="text-3xl sm:text-4xl font-serif font-black text-stone-900 leading-tight">Program Akademik & Keunggulan</h1>
                  <p className="text-stone-500 text-xs mt-1">Struktur pilar kompetensi, jaminan akreditasi unggul, serta fasilitasi beasiswa bekerjasama dengan institusi global.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                  <div className="space-y-6">
                    <h3 className="font-serif font-bold text-xl text-stone-950 flex items-center gap-2">
                      <Diploma className="w-5 h-5 text-madrasah-yellow-600" /> Kurikulum Madrasah Riset
                    </h3>
                    <p className="text-stone-600 text-xs leading-relaxed">
                      Kurikulum madrasah merujuk standar Kementerian Agama dan Kementerian Pendidikan dengan penguatan riset berbasis proyek. Siswa dibimbing sejak kelas X untuk menulis karya ilmiah remaja berkualifikasi kompetensi esai internasional.
                    </p>

                    <div className="bg-stone-50 p-5 border border-stone-200 space-y-4">
                      <h4 className="font-serif font-bold text-sm text-stone-900">Program Penjurusan Pilihan:</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="bg-white p-3 border border-stone-200">
                          <strong className="text-madrasah-green-750">MIPA Riset Sains 🔬</strong>
                          <p className="text-[10px] text-stone-500 mt-1 leading-snug">Menitikberatkan pada Fisika, Kimia, Biokimia, Astronomi, & Matematika murni.</p>
                        </div>
                        <div className="bg-white p-3 border border-stone-200">
                          <strong className="text-madrasah-green-750">IPS Keagamaan 🕌</strong>
                          <p className="text-[10px] text-stone-500 mt-1 leading-snug">Fokus pada Tarikh Islam, Pengantar Ushul Fiqih, Ekonomi Syariah, sastra Arab, sosiologi.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h3 className="font-serif font-bold text-xl text-stone-950 flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-madrasah-green-700" /> Prestasi Juara & Fasilitas Digital
                    </h3>
                    
                    <div className="space-y-3">
                      <div className="flex gap-3">
                        <span className="w-6 h-6 bg-madrasah-green-50 text-madrasah-green-700 font-serif font-bold rounded-full flex items-center justify-center shrink-0 text-xs">A</span>
                        <div>
                          <h4 className="text-xs font-bold text-stone-900">Akreditasi A / Unggulan Nasional</h4>
                          <p className="text-stone-500 text-[11px] mt-0.5 leading-relaxed">Secara formal diakreditasi dengan pencapaian skor 98, tertinggi di regional.</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <span className="w-6 h-6 bg-madrasah-green-50 text-madrasah-green-700 font-serif font-bold rounded-full flex items-center justify-center shrink-0 text-xs">B</span>
                        <div>
                          <h4 className="text-xs font-bold text-stone-900">Laboratorium IT & Robotika Terpadu</h4>
                          <p className="text-stone-500 text-[11px] mt-0.5 leading-relaxed">Laboratorium komputer representatif dengan micro-controller Arduino, Raspberry Pi, dan printer 3D.</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <span className="w-6 h-6 bg-madrasah-green-50 text-madrasah-green-700 font-serif font-bold rounded-full flex items-center justify-center shrink-0 text-xs">C</span>
                        <div>
                          <h4 className="text-xs font-bold text-stone-900">Kiprah Masuk Universitas 94%</h4>
                          <p className="text-stone-500 text-[11px] mt-0.5 leading-relaxed">Melalui jalur UTBK, SNBP, beasiswa Kemenag, Universitas Al-Azhar Kairo, serta kampus top Asia/Eropa.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* KURIKULUM VIEW */}
          {activeView === "kurikulum" && (
            <motion.div
              key="kurikulum"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <KurikulumSchedules />
            </motion.div>
          )}

          {/* PPDB VIEW */}
          {activeView === "ppdb" && (
            <motion.div
              key="ppdb"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <PpdbSection />
            </motion.div>
          )}

          {/* KOREKSI VIEW */}
          {activeView === "koreksi" && (
            <motion.div
              key="koreksi"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <KoreksiJawaban />
            </motion.div>
          )}

          {/* ABOUT VIEW */}
          {activeView === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-white py-12"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Visi Misi */}
                <div className="border-b pb-6 border-stone-200 mb-8">
                  <span className="text-madrasah-green-650 font-mono text-xs font-bold tracking-widest uppercase">ABOUT US & CREDENTIALS</span>
                  <h1 className="text-3xl sm:text-4xl font-serif font-black text-stone-900 leading-tight">Visi, Misi & Karakter Keasramaan</h1>
                  <p className="text-stone-500 text-xs mt-1">Mengenal lebih dekat asas operasional, filosofi logo, dan sosiologi belajar di lingkungan asrama Madrasah.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                  <div className="space-y-4">
                    <h3 className="font-serif font-bold text-xl text-stone-950 uppercase tracking-wide border-b pb-1">Visi Madrasah</h3>
                    <p className="text-xl font-serif text-madrasah-green-700 italic font-medium leading-relaxed bg-stone-50 p-4 border-l-4 border-madrasah-yellow-500">
                      "Menjadi pusat keilmuan sekunder Islam bertaraf internasional yang memadukan keunggulan kompetensi eksakta riset sains modern dengan kemuliaan akhlak salafiyah generasi rujukan."
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-serif font-bold text-xl text-stone-950 uppercase tracking-wide border-b pb-1">Misi Madrasah</h3>
                    <ul className="list-disc list-inside space-y-3 text-xs text-stone-600 leading-relaxed pr-2">
                      <li>Menyelenggarakan sistem pendidikan asrama berbasis digital riset di bidang sains, teknologi enginer, seni kaligrafi dan matematika (STEM).</li>
                      <li>Mengembangkan bakat tahfizul Qur'an mutqin minimal 5 Juz bersertifikasi Kemenag RI.</li>
                      <li>Memperkokoh tradisi riset ilmiah remaja yang mandiri dan berdaya guna di kancah internasional.</li>
                      <li>Membina karakter jujur, rendah hati, taat beragama, saling menghargai sesama insan dan berkontribusi terhadap kesejahteraan umat.</li>
                    </ul>
                  </div>
                </div>

                {/* Islamic Integration Art Concept */}
                <div className="mt-12 bg-madrasah-green-900 text-white p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 shrink-0 flex items-center justify-center text-madrasah-yellow-101 border-2 border-madrasah-yellow-500 font-serif font-bold text-xl">
                    ١
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-lg text-madrasah-yellow-101">Falsafah Ulul Albab (The Oxford-Islamic Integration)</h4>
                    <p className="text-stone-300 text-xs mt-1 leading-relaxed font-light">
                      Seperti halnya Oxford University yang memupuk tradisi riset mendalam ratusan tahun, Madrasah Aliyah Unggulan memandang alam semesta sebagai hamparan ayat kauniyah Allah yang patut diteliti, dihitung, dan ditafsirkan guna maslahat kehidupan manusia. Iman melandasi penelitian, riset melahirkan penguatan iman.
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* PENGUMUMAN VIEW */}
          {activeView === "pengumuman" && (
            <motion.div
              key="news-forced"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AnnouncementsAndEvents 
                news={news.filter(n => n.category === "pengumuman" || n.category === "ppdb")}
                events={[]}
                searchQuery={searchQuery}
                onSelectNews={setSelectedNews}
                onSelectEvent={setSelectedEvent}
              />
            </motion.div>
          )}

          {/* EVENT VIEW */}
          {activeView === "event" && (
            <motion.div
              key="events-forced"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AnnouncementsAndEvents 
                news={[]}
                events={events}
                searchQuery={searchQuery}
                onSelectNews={setSelectedNews}
                onSelectEvent={setSelectedEvent}
              />
            </motion.div>
          )}

          {/* CLOUDFLARE GUIDE VIEW */}
          {activeView === "guide" && (
            <motion.div
              key="guide"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <CloudflareGuide />
            </motion.div>
          )}

          {/* ADMIN PORTAL CMS VIEW */}
          {activeView === "admin" && (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <AdminDashboard 
                news={news}
                setNews={setNews}
                events={events}
                setEvents={setEvents}
                teachers={teachers}
                setTeachers={setTeachers}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* 3. Global Footer Component */}
      <Footer onSelectView={setActiveView} teachers={teachers} />

      {/* 4. Global Content Modals */}
      <ContentModals 
        newsItem={selectedNews}
        eventItem={selectedEvent}
        onClose={() => {
          setSelectedNews(null);
          setSelectedEvent(null);
        }}
      />

    </div>
  );
}

