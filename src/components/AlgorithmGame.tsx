import React, { useState, useEffect } from "react";
import {
  Workflow,
  ArrowLeft,
  CheckCircle2,
  Heart,
  ChevronRight,
  HelpCircle,
  Play,
  ArrowUp,
  ArrowDown,
  RotateCcw,
  Sparkles,
  Check,
  Flame,
} from "lucide-react";
import confetti from "canvas-confetti";
import { ALGORITHM_QUESTIONS } from "../data/questions";
import { AlgorithmQuestion } from "../types";
import { soundManager } from "../utils/audio";

interface AlgorithmGameProps {
  onBack: () => void;
  onGameComplete: (result: {
    score: number;
    total: number;
    correct: number;
    wrong: number;
    timeSpent: number;
    concept: "algorithm";
  }) => void;
}

interface StepItem {
  id: string;
  text: string;
  isDistractor?: boolean;
  originalIndex?: number;
}

export const AlgorithmGame: React.FC<AlgorithmGameProps> = ({
  onBack,
  onGameComplete,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [currentSteps, setCurrentSteps] = useState<StepItem[]>([]);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [startTime] = useState(Date.now());
  const [isChecked, setIsChecked] = useState(false);
  const [simulatingIndex, setSimulatingIndex] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    title: string;
    message: string;
  } | null>(null);

  const question: AlgorithmQuestion =
    ALGORITHM_QUESTIONS[currentQuestionIndex] || ALGORITHM_QUESTIONS[0];

  // Initialize and shuffle steps for the current question
  useEffect(() => {
    const rawSteps: StepItem[] = question.correctSteps.map((s, idx) => ({
      id: s.id,
      text: s.text,
      isDistractor: false,
      originalIndex: idx,
    }));

    // Shuffle steps deterministically
    const shuffled = [...rawSteps].sort(() => Math.random() - 0.5);
    setCurrentSteps(shuffled);
    setIsChecked(false);
    setFeedback(null);
    setSimulatingIndex(null);
  }, [currentQuestionIndex]);

  const handleMoveUp = (index: number) => {
    if (isChecked || index === 0) return;
    soundManager.playClick();
    const newSteps = [...currentSteps];
    const temp = newSteps[index];
    newSteps[index] = newSteps[index - 1];
    newSteps[index - 1] = temp;
    setCurrentSteps(newSteps);
  };

  const handleMoveDown = (index: number) => {
    if (isChecked || index === currentSteps.length - 1) return;
    soundManager.playClick();
    const newSteps = [...currentSteps];
    const temp = newSteps[index];
    newSteps[index] = newSteps[index + 1];
    newSteps[index + 1] = temp;
    setCurrentSteps(newSteps);
  };

  const handleCheckAlgorithm = async () => {
    soundManager.playClick();
    setIsChecked(true);

    // Simulate step by step execution
    for (let i = 0; i < currentSteps.length; i++) {
      setSimulatingIndex(i);
      soundManager.playClick();
      await new Promise((r) => setTimeout(r, 260));
    }
    setSimulatingIndex(null);

    // Check if the order matches question.correctSteps
    const isOrderCorrect = currentSteps.every(
      (step, idx) => step.id === question.correctSteps[idx]?.id
    );

    if (isOrderCorrect) {
      soundManager.playCorrect();
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.7 },
        colors: ["#a855f7", "#3b82f6", "#10b981"],
      });
      setScore((prev) => prev + 1);
      setCorrectCount((prev) => prev + 1);
      setFeedback({
        isCorrect: true,
        title: "EKSEKUSI SUKSES! ALGORITMA TEPAT! 🎯",
        message:
          "Semua instruksi tersusun logis dan berurutan dengan benar. " +
          question.explanation,
      });
    } else {
      soundManager.playIncorrect();
      setLives((prev) => prev - 1);
      setWrongCount((prev) => prev + 1);
      setFeedback({
        isCorrect: false,
        title: "EKSEKUSI GAGAL (LOGICAL ERROR) 💡",
        message:
          "Urutan langkah algoritma belum tepat. Komputer tidak dapat mengeksekusi instruksi jika urutan sebab-akibat terbalik. " +
          question.explanation,
      });
    }
  };

  const handleNextQuestion = () => {
    soundManager.playClick();
    if (lives <= 1 && feedback && !feedback.isCorrect) {
      finishGame();
      return;
    }

    if (currentQuestionIndex + 1 < ALGORITHM_QUESTIONS.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    onGameComplete({
      score,
      total: ALGORITHM_QUESTIONS.length,
      correct: correctCount,
      wrong: wrongCount,
      timeSpent,
      concept: "algorithm",
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Top Bar Navigation & Stats */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <button
          id="btn-alg-back"
          onClick={() => {
            soundManager.playClick();
            onBack();
          }}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-purple-400" />
          <span>Keluar</span>
        </button>

        <div className="flex items-center gap-2 bg-slate-900/90 border border-purple-500/30 px-3.5 py-1.5 rounded-full text-xs font-mono text-purple-300">
          <Workflow className="w-4 h-4 text-purple-400" />
          <span>
            Tantangan {currentQuestionIndex + 1} / {ALGORITHM_QUESTIONS.length}
          </span>
        </div>

        {/* Lives & Score */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-slate-900/80 border border-red-900/40 px-3 py-1.5 rounded-xl">
            {Array.from({ length: 3 }).map((_, i) => (
              <Heart
                key={i}
                className={`w-4 h-4 transition-all ${
                  i < lives
                    ? "text-red-500 fill-red-500 animate-pulse"
                    : "text-slate-700"
                }`}
              />
            ))}
          </div>

          <div className="bg-slate-900/80 border border-purple-800/50 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-white font-mono">
            Skor: <span className="text-purple-400">{score}</span>
          </div>
        </div>
      </div>

      {/* Main Algorithm Challenge Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-purple-950/80 border border-purple-500/40 text-purple-300">
            Pilar Algoritma
          </span>
          <span className="text-xs font-mono text-slate-400">
            Tingkat:{" "}
            <strong className="text-purple-400 uppercase">
              {question.difficulty}
            </strong>
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white">
          {question.title}
        </h2>

        <p className="mt-2 text-sm sm:text-base text-slate-300 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 leading-relaxed">
          {question.scenario}
        </p>

        {/* Reordering Instructions for IFP touchscreen */}
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-purple-300">
            <HelpCircle className="w-4 h-4 text-purple-400" />
            <span>
              Gunakan tombol panah Naik (▲) dan Turun (▼) untuk menyusun urutan langkah yang benar dari awal ke akhir:
            </span>
          </div>
        </div>

        {/* Algorithm Steps List (Reorderable) */}
        <div className="space-y-2.5 mt-4">
          {currentSteps.map((step, idx) => {
            const isSimulating = simulatingIndex === idx;
            const isCorrectPosition =
              isChecked && step.id === question.correctSteps[idx]?.id;
            const isWrongPosition =
              isChecked && step.id !== question.correctSteps[idx]?.id;

            let cardStyle = "bg-slate-950/80 border-slate-800 text-slate-200";

            if (isSimulating) {
              cardStyle =
                "bg-purple-900/60 border-purple-400 text-white ring-2 ring-purple-400 scale-[1.02] shadow-lg shadow-purple-950";
            } else if (isCorrectPosition) {
              cardStyle =
                "bg-emerald-950/60 border-emerald-500 text-emerald-200";
            } else if (isWrongPosition) {
              cardStyle = "bg-red-950/60 border-red-500 text-red-200";
            }

            return (
              <div
                key={step.id}
                id={`step-item-${step.id}`}
                className={`p-3.5 sm:p-4 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-center justify-between gap-3 ${cardStyle}`}
              >
                <div className="flex items-center gap-3 flex-1">
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold font-mono shrink-0 ${
                      isChecked
                        ? isCorrectPosition
                          ? "bg-emerald-500 text-slate-950"
                          : "bg-red-500 text-white"
                        : "bg-slate-900 border border-slate-700 text-purple-300"
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step.text}</span>
                </div>

                {/* Up and Down Action Buttons (Optimized for Touchscreen IFP) */}
                {!isChecked && (
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => handleMoveUp(idx)}
                      disabled={idx === 0}
                      className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-purple-950/80 border border-slate-700 hover:border-purple-500/50 text-slate-300 hover:text-purple-300 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer"
                      title="Geser ke atas"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleMoveDown(idx)}
                      disabled={idx === currentSteps.length - 1}
                      className="w-9 h-9 rounded-lg bg-slate-900 hover:bg-purple-950/80 border border-slate-700 hover:border-purple-500/50 text-slate-300 hover:text-purple-300 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer"
                      title="Geser ke bawah"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Buttons & Feedback */}
        <div className="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          {!isChecked ? (
            <button
              id="btn-alg-check"
              onClick={handleCheckAlgorithm}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-bold text-sm sm:text-base shadow-lg shadow-purple-500/25 transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>JALANKAN ALGORITMA</span>
            </button>
          ) : (
            <button
              id="btn-alg-next"
              onClick={handleNextQuestion}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>
                {currentQuestionIndex + 1 < ALGORITHM_QUESTIONS.length && lives > 0
                  ? "Tantangan Berikutnya"
                  : "Lihat Hasil Akhir"}
              </span>
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          <div className="text-xs text-slate-400 italic">
            Tips: Algoritma harus terurut secara kronologis dan tidak memiliki ambiguitas langkah.
          </div>
        </div>

        {/* Feedback Display */}
        {feedback && (
          <div
            className={`mt-5 p-4 sm:p-5 rounded-xl border text-xs sm:text-sm leading-relaxed ${
              feedback.isCorrect
                ? "bg-emerald-950/70 border-emerald-500/60 text-emerald-200"
                : "bg-red-950/70 border-red-500/60 text-red-200"
            }`}
          >
            <div className="font-bold text-sm sm:text-base mb-1">
              {feedback.title}
            </div>
            <p>{feedback.message}</p>
          </div>
        )}
      </div>
    </div>
  );
};
