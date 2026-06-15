import React, { useState } from "react";
import { Check, ClipboardList, Send, FileCheck, HelpCircle, GraduationCap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function PpdbSection() {
  const [formData, setFormData] = useState({
    name: "",
    schoolOrigin: "",
    track: "prestasi",
    hafidzJuz: "0",
    phone: "",
    email: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [simulatedScholarship, setSimulatedScholarship] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.schoolOrigin || !formData.phone) {
      alert("Harap lengkapi isian data wajib (*) Anda.");
      return;
    }

    // Determine scholarship discount simulator value
    let discount = "Potongan Formulir & Registrasi 10%";
    if (formData.track === "hafiz") {
      const juz = parseInt(formData.hafidzJuz);
      if (juz >= 30) {
        discount = "BEASISWA PENUH 100% BEBAS BIAYA ASRAMA & SPP (Hafizh 30 Juz)";
      } else if (juz >= 15) {
        discount = "Beasiswa Mandiri SPP 75% & Bebas Uang Pangkal (Hafizh 15-29 Juz)";
      } else if (juz >= 5) {
        discount = "Beasiswa Potongan SPP 50% (Hafizh 5-14 Juz)";
      } else {
        discount = "Beasiswa Khusus Mulai 20% Potongan Biaya Masuk";
      }
    } else if (formData.track === "prestasi") {
      discount = "Beasiswa Jalur Prestasi Bebas Biaya Pendaftaran & Potongan Uang Gedung 30%";
    }

    setSimulatedScholarship(discount);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      schoolOrigin: "",
      track: "prestasi",
      hafidzJuz: "0",
      phone: "",
      email: ""
    });
    setIsSubmitted(false);
    setSimulatedScholarship("");
  };

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto rounded-none">
      
      {/* Header */}
      <div className="border-b pb-6 border-stone-200 mb-8">
        <div className="flex items-center space-x-2 text-madrasah-green-600 mb-2">
          <GraduationCap className="w-4 h-4" />
          <span className="font-mono text-xs font-bold tracking-widest uppercase">ADMISSIONS 2026/2027</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-black text-stone-900 leading-tight">
          Penerimaan Peserta Didik Baru (PPDB) Online
        </h1>
        <p className="text-stone-500 text-xs mt-1">
          Bergabunglah dengan ekosistem belajar sains bernilai mulia. Pendaftaran Gelombang I dibuka sejak Juni 2026.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Flow of Admissions & Rules (8 columns) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Wave of Admissions */}
          <div className="p-6 border border-stone-200 bg-stone-50">
            <h3 className="font-serif font-black text-lg text-stone-900 mb-4 flex items-center gap-2">
              <span className="bg-madrasah-green-700 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold">1</span>
              Jalur & Gelombang Pendaftaran
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 border border-stone-200 border-t-4 border-madrasah-green-600">
                <span className="bg-madrasah-green-100 text-madrasah-green-700 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase font-mono">DIBUKA</span>
                <h4 className="font-serif font-bold text-sm text-stone-900 mt-2">Jalur Prestasi</h4>
                <p className="text-stone-500 text-[11px] mt-1 leading-snug">Khusus siswa berprestasi akademik/non-akademik minimal tingkat kabupaten.</p>
                <p className="text-madrasah-green-700 text-xs font-bold mt-3">Beasiswa Uang Pangkal</p>
              </div>

              <div className="bg-white p-4 border border-stone-200 border-t-4 border-madrasah-yellow-500">
                <span className="bg-madrasah-yellow-50 text-madrasah-yellow-700 text-[9px] px-1.5 py-0.5 rounded font-bold uppercase font-mono">FAVORIT</span>
                <h4 className="font-serif font-bold text-sm text-stone-900 mt-2">Jalur Hafiz Qur'an</h4>
                <p className="text-stone-500 text-[11px] mt-1 leading-snug">Bagi calon santri pengafal Al-Qur'an minimal 5 Juz bersertifikat lembaga.</p>
                <p className="text-madrasah-green-700 text-xs font-bold mt-3">Beasiswa SPP & Asrama</p>
              </div>

              <div className="bg-white p-4 border border-stone-200 border-t-4 border-stone-400">
                <span className="bg-stone-150 text-stone-600 text-[9px] px-1.5 py-0.5 rounded font-mono">UMUM</span>
                <h4 className="font-serif font-bold text-sm text-stone-900 mt-2">Jalur Ujian Reguler</h4>
                <p className="text-stone-500 text-[11px] mt-1 leading-snug">Seleksi ketat berbasis tes potensi akademik, matematika, & pengetahuan agama.</p>
                <p className="text-stone-500 text-xs font-bold mt-3">Kuota Terbatas 150 Siswa</p>
              </div>
            </div>
          </div>

          {/* Admission Step Timeline */}
          <div className="p-6 border border-stone-200">
            <h3 className="font-serif font-black text-lg text-stone-900 mb-6 flex items-center gap-2">
              <span className="bg-madrasah-green-700 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold">2</span>
              Alur Pendaftaran PPDB Berkas & Verifikasi
            </h3>

            <div className="relative border-l border-zinc-200 pl-6 ml-3 space-y-8">
              
              <div className="relative">
                <span className="absolute -left-9 bg-madrasah-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs ring-4 ring-white shadow-sm">1</span>
                <div>
                  <h4 className="text-sm font-bold font-serif text-stone-900 uppercase">Pengisian Formulir Online</h4>
                  <p className="text-stone-500 text-xs mt-1 leading-relaxed">
                    Mengisi formulir melalui portal pendaftaran di halaman ini untuk mengestimasi beasiswa jalur masuk.
                  </p>
                </div>
              </div>

              <div className="relative">
                <span className="absolute -left-9 bg-madrasah-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs ring-4 ring-white shadow-sm">2</span>
                <div>
                  <h4 className="text-sm font-bold font-serif text-stone-900 uppercase">Aktivasi Berkas Digital</h4>
                  <p className="text-stone-500 text-xs mt-1 leading-relaxed">
                    Unggah scan rapor kelas VII-IX, KIA/Akte Kelahiran, pas foto, serta sertifikat perlombaan atau piagam tahfidz Qur'an.
                  </p>
                </div>
              </div>

              <div className="relative">
                <span className="absolute -left-9 bg-madrasah-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs ring-4 ring-white shadow-sm">3</span>
                <div>
                  <h4 className="text-sm font-bold font-serif text-stone-900 uppercase">Uji Kompetensi & Wawancara</h4>
                  <p className="text-stone-500 text-xs mt-1 leading-relaxed">
                    Tes akademik berbasis komputer terpusat (CBT), tes hafalan atau baca Al-Qur'an, dan wawancara kesanggupan mematuhi tata tertib kedisiplinan madrasah.
                  </p>
                </div>
              </div>

              <div className="relative">
                <span className="absolute -left-9 bg-madrasah-green-700 text-white rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs ring-4 ring-white shadow-sm">4</span>
                <div>
                  <h4 className="text-sm font-bold font-serif text-stone-900 uppercase">Sidang Kelulusan & Registrasi Ulang</h4>
                  <p className="text-stone-500 text-xs mt-1 leading-relaxed">
                    Pengumuman resmi kelulusan diunggah ke website, dilanjutkan dengan verifikasi fisik berkas asli dan pemesanan atribut seragam madrasah.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* PPDB FAQ */}
          <div className="p-6 border border-stone-200">
            <h3 className="font-serif font-black text-lg text-stone-900 mb-4 flex items-center gap-1.5">
              <HelpCircle className="w-5 h-5 text-madrasah-yellow-600" /> Tanya Jawab PPDB
            </h3>
            <div className="space-y-4">
              <details className="group border-b border-stone-200 pb-3 cursor-pointer">
                <summary className="font-serif font-bold text-stone-900 text-xs flex justify-between items-center">
                  Apakah santri diwajibkan tinggal di asrama (boarding)?
                  <span className="transition group-open:rotate-180 text-madrasah-green-700">▼</span>
                </summary>
                <p className="text-stone-500 text-xs mt-2 leading-relaxed pl-2">
                  Ya, seluruh siswa Madrasah Aliyah Unggulan diwajibkan tinggal di asrama kepesantrenan guna memaksimalkan program peningkatan hafalan Qur'an, pembiasaan bercakap bahasa asing (Arab/Inggris), serta kajian kitab kuning.
                </p>
              </details>

              <details className="group border-b border-stone-200 pb-3 cursor-pointer">
                <summary className="font-serif font-bold text-stone-900 text-xs flex justify-between items-center">
                  Bagaimana sistem kuota penerimaan beasiswa Hafiz?
                  <span className="transition group-open:rotate-180 text-madrasah-green-700">▼</span>
                </summary>
                <p className="text-stone-500 text-xs mt-2 leading-relaxed pl-2">
                  Kami tidak membatasi kuota bagi yang hafal 30 Juz murni secara mutlak. Selama lulus tes seleksi dasar, mereka otomatis lolos Beasiswa Pendidikan 100% sampai lulus Aliyah. Untuk hafalan di bawah itu berkorelasi dengan beasiswa parsial.
                </p>
              </details>
            </div>
          </div>

        </div>

        {/* Right Column: Simulated Form (5 columns) */}
        <div className="lg:col-span-5">
          <div className="bg-stone-50 p-6 border-2 border-dashed border-stone-300 sticky top-24">
            
            <div className="text-center mb-6">
              <span className="inline-block p-2.5 bg-madrasah-green-50 rounded-full text-madrasah-green-700 mb-2">
                <ClipboardList className="w-6 h-6" />
              </span>
              <h3 className="font-serif font-black text-lg text-stone-900">Formulir Simulasi Beasiswa PPDB</h3>
              <p className="text-stone-500 text-[11px] mt-1">
                Kalkulasi perkiraan skema potongan langsung berdasarkan data kompetensi dasar calon siswa.
              </p>
            </div>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="ppdb-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit} 
                  className="space-y-4"
                >
                  <div>
                    <label className="block text-stone-700 text-xs font-bold uppercase mb-1.5">Nama Lengkap Calon Siswa *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Muhammad Akhyar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full text-xs p-2.5 bg-white border border-stone-300 rounded focus:outline-none focus:border-madrasah-green-600"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 text-xs font-bold uppercase mb-1.5">Asal SMP / MTs Sederajat *</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: MTs Sunan Kalijaga"
                      value={formData.schoolOrigin}
                      onChange={(e) => setFormData({ ...formData, schoolOrigin: e.target.value })}
                      className="w-full text-xs p-2.5 bg-white border border-stone-300 rounded focus:outline-none focus:border-madrasah-green-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-stone-700 text-xs font-bold uppercase mb-1.5">Pilihan Jalur Masuk</label>
                      <select
                        value={formData.track}
                        onChange={(e) => setFormData({ ...formData, track: e.target.value })}
                        className="w-full text-xs p-2.5 bg-white border border-stone-300 rounded focus:outline-none focus:border-madrasah-green-600"
                      >
                        <option value="prestasi">Jalur Prestasi</option>
                        <option value="hafiz">Jalur Hafidz Qur'an</option>
                        <option value="reguler">Ujian Masuk Reguler</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-stone-700 text-xs font-bold uppercase mb-1.5">No. Telp / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        placeholder="Contoh: 0812345678"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full text-xs p-2.5 bg-white border border-stone-300 rounded focus:outline-none focus:border-madrasah-green-600"
                      />
                    </div>
                  </div>

                  {formData.track === "hafiz" && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="bg-orange-50 p-3 border border-orange-200 text-xs"
                    >
                      <label className="block text-stone-700 text-[11px] font-bold uppercase mb-1">
                        Jumlah Hafalan Al-Qur'an saat ini (Juz)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="30"
                        value={formData.hafidzJuz}
                        onChange={(e) => setFormData({ ...formData, hafidzJuz: e.target.value })}
                        className="w-20 text-xs p-2 bg-white border border-stone-300 rounded focus:outline-none"
                      />
                      <span className="text-[10px] text-orange-700 block mt-1">Beasiswa dihitung kelipatan dari total Juz mulia yang dimiliki.</span>
                    </motion.div>
                  )}

                  <div>
                    <label className="block text-stone-700 text-xs font-bold uppercase mb-1">Alamat Email Korespondensi</label>
                    <input
                      type="email"
                      placeholder="Contoh: akhyar@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full text-xs p-2.5 bg-white border border-stone-300 rounded focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-madrasah-green-700 hover:bg-madrasah-green-800 text-white font-bold p-3 text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer border-b-4 border-madrasah-green-900"
                  >
                    <Send className="w-3.5 h-3.5" /> Kirim Simulasi PPDB
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="ppdb-submitted"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white p-5 border border-madrasah-green-600/35 text-center"
                >
                  <div className="w-12 h-12 bg-madrasah-green-100 rounded-full flex items-center justify-center mx-auto text-madrasah-green-700 mb-4">
                    <FileCheck className="w-6 h-6" />
                  </div>
                  <h4 className="font-serif font-black text-base text-stone-950">Form Simulasi Terkirim!</h4>
                  <p className="text-stone-500 text-xs mt-2 leading-relaxed">
                    Terima kasih <strong>{formData.name}</strong>, data ketertarikan pendaftaran Anda dari asal sekolah <strong>{formData.schoolOrigin}</strong> telah kami terima oleh sistem PPDB terintegrasi.
                  </p>

                  <div className="my-5 p-4 bg-madrasah-green-50 border border-madrasah-green-300 border-l-4 text-xs font-medium text-left text-madrasah-green-800">
                    <p className="font-mono text-[9px] uppercase text-madrasah-green-600 font-bold tracking-widest mb-1">HASIL ESTIMASI BEASISWA MASUK:</p>
                    <p className="font-serif font-bold text-sm text-stone-900 leading-snug">{simulatedScholarship}</p>
                  </div>

                  <p className="text-stone-500 text-[10px] italic leading-tight">
                    * Panitia seleksi PPDB Madrasah Aliyah Unggulan akan menghubungi no HP {formData.phone} untuk konfirmasi pengiriman berkas fisik orisinil serta penjadwalan ujian lisan CBT.
                  </p>

                  <button
                    onClick={handleReset}
                    className="mt-6 text-xs text-madrasah-green-700 hover:underline font-bold"
                  >
                    Isi Ulang Simulasi
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>

      </div>

    </div>
  );
}
