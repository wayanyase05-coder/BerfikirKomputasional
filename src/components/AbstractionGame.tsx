import React, { useState } from "react";
import {
  Filter,
  ArrowLeft,
  CheckCircle2,
  Heart,
  ChevronRight,
  HelpCircle,
  Eye,
  EyeOff,
  Target,
  Info,
} from "lucide-react";
import confetti from "canvas-confetti";
import { ABSTRACTION_QUESTIONS } from "../data/questions";
import { AbstractionQuestion } from "../types";
import { soundManager } from "../utils/audio";

interface AbstractionGameProps {
  onBack: () => void;
  onGameComplete: (result: {
    score: number;
    total: number;
    correct: number;
    wrong: number;
    timeSpent: number;
    concept: "abstraction";
  }) => void;
}

export const AbstractionGame: React.FC<AbstractionGameProps> = ({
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
  } | null>(null);

  const question: AbstractionQuestion =
    ABSTRACTION_QUESTIONS[currentQuestionIndex] || ABSTRACTION_QUESTIONS[0];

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

    const essentialCards = question.informationCards.filter((c) => c.isEssential);
    const essentialCardIds = essentialCards.map((c) => c.id);

    const userSelectedOnlyEssentials = selectedCardIds.every((id) =>
      essentialCardIds.includes(id)
    );
    const userSelectedAllEssentials =
      essentialCardIds.every((id) => selectedCardIds.includes(id)) &&
      selectedCardIds.length === essentialCardIds.length;

    const isFullyCorrect =
      userSelectedOnlyEssentials && userSelectedAllEssentials;

    if (isFullyCorrect) {
      soundManager.playCorrect();
      confetti({
        particleCount: 45,
        spread: 70,
        origin: { y: 0.7 },
        colors: ["#f59e0b", "#10b981", "#06b6d4"],
      });
      setScore((prev) => prev + 1);
      setCorrectCount((prev) => prev + 1);
      setFeedback({
        isCorrect: true,
        title: "BENAR! ABSTRAKSI TEPAT SASARAN! 🎯",
        message:
          "Kamu berhasil menyaring informasi kunci dan mengabaikan detail distraksi yang tidak diperlukan. " +
          question.explanation,
      });
    } else {
      soundManager.playIncorrect();
      setLives((prev) => prev - 1);
      setWrongCount((prev) => prev + 1);

      const pickedDistractors = question.informationCards.filter(
        (c) => selectedCardIds.includes(c.id) && !c.isEssential
      );
      const missedEssentials = essentialCards.filter(
        (c) => !selectedCardIds.includes(c.id)
      );

      let msg = "Filtrasi abstraksi belum akurat. ";
      if (pickedDistractors.length > 0) {
        msg += `Kamu memilih ${pickedDistractors.length} informasi distraksi/kosmetik yang tidak berdampak pada tujuan utama. `;
      }
      if (missedEssentials.length > 0) {
        msg += `Ada ${missedEssentials.length} data penting yang terlewatkan. `;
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
      finishGame();
      return;
    }

    if (currentQuestionIndex + 1 < ABSTRACTION_QUESTIONS.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      finishGame();
    }
  };

  const finishGame = () => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    onGameComplete({
      score,
      total: ABSTRACTION_QUESTIONS.length,
      correct: correctCount,
      wrong: wrongCount,
      timeSpent,
      concept: "abstraction",
    });
  };

  const essentialCount = question.informationCards.filter((c) => c.isEssential).length;

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Top Bar Navigation & Stats */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <button
          id="btn-abs-back"
          onClick={() => {
            soundManager.playClick();
            onBack();
          }}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-amber-400" />
          <span>Keluar</span>
        </button>

        <div className="flex items-center gap-2 bg-slate-900/90 border border-amber-500/30 px-3.5 py-1.5 rounded-full text-xs font-mono text-amber-300">
          <Filter className="w-4 h-4 text-amber-400" />
          <span>
            Tantangan {currentQuestionIndex + 1} / {ABSTRACTION_QUESTIONS.length}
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

          <div className="bg-slate-900/80 border border-amber-800/50 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-white font-mono">
            Skor: <span className="text-amber-400">{score}</span>
          </div>
        </div>
      </div>

      {/* Main Abstraction Challenge Card */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-amber-950/80 border border-amber-500/40 text-amber-300">
            Pilar Abstraksi
          </span>
          <span className="text-xs font-mono text-slate-400">
            Tingkat:{" "}
            <strong className="text-amber-400 uppercase">
              {question.difficulty}
            </strong>
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white">
          {question.title}
        </h2>

        {/* Target Goal Box */}
        <div className="mt-4 p-4 rounded-xl bg-amber-950/30 border border-amber-500/40 flex items-start gap-3">
          <Target className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-bold text-amber-300 uppercase tracking-wide font-mono">
              Tujuan Utama (Goal):
            </div>
            <div className="text-sm sm:text-base font-semibold text-white mt-0.5">
              {question.goal}
            </div>
          </div>
        </div>

        {/* Instruction */}
        <div className="mt-5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-300">
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span>
              Pilih {essentialCount} informasi yang BENAR-BENAR PENTING dan abaikan yang tidak berguna:
            </span>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Terpilih: {selectedCardIds.length}/{essentialCount}
          </span>
        </div>

        {/* Information Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-4">
          {question.informationCards.map((card) => {
            const isSelected = selectedCardIds.includes(card.id);
            let cardStyle =
              "bg-slate-950/80 border-slate-800 text-slate-300 hover:border-amber-500/50";

            if (isSelected) {
              cardStyle =
                "bg-amber-950/40 border-amber-400 text-white shadow-md shadow-amber-950/50 scale-[1.01]";
            }

            if (isChecked) {
              if (card.isEssential) {
                cardStyle =
                  "bg-emerald-950/60 border-emerald-500 text-emerald-200";
              } else if (isSelected && !card.isEssential) {
                cardStyle = "bg-red-950/60 border-red-500 text-red-200";
              }
            }

            return (
              <button
                key={card.id}
                id={`btn-abs-card-${card.id}`}
                onClick={() => handleToggleCard(card.id)}
                disabled={isChecked}
                className={`text-left p-4 rounded-xl border text-xs sm:text-sm font-medium transition-all flex flex-col justify-between cursor-pointer disabled:cursor-default ${cardStyle}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-bold text-sm text-white flex items-center gap-1.5">
                      {isSelected ? (
                        <Eye className="w-4 h-4 text-amber-400" />
                      ) : (
                        <EyeOff className="w-4 h-4 text-slate-500" />
                      )}
                      {card.label}
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        isSelected
                          ? "bg-amber-500 text-slate-950"
                          : "bg-slate-900 text-slate-400"
                      }`}
                    >
                      {isSelected ? "DIAMBIL" : "DIABAIKAN"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {card.detail}
                  </p>
                </div>

                {isChecked && (
                  <div className="mt-3 pt-2 border-t border-slate-800/80 text-[11px] font-medium text-slate-300">
                    💡 <em>{card.feedback}</em>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          {!isChecked ? (
            <button
              id="btn-abs-check"
              onClick={handleCheckAnswer}
              disabled={selectedCardIds.length === 0}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-amber-500/25 transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              <span>PERIKSA ABSTRAKSI</span>
            </button>
          ) : (
            <button
              id="btn-abs-next"
              onClick={handleNextQuestion}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-bold text-sm sm:text-base shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
            >
              <span>
                {currentQuestionIndex + 1 < ABSTRACTION_QUESTIONS.length && lives > 0
                  ? "Tantangan Berikutnya"
                  : "Lihat Hasil Akhir"}
              </span>
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          <div className="text-xs text-slate-400 italic">
            Tips: Pikirkan &ldquo;Apakah jika info ini dihilangkan, sistem masih bisa mencapai tujuan?&rdquo;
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
