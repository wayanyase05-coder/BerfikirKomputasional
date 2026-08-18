import { ConceptInfo } from "../types";

export const CT_CONCEPTS: ConceptInfo[] = [
  {
    id: "decomposition",
    name: "Dekomposisi (Decomposition)",
    shortName: "Dekomposisi",
    tagline: "Pecahkan masalah besar menjadi bagian-bagian kecil.",
    definition:
      "Kemampuan memecah suatu masalah yang kompleks, sistem besar, atau tugas rumit menjadi sub-bagian atau komponen yang lebih kecil dan mudah dikelola serta diselesaikan secara sistematis.",
    realWorldExample: {
      problem: "Bagaimana cara membuat Nasi Goreng Spesial di kantin sekolah?",
      steps: [
        "1. Menyiapkan Bahan (Nasi putih, telur, bawang, kecap, cabai, minyak)",
        "2. Menyiapkan Alat (Wajan, spatula, kompor, piring)",
        "3. Memasak (Menumis bumbu, memasukkan telur & nasi, membumbui)",
        "4. Menyajikan (Menata di piring, memberi garnish mentimun & kerupuk)",
      ],
      explanation:
        "Jika langsung memasak tanpa memilah bahan dan alat, proses memasak akan berantakan. Dekomposisi membuat setiap tahap terencana.",
    },
    computerExample: {
      problem: "Komputer di Lab SMK tidak bisa terhubung ke Internet.",
      steps: [
        "Bagian 1: Periksa Fisik & Kabel (Kabel UTP tercolok kencang, lampu port LAN menyala)",
        "Bagian 2: Periksa Konfigurasi IP & Gateway (Cek DHCP atau IP statis di OS)",
        "Bagian 3: Periksa Perangkat Jaringan (Router / Switch lab menyala normal)",
        "Bagian 4: Uji Koneksi (Lakukan Ping ke Gateway dan DNS 8.8.8.8)",
      ],
      explanation:
        "Daripada panik mengganti seluruh komputer, teknisi SMK memecah masalah menjadi pemeriksaan kabel, software, router, dan tes sinyal.",
    },
    iconName: "Boxes",
    accentColor: "from-cyan-500 to-blue-600",
    glowClass: "shadow-cyan-500/30 border-cyan-400/40 text-cyan-300",
  },
  {
    id: "pattern",
    name: "Pengenalan Pola (Pattern Recognition)",
    shortName: "Cari Pola",
    tagline: "Temukan hubungan dan pola tersembunyi.",
    definition:
      "Kemampuan mengidentifikasi kesamaan, tren, keteraturan, siklus, atau karakteristik berulang di antara berbagai masalah atau kumpulan data untuk mempercepat penemuan solusi.",
    realWorldExample: {
      problem: "Memprediksi Kemacetan Menuju Sekolah",
      steps: [
        "1. Mengamati waktu: Setiap hari Senin pukul 06.30 jalan utama selalu padat.",
        "2. Mengamati cuaca: Saat hujan di pagi hari, waktu tempuh bertambah 15 menit.",
        "3. Menemukan Pola: Senin + Pagi + Hujan = Berangkat 30 menit lebih awal.",
      ],
      explanation:
        "Dengan mengenali pola lalu lintas harian, kita dapat mengantisipasi keterlambatan sebelum terjadi.",
    },
    computerExample: {
      problem: "Mendeteksi Serangan Virus / Spam Email di Server SMK",
      steps: [
        "1. Pola Pengirim: Ribuan email masuk dari domain asing dalam 1 menit.",
        "2. Pola Subjek: Mengandung kata 'Klaim Hadiah Segera!' atau file '.exe'.",
        "3. Pola Aksi: Firewall/Antivirus mengenali pola tanda tangan (signature) virus dan otomatis memblokirnya.",
      ],
      explanation:
        "Antivirus dan filter spam AI bekerja dengan mengenali pola kode berbahaya yang berulang tanpa harus memeriksa satu per satu secara manual.",
    },
    iconName: "Sparkles",
    accentColor: "from-emerald-400 to-teal-600",
    glowClass: "shadow-emerald-500/30 border-emerald-400/40 text-emerald-300",
  },
  {
    id: "abstraction",
    name: "Abstraksi (Abstraction)",
    shortName: "Abstraksi",
    tagline: "Pilih informasi yang benar-benar penting dan abaikan pengganggu.",
    definition:
      "Kemampuan menyaring dan memfokuskan perhatian hanya pada informasi serta data penting yang relevan dengan tujuan, sambil mengabaikan detail-detail yang tidak diperlukan (distraksi/noise).",
    realWorldExample: {
      problem: "Membaca Peta Jalur Transportasi / Google Maps",
      steps: [
        "Informasi PENTING: Nama jalan, arah belokan, jarak tempuh, durasi lampu merah.",
        "Informasi DIABAIKAN: Warna cat rumah di pinggir jalan, jenis pohon perindang, merk aspal.",
      ],
      explanation:
        "Peta yang baik menyederhanakan kenyataan. Jika semua warna cat rumah dimasukkan, peta akan membingungkan dan tidak terbaca.",
    },
    computerExample: {
      problem: "Merancang Database Biodata Siswa Kelas X untuk Sistem Ujian",
      steps: [
        "Data PENTING: NISN, Nama Lengkap, Kelas/Jurusan, Password Login Ujian.",
        "Data DIABAIKAN: Warna baju favorit, makanan kesukaan, merk sepatu siswa.",
      ],
      explanation:
        "Dalam koding, menyertakan data yang tidak relevan akan memboroskan memori server dan memperlambat kecepatan sistem.",
    },
    iconName: "Filter",
    accentColor: "from-amber-400 to-orange-500",
    glowClass: "shadow-amber-500/30 border-amber-400/40 text-amber-300",
  },
  {
    id: "algorithm",
    name: "Algoritma (Algorithm Design)",
    shortName: "Susun Algoritma",
    tagline: "Urutkan langkah logis dan terstruktur untuk menemukan solusi.",
    definition:
      "Kemampuan merancang serangkaian instruksi, aturan, atau langkah-langkah logis yang berurutan, tidak ambigu, dan tepat dari awal hingga akhir untuk menyelesaikan masalah atau mencapai tujuan tertentu.",
    realWorldExample: {
      problem: "Algoritma Mengambil Uang di Mesin ATM",
      steps: [
        "1. Masukkan kartu ATM ke slot.",
        "2. Masukkan 6 digit kode PIN rahasia.",
        "3. Pilih menu 'Tarik Tunai' dan nominal uang.",
        "4. Tunggu mesin menghitung dan mengeluarkan uang.",
        "5. Ambil uang dan struk transaksi.",
        "6. Ambil kembali kartu ATM.",
      ],
      explanation:
        "Jika langkah nomor 5 dilakukan sebelum memasukkan PIN, transaksi akan gagal. Urutan langkah mutlak harus logis dan tepat.",
    },
    computerExample: {
      problem: "Algoritma Login Sistem Sekolah (Autentikasi)",
      steps: [
        "Langkah 1: Terima input Username dan Password dari pengguna.",
        "Langkah 2: Periksa apakah format input tidak kosong.",
        "Langkah 3: Cari Username di basis data pengguna.",
        "Langkah 4: JIKA Username ditemukan dan Password cocok MAKA izinkan masuk dashboard.",
        "Langkah 5: JIKA Password salah MAKA tampilkan pesan error dan tambahkan hitungan percobaan.",
      ],
      explanation:
        "Program koding hanya dapat berjalan benar jika logika percabangan (if-else) dan urutan langkahnya ditulis secara presisi.",
    },
    iconName: "Workflow",
    accentColor: "from-purple-500 to-indigo-600",
    glowClass: "shadow-purple-500/30 border-purple-400/40 text-purple-300",
  },
];
