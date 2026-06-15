import { useState } from "react";
import { SchoolNews, SchoolEvent } from "../types";
import { Calendar, User, Clock, MapPin, Tag, Pin, ArrowUpRight, Award, Megaphone } from "lucide-react";
import { motion } from "motion/react";

interface AnnouncementsAndEventsProps {
  news: SchoolNews[];
  events: SchoolEvent[];
  searchQuery?: string;
  onSelectNews: (news: SchoolNews) => void;
  onSelectEvent: (event: SchoolEvent) => void;
}

export default function AnnouncementsAndEvents({
  news,
  events,
  searchQuery = "",
  onSelectNews,
  onSelectEvent
}: AnnouncementsAndEventsProps) {
  const [activeTab, setActiveTab] = useState<"news" | "events">("news");

  // Filter based on search query
  const filteredNews = news.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredEvents = events.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Separate pinned announcements
  const pinnedNews = filteredNews.filter(n => n.isPinned);
  const generalNews = filteredNews.filter(n => !n.isPinned);

  return (
    <section className="py-16 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b pb-4 border-stone-200">
          <div>
            <div className="text-madrasah-green-600 font-mono text-xs font-bold tracking-widest uppercase">
              RESTORASI PENGETAHUAN & INTEGRASI
            </div>
            <h2 className="text-3xl font-serif font-black text-stone-900 mt-2">
              Berita, Pengumuman & Agenda Kegiatan
            </h2>
          </div>
          <div className="flex space-x-2 mt-4 md:mt-0">
            <button
              onClick={() => setActiveTab("news")}
              className={`px-5 py-2 text-xs uppercase tracking-wider font-semibold border-b-2 transition-all ${
                activeTab === "news"
                  ? "border-madrasah-green-700 text-madrasah-green-800 bg-madrasah-green-50 font-bold"
                  : "border-transparent text-stone-500 hover:text-stone-850"
              }`}
            >
              Kabar Madrasah ({filteredNews.length})
            </button>
            <button
              onClick={() => setActiveTab("events")}
              className={`px-5 py-2 text-xs uppercase tracking-wider font-semibold border-b-2 transition-all ${
                activeTab === "events"
                  ? "border-madrasah-green-700 text-madrasah-green-800 bg-madrasah-green-50 font-bold"
                  : "border-transparent text-stone-500 hover:text-stone-850"
              }`}
            >
              Agenda Terdekat ({filteredEvents.length})
            </button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "news" ? (
          <div>
            {/* Pinned News Block (Always displayed prominently when searched matches) */}
            {pinnedNews.length > 0 && (
              <div className="mb-12">
                <div className="flex items-center space-x-2 text-madrasah-yellow-600 mb-4">
                  <Megaphone className="w-4 h-4 fill-current" />
                  <span className="font-mono text-xs font-bold tracking-widest uppercase">PENGUMUMAN PENTING & SOROTAN</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {pinnedNews.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      onClick={() => onSelectNews(item)}
                      className="bg-madrasah-green-50 border-l-4 border-madrasah-yellow-500 p-6 shadow-sm hover:shadow-md transition-all cursor-pointer group relative flex flex-col justify-between"
                    >
                      <div>
                        {item.imageUrl && (
                          <div className="w-full h-48 overflow-hidden mb-4">
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-500"
                            />
                          </div>
                        )}
                        <div className="flex items-center space-x-3 text-xs text-stone-500 font-mono">
                          <span>{item.date}</span>
                          <span>•</span>
                          <span className="uppercase text-madrasah-green-750 font-bold">{item.category}</span>
                        </div>
                        <h3 className="text-xl font-serif font-black text-stone-900 mt-2 leading-tight group-hover:text-madrasah-green-850 transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-stone-600 text-xs mt-2.5 leading-relaxed">
                          {item.excerpt}
                        </p>
                      </div>
                      <div className="flex justify-between items-center mt-6 pt-4 border-t border-stone-200/50">
                        <span className="text-stone-500 text-[11px] font-medium flex items-center gap-1">
                          <User className="w-3 h-3" /> Oleh {item.author}
                        </span>
                        <span className="text-madrasah-green-700 text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          Baca Detail <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* General News Grid */}
            {generalNews.length > 0 ? (
              <div>
                <div className="text-stone-400 font-mono text-[10px] font-bold tracking-widest uppercase mb-4">ARTIKEL & PERTANDINGAN TERBARU</div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {generalNews.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      onClick={() => onSelectNews(item)}
                      className="bg-white border border-stone-200 p-5 hover:border-madrasah-green-600 transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div>
                        {item.imageUrl && (
                          <div className="w-full h-40 overflow-hidden mb-3">
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                            />
                          </div>
                        )}
                        <span className="bg-stone-100 text-stone-700 text-[10px] uppercase px-2 py-0.5 font-bold tracking-wider rounded font-mono">
                          {item.category}
                        </span>
                        <h4 className="text-base font-serif font-bold text-stone-900 mt-2.5 line-clamp-2 group-hover:text-madrasah-green-750 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-stone-500 text-xs mt-2 line-clamp-3 leading-relaxed">
                          {item.excerpt}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                        <span className="text-stone-400 text-[10px]">{item.date}</span>
                        <span className="text-madrasah-green-750 group-hover:text-madrasah-yellow-600 text-xs font-bold flex items-center gap-0.5">
                          Selengkapnya <ArrowUpRight className="w-3 h-3" />
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              pinnedNews.length === 0 && <p className="text-stone-500 text-center py-8">Tidak ada hasil pencarian untuk "{searchQuery}"</p>
            )}
          </div>
        ) : (
          /* Events Tab Content */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  onClick={() => onSelectEvent(item)}
                  className="bg-[#fafaf9] border border-stone-200 hover:border-madrasah-yellow-500 p-6 flex flex-col sm:flex-row gap-5 cursor-pointer group transition-all"
                >
                  {/* Calendar Widget on Left of Card */}
                  <div className="sm:w-28 flex flex-col justify-center items-center bg-madrasah-green-700 text-white p-3 text-center h-28 shrink-0 border-b-4 border-madrasah-yellow-500">
                    <span className="text-xs font-mono tracking-widest uppercase text-madrasah-yellow-101">KEGIATAN</span>
                    <span className="text-2xl font-serif font-black">{item.date.split(" ")[0]}</span>
                    <span className="text-[10px] font-mono tracking-wider uppercase mt-1">{item.date.split(" ").slice(1).join(" ")}</span>
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-2 text-[10px] font-bold text-madrasah-green-600 uppercase font-mono mb-1">
                        <Tag className="w-3 h-3" />
                        <span>{item.category}</span>
                      </div>
                      <h3 className="text-lg font-serif font-black text-stone-900 group-hover:text-madrasah-green-750 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-stone-500 text-xs mt-1 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-y-1 gap-x-2 text-stone-500 text-[11px] mt-4 pt-3 border-t border-stone-200/50">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {item.time}</span>
                      <span className="flex items-center gap-1 truncate"><MapPin className="w-3 h-3" /> {item.location}</span>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <p className="text-stone-500 text-center col-span-2 py-8">Tidak ada kegiatan yang cocok dengan "{searchQuery}"</p>
            )}
          </div>
        )}

      </div>
    </section>
  );
}
