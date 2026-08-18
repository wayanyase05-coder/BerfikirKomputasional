import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { MainMenu } from "./components/MainMenu";
import { LearnCT } from "./components/LearnCT";
import { DecompositionGame } from "./components/DecompositionGame";
import { PatternGame } from "./components/PatternGame";
import { AbstractionGame } from "./components/AbstractionGame";
import { AlgorithmGame } from "./components/AlgorithmGame";
import { CameraChallengeGame } from "./components/CameraChallengeGame";
import { BattleMode } from "./components/BattleMode";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { ResultScreen } from "./components/ResultScreen";
import { storage } from "./utils/storage";

export default function App() {
  const [currentView, setCurrentView] = useState<string>("menu");
  const [playerName, setPlayerName] = useState<string>(storage.getPlayerName());
  const [lastGameResult, setLastGameResult] = useState<{
    score: number;
    total: number;
    correct: number;
    wrong: number;
    timeSpent: number;
    concept: string;
  } | null>(null);

  useEffect(() => {
    setPlayerName(storage.getPlayerName());
  }, []);

  const handleUpdatePlayerName = (name: string) => {
    setPlayerName(name);
    storage.setPlayerName(name);
  };

  const handleSelectGame = (gameMode: string) => {
    setCurrentView(gameMode);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleGameComplete = (result: {
    score: number;
    total: number;
    correct: number;
    wrong: number;
    timeSpent: number;
    concept: string;
  }) => {
    setLastGameResult(result);
    storage.saveSession({
      id: "session-" + Date.now(),
      playerName: playerName || "Siswa SMK",
      gameMode: result.concept as any,
      score: result.score,
      totalQuestions: result.total,
      correctAnswers: result.correct,
      wrongAnswers: result.wrong,
      timeSpentSeconds: result.timeSpent,
      timestamp: Date.now(),
    });

    setCurrentView("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case "menu":
        return (
          <MainMenu
            onSelectGame={handleSelectGame}
            playerName={playerName}
          />
        );

      case "learn":
        return (
          <LearnCT
            onBack={() => setCurrentView("menu")}
            onStartChallenge={(concept) => setCurrentView(concept)}
          />
        );

      case "decomposition":
        return (
          <DecompositionGame
            onBack={() => setCurrentView("menu")}
            onGameComplete={handleGameComplete}
          />
        );

      case "pattern":
        return (
          <PatternGame
            onBack={() => setCurrentView("menu")}
            onGameComplete={handleGameComplete}
          />
        );

      case "abstraction":
        return (
          <AbstractionGame
            onBack={() => setCurrentView("menu")}
            onGameComplete={handleGameComplete}
          />
        );

      case "algorithm":
        return (
          <AlgorithmGame
            onBack={() => setCurrentView("menu")}
            onGameComplete={handleGameComplete}
          />
        );

      case "camera-challenge":
        return (
          <CameraChallengeGame
            onBack={() => setCurrentView("menu")}
            onGameComplete={handleGameComplete}
          />
        );

      case "battle":
        return <BattleMode onBack={() => setCurrentView("menu")} />;

      case "teacher":
        return <TeacherDashboard onBack={() => setCurrentView("menu")} />;

      case "result":
        return lastGameResult ? (
          <ResultScreen
            result={lastGameResult}
            playerName={playerName}
            onPlayAgain={() => {
              if (lastGameResult.concept) {
                setCurrentView(lastGameResult.concept);
              } else {
                setCurrentView("menu");
              }
            }}
            onNavigateHome={() => setCurrentView("menu")}
            onNavigateTeacher={() => setCurrentView("teacher")}
          />
        ) : (
          <MainMenu
            onSelectGame={handleSelectGame}
            playerName={playerName}
          />
        );

      default:
        return (
          <MainMenu
            onSelectGame={handleSelectGame}
            playerName={playerName}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#050508] cyber-bg-pattern text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      {/* Top Header */}
      <Navbar
        currentView={currentView}
        onNavigate={(view) => {
          setCurrentView(view);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        playerName={playerName}
        onUpdatePlayerName={handleUpdatePlayerName}
      />

      {/* Main Dynamic View */}
      <main className="flex-1 w-full flex flex-col">{renderCurrentView()}</main>

      {/* Elegant Dark Cyber Footer */}
      <footer className="flex h-12 w-full items-center justify-between border-t border-slate-900 bg-[#050508] px-4 sm:px-8 text-[10px] font-medium tracking-widest text-slate-500 uppercase font-mono">
        <div>Version 1.0.4 // Computational Thinking Lab SMK</div>
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
            <span className="hidden sm:inline">Main CPU Stable</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            <span className="hidden sm:inline">Gemini Vision Ready</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-purple-500" />
            <span className="hidden sm:inline">Database Online</span>
          </span>
        </div>
      </footer>
    </div>
  );
}
