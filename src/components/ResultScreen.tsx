import React, { useEffect } from "react";
import {
  Trophy,
  Award,
  Clock,
  RotateCcw,
  Home,
  ChevronRight,
  Sparkles,
  Share2,
  GraduationCap,
  CheckCircle,
} from "lucide-react";
import confetti from "canvas-confetti";
import { soundManager } from "../utils/audio";

interface ResultScreenProps {
  result: {
    score: number;
    total: number;
    correct: number;
    wrong: number;
    timeSpent: number;
    concept: string;
  };
  playerName: string;
  onPlayAgain: () => void;
  onNavigateHome: () => void;
  onNavigateTeacher: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  playerName,
  onPlayAgain,
  onNavigateHome,
  onNavigateTeacher,
}) => {
  const accuracy = Math.round(
    (result.correct / (result.total || 1)) * 100
  );

  useEffect(() => {
    soundManager.playVictory();
    confetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#06b6d4", "#10b981", "#a855f7", "#eab308"],
    });
  }, []);

  // Compute Rank Title
  let rankTitle = "Computational Novice";
  let rankColor = "text-slate-300";
  let rankBg = "bg-slate-800";
  let feedbackQuote =
    "Terus berlatih memecah masalah dan mengidentifikasi pola untuk menjadi pemikir komputasional yang tangguh!";

  if (accuracy >= 90) {
    rankTitle = "MASTER COMPUTATIONAL THINKER ⭐";
    rankColor = "text-amber-300";
    rankBg = "bg-amber-950/80 border-amber-400";
    feedbackQuote =
      "Luar biasa! Kamu memiliki kemampuan logika, abstraksi, dan pengenalan pola yang sangat tajam!";
  } else if (accuracy >= 70) {
    rankTitle = "LOGIC ARCHITECT 🚀";
    rankColor = "text-cyan-300";
    rankBg = "bg-cyan-950/80 border-cyan-400";
    feedbackQuote =
      "Kerja bagus! Penalaran sistematis dan dekomposisi masalahmu sudah sangat baik.";
  } else {
    rankTitle = "CODE EXPLORER 🔍";
    rankColor = "text-emerald-300";
    rankBg = "bg-emerald-950/80 border-emerald-400";
    feedbackQuote =
      "Awal yang baik! Luangkan waktu di menu 'Belajar Dulu' untuk memperkuat konsep sebelum mencoba lagi.";
  }

  return (
    <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8 text-center min-h-[80vh] flex flex-col justify-center items-center">
      {/* Trophy Glow Icon */}
      <div className="relative mb-4">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-slate-950 shadow-2xl shadow-cyan-500/40 animate-bounce">
          <Trophy className="w-12 h-12 fill-current" />
        </div>
      </div>

      {/* Title & Player */}
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold uppercase mb-2">
        <Sparkles className="w-3.5 h-3.5" />
        <span>Tantangan Selesai</span>
      </div>

      <h1 className="text-2xl sm:text-4xl font-black text-white">
        Selamat, {playerName}!
      </h1>

      {/* Rank Badge */}
      <div
        className={`mt-3 inline-block px-4 py-1.5 rounded-full border text-xs sm:text-sm font-bold font-mono ${rankBg} ${rankColor} shadow-md`}
      >
        Peringkat: {rankTitle}
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 my-6 w-full max-w-lg">
        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
          <div className="text-[11px] font-mono text-slate-400 uppercase">
            Skor Akhir
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white mt-1">
            {result.score} <span className="text-xs text-slate-400">/{result.total}</span>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
          <div className="text-[11px] font-mono text-slate-400 uppercase">
            Akurasi
          </div>
          <div className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono mt-1">
            {accuracy}%
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center">
          <div className="text-[11px] font-mono text-slate-400 uppercase">
            Durasi
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono mt-1">
            {result.timeSpent}s
          </div>
        </div>
      </div>

      {/* Pedagogical Summary Box */}
      <div className="p-4 sm:p-5 rounded-2xl bg-slate-950/80 border border-slate-800 max-w-lg text-left text-xs sm:text-sm text-slate-300 leading-relaxed mb-8">
        <div className="font-bold text-white mb-1 flex items-center gap-1.5">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span>Catatan Evaluasi Guru:</span>
        </div>
        <p>{feedbackQuote}</p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          id="btn-result-play-again"
          onClick={() => {
            soundManager.playClick();
            onPlayAgain();
          }}
          className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 cursor-pointer flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Mainkan Lagi</span>
        </button>

        <button
          id="btn-result-menu"
          onClick={() => {
            soundManager.playClick();
            onNavigateHome();
          }}
          className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-sm transition-all cursor-pointer flex items-center gap-2"
        >
          <Home className="w-4 h-4" />
          <span>Menu Utama</span>
        </button>

        <button
          id="btn-result-teacher"
          onClick={() => {
            soundManager.playClick();
            onNavigateTeacher();
          }}
          className="px-5 py-3 rounded-xl bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-500/40 text-indigo-300 font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-2"
        >
          <GraduationCap className="w-4 h-4" />
          <span>Lihat Rekap Nilai</span>
        </button>
      </div>
    </div>
  );
};
