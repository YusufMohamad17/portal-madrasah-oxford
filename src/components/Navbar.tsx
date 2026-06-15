import React, { useState } from "react";
import { Search, Menu, X, GraduationCap, Calendar, FileText, CheckSquare, Info, Bell, BookOpen, Cloud, ArrowRight, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ActiveView } from "../types";

interface NavbarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Navbar({ activeView, setActiveView, searchQuery, setSearchQuery }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const menuItems: { id: ActiveView; label: string; icon: React.ReactNode; desc: string }[] = [
    { id: "home", label: "Beranda", icon: <BookOpen className="w-5 h-5 text-madrasah-green-600" />, desc: "Halaman Utama Portal" },
    { id: "akademik", label: "Akademik", icon: <GraduationCap className="w-5 h-5 text-madrasah-green-600" />, desc: "Informasi & Prestasi Sekolah" },
    { id: "kurikulum", label: "Kurikulum (Jadwal)", icon: <Calendar className="w-5 h-5 text-madrasah-green-600" />, desc: "Jadwal Pelajaran & Kalender" },
    { id: "ppdb", label: "Penerimaan Siswa (PPDB)", icon: <FileText className="w-5 h-5 text-madrasah-green-600" />, desc: "Pendaftaran Santri Baru" },
    { id: "koreksi", label: "Koreksi Jawaban", icon: <CheckSquare className="w-5 h-5 text-madrasah-green-600" />, desc: "Asesmen Lembar Jawaban Siswa" },
    { id: "pengumuman", label: "Pengumuman", icon: <Bell className="w-5 h-5 text-madrasah-green-600" />, desc: "Warta Resmi Madrasah" },
    { id: "event", label: "Event Kegiatan", icon: <Calendar className="w-5 h-5 text-madrasah-green-600" />, desc: "Agenda Kegiatan Terdekat" },
    { id: "about", label: "About Madrasah", icon: <Info className="w-5 h-5 text-madrasah-green-600" />, desc: "Profil, Guru, Visi Misi" },
    { id: "guide", label: "Panduan Cloudflare", icon: <Cloud className="w-5 h-5 text-madrasah-yellow-600" />, desc: "Dokumentasi & Setup Teknis" },
    { id: "admin", label: "Admin Portal (CMS) ⚙️", icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />, desc: "Manajemen Konten & Skema D1" },
  ];

  const handleMenuClick = (view: ActiveView) => {
    setActiveView(view);
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Top Accent Band (Green) */}
      <div className="bg-madrasah-green-800 text-white text-xs py-2 px-4 shadow-sm z-50 relative border-b border-madrasah-yellow-600">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex h-5 items-center space-x-4 ml-2">
            <span className="font-mono text-[10px] tracking-widest text-madrasah-yellow-100/80">MADRASAH ALIYAH UNGGULAN (MAU)</span>
            <span className="h-full w-[1px] bg-white/20 hidden md:inline"></span>
            <span className="hidden md:inline hover:text-madrasah-yellow-100 transition-colors pointer-events-none">Sistem Informasi Akademik Terintegrasi</span>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => handleMenuClick("admin")}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-2.5 py-0.5 rounded text-[10px] uppercase tracking-wider flex items-center gap-1 transition-all"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-madrasah-yellow-101" />
              <span>Admin Portal [CMS]</span>
            </button>
            <button 
              onClick={() => handleMenuClick("guide")}
              className="bg-madrasah-yellow-500 hover:bg-madrasah-yellow-600 text-madrasah-green-900 font-semibold px-2.5 py-0.5 rounded text-[10px] uppercase tracking-wider flex items-center gap-1 transition-all"
            >
              <span>Cloudflare Dev Guide</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Oxford-style Navbar */}
      <nav id="navbar-main" className="sticky top-0 bg-white border-b-4 border-madrasah-green-700 shadow-md z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Left: Branding & Madrasah Logo */}
            <div 
              onClick={() => handleMenuClick("home")}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              {/* Distinctive Seal Logo */}
              <div className="w-12 h-12 rounded-full border-2 border-madrasah-yellow-500 bg-madrasah-green-700 flex items-center justify-center shadow-md transition-transform group-hover:scale-105 duration-300">
                <span className="font-serif font-black text-lg text-madrasah-yellow-100">MAU</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-madrasah-green-800 leading-none group-hover:text-madrasah-yellow-600 transition-colors duration-300">
                  Madrasah Aliyah Unggulan
                </span>
                <span className="text-[11px] font-sans tracking-wide text-stone-500 font-medium">
                  State Islamic Secondary School & Science Center
                </span>
              </div>
            </div>

            {/* Right: Search Bar & Hamburger */}
            <div className="flex items-center space-x-4">
              
              {/* Elegant Search Bar */}
              <div className="relative hidden md:block">
                <div className={`flex items-center bg-stone-50 border rounded transition-all duration-300 ${isSearchFocused ? 'border-madrasah-green-600 ring-2 ring-madrasah-yellow-500/30 w-72' : 'border-stone-300 w-56'}`}>
                  <input
                    type="text"
                    placeholder="Cari kurikulum, berita, event..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    className="w-full py-1.5 pl-3 pr-8 text-xs text-stone-800 font-medium focus:outline-none"
                  />
                  <Search className="w-4 h-4 text-stone-400 absolute right-2.5 pointer-events-none" />
                </div>
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="absolute right-8 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 text-[10px]"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Hamburger Button & "MENU" label like Oxford website */}
              <button
                onClick={() => setIsMenuOpen(true)}
                className="flex items-center space-x-2 bg-madrasah-green-700 text-white hover:bg-madrasah-green-850 px-4 py-2 border-b-2 border-madrasah-yellow-500 rounded transition-all shadow-sm cursor-pointer group"
              >
                <span className="text-xs uppercase tracking-widest font-semibold font-mono group-hover:text-madrasah-yellow-500 transition-colors">MENU</span>
                <Menu className="w-4 h-4 text-madrasah-yellow-100 group-hover:rotate-90 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Floating search for mobile */}
      <div className="block md:hidden bg-stone-100 border-b border-stone-200 px-4 py-2 z-30">
        <div className="relative">
          <input
            type="text"
            placeholder="Cari kurikulum, berita, agenda..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full py-1.5 pl-3 pr-10 text-xs bg-white border border-stone-300 rounded focus:outline-none focus:border-madrasah-green-600"
          />
          <Search className="w-3.5 h-3.5 text-stone-400 absolute right-3.5 top-2.5" />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery("")}
              className="absolute right-8 top-1.5 text-stone-400 bg-stone-200 rounded px-1.5 py-0.5 text-[9px]"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Full Screen Drawer Menu (Oxford Oxfordian Slate Styling) */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-stone-900 z-50"
            />

            {/* Menu Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full sm:max-w-md bg-[#fafaf9] shadow-2xl z-55 border-l-4 border-madrasah-green-700 flex flex-col"
            >
              {/* Header inside drawer */}
              <div className="p-6 bg-madrasah-green-800 text-white flex justify-between items-center border-b border-madrasah-yellow-500">
                <div className="flex items-center space-x-2">
                  <span className="font-serif text-lg font-bold">Menu Navigasi Portal</span>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-1.5 hover:bg-madrasah-green-700 rounded-full text-madrasah-yellow-105 transition-colors focus:ring-1 focus:ring-madrasah-yellow-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Items list */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <div className="text-stone-400 text-[10px] font-mono font-bold tracking-widest uppercase mb-2">INTEGRATED SERVICES</div>
                <div className="grid grid-cols-1 gap-2">
                  {menuItems.map((item) => {
                    const isSelected = activeView === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleMenuClick(item.id)}
                        className={`group text-left p-3.5 rounded border transition-all ${
                          isSelected
                            ? "bg-madrasah-green-50 border-madrasah-green-600/30 shadow-sm"
                            : "bg-white hover:bg-stone-50 border-stone-200"
                        }`}
                      >
                        <div className="flex items-start space-x-3.5">
                          <div className={`p-2 rounded ${isSelected ? 'bg-madrasah-green-600/10' : 'bg-stone-100 group-hover:bg-madrasah-green-100 transition-colors'}`}>
                            {item.icon}
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-center">
                              <span className={`text-sm font-semibold ${isSelected ? 'text-madrasah-green-700 font-bold' : 'text-stone-800 group-hover:text-madrasah-green-700 transition-colors'}`}>
                                {item.label}
                              </span>
                              {isSelected && (
                                <span className="bg-madrasah-green-600 h-1.5 w-1.5 rounded-full" />
                              )}
                            </div>
                            <p className="text-stone-500 text-xs mt-0.5 leading-snug">
                              {item.desc}
                            </p>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Drawer Footer with links */}
              <div className="p-6 bg-stone-50 border-t border-stone-200 text-center text-xs text-stone-500">
                <p className="font-semibold text-madrasah-green-800">Madrasah Aliyah Unggulan</p>
                <p className="mt-1">© 2026. Made with high academic standards & elegant Oxford style.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
