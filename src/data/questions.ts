import {
  DecompositionQuestion,
  PatternQuestion,
  AbstractionQuestion,
  AlgorithmQuestion,
  CameraChallenge,
  BattleQuestion,
} from "../types";

// ============================================================================
// 1. DECOMPOSITION QUESTIONS (Pecah Masalah Menjadi Bagian Kecil)
// ============================================================================
export const DECOMPOSITION_QUESTIONS: DecompositionQuestion[] = [
  {
    id: "decomp-1",
    title: "Komputer di Lab Tidak Bisa Terhubung ke Internet",
    scenario:
      "Komputer workstation di Lab Koding SMK mendadak tidak bisa membuka website browser dan menampilkan icon no-internet. Bagaimana memecah masalah ini menjadi langkah pemeriksaan logis?",
    contextType: "jaringan",
    difficulty: "beginner",
    requiredCardsCount: 4,
    availableCards: [
      {
        id: "d1-1",
        text: "Periksa kabel LAN (RJ45) dan pastikan lampu indikator port menyala",
        isCorrect: true,
        orderIndex: 1,
        explanation: "Pemeriksaan fisik adalah lapisan paling dasar (Physical Layer).",
      },
      {
        id: "d1-2",
        text: "Cek konfigurasi IP Address dan Default Gateway di pengaturan jaringan OS",
        isCorrect: true,
        orderIndex: 2,
        explanation: "Mengecek apakah komputer mendapat IP DHCP dari router.",
      },
      {
        id: "d1-3",
        text: "Lakukan tes PING ke router dan alamat DNS Google (8.8.8.8)",
        isCorrect: true,
        orderIndex: 3,
        explanation: "Memverifikasi apakah paket data dapat keluar ke internet.",
      },
      {
        id: "d1-4",
        text: "Restart router atau hubungi administrator jaringan lab jika router down",
        isCorrect: true,
        orderIndex: 4,
        explanation: "Langkah akhir jika masalah ada di level server/gateway.",
      },
      {
        id: "d1-5",
        text: "Ganti wallpaper desktop menjadi gambar pemandangan",
        isCorrect: false,
        explanation: "Wallpaper tidak ada hubungannya dengan kartu jaringan atau koneksi internet.",
      },
      {
        id: "d1-6",
        text: "Buka aplikasi kalkulator untuk menghitung kecepatan internet",
        isCorrect: false,
        explanation: "Kalkulator tidak dapat memperbaiki konfigurasi jaringan.",
      },
      {
        id: "d1-7",
        text: "Beli mouse gaming RGB baru",
        isCorrect: false,
        explanation: "Mouse adalah perangkat input, tidak mempengaruhi konektivitas jaringan.",
      },
    ],
    explanation:
      "Dekomposisi pemecahan masalah jaringan dimulai dari pemeriksaan fisik (kabel), konfigurasi sistem (IP address), tes lalu lintas sinyal (Ping), hingga perangkat pusat (Router).",
    conceptTip:
      "Dekomposisi: Pisahkan sistem besar menjadi sub-sistem kecil (Fisik → Software OS → Protokol Sinyal → Server Pusat).",
  },
  {
    id: "decomp-2",
    title: "Membangun Proyek Website Profil Jurusan SMK",
    scenario:
      "Kelompok belajarmu ditugaskan membuat Website Profil Jurusan Koding & AI kelas X. Bagaimana kalian memecah proyek ini menjadi modul-modul pengerjaan?",
    contextType: "komputer",
    difficulty: "intermediate",
    requiredCardsCount: 4,
    availableCards: [
      {
        id: "d2-1",
        text: "Rancang Struktur & Navigasi (Wireframe Halaman Beranda, Jurusan, Portofolio Siswa)",
        isCorrect: true,
        orderIndex: 1,
        explanation: "Perencanaan tata letak dan navigasi adalah pondasi UI/UX.",
      },
      {
        id: "d2-2",
        text: "Kumpulkan Konten & Aset (Foto kegiatan lab, teks profil guru, prestasi)",
        isCorrect: true,
        orderIndex: 2,
        explanation: "Aset konten diperlukan sebelum mulai menulis kode tampilan.",
      },
      {
        id: "d2-3",
        text: "Koding Frontend (Buat tata letak responsif dengan HTML, CSS, dan JavaScript)",
        isCorrect: true,
        orderIndex: 3,
        explanation: "Membangun antarmuka interaktif yang dapat diakses pengguna.",
      },
      {
        id: "d2-4",
        text: "Pengujian & Hosting (Uji tampilan di smartphone/laptop lalu unggah ke server)",
        isCorrect: true,
        orderIndex: 4,
        explanation: "Testing dan deployment memastikan website dapat diakses publik.",
      },
      {
        id: "d2-5",
        text: "Meminta seluruh siswa sekolah membawa laptop sendiri ke kantin",
        isCorrect: false,
        explanation: "Tindakan ini tidak relevan dengan struktur pengembangan website.",
      },
      {
        id: "d2-6",
        text: "Menghapus seluruh file sistem operasi Windows",
        isCorrect: false,
        explanation: "Menghapus sistem operasi justru akan merusak komputer kerja.",
      },
    ],
    explanation:
      "Proyek perangkat lunak dipecah menjadi tahapan SDLC (Software Development Life Cycle): Perancangan → Pengumpulan Aset → Koding → Pengujian & Rilis.",
    conceptTip:
      "Dengan memecah tugas, anggota kelompok dapat membagi peran: Desainer UI, Penulis Konten, dan Frontend Developer.",
  },
  {
    id: "decomp-3",
    title: "Membuat Model AI Pendeteksi Masker di Pintu Masuk Sekolah",
    scenario:
      "Jurusan Koding & AI akan membuat sistem cerdas berbasis kamera yang mendeteksi apakah siswa memakai masker saat memasuki laboratorium. Bagilah tahapan AI pipeline ini!",
    contextType: "ai",
    difficulty: "expert",
    requiredCardsCount: 4,
    availableCards: [
      {
        id: "d3-1",
        text: "Pengumpulan Data Gambar (Foto wajah bermasker & tidak bermasker berbagai sudut)",
        isCorrect: true,
        orderIndex: 1,
        explanation: "Data adalah bahan bakar utama pembelajaran mesin (Machine Learning).",
      },
      {
        id: "d3-2",
        text: "Pelabelan & Pra-pemrosesan Data (Beri label 'Masker'/'Tanpa Masker' & seragamkan ukuran resolusi)",
        isCorrect: true,
        orderIndex: 2,
        explanation: "Membersihkan data agar komputer dapat membaca format matriks gambar.",
      },
      {
        id: "d3-3",
        text: "Pelatihan Model AI (Training model Vision menggunakan algoritma Convolutional Neural Network)",
        isCorrect: true,
        orderIndex: 3,
        explanation: "Proses model mempelajari pola visual dan bobot matematis.",
      },
      {
        id: "d3-4",
        text: "Integrasi Kamera & Notifikasi (Sambungkan ke live webcam dan beri bunyi alarm jika tanpa masker)",
        isCorrect: true,
        orderIndex: 4,
        explanation: "Deployment sistem AI ke perangkat keras di dunia nyata.",
      },
      {
        id: "d3-5",
        text: "Mewarnai kamera webcam dengan cat semprot warna hitam",
        isCorrect: false,
        explanation: "Menutup lensa kamera dengan cat akan membutakan input gambar AI.",
      },
      {
        id: "d3-6",
        text: "Mengganti jenis kabel colokan listrik menjadi kabel setrika",
        isCorrect: false,
        explanation: "Bukan merupakan bagian dari alur pembuatan sistem kecerdasan artifisial.",
      },
    ],
    explanation:
      "Alur Machine Learning dipecah menjadi: Dataset Collection → Data Preprocessing → Model Training → Real-time Deployment.",
    conceptTip:
      "Di SMK, sistem AI dibangun dengan memecah kompleksitas data, model matematika, dan implementasi hardware.",
  },
  {
    id: "decomp-4",
    title: "Mengamankan Akun Media Sosial & Email dari Serangan Phishing",
    scenario:
      "Banyak siswa menerima link palsu yang mengatasnamakan undian gratis. Bagilah langkah mitigasi keamanan siber untuk melindungi akun digitalmu!",
    contextType: "keamanan",
    difficulty: "intermediate",
    requiredCardsCount: 4,
    availableCards: [
      {
        id: "d4-1",
        text: "Verifikasi URL/Domain tautan (Pastikan domain resmi, bukan e-mail/web tiruan)",
        isCorrect: true,
        orderIndex: 1,
        explanation: "Langkah awal identifikasi phishing melalui inspeksi URL.",
      },
      {
        id: "d4-2",
        text: "Aktifkan Autentikasi Dua Faktor (2FA) menggunakan aplikasi Authenticator atau SMS OTP",
        isCorrect: true,
        orderIndex: 2,
        explanation: "2FA memastikan keamanan meski password sempat diketahui peretas.",
      },
      {
        id: "d4-3",
        text: "Ganti kata sandi dengan kombinasi kuat (Huruf besar, kecil, angka, simbol unik)",
        isCorrect: true,
        orderIndex: 3,
        explanation: "Kata sandi kuat mempersulit serangan brute-force.",
      },
      {
        id: "d4-4",
        text: "Laporkan tautan berbahaya ke tim IT / fitur lapor spam dan hapus pesan",
        isCorrect: true,
        orderIndex: 4,
        explanation: "Mencegah rekan lain menjadi korban tautan yang sama.",
      },
      {
        id: "d4-5",
        text: "Kirim password kamu ke kolom komentar akun orang lain",
        isCorrect: false,
        explanation: "Membagikan password di ruang publik adalah pelanggaran fatal keamanan siber.",
      },
      {
        id: "d4-6",
        text: "Klik tautan dan masukkan data kartu keluarga agar dapat hadiah",
        isCorrect: false,
        explanation: "Ini adalah jebakan phishing yang berbahaya.",
      },
    ],
    explanation:
      "Dekomposisi penanganan keamanan digital: Identifikasi URL → Pasang Benteng 2FA → Perkuat Kredensial → Laporkan Ancaman.",
    conceptTip:
      "Keamanan digital adalah gabungan dari ketelitian pengguna dan konfigurasi proteksi akun.",
  },
  {
    id: "decomp-5",
    title: "Perakitan Komputer PC Desktop di Bengkel SMK",
    scenario:
      "Siswa jurusan Koding & AI harus merakit unit PC baru untuk workstation laboratorium. Bagaimanakah memecah proses perakitan hardware ini?",
    contextType: "komputer",
    difficulty: "beginner",
    requiredCardsCount: 4,
    availableCards: [
      {
        id: "d5-1",
        text: "Pasang Processor (CPU), Thermal Paste, dan RAM ke Motherboard di luar casing",
        isCorrect: true,
        orderIndex: 1,
        explanation: "Memasang komponen inti lebih mudah dilakukan sebelum motherboard masuk casing.",
      },
      {
        id: "d5-2",
        text: "Pasang Power Supply Unit (PSU) dan I/O Shield ke dalam rangka casing",
        isCorrect: true,
        orderIndex: 2,
        explanation: "Menyiapkan jalur daya dan pelindung port belakang.",
      },
      {
        id: "d5-3",
        text: "Pasang Motherboard dan Storage (SSD NVMe/SATA) ke casing lalu kunci bautnya",
        isCorrect: true,
        orderIndex: 3,
        explanation: "Menempatkan papan utama dan media penyimpanan data.",
      },
      {
        id: "d5-4",
        text: "Sambungkan kabel daya 24-pin, 8-pin CPU, kabel front panel, dan GPU card",
        isCorrect: true,
        orderIndex: 4,
        explanation: "Menyambungkan seluruh jalur kelistrikan sebelum pengetesan BIOS.",
      },
      {
        id: "d5-5",
        text: "Cuci motherboard dengan air sabun dan spons cuci piring",
        isCorrect: false,
        explanation: "Air sabun akan menimbulkan korsleting dan merusak komponen elektronik.",
      },
      {
        id: "d5-6",
        text: "Bakar kabel casing dengan korek api agar lebih elastis",
        isCorrect: false,
        explanation: "Membakar isolasi kabel sangat berbahaya dan menyebabkan kebakaran.",
      },
    ],
    explanation:
      "Perakitan PC didekomposisi menjadi: Perakitan Komponen Inti Motherboard → Persiapan Casing/PSU → Pemasangan & Baut → Pengkabelan (Cable Management).",
    conceptTip:
      "Urutan perakitan yang terorganisir mencegah kerusakan pada pin prosesor yang sensitif.",
  },
  {
    id: "decomp-6",
    title: "Membuat Aplikasi Kasir Sederhana Berbasis Python",
    scenario:
      "Tugas koding kelas X adalah membuat program terminal kasir toko buku. Bagaimanakah kalian membagi komponen kode program?",
    contextType: "komputer",
    difficulty: "intermediate",
    requiredCardsCount: 4,
    availableCards: [
      {
        id: "d6-1",
        text: "Struktur Data Produk (Dictionary daftar buku, kode barang, dan harga)",
        isCorrect: true,
        orderIndex: 1,
        explanation: "Menyimpan database barang yang dijual.",
      },
      {
        id: "d6-2",
        text: "Modul Input Belanja (Perulangan while untuk memilih barang & jumlah)",
        isCorrect: true,
        orderIndex: 2,
        explanation: "Menerima pesanan pelanggan secara dinamis.",
      },
      {
        id: "d6-3",
        text: "Fungsi Kalkulasi (Menghitung subtotal, diskon member, dan pajak PPN)",
        isCorrect: true,
        orderIndex: 3,
        explanation: "Logika matematika transaksi kasir.",
      },
      {
        id: "d6-4",
        text: "Cetak Struk Transaksi (Format string nota belanja dan kembalian)",
        isCorrect: true,
        orderIndex: 4,
        explanation: "Menampilkan ringkasan pembayaran kepada pembeli.",
      },
      {
        id: "d6-5",
        text: "Mematikan monitor agar program kasir berjalan di alam mimpi",
        isCorrect: false,
        explanation: "Bukan merupakan logika pemrograman komputer.",
      },
      {
        id: "d6-6",
        text: "Mengetik huruf acak sebanyak 500 baris tanpa fungsi",
        isCorrect: false,
        explanation: "Kode acak hanya akan menghasilkan SyntaxError.",
      },
    ],
    explanation:
      "Aplikasi koding dipecah menjadi arsitektur modular: Data Store → Input Loop → Business Logic (Hitung) → Output Struk.",
    conceptTip:
      "Koding modular membuat kode mudah di-debug jika terjadi kesalahan perhitungan diskon.",
  },
];

// ============================================================================
// 2. PATTERN RECOGNITION QUESTIONS (Temukan Hubungan dan Pola Tersembunyi)
// ============================================================================
export const PATTERN_QUESTIONS: PatternQuestion[] = [
  // --- LEVEL 1: Pola Sederhana ---
  {
    id: "pat-1",
    title: "Pola Siklus Instruksi Komputer (Machine Cycle)",
    sequence: [
      { id: "p1-1", label: "FETCH", detail: "Ambil instruksi dari RAM" },
      { id: "p1-2", label: "DECODE", detail: "Terjemahkan instruksi" },
      { id: "p1-3", label: "EXECUTE", detail: "Jalankan instruksi di CPU" },
      { id: "p1-4", label: "FETCH", detail: "Ambil instruksi berikutnya" },
      { id: "p1-5", label: "DECODE", detail: "Terjemahkan instruksi" },
      { id: "p1-6", label: "?", detail: "Langkah berikutnya dalam siklus CPU?" },
    ],
    options: [
      {
        id: "opt-1",
        label: "EXECUTE",
        detail: "Jalankan instruksi",
        isCorrect: true,
        explanation:
          "Siklus pemrosesan CPU mengikuti pola berulang: Fetch → Decode → Execute → Fetch → Decode → EXECUTE.",
      },
      {
        id: "opt-2",
        label: "SHUTDOWN",
        detail: "Matikan sistem",
        isCorrect: false,
        explanation: "Komputer tidak langsung mati di tengah pemrosesan rutin.",
      },
      {
        id: "opt-3",
        label: "FORMAT SSD",
        detail: "Hapus penyimpanan",
        isCorrect: false,
        explanation: "Format drive bukan bagian dari siklus dasar instruksi CPU.",
      },
      {
        id: "opt-4",
        label: "RESTART ROUTER",
        detail: "Reset jaringan",
        isCorrect: false,
        explanation: "Router adalah perangkat jaringan terpisah.",
      },
    ],
    explanation:
      "Komputer bekerja dalam siklus abadi yang disebut 'Instruction Cycle' (Fetch, Decode, Execute). Pola ini berulang miliaran kali per detik pada CPU.",
    patternRule: "Pola Siklus 3 Tahap: [Fetch → Decode → Execute]",
    difficulty: "beginner",
    category: "hardware",
  },
  {
    id: "pat-2",
    title: "Pola Bilangan Biner & Kapasitas Memori (Pangkat 2)",
    sequence: [
      { id: "p2-1", label: "2 GB", detail: "2^1" },
      { id: "p2-2", label: "4 GB", detail: "2^2" },
      { id: "p2-3", label: "8 GB", detail: "2^3" },
      { id: "p2-4", label: "16 GB", detail: "2^4" },
      { id: "p2-5", label: "32 GB", detail: "2^5" },
      { id: "p2-6", label: "?", detail: "Berapa kapasitas RAM standar berikutnya?" },
    ],
    options: [
      {
        id: "opt-2a",
        label: "64 GB",
        detail: "2^6 = 32 × 2",
        isCorrect: true,
        explanation:
          "Kapasitas memori komputer berlipat ganda sesuai kelipatan biner 2^n. 32 GB × 2 = 64 GB.",
      },
      {
        id: "opt-2b",
        label: "40 GB",
        detail: "32 + 8",
        isCorrect: false,
        explanation: "Kapasitas RAM tidak bertambah 8 GB, melainkan dikalikan 2.",
      },
      {
        id: "opt-2c",
        label: "50 GB",
        detail: "Bilangan desimal",
        isCorrect: false,
        explanation: "Arsitektur biner digital tidak menggunakan basis desimal genap 50.",
      },
      {
        id: "opt-2d",
        label: "36 GB",
        detail: "32 + 4",
        isCorrect: false,
        explanation: "Pola kelipatan pangkat dua melompati angka 36.",
      },
    ],
    explanation:
      "Arsitektur digital komputer berbasis sistem biner (0 dan 1). Nilai pengalamatan memori selalu mengikuti rumus 2^n: 2, 4, 8, 16, 32, 64, 128, 256, dst.",
    patternRule: "Pola Barisan Geometri: Nilai dikalikan 2 (f(n) = f(n-1) × 2)",
    difficulty: "beginner",
    category: "logic",
  },
  {
    id: "pat-3",
    title: "Pola Struktur Tag HTML Halaman Web",
    sequence: [
      { id: "p3-1", label: "<html>", detail: "Tag Pembuka" },
      { id: "p3-2", label: "<head>", detail: "Tag Header" },
      { id: "p3-3", label: "</head>", detail: "Tag Tutup Header" },
      { id: "p3-4", label: "<body>", detail: "Tag Body" },
      { id: "p3-5", label: "</body>", detail: "Tag Tutup Body" },
      { id: "p3-6", label: "?", detail: "Tag penutup dokumen HTML yang benar?" },
    ],
    options: [
      {
        id: "opt-3a",
        label: "</html>",
        detail: "Penutup Root Document",
        isCorrect: true,
        explanation:
          "Dalam HTML, tag yang dibuka pertama kali (<html>) harus ditutup paling akhir (</html>) mengikuti prinsip LIFO (Last In First Out).",
      },
      {
        id: "opt-3b",
        label: "<exit>",
        detail: "Perintah keluar",
        isCorrect: false,
        explanation: "HTML tidak memiliki tag standar <exit>.",
      },
      {
        id: "opt-3c",
        label: "<finish>",
        detail: "Perintah selesai",
        isCorrect: false,
        explanation: "Penutup dokumen harus menggunakan format nama tag dengan garis miring (</name>).",
      },
      {
        id: "opt-3d",
        label: "<script>",
        detail: "Tag koding",
        isCorrect: false,
        explanation: "<script> adalah tag eksekusi koding, bukan penutup hierarki dokumen.",
      },
    ],
    explanation:
      "Struktur dokumen HTML memiliki pola bersarang (nesting tree) berpasangan: <tag>...</tag>. Tag terluar harus ditutup pada baris paling akhir.",
    patternRule: "Pola Berpasangan: <Tag> ... </Tag>",
    difficulty: "beginner",
    category: "code",
  },

  // --- LEVEL 2: Pola Kombinasi ---
  {
    id: "pat-4",
    title: "Pola Pengalamatan IP Subnet Kelas C (Host ID)",
    sequence: [
      { id: "p4-1", label: "192.168.1.10", detail: "PC Siswa 1 (Genap +2)" },
      { id: "p4-2", label: "192.168.1.12", detail: "PC Siswa 2" },
      { id: "p4-3", label: "192.168.1.14", detail: "PC Siswa 3" },
      { id: "p4-4", label: "192.168.1.16", detail: "PC Siswa 4" },
      { id: "p4-5", label: "192.168.1.18", detail: "PC Siswa 5" },
      { id: "p4-6", label: "?", detail: "IP komputer siswa ke-6 sesuai pola lab?" },
    ],
    options: [
      {
        id: "opt-4a",
        label: "192.168.1.20",
        detail: "18 + 2 = 20",
        isCorrect: true,
        explanation: "Octet terakhir (Host ID) memiliki pola aritmatika bertambah +2 secara konsisten.",
      },
      {
        id: "opt-4b",
        label: "192.168.2.1",
        detail: "Pindah subnet",
        isCorrect: false,
        explanation: "Komputer dalam satu lab yang sama tetap berada pada subnet 192.168.1.x.",
      },
      {
        id: "opt-4c",
        label: "192.168.1.19",
        detail: "Bertambah 1",
        isCorrect: false,
        explanation: "Pola lab menggunakan interval langkah +2 (hanya IP genap).",
      },
      {
        id: "opt-4d",
        label: "10.0.0.1",
        detail: "IP Kelas A",
        isCorrect: false,
        explanation: "Rentang jaringan tidak berubah menjadi IP Kelas A.",
      },
    ],
    explanation:
      "Administrator jaringan sering mengalokasikan IP statis dengan pola kelipatan tertentu agar pemetaan perangkat server, printer, dan workstation mudah dilacak.",
    patternRule: "Pola Aritmatika: [Network IP Tetap, Host ID +2]",
    difficulty: "intermediate",
    category: "security",
  },
  {
    id: "pat-5",
    title: "Pola Logika Percabangan Koding (If - Else Ladder)",
    sequence: [
      { id: "p5-1", label: "if (nilai >= 90)", detail: "Grade A" },
      { id: "p5-2", label: "else if (nilai >= 80)", detail: "Grade B" },
      { id: "p5-3", label: "else if (nilai >= 70)", detail: "Grade C" },
      { id: "p5-4", label: "else if (nilai >= 60)", detail: "Grade D" },
      { id: "p5-5", label: "?", detail: "Blok penutup terakhir untuk menangani sisa kondisi?" },
    ],
    options: [
      {
        id: "opt-5a",
        label: "else { // Grade E / Remidial }",
        detail: "Fallback kondisi akhir",
        isCorrect: true,
        explanation:
          "Pola percabangan tangga (if-else ladder) diakhiri dengan klausa 'else' tunggal tanpa kondisi untuk menangkap semua nilai yang tidak memenuhi syarat di atasnya.",
      },
      {
        id: "opt-5b",
        label: "while (true)",
        detail: "Perulangan tanpa henti",
        isCorrect: false,
        explanation: "while adalah struktur perulangan (looping), bukan penutup cabang kondisi.",
      },
      {
        id: "opt-5c",
        label: "then if (nilai < 50)",
        detail: "Sintaks tidak valid",
        isCorrect: false,
        explanation: "'then if' bukan sintaks standar dalam bahasa pemrograman C/Java/JS/Python.",
      },
      {
        id: "opt-5d",
        label: "stop()",
        detail: "Perintah berhenti",
        isCorrect: false,
        explanation: "Struktur logika membutuhkan blok penampung kondisi bawaan 'else'.",
      },
    ],
    explanation:
      "Pola pengambilan keputusan koding: Evaluasi kondisi bertingkat dari nilai tertinggi, lalu sediakan blok default 'else' sebagai jalan keluar terakhir.",
    patternRule: "Pola Kondisional: if → else if → ... → else",
    difficulty: "intermediate",
    category: "code",
  },
  {
    id: "pat-6",
    title: "Pola Format Warna Heksadesimal CSS (RGB Channel)",
    sequence: [
      { id: "p6-1", label: "#FF0000", detail: "Merah Penuh (Red)" },
      { id: "p6-2", label: "#00FF00", detail: "Hijau Penuh (Green)" },
      { id: "p6-3", label: "#0000FF", detail: "Biru Penuh (Blue)" },
      { id: "p6-4", label: "#FFFF00", detail: "Kuning (Red + Green)" },
      { id: "p6-5", label: "#00FFFF", detail: "Cyan (Green + Blue)" },
      { id: "p6-6", label: "?", detail: "Kombinasi warna Magenta (Red + Blue) dalam pola heksadesimal?" },
    ],
    options: [
      {
        id: "opt-6a",
        label: "#FF00FF",
        detail: "R: FF, G: 00, B: FF",
        isCorrect: true,
        explanation:
          "Dalam heksadesimal 6 digit (#RRGGBB), Magenta adalah gabungan Red (FF) dan Blue (FF) dengan Green (00).",
      },
      {
        id: "opt-6b",
        label: "#FFFFFF",
        detail: "Putih",
        isCorrect: false,
        explanation: "#FFFFFF adalah warna Putih bersih (semua channel FF).",
      },
      {
        id: "opt-6c",
        label: "#000000",
        detail: "Hitam",
        isCorrect: false,
        explanation: "#000000 adalah warna Hitam pekat tanpa cahaya.",
      },
      {
        id: "opt-6d",
        label: "#FF8800",
        detail: "Oranye",
        isCorrect: false,
        explanation: "FF8800 adalah warna oranye, bukan magenta murni.",
      },
    ],
    explanation:
      "Pola warna digital di layar IFP/komputer menggunakan matriks RGB 24-bit. Memahami pola bit warna memudahkan koding desain grafis dan web.",
    patternRule: "Pola Channel RGB: Dua digit heksadesimal per komponen (#RRGGBB)",
    difficulty: "intermediate",
    category: "logic",
  },

  // --- LEVEL 3: Pola Analisis Mendalam ---
  {
    id: "pat-7",
    title: "Pola Penurunan Nilai Loss pada Pelatihan Model AI (Epoch Training)",
    sequence: [
      { id: "p7-1", label: "Epoch 1: Loss 0.85", detail: "Akurasi Rendah" },
      { id: "p7-2", label: "Epoch 2: Loss 0.65", detail: "Penurunan -0.20" },
      { id: "p7-3", label: "Epoch 3: Loss 0.48", detail: "Penurunan -0.17" },
      { id: "p7-4", label: "Epoch 4: Loss 0.34", detail: "Penurunan -0.14" },
      { id: "p7-5", label: "Epoch 5: Loss 0.23", detail: "Penurunan -0.11" },
      { id: "p7-6", label: "?", detail: "Berapa estimasi nilai loss pada Epoch 6 jika model konvergen normal?" },
    ],
    options: [
      {
        id: "opt-7a",
        label: "Epoch 6: Loss ~0.15",
        detail: "Penurunan bertahap melandai (-0.08)",
        isCorrect: true,
        explanation:
          "Dalam AI training, gradien loss turun cepat di awal lalu melandai secara logaritmik saat mendekati titik optimal konvergensi.",
      },
      {
        id: "opt-7b",
        label: "Epoch 6: Loss 0.99",
        detail: "Lonjakan drastis",
        isCorrect: false,
        explanation: "Loss yang melonjak drastis ke 0.99 menandakan model meledak (exploding gradient) atau error fatal.",
      },
      {
        id: "opt-7c",
        label: "Epoch 6: Loss -0.50",
        detail: "Angka negatif",
        isCorrect: false,
        explanation: "Fungsi Loss standar (seperti Cross-Entropy atau MSE) tidak pernah bernilai negatif.",
      },
      {
        id: "opt-7d",
        label: "Epoch 6: Loss 0.23",
        detail: "Tidak berubah sama sekali",
        isCorrect: false,
        explanation: "Model masih dalam fase pembelajaran aktif dengan penurunan teratur.",
      },
    ],
    explanation:
      "Pola pembelajaran mesin (Machine Learning) menunjukkan kurva konvergensi: penurunan kesalahan (error/loss) melambat seiring bertambahnya iterasi (epoch).",
    patternRule: "Pola Peluruhan Eksponensial / Konvergensi AI: Nilai delta mengecil perlahan mendekati nol",
    difficulty: "expert",
    category: "ai",
  },
  {
    id: "pat-8",
    title: "Pola Kompleksitas Waktu Algoritma (Big O Notation)",
    sequence: [
      { id: "p8-1", label: "1 Data = 1 Detik", detail: "O(n)" },
      { id: "p8-2", label: "2 Data = 2 Detik", detail: "O(n)" },
      { id: "p8-3", label: "4 Data = 4 Detik", detail: "O(n)" },
      { id: "p8-4", label: "8 Data = 8 Detik", detail: "O(n)" },
      { id: "p8-5", label: "16 Data = 16 Detik", detail: "O(n)" },
      { id: "p8-6", label: "?", detail: "Waktu eksekusi untuk 100 data dengan pola linear O(n)?" },
    ],
    options: [
      {
        id: "opt-8a",
        label: "100 Detik",
        detail: "Waktu sebanding lurus dengan jumlah data (Linear)",
        isCorrect: true,
        explanation:
          "Kompleksitas O(n) berarti waktu proses berbanding lurus 1:1 terhadap jumlah elemen data.",
      },
      {
        id: "opt-8b",
        label: "10.000 Detik",
        detail: "100^2 = Kuadrat O(n²)",
        isCorrect: false,
        explanation: "10.000 detik adalah pola kuadrat O(n²), bukan linear O(n).",
      },
      {
        id: "opt-8c",
        label: "1 Detik",
        detail: "Konstan O(1)",
        isCorrect: false,
        explanation: "1 detik adalah waktu konstan O(1) seperti akses indeks hash map.",
      },
      {
        id: "opt-8d",
        label: "0 Detik",
        detail: "Mustahil",
        isCorrect: false,
        explanation: "Pemrosesan 100 data selalu memerlukan siklus clock CPU.",
      },
    ],
    explanation:
      "Mengenali pola pertumbuhan data (Big O) adalah keterampilan inti programmer untuk memastikan aplikasi tidak menjadi lambat saat pengguna membludak.",
    patternRule: "Pola Hubungan Linear: Waktu = k × Jumlah Data",
    difficulty: "expert",
    category: "code",
  },
];

// ============================================================================
// 3. ABSTRACTION QUESTIONS (Pilih Informasi Penting, Abaikan Pengganggu)
// ============================================================================
export const ABSTRACTION_QUESTIONS: AbstractionQuestion[] = [
  {
    id: "abs-1",
    title: "Membeli Laptop untuk Mengetik Dokumen & Administrasi Sekolah",
    goal: "Menentukan laptop hemat anggaran yang mumpuni khusus untuk mengetik laporan, mengolah spreadsheet Excel, dan browsing jurnal di perpustakaan SMK.",
    context:
      "Seorang staf tata usaha membutuhkan laptop. Penjual toko memberikan banyak rincian spesifikasi.",
    difficulty: "beginner",
    informationCards: [
      {
        id: "a1-1",
        label: "Kenyamanan Keyboard & Daya Tahan Baterai",
        detail: "Keyboard ergonomis dan baterai 8 jam untuk mengetik seharian.",
        isEssential: true,
        feedback: "PENTING! Kenyamanan mengetik dan ketahanan baterai adalah faktor utama pekerjaan administrasi.",
      },
      {
        id: "a1-2",
        label: "Kapasitas RAM 8 GB & SSD Penyimpanan",
        detail: "Cukup untuk membuka Word, Excel, dan puluhan tab browser tanpa lag.",
        isEssential: true,
        feedback: "PENTING! Memastikan aplikasi perkantoran berjalan lancar dan booting cepat.",
      },
      {
        id: "a1-3",
        label: "Kartu Grafis GPU Gaming RTX 4090",
        detail: "GPU kelas monster untuk game 3D berat & ray tracing.",
        isEssential: false,
        feedback: "TIDAK PENTING! GPU mahal hanya memboroskan anggaran karena mengetik dokumen tidak membutuhkan grafis 3D.",
      },
      {
        id: "a1-4",
        label: "Lampu LED RGB Warna-Warni di Bawah Casing",
        detail: "Hiasan lampu kelap-kelip gaming.",
        isEssential: false,
        feedback: "TIDAK PENTING! Lampu kosmetik tidak meningkatkan kinerja pengetikan dokumen sama sekali.",
      },
      {
        id: "a1-5",
        label: "Warna Stiker Kardus Pembungkus Laptop",
        detail: "Kardus coklat dengan logo kemasan.",
        isEssential: false,
        feedback: "TIDAK PENTING! Kardus akan disimpan dan tidak mempengaruhi performa laptop.",
      },
      {
        id: "a1-6",
        label: "Kualitas Layar Anti-Glare (Tidak Silau)",
        detail: "Layar nyaman di mata saat membaca teks berjam-jam.",
        isEssential: true,
        feedback: "PENTING! Menjaga kesehatan mata staf yang membaca teks dokumen dalam durasi panjang.",
      },
    ],
    explanation:
      "Abstraksi menyaring kebutuhan inti (Keyboard, RAM/SSD, Layar) dan membuang detail mubazir (GPU Gaming Rp30 Juta, Lampu RGB, Kemasan).",
    conceptTip:
      "Fokus pada fungsi utama (Goal), bukan pada fitur tambahan yang tidak berdampak pada tujuan.",
  },
  {
    id: "abs-2",
    title: "Merancang Database Siswa untuk Sistem Presensi Wajah AI",
    goal: "Menentukan atribut data yang benar-benar esensial untuk disimpan dalam database presensi otomatis di pintu gerbang sekolah.",
    context:
      "Tim AI SMK sedang membuat struktur tabel data di MySQL untuk mencatat kehadiran siswa.",
    difficulty: "intermediate",
    informationCards: [
      {
        id: "a2-1",
        label: "NISN & Nama Lengkap Siswa",
        detail: "Pengenal unik dan identitas resmi siswa.",
        isEssential: true,
        feedback: "PENTING! NISN adalah kunci primer (Primary Key) untuk membedakan setiap siswa.",
      },
      {
        id: "a2-2",
        label: "Vektor Embedding Wajah (Data Matriks AI)",
        detail: "Representasi angka fitur wajah hasil ekstraksi kamera.",
        isEssential: true,
        feedback: "PENTING! Digunakan model AI untuk mencocokkan wajah saat siswa lewat di depan kamera.",
      },
      {
        id: "a2-3",
        label: "Waktu & Tanggal Scan (Timestamp)",
        detail: "Waktu presensi masuk atau pulang.",
        isEssential: true,
        feedback: "PENTING! Data pokok untuk merekam jam kehadiran dan status keterlambatan.",
      },
      {
        id: "a2-4",
        label: "Ukuran Sepatu dan Merk Kaos Kaki Siswa",
        detail: "Informasi pakaian santai.",
        isEssential: false,
        feedback: "TIDAK PENTING! Ukuran sepatu tidak ada kaitannya dengan identifikasi wajah dan presensi kehadiran.",
      },
      {
        id: "a2-5",
        label: "Judul Film Kartun Favorit Saat SD",
        detail: "Data kenangan masa lalu.",
        isEssential: false,
        feedback: "TIDAK PENTING! Hanya membuang kapasitas penyimpanan database server.",
      },
      {
        id: "a2-6",
        label: "Warna Cat Tembok Kamar Tidur Siswa",
        detail: "Detail privasi rumah.",
        isEssential: false,
        feedback: "TIDAK PENTING! Tidak relevan dan melanggar prinsip minimisasi data privasi.",
      },
    ],
    explanation:
      "Prinsip Abstraksi Basis Data: Simpan hanya data yang memiliki relasi langsung dengan logika sistem presensi (NISN, Embedding Wajah, Timestamp).",
    conceptTip:
      "Dalam rekayasa data & AI, data yang tidak relevan disebut 'noise' dan harus disingkirkan.",
  },
  {
    id: "abs-3",
    title: "Mengamankan Server Web Sekolah dari Serangan Siber (Security Hardening)",
    goal: "Memilih konfigurasi keamanan yang paling krusial untuk mencegah web sekolah diretas atau disusupi malware.",
    context:
      "Server web jurusan Koding SMK baru saja di-deploy ke internet publik.",
    difficulty: "expert",
    informationCards: [
      {
        id: "a3-1",
        label: "Sertifikat Enkripsi SSL/HTTPS & Firewall Port",
        detail: "Mengenkripsi data login dan menutup port terbuka yang tidak dipakai.",
        isEssential: true,
        feedback: "PENTING! Mencegah penyadapan password dan serangan scan port terbuka.",
      },
      {
        id: "a3-2",
        label: "Pembaruan Patch Keamanan OS & Web Server Rutin",
        detail: "Menutup celah kerentanan zero-day yang diketahui hacker.",
        isEssential: true,
        feedback: "PENTING! Lebih dari 80% serangan mengeksploitasi software server yang usang.",
      },
      {
        id: "a3-3",
        label: "Validasi & Sanitasi Input Form (Cegah SQL Injection)",
        detail: "Menyaring karakter berbahaya seperti kutip tunggal dan script tag.",
        isEssential: true,
        feedback: "PENTING! Memblokir kode injeksi yang dapat mencuri seluruh isi database.",
      },
      {
        id: "a3-4",
        label: "Warna Lampu Indikator Server di Rak Lab",
        detail: "Lampu LED biru atau hijau di panel fisik.",
        isEssential: false,
        feedback: "TIDAK PENTING! Warna lampu tidak membatasi lalu lintas serangan hacker di internet.",
      },
      {
        id: "a3-5",
        label: "Desain Font Huruf pada Buku Manual Server",
        detail: "Font serif atau sans-serif pada kertas panduan.",
        isEssential: false,
        feedback: "TIDAK PENTING! Tipografi buku manual tidak melindungi paket jaringan server.",
      },
      {
        id: "a3-6",
        label: "Merk Pengharum Ruangan di Ruang Server",
        detail: "Aroma lemon atau kopi di lab.",
        isEssential: false,
        feedback: "TIDAK PENTING! Pengharum ruangan tidak berpengaruh pada keamanan sistem komputer.",
      },
    ],
    explanation:
      "Abstraksi Keamanan Siber: Memisahkan lapisan logika pertahanan (Enkripsi, Patch, Sanitasi) dari kondisi fisik kosmetik yang tidak berpengaruh pada sistem jaringan.",
    conceptTip:
      "Saat mengevaluasi risiko, eliminasi faktor non-teknis agar tim fokus pada titik rawan yang sebenarnya.",
  },
  {
    id: "abs-4",
    title: "Merancang Antarmuka (UI) Aplikasi Kasir Touchscreen di IFP",
    goal: "Memilih elemen antarmuka yang paling penting agar kasir kantin SMK dapat melayani antrean siswa dengan cepat tanpa salah tekan.",
    context:
      "Aplikasi akan dioperasikan pada layar sentuh besar di kasir kantin kejujuran sekolah.",
    difficulty: "intermediate",
    informationCards: [
      {
        id: "a4-1",
        label: "Tombol Menu Produk Berukuran Besar dengan Gambar Jelas & Harga",
        detail: "Area sentuh minimal 60px agar mudah ditekan jari tanpa meleset.",
        isEssential: true,
        feedback: "PENTING! Mempercepat proses pemesanan pada layar sentuh/IFP.",
      },
      {
        id: "a4-2",
        label: "Daftar Keranjang Belanja & Total Harga Otomatis Terkalkulasi",
        detail: "Menampilkan barang yang dipilih dan nominal yang harus dibayar.",
        isEssential: true,
        feedback: "PENTING! Informasi utama yang harus dicek kasir dan pembeli.",
      },
      {
        id: "a4-3",
        label: "Tombol Konfirmasi Pembayaran (Tunai / QRIS) yang Kontras",
        detail: "Aksi final untuk menyelesaikan transaksi secara tegas.",
        isEssential: true,
        feedback: "PENTING! Memastikan aliran transaksi selesai dengan jelas.",
      },
      {
        id: "a4-4",
        label: "Animasi Burung Terbang Berputar-putar di Tengah Layar",
        detail: "Animasi 3D bergerak terus-menerus.",
        isEssential: false,
        feedback: "TIDAK PENTING! Animasi mengganggu pandangan kasir dan memperlambat antrean transaksi.",
      },
      {
        id: "a4-5",
        label: "Teks Paragraf Sejarah Lengkap Kantin Sejak Tahun 1985",
        detail: "Teks panjang 500 kata di halaman kasir.",
        isEssential: false,
        feedback: "TIDAK PENTING! Tidak ada pelanggan yang membaca sejarah kantin saat sedang membayar makanan.",
      },
    ],
    explanation:
      "Abstraksi Desain UI/UX: Singkirkan elemen distraksi (animasi berlebihan, teks dongeng) dan prioritaskan kontrol utama (Tombol sentuh besar, Keranjang, Tombol Bayar).",
    conceptTip:
      "Desain yang baik adalah desain yang tidak menyisakan elemen yang tidak perlu (Less is More).",
  },
];

// ============================================================================
// 4. ALGORITHM QUESTIONS (Urutkan Langkah Logis Solusi)
// ============================================================================
export const ALGORITHM_QUESTIONS: AlgorithmQuestion[] = [
  {
    id: "alg-1",
    title: "Algoritma Menghidupkan Komputer Laboratorium SMK",
    scenario:
      "Urutkan langkah-langkah yang benar dan aman untuk menyalakan komputer workstation di laboratorium sebelum praktikum dimulai!",
    difficulty: "beginner",
    contextType: "hardware",
    correctSteps: [
      {
        id: "step-1",
        text: "1. Pastikan kabel power terhubung ke stabilizer / stop kontak listrik dan nyalakan saklar stabilizer",
        hint: "Sumber daya listrik harus aktif terlebih dahulu.",
      },
      {
        id: "step-2",
        text: "2. Tekan tombol Power pada monitor untuk mengaktifkan display layar",
        hint: "Nyalakan layar agar status booting terlihat.",
      },
      {
        id: "step-3",
        text: "3. Tekan tombol Power pada CPU casing komputer",
        hint: "Menyalakan motherboard dan komponen prosesor.",
      },
      {
        id: "step-4",
        text: "4. Tunggu proses POST (Power-On Self-Test) dan booting Sistem Operasi hingga muncul layar login",
        hint: "OS dimuat dari SSD ke RAM.",
      },
      {
        id: "step-5",
        text: "5. Masukkan username dan password siswa untuk masuk ke desktop praktikum",
        hint: "Autentikasi akun pengguna.",
      },
    ],
    distractorSteps: [
      {
        id: "dist-1",
        text: "Cabut paksa kabel listrik saat lampu indikator CPU berkedip",
        reason: "Mencabut kabel saat booting dapat merusak file sistem OS.",
      },
      {
        id: "dist-2",
        text: "Tekan tombol Reset berulang kali secepat mungkin",
        reason: "Menekan reset terus-menerus mengganggu inisialisasi BIOS.",
      },
    ],
    explanation:
      "Algoritma penyalaan komputer: Daya Listrik Utama → Display Layar → Daya CPU → Booting Sistem → Login Pengguna.",
    conceptTip:
      "Jika langkah diacak (misal login sebelum menyalakan listrik), sistem tidak akan pernah bekerja.",
  },
  {
    id: "alg-2",
    title: "Algoritma Mengirim Tugas Koding via Email Resmi Sekolah",
    scenario:
      "Siswa harus mengirimkan file proyek Python 'tugas_kasir.py' ke email guru dengan format etika digital yang benar.",
    difficulty: "beginner",
    contextType: "aplikasi",
    correctSteps: [
      {
        id: "step-2-1",
        text: "1. Buka aplikasi browser atau email client dan klik tombol 'Tulis' / 'Compose'",
        hint: "Membuka jendela pesan baru.",
      },
      {
        id: "step-2-2",
        text: "2. Ketik alamat email resmi guru di kolom 'Kepada' (To) dan isi Subjek dengan format: [TUGAS_KODING_NAMA_KELAS]",
        hint: "Identitas penerima dan judul pesan yang jelas.",
      },
      {
        id: "step-2-3",
        text: "3. Tulis salam pembuka, pengantar singkat laporan, dan identitas diri di badan email",
        hint: "Etika komunikasi digital formal.",
      },
      {
        id: "step-2-4",
        text: "4. Lampirkan (Attach) file source code tugas yang telah dicek kelengkapannya",
        hint: "Mengunggah berkas yang ditugaskan.",
      },
      {
        id: "step-2-5",
        text: "5. Periksa kembali kelengkapan lalu klik tombol 'Kirim' (Send) dan pastikan muncul di kotak 'Terkirim'",
        hint: "Verifikasi akhir pengiriman.",
      },
    ],
    distractorSteps: [
      {
        id: "dist-2-1",
        text: "Kirim email tanpa subjek dan tanpa melampirkan file tugas",
        reason: "Email tanpa subjek dan tanpa lampiran akan membingungkan guru.",
      },
    ],
    explanation:
      "Algoritma pengiriman email: Buka Editor → Isi Penerima & Subjek → Tulis Pesan Sopan → Lampirkan File → Kirim & Verifikasi.",
    conceptTip:
      "Algoritma mengajarkan urutan kerja prosedural yang rapi dan profesional.",
  },
  {
    id: "alg-3",
    title: "Alur Pelatihan Model Machine Learning AI (Vision Classifier)",
    scenario:
      "Urutkan siklus kerja baku dalam mengembangkan model AI pengenal pola gambar di jurusan Koding & AI SMK!",
    difficulty: "expert",
    contextType: "ai",
    correctSteps: [
      {
        id: "step-3-1",
        text: "1. Data Collection: Kumpulkan ribuan sampel foto objek dari berbagai sudut pencahayaan",
        hint: "Tahap pengumpulan dataset.",
      },
      {
        id: "step-3-2",
        text: "2. Data Preprocessing: Resizing gambar, normalisasi nilai piksel (0-1), dan pelabelan anotasi",
        hint: "Standardisasi format data input.",
      },
      {
        id: "step-3-3",
        text: "3. Data Splitting: Bagi dataset menjadi data latih (Train 80%) dan data uji (Test/Validation 20%)",
        hint: "Mencegah kecurangan evaluasi model.",
      },
      {
        id: "step-3-4",
        text: "4. Model Training: Latih arsitektur neural network dengan fungsi loss dan optimizer",
        hint: "Model memperbarui bobot matematika.",
      },
      {
        id: "step-3-5",
        text: "5. Model Evaluation & Deployment: Uji akurasi dengan data baru lalu ekspor model ke aplikasi kamera",
        hint: "Uji performa dan rilis ke produksi.",
      },
    ],
    distractorSteps: [
      {
        id: "dist-3-1",
        text: "Langsung deploy model kosong ke kamera tanpa melatih data sama sekali",
        reason: "Model tanpa pelatihan tidak memiliki bobot pola dan akan menghasilkan prediksi acak.",
      },
    ],
    explanation:
      "Standar pipeline AI: Kumpulkan Data → Bersihkan Data → Pisahkan Data Latih/Uji → Latih Model → Evaluasi Akurasi & Deployment.",
    conceptTip:
      "Setiap tahap dalam pipeline AI memiliki input dan output yang bergantung pada tahap sebelumnya.",
  },
  {
    id: "alg-4",
    title: "Algoritma Menangani Laptop yang Terkena Tumpahan Air Minum",
    scenario:
      "Saat jam istirahat di kelas, botol air minum tumpah mengenai keyboard laptop temanmu. Urutkan tindakan darurat pertolongan pertama pada perangkat elektronik!",
    difficulty: "intermediate",
    contextType: "hardware",
    correctSteps: [
      {
        id: "step-4-1",
        text: "1. Segera tekan dan tahan tombol power selama 5-10 detik untuk mematikan laptop seketika (Hard Shutdown)",
        hint: "Matikan aliran listrik secepat mungkin untuk mencegah korsleting jalur sirkuit.",
      },
      {
        id: "step-4-2",
        text: "2. Cabut kabel charger adaptor dan lepaskan seluruh perangkat USB eksternal",
        hint: "Hilangkan semua sumber daya listrik dari luar.",
      },
      {
        id: "step-4-3",
        text: "3. Balikkan laptop membentuk huruf 'V' terbalik (posisi tenda) di atas kain kering atau handuk",
        hint: "Gravitasi membantu cairan keluar dari celah keyboard tanpa masuk ke motherboard.",
      },
      {
        id: "step-4-4",
        text: "4. Lap sisa cairan di permukaan luar dengan kain microfiber dan JANGAN langsung menyalakannya",
        hint: "Jangan terburu-buru menyalakan laptop yang masih basah di bagian dalam.",
      },
      {
        id: "step-4-5",
        text: "5. Biarkan mengering di tempat bersirkulasi udara minimal 24-48 jam atau bawa ke teknisi lab untuk dibersihkan alkohol isopropyl",
        hint: "Pastikan cairan benar-benar menguap sebelum dinyalakan kembali.",
      },
    ],
    distractorSteps: [
      {
        id: "dist-4-1",
        text: "Langsung nyalakan laptop dan gunakan hair dryer panas tinggi ke lubang baterai",
        reason: "Panas hair dryer dapat melelehkan tuts keyboard dan menyalakan laptop basah memicu korsleting fatal.",
      },
    ],
    explanation:
      "Prosedur darurat perangkat elektronik: Putus Arus Daya Seketika → Cabut Adaptor → Posisi Pembuangan Cairan → Pengeringan Bertahap → Verifikasi Teknisi.",
    conceptTip:
      "Algoritma keselamatan kerja (K3) komputer dirancang untuk meminimalkan kerusakan permanen.",
  },
  {
    id: "alg-5",
    title: "Algoritma Pencarian Biner (Binary Search)",
    scenario:
      "Kamu mencari nama seorang siswa dalam buku induk siswa berisi 1.000 nama yang SUDAH TERURUT RAPI dari A sampai Z. Urutkan logika Binary Search yang efisien!",
    difficulty: "expert",
    contextType: "coding",
    correctSteps: [
      {
        id: "step-5-1",
        text: "1. Tentukan batas awal (Low = 0) dan batas akhir (High = n - 1) dari seluruh daftar terurut",
        hint: "Inisialisasi rentang pencarian.",
      },
      {
        id: "step-5-2",
        text: "2. Hitung titik tengah (Mid = (Low + High) / 2) dan periksa nama di posisi Mid tersebut",
        hint: "Membagi dua ruang pencarian.",
      },
      {
        id: "step-5-3",
        text: "3. JIKA nama di Mid SAMA DENGAN nama target, MAKA pencarian berhasil dan kembalikan posisinya",
        hint: "Kondisi target ditemukan.",
      },
      {
        id: "step-5-4",
        text: "4. JIKA nama target secara alfabetis LEBIH KECIL dari Mid, MAKA persempit pencarian ke paruh kiri (High = Mid - 1)",
        hint: "Membuang setengah bagian kanan.",
      },
      {
        id: "step-5-5",
        text: "5. JIKA nama target LEBIH BESAR, MAKA persempit ke paruh kanan (Low = Mid + 1) lalu ulangi langkah dari nomor 2",
        hint: "Membuang setengah bagian kiri dan mengulang loop.",
      },
    ],
    distractorSteps: [
      {
        id: "dist-5-1",
        text: "Buka halaman acak berulang kali tanpa mencatat batas atas dan bawah",
        reason: "Pencarian acak tidak memiliki kepastian waktu dan sangat tidak efisien.",
      },
    ],
    explanation:
      "Algoritma Binary Search memiliki kompleksitas logaritmik O(log n). Dengan membelah dua daftar terurut di setiap langkah, 1.000 data dapat ditemukan maksimal dalam 10 kali tebakan.",
    conceptTip:
      "Syarat mutlak Binary Search: Data harus sudah dalam kondisi terurut (Sorted).",
  },
  {
    id: "alg-6",
    title: "Algoritma Menghubungkan Laptop ke Jaringan WiFi Tersembunyi (Hidden SSID)",
    scenario:
      "Laboratorium memiliki jaringan WiFi khusus guru yang namanya disembunyikan untuk keamanan. Urutkan langkah konfigurasinya di laptop siswa!",
    difficulty: "intermediate",
    contextType: "jaringan",
    correctSteps: [
      {
        id: "step-6-1",
        text: "1. Buka menu Network / Pengaturan Wi-Fi di sistem operasi laptop",
        hint: "Akses panel kontrol jaringan nirkabel.",
      },
      {
        id: "step-6-2",
        text: "2. Pilih opsi 'Jaringan Lain' / 'Hidden Network' / 'Add Network'",
        hint: "Menambahkan profil jaringan manual.",
      },
      {
        id: "step-6-3",
        text: "3. Masukkan nama SSID jaringan tersembunyi secara persis (perhatikan huruf besar/kecil)",
        hint: "SSID adalah identitas nirkabel router.",
      },
      {
        id: "step-6-4",
        text: "4. Pilih tipe keamanan enkripsi yang sesuai (misalnya: WPA2/WPA3 Personal)",
        hint: "Protokol keamanan kata sandi.",
      },
      {
        id: "step-6-5",
        text: "5. Masukkan Security Key (Kata Sandi WiFi) lalu klik Connect dan tunggu IP Address terkonfigurasi",
        hint: "Autentikasi dan koneksi sinyal.",
      },
    ],
    distractorSteps: [
      {
        id: "dist-6-1",
        text: "Mendekatkan layar laptop ke antena router sambil mengguncang kabel listrik",
        reason: "Tindakan fisik tidak dapat menggantikan konfigurasi software SSID nirkabel.",
      },
    ],
    explanation:
      "Algoritma koneksi hidden network: Buka Pengaturan → Add Manual Network → Input SSID Presisi → Pilih Protokol Enkripsi → Input Kunci Sandi → Terhubung.",
    conceptTip:
      "Pada jaringan tersembunyi, parameter identitas harus dimasukkan secara eksplisit oleh klien.",
  },
];

// ============================================================================
// 5. CAMERA VISION CHALLENGES ("Benda di Sekitarku / Buktikan dengan Kamera")
// ============================================================================
export const CAMERA_CHALLENGES: CameraChallenge[] = [
  {
    id: "cam-1",
    title: "Benda yang Memiliki Komponen (Dekomposisi)",
    concept: "decomposition",
    instruction:
      "Tunjukkan ke arah kamera sebuah benda fisik di kelasmu yang tersusun dari beberapa bagian kecil yang dapat dibongkar/dilepas atau memiliki sub-komponen nyata!",
    targetObjectExamples: [
      "Pulpen bertutup / pulpen mekanik (ada pegas, isi tinta, tabung, penutup)",
      "Mouse komputer (ada tombol klik kiri, kanan, scroll wheel, kabel/sensor optik)",
      "Buku catatan bertabulasi / binder (ada sampul, lembar kertas, garis margin)",
      "Keyboard komputer (ada tuts tombol, kabel, rangka base)",
      "Kalkulator ilmiah (ada layar LCD, tombol angka, panel tenaga surya)",
      "Kacamata (ada lensa kiri, lensa kanan, bingkai, engsel gagang)",
    ],
    selfCheckOptions: [
      {
        id: "c1-a",
        text: "Benda ini tersusun dari beberapa komponen berbeda yang memiliki fungsi masing-masing.",
        isRelated: true,
        reason: "Tepat! Ini adalah inti dari prinsip Dekomposisi.",
      },
      {
        id: "c1-b",
        text: "Benda ini hanya satu kesatuan tunggal tanpa ada bagian lain sama sekali.",
        isRelated: false,
        reason: "Coba cari benda yang jelas memiliki sub-bagian yang saling mendukung.",
      },
      {
        id: "c1-c",
        text: "Benda ini dapat dipecah menjadi beberapa tahap perakitan yang logis.",
        isRelated: true,
        reason: "Bagus! Memahami cara benda dirakit adalah aplikasi berpikir dekomposisi.",
      },
    ],
    explanation:
      "Dekomposisi mengajarkan kita bahwa sistem yang tampak rumit sebenarnya adalah gabungan dari bagian-bagian kecil yang bekerja bersama.",
  },
  {
    id: "cam-2",
    title: "Benda yang Memiliki Pola Berulang (Pengenalan Pola)",
    concept: "pattern",
    instruction:
      "Tunjukkan ke kamera sebuah benda atau gambar yang memiliki pola berulang, barisan teratur, tekstur bergaris, kisi-kisi, atau susunan tombol simbolik!",
    targetObjectExamples: [
      "Tuts tombol Keyboard atau Kalkulator (susunan kotak teratur berbaris)",
      "Kisi ventilasi laptop atau casing komputer (lubang heksagonal/garis simetris)",
      "Penggaris dengan garis-garis milimeter dan sentimeter berulang",
      "Barcode atau QR Code pada buku/kemasan produk",
      "Buku tulis bergaris atau buku kotak-kotak matematika",
      "Motif kain batik seragam sekolah berulang",
    ],
    selfCheckOptions: [
      {
        id: "c2-a",
        text: "Benda ini memiliki pola garis, bentuk geometris, atau tombol yang berulang secara teratur.",
        isRelated: true,
        reason: "Sangat tepat! Keteraturan visual adalah contoh nyata Pengenalan Pola.",
      },
      {
        id: "c2-b",
        text: "Benda ini sama sekali tidak memiliki pola atau bentuk yang teratur.",
        isRelated: false,
        reason: "Cari benda yang memiliki simetri, barisan angka, atau motif berulang.",
      },
      {
        id: "c2-c",
        text: "Terdapat urutan simbol atau angka yang memiliki selisih jarak yang konsisten.",
        isRelated: true,
        reason: "Benar sekali! Pola jarak atau keteraturan interval adalah dasar analisis data.",
      },
    ],
    explanation:
      "Pengenalan pola melatih otak kita dan sistem AI untuk menemukan kesamaan tersembunyi yang memudahkan pemrosesan data dalam jumlah besar.",
  },
  {
    id: "cam-3",
    title: "Benda Representasi Ringkas / Simbolik (Abstraksi)",
    concept: "abstraction",
    instruction:
      "Tunjukkan ke kamera sebuah benda, kartu identitas, logo, gambar rambu, atau sketsa yang hanya menampilkan informasi penting dan membuang detail rumit!",
    targetObjectExamples: [
      "Kartu Pelajar / KTP / SIM (hanya memuat Nama, NISN, Foto, tanpa memuat warna baju favorit)",
      "Ikon logo aplikasi (seperti logo folder, browser, wifi berupa simbol garis lengkung sederhana)",
      "Peta denah ruangan lab atau denah sekolah sederhana",
      "Catatan ringkasan rumus atau diagram flowchart di buku",
      "Struk belanja kantin (hanya mencatat nama barang, jumlah, dan total harga)",
    ],
    selfCheckOptions: [
      {
        id: "c3-a",
        text: "Benda/kartu ini menyederhanakan kenyataan menjadi informasi ringkas yang paling penting.",
        isRelated: true,
        reason: "Tepat! Abstraksi adalah proses menyaring inti sari dari hal yang rumit.",
      },
      {
        id: "c3-b",
        text: "Benda ini memuat semua detail dunia tanpa ada yang disaring sama sekali.",
        isRelated: false,
        reason: "Abstraksi bertujuan membuang detail yang tidak penting agar sistem fokus.",
      },
      {
        id: "c3-c",
        text: "Gambar atau simbol ini mudah dipahami karena detail yang mengganggu telah dihilangkan.",
        isRelated: true,
        reason: "Hebat! Inilah mengapa ikon di antarmuka komputer menggunakan prinsip abstraksi.",
      },
    ],
    explanation:
      "Abstraksi membuat kita tidak kewalahan dengan informasi berlebih. Komputer dan AI memanfaatkan abstraksi untuk menyederhanakan data yang diproses.",
  },
  {
    id: "cam-4",
    title: "Benda yang Memiliki Langkah Berurutan (Algoritma)",
    concept: "algorithm",
    instruction:
      "Tunjukkan ke kamera catatan langkah kerja, buku panduan praktikum, kartu petunjuk arah, resep, atau deretan benda yang tersusun urut dari awal sampai akhir!",
    targetObjectExamples: [
      "Buku lembar kerja praktikum lab (ada Langkah 1, Langkah 2, Langkah 3)",
      "Tulisan flowchart / diagram alir algoritma di buku catatan",
      "Petunjuk penggunaan alat di dinding lab atau kemasan",
      "Daftar jadwal pelajaran harian yang terurut berdasarkan jam",
      "Deretan pensil/spidol yang disusun urut dari paling pendek ke paling panjang",
    ],
    selfCheckOptions: [
      {
        id: "c4-a",
        text: "Benda ini menunjukkan urutan langkah instruksi logis yang harus dijalankan berurutan.",
        isRelated: true,
        reason: "Tepat sekali! Ini adalah representasi fisik dari Algoritma.",
      },
      {
        id: "c4-b",
        text: "Urutan langkah di dalamnya boleh diacak bebas tanpa mempengaruhi hasil akhir.",
        isRelated: false,
        reason: "Algoritma mengharuskan urutan logis. Jika diacak, hasilnya dapat salah atau gagal.",
      },
      {
        id: "c4-c",
        text: "Terdapat kondisi awal (input), tahapan proses teratur, dan hasil akhir (output).",
        isRelated: true,
        reason: "Luar biasa! Algoritma selalu memiliki input, proses terstruktur, dan output.",
      },
    ],
    explanation:
      "Algoritma adalah resep atau instruksi logis yang dieksekusi langkah demi langkah oleh komputer untuk menghasilkan solusi yang konsisten.",
  },
];

// 6. BATTLE MODE QUESTIONS (Rapid fire across 4 pillars)
export const BATTLE_QUESTIONS: BattleQuestion[] = [
  {
    id: "bat-1",
    concept: "decomposition",
    question: "Manakah contoh DEKOMPOSISI saat laptop tidak bisa terkoneksi ke internet?",
    options: [
      { id: "b1-a", text: "Memeriksa switch Wi-Fi, kabel LAN, Router, dan IP address per bagian.", isCorrect: true },
      { id: "b1-b", text: "Menjual laptop lama dan membeli laptop baru.", isCorrect: false },
      { id: "b1-c", text: "Mengetuk-ngetuk layar monitor laptop.", isCorrect: false },
      { id: "b1-d", text: "Mengganti wallpaper desktop dengan gambar roket.", isCorrect: false },
    ],
    explanation: "Dekomposisi memeriksa komponen jaringan satu demi satu secara sistematis.",
  },
  {
    id: "bat-2",
    concept: "pattern",
    question: "Lanjutan urutan port jaringan: HTTP (80) → HTTPS (443) → HTTP (80) → HTTPS (443) → ...?",
    options: [
      { id: "b2-a", text: "HTTP (80)", isCorrect: true },
      { id: "b2-b", text: "FTP (21)", isCorrect: false },
      { id: "b2-c", text: "SSH (22)", isCorrect: false },
      { id: "b2-d", text: "DNS (53)", isCorrect: false },
    ],
    explanation: "Pola alternating berulang antara port 80 dan 443.",
  },
  {
    id: "bat-3",
    concept: "abstraction",
    question: "Informasi manakah yang merupakan DISTRAKSI (harus diabaikan) saat membuat sistem antrean klinik?",
    options: [
      { id: "b3-a", text: "Warna sepatu dan merk kacamata pasien", isCorrect: true },
      { id: "b3-b", text: "Nomor urut antrean pasien", isCorrect: false },
      { id: "b3-c", text: "Poli tujuan (Gigi/Umum)", isCorrect: false },
      { id: "b3-d", text: "Waktu kedatangan pasien", isCorrect: false },
    ],
    explanation: "Warna sepatu tidak relevan untuk menentukan giliran berobat medis.",
  },
  {
    id: "bat-4",
    concept: "algorithm",
    question: "Manakah urutan ALGORITMA penanganan tumpahan air di dekat colokan listrik lab?",
    options: [
      { id: "b4-a", text: "Matikan saklar MCB pusat → Cabut kabel alat → Keringkan lantai dengan kain.", isCorrect: true },
      { id: "b4-b", text: "Keringkan langsung dengan tangan basah → Pasang colokan baru.", isCorrect: false },
      { id: "b4-c", text: "Nyalakan komputer lalu siram air lagi.", isCorrect: false },
      { id: "b4-d", text: "Tinggalkan lab tanpa memberitahu guru piket.", isCorrect: false },
    ],
    explanation: "Keamanan listrik selalu memprioritaskan pemutusan aliran daya sebelum kontak fisik.",
  },
  {
    id: "bat-5",
    concept: "pattern",
    question: "Kapasitas RAM: 2GB, 4GB, 8GB, 16GB, ... berikutnya adalah?",
    options: [
      { id: "b5-a", text: "32GB (Kelipatan 2^n)", isCorrect: true },
      { id: "b5-b", text: "24GB", isCorrect: false },
      { id: "b5-c", text: "18GB", isCorrect: false },
      { id: "b5-d", text: "64GB", isCorrect: false },
    ],
    explanation: "Pola perpangkatan biner memori (2^n) mengalikan kapasitas 2 kali lipat setiap tingkat.",
  },
  {
    id: "bat-6",
    concept: "decomposition",
    question: "Membuat video game 2D dipecah menjadi bagian berikut, KECUALI:",
    options: [
      { id: "b6-a", text: "Memesan pizza untuk 10 tahun ke depan", isCorrect: true },
      { id: "b6-b", text: "Desain Sprite Karakter & Latar", isCorrect: false },
      { id: "b6-c", text: "Pemrograman Logika Fisika & Tabrakan", isCorrect: false },
      { id: "b6-d", text: "Sound Effect & Musik Latar", isCorrect: false },
    ],
    explanation: "Memesan makanan 10 tahun ke depan bukan komponen pengembangan modul video game.",
  },
  {
    id: "bat-7",
    concept: "abstraction",
    question: "Di dalam Google Maps / Peta Rute jalan, fitur manakah yang merupakan hasil ABSTRAKSI?",
    options: [
      { id: "b7-a", text: "Jalan disederhanakan menjadi garis warna tanpa menampilkan setiap daun pohon", isCorrect: true },
      { id: "b7-b", text: "Menampilkan foto setiap semut di trotoar", isCorrect: false },
      { id: "b7-c", text: "Menghapus semua nama jalan di seluruh kota", isCorrect: false },
      { id: "b7-d", text: "Membuat layar peta menjadi gelap gulita", isCorrect: false },
    ],
    explanation: "Abstraksi peta menonjolkan jalur navigasi dan menyederhanakan detail lingkungan.",
  },
  {
    id: "bat-8",
    concept: "algorithm",
    question: "Logika Algoritma: IF Nilai >= 75 THEN 'LULUS' ELSE 'REMEDIAL'. Jika nilai Budi = 82, maka status Budi adalah?",
    options: [
      { id: "b8-a", text: "LULUS", isCorrect: true },
      { id: "b8-b", text: "REMEDIAL", isCorrect: false },
      { id: "b8-c", text: "DROP OUT", isCorrect: false },
      { id: "b8-d", text: "ERROR SISTEM", isCorrect: false },
    ],
    explanation: "Karena 82 >= 75 bernilai TRUE, maka output algoritma percabangan adalah 'LULUS'.",
  },
];

