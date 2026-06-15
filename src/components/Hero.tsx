import { ArrowRight, BookOpen, GraduationCap, Calendar, CheckSquare, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { ActiveView } from "../types";
import { SCHOOL_STATS } from "../data";

interface HeroProps {
  setActiveView: (view: ActiveView) => void;
}

export default function Hero({ setActiveView }: HeroProps) {
  return (
    <div className="relative bg-white overflow-hidden border-b border-stone-200">
      
      {/* Visual Canvas Panel */}
      <div className="relative h-[480px] sm:h-[520px] md:h-[600px] w-full bg-madrasah-green-900">
        {/* Spotlit background layer */}
        <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-madrasah-yellow-500 via-transparent to-transparent pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-madrasah-green-900 via-madrasah-green-900/80 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1600" 
          alt="Madrasah Library and Campus Study" 
          className="absolute inset-0 w-full h-full object-cover object-center mix-blend-overlay opacity-60 filter saturate-75"
        />

        {/* Oxford-style floating grid overlay */}
        <div className="absolute inset-x-0 bottom-0 top-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center z-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl text-white"
          >
            {/* Tagline Indicator */}
            <div className="inline-flex items-center space-x-2 bg-madrasah-yellow-500/20 border border-madrasah-yellow-500/30 text-madrasah-yellow-101 px-3 py-1 rounded-full text-xs font-mono tracking-wider font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5 text-madrasah-yellow-500" />
              <span>ISLAMIC LEADERSHIP & SCIENTIFIC EXCELLENCE</span>
            </div>

            {/* Title with serif styling */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-black tracking-tight leading-tight">
              Membentuk Pelopor Peradaban Masa Depan
            </h1>
            
            <p className="mt-4 text-base sm:text-lg text-stone-200 font-sans leading-relaxed tracking-wide font-light max-w-xl">
              Pondasi karakter Islami kokoh berorientasi global. Mengintegrasikan Kurikulum Nasional, Kepesantrenan Modern, dan Riset Eksakta Sains Berstandar Internasional.
            </p>

            {/* Call to Actions (Oxford styled blocky buttons with yellow highlights) */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setActiveView("ppdb")}
                className="bg-madrasah-yellow-500 hover:bg-madrasah-yellow-600 text-madrasah-green-950 font-bold px-6 py-3.5 text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md rounded-none border-b-4 border-madrasah-yellow-750"
              >
                <span>PENDAFTARAN PPDB 2026</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveView("akademik")}
                className="bg-transparent hover:bg-white/10 text-white border-2 border-white px-6 py-3.5 text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer rounded-none font-semibold"
              >
                <span>Eksplorasi Akademik</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Oxford University styled Stats Ribbon underneath */}
      <div className="bg-madrasah-green-700 text-white border-y border-madrasah-yellow-500 relative z-25 shadow-md">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
          {SCHOOL_STATS.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="p-6 text-center"
            >
              <p className="text-3xl sm:text-4xl font-serif font-black text-madrasah-yellow-101">{stat.value}</p>
              <p className="text-xs sm:text-sm font-sans tracking-wide text-zinc-200 font-medium mt-1 uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Access Pathway Buttons (Bento Section) */}
      <div className="bg-stone-50 py-10 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-2xl font-serif font-bold text-stone-900">Akses Cepat Layanan Digital</h2>
            <div className="w-12 h-1 bg-madrasah-green-700 mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Akademik Pathway */}
            <div 
              onClick={() => setActiveView("akademik")}
              className="bg-white p-5 border border-stone-200 hover:border-madrasah-green-600 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 bg-madrasah-green-50 rounded flex items-center justify-center group-hover:bg-madrasah-green-600 group-hover:text-white transition-colors">
                  <GraduationCap className="w-5 h-5 text-madrasah-green-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-900 mt-4 group-hover:text-madrasah-green-750 transition-colors">Biaya & Kurikulum</h3>
                <p className="text-stone-500 text-xs mt-2 leading-relaxed">
                  Informasi kurikulum riset sains & program akselerasi beasiswa penuh.
                </p>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-madrasah-green-700 font-bold mt-4 group-hover:translate-x-1 transition-transform">
                <span>Pelajari Selengkapnya</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Jadwal Pelajaran Pathway */}
            <div 
              onClick={() => setActiveView("kurikulum")}
              className="bg-white p-5 border border-stone-200 hover:border-madrasah-green-600 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 bg-madrasah-green-50 rounded flex items-center justify-center group-hover:bg-madrasah-green-600 group-hover:text-white transition-colors">
                  <Calendar className="w-5 h-5 text-madrasah-green-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-900 mt-4 group-hover:text-madrasah-green-750 transition-colors">Jadwal Pelajaran</h3>
                <p className="text-stone-500 text-xs mt-2 leading-relaxed">
                  Pantau komparasi jadwal pelajaran harian, asrama, dan kesiswaan.
                </p>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-madrasah-green-700 font-bold mt-4 group-hover:translate-x-1 transition-transform">
                <span>Buka Jadwal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* PPDB Admissions Pathway */}
            <div 
              onClick={() => setActiveView("ppdb")}
              className="bg-white p-5 border border-stone-200 hover:border-madrasah-green-600 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 bg-madrasah-green-50 rounded flex items-center justify-center group-hover:bg-madrasah-green-600 group-hover:text-white transition-colors">
                  <BookOpen className="w-5 h-5 text-madrasah-green-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-900 mt-4 group-hover:text-madrasah-green-750 transition-colors">PPDB Online</h3>
                <p className="text-stone-500 text-xs mt-2 leading-relaxed">
                  Langkah-pendaftaran, kuota, persyaratan pendaftaran, dan beasiswa tahfidz.
                </p>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-madrasah-green-700 font-bold mt-4 group-hover:translate-x-1 transition-transform">
                <span>Registrasi Sekarang</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Koreksi Jawaban Pathway */}
            <div 
              onClick={() => setActiveView("koreksi")}
              className="bg-white p-5 border border-stone-200 hover:border-madrasah-green-600 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 bg-madrasah-green-50 rounded flex items-center justify-center group-hover:bg-madrasah-green-600 group-hover:text-white transition-colors">
                  <CheckSquare className="w-5 h-5 text-madrasah-green-700 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-serif font-bold text-lg text-stone-900 mt-4 group-hover:text-madrasah-green-750 transition-colors">Koreksi Jawaban</h3>
                <p className="text-stone-500 text-xs mt-2 leading-relaxed">
                  Alat bantu guru dan santri mengoreksi latihan esai atau LJK pilihan ganda.
                </p>
              </div>
              <div className="flex items-center space-x-1.5 text-xs text-madrasah-green-700 font-bold mt-4 group-hover:translate-x-1 transition-transform">
                <span>Uji Koreksi Mandiri</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>
        </div>
      </div>
      
    </div>
  );
}
