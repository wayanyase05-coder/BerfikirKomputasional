import React, { useState } from "react";
import {
  Boxes,
  Sparkles,
  Filter,
  Workflow,
  ArrowLeft,
  CheckCircle2,
  HelpCircle,
  Play,
  Lightbulb,
  Cpu,
  Coffee,
} from "lucide-react";
import { CT_CONCEPTS } from "../data/concepts";
import { soundManager } from "../utils/audio";

interface LearnCTProps {
  onBack: () => void;
  onStartChallenge: (concept: string) => void;
}

export const LearnCT: React.FC<LearnCTProps> = ({ onBack, onStartChallenge }) => {
  const [selectedConceptId, setSelectedConceptId] = useState<string>("decomposition");
  const [miniQuizAnswer, setMiniQuizAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const selectedConcept =
    CT_CONCEPTS.find((c) => c.id === selectedConceptId) || CT_CONCEPTS[0];

  const handleSelectTab = (id: string) => {
    soundManager.playClick();
    setSelectedConceptId(id);
    setMiniQuizAnswer(null);
    setShowFeedback(false);
  };

  const getConceptIcon = (id: string) => {
    switch (id) {
      case "decomposition":
        return <Boxes className="w-6 h-6" />;
      case "pattern":
        return <Sparkles className="w-6 h-6" />;
      case "abstraction":
        return <Filter className="w-6 h-6" />;
      case "algorithm":
        return <Workflow className="w-6 h-6" />;
      default:
        return <Boxes className="w-6 h-6" />;
    }
  };

  // Mini Quiz for interactive reinforcement
  const miniQuizzes: Record<
    string,
    {
      question: string;
      options: { text: string; isCorrect: boolean; explanation: string }[];
    }
  > = {
    decomposition: {
      question:
        "Jika komputermu di lab tiba-tiba tidak mau menyala, manakah penerapan berpikir Dekomposisi yang tepat?",
      options: [
        {
          text: "Langsung membeli komputer baru seharga 15 juta.",
          isCorrect: false,
          explanation: "Bukan solusi yang efektif dan memboroskan biaya.",
        },
        {
          text: "Memeriksa bagian per bagian: Kabel daya, Tombol Power, Power Supply, dan RAM.",
          isCorrect: true,
          explanation:
            "Tepat! Memecah sistem komputer menjadi pemeriksaan komponen-komponen kecil.",
        },
        {
          text: "Mengganti mouse pad dengan warna kesukaan.",
          isCorrect: false,
          explanation: "Mouse pad tidak ada kaitannya dengan pasokan daya komputer.",
        },
      ],
    },
    pattern: {
      question:
        "Seorang teknisi melihat setiap kali AC lab mati pukul 12.00, komputer server selalu kepanasan dan restart. Tindakan berbasis Pengenalan Pola adalah:",
      options: [
        {
          text: "Menyimpulkan ada hubungan suhu ruangan dengan stabilitas server dan memasang alarm AC.",
          isCorrect: true,
          explanation:
            "Hebat! Menemukan pola sebab-akibat (Panas → Server Mati) untuk mencegah masalah berulang.",
        },
        {
          text: "Menganggap itu hanya kebetulan tanpa pola.",
          isCorrect: false,
          explanation: "Pola waktu yang berulang menunjukkan adanya keteraturan masalah.",
        },
        {
          text: "Menghapus semua file di komputer server.",
          isCorrect: false,
          explanation: "Ini akan merusak data tanpa menyelesaikan masalah overheat.",
        },
      ],
    },
    abstraction: {
      question:
        "Saat membuat formulir pendaftaran akun email siswa, informasi manakah yang harus diabaikan (Abstraksi)?",
      options: [
        {
          text: "Nama lengkap dan Username yang diinginkan siswa.",
          isCorrect: false,
          explanation: "Nama dan Username adalah data utama yang sangat penting.",
        },
        {
          text: "Ukuran celana dan merk sandal favorit siswa.",
          isCorrect: true,
          explanation:
            "Benar! Ukuran celana adalah informasi tidak relevan yang harus disingkirkan.",
        },
        {
          text: "Password pengaman akun.",
          isCorrect: false,
          explanation: "Password sangat penting untuk otorisasi keamanan email.",
        },
      ],
    },
    algorithm: {
      question:
        "Manakah dari pernyataan berikut yang menggambarkan sebuah Algoritma?",
      options: [
        {
          text: "Urutan langkah memasang kabel LAN: Kupas kulit kabel → Urutkan warna standar T568B → Potong rata → Masukkan ke RJ45 → Crimping.",
          isCorrect: true,
          explanation:
            "Sangat tepat! Terdapat tahapan terstruktur yang berurutan dari awal hingga akhir.",
        },
        {
          text: "Mencabut dan mencolok kabel secara acak sambil berharap koneksi berfungsi.",
          isCorrect: false,
          explanation: "Tindakan acak tanpa instruksi teratur bukan merupakan algoritma.",
        },
        {
          text: "Membiarkan kabel terurai di lantai tanpa dirakit.",
          isCorrect: false,
          explanation: "Tidak ada langkah pemecahan masalah yang dilakukan.",
        },
      ],
    },
  };

  const currentQuiz = miniQuizzes[selectedConcept.id];

  const handleSelectQuizOption = (index: number, isCorrect: boolean) => {
    setMiniQuizAnswer(index);
    setShowFeedback(true);
    if (isCorrect) {
      soundManager.playCorrect();
    } else {
      soundManager.playIncorrect();
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Top Header with Back Navigation */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <button
          id="btn-learn-back-home"
          onClick={() => {
            soundManager.playClick();
            onBack();
          }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 hover:text-white text-sm font-semibold transition-all shadow-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400" />
          <span>Kembali ke Menu</span>
        </button>

        <div className="text-right">
          <span className="text-xs font-mono font-bold tracking-widest text-cyan-400 uppercase">
            Materi Pembelajaran
          </span>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            4 Pilar Berpikir Komputasional
          </h2>
        </div>
      </div>

      {/* Concept Selector Tabs (High contrast for IFP Touchscreen) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mb-6">
        {CT_CONCEPTS.map((concept, idx) => {
          const isActive = selectedConcept.id === concept.id;
          return (
            <button
              key={concept.id}
              id={`tab-concept-${concept.id}`}
              onClick={() => handleSelectTab(concept.id)}
              className={`flex items-center gap-3 p-3.5 sm:p-4 rounded-xl border transition-all text-left cursor-pointer ${
                isActive
                  ? "bg-slate-900 border-cyan-400 shadow-md shadow-cyan-950/50 scale-[1.02]"
                  : "bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  isActive
                    ? "bg-gradient-to-br " + concept.accentColor + " text-white shadow-sm"
                    : "bg-slate-900 text-slate-400"
                }`}
              >
                {getConceptIcon(concept.id)}
              </div>
              <div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                  Pilar {idx + 1}
                </div>
                <div
                  className={`text-sm sm:text-base font-bold ${
                    isActive ? "text-white" : "text-slate-300"
                  }`}
                >
                  {concept.shortName}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Concept Study Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <span className="text-xs font-mono font-bold text-cyan-400 tracking-widest uppercase">
              Konsep Inti
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              {selectedConcept.name}
            </h1>
            <p className="text-sm sm:text-base text-cyan-200/80 italic mt-1">
              &ldquo;{selectedConcept.tagline}&rdquo;
            </p>
          </div>

          <button
            id="btn-start-this-concept-challenge"
            onClick={() => {
              soundManager.playClick();
              onStartChallenge(selectedConcept.id);
            }}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 cursor-pointer shrink-0"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Mainkan Game {selectedConcept.shortName}</span>
          </button>
        </div>

        {/* Definition Box */}
        <div className="mt-6 p-4 sm:p-5 rounded-xl bg-slate-950/70 border border-cyan-900/40">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm mb-2">
            <Lightbulb className="w-4 h-4" />
            <span>Pengertian Sederhana:</span>
          </div>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {selectedConcept.definition}
          </p>
        </div>

        {/* 2-Column Examples Grid: Daily Life vs Computer/SMK */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
          {/* Daily Life Example */}
          <div className="p-5 rounded-xl bg-slate-950/50 border border-slate-800">
            <div className="flex items-center gap-2 text-amber-400 font-bold text-sm mb-3">
              <Coffee className="w-4 h-4" />
              <span>Contoh dalam Kehidupan Sehari-Hari:</span>
            </div>
            <h4 className="text-sm font-semibold text-white mb-2">
              {selectedConcept.realWorldExample.problem}
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 mb-3 font-mono">
              {selectedConcept.realWorldExample.steps.map((s, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-amber-400 font-bold">✓</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-400 border-t border-slate-800/80 pt-2 italic">
              {selectedConcept.realWorldExample.explanation}
            </p>
          </div>

          {/* Computer / SMK Vocational Example */}
          <div className="p-5 rounded-xl bg-slate-950/50 border border-slate-800">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-3">
              <Cpu className="w-4 h-4" />
              <span>Contoh dalam Koding &amp; Komputer SMK:</span>
            </div>
            <h4 className="text-sm font-semibold text-white mb-2">
              {selectedConcept.computerExample.problem}
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 mb-3 font-mono">
              {selectedConcept.computerExample.steps.map((s, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-400 border-t border-slate-800/80 pt-2 italic">
              {selectedConcept.computerExample.explanation}
            </p>
          </div>
        </div>

        {/* Interactive Mini Challenge (Cek Pemahaman Cepat) */}
        {currentQuiz && (
          <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-slate-950 to-cyan-950/30 border border-cyan-500/30">
            <div className="flex items-center gap-2 text-cyan-300 font-bold text-sm sm:text-base mb-3">
              <HelpCircle className="w-5 h-5 text-cyan-400" />
              <span>Mini Challenge: Uji Pemahamanmu!</span>
            </div>

            <p className="text-sm sm:text-base text-white font-medium mb-4 leading-relaxed">
              {currentQuiz.question}
            </p>

            <div className="space-y-2.5">
              {currentQuiz.options.map((opt, idx) => {
                const isSelected = miniQuizAnswer === idx;
                let btnStyle = "bg-slate-900 border-slate-800 text-slate-200 hover:border-cyan-500/50";
                if (showFeedback && isSelected) {
                  btnStyle = opt.isCorrect
                    ? "bg-emerald-950/70 border-emerald-500 text-emerald-200 shadow-md shadow-emerald-950"
                    : "bg-red-950/70 border-red-500 text-red-200";
                }

                return (
                  <button
                    key={idx}
                    id={`btn-mini-quiz-opt-${idx}`}
                    onClick={() => handleSelectQuizOption(idx, opt.isCorrect)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-start gap-3 cursor-pointer ${btnStyle}`}
                  >
                    <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold shrink-0 text-cyan-300">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1">{opt.text}</span>
                    {showFeedback && isSelected && opt.isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback Message */}
            {showFeedback && miniQuizAnswer !== null && (
              <div
                className={`mt-4 p-4 rounded-xl text-xs sm:text-sm leading-relaxed border ${
                  currentQuiz.options[miniQuizAnswer].isCorrect
                    ? "bg-emerald-950/60 border-emerald-500/50 text-emerald-200"
                    : "bg-red-950/60 border-red-500/50 text-red-200"
                }`}
              >
                <div className="font-bold mb-1">
                  {currentQuiz.options[miniQuizAnswer].isCorrect
                    ? "BENAR! 🎯"
                    : "BELUM TEPAT 💡"}
                </div>
                {currentQuiz.options[miniQuizAnswer].explanation}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
