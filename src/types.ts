/**
 * Types and Interfaces for Computational Thinking Challenge SMK
 */

export type CTConcept = "decomposition" | "pattern" | "abstraction" | "algorithm";

export type DifficultyLevel = "beginner" | "intermediate" | "expert";

export interface ConceptInfo {
  id: CTConcept;
  name: string;
  shortName: string;
  tagline: string;
  definition: string;
  realWorldExample: {
    problem: string;
    steps: string[];
    explanation: string;
  };
  computerExample: {
    problem: string;
    steps: string[];
    explanation: string;
  };
  iconName: string;
  accentColor: string; // Tailwind color class or hex
  glowClass: string;
}

// 1. Decomposition Question
export interface DecompositionQuestion {
  id: string;
  title: string;
  scenario: string;
  contextType: "komputer" | "jaringan" | "sekolah" | "kehidupan" | "ai" | "keamanan";
  difficulty: DifficultyLevel;
  availableCards: {
    id: string;
    text: string;
    isCorrect: boolean;
    orderIndex?: number;
    explanation?: string;
  }[];
  requiredCardsCount: number;
  explanation: string;
  conceptTip: string;
}

// 2. Pattern Recognition Question
export interface PatternQuestion {
  id: string;
  title: string;
  sequence: {
    id: string;
    label: string;
    icon?: string;
    type?: "text" | "hardware" | "code" | "symbol" | "number";
    detail?: string;
  }[];
  options: {
    id: string;
    label: string;
    detail?: string;
    isCorrect: boolean;
    explanation: string;
  }[];
  explanation: string;
  patternRule: string;
  difficulty: DifficultyLevel;
  category: "hardware" | "logic" | "code" | "security" | "ai" | "daily";
}

// 3. Abstraction Question
export interface AbstractionQuestion {
  id: string;
  title: string;
  goal: string;
  context: string;
  difficulty: DifficultyLevel;
  informationCards: {
    id: string;
    label: string;
    detail: string;
    isEssential: boolean; // Important vs Irrelevant/Distractor
    feedback: string;
  }[];
  explanation: string;
  conceptTip: string;
}

// 4. Algorithm Question
export interface AlgorithmQuestion {
  id: string;
  title: string;
  scenario: string;
  difficulty: DifficultyLevel;
  contextType: "jaringan" | "coding" | "hardware" | "aplikasi" | "keamanan" | "ai";
  correctSteps: {
    id: string;
    text: string;
    hint?: string;
  }[];
  distractorSteps?: {
    id: string;
    text: string;
    reason: string;
  }[];
  explanation: string;
  conceptTip: string;
}

// 5. Camera Challenge Question
export interface CameraChallenge {
  id: string;
  title: string;
  concept: CTConcept;
  instruction: string;
  targetObjectExamples: string[];
  selfCheckOptions: {
    id: string;
    text: string;
    isRelated: boolean;
    reason: string;
  }[];
  explanation: string;
}

// 6. Battle Mode Question
export interface BattleQuestion {
  id: string;
  concept: CTConcept;
  question: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

// Player / Game Session State
export interface GameSessionResult {
  id: string;
  playerName: string;
  gameMode: CTConcept | "mixed" | "battle" | "camera";
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  timeSpentSeconds: number;
  timestamp: number;
  badgeTitle?: string;
  conceptBreakdown?: {
    [key in CTConcept]?: {
      attempted: number;
      correct: number;
    };
  };
}

// Teacher Dashboard Aggregated Stats
export interface TeacherLog {
  id: string;
  studentName: string;
  concept: CTConcept | "mixed" | "battle" | "camera";
  score: number;
  total: number;
  accuracy: number;
  timeSeconds: number;
  date: string;
}

// Battle Player
export interface BattlePlayer {
  id: "player1" | "player2";
  name: string;
  score: number;
  streak: number;
  hasAnsweredCurrent: boolean;
  lastAnswerCorrect: boolean | null;
  color: "blue" | "orange";
}
