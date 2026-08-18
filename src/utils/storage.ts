import { GameSessionResult, TeacherLog, CTConcept } from "../types";

const STORAGE_KEY_SESSIONS = "ct_challenge_sessions_v1";
const STORAGE_KEY_TEACHER_LOGS = "ct_challenge_teacher_logs_v1";
const STORAGE_KEY_PLAYER_NAME = "ct_challenge_current_player_name";

export const storage = {
  getPlayerName: (): string => {
    try {
      return localStorage.getItem(STORAGE_KEY_PLAYER_NAME) || "Siswa SMK";
    } catch {
      return "Siswa SMK";
    }
  },

  setPlayerName: (name: string) => {
    try {
      localStorage.setItem(STORAGE_KEY_PLAYER_NAME, name.trim() || "Siswa SMK");
    } catch {}
  },

  getSessions: (): GameSessionResult[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY_SESSIONS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveSession: (session: GameSessionResult) => {
    try {
      const current = storage.getSessions();
      current.unshift(session);
      // Keep up to 100 recent sessions
      localStorage.setItem(STORAGE_KEY_SESSIONS, JSON.stringify(current.slice(0, 100)));

      // Also record to teacher log
      storage.recordTeacherLog({
        id: session.id,
        studentName: session.playerName,
        concept: session.gameMode,
        score: session.score,
        total: session.totalQuestions,
        accuracy: Math.round((session.correctAnswers / (session.totalQuestions || 1)) * 100),
        timeSeconds: session.timeSpentSeconds,
        date: new Date(session.timestamp).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        }),
      });
    } catch (e) {
      console.error("Failed to save session to localStorage", e);
    }
  },

  getTeacherLogs: (): TeacherLog[] => {
    try {
      const data = localStorage.getItem(STORAGE_KEY_TEACHER_LOGS);
      if (data) return JSON.parse(data);
      // Seed default initial demo log for teacher dashboard if empty
      const initialSeed: TeacherLog[] = [
        {
          id: "demo-1",
          studentName: "Budi Pratama (RPL 1)",
          concept: "decomposition",
          score: 4,
          total: 4,
          accuracy: 100,
          timeSeconds: 45,
          date: "Hari Ini, 07:30",
        },
        {
          id: "demo-2",
          studentName: "Siti Rahmawati (TKJ 2)",
          concept: "pattern",
          score: 3,
          total: 4,
          accuracy: 75,
          timeSeconds: 62,
          date: "Hari Ini, 07:45",
        },
        {
          id: "demo-3",
          studentName: "Ahmad Fauzi (SIJA 1)",
          concept: "algorithm",
          score: 4,
          total: 4,
          accuracy: 100,
          timeSeconds: 58,
          date: "Hari Ini, 08:10",
        },
      ];
      localStorage.setItem(STORAGE_KEY_TEACHER_LOGS, JSON.stringify(initialSeed));
      return initialSeed;
    } catch {
      return [];
    }
  },

  recordTeacherLog: (log: TeacherLog) => {
    try {
      const current = storage.getTeacherLogs();
      current.unshift(log);
      localStorage.setItem(STORAGE_KEY_TEACHER_LOGS, JSON.stringify(current.slice(0, 150)));
    } catch {}
  },

  clearAllData: () => {
    try {
      localStorage.removeItem(STORAGE_KEY_SESSIONS);
      localStorage.removeItem(STORAGE_KEY_TEACHER_LOGS);
    } catch {}
  },

  getStatsSummary: () => {
    const logs = storage.getTeacherLogs();
    const totalStudents = new Set(logs.map((l) => l.studentName)).size;
    const totalAttempts = logs.length;
    const avgAccuracy =
      totalAttempts > 0
        ? Math.round(logs.reduce((acc, curr) => acc + curr.accuracy, 0) / totalAttempts)
        : 0;

    const conceptErrors: Record<CTConcept, { total: number; wrong: number }> = {
      decomposition: { total: 0, wrong: 0 },
      pattern: { total: 0, wrong: 0 },
      abstraction: { total: 0, wrong: 0 },
      algorithm: { total: 0, wrong: 0 },
    };

    logs.forEach((log) => {
      if (log.concept in conceptErrors) {
        const c = log.concept as CTConcept;
        conceptErrors[c].total += log.total;
        conceptErrors[c].wrong += log.total - log.score;
      }
    });

    return {
      totalStudents,
      totalAttempts,
      avgAccuracy,
      conceptErrors,
      logs,
    };
  },
};
