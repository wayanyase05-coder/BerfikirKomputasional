import React, { useState } from "react";
import {
  Sparkles,
  ArrowLeft,
  CheckCircle2,
  Heart,
  ChevronRight,
  HelpCircle,
  Cpu,
  Layers,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import confetti from "canvas-confetti";
import { PATTERN_QUESTIONS } from "../data/questions";
import { PatternQuestion, DifficultyLevel } from "../types";
import { soundManager } from "../utils/audio";

interface PatternGameProps {
  onBack: () => void;
  onGameComplete: (result: {
    score: number;
    total: number;
    correct: number;
    wrong: number;
    timeSpent: number;
    concept: "pattern";
  }) => void;
}

export const PatternGame: React.FC<PatternGameProps> = ({
  onBack,
  onGameComplete,
}) => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel | "all">("all");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [startTime] = useState(Date.now());
  const [isChecked, setIsChecked] = useState(false);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    title: string;
    message: string;
    rule: string;
  } | null>(null);

  const filteredQuestions =
    selectedDifficulty === "all"
      ? PATTERN_QUESTIONS
      : PATTERN_QUESTIONS.filter((q) => q.difficulty === selectedDifficulty);

  const question: PatternQuestion =
    filteredQuestions[currentQuestionIndex] || PATTERN_QUESTIONS[0];

  const handleSelectOption = (optionId: string) => {
    if (isChecked) return;
    soundManager.playClick();
    setSelectedOptionId(optionId);
  };

  const handleCheckAnswer = () => {
    if (!selectedOptionId) return;

    soundManager.playClick();
    setIsChecked(true);

    const chosenOption = question.options.find((o) => o.id === selectedOptionId);
    const isCorrect = chosenOption?.isCorrect ?? false;

    if (isCorrect) {
      soundManager.playCorrect();
      confetti({
        particleCount: 45,
        spread: 70,
        origin: { y: 0.7 },
        colors: ["#10b981", "#06b6d4", "#a855f7"],
      });
      setScore((prev) => prev + 1);
      setCorrectCount((prev) => prev + 1);
      setFeedback({
        isCorrect: true,
        title: "BENAR! POLA DITEMUKAN! 🎯",
        message: chosenOption?.explanation || question.explanation,
        rule: question.patternRule,
      });
    } else {
      soundManager.playIncorrect();
      setLives((prev) => prev - 1);
      setWrongCount((prev) => prev + 1);
      setFeedback({
        isCorrect: false,
        title: "BELUM TEPAT 💡",
        message:
          (chosenOption?.explanation || "Pilihan tersebut tidak sesuai dengan keteraturan pola.") +
          " " +
          question.explanation,
        rule: question.patternRule,
      });
    }
  };

  const handleNextQuestion = () => {
    soundManager.playClick();
    setIsChecked(false);
    setFeedback(null);
    setSelectedOptionId(null);

    if (lives <= 1 && feedback && !feedback.isCorrect) {
      finishGame();
      return;
    }

    if (currentQuestionIndex + 1 < filteredQuestions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    onGameComplete({
      score,
      total: filteredQuestions.length,
      correct: correctCount,
      wrong: wrongCount,
      timeSpent,
      concept: "pattern",
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Top Bar Navigation & Stats */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <button
          id="btn-pattern-back"
          onClick={() => {
            soundManager.playClick();
            onBack();
          }}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-emerald-400" />
          <span>Keluar</span>
        </button>

        {/* Level Filters */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
          <button
            onClick={() => {
              setSelectedDifficulty("all");
              setCurrentQuestionIndex(0);
              setIsChecked(false);
              setSelectedOptionId(null);
            }}
            className={`px-3 py-1 rounded-lg font-medium transition-all ${
              selectedDifficulty === "all"
                ? "bg-emerald-500 text-slate-950 font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Semua Level
          </button>
          <button
            onClick={() => {
              setSelectedDifficulty("beginner");
              setCurrentQuestionIndex(0);
              setIsChecked(false);
              setSelectedOptionId(null);
            }}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              selectedDifficulty === "beginner"
                ? "bg-emerald-500 text-slate-950 font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Lvl 1 (Dasar)
          </button>
          <button
            onClick={() => {
              setSelectedDifficulty("intermediate");
              setCurrentQuestionIndex(0);
              setIsChecked(false);
              setSelectedOptionId(null);
            }}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              selectedDifficulty === "intermediate"
                ? "bg-emerald-500 text-slate-950 font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Lvl 2 (Kombinasi)
          </button>
          <button
            onClick={() => {
              setSelectedDifficulty("expert");
              setCurrentQuestionIndex(0);
              setIsChecked(false);
              setSelectedOptionId(null);
            }}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              selectedDifficulty === "expert"
                ? "bg-emerald-500 text-slate-950 font-bold"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Lvl 3 (Ahli)
          </button>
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

          <div className="bg-slate-900/80 border border-emerald-800/50 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-white font-mono">
            Skor: <span className="text-emerald-400">{score}</span>
          </div>
        </div>
      </div>

      {/* Main Pattern Challenge Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-300">
            Kategori: {question.category.toUpperCase()}
          </span>
          <span className="text-xs font-mono text-slate-400">
            Soal {currentQuestionIndex + 1} dari {filteredQuestions.length} (
            <span className="text-emerald-400 font-bold uppercase">
              {question.difficulty}
            </span>
            )
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white">
          {question.title}
        </h2>

        {/* Visual Sequence Chain (High contrast for IFP) */}
        <div className="mt-6 p-4 sm:p-6 rounded-2xl bg-slate-950/90 border border-emerald-900/40 overflow-x-auto">
          <div className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest mb-3">
            Urutan Pola:
          </div>

          <div className="flex items-center gap-2 sm:gap-3 min-w-max pb-2">
            {question.sequence.map((item, idx) => {
              const isTarget = item.label === "?";
              return (
                <React.Fragment key={item.id}>
                  <div
                    className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl border transition-all text-center min-w-[110px] sm:min-w-[130px] ${
                      isTarget
                        ? "bg-emerald-950/80 border-emerald-400 text-emerald-300 ring-2 ring-emerald-500/50 animate-pulse"
                        : "bg-slate-900 border-slate-800 text-white"
                    }`}
                  >
                    <span className="text-sm sm:text-base font-extrabold font-mono">
                      {item.label}
                    </span>
                    {item.detail && (
                      <span className="text-[10px] text-slate-400 mt-1 font-sans">
                        {item.detail}
                      </span>
                    )}
                  </div>
                  {idx < question.sequence.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-slate-600 shrink-0" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Answer Options */}
        <div className="mt-6">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-300 mb-3">
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            <span>Pilihlah elemen yang tepat untuk mengisi tanda tanya (?) :</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {question.options.map((opt, idx) => {
              const isSelected = selectedOptionId === opt.id;
              let btnStyle =
                "bg-slate-950/80 border-slate-800 text-slate-300 hover:border-emerald-500/50";

              if (isSelected) {
                btnStyle =
                  "bg-emerald-950/50 border-emerald-400 text-white shadow-md shadow-emerald-950 scale-[1.01]";
              }

              if (isChecked) {
                if (opt.isCorrect) {
                  btnStyle =
                    "bg-emerald-950/70 border-emerald-500 text-emerald-200";
                } else if (isSelected && !opt.isCorrect) {
                  btnStyle = "bg-red-950/70 border-red-500 text-red-200";
                }
              }

              return (
                <button
                  key={opt.id}
                  id={`btn-pattern-opt-${opt.id}`}
                  onClick={() => handleSelectOption(opt.id)}
                  disabled={isChecked}
                  className={`text-left p-4 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-start gap-3 cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                      isSelected
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-slate-900 border border-slate-700 text-slate-400"
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white">
                      {opt.label}
                    </div>
                    {opt.detail && (
                      <div className="text-xs text-slate-400 mt-0.5">
                        {opt.detail}
                      </div>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          {!isChecked ? (
            <button
              id="btn-pattern-check"
              onClick={handleCheckAnswer}
              disabled={!selectedOptionId}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>PERIKSA JAWABAN</span>
            </button>
          ) : (
            <button
              id="btn-pattern-next"
              onClick={handleNextQuestion}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>
                {currentQuestionIndex + 1 < filteredQuestions.length && lives > 0
                  ? "Tantangan Berikutnya"
                  : "Lihat Hasil Akhir"}
              </span>
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          <div className="text-xs text-slate-400 italic">
            Tips: Amati selisih antar-elemen, siklus berulang, atau pola logisnya.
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
            <p className="mb-2">{feedback.message}</p>
            <div className="pt-2 border-t border-emerald-800/40 text-[11px] font-mono text-emerald-300">
              🔑 <strong>Rumus/Kaidah Pola:</strong> {feedback.rule}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
