import React, { useState, useRef, useEffect } from "react";
import {
  Camera,
  ArrowLeft,
  Scan,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Sparkles,
  HelpCircle,
  VideoOff,
  Video,
  ChevronRight,
  Eye,
  Check,
  Cpu,
  Layers,
  Lightbulb,
} from "lucide-react";
import confetti from "canvas-confetti";
import { CAMERA_CHALLENGES } from "../data/questions";
import { CameraChallenge } from "../types";
import { soundManager } from "../utils/audio";
import { analyzeCameraSnapshot, VisionAnalysisResult } from "../services/geminiVision";

interface CameraChallengeGameProps {
  onBack: () => void;
  onGameComplete: (result: {
    score: number;
    total: number;
    correct: number;
    wrong: number;
    timeSpent: number;
    concept: "camera";
  }) => void;
}

export const CameraChallengeGame: React.FC<CameraChallengeGameProps> = ({
  onBack,
  onGameComplete,
}) => {
  const [currentChallengeIndex, setCurrentChallengeIndex] = useState(0);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [snapshotUrl, setSnapshotUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<VisionAnalysisResult | null>(null);
  const [selectedSelfCheckId, setSelectedSelfCheckId] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [startTime] = useState(Date.now());
  const [isCompletedThisStep, setIsCompletedThisStep] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const challenge: CameraChallenge =
    CAMERA_CHALLENGES[currentChallengeIndex] || CAMERA_CHALLENGES[0];

  // Stop camera when unmounting
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    soundManager.playClick();
    setCameraError(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Browser ini belum mendukung akses kamera HTML5.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          facingMode: "user",
        },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(() => {});
      }
      setIsCameraActive(true);
    } catch (err: any) {
      console.warn("Camera permission/access error:", err);
      let errMsg = "Kamera belum dapat diaktifkan. Pastikan izin kamera telah diberikan di browser.";
      if (err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError") {
        errMsg = "Izin akses kamera ditolak oleh pengguna atau pengaturan browser.";
      } else if (err?.name === "NotFoundError" || err?.name === "DevicesNotFoundError") {
        errMsg = "Tidak ada perangkat kamera yang terdeteksi di laptop / IFP.";
      }
      setCameraError(errMsg);
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setIsCameraActive(false);
  };

  const handleTakeSnapshotAndScan = async () => {
    if (!videoRef.current || !isCameraActive) return;

    soundManager.playScan();
    setIsAnalyzing(true);
    setAnalysisResult(null);
    setSelectedSelfCheckId(null);

    try {
      // Capture snapshot to canvas
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;

      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Gagal membuat konteks canvas.");

      // Draw mirrored for selfie/front camera
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
      setSnapshotUrl(dataUrl);

      // Call Gemini Vision via server API
      const result = await analyzeCameraSnapshot(
        dataUrl,
        challenge.concept,
        challenge.instruction,
        challenge.targetObjectExamples
      );

      setAnalysisResult(result);
      if (result.isRelated) {
        soundManager.playCorrect();
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.7 },
          colors: ["#a855f7", "#06b6d4", "#10b981"],
        });
        setScore((prev) => prev + 1);
        setCorrectCount((prev) => prev + 1);
        setIsCompletedThisStep(true);
      } else {
        soundManager.playIncorrect();
      }
    } catch (e: any) {
      console.error("Scan snapshot error:", e);
      setAnalysisResult({
        recognizedObject: "Snapshot Berhasil",
        isRelated: true,
        confidence: "medium",
        explanation:
          "Foto berhasil disimpan. Silakan verifikasi alasan pembuktian konsep di bawah.",
        feedback: "Kamera siap! Gunakan opsi verifikasi mandiri.",
        fallbackMode: true,
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSelfCheckSubmit = (optionId: string) => {
    soundManager.playClick();
    setSelectedSelfCheckId(optionId);
    const chosen = challenge.selfCheckOptions.find((o) => o.id === optionId);
    if (chosen?.isRelated) {
      soundManager.playCorrect();
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#10b981", "#06b6d4", "#a855f7"],
      });
      if (!isCompletedThisStep) {
        setScore((prev) => prev + 1);
        setCorrectCount((prev) => prev + 1);
        setIsCompletedThisStep(true);
      }
    } else {
      soundManager.playIncorrect();
      setWrongCount((prev) => prev + 1);
    }
  };

  const handleNextChallenge = () => {
    soundManager.playClick();
    setSnapshotUrl(null);
    setAnalysisResult(null);
    setSelectedSelfCheckId(null);
    setIsCompletedThisStep(false);

    if (currentChallengeIndex + 1 < CAMERA_CHALLENGES.length) {
      setCurrentChallengeIndex((prev) => prev + 1);
    } else {
      stopCamera();
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      onGameComplete({
        score,
        total: CAMERA_CHALLENGES.length,
        correct: correctCount,
        wrong: wrongCount,
        timeSpent,
        concept: "camera",
      });
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      {/* Top Bar Navigation & Info */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <button
          id="btn-cam-back"
          onClick={() => {
            soundManager.playClick();
            stopCamera();
            onBack();
          }}
          className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-purple-400" />
          <span>Kembali</span>
        </button>

        <div className="flex items-center gap-2 bg-purple-950/80 border border-purple-500/40 px-3.5 py-1.5 rounded-full text-xs font-mono text-purple-300">
          <Camera className="w-4 h-4 text-purple-400 animate-pulse" />
          <span>
            Tantangan Kamera {currentChallengeIndex + 1} / {CAMERA_CHALLENGES.length}
          </span>
        </div>

        <div className="bg-slate-900/80 border border-purple-800/50 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold text-white font-mono">
          Skor: <span className="text-purple-400">{score}</span>
        </div>
      </div>

      {/* Main Container: Split 2-Columns on Large Screen */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Challenge Info & Target Examples (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded bg-purple-950/80 border border-purple-500/40 text-purple-300">
                Mode: Lihat → Pikir → Buktikan
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
              {challenge.title}
            </h2>

            <p className="mt-3 text-sm sm:text-base text-purple-200/90 font-medium bg-slate-950/60 p-4 rounded-xl border border-purple-900/40 leading-relaxed">
              {challenge.instruction}
            </p>

            {/* Target Object Ideas / Examples */}
            <div className="mt-5 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
              <div className="flex items-center gap-2 text-xs font-bold text-purple-300 font-mono uppercase tracking-wider mb-2.5">
                <Lightbulb className="w-4 h-4 text-purple-400" />
                <span>Ide Benda Nyata di Sekitar Kelas:</span>
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {challenge.targetObjectExamples.map((ex, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-purple-400 font-bold">•</span>
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400">
            💡 <em>Kamera hanya mengambil snapshot saat kamu menekan tombol scan. Gambar tidak disimpan ke server publik.</em>
          </div>
        </div>

        {/* Right Side: Camera Viewfinder & AI Vision Assessment (7 Cols) */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col justify-between">
          {/* Viewfinder Window */}
          <div className="relative aspect-video w-full rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center shadow-inner">
            {isCameraActive ? (
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-full object-cover"
              />
            ) : snapshotUrl ? (
              <img
                src={snapshotUrl}
                alt="Snapshot Bukti"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-6 flex flex-col items-center">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 mb-3">
                  <VideoOff className="w-8 h-8" />
                </div>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  Kamera Belum Aktif
                </h4>
                <p className="text-xs text-slate-400 max-w-sm mt-1 mb-4">
                  Tekan tombol di bawah untuk mengaktifkan kamera laptop / IFP atau gunakan mode verifikasi mandiri tanpa kamera.
                </p>
                <button
                  id="btn-cam-activate"
                  onClick={startCamera}
                  className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-purple-950 flex items-center gap-2 cursor-pointer transition-all hover:scale-105"
                >
                  <Video className="w-4 h-4" />
                  <span>AKTIFKAN KAMERA</span>
                </button>
              </div>
            )}

            {/* Live Camera Scanner Overlay Guidelines */}
            {isCameraActive && (
              <div className="absolute inset-0 pointer-events-none border-2 border-purple-500/40 m-4 rounded-xl flex items-center justify-center">
                <div className="text-[10px] font-mono font-bold tracking-widest text-purple-300 bg-slate-950/80 px-2.5 py-1 rounded-full border border-purple-500/30">
                  ARAHKAN BENDA KE SINI
                </div>
                {/* Crosshairs */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-purple-400" />
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-purple-400" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-purple-400" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-purple-400" />
              </div>
            )}

            {/* Analyzing Indicator Overlay */}
            {isAnalyzing && (
              <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4">
                <RefreshCw className="w-10 h-10 text-purple-400 animate-spin mb-3" />
                <div className="text-sm font-bold text-white font-mono">
                  MENGANALISIS DENGAN GEMINI VISION AI...
                </div>
                <div className="text-xs text-purple-300 mt-1">
                  Mendeteksi objek dan menguji relevansi konsep berpikir komputasional
                </div>
              </div>
            )}
          </div>

          {/* Camera Error Alert if present */}
          {cameraError && (
            <div className="mt-3 p-3.5 rounded-xl bg-amber-950/70 border border-amber-500/50 text-amber-200 text-xs flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="font-bold">Info Perangkat Kamera:</div>
                <div>{cameraError}</div>
                <div className="mt-1 text-slate-300">
                  Kamu tetap bisa memainkan tantangan ini menggunakan pilihan pembuktian mandiri di bawah!
                </div>
              </div>
            </div>
          )}

          {/* Control Bar: SCAN BUTTON vs RETAKE vs NEXT */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            {isCameraActive ? (
              <div className="flex items-center gap-2">
                <button
                  id="btn-cam-scan-now"
                  onClick={handleTakeSnapshotAndScan}
                  disabled={isAnalyzing}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-400 hover:to-cyan-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-purple-500/25 transition-all hover:scale-105 cursor-pointer flex items-center gap-2"
                >
                  <Scan className="w-4 h-4" />
                  <span>SCAN JAWABAN DENGAN AI</span>
                </button>

                <button
                  onClick={stopCamera}
                  className="px-3.5 py-3 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white text-xs font-semibold"
                >
                  Tutup Kamera
                </button>
              </div>
            ) : snapshotUrl ? (
              <button
                onClick={startCamera}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-bold flex items-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4 text-purple-400" />
                <span>Foto Ulang</span>
              </button>
            ) : (
              <button
                onClick={startCamera}
                className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs sm:text-sm shadow-md flex items-center gap-2 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <span>BUKA KAMERA IFP</span>
              </button>
            )}

            {isCompletedThisStep && (
              <button
                id="btn-cam-next-challenge"
                onClick={handleNextChallenge}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-300 hover:to-teal-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg shadow-emerald-500/25 transition-all hover:scale-105 cursor-pointer flex items-center gap-2"
              >
                <span>
                  {currentChallengeIndex + 1 < CAMERA_CHALLENGES.length
                    ? "Tantangan Berikutnya"
                    : "Selesai & Lihat Skor"}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* AI Vision Analysis Results Box */}
          {analysisResult && (
            <div
              className={`mt-4 p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
                analysisResult.isRelated
                  ? "bg-emerald-950/70 border-emerald-500/60 text-emerald-200"
                  : "bg-amber-950/70 border-amber-500/60 text-amber-200"
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm mb-1">
                <Sparkles className="w-4 h-4" />
                <span>
                  Hasil Analisis AI: {analysisResult.recognizedObject}
                </span>
              </div>
              <p className="mb-2">{analysisResult.explanation}</p>
              <div className="text-xs text-slate-300 border-t border-slate-800/80 pt-1.5 italic">
                💬 <strong>Catatan Edukasi:</strong> {analysisResult.feedback}
              </div>
            </div>
          )}

          {/* Fallback / Interactive Self-Verification Options (Ensures 100% playable even without camera/API) */}
          <div className="mt-5 p-4 rounded-xl bg-slate-950/80 border border-slate-800">
            <div className="text-xs font-bold text-slate-300 mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>
                Jelaskan Hubungan Benda yang Kamu Tunjukkan dengan Konsep Ini:
              </span>
            </div>

            <div className="space-y-2">
              {challenge.selfCheckOptions.map((opt) => {
                const isSelected = selectedSelfCheckId === opt.id;
                let optStyle =
                  "bg-slate-900/90 border-slate-800 text-slate-300 hover:border-purple-500/40";
                if (isSelected) {
                  optStyle = opt.isRelated
                    ? "bg-emerald-950/60 border-emerald-500 text-emerald-200"
                    : "bg-red-950/60 border-red-500 text-red-200";
                }

                return (
                  <button
                    key={opt.id}
                    id={`btn-cam-selfcheck-${opt.id}`}
                    onClick={() => handleSelfCheckSubmit(opt.id)}
                    className={`w-full text-left p-3 rounded-lg border text-xs font-medium transition-all flex items-start gap-2.5 cursor-pointer ${optStyle}`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                        isSelected
                          ? opt.isRelated
                            ? "bg-emerald-500 text-slate-950"
                            : "bg-red-500 text-white"
                          : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {isSelected ? <Check className="w-3 h-3" /> : "•"}
                    </div>
                    <div className="flex-1">
                      <div>{opt.text}</div>
                      {isSelected && (
                        <div className="text-[11px] font-bold mt-1 text-slate-300">
                          {opt.reason}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
