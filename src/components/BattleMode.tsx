import React, { useState, useEffect } from "react";
import {
  Swords,
  ArrowLeft,
  Trophy,
  Flame,
  Zap,
  RotateCcw,
  Sparkles,
  Shield,
  HelpCircle,
  Crown,
} from "lucide-react";
import confetti from "canvas-confetti";
import { BATTLE_QUESTIONS } from "../data/questions";
import { BattleQuestion } from "../types";
import { soundManager } from "../utils/audio";

interface BattleModeProps {
  onBack: () => void;
}

export const BattleMode: React.FC<BattleModeProps> = ({ onBack }) => {
  const [currentRound, setCurrentRound] = useState(0);
  const [p1Score, setP1Score] = useState(0);
  const [p2Score, setP2Score] = useState(0);
  const [p1Name, setP1Name] = useState("Pemain 1 (Cyber Blue)");
  const [p2Name, setP2Name] = useState("Pemain 2 (Cyber Red)");
  const [p1Locked, setP1Locked] = useState(false);
  const [p2Locked, setP2Locked] = useState(false);
  const [roundWinner, setRoundWinner] = useState<string | null>(null);
  const [isGameOver, setIsGameOver] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isGameStarted, setIsGameStarted] = useState(false);

  const question: BattleQuestion =
    BATTLE_QUESTIONS[currentRound] || BATTLE_QUESTIONS[0];

  // Round Timer
  useEffect(() => {
    if (!isGameStarted || isGameOver || roundWinner) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeOut();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isGameStarted, isGameOver, roundWinner, currentRound]);

  const handleTimeOut = () => {
    soundManager.playIncorrect();
    setRoundWinner("Waktu Habis! Tidak ada skor di ronde ini.");
    setTimeout(() => {
      nextRound();
    }, 2000);
  };

  const handlePlayerAnswer = (player: 1 | 2, optionId: string) => {
    if (roundWinner || isGameOver) return;
    if (player === 1 && p1Locked) return;
    if (player === 2 && p2Locked) return;

    soundManager.playClick();
    const chosen = question.options.find((o) => o.id === optionId);

    if (chosen?.isCorrect) {
      soundManager.playCorrect();
      if (player === 1) {
        setP1Score((s) => s + 1);
        setRoundWinner(`${p1Name} Menjawab Benar! (+1 Poin)`);
      } else {
        setP2Score((s) => s + 1);
        setRoundWinner(`${p2Name} Menjawab Benar! (+1 Poin)`);
      }

      setTimeout(() => {
        nextRound();
      }, 1800);
    } else {
      soundManager.playIncorrect();
      // Lock out the wrong player for this round
      if (player === 1) {
        setP1Locked(true);
      } else {
        setP2Locked(true);
      }

      // If both locked, advance round
      if ((player === 1 && p2Locked) || (player === 2 && p1Locked)) {
        setRoundWinner("Kedua pemain salah!");
        setTimeout(() => {
          nextRound();
        }, 1500);
      }
    }
  };

  const nextRound = () => {
    setP1Locked(false);
    setP2Locked(false);
    setRoundWinner(null);
    setTimeLeft(15);

    if (currentRound + 1 < BATTLE_QUESTIONS.length) {
      setCurrentRound((r) => r + 1);
    } else {
      setIsGameOver(true);
      soundManager.playVictory();
      confetti({
        particleCount: 80,
        spread: 90,
        origin: { y: 0.6 },
        colors: ["#3b82f6", "#ef4444", "#eab308", "#10b981"],
      });
    }
  };

  const handleRestartBattle = () => {
    soundManager.playClick();
    setCurrentRound(0);
    setP1Score(0);
    setP2Score(0);
    setP1Locked(false);
    setP2Locked(false);
    setRoundWinner(null);
    setIsGameOver(false);
    setTimeLeft(15);
  };

  // Start Screen for Battle Mode
  if (!isGameStarted) {
    return (
      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 text-center min-h-[80vh] flex flex-col justify-center items-center">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-500 to-red-600 flex items-center justify-center text-white shadow-xl shadow-red-500/30 mb-6 animate-bounce">
          <Swords className="w-10 h-10" />
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-mono uppercase">
          MODE BATTLE <span className="text-amber-400">2 PEMAIN</span>
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-300 max-w-xl">
          Kompetisi adu cepat logika berpikir komputasional di satu layar IFP / komputer!
        </p>

        {/* Player Name Form */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 w-full max-w-lg">
          <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/50 text-left">
            <label className="text-xs font-mono font-bold text-cyan-400 uppercase">
              Pemain 1 (Sisi Kiri)
            </label>
            <input
              type="text"
              value={p1Name}
              onChange={(e) => setP1Name(e.target.value)}
              className="mt-1 w-full bg-slate-900 border border-cyan-600/60 rounded-xl px-3 py-2 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
          </div>

          <div className="p-4 rounded-2xl bg-red-950/40 border border-red-500/50 text-left">
            <label className="text-xs font-mono font-bold text-red-400 uppercase">
              Pemain 2 (Sisi Kanan)
            </label>
            <input
              type="text"
              value={p2Name}
              onChange={(e) => setP2Name(e.target.value)}
              className="mt-1 w-full bg-slate-900 border border-red-600/60 rounded-xl px-3 py-2 text-white font-bold text-sm focus:outline-none focus:ring-2 focus:ring-red-400"
            />
          </div>
        </div>

        <div className="mt-8 flex items-center gap-4">
          <button
            onClick={() => {
              soundManager.playClick();
              onBack();
            }}
            className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 font-bold hover:bg-slate-800 cursor-pointer"
          >
            Kembali
          </button>
          <button
            id="btn-start-battle"
            onClick={() => {
              soundManager.playClick();
              setIsGameStarted(true);
            }}
            className="px-10 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-red-500 to-pink-500 hover:from-amber-400 hover:to-pink-400 text-slate-950 font-black text-base shadow-xl shadow-red-500/30 transition-all hover:scale-105 cursor-pointer flex items-center gap-2"
          >
            <Zap className="w-5 h-5 fill-current" />
            <span>MULAI BATTLE SEKARANG!</span>
          </button>
        </div>
      </div>
    );
  }

  // Game Over Screen
  if (isGameOver) {
    const winner =
      p1Score > p2Score
        ? p1Name
        : p2Score > p1Score
        ? p2Name
        : "Pertandingan Seri (Imbang)!";

    return (
      <div className="max-w-3xl mx-auto p-6 text-center min-h-[75vh] flex flex-col justify-center items-center">
        <div className="w-24 h-24 rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-amber-400 mb-6 shadow-xl shadow-amber-500/20 animate-pulse">
          <Crown className="w-12 h-12" />
        </div>

        <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
          Pertandingan Selesai
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white mt-1">
          {winner}
        </h1>

        <div className="flex items-center justify-center gap-8 my-8">
          <div className="p-6 rounded-2xl bg-cyan-950/60 border border-cyan-500 text-center min-w-[140px]">
            <div className="text-xs font-mono text-cyan-300 font-bold uppercase">
              {p1Name}
            </div>
            <div className="text-4xl font-black text-white mt-2">{p1Score}</div>
          </div>

          <div className="text-2xl font-black text-amber-400 font-mono">VS</div>

          <div className="p-6 rounded-2xl bg-red-950/60 border border-red-500 text-center min-w-[140px]">
            <div className="text-xs font-mono text-red-300 font-bold uppercase">
              {p2Name}
            </div>
            <div className="text-4xl font-black text-white mt-2">{p2Score}</div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              soundManager.playClick();
              onBack();
            }}
            className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 font-bold hover:bg-slate-800 cursor-pointer"
          >
            Menu Utama
          </button>
          <button
            onClick={handleRestartBattle}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-red-500 text-slate-950 font-extrabold text-sm sm:text-base shadow-lg hover:scale-105 transition-all cursor-pointer flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tanding Ulang (Rematch)</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Top Header: Scoreboard & Round Timer */}
      <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-slate-800">
        <button
          onClick={() => {
            soundManager.playClick();
            onBack();
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs font-semibold text-slate-300"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Keluar</span>
        </button>

        {/* Center Round and Timer */}
        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300 font-bold">
            Ronde {currentRound + 1} / {BATTLE_QUESTIONS.length}
          </div>
          <div
            className={`px-3 py-1 rounded-full text-xs font-mono font-bold flex items-center gap-1 ${
              timeLeft <= 5
                ? "bg-red-950 border border-red-500 text-red-300 animate-ping"
                : "bg-slate-900 border border-amber-500/40 text-amber-300"
            }`}
          >
            <span>⏱️ {timeLeft}s</span>
          </div>
        </div>

        <div className="text-xs font-mono text-slate-400">
          Konsep: <strong className="text-amber-400 uppercase">{question.concept}</strong>
        </div>
      </div>

      {/* Main Split Screen Battle Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Side: Player 1 Controls (4 Cols) */}
        <div className="lg:col-span-4 p-4 rounded-2xl bg-gradient-to-b from-cyan-950/40 to-slate-950 border-2 border-cyan-500/60 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-cyan-900/50">
              <span className="font-bold text-sm text-cyan-300 font-mono truncate">
                {p1Name}
              </span>
              <span className="text-2xl font-black text-cyan-400 font-mono">
                {p1Score}
              </span>
            </div>

            {p1Locked ? (
              <div className="mt-8 p-4 rounded-xl bg-red-950/70 border border-red-500 text-center text-red-200 text-xs font-bold">
                ⚠️ Salah pilih! Terkunci di ronde ini.
              </div>
            ) : (
              <div className="space-y-2 mt-4">
                <div className="text-[11px] text-cyan-400/80 font-bold uppercase tracking-wider">
                  Pilihan Pemain 1:
                </div>
                {question.options.map((opt, idx) => (
                  <button
                    key={opt.id}
                    id={`btn-p1-opt-${opt.id}`}
                    onClick={() => handlePlayerAnswer(1, opt.id)}
                    disabled={!!roundWinner}
                    className="w-full text-left p-3 rounded-xl bg-slate-900/90 border border-cyan-600/40 hover:border-cyan-400 hover:bg-cyan-950/60 text-xs text-white font-medium transition-all active:scale-95 cursor-pointer disabled:opacity-50"
                  >
                    <span className="font-bold text-cyan-400 mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt.text}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="text-[10px] text-cyan-500/60 font-mono mt-4 text-center">
            Sentuh jawaban tercepat untuk mencetak poin
          </div>
        </div>

        {/* Center: Live Question Card (4 Cols) */}
        <div className="lg:col-span-4 p-5 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col justify-between text-center">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/50 text-amber-300 text-xs font-bold mb-3">
              <Zap className="w-3.5 h-3.5" />
              <span>Adu Cepat Logika</span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
              {question.question}
            </h3>

            {roundWinner && (
              <div className="mt-4 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500 text-emerald-200 text-xs font-bold animate-bounce">
                🎉 {roundWinner}
              </div>
            )}
          </div>

          <div className="mt-6 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400">
            💡 Jawaban benar pertama memenangkan ronde ini.
          </div>
        </div>

        {/* Right Side: Player 2 Controls (4 Cols) */}
        <div className="lg:col-span-4 p-4 rounded-2xl bg-gradient-to-b from-red-950/40 to-slate-950 border-2 border-red-500/60 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-red-900/50">
              <span className="font-bold text-sm text-red-300 font-mono truncate">
                {p2Name}
              </span>
              <span className="text-2xl font-black text-red-400 font-mono">
                {p2Score}
              </span>
            </div>

            {p2Locked ? (
              <div className="mt-8 p-4 rounded-xl bg-red-950/70 border border-red-500 text-center text-red-200 text-xs font-bold">
                ⚠️ Salah pilih! Terkunci di ronde ini.
              </div>
            ) : (
              <div className="space-y-2 mt-4">
                <div className="text-[11px] text-red-400/80 font-bold uppercase tracking-wider">
                  Pilihan Pemain 2:
                </div>
                {question.options.map((opt, idx) => (
                  <button
                    key={opt.id}
                    id={`btn-p2-opt-${opt.id}`}
                    onClick={() => handlePlayerAnswer(2, opt.id)}
                    disabled={!!roundWinner}
                    className="w-full text-left p-3 rounded-xl bg-slate-900/90 border border-red-600/40 hover:border-red-400 hover:bg-red-950/60 text-xs text-white font-medium transition-all active:scale-95 cursor-pointer disabled:opacity-50"
                  >
                    <span className="font-bold text-red-400 mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt.text}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="text-[10px] text-red-500/60 font-mono mt-4 text-center">
            Sentuh jawaban tercepat untuk mencetak poin
          </div>
        </div>
      </div>
    </div>
  );
};
