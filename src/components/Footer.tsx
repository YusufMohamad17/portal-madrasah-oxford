import React, { useState } from "react";
import { MOCK_TEACHERS, MOCK_ALUMNI } from "../data";
import { Teacher, AlumniProfile } from "../types";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Facebook, 
  Youtube, 
  Twitter, 
  Send, 
  ChevronRight, 
  Users, 
  HeartHandshake, 
  Sparkles,
  CheckCircle2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FooterProps {
  onSelectView: (view: any) => void;
  teachers?: Teacher[];
}

export default function Footer({ onSelectView, teachers: propTeachers }: FooterProps) {
  const [teachersState] = useState<Teacher[]>(() => {
    const saved = localStorage.getItem("madrasah_teachers");
    return saved ? JSON.parse(saved) : MOCK_TEACHERS;
  });
  const teachers = propTeachers || teachersState;
  const [alumni] = useState<AlumniProfile[]>(MOCK_ALUMNI);
  
  const [connectForm, setConnectForm] = useState({
    name: "",
    phoneOrEmail: "",
    message: ""
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!connectForm.name || !connectForm.message) {
      alert("Harap masukkan nama dan pesan Anda.");
      return;
    }
    setShowSuccessModal(true);
    setConnectForm({ name: "", phoneOrEmail: "", message: "" });
  };

  return (
    <footer className="bg-madrasah-green-800 text-stone-100 border-t-8 border-madrasah-yellow-500 font-sans">
      
      {/* SECTION 1: Teachers list (Tenaga Pendidik) */}
      <div className="bg-white text-stone-900 py-16 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-madrasah-green-600 font-mono text-xs font-bold tracking-widest uppercase">
              EXPERIENCED SCHOLARS & INSTRUCTORS
            </div>
            <h2 className="text-3xl font-serif font-black text-stone-950 mt-2">
              Profil Dewan Guru & Tenaga Pendidik
            </h2>
            <div className="w-12 h-1 bg-madrasah-yellow-550 mx-auto mt-3" />
            <p className="text-stone-500 text-xs mt-3 max-w-xl mx-auto leading-relaxed">
              Materi pembelajaran diajarkan oleh lulusan s2 & s3 rujukan universitas nasional serta luar negeri Timur Tengah dengan dedikasi tinggi.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teachers.map((t) => (
              <motion.div 
                key={t.id}
                whileHover={{ y: -4 }}
                className="bg-stone-50 border border-stone-200 p-5 flex flex-col items-center text-center transition-all hover:border-madrasah-green-600"
              >
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-madrasah-yellow-500 mb-4 shadow-sm bg-stone-200 group">
                  <img 
                    src={t.avatarUrl} 
                    alt={t.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h4 className="font-serif font-bold text-stone-950 text-sm leading-snug">{t.name}</h4>
                <p className="text-[10px] font-mono tracking-wider font-semibold text-madrasah-green-700 uppercase mt-1">{t.role}</p>
                
                <div className="w-full h-[1px] bg-stone-200 my-3" />
                
                <p className="text-stone-600 text-xs leading-relaxed">
                  <span className="font-bold text-stone-800">Bidang:</span> {t.subject}
                </p>
                <p className="text-stone-400 text-[10px] italic leading-tight mt-1.5 font-light">
                  {t.education}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 2: Alumni Section */}
      <div className="bg-[#fafaf9] text-stone-900 py-16 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-madrasah-green-600 font-mono text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-1">
              <Sparkles className="w-4 h-4 text-madrasah-yellow-500" /> GLOBAL ALUMNI ASSOCIATION
            </div>
            <h2 className="text-3xl font-serif font-black text-stone-950 mt-2">
              Kisah Sukses Jalinan Alumni (Alumni Highlights)
            </h2>
            <div className="w-12 h-1 bg-madrasah-green-700 mx-auto mt-3" />
            <p className="text-stone-500 text-xs mt-3 max-w-xl mx-auto leading-relaxed">
              Jejaring alumni madrasah tersebar di berkas akademisi, kedokteran, hingga tim pengembang software internasional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {alumni.map((a) => (
              <div 
                key={a.id}
                className="bg-white p-6 border-l-4 border-madrasah-yellow-500 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <p className="text-stone-500 text-xs italic leading-relaxed font-light">
                    "{a.testimony}"
                  </p>
                </div>
                <div className="flex items-center gap-3.5 mt-5 pt-3.5 border-t border-stone-105">
                  <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-stone-300 bg-stone-100">
                    <img src={a.avatarUrl} alt={a.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h5 className="font-serif font-bold text-xs text-stone-900">{a.name}</h5>
                    <p className="text-stone-400 text-[10px] font-mono leading-tight mt-0.5">{a.currentProfession}</p>
                    <p className="text-madrasah-green-700 text-[9px] font-bold mt-0.5">Lulusan Tahun {a.graduationYear}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* SECTION 3: Deep Green/Yellow Footer & Social Contacts (Connect with us) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Col 1: Madrasah Profile (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full border-2 border-madrasah-yellow-500 bg-white flex items-center justify-center text-madrasah-green-700 font-bold text-sm">
                MAU
              </div>
              <span className="font-serif text-lg font-black text-white hover:text-madrasah-yellow-101 transition-colors">
                Madrasah Aliyah Unggulan
              </span>
            </div>
            <p className="text-stone-300 text-xs leading-relaxed font-light">
              Lembaga pendidikan Islam tingkat menengah atas unggulan nasional. Mendidik santri menguasai IPTEK berlandaskan IMTAK yang unggul, berkemajuan, dan tangguh di era digital.
            </p>
            <div className="space-y-2 text-stone-300 text-xs pt-1.5 font-light">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-madrasah-yellow-500 shrink-0 mt-0.5" />
                <span>Jl. Raya Pendidikan Sains No. 45, Kompleks Sains Terpadu, Jakarta, Indonesia - 12345</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-madrasah-yellow-500" />
                <span className="font-mono">Office: (021) 7890-1234 / 0812-3456-7890</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-madrasah-yellow-500" />
                <span className="font-mono">humas@aliyahunggulan.sch.id</span>
              </p>
            </div>
          </div>

          {/* Col 2: Quick Links Navigation (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-sm text-madrasah-yellow-101 uppercase tracking-wider border-b border-white/10 pb-2">
              Sitemap Layanan
            </h4>
            <ul className="grid grid-cols-1 gap-2 text-xs text-stone-300">
              <li>
                <button onClick={() => onSelectView("home")} className="hover:text-madrasah-yellow-101 transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3.5 h-3.5 text-madrasah-yellow-550 group-hover:translate-x-0.5 transition-transform" /> Beranda Utama
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView("akademik")} className="hover:text-madrasah-yellow-101 transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3.5 h-3.5 text-madrasah-yellow-550 group-hover:translate-x-0.5 transition-transform" /> Program Akademik
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView("kurikulum")} className="hover:text-madrasah-yellow-101 transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3.5 h-3.5 text-madrasah-yellow-550 group-hover:translate-x-0.5 transition-transform" /> Jadwal Pelajaran (Kurikulum)
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView("ppdb")} className="hover:text-madrasah-yellow-101 transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3.5 h-3.5 text-madrasah-yellow-550 group-hover:translate-x-0.5 transition-transform" /> PPDB Online 2026/2027
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView("koreksi")} className="hover:text-madrasah-yellow-101 transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3.5 h-3.5 text-madrasah-yellow-550 group-hover:translate-x-0.5 transition-transform" /> Koreksi Jawaban Mandiri
                </button>
              </li>
              <li>
                <button onClick={() => onSelectView("guide")} className="hover:text-madrasah-yellow-101 transition-colors flex items-center gap-1 group">
                  <ChevronRight className="w-3.5 h-3.5 text-madrasah-yellow-550 group-hover:translate-x-0.5 transition-transform" /> Cloudflare Deploy Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Interactive Connect/Contact Form (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="font-serif font-bold text-sm text-madrasah-yellow-101 uppercase tracking-wider border-b border-white/10 pb-2">
              Jalin Komunikasi (Connect With Us)
            </h4>
            <p className="text-stone-300 text-xs font-light leading-relaxed">
              Kirim keluhan, jalinan kemitraan, atau pertanyaan umum asrama secara instan ke humas madrasah.
            </p>

            <form onSubmit={handleConnectSubmit} className="space-y-2">
              <input 
                type="text" 
                required
                placeholder="Nama Anda *"
                value={connectForm.name}
                onChange={(e) => setConnectForm({ ...connectForm, name: e.target.value })}
                className="w-full text-xs p-2.5 bg-madrasah-green-900 border border-white/15 text-white placeholder-stone-400 rounded focus:outline-none focus:border-madrasah-yellow-501"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input 
                  type="text" 
                  placeholder="No. WhatsApp / Email"
                  value={connectForm.phoneOrEmail}
                  onChange={(e) => setConnectForm({ ...connectForm, phoneOrEmail: e.target.value })}
                  className="w-full text-xs p-2.5 bg-madrasah-green-900 border border-white/15 text-white placeholder-stone-400 rounded focus:outline-none focus:border-madrasah-yellow-501"
                />
                <button 
                  type="submit"
                  className="bg-madrasah-yellow-500 hover:bg-madrasah-yellow-600 text-madrasah-green-950 text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded transition-all cursor-pointer flex items-center justify-center gap-1 border-b-2 border-madrasah-yellow-750"
                >
                  <Send className="w-3 h-3" /> Kirim Pesan
                </button>
              </div>
              <textarea 
                rows={2} 
                required
                placeholder="Pesan Kemitraan Anda... *"
                value={connectForm.message}
                onChange={(e) => setConnectForm({ ...connectForm, message: e.target.value })}
                className="w-full text-xs p-2.5 bg-madrasah-green-900 border border-white/15 text-white placeholder-stone-400 rounded focus:outline-none focus:border-madrasah-yellow-501"
              />
            </form>

            {/* Social Media Links & Whatsapp Hotlines */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10 text-xs">
              <div className="flex items-center space-x-2">
                <span className="text-[10px] text-stone-400 uppercase tracking-widest font-mono">SOCIALS:</span>
                <div className="flex items-center space-x-1.5">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-7 h-7 rounded bg-madrasah-green-900 flex items-center justify-center hover:bg-madrasah-yellow-500 hover:text-madrasah-green-950 transition-all text-white"><Instagram className="w-3.5 h-3.5" /></a>
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-7 h-7 rounded bg-madrasah-green-900 flex items-center justify-center hover:bg-madrasah-yellow-500 hover:text-madrasah-green-950 transition-all text-white"><Facebook className="w-3.5 h-3.5" /></a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-7 h-7 rounded bg-madrasah-green-900 flex items-center justify-center hover:bg-madrasah-yellow-500 hover:text-madrasah-green-950 transition-all text-white"><Youtube className="w-3.5 h-3.5" /></a>
                  <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-7 h-7 rounded bg-madrasah-green-900 flex items-center justify-center hover:bg-madrasah-yellow-500 hover:text-madrasah-green-950 transition-all text-white"><Twitter className="w-3.5 h-3.5" /></a>
                </div>
              </div>
              <div>
                <a 
                  href="https://wa.me/6281234567890" 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-[10px] hover:scale-101 uppercase tracking-wide py-1.5 px-3 font-bold inline-flex items-center gap-1.5 transition-all"
                >
                  <Phone className="w-3 h-3" /> Chat WhatsApp
                </a>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom copyright band */}
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-xs text-stone-400 font-light leading-relaxed">
          <p>© 2026 Madrasah Aliyah Unggulan (MAU) Jakarta. All Rights Reserved.</p>
          <p className="mt-1 pb-4">
            Amanah, Unggul, Kompetitif, Berwawasan Teknologi Global & Rujukan Oxford-Style Web Framework.
          </p>
        </div>

      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-55 flex items-center justify-center bg-black/60 p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white text-stone-900 p-6 max-w-sm w-full text-center border-t-8 border-madrasah-green-700 shadow-2xl rounded-none"
            >
              <div className="w-12 h-12 bg-madrasah-green-50 text-madrasah-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-serif font-black text-lg text-stone-900">Pesan Anda Terkirim!</h3>
              <p className="text-zinc-500 text-xs mt-2 leading-relaxed">
                Terima kasih atas partisipasi jalinan komunikasi Anda. Humas tim administrasi madrasah akan segera menindaklanjuti korespondensi Anda secepatnya.
              </p>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="mt-6 bg-madrasah-green-700 hover:bg-madrasah-green-850 text-white font-bold py-2 px-6 text-xs uppercase tracking-wider transition-all"
              >
                Tutup Jendela
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </footer>
  );
}
