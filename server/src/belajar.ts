// Materi menu Belajar: kisi-kisi resmi CPNS 2026 (KepmenPANRB 674/2026) dan
// SNBT 2026 (SNPMB), video pembelajaran YouTube terverifikasi, dan tautan
// sumber resmi. Disusun dari riset 2026-12-08; URL ditulis persis dari hasil
// verifikasi, nama channel yang belum terkonfirmasi ditandai apa adanya.
// Perluasan materi CPNS v8 (bagian tambahan TWK/TIU/TKP + halaman Strategi
// Lolos CPNS) ada di belajar-cpns.ts dan digabungkan di akhir berkas ini.

import {
  CPNS_EXTRA_INTRO,
  CPNS_EXTRA_SECTIONS,
  CPNS_EXTRA_TIPS,
  CPNS_EXTRA_TOPICS,
  STRATEGI_PAGE,
} from "./belajar-cpns";
import { SKB_BELAJAR_PAGES } from "./belajar-skb";

export type BelajarVideo = {
  title: string;
  channel: string;
  url: string;
  embedId: string;
  topic: string;
  note?: string;
};

/** Contoh soal orisinal di dalam materi; peserta menjawab dulu di UI. */
export type BelajarExample = {
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
};

export type BelajarSection = {
  heading: string;
  body: string;
  points: string[];
  /** Kaitan materi ini dengan tipe soal di tryout Tryout Lulus. */
  sync: string;
  /** Jebakan umum pada topik ini (perluasan materi CPNS v8). */
  traps?: string[];
  /** Contoh soal orisinal dengan pembahasan langkah demi langkah. */
  examples?: BelajarExample[];
};

export type BelajarPage = {
  id: string;
  track: "cpns" | "snbt" | "umum" | "skb";
  title: string;
  subtitle: string;
  info: { label: string; value: string }[];
  intro: string;
  tips: string[];
  topics: string[];
  videos: BelajarVideo[];
  links: { label: string; url: string }[];
  /** Materi mendalam per bagian; diisi di akhir berkas ini. */
  sections?: BelajarSection[];
  /** Penjelasan sinkronisasi halaman ini dengan soal tryout. */
  syncNote?: string;
};

/**
 * Video pembelajaran AI buatan Tryout Lulus (tutor AI, 6 klip ±10 detik per
 * video). Berkas MP4-nya disematkan di server (server/src/ai-videos/), bukan
 * aset klien publik; daftar klip hanya dikirim server ke peserta Akses
 * Semua, dan berkas klipnya sendiri hanya diberikan aksi getAiVideoClip
 * setelah memeriksa keanggotaan yang sama.
 */
export type BelajarAiVideo = {
  /** Judul bagian di UI, misalnya "Video Pembelajaran AI" atau "Video Animasi". */
  sectionTitle: string;
  title: string;
  description: string;
  clips: { key: string; label: string }[];
};

export const BELAJAR_AI_VIDEOS: Record<string, BelajarAiVideo> = {
  tiu: {
    sectionTitle: "Video Pembelajaran AI",
    title: "TIU — Deret Angka",
    description:
      "Video pembelajaran AI Tryout Lulus: tutor menjelaskan cara membaca pola deret angka dengan gaya cerita santai. Putar Klip 1–6 berurutan (total ±1 menit).",
    clips: [1, 2, 3, 4, 5, 6].map((n) => ({
      key: `tiu-deret-angka-klip-${n}`,
      label: `Klip ${n}`,
    })),
  },
  twk: {
    sectionTitle: "Video Pembelajaran AI",
    title: "TWK — Pancasila & UUD 1945",
    description:
      "Video pembelajaran AI Tryout Lulus: tutor menjelaskan Pancasila dan UUD 1945 dengan gaya cerita santai. Putar Klip 1–6 berurutan (total ±1 menit).",
    clips: [1, 2, 3, 4, 5, 6].map((n) => ({
      key: `twk-pancasila-klip-${n}`,
      label: `Klip ${n}`,
    })),
  },
  tkp: {
    sectionTitle: "Video Animasi",
    title: "TKP — Animasi Tes Karakteristik Pribadi",
    description:
      "Video animasi Tryout Lulus: Klip 1 pengantar TKP 45 soal dan passing grade 166, Klip 2 pelayanan publik, Klip 3 integritas & profesionalisme, Klip 4 kerja sama & komunikasi, Klip 5 tips memilih jawaban berbobot tertinggi (nilai 1–5), Klip 6 penutup. Putar Klip 1–6 berurutan.",
    clips: [1, 2, 3, 4, 5, 6].map((n) => ({
      key: `tkp-animasi-klip-${n}`,
      label: `Klip ${n}`,
    })),
  },
};

export const BELAJAR_PAGES: BelajarPage[] = [
  {
    id: "twk",
    track: "cpns",
    title: "TWK — Tes Wawasan Kebangsaan",
    subtitle: "CPNS · SKD",
    info: [
      { label: "Jumlah soal (SKD resmi)", value: "30 soal" },
      { label: "Nilai maksimal", value: "150" },
      { label: "Passing grade", value: "65" },
      { label: "Penskoran", value: "Benar 5 · salah/kosong 0" },
    ],
    intro:
      "TWK mengukur penguasaan wawasan kebangsaan dalam lima komponen: Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan (Pancasila, UUD NRI 1945, NKRI, Bhinneka Tunggal Ika), dan Bahasa Indonesia. Soal modern TWK banyak berbentuk penalaran situasi, bukan sekadar hafalan pasal — jadi pahami nilai di balik tiap sila dan pasal kunci, lalu latih menerapkannya pada kasus.",
    tips: [
      "Hafalkan pasal-pasal kunci UUD 1945: 1, 25A, 26, 27, 28A–28J, 30, 31, 33, 34, 37.",
      "Untuk soal situasi, pilih jawaban yang paling mengutamakan kepentingan bangsa dan persatuan.",
      "Waspadai opsi yang benar secara fakta tetapi tidak menjawab inti pertanyaan.",
    ],
    topics: [
      "Nasionalisme: cinta tanah air & identitas nasional",
      "Integritas: kejujuran & konsistensi moral",
      "Bela Negara: nilai dasar & kerelaan berkorban",
      "Pancasila: 5 sila, butir-butir, sejarah 1 Juni 1945",
      "Piagam Jakarta 22 Juni 1945",
      "UUD NRI 1945: Pembukaan 4 alinea & pasal-pasal kunci",
      "4 kali amandemen UUD 1945 (1999–2002)",
      "NKRI: negara kesatuan & kepulauan, Deklarasi Djuanda",
      "Wawasan Nusantara",
      "Bhinneka Tunggal Ika & Kakawin Sutasoma",
      "Bahasa Indonesia sebagai bahasa nasional & negara",
      "Sejarah: Sumpah Pemuda, BPUPKI/PPKI, Proklamasi",
    ],
    videos: [
      {
        title: "RUMUS RAHASIA SOAL TWK CPNS DAN KEDINASAN 2025",
        channel: "Privat Al-Faiz",
        url: "https://www.youtube.com/watch?v=Xiy3josa3OY",
        embedId: "Xiy3josa3OY",
        topic: "Trik & penalaran TWK: Pancasila, UUD 1945, kata kunci soal",
      },
      {
        title: "Latihan Soal SKD CPNS Paket 12: TWK TIU TKP untuk CASN dan Kedinasan",
        channel: "NAMSA Class",
        url: "https://www.youtube.com/watch?v=EIR4VnrCcwY",
        embedId: "EIR4VnrCcwY",
        topic: "Bagian TWK: peraturan perundang-undangan, Bhinneka Tunggal Ika, wilayah laut Indonesia",
        note: "Narasi memakai suara AI; soal disusun orisinal, bukan soal resmi.",
      },
      {
        title: "TRYOUT FULL 110 SOAL SKD CPNS 2026/2027 SEKALI DUDUK | 100 MENIT + PEMBAHASAN",
        channel: "SiapSKD",
        url: "https://www.youtube.com/watch?v=9_9DR7nUu5I",
        embedId: "9_9DR7nUu5I",
        topic: "Tryout penuh 110 soal sesuai kisi-kisi KepmenPANRB 674/2026; TWK soal 1–30 + pembahasan",
        note: "Narasi memakai text-to-speech (AI).",
      },
    ],
    links: [
      {
        label: "Latihan soal TWK gratis: Pancasila, UUD 1945, NKRI + pembahasan (belajarcpns.id)",
        url: "https://belajarcpns.id/berita/latihan-soal-twk-cpns-pancasila-uud-1945-dan-nkri-pembahasan",
      },
      {
        label: "Kisi-kisi SKD CPNS 2026 lengkap (topik.id)",
        url: "https://www.topik.id/kisi-kisi-skd-cpns-2026-resmi-lengkap-dengan-materi-twk-tiu-dan-tkp",
      },
    ],
  },
  {
    id: "tiu",
    track: "cpns",
    title: "TIU — Tes Intelegensia Umum",
    subtitle: "CPNS · SKD",
    info: [
      { label: "Jumlah soal (SKD resmi)", value: "35 soal" },
      { label: "Nilai maksimal", value: "175" },
      { label: "Passing grade", value: "80" },
      { label: "Penskoran", value: "Benar 5 · salah/kosong 0" },
    ],
    intro:
      "TIU terdiri dari kemampuan verbal (silogisme, penalaran induktif, analitis), numerik (berhitung, deret angka, perbandingan kuantitatif, soal cerita), dan figural (serial gambar, analogi gambar, matriks 3×3). Kunci TIU adalah kecepatan: kenali pola deret dan trik hitung cepat, dan jangan terpaku terlalu lama pada satu soal.",
    tips: [
      "Deret angka: cek selisih, rasio, lalu pola selang-seling (ganjil/genap dipisah).",
      "Silogisme: gambar diagram himpunan bila ragu; kesimpulan harus pasti, bukan mungkin.",
      "Soal cerita: tulis yang diketahui dan ditanya, sederhanakan angka sebelum menghitung.",
      "Figural: perhatikan rotasi, jumlah elemen, dan posisi secara bergantian.",
    ],
    topics: [
      "Verbal: silogisme & kesimpulan logis",
      "Verbal: penalaran induktif & analitis",
      "Verbal: analogi kata, sinonim, antonim",
      "Numerik: pecahan, desimal, persen, pangkat, akar",
      "Numerik: deret angka (selisih, rasio, selang-seling)",
      "Numerik: perbandingan kuantitatif & perbandingan senilai/tak senilai",
      "Numerik: soal cerita jarak–kecepatan–waktu",
      "Numerik: KPK, FPB, aritmetika sosial (untung, diskon)",
      "Figural: serial/deret gambar",
      "Figural: analogi gambar",
      "Figural: penalaran matriks 3×3 (9 kotak)",
    ],
    videos: [
      {
        title: "PREDIKSI SOAL TIU CPNS 2026 — Trik Cepat Pola Bilangan Kurang dari 1 Menit!",
        channel: "ALMAHYA Academy",
        url: "https://www.youtube.com/watch?v=hddo8eZmD_8",
        embedId: "hddo8eZmD_8",
        topic: "Numerik: trik cepat pola bilangan dalam tabel",
      },
      {
        title: "SOAL TIU CPNS 2027 FIGURAL",
        channel: "Privat Al Faiz",
        url: "https://www.youtube.com/watch?v=md8ZxCujBFk",
        embedId: "md8ZxCujBFk",
        topic: "Figural: analogi gambar, serial gambar, ketidaksamaan gambar, matriks 9 kotak",
      },
      {
        title: "Soal TIU CPNS 2026/2027 #Shorts Deret Angka Selang-Seling + Pembahasan & Trik Cepat SKD",
        channel: "SiapSKD",
        url: "https://www.youtube.com/shorts/k3Y_J1vvWLY",
        embedId: "k3Y_J1vvWLY",
        topic: "Numerik: deret angka selang-seling (suku ganjil +5, genap −11)",
      },
    ],
    links: [
      {
        label: "Contoh soal TIU + pembahasan: verbal, numerik, figural (bedahskd.id)",
        url: "https://bedahskd.id/contoh-soal-tiu",
      },
      {
        label: "Kisi-kisi SKD CPNS 2026 & passing grade (bewara.co.id)",
        url: "https://bewara.co.id/kisi-kisi-skd-cpns-2026-cek-materi-twk-tiu-tkp-dan-passing-grade-nya",
      },
    ],
  },
  {
    id: "tkp",
    track: "cpns",
    title: "TKP — Tes Karakteristik Pribadi",
    subtitle: "CPNS · SKD",
    info: [
      { label: "Jumlah soal (SKD resmi)", value: "45 soal" },
      { label: "Nilai maksimal", value: "225" },
      { label: "Passing grade", value: "166" },
      { label: "Penskoran", value: "Tiap opsi berbobot 1–5, kosong 0" },
    ],
    intro:
      "TKP menilai karakter dalam enam aspek resmi: pelayanan publik, jejaring kerja, sosial budaya, teknologi informasi dan komunikasi, profesionalisme, dan anti radikalisme. Tidak ada jawaban salah mutlak — tiap opsi berbobot 1 sampai 5. Jawaban berbobot tertinggi hampir selalu yang paling proaktif, empatik, tetap mematuhi aturan, dan berorientasi solusi.",
    tips: [
      "Jangan pernah kosongkan TKP: opsi terburuk pun bernilai 1, kosong bernilai 0.",
      "Hindari opsi pasif (diam, menunggu, membiarkan) dan opsi melanggar aturan demi kebaikan sesaat.",
      "Pilih tindakan yang menyelesaikan masalah sekaligus menjaga hubungan baik dengan semua pihak.",
      "Target aman: rata-rata bobot di atas 3,7 per soal untuk melewati passing grade 166.",
    ],
    topics: [
      "Pelayanan publik: empati, antrean, keluhan warga",
      "Jejaring kerja: kolaborasi & komunikasi tim",
      "Sosial budaya: toleransi & adaptasi budaya setempat",
      "Teknologi informasi & komunikasi: adaptasi digital, keamanan data",
      "Profesionalisme: tanggung jawab, disiplin, pengembangan diri",
      "Anti radikalisme: menolak hasutan & ujaran kebencian",
      "Integritas dalam situasi: gratifikasi, titip absen, pungli",
    ],
    videos: [
      {
        title: "Prediksi Soal TKP CPNS Bagi PPPK Penuh Waktu Berdasarkan Kisi Kisi Terbaru Part 3",
        channel: "Bimbel Ladida",
        url: "https://www.youtube.com/watch?v=tjo8iT1zOYI",
        embedId: "tjo8iT1zOYI",
        topic: "TKP umum berdasarkan kisi-kisi terbaru + trik cepat",
      },
      {
        title: "EPS 15: Cara Jawab TKP Pelayanan Publik 2026",
        channel: "AFH Privat",
        url: "https://www.youtube.com/watch?v=V5y0xuXshjQ",
        embedId: "V5y0xuXshjQ",
        topic: "TKP pelayanan publik: empati + ketegasan prosedur, jebakan jawaban terlalu kaku vs melanggar aturan",
      },
      {
        title: "Latihan Soal SKD CPNS Paket 12: TWK TIU TKP untuk CASN dan Kedinasan",
        channel: "NAMSA Class",
        url: "https://www.youtube.com/watch?v=EIR4VnrCcwY",
        embedId: "EIR4VnrCcwY",
        topic: "Bagian TKP: teknologi informasi & komunikasi, profesionalisme",
        note: "Narasi memakai suara AI; soal disusun orisinal, bukan soal resmi.",
      },
    ],
    links: [
      {
        label: "Kisi-kisi SKD CPNS 2026 lengkap (topik.id)",
        url: "https://www.topik.id/kisi-kisi-skd-cpns-2026-resmi-lengkap-dengan-materi-twk-tiu-dan-tkp",
      },
    ],
  },
  {
    id: "pu",
    track: "snbt",
    title: "Penalaran Umum (PU)",
    subtitle: "SNBT · UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "30 soal" },
      { label: "Waktu", value: "30 menit" },
      { label: "Kelompok", value: "Tes Potensi Skolastik" },
    ],
    intro:
      "Penalaran Umum menguji penalaran induktif (kesesuaian pernyataan, sebab-akibat), deduktif (simpulan logis, penalaran analitik), dan kuantitatif (kuantitas, hubungan matematika sederhana, aritmatika dasar). Dengan rata-rata 1 menit per soal, biasakan membaca pertanyaan dulu, lalu mencari informasi yang relevan pada stimulus.",
    tips: [
      "Simpulan logis harus pasti benar berdasarkan stimulus, bukan pengetahuan umum.",
      "Untuk soal kuantitas, sederhanakan kedua nilai sebelum membandingkan.",
      "Tandai soal hitungan panjang dan kerjakan soal cepat lebih dulu.",
    ],
    topics: [
      "Induktif: kesesuaian pernyataan dengan stimulus",
      "Induktif: hubungan sebab-akibat",
      "Deduktif: simpulan logis (silogisme)",
      "Deduktif: penalaran analitik (urutan, posisi, jadwal)",
      "Kuantitatif: perbandingan kuantitas",
      "Kuantitatif: hubungan matematika sederhana",
      "Kuantitatif: aritmatika dasar & pola bilangan",
    ],
    videos: [
      {
        title: "SOAL UTBK 2025 PENALARAN UMUM KUANTITATIF",
        channel: "Privat Al Faiz",
        url: "https://youtu.be/PQM3CBf4U4c",
        embedId: "PQM3CBf4U4c",
        topic: "Penalaran umum kuantitatif",
      },
      {
        title: "Pembahasan soal simulasi resmi SNPMB 2024 (Penalaran Umum)",
        channel: "Channel belum terkonfirmasi",
        url: "https://www.youtube.com/watch?v=-IueGNTeNig",
        embedId: "-IueGNTeNig",
        topic: "Pembahasan contoh soal simulasi resmi SNPMB 2024",
      },
      {
        title: "Penalaran Umum (Bocoran Contoh Soal UTBK 2023)",
        channel: "Diduga Bimbel BIC (belum terkonfirmasi)",
        url: "https://www.youtube.com/watch?v=Vj9de53dt94",
        embedId: "Vj9de53dt94",
        topic: "Contoh soal UTBK 2023 — kisi-kisi masih relevan untuk 2026",
        note: "Video tahun 2023; kisi-kisi PU tidak berubah.",
      },
    ],
    links: [
      {
        label: "Materi Penalaran Umum UTBK gratis (Zenius)",
        url: "https://www.zenius.net/blog/utbk-tps-penalaran-umum",
      },
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt",
      },
    ],
  },
  {
    id: "pk",
    track: "snbt",
    title: "Pengetahuan Kuantitatif (PK)",
    subtitle: "SNBT · UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "20 soal" },
      { label: "Waktu", value: "20 menit" },
      { label: "Kelompok", value: "Tes Potensi Skolastik" },
    ],
    intro:
      "Pengetahuan Kuantitatif mencakup bilangan, aljabar dan fungsi, geometri, serta statistika dan peluang. Di Tryout Lulus, PK digabung dengan Penalaran Matematika dalam kelompok Kuantitatif. Kuasai operasi aljabar dasar dan sifat fungsi — keduanya paling sering menjadi fondasi soal-soal berikutnya.",
    tips: [
      "Fungsi komposisi & invers: kerjakan dari fungsi terdalam, perhatikan domain.",
      "Pertidaksamaan: gambar garis bilangan untuk menghindari salah tanda.",
      "Kecukupan data: nilai tiap pernyataan sendiri-sendiri sebelum menggabungkan.",
    ],
    topics: [
      "Bilangan: operasi, sifat, dan representasi",
      "Aljabar: bentuk aljabar & persamaan",
      "Fungsi: komposisi & invers",
      "Geometri: bangun datar, kesebangunan, garis & sudut",
      "Statistika: mean, median, modus, jangkauan",
      "Peluang & aturan pencacahan",
      "Kecukupan data (data sufficiency)",
    ],
    videos: [
      {
        title: "Jika f(x) = x + 2, dan g(x) = x/(x+5), nilai g^-1(f(4)) = ...",
        channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
        url: "https://www.youtube.com/watch?v=fJ-lm5ZgTtM",
        embedId: "fJ-lm5ZgTtM",
        topic: "Fungsi invers & komposisi, fungsi rasional (soal asli UTBK SNBT, Prosus INTEN)",
      },
      {
        title: "Daerah S dari bidang kartesius adalah himpunan semua solusi dari sistem pertidaksamaan linier...",
        channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
        url: "https://www.youtube.com/watch?v=qQgvAUImCZg",
        embedId: "qQgvAUImCZg",
        topic: "Sistem pertidaksamaan linier dua variabel, daerah penyelesaian, kuadran",
      },
      {
        title: "SOAL UTBK 2025 PENGETAHUAN KUANTITATIF OPERASI KHUSUS",
        channel: "Privat Al Faiz",
        url: "https://youtu.be/o6aRDtxJiZU",
        embedId: "o6aRDtxJiZU",
        topic: "Operasi khusus (operasi yang didefinisikan dalam soal)",
      },
    ],
    links: [
      {
        label: "Simulasi UTBK-SNBT 2026 gratis, 160 soal 195 menit (Defantri)",
        url: "https://www.defantri.com/p/simulasi-utbk-snbt-160-soal.html",
      },
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt",
      },
    ],
  },
  {
    id: "lit-bi",
    track: "snbt",
    title: "Literasi Bahasa Indonesia",
    subtitle: "SNBT · UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "30 soal" },
      { label: "Waktu", value: "45 menit" },
      { label: "Kelompok", value: "Tes Literasi" },
    ],
    intro:
      "Literasi Bahasa Indonesia menguji kemampuan memahami, menyimpulkan, dan menilai teks: teks personal inspiratif, eksplanatif saintek dan sosial-humaniora, ulasan, dan argumentatif. Kuncinya adalah membedakan fakta, opini, dan inferensi, serta menemukan gagasan utama tiap paragraf dengan cepat.",
    tips: [
      "Baca pertanyaan dulu, lalu pindai teks mencari kata kunci yang sama.",
      "Inferensi yang benar harus didukung teks, bukan sekadar masuk akal.",
      "Untuk makna kata, uji tiap opsi dengan menggantinya ke dalam kalimat.",
    ],
    topics: [
      "Menentukan inti bacaan & gagasan utama",
      "Menyimpulkan isi bacaan",
      "Makna kontekstual kata",
      "Tema & nilai dalam teks sastra",
      "Unsur eksplanatif teks saintek & sosial-humaniora",
      "Proses & sebab-akibat dalam bacaan eksplanatif",
      "Kelengkapan & keakuratan paparan teks ulasan",
      "Gagasan pendirian relevan/tidak relevan (argumentatif)",
      "Fakta/data & simpulan pendukung gagasan",
      "Inferensi meyakinkan dalam bacaan argumentatif",
    ],
    videos: [
      {
        title: "DISCUSSION OF UTBK QUESTIONS - INDONESIAN LANGUAGE LITERACY - UTBK 2023",
        channel: "Edcent",
        url: "https://www.youtube.com/watch?v=mAfUSKsJRSs",
        embedId: "mAfUSKsJRSs",
        topic: "Pembahasan soal asli UTBK literasi Bahasa Indonesia (2023, kisi-kisi masih relevan)",
      },
      {
        title: "Literasi Bahasa Indonesia (Contoh Soal UTBK 2023)",
        channel: "Diduga Bimbel BIC (belum terkonfirmasi)",
        url: "https://www.youtube.com/watch?v=5BluRuxoxKs",
        embedId: "5BluRuxoxKs",
        topic: "Contoh soal UTBK 2023",
        note: "Video tahun 2023; kisi-kisi literasi tidak berubah.",
      },
      {
        title: "Video literasi Bahasa Indonesia (artikel Ruangguru: Contoh Soal Literasi BI UTBK-SNBT 2026)",
        channel: "Ruangguru (atribusi dari konteks artikel)",
        url: "https://www.youtube.com/watch?v=bN19ZnLgk2M",
        embedId: "bN19ZnLgk2M",
        topic: "Pemahaman bacaan",
      },
    ],
    links: [
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt",
      },
      {
        label: "Framework/kisi-kisi resmi SNPMB",
        url: "https://framework-snpmb.bppp.kemdikbud.go.id/",
      },
    ],
  },
  {
    id: "lit-bing",
    track: "snbt",
    title: "Literasi Bahasa Inggris",
    subtitle: "SNBT · UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "20 soal" },
      { label: "Waktu", value: "30 menit" },
      { label: "Kelompok", value: "Tes Literasi" },
    ],
    intro:
      "Literasi Bahasa Inggris memakai daftar topik yang sama dengan Literasi Bahasa Indonesia, dalam teks berbahasa Inggris: main idea, inference, reference, vocabulary in context, author's tone and purpose, dan hubungan antarparagraf. Perbanyak kosakata akademik dan latih membaca teks panjang tanpa menerjemahkan kata demi kata.",
    tips: [
      "Vocabulary in context: tebak makna dari kalimat sekitarnya, bukan hafalan kamus.",
      "Reference (it, they, this): cari kata benda terdekat sebelumnya yang masuk akal.",
      "Author's tone: perhatikan kata sifat bermuatan positif/negatif di teks.",
    ],
    topics: [
      "Main idea & inti bacaan",
      "Inference (simpulan tersirat)",
      "Vocabulary in context",
      "Reference & pronoun",
      "Author's tone and purpose",
      "Hubungan antarparagraf & struktur teks",
      "Explicit & implicit information",
      "Tema & nilai teks sastra berbahasa Inggris",
      "Teks eksplanatif & argumentatif berbahasa Inggris",
    ],
    videos: [
      {
        title: "MATERI & SOAL PREDIKSI ASLI UTBK LITERASI BAHASA INGGRIS 2027, SAVE NOW! | PART 34",
        channel: "Channel belum terkonfirmasi (tutor: Kak Nico)",
        url: "https://www.youtube.com/watch?v=fzRR6nB3ubI",
        embedId: "fzRR6nB3ubI",
        topic: "Vocabulary in context, explicit & implicit information, author's tone & purpose, struktur teks",
        note: "Judul menyebut 2027, materinya sama dengan kisi-kisi 2026.",
      },
      {
        title: "BAHAS SOAL ASLI LITERASI BAHASA INGGRIS, SAVE NOW! | PART 22",
        channel: "Channel belum terkonfirmasi (seri SAVE NOW!)",
        url: "https://www.youtube.com/watch?v=_L7lfJcpDNE",
        embedId: "_L7lfJcpDNE",
        topic: "Main idea, inference, reference, vocabulary in context, jebakan opsi UTBK",
      },
      {
        title: "Literasi Bahasa Inggris (Contoh Soal UTBK 2023)",
        channel: "Diduga Bimbel BIC (belum terkonfirmasi)",
        url: "https://www.youtube.com/watch?v=lYH07yi2IJA",
        embedId: "lYH07yi2IJA",
        topic: "Contoh soal UTBK 2023",
        note: "Video tahun 2023; kisi-kisi literasi tidak berubah.",
      },
    ],
    links: [
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt",
      },
      {
        label: "Framework/kisi-kisi resmi SNPMB",
        url: "https://framework-snpmb.bppp.kemdikbud.go.id/",
      },
    ],
  },
  {
    id: "pm",
    track: "snbt",
    title: "Penalaran Matematika (PM)",
    subtitle: "SNBT · UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "20 soal" },
      { label: "Waktu", value: "25 menit" },
      { label: "Kelompok", value: "Tes Literasi" },
    ],
    intro:
      "Penalaran Matematika menekankan penerapan matematika pada konteks nyata: bilangan dan pola, himpunan, aljabar dan fungsi, pengukuran dan geometri, serta data dan ketidakpastian (statistika, pencacahan, peluang). Di Tryout Lulus, PM digabung dengan PK dalam kelompok Kuantitatif. Biasakan menerjemahkan soal cerita menjadi model matematika sebelum menghitung.",
    tips: [
      "Soal cerita: tentukan variabel dan satuan sejak awal agar tidak salah tafsir.",
      "Data & peluang: baca tabel/grafik sampai tuntas sebelum melihat opsi.",
      "Geometri kontekstual: gambar sketsa sederhana untuk melihat hubungan antarunsur.",
    ],
    topics: [
      "Bilangan: representasi, sifat urutan, operasi hitung",
      "Himpunan & pola bilangan",
      "Aljabar: bentuk aljabar & aritmetika sosial",
      "Perbandingan & rasio",
      "Persamaan garis lurus & fungsi",
      "Persamaan & pertidaksamaan",
      "Pengukuran & geometri: garis, sudut, bangun datar/ruang",
      "Statistika deskriptif",
      "Aturan pencacahan & teori peluang",
    ],
    videos: [
      {
        title: "PM SNBT 2026 LENGKAP — 100 SOAL Penalaran Matematika (FULL 7 JAM)",
        channel: "Justin Leonardo",
        url: "https://www.youtube.com/watch?v=4Br18HKUThs",
        embedId: "4Br18HKUThs",
        topic: "100 soal PM dari 5 tryout + pembahasan lengkap; modul PDF di deskripsi video",
      },
      {
        title: "SOAL UTBK 2025 PENALARAN MATEMATIKA",
        channel: "Privat Al Faiz",
        url: "https://youtu.be/3yIqIyuYI3Q",
        embedId: "3yIqIyuYI3Q",
        topic: "Pembahasan soal Penalaran Matematika",
      },
    ],
    links: [
      {
        label: "Simulasi UTBK-SNBT 2026 gratis, 160 soal 195 menit (Defantri)",
        url: "https://www.defantri.com/p/simulasi-utbk-snbt-160-soal.html",
      },
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt",
      },
    ],
  },
  {
    id: "sumber-resmi",
    track: "umum",
    title: "Sumber Resmi & Latihan Gratis",
    subtitle: "CPNS & SNBT",
    info: [
      { label: "SKD CPNS 2026", value: "110 soal · 100 menit · CAT BKN" },
      { label: "UTBK SNBT 2026", value: "7 subtes · 160 soal · 195 menit" },
    ],
    intro:
      "Tautan resmi dan latihan gratis terpercaya untuk melengkapi belajarmu. Kisi-kisi CPNS 2026 mengacu KepmenPANRB No. 674 Tahun 2026; kisi-kisi SNBT mengacu framework resmi SNPMB. Selalu cek pengumuman terbaru di situs resmi sebelum mendaftar.",
    tips: [
      "Pendaftaran CPNS hanya melalui portal SSCASN BKN — waspadai situs tiruan.",
      "Simulasi resmi SNPMB tersedia melalui framework SNPMB.",
    ],
    topics: [
      "Portal pendaftaran CPNS (SSCASN)",
      "Situs BKN",
      "Situs resmi SNPMB",
      "Framework/kisi-kisi resmi SNPMB",
      "Kisi-kisi SKD CPNS 2026",
      "Kisi-kisi UTBK SNBT",
      "Latihan gratis TWK, TIU, dan Penalaran Umum",
      "Simulasi UTBK-SNBT 160 soal",
    ],
    videos: [],
    links: [
      { label: "Portal pendaftaran CPNS — SSCASN BKN", url: "https://sscasn.bkn.go.id/" },
      { label: "Badan Kepegawaian Negara (BKN)", url: "https://bkn.go.id/" },
      { label: "Situs Resmi SNPMB", url: "https://snpmb.bppp.kemdikbud.go.id/" },
      {
        label: "Framework/kisi-kisi resmi SNPMB",
        url: "https://framework-snpmb.bppp.kemdikbud.go.id/",
      },
      {
        label: "Kisi-kisi SKD CPNS 2026 lengkap (topik.id)",
        url: "https://www.topik.id/kisi-kisi-skd-cpns-2026-resmi-lengkap-dengan-materi-twk-tiu-dan-tkp",
      },
      {
        label: "Kisi-kisi SKD CPNS 2026 & passing grade (bewara.co.id)",
        url: "https://bewara.co.id/kisi-kisi-skd-cpns-2026-cek-materi-twk-tiu-tkp-dan-passing-grade-nya",
      },
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt",
      },
      {
        label: "Latihan soal TWK gratis + pembahasan (belajarcpns.id)",
        url: "https://belajarcpns.id/berita/latihan-soal-twk-cpns-pancasila-uud-1945-dan-nkri-pembahasan",
      },
      {
        label: "Contoh soal TIU + pembahasan (bedahskd.id)",
        url: "https://bedahskd.id/contoh-soal-tiu",
      },
      {
        label: "Materi Penalaran Umum UTBK gratis (Zenius)",
        url: "https://www.zenius.net/blog/utbk-tps-penalaran-umum",
      },
      {
        label: "Simulasi UTBK-SNBT 2026 gratis, 160 soal (Defantri)",
        url: "https://www.defantri.com/p/simulasi-utbk-snbt-160-soal.html",
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// Update v3 (2026-12-08): video tambahan terverifikasi, materi mendalam per
// bagian yang disinkronkan dengan tipe soal tryout, dan halaman PPU & PBM.
// URL video baru berasal dari hasil pencarian web 2026-12-08 dan daftar
// cadangan riset v2; channel yang belum terkonfirmasi ditandai apa adanya.

const EXTRA_VIDEOS: Record<string, BelajarVideo[]> = {
  twk: [
    {
      title: "SOAL TWK CPNS 2027 MODEL TERBARU",
      channel: "Privat Al Faiz",
      url: "https://www.youtube.com/watch?v=k2OdW0eB9wU",
      embedId: "k2OdW0eB9wU",
      topic: "Penalaran TWK model terbaru: pengamalan sila 1, 2, 5, Pasal 29 ayat (2), integritas, sejarah Sarekat Islam",
    },
    {
      title: "TWK CPNS DAN KEDINASAN 2026 IMPLEMENTASI PANCASILA KE-4 DAN KE-5",
      channel: "Privat Al Faiz",
      url: "https://www.youtube.com/watch?v=lGc1j7xf_C4",
      embedId: "lGc1j7xf_C4",
      topic: "Implementasi sila ke-4 dan ke-5 dalam soal penalaran TWK",
    },
    {
      title: "SOAL TWK CPNS DAN KEDINASAN 2026 PART 1",
      channel: "Privat Al Faiz",
      url: "https://www.youtube.com/watch?v=hAuJsVp5e1U",
      embedId: "hAuJsVp5e1U",
      topic: "Pembahasan soal TWK penalaran (bagian 1 dari seri TWK)",
    },
  ],
  tiu: [
    {
      title: "SOAL TIU CPNS 2027 - PERBANDINGAN SENILAI DAN TAK SENILAI",
      channel: "Privat Al Faiz",
      url: "https://www.youtube.com/watch?v=Q_VQbDra88U",
      embedId: "Q_VQbDra88U",
      topic: "Numerik: perbandingan senilai & tak senilai, pekerja-waktu, trik coret cepat",
    },
    {
      title: "TRYOUT FULL 110 SOAL SKD CPNS 2026/2027 SEKALI DUDUK | 100 MENIT + PEMBAHASAN",
      channel: "SiapSKD",
      url: "https://www.youtube.com/watch?v=9_9DR7nUu5I",
      embedId: "9_9DR7nUu5I",
      topic: "Bagian TIU soal 31–65: verbal (silogisme, analitis) dan numerik + pembahasan",
      note: "Narasi memakai text-to-speech (AI).",
    },
  ],
  tkp: [
    {
      title: "TRYOUT FULL 110 SOAL SKD CPNS 2026/2027 SEKALI DUDUK | 100 MENIT + PEMBAHASAN",
      channel: "SiapSKD",
      url: "https://www.youtube.com/watch?v=9_9DR7nUu5I",
      embedId: "9_9DR7nUu5I",
      topic: "Bagian TKP soal 66–110: enam aspek TKP + pembahasan bobot jawaban",
      note: "Narasi memakai text-to-speech (AI).",
    },
  ],
  pu: [
    {
      title: "Video Penalaran Umum (tersemat di artikel Bimbel Lavender: Penjelasan dan Contoh Soal UTBK SNBT Penalaran Umum)",
      channel: "Channel belum terkonfirmasi",
      url: "https://www.youtube.com/watch?v=RnUUT7BsPw0",
      embedId: "RnUUT7BsPw0",
      topic: "Penalaran induktif, deduktif, dan kuantitatif",
    },
  ],
  pk: [
    {
      title: "BAHAS MATERI & SOAL PREDIKSI ASLI PENGETAHUAN KUANTITATIF UTBK SNBT 2027 | PART 38",
      channel: "Channel belum terkonfirmasi (tutor: Kak Galuh)",
      url: "https://www.youtube.com/watch?v=CU8achlaxVs",
      embedId: "CU8achlaxVs",
      topic: "Geometri & trigonometri, fungsi kuadrat & linear, diskriminan",
      note: "Judul menyebut 2027, materinya sama dengan kisi-kisi 2026.",
    },
    {
      title: "Diketahui segitiga ABC sebangun dengan segitiga FED. Panjang DF sama dengan...",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=p2_hRPFINBo",
      embedId: "p2_hRPFINBo",
      topic: "Kesebangunan segitiga, perbandingan sisi bersesuaian, Pythagoras (soal asli UTBK, Prosus INTEN)",
    },
    {
      title: "Video matriks (seri soal asli UTBK Pengetahuan Kuantitatif, Prosus INTEN)",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=6Z2I16dMLJA",
      embedId: "6Z2I16dMLJA",
      topic: "Matriks",
    },
    {
      title: "Video kecukupan data & garis (seri soal asli UTBK Pengetahuan Kuantitatif, Prosus INTEN)",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=Ksr7x9ssHRg",
      embedId: "Ksr7x9ssHRg",
      topic: "Kecukupan data (data sufficiency) dan persamaan garis",
    },
    {
      title: "Video persamaan kuadrat & fungsi (seri soal asli UTBK Pengetahuan Kuantitatif, Prosus INTEN)",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=e8ce54bIA0U",
      embedId: "e8ce54bIA0U",
      topic: "Persamaan kuadrat dan fungsi",
    },
    {
      title: "Video 20 soal TO-1 Prosus INTEN (Pengetahuan Kuantitatif)",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=XK6YKfNDdD4",
      embedId: "XK6YKfNDdD4",
      topic: "Pembahasan 20 soal tryout Pengetahuan Kuantitatif",
    },
  ],
  "lit-bi": [
    {
      title: "PEMBAHASAN SOAL LKTO SNBT 2 | LITERASI BAHASA INDONESIA (Kuasai Soal yang Sering Keluar!)",
      channel: "Channel belum terkonfirmasi",
      url: "https://www.youtube.com/watch?v=tpW_ny-pBh0",
      embedId: "tpW_ny-pBh0",
      topic: "Trik memahami teks, menemukan ide pokok, dan soal jebakan Literasi BI",
    },
  ],
  "lit-bing": [
    {
      title: "Video literasi Bahasa Inggris (artikel Ruangguru: Contoh Soal Literasi Bahasa Inggris UTBK-SNBT 2026)",
      channel: "Ruangguru (atribusi dari konteks artikel)",
      url: "https://www.youtube.com/watch?v=qKbKTSPlqsk",
      embedId: "qKbKTSPlqsk",
      topic: "Pemahaman bacaan berbahasa Inggris",
    },
    {
      title: "Video literasi Bahasa Inggris (artikel Ruangguru: Contoh Soal Literasi Bahasa Inggris UTBK-SNBT 2026)",
      channel: "Ruangguru (atribusi dari konteks artikel)",
      url: "https://www.youtube.com/watch?v=wabTpV_077w",
      embedId: "wabTpV_077w",
      topic: "Pemahaman bacaan berbahasa Inggris",
    },
  ],
  pm: [
    {
      title: "Diketahui segitiga ABC sebangun dengan segitiga FED. Panjang DF sama dengan...",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=p2_hRPFINBo",
      embedId: "p2_hRPFINBo",
      topic: "Geometri kontekstual: kesebangunan segitiga & Pythagoras langkah demi langkah",
    },
    {
      title: "Video persamaan kuadrat & fungsi (seri soal asli UTBK, Prosus INTEN)",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=e8ce54bIA0U",
      embedId: "e8ce54bIA0U",
      topic: "Aljabar & fungsi untuk soal Penalaran Matematika",
    },
    {
      title: "Video kecukupan data & garis (seri soal asli UTBK, Prosus INTEN)",
      channel: "Justin Leonardo (atribusi belum terkonfirmasi penuh)",
      url: "https://www.youtube.com/watch?v=Ksr7x9ssHRg",
      embedId: "Ksr7x9ssHRg",
      topic: "Persamaan garis lurus dan kecukupan data",
    },
  ],
};

const SECTIONS: Record<string, BelajarSection[]> = {
  twk: [
    {
      heading: "Pancasila: bunyi, lambang, dan pengamalan tiap sila",
      body: "Soal TWK jarang berhenti di hafalan bunyi sila. Pola yang sering keluar: diberi contoh perilaku, lalu ditanya sila yang paling tepat. Kuncinya kenali kata kunci tiap sila — sila 1 soal ketuhanan dan toleransi beragama, sila 2 kemanusiaan dan keadilan terhadap sesama, sila 3 persatuan dan kepentingan bangsa di atas golongan, sila 4 musyawarah dan perwakilan, sila 5 keadilan sosial dan kesejahteraan bersama.",
      points: [
        "Lambang: bintang (1), rantai (2), pohon beringin (3), kepala banteng (4), padi dan kapas (5).",
        "Rumusan resmi Pancasila ada di Pembukaan UUD 1945 alinea keempat, disahkan PPKI 18 Agustus 1945.",
        "1 Juni 1945 = pidato Soekarno (Hari Lahir Pancasila); 22 Juni 1945 = Piagam Jakarta; jangan tertukar.",
        "Jika dua sila terasa cocok, pilih yang kata kuncinya paling spesifik disebut di soal.",
      ],
      sync: "Di tryout CPNS, soal TWK tentang sila, lambang, dan tanggal-tanggal ini muncul di tryout gratis maupun lengkap — persis pola kata kunci di atas.",
    },
    {
      heading: "UUD 1945: pasal-pasal kunci yang wajib hafal",
      body: "Tidak perlu hafal seluruh pasal. Fokus pasal yang berulang kali ditanyakan: Pasal 1 (bentuk negara, kedaulatan rakyat, negara hukum), 25A (negara kepulauan), 26–27 (warga negara), 28A–28J (HAM), 29 (agama), 30 (pertahanan), 31 (pendidikan), 33 (perekonomian), 34 (kesejahteraan sosial), dan 37 (perubahan UUD).",
      points: [
        "Pasal 1 ayat (1) kesatuan berbentuk republik; ayat (2) kedaulatan rakyat; ayat (3) negara hukum.",
        "Amandemen dilakukan 4 kali: 1999, 2000, 2001, 2002. Pembukaan tidak ikut diubah.",
        "Mahkamah Konstitusi menguji undang-undang terhadap UUD (Pasal 24C); Mahkamah Agung menguji peraturan di bawah undang-undang.",
        "Anggaran pendidikan minimal 20% APBN/APBD ada di Pasal 31 ayat (4).",
      ],
      sync: "Soal tryout TWK banyak menanyakan bunyi dan isi pasal-pasal ini secara langsung, jadi daftar di atas adalah contekan yang paling menghemat waktu.",
    },
    {
      heading: "NKRI, Wawasan Nusantara, dan Bhinneka Tunggal Ika",
      body: "NKRI adalah negara kesatuan berbentuk republik dan negara kepulauan berciri Nusantara (Pasal 25A), ditegaskan Deklarasi Djuanda 13 Desember 1957 bahwa laut di antara pulau-pulau adalah bagian wilayah Indonesia. Wawasan Nusantara adalah cara pandang bangsa tentang diri dan lingkungannya sebagai satu kesatuan. Bhinneka Tunggal Ika berasal dari Kakawin Sutasoma karya Mpu Tantular.",
      points: [
        "Deklarasi Djuanda = tonggak konsep negara kepulauan (archipelagic state).",
        "Sumpah Pemuda 28 Oktober 1928: satu tanah air, satu bangsa, satu bahasa (Indonesia).",
        "Soal situasi kebhinekaan: pilih jawaban yang merangkul perbedaan, bukan menyeragamkan.",
      ],
      sync: "Topik ini muncul di tryout sebagai soal fakta (Djuanda, Sutasoma, Sumpah Pemuda) dan soal situasi toleransi.",
    },
    {
      heading: "Nasionalisme, integritas, dan bela negara dalam soal situasi",
      body: "Tiga komponen ini hampir selalu berbentuk cerita pendek. Nasionalisme = mengutamakan kepentingan bangsa; integritas = jujur dan konsisten meski tidak diawasi; bela negara = kerelaan berkorban dan menjaga keutuhan wilayah sesuai profesi masing-masing, bukan hanya urusan militer. Jawaban terbaik biasanya yang aktif dan mengorbankan kepentingan pribadi/golongan.",
      points: [
        "Hindari opsi yang menguntungkan diri sendiri, keluarga, atau kelompok tertentu.",
        "Integritas diuji lewat gratifikasi, titip absen, dan manipulasi data — tolak dan laporkan lewat jalur resmi.",
        "Bela negara masa kini termasuk melawan hoaks dan menjaga persatuan di ruang digital.",
      ],
      sync: "Soal situasi TWK di tryout lengkap memakai pola ini; strategi kata kunci yang sama juga membantu menjawab TKP.",
    },
  ],
  tiu: [
    {
      heading: "Verbal: silogisme dan kesimpulan yang pasti",
      body: "Silogisme menguji kesimpulan yang PASTI benar dari premis, bukan yang mungkin benar. Trik cepat: cari kata penghubung kedua premis, perhatikan kata semua/sebagian/tidak ada. Jika premis hanya bicara sebagian, kesimpulan semua hampir pasti salah. Pola jika-maka: kontraposisi selalu sah (jika A maka B, tidak B berarti tidak A), kebalikannya tidak sah.",
      points: [
        "Semua A adalah B + sebagian C adalah A → sebagian C adalah B (pasti).",
        "Jika A maka B + tidak B → tidak A (modus tollens, pasti).",
        "Jangan tambahkan pengetahuan umum di luar premis.",
        "Analogi kata: tentukan dulu hubungan pasangan pertama (fungsi, sebab-akibat, bagian-keseluruhan), baru cocokkan.",
      ],
      sync: "Soal TIU verbal di tryout meliputi sinonim, analogi (mis. Pena : Menulis), pengelompokan kata, dan silogisme — kerjakan dengan aturan pasti di atas.",
    },
    {
      heading: "Numerik: deret angka langkah demi langkah",
      body: "Urutan cek deret: (1) selisih antar suku, (2) rasio (kali/bagi), (3) selisih dari selisih, (4) pola selang-seling suku ganjil dan genap dipisah, (5) pola kuadrat/kubik ditambah konstanta. Contoh 3, 6, 11, 18, 27: selisihnya 3, 5, 7, 9 (naik 2), jadi selisih berikutnya 11 dan suku berikutnya 38.",
      points: [
        "Deret menurun cepat seperti 81, 27, 9, 3 biasanya dibagi 3 tiap langkah.",
        "Jika selisih berantakan, pisahkan posisi ganjil dan genap — sering ada dua pola sederhana.",
        "Tulis selisih di bawah deret; jangan menghitung di kepala saja.",
      ],
      sync: "Deret angka selalu ada di tryout TIU gratis dan lengkap; metode cek berurutan ini membuat soal deret selesai di bawah satu menit.",
    },
    {
      heading: "Numerik: perbandingan, persen, dan soal cerita",
      body: "Perbandingan senilai: satu naik, yang lain ikut naik (harga dan jumlah barang). Perbandingan tak senilai: satu naik, yang lain turun (pekerja dan waktu selesai). Soal cerita jarak-kecepatan-waktu memakai jarak = kecepatan × waktu. Aritmetika sosial: untung/rugi dan diskon selalu dihitung dari harga awal, bukan harga akhir.",
      points: [
        "Pekerja bertambah → waktu berkurang: kalikan pekerja × waktu sebagai total pekerjaan.",
        "Diskon bertingkat tidak bisa dijumlahkan langsung; hitung bertahap.",
        "KPK untuk kejadian berulang bersamaan; FPB untuk membagi rata sebanyak-banyaknya.",
        "Sederhanakan pecahan dan persen sebelum mengalikan angka besar.",
      ],
      sync: "Soal cerita TIU di tryout (kecepatan, FPB, untung-rugi, perbandingan) semuanya memakai empat pola ini.",
    },
    {
      heading: "Figural: serial, analogi, dan matriks gambar",
      body: "Soal figural menilai perubahan bentuk: rotasi, jumlah elemen, posisi, dan arsiran. Periksa satu aspek dalam satu waktu. Pada matriks 3×3, baca pola per baris dulu, lalu per kolom; biasanya jumlah atau gabungan dua gambar pertama menghasilkan gambar ketiga.",
      points: [
        "Serial gambar: ikuti satu objek bergerak, abaikan objek lain dulu.",
        "Analogi gambar: temukan aturan gambar 1 ke 2, terapkan persis ke gambar 3.",
        "Ketidaksamaan gambar: cari aturan yang dipenuhi empat opsi, satu yang menyimpang adalah jawaban.",
      ],
      sync: "Tryout TIU berbasis teks, jadi figural dilatih lewat video figural di halaman ini agar tetap siap menghadapi CAT asli.",
    },
  ],
  tkp: [
    {
      heading: "Cara membaca bobot TKP 1 sampai 5",
      body: "Tidak ada jawaban salah mutlak di TKP; tiap opsi berbobot 1–5 dan kosong bernilai 0, jadi jangan pernah mengosongkan. Bobot 5 hampir selalu: proaktif menyelesaikan masalah, empatik, mematuhi aturan, dan menjaga hubungan baik. Bobot 1 biasanya pasif, menghindar, menyalahkan orang lain, atau melanggar aturan.",
      points: [
        "Target aman passing grade 166 dari 45 soal = rata-rata bobot di atas 3,7 per soal.",
        "Opsi yang baik tapi melanggar prosedur biasanya hanya berbobot 3–4.",
        "Opsi menunggu perintah/diam hampir tidak pernah berbobot 5.",
      ],
      sync: "Di tryout, pembahasan TKP menampilkan bobot tiap opsi — gunakan untuk melatih intuisi memilih bobot 5.",
    },
    {
      heading: "Pelayanan publik dan jejaring kerja",
      body: "Pelayanan publik: dahulukan kebutuhan warga, jelaskan prosedur dengan ramah, beri solusi atau alternatif yang sah. Jejaring kerja: aktif membangun dan merawat relasi, terbuka pada ide rekan berbeda latar belakang, dan menyelesaikan konflik dengan komunikasi, bukan menghindar.",
      points: [
        "Warga marah: dengarkan, empati, jelaskan, tawarkan jalan keluar sesuai aturan.",
        "Antrean dan berkas kurang: bantu cek kelengkapan, jangan terima berkas tidak lengkap demi kasihan.",
        "Konflik tim: ajak bicara langsung dan fokus pada masalah, bukan pribadi.",
      ],
      sync: "Skenario antrean, keluhan warga, dan kerja tim adalah soal TKP terbanyak di tryout CPNS.",
    },
    {
      heading: "Profesionalisme, TIK, dan sosial budaya",
      body: "Profesionalisme: tanggung jawab, disiplin, mengakui dan memperbaiki kesalahan, menolak gratifikasi. Teknologi informasi: mau belajar sistem baru, menjaga keamanan data dan kata sandi. Sosial budaya: menghormati adat setempat dan beradaptasi tanpa memaksakan kebiasaan sendiri.",
      points: [
        "Ditawari imbalan untuk memenangkan tender: tolak dan laporkan — itu bobot 5 integritas.",
        "Gagal mencapai target: evaluasi penyebab dan perbaiki, bukan menyalahkan keadaan.",
        "Sistem digital baru: pelajari dan bantu rekan yang kesulitan.",
      ],
      sync: "Soal gratifikasi, kegagalan target, dan adaptasi teknologi muncul berulang di tryout TKP lengkap.",
    },
    {
      heading: "Anti radikalisme: aktif, tenang, lewat jalur resmi",
      body: "Jawaban terbaik anti radikalisme bersifat aktif mencegah penyebaran konten intoleran, tetap tenang dan tidak membalas dengan kebencian, serta memakai jalur resmi bila berlanjut. Diam saja atau keluar grup biasanya berbobot rendah karena tidak menyelesaikan masalah.",
      points: [
        "Konten provokatif di grup kantor: ingatkan dengan sopan, jangan ikut menyebar, laporkan bila berlanjut.",
        "Cek kebenaran informasi sebelum menanggapi atau meneruskan.",
        "Ajak dialog dan beri pemahaman kebangsaan, bukan memusuhi orangnya.",
      ],
      sync: "Skenario grup percakapan dan ujaran kebencian adalah pola soal anti radikalisme di tryout.",
    },
  ],
  pu: [
    {
      heading: "Induktif: kesesuaian pernyataan dan sebab-akibat",
      body: "Soal induktif memberi stimulus berisi fakta, lalu menanyakan pernyataan yang sesuai, memperkuat, atau memperlemah. Jawaban yang benar harus didukung stimulus; opsi yang benar secara umum tetapi tidak disebut di stimulus adalah jebakan. Untuk sebab-akibat, pastikan hubungan yang ditanyakan memang dinyatakan, bukan sekadar dua hal terjadi bersamaan.",
      points: [
        "Tandai kata kunci stimulus: semua, sebagian, cenderung, meningkat.",
        "Opsi dengan kata mutlak (selalu, pasti, tidak pernah) sering salah kecuali stimulus menyatakannya.",
        "Memperlemah = membuat kesimpulan stimulus kurang meyakinkan, bukan membantah topik lain.",
      ],
      sync: "Soal Penalaran Umum di tryout SNBT memakai stimulus pendek dengan pola sesuai/memperlemah seperti ini.",
    },
    {
      heading: "Deduktif: simpulan logis dan penalaran analitik",
      body: "Deduktif sama seperti silogisme TIU: kesimpulan harus pasti. Penalaran analitik menanyakan urutan, posisi, atau jadwal dari sekumpulan syarat — buat tabel atau urutan coretan, masukkan syarat yang paling pasti dulu, lalu eliminasi opsi yang melanggar satu syarat saja.",
      points: [
        "Jika semua A adalah B dan X bukan B, maka X bukan A.",
        "Soal urutan: tulis posisi 1–5, coret kemungkinan yang dilarang syarat.",
        "Satu opsi gugur cukup dengan satu syarat yang dilanggar.",
      ],
      sync: "Simpulan logis dan urutan posisi muncul di soal Penalaran Umum tryout gratis maupun lengkap.",
    },
    {
      heading: "Kuantitatif dasar: pola, perbandingan kuantitas, aritmetika",
      body: "Bagian kuantitatif PU memakai matematika dasar: pola bilangan, operasi hitung, persen, dan perbandingan dua kuantitas. Sederhanakan kedua nilai ke bentuk yang sama sebelum membandingkan, misalnya pecahan, desimal, dan persen diubah semua menjadi desimal.",
      points: [
        "Pola 4, 9, 16, 25, 36 adalah kuadrat 2² sampai 6², berikutnya 49.",
        "Pola 3, 7, 15, 31, 63: tiap suku = suku sebelumnya × 2 + 1.",
        "Soal umur: buat persamaan dari selisih dan jumlah, selesaikan bertahap.",
      ],
      sync: "Pola bilangan dan soal umur/perbandingan adalah soal kuantitatif PU yang berulang di tryout.",
    },
  ],
  pk: [
    {
      heading: "Aljabar dan fungsi: komposisi, invers, persamaan",
      body: "Fungsi komposisi dikerjakan dari fungsi terdalam: (f∘g)(x) berarti masukkan g(x) ke f. Invers menukar peran x dan y lalu menyelesaikan untuk y. Persamaan linear satu variabel diselesaikan dengan memindahkan suku: kumpulkan x di satu sisi, konstanta di sisi lain.",
      points: [
        "Jika 3x + 7 = 25, maka 3x = 18 dan x = 6.",
        "Invers fungsi rasional: perhatikan penyebut tidak boleh nol (domain).",
        "Operasi khusus: ikuti definisi simbol di soal persis, jangan pakai arti biasa.",
      ],
      sync: "Soal Kuantitatif tryout SNBT mencakup persamaan linear, fungsi, dan operasi khusus dengan pola ini.",
    },
    {
      heading: "Geometri dan trigonometri dasar",
      body: "Kesebangunan: sisi bersesuaian sebanding; tentukan pasangan sudut yang sama dulu. Pythagoras untuk segitiga siku-siku: sisi miring² = jumlah kuadrat kedua sisi lain. Trigonometri sudut lancip: sin = depan/miring, cos = samping/miring, tan = depan/samping; jika sin θ = 3/5 maka cos θ = 4/5.",
      points: [
        "Segitiga 3-4-5 dan kelipatannya paling sering muncul; hafalkan.",
        "Gambar sketsa dan tandai sisi yang diketahui sebelum menghitung.",
        "Pertidaksamaan dua variabel: arsir daerah penyelesaian, uji satu titik.",
      ],
      sync: "Soal geometri dan trigonometri dasar ada di kelompok Kuantitatif tryout; video kesebangunan di halaman ini membahasnya langkah demi langkah.",
    },
    {
      heading: "Statistika, peluang, dan kecukupan data",
      body: "Mean = jumlah data dibagi banyak data; median = nilai tengah setelah diurutkan; modus = yang paling sering muncul. Peluang = kejadian yang dicari dibagi seluruh kemungkinan. Kecukupan data: nilai pernyataan (1) sendiri, lalu (2) sendiri, baru gabungan — jangan langsung menggabungkan.",
      points: [
        "Peluang kartu As dari 52 kartu = 4/52 = 1/13.",
        "Perubahan mean: hitung total lama, tambah/kurang data, bagi jumlah baru.",
        "Kecukupan data gugur jika satu pernyataan memberi dua jawaban berbeda.",
      ],
      sync: "Peluang, statistika, dan kecukupan data adalah tipe soal Kuantitatif yang muncul di tryout lengkap.",
    },
  ],
  "lit-bi": [
    {
      heading: "Inti bacaan dan gagasan utama",
      body: "Gagasan utama adalah hal yang dibicarakan seluruh paragraf, bukan detail salah satu kalimat. Baca kalimat pertama dan terakhir tiap paragraf untuk memetakan teks dengan cepat, lalu uji opsi: opsi yang hanya menyebut contoh atau detail biasanya bukan gagasan utama.",
      points: [
        "Opsi terlalu sempit (hanya satu detail) dan terlalu luas (melebihi teks) sama-sama salah.",
        "Judul yang tepat mencakup isi keseluruhan teks.",
        "Baca pertanyaan dulu, baru pindai teks mencari kata kuncinya.",
      ],
      sync: "Soal Literasi tryout selalu diawali pertanyaan inti bacaan/main idea dari teks yang diberikan.",
    },
    {
      heading: "Inferensi, fakta-opini, dan makna kata",
      body: "Inferensi yang benar didukung teks meski tidak tertulis persis. Fakta dapat diverifikasi; opini mengandung penilaian penulis. Makna kontekstual kata diuji dengan mengganti kata itu memakai tiap opsi ke dalam kalimat — yang membuat kalimat tetap masuk akal adalah jawabannya.",
      points: [
        "Kata penanda opini: seharusnya, sebaiknya, sangat, paling, diduga.",
        "Inferensi yang menambahkan informasi baru dari luar teks adalah jebakan.",
        "Sebab-akibat dalam teks eksplanatif ditandai karena, sehingga, akibatnya.",
      ],
      sync: "Pertanyaan makna kata, simpulan, dan pernyataan yang sesuai teks adalah pola tetap soal Literasi tryout.",
    },
    {
      heading: "Teks argumentatif dan ulasan",
      body: "Pada teks argumentatif, bedakan gagasan pendirian penulis dari fakta pendukungnya. Soal sering menanyakan data yang relevan/tidak relevan dengan pendirian itu. Pada teks ulasan, nilai kelengkapan dan keakuratan paparan: apakah ulasan menyebut kelebihan, kekurangan, dan simpulan secara seimbang.",
      points: [
        "Fakta relevan = langsung mendukung atau melemahkan pendirian penulis.",
        "Sikap penulis terlihat dari pilihan kata bermuatan positif/negatif.",
        "Hubungan antarparagraf: penambahan, pertentangan, sebab-akibat, contoh.",
      ],
      sync: "Teks argumentatif dan eksplanatif saintek/sosial-humaniora dipakai bergantian di soal Literasi tryout.",
    },
  ],
  "lit-bing": [
    {
      heading: "Main idea, detail, and inference",
      body: "Strateginya sama dengan Literasi BI, hanya bahasanya Inggris. Main idea mencakup seluruh teks; detail questions jawabannya tertulis di teks (cari kata kunci yang sama); inference harus didukung teks. Jangan menerjemahkan kata demi kata — tangkap maksud tiap paragraf.",
      points: [
        "Detail: pindai teks mencari nama, angka, atau kata kunci dari pertanyaan.",
        "Inference yang benar tidak menambah fakta baru.",
        "Except/NOT questions: tiga opsi benar menurut teks, satu yang menyimpang adalah jawaban.",
      ],
      sync: "Teks bahasa Inggris di soal Literasi tryout menanyakan main idea, detail, dan inference dengan pola ini.",
    },
    {
      heading: "Vocabulary in context and reference",
      body: "Makna kata ditebak dari kalimat sekitarnya: cari kata penjelas, contoh, atau lawan kata di kalimat yang sama. Reference (it, they, this, those) merujuk kata benda terdekat sebelumnya yang masuk akal secara makna dan jumlah (tunggal/jamak).",
      points: [
        "Ganti kata yang ditanyakan dengan tiap opsi; pilih yang kalimatnya tetap wajar.",
        "Akhiran -s pada kata kerja membantu menentukan subjek tunggal.",
        "Kata penghubung however/although menandai pertentangan makna.",
      ],
      sync: "Soal vocabulary dan reference muncul di hampir setiap teks Inggris pada tryout Literasi.",
    },
    {
      heading: "Author's tone, purpose, and text structure",
      body: "Tone adalah sikap penulis (positive, critical, neutral, informative) yang terlihat dari kata sifat bermuatan. Purpose adalah tujuan teks: to inform, to persuade, to explain, to entertain. Struktur teks ditanyakan lewat fungsi paragraf: pembuka, contoh, bantahan, simpulan.",
      points: [
        "Teks berisi data dan penjelasan netral → tone informative/objective.",
        "Ajakan dan kata should/must → purpose to persuade.",
        "Paragraf sesudahnya biasanya melanjutkan topik kalimat terakhir teks.",
      ],
      sync: "Pertanyaan sikap/tujuan penulis dan kelanjutan paragraf adalah tipe soal tetap Literasi Inggris di tryout.",
    },
  ],
  pm: [
    {
      heading: "Menerjemahkan soal cerita menjadi model matematika",
      body: "Penalaran Matematika menilai penerapan, bukan hafalan rumus. Langkah tetap: tentukan yang diketahui dan ditanya, beri variabel, tulis hubungan dalam persamaan, baru hitung. Aritmetika sosial (untung, rugi, diskon, bunga) dan perbandingan adalah konteks yang paling sering dipakai.",
      points: [
        "Harga jual rugi 10% dari Rp150.000 = 90% × 150.000 = Rp135.000.",
        "Perbandingan senilai untuk harga-jumlah; tak senilai untuk pekerja-waktu.",
        "Satuan harus sama sebelum dibandingkan (km/jam, menit, persen).",
      ],
      sync: "Soal cerita aritmetika sosial dan perbandingan ada di kelompok Kuantitatif tryout SNBT.",
    },
    {
      heading: "Bilangan, pola, himpunan, dan aljabar kontekstual",
      body: "Pola bilangan dicari dari selisih, rasio, atau bentuk kuadrat. Himpunan memakai diagram Venn untuk irisan dan gabungan. Persamaan garis lurus y = mx + c: m adalah kemiringan; dua garis sejajar kemiringannya sama, tegak lurus hasil kali kemiringannya −1.",
      points: [
        "Soal himpunan: mulai dari irisan semua kelompok di tengah diagram.",
        "Fungsi dari tabel: cari pola perubahan y terhadap x.",
        "Pertidaksamaan: balik tanda jika dikali/dibagi bilangan negatif.",
      ],
      sync: "Pola bilangan dan aljabar kontekstual menyatu dengan soal Kuantitatif tryout; materi ini memperkuatnya.",
    },
    {
      heading: "Geometri kontekstual dan data & peluang",
      body: "Pengukuran dan geometri muncul sebagai luas, keliling, volume, dan kesebangunan dalam konteks nyata — gambar sketsa sederhana sangat membantu. Data dan ketidakpastian mencakup membaca tabel/grafik, statistika deskriptif, aturan pencacahan, dan peluang.",
      points: [
        "Baca judul, satuan, dan keterangan tabel/grafik sampai tuntas sebelum melihat opsi.",
        "Pencacahan: kalikan banyak pilihan tiap tahap jika semua tahap wajib dipilih.",
        "Peluang komplemen: 1 dikurangi peluang kejadian lawannya, sering lebih cepat.",
      ],
      sync: "Geometri dan peluang kontekstual adalah bagian soal Kuantitatif tryout yang paling terbantu sketsa dan tabel.",
    },
  ],
  ppu: [
    {
      heading: "Ide pokok makna dan kesesuaian wacana",
      body: "PPU menguji pemahaman kata dan wacana: ide pokok, makna kata dan bentuk kata, kesesuaian isi wacana, hubungan antarparagraf, dan sinonim. Karena waktunya hanya 15 menit untuk 20 soal, biasakan membaca pertanyaan dulu lalu mencari kalimat yang relevan.",
      points: [
        "Hubungan antarparagraf: penambahan, pertentangan, sebab-akibat, perincian.",
        "Kalimat tidak logis biasanya mengandung kata yang bertentangan dengan konteks.",
        "Makna bertingkat (hipernim-hiponim): kata yang lebih luas mencakup kata yang lebih sempit.",
      ],
      sync: "PPU belum punya soal khusus di tryout; materi ini memperkuat soal Literasi Bahasa Indonesia yang ada.",
    },
    {
      heading: "Kata berpasangan tetap dan bentuk kata",
      body: "Kata majemuk/kata berpasangan tetap membentuk makna baru dan tidak bisa disisipi kata lain, misalnya rumah sakit dan meja hijau (pengadilan). Berbeda dengan frasa yang unsur-unsurnya masih bisa dipisah tanpa mengubah makna. Soal juga menanyakan imbuhan yang tepat dan kata baku.",
      points: [
        "Kata majemuk tidak dapat disisipi kata di tengahnya.",
        "Kata baku yang sering keliru: aktivitas, praktik, risiko, analisis, izin, jadwal.",
        "Imbuhan me-...-kan dan me-...-i berbeda fungsi; perhatikan objek kalimatnya.",
      ],
      sync: "Pemahaman bentuk kata membantu soal makna kata pada Literasi tryout dan subtes PPU UTBK asli.",
    },
  ],
  pbm: [
    {
      heading: "Kalimat efektif: hemat, jelas, dan sepadan",
      body: "Kalimat efektif punya subjek dan predikat yang jelas, hemat kata, dan tidak ambigu. Jebakan tersering: kata depan (bagi, dalam, menurut, tentang) di depan subjek sehingga kalimat kehilangan subjek; pemborosan seperti para siswa-siswa dan saling ... satu sama lain; serta rincian yang tidak sejajar bentuknya.",
      points: [
        "Bagi semua mahasiswa harus membayar → Semua mahasiswa harus membayar.",
        "Para sudah bermakna jamak, tidak perlu pengulangan kata.",
        "Rincian sejajar: semua nomina atau semua verba, jangan dicampur.",
      ],
      sync: "PBM belum punya soal khusus di tryout; kemampuan menyunting ini memperkuat soal Literasi Bahasa Indonesia.",
    },
    {
      heading: "Ejaan, kata baku, dan konjungsi",
      body: "Soal PBM menanyakan penulisan sesuai EYD dan kata baku KBBI: kerja sama (dipisah), di sana (kata depan dipisah), memengaruhi, aktivitas, praktik. Konjungsi dipilih menurut hubungan makna: sehingga untuk akibat, tetapi untuk pertentangan, atau untuk pilihan, karena untuk sebab.",
      points: [
        "Di- sebagai awalan ditulis serangkai (dibaca); di sebagai kata depan dipisah (di rumah).",
        "Huruf kapital untuk nama orang, lembaga, dan awal kalimat — bukan kata umum.",
        "Tanda koma sebelum kata penghubung pertentangan dalam kalimat majemuk.",
      ],
      sync: "Ketepatan ejaan dan konjungsi adalah bekal langsung untuk subtes PBM UTBK dan membaca teks Literasi tryout.",
    },
    {
      heading: "Kepaduan wacana dan simpulan",
      body: "Paragraf yang padu punya satu ide pokok dan kalimat-kalimat yang saling berhubungan. Soal menanyakan kalimat yang tidak padu, urutan kalimat yang tepat, dan simpulan isi bacaan. Cari kata penghubung dan pengulangan kata kunci antar kalimat untuk menentukan urutan.",
      points: [
        "Kalimat yang topiknya menyimpang dari ide pokok adalah yang tidak padu.",
        "Kata ini/itu/tersebut biasanya merujuk kalimat sebelumnya.",
        "Simpulan tidak boleh lebih luas dari isi bacaan.",
      ],
      sync: "Kepaduan dan simpulan adalah pola yang sama dengan soal inti bacaan pada Literasi tryout.",
    },
  ],
};

const SYNC_NOTES: Record<string, string> = {
  twk: "Materi TWK ini sinkron dengan soal TWK di Tryout CPNS Gratis (8 soal) dan Paket 1–5 (30 soal per paket): sila Pancasila, pasal UUD 1945, NKRI, dan soal situasi kebangsaan.",
  tiu: "Materi TIU ini sinkron dengan soal TIU di Tryout CPNS Gratis (8 soal) dan Paket 1–5 (35 soal per paket): verbal, deret angka, perbandingan, dan soal cerita.",
  tkp: "Materi TKP ini sinkron dengan soal TKP di Tryout CPNS Gratis (8 soal) dan Paket 1–5 (45 soal per paket) yang berbobot 1–5 tiap opsi.",
  pu: "Materi Penalaran Umum ini sinkron dengan soal Penalaran Umum di Tryout SNBT Gratis (8 soal) dan Lengkap (40 soal).",
  pk: "Materi Pengetahuan Kuantitatif ini sinkron dengan kelompok soal Kuantitatif di Tryout SNBT Gratis (8 soal) dan Lengkap (40 soal).",
  "lit-bi": "Materi Literasi Bahasa Indonesia ini sinkron dengan kelompok soal Literasi di Tryout SNBT Gratis (8 soal) dan Lengkap (40 soal).",
  "lit-bing": "Materi Literasi Bahasa Inggris ini sinkron dengan teks bahasa Inggris pada kelompok soal Literasi di Tryout SNBT Gratis dan Lengkap.",
  pm: "Materi Penalaran Matematika ini sinkron dengan kelompok soal Kuantitatif di Tryout SNBT Gratis (8 soal) dan Lengkap (40 soal).",
  ppu: "PPU adalah subtes resmi UTBK (20 soal, 15 menit). Di Tryout Lulus belum ada soal PPU khusus; materi ini memperkuat soal Literasi Bahasa Indonesia.",
  pbm: "PBM adalah subtes resmi UTBK (20 soal, 25 menit). Di Tryout Lulus belum ada soal PBM khusus; materi ini memperkuat soal Literasi Bahasa Indonesia.",
};

const EXTRA_PAGES: BelajarPage[] = [
  {
    id: "ppu",
    track: "snbt",
    title: "Pengetahuan & Pemahaman Umum (PPU)",
    subtitle: "SNBT · UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "20 soal" },
      { label: "Waktu", value: "15 menit" },
      { label: "Kelompok", value: "Tes Potensi Skolastik" },
    ],
    intro:
      "PPU menguji ide pokok makna, kata dan bentuk kata, kesesuaian wacana, hubungan antarparagraf, dan sinonim. Waktunya paling singkat di antara subtes TPS, jadi kecepatan membaca pertanyaan dan menemukan kalimat kunci sangat menentukan.",
    tips: [
      "Baca pertanyaan dulu; waktu rata-rata hanya 45 detik per soal.",
      "Untuk makna kata, uji opsi dengan menggantinya ke dalam kalimat.",
      "Hubungan antarparagraf ditentukan kata penghubung di awal paragraf kedua.",
    ],
    topics: [
      "Ide pokok makna wacana",
      "Kata & bentuk kata (imbuhan, kata majemuk)",
      "Kesesuaian isi wacana",
      "Hubungan antarparagraf",
      "Sinonim & makna bertingkat (hipernim-hiponim)",
      "Kalimat tidak logis dalam bacaan",
    ],
    videos: [
      {
        title: "Video PPU (tersemat di artikel Bimbel Lavender: Pengetahuan dan Pemahaman Umum UTBK SNBT)",
        channel: "Channel belum terkonfirmasi",
        url: "https://www.youtube.com/watch?v=ukqfxGIa_9g",
        embedId: "ukqfxGIa_9g",
        topic: "Penjelasan subtes Pengetahuan dan Pemahaman Umum",
      },
    ],
    links: [
      {
        label: "Contoh soal PPU UTBK + tips mengerjakannya (Zenius)",
        url: "https://zenius.net/blog/contoh-soal-ppu-utbk/",
      },
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt",
      },
    ],
  },
  {
    id: "pbm",
    track: "snbt",
    title: "Pemahaman Bacaan & Menulis (PBM)",
    subtitle: "SNBT · UTBK",
    info: [
      { label: "Jumlah soal (UTBK resmi)", value: "20 soal" },
      { label: "Waktu", value: "25 menit" },
      { label: "Kelompok", value: "Tes Potensi Skolastik" },
    ],
    intro:
      "PBM menggabungkan memahami teks dan menyunting tulisan: ide pokok, kepaduan wacana, kalimat efektif, ejaan dan konjungsi, makna kata, bentuk kata, dan simpulan. Ini subtes yang paling cepat naik nilainya dengan latihan menyunting kalimat.",
    tips: [
      "Cari subjek dan predikat dulu; kalimat tanpa subjek pasti tidak efektif.",
      "Buang kata yang maknanya sudah tercakup kata lain.",
      "Hafalkan kata baku yang sering keliru: aktivitas, praktik, risiko, analisis.",
    ],
    topics: [
      "Ide pokok bacaan",
      "Kepaduan wacana & urutan kalimat",
      "Kalimat efektif",
      "Ejaan & huruf kapital",
      "Konjungsi yang tepat",
      "Makna kata & bentuk kata",
      "Simpulan isi bacaan",
    ],
    videos: [
      {
        title: "Pemahaman Bacaan & Menulis (PBM) bersama Nav Bibin | IO PATH",
        channel: "IO PATH",
        url: "https://www.youtube.com/watch?v=rYTdpDZeeaE",
        embedId: "rYTdpDZeeaE",
        topic: "Materi & trik cepat PBM topik huruf kapital",
      },
      {
        title: "Video PBM (tersemat di artikel Bimbel Lavender: Pemahaman Bacaan dan Menulis SNBT UTBK)",
        channel: "Channel belum terkonfirmasi",
        url: "https://www.youtube.com/watch?v=n_8HsODpV0A",
        embedId: "n_8HsODpV0A",
        topic: "Penjelasan subtes Pemahaman Bacaan dan Menulis",
      },
    ],
    links: [
      {
        label: "Latihan soal kalimat efektif PBM SNBT + pembahasan (belajarcarabelajar.com)",
        url: "https://belajarcarabelajar.com/blog/contoh-soal-kalimat-efektif-pbm-snbt",
      },
      {
        label: "Contoh soal PBM UTBK + pembahasan (passit.id)",
        url: "https://passit.id/blog/contoh-soal-pemahaman-bacaan-menulis-utbk-pembahasan",
      },
      {
        label: "Kisi-kisi UTBK SNBT lengkap (Ruangguru)",
        url: "https://www.ruangguru.com/blog/kisi-kisi-utbk-snbt",
      },
    ],
  },
];

for (const page of BELAJAR_PAGES) {
  const extra = EXTRA_VIDEOS[page.id];
  if (extra) page.videos = [...page.videos, ...extra];
  page.sections = [
    ...(SECTIONS[page.id] ?? []),
    ...(CPNS_EXTRA_SECTIONS[page.id] ?? []),
  ];
  page.syncNote = SYNC_NOTES[page.id] ?? "";
  // Perluasan CPNS v8: topik/tips ditambahkan di akhir agar indeks checklist
  // kemajuan belajar peserta yang sudah tersimpan tidak bergeser.
  const extraTopics = CPNS_EXTRA_TOPICS[page.id];
  if (extraTopics) page.topics = [...page.topics, ...extraTopics];
  const extraTips = CPNS_EXTRA_TIPS[page.id];
  if (extraTips) page.tips = [...page.tips, ...extraTips];
  const extraIntro = CPNS_EXTRA_INTRO[page.id];
  if (extraIntro) page.intro = `${page.intro} ${extraIntro}`;
}
for (const page of EXTRA_PAGES) {
  page.sections = SECTIONS[page.id] ?? [];
  page.syncNote = SYNC_NOTES[page.id] ?? "";
  const idx = BELAJAR_PAGES.findIndex((p) => p.id === "sumber-resmi");
  if (idx >= 0) BELAJAR_PAGES.splice(idx, 0, page);
  else BELAJAR_PAGES.push(page);
}
// Halaman Strategi Lolos CPNS tampil setelah TKP di menu Belajar CPNS.
{
  const tkpIdx = BELAJAR_PAGES.findIndex((p) => p.id === "tkp");
  if (tkpIdx >= 0) BELAJAR_PAGES.splice(tkpIdx + 1, 0, STRATEGI_PAGE);
  else BELAJAR_PAGES.push(STRATEGI_PAGE);
}

// Halaman materi SKB per jabatan (Batch 1) tampil di menu SKB.
BELAJAR_PAGES.push(...SKB_BELAJAR_PAGES);
