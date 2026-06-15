import { useState } from "react";
import { MOCK_SCHEDULES } from "../data";
import { ScheduleDay, ScheduleItem } from "../types";
import { Calendar, Search, BookOpen, Clock, User, MapPin, Download, FileSpreadsheet } from "lucide-react";
import { motion } from "motion/react";

export default function KurikulumSchedules() {
  const [selectedDay, setSelectedDay] = useState<string>("Senin");
  const [filterQuery, setFilterQuery] = useState<string>("");

  const currentDayData = MOCK_SCHEDULES.find((d) => d.day === selectedDay);

  const filteredItems = currentDayData
    ? currentDayData.items.filter(
        (item) =>
          item.subject.toLowerCase().includes(filterQuery.toLowerCase()) ||
          item.teacher.toLowerCase().includes(filterQuery.toLowerCase()) ||
          item.room.toLowerCase().includes(filterQuery.toLowerCase())
      )
    : [];

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto rounded-none">
      
      {/* Editorial Title */}
      <div className="border-b pb-6 border-stone-200 mb-8">
        <div className="flex items-center space-x-2 text-madrasah-green-600 mb-2">
          <Calendar className="w-4 h-4" />
          <span className="font-mono text-xs font-bold tracking-widest uppercase">SYLLABUS & SCHEDULES</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-serif font-black text-stone-900 leading-tight">
              Kurikulum & Jadwal Pelajaran Digital
            </h1>
            <p className="text-stone-500 text-xs mt-1">
              Jadwal kegiatan belajar mengajar Aliyah Unggulan yang diintegrasikan dengan materi asrama kepesantrenan.
            </p>
          </div>
          
          <button 
            type="button" 
            onClick={() => window.print()}
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs px-3.5 py-2 font-semibold uppercase tracking-wider transition-all border border-stone-300"
          >
            <Download className="w-3.5 h-3.5" /> Cetak Jadwal
          </button>
        </div>
      </div>

      {/* Info Notice */}
      <div className="bg-madrasah-green-50 border-l-4 border-madrasah-green-700 p-4 mb-8 text-xs text-madrasah-green-800 leading-relaxed">
        <strong>Ketentuan Kurikulum Modern:</strong> Pembelajaran dimulai tepat pukul 07:15 WIB diawali dengan sholat Dhuha berjamaah dan murojaah hafalan Al-Qur'an. Siswa diwajibkan membawa gawai pendukung belajar (tablet/laptop) yang telah teregistrasi pada MAC Address server IT Madrasah.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Navigation Sidebar for days & search config */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-stone-50 border border-stone-200 p-5 rounded-none">
            <h3 className="text-sm font-serif font-bold text-stone-800 uppercase tracking-wider mb-4 border-b pb-2">
              Pilihan Hari
            </h3>
            
            <div className="flex flex-col gap-1">
              {MOCK_SCHEDULES.map((dayObj) => (
                <button
                  key={dayObj.day}
                  onClick={() => {
                    setSelectedDay(dayObj.day);
                    setFilterQuery("");
                  }}
                  className={`w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all border ${
                    selectedDay === dayObj.day
                      ? "bg-madrasah-green-700 text-white border-madrasah-green-700 shadow-sm"
                      : "bg-white text-stone-700 border-stone-200 hover:bg-stone-100"
                  }`}
                >
                  {dayObj.day}
                  <span className="float-right text-[10px] opacity-70">
                    {dayObj.items.filter(i => i.subject !== "-").length} Sesi
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-stone-50 border border-stone-200 p-5 rounded-none">
            <h3 className="text-sm font-serif font-bold text-stone-800 uppercase tracking-wider mb-4 border-b pb-2">
              Filter Pencarian
            </h3>
            
            <div className="relative">
              <input
                type="text"
                placeholder="Cari mata pelajaran / guru..."
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                className="w-full text-xs py-2 pl-3 pr-8 bg-white border border-stone-300 rounded focus:outline-none focus:border-madrasah-green-600"
              />
              <Search className="absolute right-2.5 top-2.5 w-4 h-4 text-stone-400" />
            </div>
            {filterQuery && (
              <button
                onClick={() => setFilterQuery("")}
                className="mt-2 text-[10px] text-red-600 hover:underline block"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>

        {/* Timetable grid area */}
        <div className="lg:col-span-3">
          <div className="bg-white border border-stone-200">
            <div className="bg-stone-50 p-4 border-b border-stone-200 flex justify-between items-center">
              <span className="text-xs font-mono font-bold uppercase text-stone-600">
                TIMETABLE: <span className="text-madrasah-green-700 font-serif font-bold text-sm tracking-normal">{selectedDay} (Kelas XI MIPA)</span>
              </span>
              <span className="bg-madrasah-yellow-100 text-madrasah-yellow-700 text-[10px] font-bold px-2 py-0.5 uppercase">
                TA 2026 GENAP
              </span>
            </div>

            {filteredItems.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-100 text-[11px] text-stone-500 font-mono uppercase">
                      <th className="py-3 px-4 w-1/4">Waktu (WIB)</th>
                      <th className="py-3 px-4 w-1/3">Mata Pelajaran</th>
                      <th className="py-3 px-4">Tenaga Pengajar</th>
                      <th className="py-3 px-4 text-right">Ruangan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredItems.map((item, index) => {
                      const isSpecial = item.subject.toLowerCase().includes("dhuha") || item.subject.toLowerCase().includes("dzuhur") || item.subject.toLowerCase().includes("istirahat");
                      return (
                        <motion.tr
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          key={index}
                          className={`hover:bg-stone-50 transition-colors text-xs ${isSpecial ? "bg-stone-50 text-stone-500 font-medium italic" : "text-stone-800"}`}
                        >
                          <td className="py-4 px-4 font-mono font-semibold flex items-center gap-1.5 text-stone-600">
                            <Clock className="w-3.5 h-3.5 text-stone-400" />
                            {item.time}
                          </td>
                          <td className="py-4 px-4 font-semibold text-stone-900">
                            <div className="flex items-center gap-1.5">
                              {!isSpecial && <BookOpen className="w-3.5 h-3.5 text-madrasah-green-600" />}
                              <span>{item.subject}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-stone-600">
                            <div className="flex items-center gap-1.5">
                              {!isSpecial && <User className="w-3.5 h-3.5 text-stone-400" />}
                              <span>{item.teacher}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-right font-medium text-stone-500">
                            <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-mono ${isSpecial ? "bg-stone-200 text-stone-600" : "bg-madrasah-green-50 text-madrasah-green-700 font-bold"}`}>
                              {item.room}
                            </span>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-8 text-center">
                <p className="text-stone-500 text-xs">Tidak ada sesi pelajaran yang cocok dengan kata kunci "{filterQuery}".</p>
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}
