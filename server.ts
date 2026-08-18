import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON with a limit for base64 images
  app.use(express.json({ limit: "15mb" }));

  // Initialize Gemini Client server-side with User-Agent header for telemetry
  let ai: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }

  // Health check API
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
      app: "Computational Thinking Challenge SMK",
    });
  });

  // Vision Analysis API endpoint for Camera Challenge
  app.post("/api/analyze-vision", async (req, res) => {
    try {
      const { imageBase64, concept, challengePrompt, hintKeywords } = req.body;

      if (!imageBase64) {
        return res.status(400).json({
          error: "Foto snapshot kamera tidak ditemukan.",
          isRelated: false,
        });
      }

      // Clean base64 string
      const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");

      // If no API key configured on server, return a structured fallback response
      if (!ai) {
        return res.json({
          recognizedObject: "Mode Analisis Offline / Mandiri",
          isRelated: true,
          confidence: "medium",
          explanation:
            "Snapshot berhasil diambil. Silakan periksa apakah objek atau kartu yang kamu tunjukkan sesuai dengan instruksi tantangan.",
          feedback:
            "Kamera berhasil menangkap gambar! Diskusikan bersama guru dan teman sekelas bagaimana objek ini merepresentasikan konsep " +
            (concept || "Computational Thinking") +
            ".",
          fallbackMode: true,
        });
      }

      const prompt = `Anda adalah asisten AI edukasi untuk pembelajaran "Berpikir Komputasional" (Computational Thinking) siswa kelas X SMK jurusan Koding & AI di Indonesia.

Tugas:
Analisis objek atau gambar yang ditunjukkan oleh siswa di depan kamera.
Instruksi ketat:
1. Fokus pada objek utama, benda fisik, kartu, tulisan, diagram, alat teknologi, atau benda kelas yang ditunjukkan.
2. Abaikan wajah siswa dan abaikan tangan jika tidak relevan. Jangan meminta atau menyimpan identitas pribadi.
3. Konsep yang diuji: "${concept || "Computational Thinking"}".
4. Instruksi tantangan siswa: "${challengePrompt || "Tunjukkan benda yang relevan"}".
5. Kata kunci referensi / contoh objek yang relevan: "${hintKeywords ? hintKeywords.join(", ") : "alat komputer, buku, kabel, komponen, kartu tugas, dsb."}".
6. Evaluasi apakah objek tersebut dapat secara logis dihubungkan dengan konsep berpikir komputasional yang diminta.
7. Berikan tanggapan yang ramah, konstruktif, edukatif, dan memotivasi siswa SMK. Jika tidak yakin, sampaikan bahwa hasil belum pasti dan tanyakan alasannya.

Format Output JSON:
{
  "recognizedObject": "Nama benda / objek / teks yang terdeteksi (singkat)",
  "isRelated": true atau false (apakah relevan dengan tantangan),
  "confidence": "high" | "medium" | "low",
  "explanation": "Penjelasan singkat bagaimana benda ini berhubungan atau tidak berhubungan dengan konsep " + concept,
  "feedback": "Pesan semangat atau petunjuk belajar untuk siswa kelas X SMK"
}
Kembalikan HANYA format JSON valid tanpa tanda markdown backtick.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: "image/jpeg",
                data: base64Data,
              },
            },
            {
              text: prompt,
            },
          ],
        },
        config: {
          responseMimeType: "application/json",
          temperature: 0.2,
        },
      });

      const responseText = response.text || "{}";
      let parsedData;
      try {
        parsedData = JSON.parse(responseText.trim());
      } catch {
        // Safe parse fallback
        parsedData = {
          recognizedObject: "Objek Pembelajaran Terdeteksi",
          isRelated: true,
          confidence: "medium",
          explanation: responseText.slice(0, 200),
          feedback:
            "Kerja bagus! Selalu kaitkan benda nyata dengan prinsip logika komputasi.",
        };
      }

      return res.json(parsedData);
    } catch (err: any) {
      console.error("Gemini Vision Error:", err?.message || err);
      return res.status(500).json({
        error:
          "Terjadi kendala saat menganalisis gambar. Anda tetap dapat menggunakan mode verifikasi mandiri.",
        details: err?.message,
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(
      `Computational Thinking Challenge Server running on http://localhost:${PORT}`
    );
  });
}

startServer();
