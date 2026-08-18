import React, { useState } from "react";
import {
  Boxes,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Heart,
  ChevronRight,
  Sparkles,
  HelpCircle,
  RotateCcw,
  Check,
  Plus,
  Minus,
} from "lucide-react";
import confetti from "canvas-confetti";
import { DECOMPOSITION_QUESTIONS } from "../data/questions";
import { DecompositionQuestion } from "../types";
import { soundManager } from "../utils/audio";

interface DecompositionGameProps {
  onBack: () => void;
  onGameComplete: (result: {
    score: number;
    total: number;
    correct: number;
    wrong: number;
    timeSpent: number;
    concept: "decomposition";
  }) => void;
}

export const DecompositionGame: React.FC<DecompositionGameProps> = ({
  onBack,
  onGameComplete,
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedCardIds, setSelectedCardIds] = useState<string[]>([]);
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
    details?: string[];
  } | null>(null);

  const question: DecompositionQuestion =
    DECOMPOSITION_QUESTIONS[currentQuestionIndex] || DECOMPOSITION_QUESTIONS[0];

  const handleToggleCard = (cardId: string) => {
    if (isChecked) return;
    soundManager.playClick();
    if (selectedCardIds.includes(cardId)) {
      setSelectedCardIds(selectedCardIds.filter((id) => id !== cardId));
    } else {
      setSelectedCardIds([...selectedCardIds, cardId]);
    }
  };

  const handleCheckAnswer = () => {
    if (selectedCardIds.length === 0) return;

    soundManager.playClick();
    setIsChecked(true);

    const correctCards = question.availableCards.filter((c) => c.isCorrect);
    const correctCardIds = correctCards.map((c) => c.id);

    // Check if user selected all correct cards and no distractor cards
    const userSelectedCorrectOnly = selectedCardIds.every((id) =>
      correctCardIds.includes(id)
    );
    const userSelectedAllRequired =
      correctCardIds.every((id) => selectedCardIds.includes(id)) &&
      selectedCardIds.length === correctCardIds.length;

    const isFullyCorrect = userSelectedCorrectOnly && userSelectedAllRequired;

    if (isFullyCorrect) {
      soundManager.playCorrect();
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#06b6d4", "#10b981", "#3b82f6"],
      });
      setScore((prev) => prev + 1);
      setCorrectCount((prev) => prev + 1);
      setFeedback({
        isCorrect: true,
        title: "BENAR! LUAR BIASA! 🎯",
        message:
          "Jawabanmu tepat karena kamu berhasil memecah masalah besar menjadi bagian-bagian kecil yang relevan dan menyisihkan distraksi. " +
          question.explanation,
      });
    } else {
      soundManager.playIncorrect();
      const newLives = lives - 1;
      setLives(newLives);
      setWrongCount((prev) => prev + 1);

      const pickedDistractors = question.availableCards.filter(
        (c) => selectedCardIds.includes(c.id) && !c.isCorrect
      );
      const missedCorrect = correctCards.filter(
        (c) => !selectedCardIds.includes(c.id)
      );

      let msg = "Analisis dekomposisimu belum sepenuhnya tepat. ";
      if (pickedDistractors.length > 0) {
        msg += `Ada ${pickedDistractors.length} kartu tindakan yang bukan merupakan bagian dari pemecahan masalah ini. `;
      }
      if (missedCorrect.length > 0) {
        msg += `Ada ${missedCorrect.length} langkah penting yang terlewatkan. `;
      }

      setFeedback({
        isCorrect: false,
        title: "BELUM TEPAT 💡",
        message: msg + question.explanation,
      });
    }
  };

  const handleNextQuestion = () => {
    soundManager.playClick();
    setIsChecked(false);
    setFeedback(null);
    setSelectedCardIds([]);

    if (lives <= 1 && feedback && !feedback.isCorrect) {
      // Game over due to lives
      finishGame();
      return;
    }

    if (currentQuestionIndex + 1 < DECOMPOSITION_QUESTIONS.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    onGameComplete({
      score,
      total: DECOMPOSITION_QUESTIONS.length,
      correct: correctCount,
      wrong: wrongCount,
      timeSpent,
      concept: "decomposition",
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Top Bar: Navigation, Progress, Lives, Score */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <button
          id="btn-decomp-back"
          onClick={() => {
            soundManager.playClick();
            onBack();
          }}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400" />
          <span>Keluar</span>
        </button>

        {/* Progress Badge */}
        <div className="flex items-center gap-2 bg-slate-900/90 border border-cyan-500/30 px-3.5 py-1.5 rounded-full text-xs font-mono text-cyan-300">
          <Boxes className="w-4 h-4 text-cyan-400" />
          <span>
            Tantangan {currentQuestionIndex + 1} / {DECOMPOSITION_QUESTIONS.length}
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

          <div className="bg-slate-900/80 border border-cyan-800/50 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-white font-mono">
            Skor: <span className="text-cyan-400">{score}</span>
          </div>
        </div>
      </div>

      {/* Main Challenge Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-xl">
        {/* Scenario Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-cyan-950/80 border border-cyan-500/40 text-cyan-300">
            Konteks: {question.contextType.toUpperCase()}
          </span>
          <span className="text-xs font-mono text-slate-400">
            Tingkat:{" "}
            <strong className="text-emerald-400 uppercase">
              {question.difficulty}
            </strong>
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
          {question.title}
        </h2>

        <p className="mt-2 text-sm sm:text-base text-slate-300 bg-slate-950/60 p-4 rounded-xl border border-slate-800/80 leading-relaxed">
          {question.scenario}
        </p>

        {/* Task Instruction */}
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-cyan-300">
            <HelpCircle className="w-4 h-4 text-cyan-400" />
            <span>
              Tugas: Pilih {question.requiredCardsCount} kartu tindakan yang
              relevan untuk memecah masalah di atas!
            </span>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Terpilih: {selectedCardIds.length}/{question.requiredCardsCount}
          </span>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
          {question.availableCards.map((card, idx) => {
            const isSelected = selectedCardIds.includes(card.id);
            let cardStyle =
              "bg-slate-950/80 border-slate-800 text-slate-300 hover:border-cyan-500/50";

            if (isSelected) {
              cardStyle =
                "bg-cyan-950/40 border-cyan-400 text-white shadow-md shadow-cyan-950/50 scale-[1.01]";
            }

            if (isChecked) {
              if (card.isCorrect) {
                cardStyle =
                  "bg-emerald-950/60 border-emerald-500 text-emerald-200";
              } else if (isSelected && !card.isCorrect) {
                cardStyle = "bg-red-950/60 border-red-500 text-red-200";
              }
            }

            return (
              <button
                key={card.id}
                id={`btn-decomp-card-${card.id}`}
                onClick={() => handleToggleCard(card.id)}
                disabled={isChecked}
                className={`text-left p-4 rounded-xl border text-xs sm:text-sm font-medium transition-all flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${cardStyle}`}
              >
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                    isSelected
                      ? "bg-cyan-500 text-slate-950"
                      : "bg-slate-900 border border-slate-700 text-slate-400"
                  }`}
                >
                  {isSelected ? <Check className="w-4 h-4" /> : idx + 1}
                </div>
                <div className="flex-1 leading-relaxed">{card.text}</div>
              </button>
            );
          })}
        </div>

        {/* Action Controls & Feedback */}
        <div className="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          {!isChecked ? (
            <button
              id="btn-decomp-check"
              onClick={handleCheckAnswer}
              disabled={selectedCardIds.length === 0}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-cyan-500/25 transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>PERIKSA JAWABAN</span>
            </button>
          ) : (
            <button
              id="btn-decomp-next"
              onClick={handleNextQuestion}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>
                {currentQuestionIndex + 1 < DECOMPOSITION_QUESTIONS.length &&
                lives > 0
                  ? "Tantangan Berikutnya"
                  : "Lihat Hasil Akhir"}
              </span>
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          <div className="text-xs text-slate-400 italic">
            Tips: Pilihlah kartu yang memiliki hubungan sebab-akibat langsung dengan masalah.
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
