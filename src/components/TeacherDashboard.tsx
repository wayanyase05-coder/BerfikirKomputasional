import React, { useState, useEffect } from "react";
import {
  GraduationCap,
  ArrowLeft,
  Users,
  Award,
  TrendingUp,
  Download,
  Trash2,
  CheckCircle,
  AlertCircle,
  BarChart3,
  BookCheck,
  Search,
  Sparkles,
} from "lucide-react";
import { storage } from "../utils/storage";
import { TeacherLog, CTConcept } from "../types";
import { soundManager } from "../utils/audio";

interface TeacherDashboardProps {
  onBack: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ onBack }) => {
  const [stats, setStats] = useState(storage.getStatsSummary());
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedConceptFilter, setSelectedConceptFilter] = useState<string>("all");

  const refreshStats = () => {
    setStats(storage.getStatsSummary());
  };

  useEffect(() => {
    refreshStats();
  }, []);

  const handleExportCSV = () => {
    soundManager.playClick();
    const logs = stats.logs;
    if (logs.length === 0) return;

    const headers = [
      "ID",
      "Nama Siswa",
      "Pilar Berpikir Komputasional",
      "Skor Benar",
      "Total Soal",
      "Akurasi (%)",
      "Durasi (Detik)",
      "Waktu Pelaksanaan",
    ];

    const rows = logs.map((l) => [
      l.id,
      `"${l.studentName}"`,
      `"${l.concept}"`,
      l.score,
      l.total,
      `${l.accuracy}%`,
      l.timeSeconds,
      `"${l.date}"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `Rekap_Nilai_Computational_Thinking_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleClearData = () => {
    if (window.confirm("Apakah Bapak/Ibu Guru yakin ingin mengosongkan riwayat nilai siswa?")) {
      soundManager.playClick();
      storage.clearAllData();
      refreshStats();
    }
  };

  const filteredLogs = stats.logs.filter((log) => {
    const matchesSearch = log.studentName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesConcept =
      selectedConceptFilter === "all" || log.concept === selectedConceptFilter;
    return matchesSearch && matchesConcept;
  });

  // Pillar labels
  const pillarNames: Record<CTConcept, string> = {
    decomposition: "Dekomposisi",
    pattern: "Pengenalan Pola",
    abstraction: "Abstraksi",
    algorithm: "Algoritma",
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Top Header Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <button
          id="btn-teacher-back"
          onClick={() => {
            soundManager.playClick();
            onBack();
          }}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-cyan-400" />
          <span>Kembali ke Beranda</span>
        </button>

        <div className="text-right">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">
              Dashboard Guru &amp; Evaluasi
            </span>
            <span className="px-2 py-0.5 rounded bg-indigo-950 border border-indigo-500/40 text-indigo-300 text-[10px] font-bold">
              SMK KELAS X
            </span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-white">
            Rekap Ketercapaian Berpikir Komputasional
          </h2>
        </div>
      </div>

      {/* Top Stats Cards Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-4 shadow-lg">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-mono text-slate-400 uppercase">
              Total Siswa Terdata
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white">
              {stats.totalStudents} <span className="text-xs font-normal text-slate-400">Siswa</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-4 shadow-lg">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <BookCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-mono text-slate-400 uppercase">
              Total Sesi Tantangan
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white">
              {stats.totalAttempts} <span className="text-xs font-normal text-slate-400">Sesi</span>
            </div>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center gap-4 shadow-lg">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-mono text-slate-400 uppercase">
              Rata-Rata Akurasi Kelas
            </div>
            <div className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono">
              {stats.avgAccuracy}%
            </div>
          </div>
        </div>
      </div>

      {/* Pillar Breakdown & Diagnostic Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
        {/* Left: Pillar Performance (7 Cols) */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
          <div className="flex items-center gap-2 text-white font-bold text-base mb-4">
            <BarChart3 className="w-5 h-5 text-cyan-400" />
            <span>Tingkat Kesulitan &amp; Penguasaan Tiap Pilar</span>
          </div>

          <div className="space-y-4">
            {(Object.keys(stats.conceptErrors) as CTConcept[]).map((concept) => {
              const item = stats.conceptErrors[concept];
              const total = item.total || 1;
              const correct = total - item.wrong;
              const percent = Math.round((correct / total) * 100);

              let barColor = "bg-cyan-500";
              if (concept === "pattern") barColor = "bg-emerald-500";
              if (concept === "abstraction") barColor = "bg-amber-500";
              if (concept === "algorithm") barColor = "bg-purple-500";

              return (
                <div key={concept} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-200 mb-1.5">
                    <span>{pillarNames[concept]}</span>
                    <span className="font-mono text-cyan-300 font-bold">
                      {percent}% ({correct}/{total} Soal Benar)
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Pedagogical AI Recommendation (5 Cols) */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950/40 border border-indigo-500/40 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-indigo-300 font-bold text-sm mb-3">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span>Rekomendasi Tindak Lanjut Guru (AI Insights):</span>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-300">
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <strong className="text-white block mb-1">
                  🔍 Penguatan Abstraksi:
                </strong>
                Siswa cenderung kesulitan menyisihkan informasi kosmetik pada studi kasus hardware. Disarankan latihan studi kasus nyata (misal: merakit PC sesuai anggaran).
              </div>

              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800">
                <strong className="text-white block mb-1">
                  💡 Pembelajaran Berbasis Kamera:
                </strong>
                Tantangan kamera efektif melatih siswa menghubungkan benda nyata di lab dengan konsep abstraksi dan algoritma langkah kerja.
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-indigo-900/50 text-[11px] text-slate-400">
            Dirancang sesuai Capaian Pembelajaran (CP) Koding &amp; AI SMK Kelas X.
          </div>
        </div>
      </div>

      {/* Student Activity Log Table & Controls */}
      <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-xl">
        {/* Table Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Cari nama siswa..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-white text-xs pl-9 pr-3 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
              />
            </div>

            <select
              value={selectedConceptFilter}
              onChange={(e) => setSelectedConceptFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-slate-300 text-xs px-3 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-400"
            >
              <option value="all">Semua Pilar</option>
              <option value="decomposition">Dekomposisi</option>
              <option value="pattern">Cari Pola</option>
              <option value="abstraction">Abstraksi</option>
              <option value="algorithm">Algoritma</option>
              <option value="camera">Kamera Vision</option>
            </select>
          </div>

          {/* Export and Clear Action Buttons */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              id="btn-export-csv"
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Ekspor Rekap (CSV)</span>
            </button>

            <button
              id="btn-clear-logs"
              onClick={handleClearData}
              className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-950 hover:bg-red-950 border border-slate-800 hover:border-red-500/50 text-slate-400 hover:text-red-300 text-xs transition-all cursor-pointer"
              title="Kosongkan data siswa"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Logs Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 font-mono uppercase text-[11px] border-b border-slate-800">
              <tr>
                <th className="p-3">Nama Siswa</th>
                <th className="p-3">Tantangan</th>
                <th className="p-3 text-center">Skor</th>
                <th className="p-3 text-center">Akurasi</th>
                <th className="p-3 text-center">Waktu</th>
                <th className="p-3 text-right">Tanggal / Jam</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {filteredLogs.length > 0 ? (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-800/40 text-slate-200">
                    <td className="p-3 font-semibold text-white">
                      {log.studentName}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[11px] font-mono text-cyan-300 uppercase">
                        {log.concept}
                      </span>
                    </td>
                    <td className="p-3 text-center font-bold font-mono">
                      {log.score} / {log.total}
                    </td>
                    <td className="p-3 text-center">
                      <span
                        className={`px-2 py-0.5 rounded-full font-mono font-bold text-[10px] ${
                          log.accuracy >= 75
                            ? "bg-emerald-950 border border-emerald-500/40 text-emerald-300"
                            : "bg-amber-950 border border-amber-500/40 text-amber-300"
                        }`}
                      >
                        {log.accuracy}%
                      </span>
                    </td>
                    <td className="p-3 text-center text-slate-400 font-mono">
                      {log.timeSeconds}s
                    </td>
                    <td className="p-3 text-right text-slate-400 text-[11px]">
                      {log.date}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-500">
                    Belum ada data pengerjaan siswa yang sesuai.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
