/**
 * Service for analyzing camera snapshots using the backend Gemini Vision API endpoint.
 * Includes graceful offline and teacher-assisted fallbacks.
 */

export interface VisionAnalysisResult {
  recognizedObject: string;
  isRelated: boolean;
  confidence: "high" | "medium" | "low";
  explanation: string;
  feedback: string;
  fallbackMode?: boolean;
}

export async function analyzeCameraSnapshot(
  imageBase64: string,
  concept: string,
  challengePrompt: string,
  hintKeywords: string[]
): Promise<VisionAnalysisResult> {
  try {
    const response = await fetch("/api/analyze-vision", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        imageBase64,
        concept,
        challengePrompt,
        hintKeywords,
      }),
    });

    if (!response.ok) {
      throw new Error(`Server returned status ${response.status}`);
    }

    const data: VisionAnalysisResult = await response.json();
    return data;
  } catch (error: any) {
    console.warn("Vision API connection error, falling back to local review:", error);
    return {
      recognizedObject: "Snapshot Berhasil Ditangkap",
      isRelated: true,
      confidence: "medium",
      explanation:
        "Foto berhasil diambil oleh kamera. Silakan pilih opsi verifikasi mandiri di bawah untuk membuktikan hubungan benda ini dengan konsep " +
        concept +
        ".",
      feedback:
        "Kamera siap digunakan! AI menyarankan kamu mendiskusikan temuan ini bersama rekan sekelas.",
      fallbackMode: true,
    };
  }
}
