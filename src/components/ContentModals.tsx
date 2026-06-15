import { X, Calendar, User, Clock, MapPin, Tag, ArrowRight, Share2 } from "lucide-react";
import { SchoolNews, SchoolEvent } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface ContentModalsProps {
  newsItem: SchoolNews | null;
  eventItem: SchoolEvent | null;
  onClose: () => void;
}

export default function ContentModals({ newsItem, eventItem, onClose }: ContentModalsProps) {
  return (
    <AnimatePresence>
      {/* 1. News Detail Modal */}
      {newsItem && (
        <div className="fixed inset-0 z-55 flex items-center justify-center bg-black/60 p-4 overflow-y-auto">
          {/* Backdrop click */}
          <div className="absolute inset-0" onClick={onClose} />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="bg-white text-stone-900 max-w-2xl w-full relative z-10 border-t-8 border-madrasah-green-700 shadow-2xl flex flex-col max-h-[90vh]"
          >
            {/* Header image if exists */}
            {newsItem.imageUrl && (
              <div className="w-full h-56 shrink-0 relative bg-stone-900 border-b">
                <img 
                  src={newsItem.imageUrl} 
                  alt={newsItem.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-4 left-4 bg-madrasah-yellow-500 text-madrasah-green-950 font-bold text-[10px] uppercase font-mono px-2.5 py-0.5">
                  KABAR {newsItem.category}
                </span>
              </div>
            )}

            {/* Content Area */}
            <div className="p-6 md:p-8 overflow-y-auto flex-1 space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-zinc-400 text-xs font-mono">{newsItem.date}</span>
                  <h3 className="text-2xl font-serif font-black text-stone-900 leading-tight">
                    {newsItem.title}
                  </h3>
                </div>
                <button 
                  onClick={onClose}
                  className="p-1 px-2.5 bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-700 text-xs uppercase font-mono tracking-wider transition-all"
                >
                  Tutup
                </button>
              </div>

              <div className="flex items-center gap-2 text-stone-500 text-xs pb-3 border-b border-stone-201 select-none">
                <span className="bg-stone-50 border border-stone-200 px-2 py-0.5 rounded flex items-center gap-1">
                  <User className="w-3 h-3 text-stone-400" /> Warta Oleh: <strong className="text-stone-700">{newsItem.author}</strong>
                </span>
                {newsItem.isPinned && (
                  <span className="bg-madrasah-yellow-50 border border-madrasah-yellow-300 px-2 py-0.5 rounded text-madrasah-yellow-700 font-bold">
                    Pemberitahuan Utama
                  </span>
                )}
              </div>

              <div className="text-stone-700 text-xs leading-relaxed space-y-4">
                <p className="font-semibold text-stone-900 text-sm leading-relaxed bg-stone-50 p-3 italic border-l-2 border-stone-400">
                  {newsItem.excerpt}
                </p>
                <div className="whitespace-pre-line text-stone-800">
                  {newsItem.content}
                </div>
              </div>
            </div>

            {/* Footer buttons */}
            <div className="p-4 bg-stone-50 border-t border-stone-200 flex justify-between items-center shrink-0">
              <span className="text-[10px] text-stone-500 font-mono">MADRASAH DIGITAL COMPILER © 2026</span>
              <button
                onClick={() => {
                  alert("Tautan artikel berhasil disalin ke papan klip!");
                }}
                className="text-xs text-madrasah-green-700 hover:underline font-bold flex items-center gap-1 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" /> Bagikan Artikel
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* 2. Event Detail Modal */}
      {eventItem && (
        <div className="fixed inset-0 z-55 flex items-center justify-center bg-black/60 p-4">
          <div className="absolute inset-0" onClick={onClose} />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="bg-white text-stone-900 max-w-lg w-full relative z-10 border-t-8 border-madrasah-green-700 shadow-2xl flex flex-col"
          >
            <div className="p-6 md:p-8 space-y-6">
              
              <div className="flex justify-between items-start">
                <div>
                  <span className="bg-madrasah-green-50 text-madrasah-green-700 border border-madrasah-green-300 text-[10px] font-bold uppercase font-mono px-2 py-0.5 rounded">
                    Agenda: {eventItem.category}
                  </span>
                  <h3 className="text-xl font-serif font-black text-stone-900 mt-2.5 leading-tight">
                    {eventItem.title}
                  </h3>
                </div>
                <button 
                  onClick={onClose}
                  className="p-1 px-2 bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-700 text-xs select-none cursor-pointer"
                >
                  Tutup
                </button>
              </div>

              {/* Event Meta Details Grid */}
              <div className="bg-stone-50 border p-4 text-xs space-y-2 text-stone-600">
                <p className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-madrasah-green-700 shrink-0" />
                  <span><strong>Tanggal:</strong> {eventItem.date}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-madrasah-green-700 shrink-0" />
                  <span><strong>Waktu:</strong> {eventItem.time}</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-madrasah-green-700 shrink-0" />
                  <span><strong>Lokasi:</strong> {eventItem.location}</span>
                </p>
                <p className="flex items-center gap-2">
                  <User className="w-4 h-4 text-madrasah-green-700 shrink-0" />
                  <span><strong>Penyelenggara:</strong> {eventItem.organizer}</span>
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-stone-800">Deskripsi Kegiatan</h4>
                <p className="text-stone-600 text-xs leading-relaxed font-light">
                  {eventItem.description}
                </p>
              </div>

              {/* CTAs */}
              <div className="pt-4 border-t flex flex-col sm:flex-row gap-2">
                <button
                  type="button"
                  onClick={() => alert("Registrasi pendaftaran berhasil disimpan ke sistem panitia!")}
                  className="flex-1 bg-madrasah-green-700 hover:bg-madrasah-green-800 text-white font-bold py-2.5 text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer rounded-none"
                >
                  <span>Daftar / Reservasi Tempat</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => alert("Tautan acara berhasil disalin!")}
                  className="border border-stone-300 hover:bg-stone-50 text-stone-700 font-semibold py-2.5 px-4 text-xs uppercase cursor-pointer rounded-none text-center"
                >
                  Undang Teman
                </button>
              </div>

            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
