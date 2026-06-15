import { useState } from "react";
import { Check, X, Award, HelpCircle, FileCheck, CheckSquare, RefreshCw, Layers } from "lucide-react";
import { motion } from "motion/react";
import { AnswerKey, StudentAnswer, CorrectionResult } from "../types";

export default function KoreksiJawaban() {
  const examPresets = [
    {
      name: "Asesmen Fiqih Muamalah XI - Genap",
      questions: [
        { questionNumber: 1, correctAnswer: "A", weight: 10 },
        { questionNumber: 2, correctAnswer: "C", weight: 10 },
        { questionNumber: 3, correctAnswer: "B", weight: 10 },
        { questionNumber: 4, correctAnswer: "D", weight: 10 },
        { questionNumber: 5, correctAnswer: "A", weight: 10 },
        { questionNumber: 6, correctAnswer: "E", weight: 10 },
        { questionNumber: 7, correctAnswer: "C", weight: 10 },
        { questionNumber: 8, correctAnswer: "B", weight: 10 },
        { questionNumber: 9, correctAnswer: "D", weight: 10 },
        { questionNumber: 10, correctAnswer: "A", weight: 10 }
      ],
      defaultStudentAnswer: "A, C, B, D, B, E, D, B, C, A" // 2 wrong: 5, 7, 9
    },
    {
      name: "Kompetensi Al-Qur'an Hadits Tafsir XI",
      questions: [
        { questionNumber: 1, correctAnswer: "B", weight: 10 },
        { questionNumber: 2, correctAnswer: "D", weight: 10 },
        { questionNumber: 3, correctAnswer: "A", weight: 10 },
        { questionNumber: 4, correctAnswer: "C", weight: 10 },
        { questionNumber: 5, correctAnswer: "E", weight: 10 },
        { questionNumber: 6, correctAnswer: "C", weight: 10 },
        { questionNumber: 7, correctAnswer: "A", weight: 10 },
        { questionNumber: 8, correctAnswer: "B", weight: 10 },
        { questionNumber: 9, correctAnswer: "E", weight: 10 },
        { questionNumber: 10, correctAnswer: "D", weight: 10 }
      ],
      defaultStudentAnswer: "B, D, A, C, E, C, A, B, E, D" // 100% Correct
    }
  ];

  const [selectedPreset, setSelectedPreset] = useState<number>(0);
  const [keysInput, setKeysInput] = useState<string>(
    examPresets[0].questions.map(q => `${q.questionNumber}:${q.correctAnswer}`).join(", ")
  );
  const [studentAnswersInput, setStudentAnswersInput] = useState<string>(
    examPresets[0].defaultStudentAnswer
  );
  const [result, setResult] = useState<CorrectionResult | null>(null);

  const handleApplyPreset = (index: number) => {
    setSelectedPreset(index);
    setKeysInput(examPresets[index].questions.map(q => `${q.questionNumber}:${q.correctAnswer}`).join(", "));
    setStudentAnswersInput(examPresets[index].defaultStudentAnswer);
    setResult(null);
  };

  const parseKeys = (str: string): AnswerKey[] => {
    const list: AnswerKey[] = [];
    const chunks = str.split(",");
    chunks.forEach((chunk) => {
      const parts = chunk.split(":");
      if (parts.length >= 2) {
        const nr = parseInt(parts[0].trim());
        const ans = parts[1].trim().toUpperCase();
        if (!isNaN(nr) && ans) {
          list.push({ questionNumber: nr, correctAnswer: ans, weight: 10 });
        }
      }
    });

    // Sort by number
    return list.sort((a, b) => a.questionNumber - b.questionNumber);
  };

  const parseStudentAnswers = (str: string): string[] => {
    return str.split(",").map(ans => ans.trim().toUpperCase());
  };

  const handleCalculate = () => {
    const keys = parseKeys(keysInput);
    const answers = parseStudentAnswers(studentAnswersInput);

    if (keys.length === 0) {
      alert("Format kunci jawaban salah! Harus berupa format No:Kunci (Misal 1:A, 2:B)");
      return;
    }

    let correctCount = 0;
    let totalScore = 0;
    let maxPoints = 0;
    const details = [];

    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const studentAns = answers[i] || "-";
      const isCorrect = k.correctAnswer === studentAns;
      const weight = k.weight || 10;
      maxPoints += weight;

      if (isCorrect) {
        correctCount++;
        totalScore += weight;
      }

      details.push({
        questionNumber: k.questionNumber,
        correctAnswer: k.correctAnswer,
        studentAnswer: studentAns,
        isCorrect: isCorrect,
        pointsEarned: isCorrect ? weight : 0
      });
    }

    // Standardize score to 100
    const finalScore = Math.round((totalScore / maxPoints) * 100);

    setResult({
      score: finalScore,
      totalQuestions: keys.length,
      correctCount: correctCount,
      incorrectCount: keys.length - correctCount,
      details: details
    });
  };

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto rounded-none">
      
      {/* Header */}
      <div className="border-b pb-6 border-stone-200 mb-8">
        <div className="flex items-center space-x-2 text-madrasah-green-600 mb-2">
          <CheckSquare className="w-4 h-4" />
          <span className="font-mono text-xs font-bold tracking-widest uppercase">COMPUTER-AIDED ASSESSMENT</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-black text-stone-900 leading-tight">
          Sistem Koreksi Lembar Jawaban Mandiri
        </h1>
        <p className="text-stone-500 text-xs mt-1">
          Modul uji coba guru & wali kelas untuk koreksi otomatis latihan butir soal pilihan ganda di asrama mau pun kelas.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Settings Area (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-stone-50 p-6 border border-stone-200">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-3 flex items-center gap-1.5 border-b pb-2">
              <Layers className="w-4.5 h-4.5 text-madrasah-green-600" /> Pilih Preset Komparasi Ujian
            </h3>
            <p className="text-stone-500 text-[11px] mb-4">
              Pilih contoh soal yang sudah dirumuskan kunci jawabannya di bawah ini untuk menguji generator nilai digital.
            </p>

            <div className="space-y-2">
              {examPresets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleApplyPreset(idx)}
                  className={`w-full text-left text-xs p-3 font-semibold transition-all border ${
                    selectedPreset === idx
                      ? "bg-madrasah-green-700 text-white border-madrasah-green-700"
                      : "bg-white text-stone-800 border-stone-200 hover:bg-stone-100"
                  }`}
                >
                  <div className="font-serif text-xs font-bold">{preset.name}</div>
                  <div className="text-[10px] opacity-85 font-mono font-medium mt-1">Total {preset.questions.length} Butir Soal • Bobot Rata-rata 10pt</div>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 border border-stone-200 space-y-4">
            <h3 className="font-serif font-bold text-base text-stone-900 mb-2">Formulir Kunci & Jawaban</h3>
            
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                Kunci Jawaban (Format: Nomor:Kunci)
              </label>
              <textarea
                rows={3}
                value={keysInput}
                onChange={(e) => setKeysInput(e.target.value)}
                className="w-full text-xs font-mono p-2.5 bg-stone-50 border border-stone-300 rounded focus:outline-none focus:border-madrasah-green-600 focus:bg-white"
                placeholder="1:A, 2:C, 3:B..."
              />
              <span className="text-[10px] text-stone-400 mt-1 block">Pisahkan dengan koma. Pastikan format penomoran urut.</span>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                Pilihan Jawaban Siswa
              </label>
              <textarea
                rows={3}
                value={studentAnswersInput}
                onChange={(e) => setStudentAnswersInput(e.target.value)}
                className="w-full text-xs font-mono p-2.5 bg-stone-50 border border-stone-300 rounded focus:outline-none focus:border-madrasah-green-600 focus:bg-white"
                placeholder="A, B, C, A, E..."
              />
              <span className="text-[10px] text-stone-400 mt-1 block">Ketikkan pilihan jawaban berturut-turut dipisahkan tanda koma.</span>
            </div>

            <button
              onClick={handleCalculate}
              className="w-full bg-madrasah-green-700 hover:bg-madrasah-green-800 text-white text-xs font-bold py-3 uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer border-b-4 border-madrasah-green-900"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Hitung & Analisis Hasil
            </button>
          </div>
        </div>

        {/* Results Area (7 cols) */}
        <div className="lg:col-span-7">
          {result ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-stone-50 border border-stone-300 p-6 flex flex-col h-full justify-between"
            >
              <div>
                <span className="bg-madrasah-green-700 text-white font-mono text-[9px] font-bold tracking-widest uppercase px-2 py-0.5 rounded">
                  HASIL DIAGNOSTIK GENERATOR
                </span>

                {/* Score Big Display */}
                <div className="flex items-center gap-6 my-6 p-4 bg-white border border-stone-200">
                  <div className={`w-24 h-24 rounded-full flex flex-col justify-center items-center shrink-0 border-4 border-dashed ${
                    result.score >= 80 ? "border-madrasah-green-600 bg-madrasah-green-50 text-madrasah-green-700" :
                    result.score >= 60 ? "border-amber-500 bg-amber-50 text-amber-700" :
                    "border-red-500 bg-red-50 text-red-700"
                  }`}>
                    <span className="text-3xl font-serif font-black">{result.score}</span>
                    <span className="text-[9px] font-mono tracking-widest uppercase font-bold">NILAI</span>
                  </div>

                  <div className="text-xs space-y-1 text-stone-600">
                    <p className="font-serif font-bold text-sm text-stone-900">{examPresets[selectedPreset].name}</p>
                    <p>Total Pertanyaan: <span className="font-mono font-bold text-stone-900">{result.totalQuestions} butir</span></p>
                    <p className="text-madrasah-green-750 font-semibold">Benar: <span className="font-mono font-bold">{result.correctCount}</span></p>
                    <p className="text-red-600 font-semibold">Salah / Kosong: <span className="font-mono font-bold">{result.incorrectCount}</span></p>
                  </div>
                </div>

                {/* Grid Comparison */}
                <h4 className="text-xs font-bold text-stone-700 uppercase tracking-widest font-mono mb-2">RINCIAN PER ITEM SOAL</h4>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 max-h-56 overflow-y-auto pr-1">
                  {result.details.map((item) => (
                    <div 
                      key={item.questionNumber}
                      className={`p-2.5 border text-center transition-colors ${
                        item.isCorrect 
                          ? "bg-madrasah-green-50/50 border-madrasah-green-300 text-madrasah-green-900" 
                          : "bg-red-50/50 border-red-300 text-red-900"
                      }`}
                    >
                      <p className="font-mono text-[10px] text-stone-500">Soal {item.questionNumber}</p>
                      <p className="font-serif text-sm font-bold my-0.5">
                        {item.studentAnswer} <span className="text-xs font-mono font-light text-stone-400">({item.correctAnswer})</span>
                      </p>
                      <span className="inline-flex justify-center">
                        {item.isCorrect ? <Check className="w-3.5 h-3.5 text-madrasah-green-700 font-bold" /> : <X className="w-3.5 h-3.5 text-red-700 font-bold" />}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-200 text-[11px] text-stone-500 leading-relaxed italic">
                Sistem ini murni dijalankan pada sisi client-side sandboxed untuk keakuratan instan. Data jawaban tidak disimpan ke server publik tanpa melalui modul presensi asrama resmi.
              </div>
            </motion.div>
          ) : (
            <div className="bg-[#fafaf9] border-2 border-dashed border-stone-300 p-12 text-center flex flex-col justify-center items-center h-full">
              <span className="p-4 bg-zinc-100 rounded-full text-zinc-400 mb-3">
                <FileCheck className="w-8 h-8" />
              </span>
              <h4 className="font-serif font-black text-lg text-stone-900">Hasil Koreksi Kosong</h4>
              <p className="text-stone-500 text-xs max-w-sm mt-1">
                Silahkan atur form kustomisasi kunci jawaban Anda lalu klik tombol "Hitung & Analisis Hasil" untuk memicu generator.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
