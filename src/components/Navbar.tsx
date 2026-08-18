import React, { useState, useEffect } from "react";
import {
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Home,
  BookOpen,
  GraduationCap,
  Sparkles,
  Camera,
  Swords,
  User,
  Cpu,
} from "lucide-react";
import { soundManager } from "../utils/audio";
import { storage } from "../utils/storage";

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  playerName: string;
  onUpdatePlayerName: (name: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  playerName,
  onUpdatePlayerName,
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(playerName);

  useEffect(() => {
    setNameInput(playerName);
  }, [playerName]);

  const handleToggleSound = () => {
    const isNowEnabled = soundManager.toggleMute();
    setIsMuted(!isNowEnabled);
    if (isNowEnabled) {
      soundManager.playClick();
    }
  };

  const handleToggleFullscreen = () => {
    soundManager.playClick();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
      setIsFullscreen(false);
    }
  };

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onUpdatePlayerName(nameInput.trim());
      storage.setPlayerName(nameInput.trim());
    }
    setIsEditingName(false);
    soundManager.playClick();
  };

  return (
    <header
      id="main-app-header"
      className="sticky top-0 z-50 flex h-20 w-full items-center justify-between border-b border-cyan-900/50 bg-[#0a0a12] px-4 sm:px-8 shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
    >
      {/* Brand Title & Cyber Logo */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          id="btn-nav-home-logo"
          onClick={() => {
            soundManager.playClick();
            onNavigate("menu");
          }}
          className="flex items-center gap-3 sm:gap-4 text-left group focus:outline-none"
        >
          <div className="h-10 w-10 border-2 border-cyan-500 bg-cyan-500/10 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.4)] group-hover:bg-cyan-500/20 transition-all">
            <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
          </div>
          <div>
            <h1 className="text-base sm:text-xl font-black tracking-widest text-cyan-400 font-mono">
              COMPUTATIONAL THINKING <span className="text-white">CHALLENGE</span>
            </h1>
            <p className="text-[10px] sm:text-xs font-medium tracking-widest text-cyan-600 uppercase hidden md:block">
              Asah Logikamu. Pecahkan Masalah. Jadilah Computational Thinker!
            </p>
          </div>
        </button>
      </div>

      {/* Center Quick Navigation Tabs */}
      <div className="hidden lg:flex items-center gap-1.5 bg-[#050508] border border-slate-800 p-1">
        <button
          id="btn-quick-home"
          onClick={() => {
            soundManager.playClick();
            onNavigate("menu");
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
            currentView === "menu"
              ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/60 shadow-[0_0_10px_rgba(6,182,212,0.2)]"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
          }`}
        >
          <Home className="w-3.5 h-3.5" />
          Beranda
        </button>

        <button
          id="btn-quick-learn"
          onClick={() => {
            soundManager.playClick();
            onNavigate("learn");
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
            currentView === "learn"
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/60 shadow-[0_0_10px_rgba(16,185,129,0.2)]"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Belajar Dulu
        </button>

        <button
          id="btn-quick-camera"
          onClick={() => {
            soundManager.playClick();
            onNavigate("camera-challenge");
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
            currentView === "camera-challenge"
              ? "bg-purple-500/20 text-purple-400 border border-purple-500/60 shadow-[0_0_10px_rgba(168,85,247,0.2)]"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
          }`}
        >
          <Camera className="w-3.5 h-3.5" />
          Kamera Vision
        </button>

        <button
          id="btn-quick-battle"
          onClick={() => {
            soundManager.playClick();
            onNavigate("battle");
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
            currentView === "battle"
              ? "bg-orange-500/20 text-orange-400 border border-orange-500/60 shadow-[0_0_10px_rgba(249,115,22,0.2)]"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
          }`}
        >
          <Swords className="w-3.5 h-3.5" />
          Mode Battle
        </button>

        <button
          id="btn-quick-teacher"
          onClick={() => {
            soundManager.playClick();
            onNavigate("teacher");
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
            currentView === "teacher"
              ? "bg-indigo-500/20 text-indigo-400 border border-indigo-500/60 shadow-[0_0_10px_rgba(99,102,241,0.2)]"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5" />
          Mode Guru
        </button>
      </div>

      {/* Right Controls: Player Status & Tools */}
      <div className="flex items-center gap-4 sm:gap-6">
        {/* Player Status Display */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400">
              Player Status
            </span>
            {isEditingName ? (
              <form onSubmit={handleSaveName} className="flex items-center gap-1 mt-0.5">
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="bg-[#050508] border border-cyan-500 text-cyan-300 text-xs px-2 py-0.5 w-28 focus:outline-none font-mono"
                  autoFocus
                  maxLength={18}
                />
                <button
                  type="submit"
                  className="bg-cyan-500 text-black font-bold text-[10px] px-2 py-0.5 uppercase"
                >
                  OK
                </button>
              </form>
            ) : (
              <button
                onClick={() => setIsEditingName(true)}
                className="font-mono text-xs sm:text-sm text-green-400 hover:underline flex items-center gap-1 uppercase tracking-tight"
                title="Klik untuk ubah nama"
              >
                <span>{playerName}</span>
                <span className="text-[10px] text-cyan-500 font-bold bg-cyan-950/60 border border-cyan-800/40 px-1 py-0.2 rounded ml-1">
                  LVL 10
                </span>
              </button>
            )}
          </div>

          <div className="h-9 w-9 rounded-full border border-slate-700 bg-slate-800 p-0.5 shrink-0 hidden sm:block">
            <div className="h-full w-full rounded-full bg-gradient-to-tr from-purple-600 to-cyan-400 flex items-center justify-center text-[10px] font-black text-white">
              CT
            </div>
          </div>
        </div>

        {/* Audio & IFP Fullscreen Toggle */}
        <div className="flex items-center gap-1.5 border-l border-slate-800 pl-3">
          <button
            id="btn-toggle-sound"
            onClick={handleToggleSound}
            className="w-8 h-8 sm:w-9 sm:h-9 border border-slate-800 hover:border-cyan-500/50 bg-[#050508] text-slate-400 hover:text-cyan-400 flex items-center justify-center transition-colors"
            title={isMuted ? "Aktifkan Suara" : "Matikan Suara"}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-600" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          </button>

          <button
            id="btn-toggle-fullscreen"
            onClick={handleToggleFullscreen}
            className="w-8 h-8 sm:w-9 sm:h-9 border border-slate-800 hover:border-emerald-500/50 bg-[#050508] text-slate-400 hover:text-emerald-400 flex items-center justify-center transition-colors"
            title="Layar Penuh (IFP / Proyektor)"
          >
            {isFullscreen ? <Minimize className="w-4 h-4 text-emerald-400" /> : <Maximize className="w-4 h-4 text-slate-400" />}
          </button>
        </div>
      </div>
    </header>
  );
};
