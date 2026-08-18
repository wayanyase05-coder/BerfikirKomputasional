import React from "react";
import {
  Boxes,
  Sparkles,
  Filter,
  Workflow,
  Swords,
  BookOpen,
  Camera,
  GraduationCap,
  ChevronRight,
  ShieldCheck,
  Cpu,
  Flame,
  Scan,
} from "lucide-react";
import { soundManager } from "../utils/audio";

interface MainMenuProps {
  onSelectGame: (gameMode: string) => void;
  playerName: string;
}

export const MainMenu: React.FC<MainMenuProps> = ({ onSelectGame, playerName }) => {
  const handleCardClick = (mode: string) => {
    soundManager.playClick();
    onSelectGame(mode);
  };

  return (
    <div className="flex-1 w-full max-w-7xl mx-auto flex flex-col justify-between p-4 sm:p-6 lg:p-8">
      {/* Main Dual-Column Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch flex-1">
        {/* Left Column (5 Cols): 4 Core CT Pillars with Elegant Dark Left Accent Borders */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3.5">
          <div className="text-[11px] font-mono font-bold tracking-widest text-cyan-400 uppercase flex items-center gap-2 mb-1">
            <span className="h-1.5 w-1.5 bg-cyan-400 rounded-full animate-ping" />
            <span>Pilih Pilar Berpikir Komputasional</span>
          </div>

          {/* 01. DEKOMPOSISI */}
          <button
            id="card-game-decomposition"
            onClick={() => handleCardClick("decomposition")}
            className="group flex flex-col justify-center text-left border-l-4 border-cyan-500 bg-slate-900/50 hover:bg-cyan-500/10 p-5 sm:p-6 transition-all border border-slate-800/80 hover:border-cyan-500/50 cursor-pointer shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-2xl font-black text-cyan-500 opacity-60 group-hover:opacity-100 transition-opacity">
                  01
                </span>
                <h2 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white group-hover:text-cyan-300">
                  Dekomposisi
                </h2>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
            </div>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
              Pecahkan masalah besar menjadi beberapa bagian kecil agar mudah dikelola dan diselesaikan.
            </p>
          </button>

          {/* 02. CARI POLA */}
          <button
            id="card-game-pattern"
            onClick={() => handleCardClick("pattern")}
            className="group flex flex-col justify-center text-left border-l-4 border-purple-500 bg-slate-900/50 hover:bg-purple-500/10 p-5 sm:p-6 transition-all border border-slate-800/80 hover:border-purple-500/50 cursor-pointer shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-2xl font-black text-purple-500 opacity-60 group-hover:opacity-100 transition-opacity">
                  02
                </span>
                <h2 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white group-hover:text-purple-300">
                  Cari Pola
                </h2>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
              Temukan kesamaan, urutan berulang, atau tren tersembunyi dari informasi hardware &amp; koding.
            </p>
          </button>

          {/* 03. ABSTRAKSI */}
          <button
            id="card-game-abstraction"
            onClick={() => handleCardClick("abstraction")}
            className="group flex flex-col justify-center text-left border-l-4 border-pink-500 bg-slate-900/50 hover:bg-pink-500/10 p-5 sm:p-6 transition-all border border-slate-800/80 hover:border-pink-500/50 cursor-pointer shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-2xl font-black text-pink-500 opacity-60 group-hover:opacity-100 transition-opacity">
                  03
                </span>
                <h2 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white group-hover:text-pink-300">
                  Abstraksi
                </h2>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-pink-400 group-hover:translate-x-1 transition-all" />
            </div>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
              Pilih informasi penting sesuai target dan abaikan detail yang tidak diperlukan (distraksi).
            </p>
          </button>

          {/* 04. SUSUN ALGORITMA */}
          <button
            id="card-game-algorithm"
            onClick={() => handleCardClick("algorithm")}
            className="group flex flex-col justify-center text-left border-l-4 border-green-500 bg-slate-900/50 hover:bg-green-500/10 p-5 sm:p-6 transition-all border border-slate-800/80 hover:border-green-500/50 cursor-pointer shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="font-mono text-2xl font-black text-green-500 opacity-60 group-hover:opacity-100 transition-opacity">
                  04
                </span>
                <h2 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white group-hover:text-green-300">
                  Susun Algoritma
                </h2>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-500 group-hover:text-green-400 group-hover:translate-x-1 transition-all" />
            </div>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 font-normal leading-relaxed">
              Urutkan langkah-langkah logis dan terstruktur untuk mengeksekusi solusi sistematis.
            </p>
          </button>
        </div>

        {/* Right Column (7 Cols): Live Vision Scanner Card & Secondary Feature Grid */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          {/* Live Scanner: Reality Check Banner Card */}
          <div className="relative flex-1 overflow-hidden border border-slate-800 bg-[#0a0a12] p-6 sm:p-7 flex flex-col justify-between shadow-2xl">
            {/* Header of Scanner */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 animate-pulse rounded-full bg-red-500" />
                <span className="text-xs sm:text-sm font-bold tracking-widest text-slate-300 uppercase font-mono">
                  LIVE SCANNER: REALITY CHECK
                </span>
              </div>
              <div className="rounded bg-cyan-900/40 px-3 py-1 text-[10px] font-bold text-cyan-400 border border-cyan-800/50 uppercase font-mono">
                AI Vision Ready
              </div>
            </div>

            {/* Viewfinder Center Mockup */}
            <div className="flex flex-1 min-h-[220px] items-center justify-center border border-slate-800 bg-black/90 p-4 shadow-inner">
              <div className="relative h-full w-full max-w-[480px] max-h-[200px] border border-cyan-500/30 flex flex-col items-center justify-center p-4">
                {/* 4 Corner Crosshairs */}
                <div className="absolute top-0 left-0 h-6 w-6 border-t-2 border-l-2 border-cyan-500" />
                <div className="absolute top-0 right-0 h-6 w-6 border-t-2 border-r-2 border-cyan-500" />
                <div className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-cyan-500" />
                <div className="absolute bottom-0 right-0 h-6 w-6 border-b-2 border-r-2 border-cyan-500" />

                <Camera className="h-12 w-12 text-cyan-400 mb-2 opacity-80 animate-pulse" />
                <p className="text-center text-xs sm:text-sm text-slate-300 font-mono tracking-tight max-w-sm">
                  Tunjukkan benda nyata di sekitarmu yang merepresentasikan konsep berpikir komputasional!
                </p>
              </div>
            </div>

            {/* Buttons Row */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                id="btn-scan-start-challenge"
                onClick={() => handleCardClick("camera-challenge")}
                className="border border-cyan-500 bg-cyan-500/20 py-3.5 px-4 text-xs sm:text-sm font-bold uppercase tracking-widest text-cyan-300 hover:bg-cyan-500 hover:text-black transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.3)]"
              >
                <Scan className="w-4 h-4" />
                <span>Buktikan Lewat Kamera</span>
              </button>

              <button
                id="btn-button-mode"
                onClick={() => handleCardClick("decomposition")}
                className="border border-slate-700 bg-slate-800/50 py-3.5 px-4 text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-300 hover:bg-slate-700 transition-all cursor-pointer text-center"
              >
                Mode Tombol / Kuis
              </button>
            </div>
          </div>

          {/* Bottom 2 Secondary Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Mode Battle */}
            <div
              id="card-mode-battle"
              onClick={() => handleCardClick("battle")}
              className="flex cursor-pointer items-center gap-4 rounded-none bg-gradient-to-r from-orange-600/20 to-transparent p-5 border border-orange-500/30 group hover:border-orange-500 transition-all"
            >
              <div className="flex h-12 w-12 items-center justify-center border-2 border-orange-500 text-orange-500 font-black text-lg group-hover:bg-orange-500 group-hover:text-black transition-all shrink-0">
                VS
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold uppercase tracking-widest text-orange-400 group-hover:text-orange-300">
                  Mode Battle
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Tantang temanmu dalam duel adu cepat logika 2 pemain!
                </p>
              </div>
            </div>

            {/* Belajar Dulu */}
            <div
              id="card-learn-guide"
              onClick={() => handleCardClick("learn")}
              className="flex cursor-pointer items-center gap-4 rounded-none bg-gradient-to-r from-emerald-600/20 to-transparent p-5 border border-emerald-500/30 group hover:border-emerald-500 transition-all"
            >
              <div className="flex h-12 w-12 items-center justify-center border-2 border-emerald-500 text-emerald-500 font-black text-2xl group-hover:bg-emerald-500 group-hover:text-black transition-all shrink-0">
                ?
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold uppercase tracking-widest text-emerald-400 group-hover:text-emerald-300">
                  Belajar Dulu
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Panduan konsep berpikir komputasional &amp; contoh SMK.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
