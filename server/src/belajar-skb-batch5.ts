// Materi Belajar SKB Batch 5 — Keuangan + Statistik. Topik mengikuti
// materi pokok Surat MenPANRB B/5457/M.SM.01.00/2024 (laporan riset SKB
// formasi 2026-12-08 §7–§8, §19 prioritas 5–6). Surat materi pokok SKB
// 2026 belum terbit per 8 Desember 2026. Metode SKB per instansi yang
// bersumber sekunder diberi catatan apa adanya. Daftar topik terlihat
// semua pengunjung; isi materi mendalam hanya member Akses Semua.

import type { BelajarPage } from "./belajar";

const SUMBER =
  "Materi pokok: Surat MenPANRB B/5457/M.SM.01.00/2024. Surat materi pokok SKB 2026 belum terbit per 8 Desember 2026 — akan dicocokkan ulang bila sudah terbit.";
const LINKS = [
  { label: "SSCASN — portal resmi pendaftaran CPNS", url: "https://sscasn.bkn.go.id/" },
  { label: "Daftar formasi SSCASN", url: "https://sscasn.bkn.go.id/daftar-formasi" },
];
const INFO = (formasi: string) => [
  { label: "Formasi 2026", value: formasi },
  { label: "Format SKB CAT", value: "100 soal · 90 menit · benar 5 · maks 500" },
  { label: "Bobot nilai akhir", value: "SKD 40% + SKB 60%" },
  { label: "Jadwal SKB CAT", value: "30 Maret–6 April 2027" },
];

export const SKB_BATCH5_BELAJAR_PAGES: BelajarPage[] = [
  {
    id: "skb-auditor",
    track: "skb",
    title: "SKB Auditor Ahli Pertama",
    subtitle: "SKB · Keuangan · B/5457/2024 no. 60",
    info: INFO("1.749 formasi di 12 instansi (BPKP 1.500 dari total BPKP 2.007)"),
    intro:
      "Materi pokok Auditor Ahli Pertama (B/5457/2024 no. 60): Kemampuan Umum meliputi Standar Audit serta Kode Etik dan Pedoman Perilaku. Kemampuan Khusus meliputi peran internal audit dan layanan audit assurance & consulting; audit plan, audit universe, dan audit program; governance, risk & control; risiko fraud; proses bisnis dan risiko; penerapan metodologi pengawasan; buku audit dan kertas kerja audit (KKA); serta perubahan metodologi pengawasan audit intern. Standar acuan: Standar Audit Intern Pemerintah Indonesia (PER-01/AAIPI/DPN/2021) dan PP 60/2008 tentang SPIP. Rumpun BPKP antara lain Akuntansi, Manajemen, TI, dan Teknik Sipil. Metode SKB BPKP menurut sumber sekunder yang mengutip pengumuman BPKP: CAT BKN 50% + psikotes 40% (menggugurkan, skor minimum 61) + wawancara 10% — cek pengumuman resmi BPKP untuk kepastiannya. " +
      SUMBER,
    tips: [
      "Kuasai lima unsur SPIP PP 60/2008 dan model tiga lini: operasional, fungsi risiko/kepatuhan, audit intern.",
      "Bedakan assurance vs consulting, pengendalian preventif vs detektif, risiko inheren vs residual, bukti cukup vs tepat.",
      "Hafalkan unsur temuan: kondisi, kriteria, sebab, akibat, rekomendasi — dan segitiga fraud: tekanan, kesempatan, rasionalisasi.",
      "Latih soal kasus pengadaan: mark-up, persekongkolan, barang fiktif, dan red flag yang harus diverifikasi, bukan langsung disimpulkan.",
    ],
    topics: [
      "Umum: Standar Audit Intern Pemerintah Indonesia (AAIPI)",
      "Umum: Kode Etik, Independensi, Objektivitas, dan Kerahasiaan",
      "Umum: SPIP PP 60/2008 dan Lingkungan Pengendalian",
      "Umum: Bukti Audit, Materialitas, dan Skeptisisme Profesional",
      "Khusus: Layanan Assurance dan Consulting",
      "Khusus: Audit Plan, Audit Universe, dan Audit Program",
      "Khusus: Governance, Risk & Control dan Model Tiga Lini",
      "Khusus: Risiko Fraud dan Red Flag",
      "Khusus: Proses Bisnis dan Risiko",
      "Khusus: Metodologi Pengawasan dan Sampling Audit",
      "Khusus: Kertas Kerja Audit (KKA) dan Supervisi",
      "Khusus: Temuan, Rekomendasi, dan Tindak Lanjut",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Auditor Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 60, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Standar audit, kode etik, dan SPIP",
        body: "Standar Audit Intern Pemerintah Indonesia diterbitkan AAIPI (PER-01/AAIPI/DPN/2021) dan menjadi acuan APIP, termasuk BPKP sebagai auditor intern pemerintah yang bertanggung jawab kepada Presiden — berbeda dari BPK sebagai auditor eksternal negara. Kode etik menuntut integritas, objektivitas, kerahasiaan, dan kompetensi; auditor wajib menolak gratifikasi yang memengaruhi independensi dan mengungkapkan benturan kepentingan. SPIP menurut PP 60/2008 memiliki lima unsur: lingkungan pengendalian, penilaian risiko, kegiatan pengendalian, informasi dan komunikasi, serta pemantauan pengendalian intern. Pengendalian kunci antara lain pemisahan tugas, otorisasi, dan rekonsiliasi.",
        points: ["SAIPI diterbitkan AAIPI; SPIP diatur PP 60/2008.", "Audit intern = lini ketiga.", "Gratifikasi terkait tugas dilarang."],
        sync: "Soal tryout menguji unsur SPIP, independensi-objektivitas, dan perbedaan audit intern-eksternal.",
        examples: [{ question: "Satu pegawai menguasai penerimaan, pencatatan, dan penyimpanan kas. Kelemahan pengendalian ini adalah tidak adanya …", options: ["Pemisahan tugas", "Otorisasi anggaran", "Rekonsiliasi bank", "Audit eksternal"], answerIndex: 0, explanation: "Pemisahan tugas mencegah satu orang menguasai transaksi dari awal sampai akhir." }],
      },
      {
        heading: "Perencanaan audit berbasis risiko",
        body: "Audit universe adalah seluruh area yang dapat diaudit; perencanaan audit berbasis risiko memprioritaskan area dengan risiko dan dampak terbesar bagi tujuan organisasi. Program audit memuat langkah prosedur yang akan dilaksanakan, didukung surat tugas, rapat pembukaan, dan supervisi sejak perencanaan sampai pelaporan. Layanan assurance memberi penilaian independen atas tata kelola, manajemen risiko, dan pengendalian, sedangkan consulting memberi saran tanpa mengambil alih tanggung jawab manajemen. Risiko inheren dinilai sebelum pengendalian, risiko residual adalah sisa risiko setelah pengendalian diterapkan, dan selera risiko ditetapkan manajemen.",
        points: ["Audit universe dipetakan untuk perencanaan berbasis risiko.", "Consulting tidak mengambil alih keputusan manajemen.", "Residual risk = sisa risiko setelah pengendalian."],
        sync: "Soal tryout berbentuk kasus prioritas audit, audit universe, dan assurance vs consulting.",
      },
      {
        heading: "Pelaksanaan audit, bukti, dan sampling",
        body: "Bukti audit harus cukup (kuantitas memadai) dan tepat (relevan dan andal); bukti dari pihak ketiga independen umumnya lebih andal daripada bukti internal. Teknik pengumpulan bukti meliputi inspeksi, observasi, konfirmasi, perhitungan ulang, prosedur analitis, dan wawancara. Pengujian pengendalian menilai efektivitas operasi pengendalian, sedangkan pengujian substantif mendeteksi salah saji material. Sampling digunakan karena memeriksa seluruh populasi sering tidak efisien; risiko sampling menurun bila ukuran sampel membesar. Kertas kerja audit mendokumentasikan prosedur, bukti, dan kesimpulan, dengan indeksasi untuk penelusuran silang ke laporan.",
        points: ["Cukup = kuantitas; tepat = relevan dan andal.", "Konfirmasi cocok untuk saldo bank/piutang.", "KKA adalah dasar laporan audit."],
        sync: "Soal tryout menguji teknik bukti, sampling, walkthrough, dan KKA.",
      },
      {
        heading: "Fraud, temuan, dan tindak lanjut",
        body: "Fraud berbeda dari kesalahan karena dilakukan dengan sengaja untuk keuntungan tidak sah; segitiga fraud terdiri atas tekanan, kesempatan, dan rasionalisasi. Red flag adalah indikator awal kemungkinan masalah yang wajib diverifikasi, bukan kesimpulan. Temuan audit yang lengkap memuat kondisi, kriteria, sebab, akibat, dan rekomendasi yang spesifik serta mengatasi akar sebab. Laporan hasil audit harus akurat, objektif, jelas, ringkas, konstruktif, dan tepat waktu, memuat tanggapan auditi. APIP memantau tindak lanjut rekomendasi dan mengeskalasi kepada pimpinan bila auditi tidak menindaklanjuti.",
        points: ["Fraud = kesengajaan; error = tidak sengaja.", "Kriteria = seharusnya; kondisi = sebenarnya.", "Rekomendasi mengatasi akar sebab."],
        sync: "Soal tryout menguji segitiga fraud, unsur temuan, dan pemantauan tindak lanjut.",
      },
    ],
  },
  {
    id: "skb-analis-anggaran",
    track: "skb",
    title: "SKB Analis Anggaran Ahli Pertama",
    subtitle: "SKB · Keuangan · B/5457/2024 no. 5",
    info: INFO("Bagian dari 2.867 formasi penerimaan & pengawasan keuangan — rincian per jabatan lihat daftar formasi SSCASN"),
    intro:
      "Materi pokok Analis Anggaran Ahli Pertama (B/5457/2024 no. 5): Kemampuan Umum adalah UU 17/2003 tentang Keuangan Negara. Kemampuan Khusus meliputi Nota Keuangan R-APBN, UU APBN (materi pokok menyebut UU 19/2023 tentang APBN TA 2024), UU 1/2022 tentang Hubungan Keuangan Pusat dan Daerah, UU 9/2018 tentang PNBP, dan PP 6/2023 tentang Penyusunan Rencana Kerja dan Anggaran. Analis Anggaran menelaah kesesuaian RKA-K/L dengan prioritas nasional, Renja K/L, dan pagu anggaran dalam forum trilateral bersama Kementerian Keuangan dan Bappenas. " +
      SUMBER,
    tips: [
      "Kuasai paket UU keuangan negara: UU 17/2003, UU 1/2004, UU 15/2004 — dan batas defisit 3% PDB serta utang 60% PDB.",
      "Bedakan pendapatan (pajak, PNBP, hibah), belanja, dan pembiayaan; pokok utang masuk pembiayaan, bunga utang masuk belanja.",
      "Hafalkan alur perencanaan: RPJMN, RKP, Renja K/L, pagu indikatif, RKA-K/L, pagu anggaran, alokasi, DIPA.",
      "Latih hitungan sederhana: tax ratio, pertumbuhan, defisit, dan dampak asumsi makro (ICP, kurs) terhadap APBN.",
    ],
    topics: [
      "Umum: UU 17/2003 Keuangan Negara dan Asas Pengelolaan",
      "Umum: Struktur APBN — Pendapatan, Belanja, Pembiayaan",
      "Umum: Kebijakan Fiskal dan Fungsi APBN",
      "Umum: Defisit, Surplus, Utang, dan SBN",
      "Khusus: Nota Keuangan dan UU APBN",
      "Khusus: PP 6/2023 Penyusunan Rencana Kerja dan Anggaran",
      "Khusus: RKA-K/L, Pagu, Standar Biaya, dan DIPA",
      "Khusus: UU 1/2022 HKPD dan Transfer ke Daerah",
      "Khusus: UU 9/2018 PNBP",
      "Khusus: Penganggaran Berbasis Kinerja, Output, dan Outcome",
      "Khusus: Risiko Fiskal dan Analisis Sensitivitas",
      "Khusus: APBN Perubahan dan Pertanggungjawaban",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Analis Anggaran Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 5, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Keuangan negara dan struktur APBN",
        body: "UU 17/2003 mendefinisikan keuangan negara secara luas: semua hak dan kewajiban negara yang dapat dinilai dengan uang beserta segala sesuatu berupa uang dan barang yang dapat dijadikan milik negara. Pengelolaannya berasas tahunan, universalitas, kesatuan, dan spesialisasi. APBN ditetapkan setiap tahun dengan undang-undang, terdiri atas pendapatan negara (penerimaan perpajakan, PNBP, hibah), belanja negara, dan pembiayaan negara. Defisit terjadi bila belanja melebihi pendapatan dan ditutup dengan pembiayaan; batas defisit maksimal 3% PDB dan rasio utang maksimal 60% PDB. Presiden menguasakan pengelolaan keuangan negara antara lain kepada Menteri Keuangan selaku pengelola fiskal.",
        points: ["APBN ditetapkan dengan UU; tahun anggaran 1 Januari–31 Desember.", "Defisit maks 3% PDB; utang maks 60% PDB.", "Hibah adalah pendapatan; utang adalah pembiayaan."],
        sync: "Soal tryout menguji definisi, asas, struktur APBN, dan batas fiskal.",
        examples: [{ question: "Pendapatan negara Rp2.000 triliun dan belanja negara Rp2.300 triliun. Selisih Rp300 triliun adalah …", options: ["Defisit yang ditutup pembiayaan", "Surplus anggaran", "PNBP", "Dana cadangan"], answerIndex: 0, explanation: "Belanja melebihi pendapatan berarti defisit, ditutup dengan pembiayaan." }],
      },
      {
        heading: "Perencanaan dan penyusunan anggaran",
        body: "PP 6/2023 mengatur penyusunan rencana kerja dan anggaran. Alurnya: RPJMN lima tahunan dijabarkan dalam RKP tahunan dan Renja K/L; pemerintah menyampaikan pagu indikatif sebagai ancar-ancar, K/L menyusun RKA-K/L, lalu ditetapkan pagu anggaran sebagai batas tertinggi alokasi. Penelaahan dilakukan dalam forum trilateral K/L, Kementerian Keuangan (Ditjen Anggaran), dan Bappenas untuk memastikan kesesuaian prioritas pembangunan dan ketersediaan anggaran. Standar Biaya Masukan menjadi pedoman satuan biaya, Standar Biaya Keluaran berbasis output. Setelah APBN ditetapkan, alokasi anggaran menjadi dasar penerbitan DIPA sebagai dokumen pelaksanaan anggaran.",
        points: ["RPJPN 20 tahun, RPJMN 5 tahun, RKP 1 tahun.", "Pagu indikatif → RKA-K/L → pagu anggaran → alokasi → DIPA.", "SBM satuan biaya; SBK berbasis output."],
        sync: "Soal tryout menguji alur perencanaan, pagu, standar biaya, dan trilateral meeting.",
      },
      {
        heading: "Hubungan keuangan pusat-daerah dan PNBP",
        body: "UU 1/2022 tentang HKPD mengatur transfer ke daerah dan dana desa: DAU untuk pemerataan kemampuan keuangan antardaerah, DAK untuk kegiatan khusus prioritas nasional, DBH dari pendapatan APBN yang dibagihasilkan kepada daerah penghasil, serta Dana Desa yang ditransfer melalui APBD kabupaten/kota. APBD ditetapkan dengan Peraturan Daerah; PAD meliputi pajak daerah, retribusi daerah, hasil pengelolaan kekayaan daerah yang dipisahkan, dan lain-lain PAD yang sah. UU 9/2018 mengatur PNBP seperti dividen BUMN dan penerimaan layanan kementerian; seluruh PNBP wajib disetor ke kas negara dan penggunaannya melalui APBN.",
        points: ["DAU pemerataan; DAK kegiatan khusus; DBH bagi hasil.", "APBD adalah Peraturan Daerah.", "PNBP disetor ke kas negara."],
        sync: "Soal tryout menguji DAU/DAK/DBH, PAD, dan pengelolaan PNBP.",
      },
      {
        heading: "Kinerja anggaran dan risiko fiskal",
        body: "Penganggaran berbasis kinerja mengaitkan anggaran dengan output (keluaran langsung kegiatan) dan outcome (hasil/manfaat) yang terukur melalui indikator kinerja. Kerangka pengeluaran jangka menengah membantu perencanaan multi-tahun yang konsisten. Risiko fiskal adalah potensi beban APBN akibat kejadian tidak pasti seperti jaminan pemerintah dan bencana; kewajiban kontinjensi dari penjaminan proyek dapat menjadi beban APBN bila risiko terjadi. Analisis sensitivitas menguji dampak perubahan asumsi makro — pertumbuhan, inflasi, nilai tukar, suku bunga SBN, harga dan lifting minyak-gas — terhadap defisit dan pembiayaan. APBN Perubahan ditetapkan dengan UU bila asumsi dan kebijakan fiskal berubah signifikan.",
        points: ["Output = keluaran; outcome = manfaat.", "Risiko fiskal dikelola melalui cadangan dan penjaminan terukur.", "APBN-P ditetapkan dengan UU."],
        sync: "Soal tryout menguji output-outcome, risiko fiskal, dan analisis sensitivitas.",
      },
    ],
  },
  {
    id: "skb-pemeriksa-bpk",
    track: "skb",
    title: "SKB Pemeriksa Ahli Pertama (BPK)",
    subtitle: "SKB · Keuangan · B/5457/2024 no. 194 · BPK",
    info: INFO("BPK total 952 formasi"),
    intro:
      "Materi pokok Pemeriksa Ahli Pertama (B/5457/2024 no. 194): Kemampuan Khusus meliputi proses bisnis pemerintah pusat/KL dan pemerintah daerah; sistem pengendalian intern (SPI); pengelolaan keuangan negara dan daerah (UUD 1945, UU 17/2003, UU 1/2004, UU 15/2004); aspek hukum dalam pemeriksaan (termasuk UU 12/2011, PP 38/2016, Peraturan BPK 3/2007); Standar Pemeriksaan Keuangan Negara (SPKN); advokasi pemeriksaan; pelaporan pemeriksaan; serta auditing pengolahan data. Kemampuan Umum meliputi sejarah dan lembaga BPK, ASN BPK (fungsional Pemeriksa), kode etik dan budaya IIP (Integritas, Independensi, Profesionalisme), bahasa Indonesia dalam penyusunan laporan, dasar komunikasi dalam pemeriksaan, matematika dasar, dan pengadaan barang/jasa pemerintah secara umum. Metode SKB BPK menurut sumber sekunder: CAT kemampuan umum dan khusus, psikologi lanjutan, tes psikiatri, dan wawancara pengguna — belum terverifikasi dari pengumuman BPK langsung, cek pengumuman resmi BPK untuk kepastiannya. " +
      SUMBER,
    tips: [
      "Kuasai dasar konstitusional BPK Pasal 23E–23G UUD 1945, UU 15/2006, dan budaya IIP.",
      "Bedakan tiga jenis pemeriksaan: keuangan (opini LK), kinerja (3E), dan tujuan tertentu (kepatuhan/investigatif).",
      "Hafalkan empat opini LK: WTP, WDP, Tidak Wajar, TMP — WTP bukan jaminan bebas temuan atau korupsi.",
      "Ingat tindak lanjut rekomendasi BPK dilaporkan paling lambat 60 hari setelah LHP diterima.",
    ],
    topics: [
      "Umum: Sejarah dan Lembaga BPK",
      "Umum: Kode Etik dan Budaya IIP",
      "Umum: Bahasa Laporan dan Komunikasi Pemeriksaan",
      "Umum: Matematika Dasar dan Pengadaan Barang/Jasa",
      "Khusus: Proses Bisnis Pemerintah Pusat/KL dan Daerah",
      "Khusus: Sistem Pengendalian Intern (SPI)",
      "Khusus: Pengelolaan Keuangan Negara dan Daerah",
      "Khusus: Aspek Hukum dalam Pemeriksaan",
      "Khusus: Standar Pemeriksaan Keuangan Negara (SPKN)",
      "Khusus: Advokasi dan Pelaporan Pemeriksaan",
      "Khusus: Auditing Pengolahan Data",
      "Khusus: Temuan, Kerugian Negara, dan Tindak Lanjut",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Pemeriksa Ahli Pertama (BPK) berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 194, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Lembaga BPK dan nilai dasar IIP",
        body: "BPK adalah lembaga negara yang bebas dan mandiri, bertugas memeriksa pengelolaan dan tanggung jawab keuangan negara menurut Pasal 23E UUD 1945 dan UU 15/2006. Hasil pemeriksaan diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya. Anggota BPK berjumlah sembilan orang, dipilih DPR dengan pertimbangan DPD, masa jabatan lima tahun dan dapat dipilih kembali satu kali. Budaya kerja BPK adalah IIP: Integritas, Independensi, Profesionalisme. Lingkup pemeriksaan meliputi pemerintah pusat, pemerintah daerah, lembaga negara, Bank Indonesia, BUMN, BUMD, dan badan lain yang mengelola keuangan negara, termasuk kekayaan negara yang dipisahkan.",
        points: ["BPK memeriksa keuangan negara; hasil ke DPR/DPD/DPRD.", "Anggota BPK 9 orang.", "IIP: Integritas, Independensi, Profesionalisme."],
        sync: "Soal tryout menguji kedudukan, tugas, anggota, dan lingkup pemeriksaan BPK.",
        examples: [{ question: "Opini Wajar Tanpa Pengecualian (WTP) atas laporan keuangan berarti …", options: ["Laporan disajikan wajar dalam semua hal material sesuai standar akuntansi", "Tidak ada temuan sama sekali", "Pasti tidak ada korupsi", "Kinerja program sempurna"], answerIndex: 0, explanation: "WTP menilai kewajaran penyajian LK, bukan jaminan bebas temuan kepatuhan atau fraud." }],
      },
      {
        heading: "Jenis pemeriksaan dan opini laporan keuangan",
        body: "Pemeriksaan BPK meliputi pemeriksaan keuangan untuk memberi opini atas kewajaran laporan keuangan, pemeriksaan kinerja menilai ekonomis-efisiensi-efektivitas, dan pemeriksaan dengan tujuan tertentu termasuk kepatuhan dan investigatif. Opini atas LK ada empat: Wajar Tanpa Pengecualian, Wajar Dengan Pengecualian (pengecualian material tetapi tidak menyeluruh), Tidak Wajar (tidak wajar material dan menyeluruh), dan Tidak Memberikan Pendapat (bukti cukup dan tepat tidak dapat diperoleh). LKPP disusun Menteri Keuangan, LKPD disusun kepala daerah, keduanya berdasarkan Standar Akuntansi Pemerintahan PP 71/2010 berbasis akrual.",
        points: ["Keuangan = opini; kinerja = 3E; PDTT = kepatuhan/investigatif.", "TMP bila bukti tidak cukup dan tepat.", "SAP diatur PP 71/2010."],
        sync: "Soal tryout menguji jenis pemeriksaan, opini, dan komponen laporan keuangan.",
      },
      {
        heading: "SPKN, SPI, dan pelaksanaan pemeriksaan",
        body: "Standar Pemeriksaan Keuangan Negara (SPKN) ditetapkan Peraturan BPK dan wajib dipatuhi pemeriksa BPK serta akuntan publik yang memeriksa keuangan negara atas nama BPK. SPKN memuat standar umum (kompetensi, independensi, kehati-hatian profesional), standar pekerjaan lapangan (perencanaan, supervisi, pemahaman pengendalian intern, bukti), dan standar pelaporan. Pemahaman SPI auditi menentukan sifat, saat, dan luas prosedur; risiko pemeriksaan terdiri atas risiko inheren, risiko pengendalian, dan risiko deteksi. Bukti harus cukup dan tepat, didukung program pemeriksaan dan kertas kerja pemeriksaan.",
        points: ["SPKN: standar umum, pekerjaan lapangan, pelaporan.", "Risiko pemeriksaan = inheren × pengendalian × deteksi.", "Bukti cukup dan tepat."],
        sync: "Soal tryout menguji SPKN, SPI, risiko pemeriksaan, dan bukti.",
      },
      {
        heading: "Temuan, kerugian negara, dan tindak lanjut",
        body: "Temuan pemeriksaan memuat kondisi, kriteria, sebab, akibat, dan rekomendasi. Kekurangan volume pekerjaan dan ketidaksesuaian spesifikasi menimbulkan kelebihan pembayaran yang harus dikembalikan ke kas negara/daerah. Kerugian negara adalah kekurangan uang, surat berharga, atau barang yang nyata dan pasti jumlahnya akibat perbuatan melawan hukum baik sengaja maupun lalai; BPK berwenang menetapkan kerugian negara dan penghitungannya dapat diminta aparat penegak hukum. Apabila ditemukan unsur pidana, BPK melaporkan kepada instansi berwenang. Auditi wajib menindaklanjuti rekomendasi dan melaporkannya kepada BPK paling lambat 60 hari setelah LHP diterima; LHP bersifat terbuka untuk umum setelah diserahkan kepada lembaga perwakilan kecuali yang dirahasiakan menurut UU.",
        points: ["Kerugian negara: nyata, pasti, melawan hukum.", "Tindak lanjut maks 60 hari setelah LHP diterima.", "Unsur pidana dilaporkan ke instansi berwenang."],
        sync: "Soal tryout menguji temuan, kerugian negara, IHPS, dan pemantauan tindak lanjut.",
      },
    ],
  },
  {
    id: "skb-analis-keuangan",
    track: "skb",
    title: "SKB Analis Keuangan Pusat dan Daerah Ahli Pertama",
    subtitle: "SKB · Keuangan · B/5457/2024 no. 15",
    info: INFO("Bagian dari 2.867 formasi penerimaan & pengawasan keuangan — rincian per jabatan lihat daftar formasi SSCASN"),
    intro:
      "Materi pokok Analis Keuangan Pusat dan Daerah Ahli Pertama (B/5457/2024 no. 15): Kemampuan Umum meliputi Pengantar Akuntansi Pemerintah, Pengantar Statistik, dan Pengantar Ilmu Ekonomi. Kemampuan Khusus meliputi Pengelolaan Keuangan Negara/Daerah, Desentralisasi Fiskal: Hubungan Keuangan Pusat dan Daerah, dan Hukum Administrasi Keuangan Negara. Jabatan ini menganalisis kapasitas fiskal, kebutuhan fiskal, dan kinerja keuangan daerah berdasarkan LKPD, APBD, dan sistem informasi keuangan daerah, dalam kerangka UU 1/2022 tentang HKPD. " +
      SUMBER,
    tips: [
      "Kuasai persamaan akuntansi, debit-kredit, dan laporan keuangan pemerintah (LRA, neraca, LO, arus kas, CaLK).",
      "Latih statistik dasar: mean, median, modus, rentang, persentase pertumbuhan, dan membaca grafik tren/komposisi.",
      "Bedakan pajak provinsi vs kabupaten/kota, pajak vs retribusi, dan DAU vs DAK vs DBH.",
      "Pahami celah fiskal DAU: kebutuhan fiskal dikurangi kapasitas fiskal daerah.",
    ],
    topics: [
      "Umum: Pengantar Akuntansi Pemerintah",
      "Umum: Jurnal, Buku Besar, dan Laporan Keuangan",
      "Umum: Pengantar Statistik — Pemusatan dan Penyebaran",
      "Umum: Pengantar Ilmu Ekonomi dan Kebijakan Fiskal",
      "Khusus: Pengelolaan Keuangan Negara",
      "Khusus: Pengelolaan Keuangan Daerah PP 12/2019",
      "Khusus: Desentralisasi Fiskal dan UU 1/2022 HKPD",
      "Khusus: Transfer ke Daerah — DAU, DAK, DBH, Dana Desa",
      "Khusus: PAD, Pajak Daerah, Retribusi, dan Opsen",
      "Khusus: Kapasitas Fiskal, Kebutuhan Fiskal, dan Ruang Fiskal",
      "Khusus: Pinjaman Daerah dan Pembiayaan APBD",
      "Khusus: Hukum Administrasi Keuangan Negara",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Analis Keuangan Pusat dan Daerah Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 15, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Akuntansi pemerintah dan statistik dasar",
        body: "Akuntansi pemerintahan bertujuan menyajikan informasi untuk akuntabilitas dan pengambilan keputusan, berdasarkan Standar Akuntansi Pemerintahan PP 71/2010 berbasis akrual. Persamaan dasarnya Aset = Kewajiban + Ekuitas; aset dan beban bertambah di debit, kewajiban, ekuitas, dan pendapatan bertambah di kredit. Transaksi dicatat kronologis dalam jurnal, diposting ke buku besar, diringkas dalam neraca saldo, disesuaikan, lalu disajikan dalam LRA, neraca, laporan operasional, laporan arus kas, dan CaLK. Statistik dasar mencakup mean, median, modus, rentang, varians, dan standar deviasi, serta penyajian tren dengan grafik garis dan komposisi dengan diagram lingkaran.",
        points: ["Aset = Kewajiban + Ekuitas.", "SAP PP 71/2010 berbasis akrual.", "Mean, median, modus adalah ukuran pemusatan."],
        sync: "Soal tryout menguji jurnal, debit-kredit, penyusutan, dan hitungan statistik dasar.",
        examples: [{ question: "PAD daerah naik dari Rp100 miliar menjadi Rp120 miliar. Pertumbuhannya adalah …", options: ["20%", "120%", "2%", "12%"], answerIndex: 0, explanation: "(120-100)/100 × 100% = 20%." }],
      },
      {
        heading: "Ekonomi dan kebijakan fiskal",
        body: "Kelangkaan sumber daya menghadapi kebutuhan yang tidak terbatas sehingga setiap pilihan memiliki biaya peluang. Hukum permintaan dan penawaran bekerja ceteris paribus; inflasi adalah kenaikan harga umum dan terus-menerus yang diukur antara lain dengan IHK. PDB mengukur nilai barang/jasa akhir di dalam wilayah negara, pertumbuhan ekonomi diukur dari PDB riil. Kebijakan fiskal ekspansif menambah belanja dan/atau menurunkan pajak untuk mendorong ekonomi, sedangkan kebijakan moneter dilakukan Bank Indonesia. Barang publik bersifat non-rival dan non-excludable, eksternalitas adalah dampak kegiatan kepada pihak ketiga.",
        points: ["Biaya peluang = alternatif terbaik yang dikorbankan.", "Fiskal oleh pemerintah; moneter oleh BI.", "Pertumbuhan dari PDB riil."],
        sync: "Soal tryout menguji kelangkaan, permintaan-penawaran, inflasi, dan PDB.",
      },
      {
        heading: "Desentralisasi fiskal dan transfer ke daerah",
        body: "Desentralisasi fiskal menyerahkan kewenangan keuangan kepada daerah untuk mengelola pendapatan dan belanja sesuai urusan pemerintahan daerah, diatur UU 1/2022 tentang HKPD. Urusan absolut pusat meliputi politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama. Transfer ke daerah mengurangi kesenjangan fiskal vertikal dan horizontal: DAU dihitung dari celah fiskal (kebutuhan dikurangi kapasitas), DAK fisik untuk sarana/prasarana dan DAK nonfisik seperti BOS, DBH dibagihasilkan kepada daerah penghasil, dana otonomi khusus untuk daerah tertentu seperti Papua dan Aceh, dana keistimewaan untuk DI Yogyakarta. PAD meliputi pajak daerah, retribusi, hasil kekayaan dipisahkan, dan lain-lain PAD yang sah.",
        points: ["Celah fiskal = kebutuhan − kapasitas.", "Pajak kendaraan bermotor adalah pajak provinsi; PBB-P2 pajak kab/kota.", "Retribusi memiliki imbalan jasa langsung."],
        sync: "Soal tryout menguji DAU/DAK/DBH, PAD, pajak daerah, dan opsen.",
      },
      {
        heading: "Pengelolaan keuangan daerah dan hukum administrasi",
        body: "Pengelolaan keuangan daerah diatur PP 12/2019: kepala daerah pemegang kekuasaan pengelolaan keuangan daerah, sekretaris daerah koordinator, PPKD selaku Bendahara Umum Daerah, kepala SKPD selaku pengguna anggaran, dan bendahara pengeluaran mengelola uang persediaan. APBD ditetapkan dengan Peraturan Daerah setelah KUA-PPAS disepakati kepala daerah dan DPRD, dilaksanakan melalui DPA SKPD dan alur SPP-SPM-SP2D daerah, dengan kas daerah pada RKUD. Defisit APBD dibiayai SiLPA dan pinjaman daerah untuk investasi/prasarana sesuai ketentuan. Hukum administrasi keuangan negara menegaskan asas legalitas: tidak ada pengeluaran tanpa dasar hukum dan anggaran yang tersedia.",
        points: ["PPKD merangkap BUD; PA daerah adalah kepala SKPD.", "KUA-PPAS dasar penyusunan RKA SKPD.", "Tidak ada pengeluaran tanpa anggaran."],
        sync: "Soal tryout menguji struktur pengelola keuangan daerah, APBD, dan asas legalitas.",
      },
    ],
  },
  {
    id: "skb-pranata-keuangan-apbn",
    track: "skb",
    title: "SKB Pranata Keuangan APBN Terampil",
    subtitle: "SKB · Keuangan · B/5457/2024 no. 402",
    info: INFO("Bagian dari 2.867 formasi penerimaan & pengawasan keuangan — rincian per jabatan lihat daftar formasi SSCASN"),
    intro:
      "Materi pokok Pranata Keuangan APBN Terampil (B/5457/2024 no. 402): Kemampuan Umum meliputi Keuangan Negara, Perbendaharaan Negara, dan Pemeriksaan Pengelolaan dan Pertanggungjawaban Keuangan Negara. Kemampuan Khusus meliputi Penyelesaian Pembayaran dalam Rangka Pelaksanaan APBN, Analisis Kinerja Pelaksanaan Anggaran, Perencanaan Pelaksanaan Anggaran, Penatausahaan Penerimaan dan Pengeluaran Negara, Penyelenggaraan Akuntansi dan Pelaporan Keuangan K/L, serta Pengelolaan Kontrak Pengadaan Barang/Jasa Pemerintah. Jabatan fungsional ini melaksanakan kegiatan teknis pengelolaan keuangan APBN pada instansi pemerintah, antara lain penatausahaan, verifikasi dokumen, dan penyusunan laporan keuangan satker. " +
      SUMBER,
    tips: [
      "Kuasai alur pembayaran SPP → SPM → SP2D dan peran PPK, PPSPM, bendahara pengeluaran/penerimaan.",
      "Bedakan LS vs UP/TUP/GUP dan dokumen pendukungnya: kontrak, BAST, kuitansi, SPTB.",
      "Hafalkan pajak bendahara: PPh 21 gaji, PPh 22 pembelian barang, PPh 23 sewa/jasa, PPh final sewa tanah/bangunan, PPN wajib pungut.",
      "Pahami IKPA: penyerapan, konsistensi RPD, capaian output — kinerja bukan hanya serapan.",
    ],
    topics: [
      "Umum: Keuangan Negara UU 17/2003",
      "Umum: Perbendaharaan Negara UU 1/2004",
      "Umum: Pemeriksaan Keuangan Negara UU 15/2004",
      "Umum: BUN, KPPN, DIPA, PA/KPA, PPK, PPSPM, Bendahara",
      "Khusus: Penyelesaian Pembayaran Pelaksanaan APBN",
      "Khusus: LS, UP, TUP, GUP, dan Pertanggungjawaban",
      "Khusus: Analisis Kinerja Pelaksanaan Anggaran (IKPA)",
      "Khusus: Perencanaan Pelaksanaan Anggaran dan RPD",
      "Khusus: Penatausahaan Penerimaan dan Pengeluaran Negara",
      "Khusus: Akuntansi dan Pelaporan Keuangan K/L (SAKTI/SPAN)",
      "Khusus: Pengelolaan Kontrak Pengadaan Barang/Jasa",
      "Khusus: Pajak Bendahara dan Setoran Negara",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Pranata Keuangan APBN Terampil berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 402, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Perbendaharaan negara dan pejabat pengelola anggaran",
        body: "UU 1/2004 mengatur perbendaharaan negara: Menteri Keuangan adalah Bendahara Umum Negara, KPPN adalah kuasa BUN di daerah, kas negara disimpan pada Rekening Kas Umum Negara di Bank Indonesia, dan seluruh penerimaan wajib disetor ke kas negara. DIPA adalah dokumen pelaksanaan anggaran yang disahkan Menteri Keuangan selaku BUN. Pengguna Anggaran melimpahkan kewenangan kepada Kuasa Pengguna Anggaran; PPK melaksanakan pengadaan dan menandatangani kontrak, PPSPM menguji dan menandatangani SPM, bendahara pengeluaran mengelola uang persediaan, bendahara penerimaan menyetorkan penerimaan negara. Pemisahan tugas ketiganya adalah pengendalian intern agar tidak ada satu pejabat menguasai transaksi penuh.",
        points: ["Menkeu = BUN; KPPN = kuasa BUN.", "PPK kontrak, PPSPM uji SPM, bendahara kas/UP.", "Tidak ada pengeluaran tanpa anggaran dan dokumen sah."],
        sync: "Soal tryout menguji BUN, DIPA, dan pemisahan tugas PPK-PPSPM-bendahara.",
        examples: [{ question: "Urutan alur pembayaran belanja yang benar adalah …", options: ["SPP → SPM → SP2D", "SPM → SPP → SP2D", "SP2D → SPM → SPP", "DIPA → SP2D → SPP"], answerIndex: 0, explanation: "PPK mengajukan SPP, PPSPM menerbitkan SPM, KPPN menerbitkan SP2D." }],
      },
      {
        heading: "Penyelesaian pembayaran dan uang persediaan",
        body: "Pembayaran langsung (LS) dilakukan KPPN langsung kepada pihak penerima yang berhak, misalnya gaji dan belanja kontraktual berdasarkan kontrak, berita acara kemajuan/serah terima, dan dokumen tagihan. Uang persediaan diberikan kepada bendahara pengeluaran untuk belanja operasional yang tidak dapat dilakukan dengan LS; tambahan UP diberikan bila UP tidak cukup untuk kebutuhan mendesak dalam satu bulan dengan persetujuan KPPN, dan ganti UP mengisi kembali UP setelah dipertanggungjawabkan dengan SPTB dan bukti pengeluaran yang sah. PPSPM menguji kebenaran perhitungan, ketersediaan dana, kelengkapan dokumen, dan kesesuaian kontrak; tagihan tidak lengkap dikembalikan untuk dilengkapi.",
        points: ["LS ke rekening penerima; UP untuk operasional satker.", "GUP setelah UP di-SPJ-kan.", "Tagihan tidak lengkap tidak diterbitkan SPM."],
        sync: "Soal tryout berbentuk kasus LS/UP/TUP/GUP dan pengujian tagihan.",
      },
      {
        heading: "Kinerja pelaksanaan anggaran dan penatausahaan",
        body: "Analisis kinerja pelaksanaan anggaran menilai penyerapan, konsistensi rencana penarikan dana, dan capaian output melalui Indikator Kinerja Pelaksanaan Anggaran (IKPA) dari Ditjen Perbendaharaan; penyerapan menumpuk di akhir tahun menunjukkan perencanaan kas yang kurang baik. Penatausahaan penerimaan mewajibkan bendahara penerimaan mencatat, menyetorkan ke kas negara tepat waktu, dan melaporkan — PNBP tidak boleh digunakan langsung untuk belanja. Bendahara pengeluaran mencatat seluruh transaksi dalam buku kas umum dan buku pembantu, saldo kas dicocokkan dengan uang tunai dan rekening bendahara, dan pemeriksaan kas dilakukan KPA secara berkala dan mendadak.",
        points: ["IKPA menilai penyerapan, RPD, dan output.", "PNBP disetor ke kas negara, tidak dipakai langsung.", "BKU mencatat seluruh penerimaan dan pengeluaran bendahara."],
        sync: "Soal tryout menguji IKPA, RPD, BKU, dan pemeriksaan kas bendahara.",
      },
      {
        heading: "Akuntansi K/L, kontrak pengadaan, dan pajak bendahara",
        body: "Penyelenggaraan akuntansi dan pelaporan keuangan K/L mengacu SAP dan kebijakan akuntansi pemerintah pusat, dicatat satker dalam aplikasi SAKTI dan direkonsiliasi dengan SPAN di KPPN; laporan keuangan K/L dikonsolidasikan menjadi LKPP. Pengelolaan kontrak pengadaan meliputi pengendalian pelaksanaan, pembayaran sesuai prestasi, denda keterlambatan, adendum sesuai ketentuan, dan serah terima hasil pekerjaan dalam BAST. Bendahara adalah wajib pungut/potong pajak: PPh 21 atas penghasilan pegawai, PPh 22 atas pembelian barang, PPh 23 atas sewa/jasa tertentu, PPh final atas sewa tanah/bangunan, dan pemungutan PPN, disetor melalui e-billing dengan bukti NTPN.",
        points: ["SAKTI di satker; SPAN di Kemenkeu/KPPN.", "BAST dasar pembayaran dan pencatatan aset.", "PPh 21 gaji, 22 barang, 23 sewa/jasa."],
        sync: "Soal tryout menguji SAKTI/SPAN, kontrak pengadaan, dan pajak bendahara.",
      },
    ],
  },
  {
    id: "skb-statistisi",
    track: "skb",
    title: "SKB Statistisi Ahli Pertama",
    subtitle: "SKB · Statistik · B/5457/2024 no. 428 · BPS",
    info: INFO("7.002 formasi Statistisi Ahli Pertama di BPS (BPS total 7.285)"),
    intro:
      "Materi pokok Statistisi Ahli Pertama (B/5457/2024 no. 428): Kemampuan Umum adalah Statistik Dasar. Kemampuan Khusus meliputi Persiapan Kegiatan Statistik, Pengumpulan Data, Pengolahan Data, Analisis Data Statistik, dan Diseminasi Hasil Kegiatan Statistik. Pendalaman menurut sumber sekunder yang mengutip PermenPANRB 12/2022 dan kisi-kisi KemenPANRB: UU 16/1997 tentang Statistik, PP 51/1999 tentang Penyelenggaraan Statistik, Sistem Statistik Nasional, Satu Data Indonesia; statistika deskriptif; probabilitas dan distribusi Binomial, Poisson, Normal, Student-t, Chi-Square, F; statistika inferensia dasar; serta siklus kegiatan statistik dari perancangan metodologi, instrumen/kuesioner, kerangka sampel, teknik sampling, pencacahan lapangan, penanganan non-response, sampai editing, coding, dan pengolahan data. Metode SKB BPS menurut laporan formasi: hanya CAT. Regulasi pendukung: PermenPANRB 12/2022, UU 16/1997, PP 51/1999, Perpres 39/2019 tentang Satu Data Indonesia. " +
      SUMBER,
    tips: [
      "Kuasai statistika deskriptif dan hitungan cepat: mean, median, modus, kuartil, varians, standar deviasi, skor z.",
      "Bedakan distribusi: binomial (sukses-gagal), Poisson (kejadian per interval), normal (simetris), t (sampel kecil), chi-square (kategorik), F (ANOVA).",
      "Pahami inferensia: estimasi, selang kepercayaan, H0/H1, kesalahan tipe I/II, p-value, korelasi bukan kausalitas.",
      "Hafalkan siklus statistik: persiapan, pengumpulan, pengolahan, analisis, diseminasi — plus kerahasiaan data individu.",
    ],
    topics: [
      "Umum: UU 16/1997, PP 51/1999, SSN, dan Satu Data Indonesia",
      "Umum: Statistika Deskriptif — Pemusatan dan Penyebaran",
      "Umum: Probabilitas dan Distribusi (Binomial, Poisson, Normal)",
      "Umum: Distribusi t, Chi-Square, dan F",
      "Umum: Inferensia — Estimasi dan Selang Kepercayaan",
      "Umum: Uji Hipotesis, Korelasi, dan Regresi",
      "Khusus: Persiapan — Metodologi, Instrumen, Kerangka Sampel",
      "Khusus: Teknik Sampling Probabilitas dan Nonprobabilitas",
      "Khusus: Pengumpulan Data — Sensus, Survei, Kompilasi Administrasi",
      "Khusus: Nonrespons, Bobot Survei, dan Kualitas Lapangan",
      "Khusus: Pengolahan — Editing, Coding, Imputasi, Outlier",
      "Khusus: Analisis dan Diseminasi Hasil Statistik",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Statistisi Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 428, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Statistik dasar dan kelembagaan statistik",
        body: "UU 16/1997 membagi statistik menjadi statistik dasar yang diselenggarakan BPS untuk keperluan luas dan lintas sektoral, statistik sektoral oleh instansi pemerintah sesuai tugasnya, dan statistik khusus oleh lembaga, organisasi, perorangan, dan masyarakat. PP 51/1999 mengatur penyelenggaraan statistik, Sistem Statistik Nasional mengoordinasikan penyelenggara statistik, dan Perpres 39/2019 tentang Satu Data Indonesia menuntut data akurat, mutakhir, terpadu, dan dapat dipertanggungjawabkan dengan standar data, metadata, interoperabilitas, dan kode referensi. Jabatan fungsional Statistisi diatur antara lain PermenPANRB 12/2022.",
        points: ["Statistik dasar oleh BPS; sektoral oleh instansi; khusus oleh masyarakat.", "Satu Data Indonesia: Perpres 39/2019.", "Kerahasiaan data individu dilindungi UU Statistik."],
        sync: "Soal tryout menguji UU 16/1997, jenis statistik, SSN, dan Satu Data Indonesia.",
        examples: [{ question: "Mean data 4, 6, 8, 10 adalah …", options: ["7", "6", "8", "28"], answerIndex: 0, explanation: "Jumlah 28 dibagi 4 sama dengan 7." }],
      },
      {
        heading: "Deskriptif, probabilitas, dan distribusi",
        body: "Statistika deskriptif merangkum data dengan tabel, grafik, ukuran pemusatan (mean, median, modus), dan penyebaran (rentang, kuartil, varians, standar deviasi, koefisien variasi). Skala pengukuran meliputi nominal, ordinal, interval, dan rasio. Probabilitas berkisar 0 sampai 1; kejadian saling lepas tidak dapat terjadi bersamaan, kejadian saling bebas tidak saling memengaruhi. Distribusi binomial memodelkan percobaan sukses-gagal berulang, Poisson jumlah kejadian per interval, normal berbentuk simetris lonceng dengan mean sama dengan median dan modus serta aturan empiris 68-95-99,7, t Student untuk sampel kecil, chi-square untuk data kategorik, dan F untuk analisis varians.",
        points: ["SD adalah akar varians; skor z dalam satuan SD.", "Normal: mean = median = modus.", "Chi-square untuk kategorik; F untuk ANOVA."],
        sync: "Soal tryout banyak hitungan deskriptif dan pemilihan distribusi yang tepat.",
      },
      {
        heading: "Inferensia: estimasi dan uji hipotesis",
        body: "Parameter menggambarkan populasi, statistik menggambarkan sampel. Estimasi titik menduga parameter dengan satu nilai, selang kepercayaan memberi interval dengan tingkat kepercayaan tertentu; margin of error membesar bila sampel mengecil. Uji hipotesis membandingkan hipotesis nol tidak ada perbedaan/pengaruh melawan hipotesis alternatif; kesalahan tipe I menolak H0 yang benar, tipe II gagal menolak H0 yang salah, dan p-value kecil adalah bukti melawan H0. Korelasi mengukur kekuatan dan arah hubungan linear dua variabel kuantitatif dengan r antara -1 dan 1, tetapi korelasi bukan kausalitas. Regresi linear sederhana memodelkan variabel terikat dari satu variabel bebas.",
        points: ["Parameter populasi; statistik sampel.", "Tipe I false positive; tipe II false negative.", "Korelasi bukan sebab-akibat."],
        sync: "Soal tryout menguji selang kepercayaan, H0/H1, p-value, korelasi, dan regresi.",
      },
      {
        heading: "Siklus kegiatan statistik",
        body: "Persiapan meliputi perancangan metodologi, penyusunan instrumen/kuesioner yang jelas dan tidak mengarahkan, uji coba, serta kerangka sampel yang lengkap dan mutakhir. Sampling probabilitas memberi setiap unit peluang terpilih yang diketahui dan bukan nol — acak sederhana, stratifikasi, cluster, sistematis — sedangkan nonprobabilitas seperti convenience dan purposive tidak dapat digeneralisasi secara statistik. Pengumpulan data melalui sensus seluruh populasi, survei sampel, atau kompilasi produk administrasi, dengan manajemen kualitas lapangan dan penanganan nonrespons melalui kunjungan ulang, penyesuaian bobot, dan imputasi. Pengolahan meliputi editing, coding, validasi input, pemeriksaan outlier, lalu analisis deskriptif/inferensia dan diseminasi dengan metadata, jadwal rilis, dan perlindungan kerahasiaan data individu.",
        points: ["Strata homogen di dalam, heterogen antar strata.", "Outlier diverifikasi, tidak otomatis dihapus.", "Diseminasi menjaga kerahasiaan data individu."],
        sync: "Soal tryout menguji sampling, nonrespons, editing-coding, dan diseminasi.",
      },
    ],
  },
  {
    id: "skb-asisten-statistisi",
    track: "skb",
    title: "SKB Asisten Statistisi Terampil",
    subtitle: "SKB · Statistik · B/5457/2024 · BPS",
    info: INFO("Bagian dari 7.285 formasi statistik & data pembangunan — rincian per jabatan lihat daftar formasi SSCASN"),
    intro:
      "Materi pokok Asisten Statistisi Terampil menurut sumber sekunder yang mengutip B/5457/2024 terdiri atas enam topik yang sama dengan Statistisi: Statistik Dasar, Persiapan Kegiatan Statistik, Pengumpulan Data, Pengolahan Data, Analisis Data Statistik, dan Diseminasi Hasil Kegiatan Statistik. Entri resminya ada di B/5457/2024; detailnya belum sempat diekstrak baris per baris dalam riset, jadi halaman ini menekankan pelaksanaan teknis/operasional kegiatan statistik di bawah bimbingan Statistisi: pencacahan lapangan, editing, coding, tabulasi, dan pelayanan data, dengan kerahasiaan data individu sesuai UU 16/1997. " +
      SUMBER,
    tips: [
      "Kuasai konsep dasar: populasi, sampel, responden, variabel, skala nominal-ordinal-rasio, mean-median-modus.",
      "Pahami etika lapangan: perkenalkan diri, jelaskan tujuan dan kerahasiaan, jangan menjanjikan bantuan, jangan mengganti sampel sembarangan.",
      "Bedakan KBLI untuk lapangan usaha dan KBJI untuk jabatan/pekerjaan saat coding.",
      "Latih hitungan praktis: persentase, pertumbuhan, rata-rata, indeks, dan membaca tabel/grafik.",
    ],
    topics: [
      "Umum: Statistik Dasar dan Kelembagaan Statistik",
      "Umum: Data, Variabel, Responden, dan Skala Pengukuran",
      "Umum: Tabel Frekuensi, Grafik, Mean, Median, Modus",
      "Umum: Persentase, Proporsi, Indeks, dan Pertumbuhan",
      "Umum: Peluang Dasar dan Kesalahan Pengukuran",
      "Umum: Standar Data, Metadata, KBLI, dan KBJI",
      "Khusus: Persiapan Lapangan dan Wilayah Kerja Statistik",
      "Khusus: Pencacahan, Wawancara, dan Penanganan Nonrespons",
      "Khusus: CAPI/CAWI dan Keamanan Data Lapangan",
      "Khusus: Editing, Coding, dan Data Entry",
      "Khusus: Tabulasi dan Analisis Deskriptif Sederhana",
      "Khusus: Diseminasi dan Pelayanan Data Statistik",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Asisten Statistisi Terampil berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti enam topik materi pokok B/5457/2024, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Konsep dasar statistik untuk petugas teknis",
        body: "Data adalah keterangan angka atau kategori yang dikumpulkan untuk dianalisis dari responden sebagai sumber data primer, dicatat pencacah di lapangan dan diperiksa pengawas lapangan. Variabel adalah karakteristik yang nilainya berbeda antar unit, diukur dengan skala nominal seperti pekerjaan, ordinal seperti tingkat kepuasan, dan rasio seperti umur dan pendapatan. Tabel frekuensi menyajikan jumlah kemunculan kategori, histogram untuk data kuantitatif berkelompok, diagram batang membandingkan kategori, grafik garis melihat tren, dan diagram lingkaran menyajikan komposisi. Mean, median, dan modus adalah ukuran pemusatan; rentang mengukur penyebaran sederhana.",
        points: ["Responden pemberi data; pencacah pengumpul data.", "Nominal tanpa urutan; ordinal berurutan; rasio nol mutlak.", "Garis untuk tren; lingkaran untuk komposisi."],
        sync: "Soal tryout menguji konsep dasar, skala, dan hitungan mean-median-persentase.",
        examples: [{ question: "Persentase 25 dari 200 adalah …", options: ["12,5%", "25%", "8%", "50%"], answerIndex: 0, explanation: "25 dibagi 200 kali 100% sama dengan 12,5%." }],
      },
      {
        heading: "Persiapan dan pencacahan lapangan",
        body: "Persiapan lapangan meliputi mempelajari pedoman dan kuesioner, peta wilayah kerja, serta daftar sampel; blok sensus adalah wilayah kerja pencacahan berbatas jelas, satuan lingkungan setempat contohnya RT/RW, dan listing mendaftar unit dalam wilayah kerja sebelum pencacahan. Sampel terpilih tidak diganti sembarangan; rumah tangga yang tidak ditemui dikunjungi ulang dan dicatat statusnya, penggantian hanya sesuai prosedur dan persetujuan pengawas. Wawancara diawali perkenalan, tanda pengenal, dan penjelasan tujuan serta kerahasiaan; pertanyaan dibacakan sesuai redaksi pedoman, probing menggali jawaban belum jelas tanpa mengarahkan, dan petugas dilarang menjanjikan bantuan kepada responden.",
        points: ["Sampel tidak diganti tanpa prosedur.", "Probing netral, tidak mengarahkan.", "Jangan menjanjikan bantuan/program."],
        sync: "Soal tryout berbentuk kasus lapangan: nonrespons, penolakan, dan etika wawancara.",
      },
      {
        heading: "Pengolahan: editing, coding, dan tabulasi",
        body: "Editing memeriksa kelengkapan, konsistensi, dan kewajaran jawaban; kuesioner belum lengkap dikonfirmasi untuk dilengkapi, bukan diisi perkiraan petugas. Coding memberi kode pada jawaban menggunakan KBLI untuk lapangan usaha dan KBJI untuk jabatan/pekerjaan. Data entry harus sesuai dokumen sumber dengan validasi dan pemeriksaan ulang, double entry membandingkan dua kali input untuk menemukan kesalahan ketik, dan data duplikat ditangani sesuai prosedur deduplikasi. Tabulasi menyajikan data dalam tabel kategori/variabel, tabel silang menyajikan hubungan dua variabel kategorik, dengan sumber data dan catatan kaki serta pembulatan yang konsisten.",
        points: ["KBLI lapangan usaha; KBJI jabatan.", "Editing memeriksa kelengkapan dan konsistensi.", "Sumber data wajib dicantumkan pada tabel."],
        sync: "Soal tryout menguji editing, coding KBLI/KBJI, data entry, dan tabulasi.",
      },
      {
        heading: "Analisis sederhana dan diseminasi",
        body: "Analisis deskriptif sederhana menghitung persentase, rata-rata, pertumbuhan antarperiode, dan indeks terhadap periode dasar; indeks 110 berarti naik 10% dari periode dasar. Survei utama BPS antara lain Susenas untuk sosial ekonomi rumah tangga, Sakernas untuk ketenagakerjaan, dan Survei Harga Konsumen untuk IHK dan inflasi; kemiskinan diukur dari pengeluaran rumah tangga Susenas dan IPM dari kesehatan, pendidikan, dan standar hidup layak. Diseminasi menyajikan data agregat ringkasan kelompok, bukan individu teridentifikasi, dan pelayanan data dilakukan sesuai prosedur dengan menjaga kerahasiaan data individu.",
        points: ["Pertumbuhan = selisih dibagi nilai awal.", "Susenas sosial ekonomi; Sakernas ketenagakerjaan.", "Data agregat melindungi kerahasiaan."],
        sync: "Soal tryout menguji hitungan pertumbuhan, survei BPS, dan pelayanan data.",
      },
    ],
  },
  {
    id: "skb-surveyor-pemetaan",
    track: "skb",
    title: "SKB Surveyor Pemetaan Ahli Pertama",
    subtitle: "SKB · Statistik & Data · B/5457/2024 no. 429",
    info: INFO("Bagian dari 7.285 formasi statistik & data pembangunan — rincian per jabatan lihat daftar formasi SSCASN"),
    intro:
      "Materi pokok Surveyor Pemetaan Ahli Pertama (B/5457/2024 no. 429): Kemampuan Umum adalah Pemahaman Dasar Informasi Geospasial. Kemampuan Khusus meliputi pengukuran/pengumpulan dan pengolahan data hasil survei terestris dan survei hidrografi; pengumpulan dan pengolahan data fotogrametri/foto udara; penyajian data hasil survei; pengolahan data penginderaan jauh; serta pemanfaatan data dan informasi geospasial. Informasi geospasial diatur UU 4/2011 dengan BIG sebagai penyelenggara informasi geospasial dasar dan SRGI2013 sebagai sistem referensi geospasial Indonesia. " +
      SUMBER,
    tips: [
      "Kuasai skala peta dan hitungannya: 1:50.000 berarti 1 cm di peta sama dengan 500 meter di lapangan.",
      "Bedakan data vektor (titik, garis, poligon) dan raster (grid/piksel), serta overlay dan buffer dalam SIG.",
      "Hafalkan alat dan fungsinya: total station sudut-jarak, waterpass beda tinggi, echosounder kedalaman, GNSS posisi satelit.",
      "Pahami datum, geoid vs elipsoid, azimut, kontur rapat berarti lereng curam.",
    ],
    topics: [
      "Umum: Pemahaman Dasar Informasi Geospasial UU 4/2011",
      "Umum: Peta, Skala, Proyeksi, dan Sistem Koordinat",
      "Umum: Datum, SRGI2013, Geoid, dan Elipsoid",
      "Umum: Azimut, Jarak, Beda Tinggi, dan Kontur",
      "Umum: SIG — Vektor, Raster, Overlay, Buffer",
      "Umum: GNSS dan Titik Kontrol Geodetik",
      "Khusus: Survei Terestris — Poligon, Detail, Sipat Datar",
      "Khusus: Survei Hidrografi dan Batimetri",
      "Khusus: Fotogrametri dan Foto Udara",
      "Khusus: Penyajian Data Hasil Survei",
      "Khusus: Pengolahan Data Penginderaan Jauh",
      "Khusus: Pemanfaatan Data dan Informasi Geospasial",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Surveyor Pemetaan Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 429, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Dasar informasi geospasial dan peta",
        body: "UU 4/2011 mendefinisikan data geospasial sebagai data tentang lokasi geografis, dimensi, dan karakteristik objek di bawah, pada, atau di atas permukaan bumi; informasi geospasial adalah data yang sudah diolah untuk perumusan kebijakan dan pengambilan keputusan terkait ruang kebumian, dengan BIG sebagai penyelenggara informasi geospasial dasar. Peta menggambarkan permukaan bumi pada bidang datar dengan skala dan sistem proyeksi yang menimbulkan distorsi; skala besar menggambarkan wilayah sempit lebih rinci. Koordinat geografis menggunakan lintang dan bujur, datum geodetik seperti SRGI2013 menjadi acuan koordinat, geoid mendekati permukaan laut rata-rata sebagai acuan ketinggian ortometrik, sedangkan GNSS memberi ketinggian elipsoid.",
        points: ["Skala 1:50.000: 1 cm = 500 m.", "Lintang 0 khatulistiwa; bujur 0 Greenwich.", "Kontur rapat = lereng curam."],
        sync: "Soal tryout menguji skala, proyeksi, datum, azimut, dan kontur.",
        examples: [{ question: "Jarak dua titik di peta skala 1:25.000 adalah 4 cm. Jarak sebenarnya adalah …", options: ["1 kilometer", "100 meter", "10 kilometer", "250 meter"], answerIndex: 0, explanation: "4 cm × 25.000 = 100.000 cm = 1.000 meter = 1 kilometer." }],
      },
      {
        heading: "SIG, GNSS, dan titik kontrol",
        body: "Sistem Informasi Geografis mengelola data vektor berbentuk titik, garis, dan poligon untuk objek diskret serta data raster grid/piksel untuk citra dan fenomena kontinu, dalam layer tema yang dapat ditumpangsusunkan melalui overlay dan dianalisis kedekatannya dengan buffer. Atribut adalah informasi deskriptif yang melekat pada objek spasial, metadata menjelaskan sumber, kualitas, waktu, dan metode pembuatan data. GNSS meliputi GPS, GLONASS, Galileo, dan BeiDou; ketelitian posisi dipengaruhi geometri satelit dan multipath. Jaringan titik kontrol geodetik menjadi kerangka acuan pengukuran, benchmark adalah titik kontrol ketinggian, dan CORS menyediakan data koreksi untuk pengukuran posisi teliti seperti RTK sentimeter.",
        points: ["Vektor titik-garis-poligon; raster piksel.", "Overlay menumpangsusunkan layer.", "RTK memberi posisi real time teliti sentimeter."],
        sync: "Soal tryout menguji SIG, GNSS, multipath, dan titik kontrol.",
      },
      {
        heading: "Survei terestris dan hidrografi",
        body: "Survei terestris mengukur langsung di permukaan tanah: total station mengukur sudut horizontal, sudut vertikal, dan jarak elektronik; theodolite mengukur sudut; waterpass mengukur beda tinggi dengan garis bidik horizontal dan rambu ukur. Pengukuran poligon menghubungkan rangkaian titik dengan sudut dan jarak, poligon tertutup berakhir pada titik awal untuk kontrol kesalahan, pengukuran detail situasi memperoleh posisi objek untuk peta, dan sipat datar profil menyajikan penampang jalur. Survei hidrografi memetakan perairan dan kedalaman dengan echosounder berdasarkan waktu tempuh gelombang suara pantul, multibeam menyapu dasar perairan, pasang surut diamati untuk mereduksi kedalaman terhadap datum peta laut, dan batimetri menyajikan topografi dasar perairan.",
        points: ["Total station sudut dan jarak; waterpass beda tinggi.", "Poligon tertutup kembali ke titik awal.", "Echosounder mengukur kedalaman dari pantulan suara."],
        sync: "Soal tryout menguji alat ukur, poligon, sipat datar, dan hidrografi.",
      },
      {
        heading: "Fotogrametri, penginderaan jauh, dan pemanfaatan IG",
        body: "Fotogrametri memperoleh ukuran dan bentuk objek dari foto udara pesawat/drone dengan pertampalan untuk model tiga dimensi, diikat titik kontrol tanah ke sistem koordinat, dan ortofoto adalah foto yang dikoreksi berskala seragam seperti peta. DEM menyajikan ketinggian grid, DSM termasuk bangunan dan vegetasi, DTM permukaan tanah tanpa bangunan/vegetasi. Pengolahan penginderaan jauh meliputi koreksi geometrik dan radiometrik serta klasifikasi terbimbing dengan area latih atau tidak terbimbing berdasarkan kesamaan spektral; NDVI menilai kehijauan vegetasi. Hasil survei disajikan sebagai peta situasi, profil, tabel koordinat, dan laporan teknis, dimanfaatkan untuk tata ruang, mitigasi bencana, infrastruktur, dan pengukuran bidang tanah oleh ATR/BPN.",
        points: ["GCP mengikat model foto ke koordinat tanah.", "DSM termasuk bangunan; DTM tanah kosong.", "NDVI untuk kerapatan vegetasi."],
        sync: "Soal tryout menguji fotogrametri, DEM/DSM/DTM, klasifikasi citra, dan pemanfaatan IG.",
      },
    ],
  },
];
