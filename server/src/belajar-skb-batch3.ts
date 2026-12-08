// Materi Belajar SKB Batch 3 — Kesehatan lanjutan. Topik mengikuti materi
// pokok Surat MenPANRB B/5457/M.SM.01.00/2024 (laporan riset SKB formasi
// 2026-12-08; Asisten Apoteker juga laporan farmasi 2026-12-08). Surat
// materi pokok SKB 2026 belum terbit per 8 Desember 2026. PP 51/2009 tidak
// dipakai sebagai rujukan berlaku (dicabut PP 28/2024); Permenkes 43/2019
// tidak dipakai sebagai rujukan berlaku (dicabut, diganti Permenkes
// 19/2024). Daftar topik terlihat semua pengunjung; isi materi mendalam
// hanya member Akses Semua.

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

export const SKB_BATCH3_BELAJAR_PAGES: BelajarPage[] = [
  {
    id: "skb-dokter",
    track: "skb",
    title: "SKB Dokter Ahli Pertama",
    subtitle: "SKB · Kesehatan · B/5457/2024 no. 70",
    info: INFO("Dokter umum 4.325 formasi di Kemenkes"),
    intro:
      "Materi pokok Dokter Ahli Pertama (B/5457/2024 no. 70): Kemampuan Umum meliputi penjabaran Pancasila, Standar Kompetensi Dokter Indonesia (SKDI) 2012, UU 17/2023 tentang Kesehatan, dan Permenkes 11/2017 tentang Keselamatan Pasien. Kemampuan Khusus meliputi KepmenPAN 139/KEP/M.PAN/11/2003 tentang Jabatan Fungsional Dokter, SKDI 2012, Kepmenkes HK.01.07/MENKES/1936/2022 tentang Panduan Praktik Klinis bagi Dokter di FKTP, UU 17/2023, Permenkes 11/2017, Permenkes 52/2017 (eliminasi penularan HIV, sifilis, hepatitis B dari ibu ke anak), Permenkes 67/2016 (penanggulangan tuberkulosis), Permenkes 24/2022 (rekam medis), dan Permenkes 36/2012 (rahasia kedokteran). Metode SKB Kemenkes untuk tenaga medis: CAT BKN 65% + portofolio 25% + wawancara 10%. " +
      SUMBER,
    tips: [
      "Hafalkan pasangan nomor peraturan: UU 17/2023 Kesehatan, Permenkes 11/2017 Keselamatan Pasien, 24/2022 Rekam Medis, 36/2012 Rahasia Kedokteran, 52/2017 triple eliminasi, 67/2016 TB.",
      "Kuasai sasaran keselamatan pasien, lima momen kebersihan tangan, dan komunikasi read-back perintah lisan.",
      "Latih kasus klinis FKTP: dengue, TB, hipertensi, diabetes, SKA, asma, diare anak, preeklamsia, dan kegawatdaruratan.",
      "Ingat regimen TB 2HRZE/4HR, target SpO2 PPOK 88–92%, dan terapi lini pertama anafilaksis (adrenalin IM).",
    ],
    topics: [
      "Umum: Penjabaran Pancasila dalam Pelayanan Kedokteran",
      "Umum: Standar Kompetensi Dokter Indonesia (SKDI) 2012",
      "Umum: UU 17/2023 tentang Kesehatan",
      "Umum: Permenkes 11/2017 Keselamatan Pasien",
      "Khusus: Jabatan Fungsional Dokter (KepmenPAN 139/2003)",
      "Khusus: Panduan Praktik Klinis Dokter di FKTP (Kepmenkes 1936/2022)",
      "Khusus: Permenkes 52/2017 Triple Eliminasi HIV, Sifilis, Hepatitis B",
      "Khusus: Permenkes 67/2016 Penanggulangan Tuberkulosis",
      "Khusus: Permenkes 24/2022 Rekam Medis",
      "Khusus: Permenkes 36/2012 Rahasia Kedokteran",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Dokter Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 70, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Regulasi, SKDI, dan etika kedokteran",
        body: "UU 17/2023 tentang Kesehatan adalah payung hukum kesehatan yang mencabut antara lain UU 36/2009, UU 44/2009, UU 29/2004, dan UU 36/2014. SKDI 2012 memuat area kompetensi dokter: profesionalitas luhur, mawas diri dan pengembangan diri, komunikasi efektif, pengelolaan informasi, landasan ilmiah ilmu kedokteran, keterampilan klinis, dan pengelolaan masalah kesehatan. Prinsip etika: beneficence (berbuat baik), non-maleficence (tidak merugikan), autonomy (menghormati keputusan pasien melalui informed consent), dan justice (keadilan). STR adalah bukti registrasi, SIP izin praktik di fasilitas tertentu. Rekam medis diatur Permenkes 24/2022; isi rekam medis milik pasien, berkasnya milik fasyankes. Rahasia kedokteran diatur Permenkes 36/2012 dan hanya dibuka untuk kepentingan tertentu menurut peraturan, misalnya penegakan hukum.",
        points: ["UU 17/2023 payung kesehatan.", "STR registrasi, SIP izin praktik.", "Permenkes 24/2022 rekam medis; 36/2012 rahasia kedokteran."],
        sync: "Soal tryout menanyakan nomor peraturan, area SKDI, prinsip etika, dan informed consent.",
        examples: [{ question: "Permenkes tentang Rekam Medis adalah …", options: ["Permenkes 11/2017", "Permenkes 24/2022", "Permenkes 67/2016", "Permenkes 36/2012"], answerIndex: 1, explanation: "Permenkes 24/2022 mengatur Rekam Medis." }],
      },
      {
        heading: "Keselamatan pasien",
        body: "Permenkes 11/2017 mengatur keselamatan pasien dengan sasaran: identifikasi pasien dengan benar (minimal dua identitas), komunikasi efektif (perintah lisan ditulis, dibaca ulang, dikonfirmasi), keamanan obat high-alert, tepat lokasi/prosedur/pasien operasi (sign in, time out, sign out), pengurangan risiko infeksi (kebersihan tangan lima momen), dan pengurangan risiko jatuh. Insiden meliputi kejadian nyaris cedera (near miss), kejadian tidak cedera, kejadian tidak diharapkan, dan kejadian sentinel (kematian/cedera serius). Pelaporan insiden bersifat tidak menyalahkan (no blame) untuk pembelajaran sistem, dilengkapi analisis akar masalah (root cause analysis).",
        points: ["Dua identitas pasien.", "Read-back perintah lisan.", "Near miss ≠ sentinel."],
        sync: "Soal tryout menguji sasaran keselamatan pasien, insiden, dan checklist bedah.",
      },
      {
        heading: "Program prioritas: TB dan triple eliminasi",
        body: "Permenkes 67/2016 mengatur penanggulangan tuberkulosis: terduga TB diperiksa tes cepat molekuler (TCM/GeneXpert), regimen TB sensitif obat kasus baru 2HRZE/4HR, pengobatan diawasi PMO sampai tuntas untuk mencegah resistensi. Permenkes 52/2017 mengatur eliminasi penularan HIV, sifilis, dan hepatitis B dari ibu ke anak: ibu hamil diskrining ketiganya, bayi dari ibu HBsAg positif mendapat vaksin hepatitis B dan HBIG sesegera mungkin, dan ARV pada orang dengan HIV dimulai segera setelah diagnosis tanpa menunggu CD4 (test and treat).",
        points: ["TCM pemeriksaan awal terduga TB.", "Regimen 2HRZE/4HR.", "Triple eliminasi: HIV, sifilis, hepatitis B."],
        sync: "Soal tryout berbentuk kasus TB, HIV, dan skrining ibu hamil.",
      },
      {
        heading: "Praktik klinis FKTP dan kegawatdaruratan",
        body: "Panduan Praktik Klinis bagi Dokter di FKTP (Kepmenkes 1936/2022) menjadi acuan diagnosis dan tatalaksana di layanan primer serta kriteria rujukan. Kuasai: dengue (trombosit turun, hematokrit naik, warning sign, terapi cairan), hipertensi (lini pertama CCB/ACE-I/ARB/tiazid), diabetes (metformin lini pertama, aturan 15-15 hipoglikemia), STEMI (aspirin kunyah, reperfusi), asma (salbutamol + steroid sistemik), PPOK (target SpO2 88–92%), diare anak (oralit + zinc, tanda dehidrasi), preeklamsia/eklamsia (MgSO4), perdarahan postpartum (atonia uteri, masase + oksitosin), anafilaksis (adrenalin IM), henti jantung (kompresi 100–120x/menit sedalam 5–6 cm), dan antidotum keracunan (nalokson, atropin, N-asetilsistein).",
        points: ["Dengue: cairan dan monitoring.", "Anafilaksis: adrenalin IM.", "Kompresi dada 5–6 cm, 100–120x/menit."],
        sync: "Soal tryout Kemampuan Khusus didominasi kasus klinis FKTP dan emergensi.",
      },
    ],
  },
  {
    id: "skb-dokter-gigi",
    track: "skb",
    title: "SKB Dokter Gigi Ahli Pertama",
    subtitle: "SKB · Kesehatan · B/5457/2024",
    info: INFO("Ada selisih angka antar sumber — lihat catatan di bawah"),
    intro:
      "Materi pokok Dokter Gigi Ahli Pertama (B/5457/2024): Kemampuan Umum meliputi UU Kesehatan dan peraturan JKN, SDGs bidang kesehatan, Perpres 72/2012 tentang Sistem Kesehatan Nasional, UU 17/2023 serta hukum dan etika profesi, Permenkes tentang Puskesmas (Permenkes 43/2019 sudah dicabut dan diganti Permenkes 19/2024), standar profesi kedokteran gigi (PP 2/2018), GERMAS, peraturan pencegahan narkoba, serta SKN dan 7 subsistemnya. Kemampuan Khusus meliputi penyembuhan penyakit gigi dan mulut, pemulihan kesehatan akibat penyakit gigi dan mulut, peningkatan derajat kesehatan masyarakat dan pencegahan penyakit gigi dan mulut, UU 17/2023, dan pelayanan kesehatan lainnya. Metode SKB Kemenkes untuk tenaga medis: CAT BKN 65% + portofolio 25% + wawancara 10%. Catatan formasi: ada selisih antar sumber — rincian KartASN 4.349 (Kemenkes 4.178, Kemenimipas 118, Polri 31, Kejaksaan 19, Kemenkop 2, Kementan 1), fungsional.id 4.162 Kemenkes + 170 instansi lain = 4.332, sedangkan laporan formasi menyebut 4.161 di Kemenkes; jangan jadikan satu angka sebagai angka final. " +
      SUMBER,
    tips: [
      "Ingat Permenkes 43/2019 tentang Puskesmas sudah dicabut dan diganti Permenkes 19/2024.",
      "Kuasai SKN (Perpres 72/2012) dan 7 subsistemnya, JKN/BPJS Kesehatan, GERMAS, dan SDG 3.",
      "Latih diagnosis pulpa: pulpitis reversibel vs ireversibel, abses periapikal, dan prinsip drainase sumber infeksi.",
      "Hafalkan klasifikasi Black kelas I–V dan indikasi radiograf periapikal, bitewing, panoramik.",
    ],
    topics: [
      "Umum: UU Kesehatan dan Peraturan JKN",
      "Umum: SDGs Bidang Kesehatan",
      "Umum: Perpres 72/2012 Sistem Kesehatan Nasional",
      "Umum: UU 17/2023, Hukum dan Etika Profesi",
      "Umum: Permenkes 19/2024 tentang Puskesmas (menggantikan 43/2019)",
      "Umum: Standar Profesi Kedokteran Gigi (PP 2/2018)",
      "Umum: GERMAS dan Pencegahan Narkoba",
      "Khusus: Penyembuhan Penyakit Gigi dan Mulut",
      "Khusus: Pemulihan Kesehatan Gigi dan Mulut",
      "Khusus: Peningkatan Derajat Kesehatan dan Pencegahan Penyakit Gigi Mulut",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Dokter Gigi Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Sistem kesehatan, JKN, dan regulasi profesi",
        body: "UU 17/2023 adalah payung hukum kesehatan. Perpres 72/2012 mengatur Sistem Kesehatan Nasional dengan 7 subsistem: upaya kesehatan, pembiayaan kesehatan, sumber daya manusia kesehatan, sediaan farmasi/alkes/makanan, manajemen informasi dan regulasi, pemberdayaan masyarakat, serta penelitian dan pengembangan. JKN diselenggarakan BPJS Kesehatan dengan rujukan berjenjang dari FKTP. Puskesmas diatur Permenkes 19/2024 yang mencabut Permenkes 43/2019. GERMAS menekankan aktivitas fisik, konsumsi buah sayur, cek kesehatan berkala, dan tidak merokok. SDG bidang kesehatan adalah tujuan 3: kehidupan sehat dan sejahtera. Etika profesi dokter gigi mengutamakan kepentingan pasien, kerahasiaan, dan informed consent; STR bukti registrasi, SIP izin praktik.",
        points: ["Permenkes 19/2024 menggantikan 43/2019.", "SKN 7 subsistem (Perpres 72/2012).", "SDG 3 kesehatan."],
        sync: "Soal tryout menanyakan regulasi, SKN, JKN, dan etika profesi.",
        examples: [{ question: "Permenkes tentang Puskesmas yang berlaku saat ini adalah …", options: ["Permenkes 43/2019", "Permenkes 19/2024", "Permenkes 11/2017", "Permenkes 24/2022"], answerIndex: 1, explanation: "Permenkes 43/2019 dicabut dan diganti Permenkes 19/2024." }],
      },
      {
        heading: "Pencegahan penyakit gigi dan mulut masyarakat",
        body: "Karies disebabkan interaksi host gigi, mikroorganisme plak (terutama Streptococcus mutans), substrat karbohidrat, dan waktu. Fluoride memperkuat email dan membantu remineralisasi; pasta gigi berfluoride ±1000 ppm dipakai sejak gigi pertama tumbuh (di bawah 3 tahun sebesar sebutir beras, 3–6 tahun sebesar kacang polong), sikat gigi 2x sehari pagi setelah sarapan dan malam sebelum tidur. Indeks DMF-T mengukur pengalaman karies gigi permanen, def-t untuk gigi sulung. UKGS (Usaha Kesehatan Gigi Sekolah) adalah upaya kesehatan gigi masyarakat di sekolah. Fissure sealant dan aplikasi fluoride topikal mencegah karies pada anak risiko tinggi. Faktor risiko kanker mulut: merokok, alkohol, mengunyah pinang; ulkus mulut tidak sembuh >2 minggu perlu evaluasi keganasan.",
        points: ["DMF-T gigi permanen, def-t gigi sulung.", "Sikat gigi 2x sehari pasta berfluoride.", "UKGS di sekolah."],
        sync: "Soal tryout menguji karies, fluoride, indeks DMF-T, dan UKGS.",
      },
      {
        heading: "Penyembuhan penyakit gigi dan mulut",
        body: "Pulpitis reversibel: nyeri rangsang dingin hilang cepat. Pulpitis ireversibel: nyeri spontan berdenyut, bertambah saat berbaring/malam hari. Perawatan saluran akar membersihkan, membentuk, dan mengisi saluran akar dengan gutta-percha dan sealer. Abses periapikal akut: nyeri berdenyut, gigi terasa memanjang, nyeri perkusi; prinsip penanganan drainase dan menghilangkan sumber infeksi, antibiotik bila penyebaran sistemik. Tanda infeksi menyebar berbahaya: trismus, sulit menelan/bernapas, bengkak meluas (angina Ludwig mengancam jalan napas) — rujuk segera. Anestesi lokal umum lidokain dengan epinefrin; blok nervus alveolaris inferior untuk gigi rahang bawah satu sisi, infiltrasi efektif di rahang atas. Klasifikasi Black: I oklusal, II proksimal posterior, III proksimal anterior tanpa sudut insisal, IV mengenai sudut insisal, V servikal. Bahan tambal sewarna gigi: resin komposit; semen ionomer kaca melepaskan fluoride.",
        points: ["Nyeri spontan malam = pulpitis ireversibel.", "Abses: drainase + hilangkan sumber.", "Black I oklusal, II proksimal posterior, V servikal."],
        sync: "Soal tryout berbentuk kasus pulpa, abses, anestesi, dan restorasi.",
      },
      {
        heading: "Pemulihan, bedah mulut, dan radiologi gigi",
        body: "Pemulihan kesehatan gigi meliputi rehabilitasi fungsi kunyah, bicara, dan estetik: gigi tiruan lengkap untuk edentulus total, bridge didukung gigi penyangga, dan implan yang memerlukan tulang cukup serta kesehatan umum terkontrol. Dry socket: nyeri hebat 2–4 hari pasca pencabutan, soket kosong tanpa bekuan. Perdarahan pasca pencabutan ditangani tekanan kasa steril 30 menit. Avulsi gigi permanen: replantasi segera atau simpan dalam susu, pegang mahkota bukan akar. Maloklusi kelas II Angle: molar bawah lebih distal; overjet jarak horizontal, overbite tumpang vertikal. Radiograf periapikal melihat gigi utuh dan periapeks, bitewing untuk karies proksimal, panoramik untuk survei rahang dan impaksi. Proteksi radiasi mengikuti justifikasi, optimisasi (ALARA), dan apron tiroid.",
        points: ["Dry socket 2–4 hari pasca cabut.", "Avulsi: replantasi/simpan di susu.", "Bitewing karies proksimal."],
        sync: "Soal tryout menguji prostetik, trauma gigi, ortodonti dasar, dan radiologi gigi.",
      },
    ],
  },
  {
    id: "skb-perawat-terampil",
    track: "skb",
    title: "SKB Perawat Terampil",
    subtitle: "SKB · Kesehatan · B/5457/2024",
    info: INFO("Perawat total 352 kursi rincian — ada selisih dengan headline sumber lain (lihat catatan)"),
    intro:
      "Materi pokok Perawat Terampil (B/5457/2024): Kemampuan Umum meliputi praktik keperawatan berdasarkan etik, legal, dan peka budaya serta area praktik keperawatan profesional. Kemampuan Khusus meliputi pemberdayaan dan pengabdian kepada masyarakat serta asuhan keperawatan medikal bedah, maternitas, anak, jiwa, dan komunitas. Catatan formasi: angka perawat keseluruhan menurut rincian KartASN 352 kursi (Kemenimipas 173, Kemenkes 85, Polri 43, Kejaksaan 40, Kemenhut 5, Mahkamah Agung 5, BIN 1), sedangkan headline halaman yang sama menyebut 390 kursi — ada selisih antar sumber, pakai angka rincian dengan catatan ini. Metode SKB tenaga kesehatan Kemenkes: CAT BKN 100%; Kemenimipas CAT 70% + tes kesehatan 20% menggugurkan + wawancara 10%; Kejaksaan CAT 50% + praktik kerja 40% + wawancara 10%. " +
      SUMBER,
    tips: [
      "Kuasai proses keperawatan: pengkajian, diagnosis, perencanaan, implementasi, evaluasi.",
      "Hafalkan tanda vital normal, prinsip 6 benar obat, dan lima momen kebersihan tangan.",
      "Latih asuhan medikal bedah, maternitas, anak (MTBS), jiwa (halusinasi), dan komunitas (Perkesmas).",
      "Ingat SBAR untuk serah terima dan dokumentasi yang akurat tepat waktu.",
    ],
    topics: [
      "Umum: Praktik Keperawatan Berdasarkan Etik",
      "Umum: Praktik Keperawatan Berdasarkan Legal",
      "Umum: Praktik Keperawatan Peka Budaya",
      "Umum: Area Praktik Keperawatan Profesional",
      "Khusus: Pemberdayaan dan Pengabdian kepada Masyarakat",
      "Khusus: Asuhan Keperawatan Medikal Bedah",
      "Khusus: Asuhan Keperawatan Maternitas",
      "Khusus: Asuhan Keperawatan Anak",
      "Khusus: Asuhan Keperawatan Jiwa",
      "Khusus: Asuhan Keperawatan Komunitas",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Perawat Terampil berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Etik, legal, peka budaya, dan praktik profesional",
        body: "Praktik keperawatan berdasarkan etik menghormati martabat dan hak pasien, termasuk otonomi melalui informed consent dan kerahasiaan. Berdasarkan legal berarti bekerja sesuai kewenangan, standar profesi, dan peraturan; STR bukti registrasi, SIP izin praktik. Peka budaya menghargai nilai dan keyakinan pasien dalam asuhan. Proses keperawatan: pengkajian (data subjektif dari keluhan pasien, objektif terukur), diagnosis keperawatan (respons pasien terhadap masalah kesehatan), perencanaan, implementasi, dan evaluasi. Keselamatan pasien: identifikasi dua identitas, prinsip 6 benar obat (pasien, obat, dosis, rute, waktu, dokumentasi), double check obat high-alert, penilaian risiko jatuh, dan pelaporan insiden tanpa menyalahkan. Komunikasi SBAR untuk serah terima; dokumentasi akurat, tepat waktu, koreksi dengan coret satu garis dan paraf.",
        points: ["ADPIE proses keperawatan.", "6 benar pemberian obat.", "SBAR serah terima."],
        sync: "Soal tryout menanyakan etika, legalitas, tanda vital, dan keselamatan pasien.",
        examples: [{ question: "Frekuensi nadi normal dewasa istirahat adalah …", options: ["40–50x/menit", "60–100x/menit", "100–120x/menit", "120–140x/menit"], answerIndex: 1, explanation: "Nadi normal dewasa 60–100 kali/menit." }],
      },
      {
        heading: "Asuhan medikal bedah dan maternitas",
        body: "Pasca operasi pantau jalan napas, tanda vital, perdarahan, dan nyeri; latihan napas dalam/batuk efektif dan mobilisasi dini mencegah pneumonia, atelektasis, dan trombosis vena dalam. Posisi Fowler membantu pasien sesak; posisi miring mantap menjaga jalan napas pasien tidak sadar. Pencegahan dekubitus dengan alih baring berkala. Diabetes: perawatan kaki, tanda hipoglikemia (keringat dingin, gemetar) vs ketoasidosis (napas Kussmaul, bau aseton). Hipertensi: diet rendah garam. Stroke: kenali SEGERA (senyum tidak simetris, gerak separuh melemah, bicara pelo), waspada aspirasi pada disfagia. Maternitas: tanda bahaya kehamilan, pemantauan nifas (involusi, lokia, perdarahan, infeksi), ASI eksklusif 6 bulan dan perlekatan menyusu yang baik.",
        points: ["Mobilisasi dini cegah DVT.", "ASI eksklusif 6 bulan.", "Fowler untuk sesak."],
        sync: "Soal tryout berbentuk kasus pascaoperasi, diabetes, stroke, dan maternitas.",
      },
      {
        heading: "Asuhan anak dan jiwa",
        body: "Anak: tanda bahaya umum MTBS (tidak bisa minum/menyusu, muntah semua, kejang, letargis/tidak sadar) perlu rujukan segera. Diare dehidrasi ringan-sedang diberi oralit dan zinc; demam ditangani kompres hangat, cairan cukup, antipiretik sesuai dosis. Imunisasi dasar melindungi dari penyakit yang dapat dicegah dengan imunisasi. Jiwa: pasien halusinasi didekati dengan bina hubungan saling percaya, diajarkan menghardik halusinasi dan aktivitas terjadwal; pasien risiko bunuh diri diawasi ketat dan dijauhkan dari benda berbahaya; pasien curiga didekati tenang, jujur, tidak berbisik di depannya.",
        points: ["Tanda bahaya umum MTBS.", "Oralit + zinc diare anak.", "Halusinasi: hardik dan aktivitas terjadwal."],
        sync: "Soal tryout menguji MTBS, imunisasi, dan strategi pelaksanaan keperawatan jiwa.",
      },
      {
        heading: "Komunitas, pemberdayaan, dan pengabdian masyarakat",
        body: "Perawatan kesehatan masyarakat (Perkesmas) menyasar individu, keluarga, kelompok, dan masyarakat di wilayah kerja Puskesmas, dengan prioritas kelompok risiko tinggi: ibu hamil, balita, lansia, dan penderita penyakit kronis. Pemberdayaan bertujuan masyarakat mandiri menjaga kesehatannya; kader posyandu membantu pelayanan kesehatan dasar. Kunjungan rumah menilai kondisi keluarga dan lingkungan. Edukasi TB: minum OAT teratur sampai tuntas diawasi PMO dan etika batuk. Teknik inhaler asma yang benar dan berkumur setelah steroid inhalasi. Pertolongan pertama: luka bakar dialiri air bersih mengalir 10–20 menit, fraktur diimobilisasi, henti jantung RJP kompresi 100–120x/menit. Pengabdian masyarakat contohnya penyuluhan dan bakti sosial pemeriksaan kesehatan.",
        points: ["Perkesmas berbasis wilayah.", "PMO mengawasi OAT TB.", "Luka bakar: air mengalir 10–20 menit."],
        sync: "Soal tryout menguji Perkesmas, pemberdayaan, dan pertolongan pertama.",
      },
    ],
  },
  {
    id: "skb-bidan",
    track: "skb",
    title: "SKB Bidan Terampil",
    subtitle: "SKB · Kesehatan · B/5457/2024",
    info: INFO("35 kursi rincian — ada selisih dengan headline sumber lain (lihat catatan)"),
    intro:
      "Materi pokok Bidan Terampil (B/5457/2024): Kemampuan Umum meliputi etik, legal, dan keselamatan pasien serta asuhan dasar praktik klinik kebidanan. Kemampuan Khusus meliputi pelayanan kesehatan ibu, pelayanan kesehatan anak, pelayanan kesehatan reproduksi perempuan dan keluarga berencana, komunikasi informasi edukasi dan konseling (communicator), serta pengelolaan pelayanan kebidanan. Regulasi pendukung: Permenkes 21/2021 (ANC 6x, nifas 4x, bayi baru lahir 3x), UU 17/2023, PP 28/2024, Permenkes 27/2017 (PPI), Permenkes 11/2017 (keselamatan pasien), dan UU 4/2019 tentang Kebidanan. Catatan formasi: rincian KartASN 35 kursi (Kemenimipas 30, Kemenhut 2, Kemenkes 2, Polri 1), sedangkan headline halaman yang sama menyebut 38 kursi — ada selisih antar sumber, pakai angka rincian 35 dengan catatan ini. Metode SKB tenaga kesehatan Kemenkes: CAT BKN 100%. " +
      SUMBER,
    tips: [
      "Hafalkan ANC minimal 6x, kunjungan nifas 4x, kunjungan neonatal 3x (Permenkes 21/2021).",
      "Kuasai kala I–IV persalinan, manajemen aktif kala III, partograf, dan IMD.",
      "Latih kegawatdaruratan: preeklamsia/eklamsia, perdarahan postpartum 4T, prolaps tali pusat, distosia bahu.",
      "Ingat MKJP: IUD, implan, tubektomi, vasektomi; dokumentasi SOAP.",
    ],
    topics: [
      "Umum: Etik, Legal, dan Keselamatan Pasien",
      "Umum: Asuhan Dasar Praktik Klinik Kebidanan",
      "Khusus: Pelayanan Kesehatan Ibu",
      "Khusus: Pelayanan Kesehatan Anak",
      "Khusus: Pelayanan Kesehatan Reproduksi Perempuan dan KB",
      "Khusus: Komunikasi, Informasi, Edukasi, dan Konseling",
      "Khusus: Pengelolaan Pelayanan Kebidanan",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Bidan Terampil berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Etik, legal, keselamatan, dan asuhan dasar kebidanan",
        body: "UU 4/2019 mengatur kebidanan; UU 17/2023 payung kesehatan dengan PP 28/2024 sebagai peraturan pelaksana. Etika bidan menghormati hak dan martabat perempuan serta kerahasiaan; STR bukti registrasi, SIPB izin praktik. Keselamatan pasien Permenkes 11/2017 dan pencegahan pengendalian infeksi Permenkes 27/2017. Permenkes 21/2021: ANC minimal 6 kali (2x trimester I, 1x trimester II, 3x trimester III, termasuk 2x oleh dokter dengan USG trimester I dan III), kunjungan nifas 4 kali, kunjungan neonatal 3 kali. Tablet tambah darah minimal 90 tablet, imunisasi TT mencegah tetanus neonatorum, skrining triple eliminasi HIV-sifilis-hepatitis B. Anemia kehamilan Hb <11 g/dL, KEK bila LILA <23,5 cm. DJJ normal 120–160x/menit. Dokumentasi asuhan kebidanan dengan SOAP.",
        points: ["ANC 6x, nifas 4x, neonatal 3x.", "TTD minimal 90 tablet.", "Dokumentasi SOAP."],
        sync: "Soal tryout menanyakan regulasi, jadwal kunjungan, dan skrining kehamilan.",
        examples: [{ question: "Kunjungan antenatal minimal selama kehamilan adalah …", options: ["4 kali", "6 kali", "2 kali", "8 kali"], answerIndex: 1, explanation: "ANC minimal 6 kali menurut Permenkes 21/2021." }],
      },
      {
        heading: "Pelayanan kesehatan ibu: hamil, bersalin, nifas",
        body: "Tanda bahaya kehamilan: perdarahan, nyeri kepala hebat, pandangan kabur, bengkak wajah/tangan, gerakan janin berkurang. Preeklamsia: hipertensi setelah 20 minggu + proteinuria/disfungsi organ; eklamsia bila disertai kejang, antikejang pilihan magnesium sulfat (pantau refleks patela, napas, urin; antidotum toksisitas kalsium glukonas). Plasenta previa perdarahan tanpa nyeri trimester akhir; solusio plasenta nyeri hebat uterus tegang seperti papan. Kala I pembukaan sampai 10 cm, kala II pengeluaran bayi, kala III pengeluaran plasenta, kala IV pengawasan 2 jam postpartum. Manajemen aktif kala III: oksitosin 10 IU IM, penegangan tali pusat terkendali, masase fundus. Partograf memantau kemajuan persalinan; melewati garis waspada perlu evaluasi/rujukan. IMD segera setelah lahir minimal 1 jam. Perdarahan postpartum tersering atonia uteri (4T: tone, tissue, trauma, thrombin). Nifas 42 hari; lokia rubra merah hari pertama, involusi fundus turun ±1 cm/hari.",
        points: ["MAK III: oksitosin 10 IU IM.", "Eklamsia: MgSO4.", "PPH tersering atonia uteri."],
        sync: "Soal tryout berbentuk kasus kehamilan, persalinan, dan nifas.",
      },
      {
        heading: "Pelayanan kesehatan anak dan reproduksi/KB",
        body: "Bayi baru lahir normal 2500–4000 gram; BBLR <2500 gram dirawat dengan metode kanguru. APGAR dinilai menit 1 dan 5. Vitamin K1 mencegah perdarahan defisiensi vitamin K, salep mata mencegah oftalmia neonatorum, HB0 dalam 24 jam pertama. ASI eksklusif 6 bulan, MPASI mulai 6 bulan sambil ASI diteruskan; tanda cukup ASI BAK minimal 6x sehari dan berat badan naik. Deteksi dini tumbuh kembang dengan KPSP dan buku KIA (SDIDTK). Kesehatan reproduksi: skrining kanker serviks IVA/Pap smear/HPV DNA, SADARI untuk payudara, pencegahan IMS dengan seks aman dan kondom. MKJP meliputi IUD, implan, tubektomi, vasektomi. Suntik 3 bulan berisi progestin saja; pil kombinasi tidak dianjurkan pada menyusui <6 bulan dan perokok >35 tahun; implan dipasang bawah kulit lengan atas.",
        points: ["HB0 <24 jam.", "ASI eksklusif 6 bulan, MPASI 6 bulan.", "MKJP: IUD, implan, tubektomi, vasektomi."],
        sync: "Soal tryout menguji bayi baru lahir, tumbuh kembang, kespro, dan kontrasepsi.",
      },
      {
        heading: "KIE/konseling dan pengelolaan pelayanan kebidanan",
        body: "Komunikasi, informasi, edukasi, dan konseling harus jelas, empatik, menghormati privasi, dan memastikan pemahaman klien; konseling KB membantu klien memilih metode sesuai kebutuhan (informed choice), konseling menyusui meliputi posisi, perlekatan, frekuensi, dan tanda cukup ASI. Pengelolaan pelayanan kebidanan meliputi perencanaan, pengorganisasian, pelaksanaan, pengawasan, dan evaluasi. Pencatatan kohort ibu dan bayi memantau pelayanan di wilayah kerja. Kemitraan bidan-dukun mengalihkan persalinan ke tenaga kesehatan dengan dukun sebagai pendamping. Desa siaga dan P4K (Perencanaan Persalinan dan Pencegahan Komplikasi) dengan stiker berisi nama ibu, taksiran persalinan, penolong, tempat, pendamping, transportasi, dan donor darah menyiapkan kesiapsiagaan kegawatdaruratan maternal.",
        points: ["Konseling informed choice.", "Kohort ibu-bayi.", "P4K dan desa siaga."],
        sync: "Soal tryout menguji KIE, manajemen pelayanan, dan P4K.",
      },
    ],
  },
  {
    id: "skb-radiografer",
    track: "skb",
    title: "SKB Radiografer Ahli Pertama",
    subtitle: "SKB · Kesehatan · B/5457/2024",
    info: INFO("Radiografer 1.329 formasi (sumber lain menyebut 1.331–1.333, selisih kecil)"),
    intro:
      "Materi pokok Radiografer (B/5457/2024): Kemampuan Umum meliputi standar kompetensi dan kode etik radiografer, SKKNI/Kepmenaker 237/2020, Merrill/Bontrager, komunikasi efektif, manajemen logistik, manajemen radiologi, K3 radiologi, proteksi radiasi, manajemen mutu radiologi, serta QA dan QC radiologi. Kemampuan Khusus meliputi standar kompetensi dan kode etik radiografer, SKKNI 237/2020, Merrill/Bontrager, pemeriksaan radiografi, pemeriksaan CT scan, K3 radiologi, dan proteksi radiasi. Metode SKB tenaga kesehatan Kemenkes: CAT BKN 100%. " +
      SUMBER,
    tips: [
      "Kuasai proteksi radiasi: justifikasi, optimisasi ALARA, limitasi; waktu-jarak-perisai.",
      "Hafalkan faktor eksposi kV-mAs, SID/OID, kolimasi, dan grid antihambur.",
      "Latih posisi pemeriksaan: toraks PA, abdomen erect, Waters, mortise ankle, dan kriteria gambar.",
      "Ingat HU air 0, udara -1000; skrining alergi dan fungsi ginjal sebelum kontras iodin.",
    ],
    topics: [
      "Umum: Standar Kompetensi dan Kode Etik Radiografer",
      "Umum: SKKNI/Kepmenaker 237/2020",
      "Umum: Komunikasi Efektif, Manajemen Logistik dan Radiologi",
      "Umum: K3 Radiologi dan Proteksi Radiasi",
      "Umum: Manajemen Mutu, QA dan QC Radiologi",
      "Khusus: Pemeriksaan Radiografi (Merrill/Bontrager)",
      "Khusus: Pemeriksaan CT Scan",
      "Khusus: K3 Radiologi dan Proteksi Radiasi Terapan",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Radiografer Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Kompetensi, etika, dan proteksi radiasi",
        body: "Standar kompetensi dan kode etik radiografer serta SKKNI/Kepmenaker 237/2020 menjadi acuan praktik. Prinsip proteksi radiasi: justifikasi (manfaat melebihi risiko), optimisasi ALARA (dosis serendah mungkin yang wajar dicapai), dan limitasi dosis. Mengurangi paparan dengan waktu singkat, jarak jauh (hukum kuadrat terbalik: intensitas berbanding terbalik kuadrat jarak), dan perisai seperti apron timbal. Dosimeter personal memantau dosis petugas. Efek deterministik berambang dan keparahannya naik dengan dosis; efek stokastik (kanker, genetik) tanpa ambang, probabilitasnya naik dengan dosis. Jaringan paling radiosensitif: sumsum tulang, gonad, limfoid. Izin pemanfaatan radiasi pengion dari BAPETEN; petugas proteksi radiasi mengawasi keselamatan radiasi instalasi. Pemeriksaan ibu hamil dan anak memerlukan justifikasi ketat.",
        points: ["Justifikasi, ALARA, limitasi.", "Waktu, jarak, perisai.", "SKKNI Kepmenaker 237/2020."],
        sync: "Soal tryout menanyakan proteksi radiasi, dosimetri, dan etika profesi.",
        examples: [{ question: "Prinsip ALARA berarti dosis radiasi harus …", options: ["Setinggi mungkin", "Serendah mungkin yang dapat dicapai secara wajar", "Tanpa batas", "Tanpa justifikasi"], answerIndex: 1, explanation: "As Low As Reasonably Achievable." }],
      },
      {
        heading: "Manajemen, mutu, QA/QC radiologi",
        body: "Manajemen radiologi meliputi perencanaan pelayanan, SDM, mutu, dan keselamatan radiasi; manajemen logistik mengatur perencanaan, pengadaan, penyimpanan, dan pengendalian film, kontras, dan bahan habis pakai. Manajemen mutu bertujuan gambar diagnostik optimal dengan dosis serendah mungkin. QA adalah program menyeluruh jaminan mutu pelayanan; QC adalah pengujian teknis berkala peralatan. Uji kesesuaian pesawat sinar-X oleh lembaga berwenang/BAPETEN. Pengulangan foto (repeat) diminimalkan karena menambah dosis dan biaya; repeat analysis bagian QA. Faktor eksposi: kV menentukan penetrasi dan kontras (kV naik, kontras turun), mAs menentukan kuantitas/densitas. Kolimasi membatasi lapangan dan mengurangi hamburan; grid menyerap radiasi hambur dan meningkatkan kontras. OID besar menyebabkan magnifikasi dan ketidaktajaman. CR memakai imaging plate, DR detektor flat panel; PACS menyimpan dan mendistribusikan gambar digital berstandar DICOM.",
        points: ["QA program mutu, QC uji teknis alat.", "kV penetrasi/kontras, mAs kuantitas.", "PACS dan DICOM gambar digital."],
        sync: "Soal tryout menguji manajemen mutu, faktor eksposi, dan radiografi digital.",
      },
      {
        heading: "Pemeriksaan radiografi",
        body: "Toraks PA pasien berdiri menghadap reseptor mengurangi magnifikasi jantung; AP untuk pasien tidak mampu berdiri. Inspirasi cukup terlihat 9–10 iga posterior di atas diafragma. Abdomen polos supine menilai distribusi gas dan bayangan radiopak; erect menilai udara bebas bawah diafragma dan air-fluid level; lateral dekubitus bila pasien tidak mampu berdiri. Waters menilai sinus maksilaris, Caldwell sinus frontalis-etmoidalis, foto sinus tegak untuk air-fluid level. Ankle mortise: AP rotasi internal 15–20 derajat. Fraktur minimal dua proyeksi tegak lurus. Mammografi memeriksa payudara dosis rendah; kompresi mengurangi ketebalan, dosis, dan hamburan. Fluoroskopi pencitraan real-time; barium meal menilai esofagus-lambung-duodenum, barium enema usus besar, IVP saluran kemih, HSG rahim dan tuba, angiografi pembuluh darah. MRI tanpa radiasi pengion, USG gelombang suara frekuensi tinggi, DEXA mengukur kepadatan mineral tulang.",
        points: ["Toraks PA kurangi magnifikasi jantung.", "Waters sinus maksilaris.", "Fraktur dua proyeksi tegak lurus."],
        sync: "Soal tryout berbentuk posisi dan indikasi pemeriksaan radiografi.",
      },
      {
        heading: "Pemeriksaan CT scan dan kontras",
        body: "CT menghasilkan irisan aksial dengan rekonstruksi komputer; satuan Hounsfield air 0 HU, udara -1000 HU. Window width/level mengatur kontras dan kecerahan tampilan. CT kepala tanpa kontras untuk trauma dan stroke akut menyingkirkan perdarahan. Kontras iodin intravena meningkatkan visualisasi organ dan pembuluh darah; sebelum pemberian tanyakan riwayat alergi kontras, fungsi ginjal, dan metformin sesuai kebijakan. Anafilaksis kontras ditangani adrenalin IM dan panggil tim emergensi. Pitch adalah perbandingan gerakan meja per rotasi terhadap lebar berkas. Rekonstruksi multiplanar menghasilkan tampilan koronal dan sagital dari data aksial. Artefak gerak dikurangi instruksi tahan napas dan scan cepat. Low-dose CT toraks untuk skrining kanker paru kelompok risiko tinggi.",
        points: ["HU air 0, udara -1000.", "Skrining alergi/ginjal sebelum kontras.", "Anafilaksis: adrenalin IM."],
        sync: "Soal tryout menguji prinsip CT, windowing, dan keamanan kontras.",
      },
    ],
  },
  {
    id: "skb-asisten-apoteker",
    track: "skb",
    title: "SKB Asisten Apoteker Terampil",
    subtitle: "SKB · Kesehatan · B/5457/2024 no. 40",
    info: INFO("72 kursi di 6 instansi · syarat D-III Farmasi + STR aktif"),
    intro:
      "Materi pokok Asisten Apoteker Terampil (B/5457/2024 no. 40): Kemampuan Umum meliputi pekerjaan produksi sediaan farmasi (menimbang, mengemas, menyimpan mengacu CPOB dan CPKB), konsep/teknik/metode/tata cara penyusunan rencana praktik kefarmasian, dan konsep/teknik/metode/tata cara pelayanan farmasi klinik. Kemampuan Khusus meliputi kegiatan pelayanan farmasi klinik, penyampaian informasi sediaan farmasi dan alat kesehatan yang tepat akurat terkini relevan, konsep/teknik/metode/tata cara pelayanan farmasi klinik, serta kegiatan dan konsep pengelolaan sediaan farmasi, alat kesehatan, dan BMHP sesuai pedoman. Formasi 72 kursi di 6 instansi (Kemenimipas 42, Kejaksaan 22, Kemenhut 3, Kemenkes 2, Kemendikdasmen 2, Kemlu 1); syarat D-III Farmasi dan STR aktif. Jumlah soal SKB farmasi (80 atau 100) belum terverifikasi resmi — paket ini dibangun 100 soal dan jumlahnya dapat diubah admin 80/100. PP 51/2009 tentang Pekerjaan Kefarmasian sudah dicabut PP 28/2024 dan tidak dipakai sebagai rujukan berlaku. " +
      SUMBER,
    tips: [
      "Kuasai CPOB/CPKB: menimbang terkalibrasi, label bets, pengemasan, penyimpanan suhu terkendali.",
      "Hafalkan FEFO vs FIFO, obat LASA, high-alert, dan golongan obat (bebas hijau, bebas terbatas biru, keras merah K).",
      "Latih hitungan dosis anak mg/kgBB dan konversi kadar sirup mg/5 mL ke volume minum.",
      "Ingat standar pelayanan: RS Permenkes 72/2016, apotek 73/2016, Puskesmas 74/2016 jo. 26/2020.",
    ],
    topics: [
      "Umum: Produksi Sediaan Farmasi — Menimbang, Mengemas, Menyimpan (CPOB & CPKB)",
      "Umum: Penyusunan Rencana Praktik Kefarmasian",
      "Umum: Konsep dan Tata Cara Pelayanan Farmasi Klinik",
      "Khusus: Kegiatan Pelayanan Farmasi Klinik",
      "Khusus: Penyampaian Informasi Sediaan Farmasi dan Alat Kesehatan",
      "Khusus: Pengelolaan Sediaan Farmasi, Alkes, dan BMHP",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Asisten Apoteker Terampil berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 40, plus paket gratis 24 soal. Jumlah soal dapat diubah admin 80/100.",
    sections: [
      {
        heading: "Produksi sediaan farmasi: CPOB dan CPKB",
        body: "CPOB (Cara Pembuatan Obat yang Baik) dan CPKB (Cara Pembuatan Kosmetika yang Baik) menjamin mutu produk konsisten melalui prosedur tertulis, personel terlatih, dan dokumentasi batch. Menimbang memakai timbangan terkalibrasi sesuai ketelitian; bahan yang ditimbang diberi label nama, jumlah, nomor bets, tanggal, dan petugas. Nomor bets berguna untuk penelusuran bila ada keluhan atau penarikan kembali. Pengemasan melindungi produk dan memberi informasi identitas serta cara pakai; tanggal kedaluwarsa batas produk memenuhi mutu bila disimpan sesuai ketentuan. Penyimpanan memperhatikan suhu, kelembapan, cahaya, dan keamanan: lemari es 2–8 °C untuk produk rantai dingin, suhu ruang terkendali 15–25 °C. Vaksin sensitif beku rusak bila membeku.",
        points: ["CPOB obat, CPKB kosmetika.", "Timbangan terkalibrasi, label bets.", "Cold chain 2–8 °C."],
        sync: "Soal tryout menanyakan CPOB/CPKB, penimbangan, pengemasan, dan penyimpanan.",
        examples: [{ question: "FEFO berarti obat yang dikeluarkan lebih dulu adalah yang …", options: ["Datang lebih dulu", "Kedaluwarsa lebih dulu", "Lebih mahal", "Lebih besar kemasannya"], answerIndex: 1, explanation: "First Expired First Out." }],
      },
      {
        heading: "Rencana praktik dan pengelolaan sediaan farmasi",
        body: "UU 17/2023 payung kesehatan; PP 28/2024 peraturan pelaksana bidang kefarmasian dan mencabut PP 51/2009. Sediaan farmasi meliputi obat, bahan obat, obat bahan alam, dan kosmetika. Pengelolaan meliputi perencanaan (metode konsumsi, epidemiologi, kombinasi; lead time dan buffer stock), pengadaan, penerimaan (periksa nama, jumlah, bets, kedaluwarsa, kondisi kemasan terhadap faktur), penyimpanan (FEFO/FIFO, LASA tidak berdekatan dengan penandaan khusus, high-alert seperti insulin/heparin/KCl pekat, narkotika-psikotropika di lemari khusus terkunci), pendistribusian, pemusnahan obat rusak/kedaluwarsa dengan berita acara, pengendalian (kartu stok, stok opname), serta pencatatan dan pelaporan. BMHP adalah bahan medis habis pakai seperti kasa, kapas, sarung tangan, spuit sekali pakai.",
        points: ["PP 28/2024 mencabut PP 51/2009.", "LASA tidak berdekatan, tanda khusus.", "Kartu stok dan stok opname."],
        sync: "Soal tryout menguji siklus pengelolaan, FEFO/FIFO, dan pengendalian stok.",
      },
      {
        heading: "Pelayanan farmasi klinik",
        body: "Pelayanan farmasi klinik meliputi pengkajian resep (administratif, farmasetik, klinis), dispensing (penyiapan dan penyerahan obat disertai informasi), Pelayanan Informasi Obat (PIO), konseling, Pemantauan Terapi Obat (PTO), Monitoring Efek Samping Obat (MESO), dan rekonsiliasi obat. Resep tidak jelas harus dikonfirmasi ke dokter/apoteker, jangan menebak. Etiket memuat nama pasien, nama obat, aturan pakai, tanggal, dan nama apotek; etiket putih obat dalam, biru obat luar. Penggunaan obat rasional: tepat indikasi, obat, dosis, pasien, dan waspada efek samping. Golongan obat: bebas lingkaran hijau, bebas terbatas biru, keras lingkaran merah huruf K (penyerahan berdasarkan resep dengan pengecualian tertentu menurut PP 28/2024), narkotika palang merah. Standar pelayanan kefarmasian: RS Permenkes 72/2016, apotek 73/2016, Puskesmas 74/2016 jo. 26/2020 (pelayanan terbatas oleh tenaga teknis kefarmasian di bawah pengawasan apoteker yang ditunjuk bila Puskesmas belum punya apoteker).",
        points: ["Pengkajian resep 3 aspek.", "Etiket putih dalam, biru luar.", "72/2016 RS, 73/2016 apotek, 74/2016 Puskesmas."],
        sync: "Soal tryout berbentuk kasus resep, dispensing, dan konseling.",
      },
      {
        heading: "Perhitungan farmasi dan informasi obat/alkes",
        body: "Perhitungan dosis anak berdasarkan berat badan: dosis mg/kgBB/hari dikali berat badan, lalu dibagi jumlah pemberian. Konversi kadar sirup: volume sekali minum = dosis yang diminta dibagi kadar per volume; contoh sirup 125 mg/5 mL, dosis 250 mg berarti 10 mL. Konversi satuan: 1 gram = 1000 mg, 1 mg = 1000 mikrogram; larutan 1% berarti 1 gram dalam 100 mL; pengenceran memakai V1C1 = V2C2. Antibiotik diminum sampai habis sesuai resep. Informasi sediaan farmasi dan alat kesehatan disampaikan tepat, akurat, terkini, relevan, dan mudah dipahami, disesuaikan pasien (huruf besar/piktogram untuk lansia atau yang tidak bisa membaca). Swamedikasi hanya untuk keluhan ringan dengan obat bebas/bebas terbatas; tanda bahaya harus dirujuk.",
        points: ["Dosis anak mg/kgBB.", "Sirup 125 mg/5 mL, dosis 250 mg = 10 mL.", "1 g = 1000 mg; 1% = 1 g/100 mL."],
        sync: "Soal tryout memuat hitungan dosis, konversi, dan komunikasi informasi obat.",
      },
    ],
  },
  {
    id: "skb-pranata-lab",
    track: "skb",
    title: "SKB Pranata Laboratorium Kesehatan Ahli Pertama",
    subtitle: "SKB · Kesehatan · B/5457/2024 no. 407",
    info: INFO("Bagian dari 13.362 formasi tenaga kesehatan — rincian per jabatan lihat daftar formasi SSCASN"),
    intro:
      "Materi pokok Pranata Laboratorium Kesehatan Ahli Pertama (B/5457/2024 no. 407): Kompetensi Generik meliputi pengambilan, penanganan, pengiriman, dan penyimpanan spesimen laboratorium kesehatan; audit mutu internal (IQC) dan verifikasi pengendalian mutu internal laboratorium; quality management laboratorium; serta sistem pelayanan laboratorium. Kompetensi Spesifik meliputi pemeriksaan darah lengkap dan hemostasis; urinalisis, pemeriksaan feses lengkap, pemeriksaan kimia darah, dan cairan tubuh; pemeriksaan imunologi dasar; pemeriksaan mikroskopik preparat, BTA, malaria, protozoa, helmintologi, dan mikologi; pemeriksaan sito-histoteknologi; serta diagnostik molekuler. Metode SKB tenaga kesehatan Kemenkes: CAT BKN 100%. " +
      SUMBER,
    tips: [
      "Kuasai fase pra-analitik, analitik, pasca-analitik dan antikoagulan tiap tabung.",
      "Hafalkan nilai normal Hb, leukosit, trombosit, pH darah, dan nilai kritis.",
      "Latih IQC: bahan kontrol, grafik Levey-Jennings, aturan Westgard, dan PME/EQA.",
      "Ingat pewarnaan Gram, Ziehl-Neelsen untuk BTA, dan Giemsa untuk malaria.",
    ],
    topics: [
      "Generik: Pengambilan, Penanganan, Pengiriman, Penyimpanan Spesimen",
      "Generik: Audit Mutu Internal (IQC) dan Verifikasi Pengendalian Mutu",
      "Generik: Quality Management Laboratorium",
      "Generik: Sistem Pelayanan Laboratorium",
      "Spesifik: Darah Lengkap dan Hemostasis",
      "Spesifik: Urinalisis, Feses Lengkap, Kimia Darah, Cairan Tubuh",
      "Spesifik: Imunologi Dasar",
      "Spesifik: Mikroskopik BTA, Malaria, Protozoa, Helmintologi, Mikologi",
      "Spesifik: Sito-Histoteknologi",
      "Spesifik: Diagnostik Molekuler",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Pranata Laboratorium Kesehatan berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 407, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Spesimen: pengambilan sampai penyimpanan",
        body: "Fase pemeriksaan laboratorium: pra-analitik (persiapan pasien, pengambilan, penanganan, pengiriman, penyimpanan spesimen), analitik (pemeriksaan), dan pasca-analitik (validasi, pelaporan, arsip). Identifikasi pasien minimal dua identitas dicocokkan formulir; label spesimen memuat nama, nomor rekam medis, tanggal/jam, dan jenis spesimen. Antikoagulan: EDTA untuk darah lengkap, sitrat untuk koagulasi PT/APTT, natrium fluorida untuk glukosa (menghambat glikolisis), heparin untuk gas darah. Hemolisis menyebabkan kalium dan LDH meningkat palsu. Gula puasa perlu puasa 8–10 jam; tourniquet tidak lebih dari 1 menit. Urin urinalisis sebaiknya pancar tengah segar; dahak BTA yang baik kental purulen bukan air liur. Pengiriman spesimen infeksius memakai kemasan tiga lapis berlabel dengan suhu dan dokumen sesuai ketentuan.",
        points: ["EDTA hematologi, sitrat koagulasi, fluorida glukosa.", "Hemolisis: kalium naik palsu.", "Label lengkap cegah tertukar."],
        sync: "Soal tryout menanyakan fase pemeriksaan, tabung antikoagulan, dan kualitas spesimen.",
        examples: [{ question: "Antikoagulan untuk pemeriksaan koagulasi PT/APTT adalah …", options: ["EDTA", "Sitrat", "Heparin", "Fluorida"], answerIndex: 1, explanation: "Tabung sitrat untuk koagulasi." }],
      },
      {
        heading: "Mutu laboratorium: IQC, verifikasi, dan quality management",
        body: "Kontrol mutu internal (IQC) memantau ketepatan dan ketelitian pemeriksaan harian dengan bahan kontrol yang dijalankan setiap hari/shift; hasilnya dipantau grafik Levey-Jennings dan dinilai aturan Westgard. Bila kontrol out of control, pemeriksaan pasien ditunda sampai penyebab diperbaiki dan kontrol kembali baik. Verifikasi pengendalian mutu internal memastikan bahan, prosedur, dan hasil sesuai standar sebelum pelayanan. Pemantapan mutu eksternal (PME/EQA) membandingkan kinerja antar laboratorium. Kalibrasi memastikan hasil pengukuran akurat tertelusur standar. Quality management meliputi organisasi, dokumen (panduan mutu, SOP, instruksi kerja, formulir), proses, mutu, keselamatan, dan perbaikan berkelanjutan. Nilai kritis (misalnya kalium sangat tinggi) segera dilaporkan ke dokter/perawat dan didokumentasikan. Reagen kedaluwarsa tidak boleh dipakai pasien; penyimpanan reagen mengikuti kit insert.",
        points: ["Levey-Jennings + Westgard untuk IQC.", "QC gagal: tunda hasil pasien.", "Nilai kritis segera dilaporkan."],
        sync: "Soal tryout menguji IQC, PME, kalibrasi, dan keselamatan laboratorium.",
      },
      {
        heading: "Hematologi, hemostasis, kimia darah, dan cairan tubuh",
        body: "Darah lengkap meliputi Hb, hematokrit, eritrosit, leukosit, trombosit, dan indeks eritrosit. Hb normal laki-laki 13–17 g/dL, perempuan 12–16 g/dL; leukosit 4.000–11.000/µL; trombosit 150.000–400.000/µL. MCV rendah anemia mikrositik (defisiensi besi), MCV tinggi makrositik (defisiensi B12/folat). Neutrofilia mengarah infeksi bakterial, eosinofilia parasit/alergi. PT menilai jalur ekstrinsik, APTT intrinsik; INR memantau warfarin. Golongan darah ABO dari antigen A/B eritrosit, Rh positif memiliki antigen D; crossmatch memastikan kecocokan donor-resipien. Urinalisis fisik-kimia-mikroskopik: proteinuria gangguan ginjal/preeklamsia, nitrit positif infeksi saluran kemih. Kimia darah: ureum-kreatinin fungsi ginjal, SGOT/SGPT kerusakan hati, HbA1c rata-rata gula 2–3 bulan, kalium sangat tinggi berisiko aritmia fatal. Gas darah pH normal 7,35–7,45. LCS normal jernih; keruh neutrofil dominan meningitis bakterial.",
        points: ["Hb L 13–17, P 12–16 g/dL.", "INR memantau warfarin.", "pH darah 7,35–7,45."],
        sync: "Soal tryout berbentuk interpretasi hasil hematologi dan kimia darah.",
      },
      {
        heading: "Imunologi, mikroskopik, sito-histoteknologi, molekuler",
        body: "Imunologi dasar: HBsAg positif infeksi hepatitis B, anti-HBs kekebalan; skrining HIV reaktif dikonfirmasi sesuai algoritma nasional; VDRL/TPHA untuk sifilis. Pewarnaan Gram membedakan bakteri Gram positif ungu dan Gram negatif merah; Ziehl-Neelsen untuk bakteri tahan asam penyebab TB; tes cepat molekuler TB mendeteksi DNA Mycobacterium tuberculosis dan resistensi rifampisin. Malaria diperiksa sediaan darah tebal-tipis pewarnaan Giemsa; Plasmodium falciparum dapat menyebabkan malaria berat. Telur cacing Ascaris pada feses, Entamoeba histolytica menyebabkan disentri ameba, KOH melihat hifa/spora jamur. Kultur darah diambil aseptik sebelum antibiotik bila memungkinkan; antibiogram menentukan kepekaan bakteri. Sito-histoteknologi membuat dan mewarnai sediaan sitologi serta jaringan histopatologi. PCR mengamplifikasi DNA/RNA target untuk dideteksi.",
        points: ["Gram ungu positif, merah negatif.", "BTA Ziehl-Neelsen, malaria Giemsa.", "PCR amplifikasi DNA/RNA."],
        sync: "Soal tryout menguji serologi, parasitologi, mikologi, dan molekuler.",
      },
    ],
  },
  {
    id: "skb-penata-anestesi",
    track: "skb",
    title: "SKB Penata Anestesi Ahli Pertama",
    subtitle: "SKB · Kesehatan · B/5457/2024 no. 201",
    info: INFO("Bagian dari 13.362 formasi tenaga kesehatan — rincian per jabatan lihat daftar formasi SSCASN"),
    intro:
      "Materi pokok Penata Anestesi Ahli Pertama (B/5457/2024 no. 201): Kemampuan Umum meliputi peraturan tentang etik legal dan keselamatan pasien, pengembangan diri dan profesionalisme, komunikasi efektif, serta landasan ilmu biomedik, anestesiologi, dan instrumentasi. Kemampuan Khusus meliputi peraturan terkait asuhan kepenataan pra, intra, dan pasca anestesi; tatalaksana obat, gas, mesin, dan peralatan anestesi dalam asuhan kepenataan pra, intra, pasca anestesi; serta asuhan kepenataan anestesi pada kegawatdaruratan dan bencana. Metode SKB tenaga kesehatan Kemenkes: CAT BKN 100%. " +
      SUMBER,
    tips: [
      "Kuasai surgical safety checklist: sign in, time out, sign out.",
      "Hafalkan golongan obat anestesi dan antagonisnya: nalokson, flumazenil, neostigmin/sugammadeks.",
      "Latih asuhan pra-intra-pasca anestesi, kriteria ekstubasi, dan skor Aldrete.",
      "Ingat hipertermia maligna (dantrolen) dan anafilaksis (adrenalin).",
    ],
    topics: [
      "Umum: Etik Legal dan Keselamatan Pasien",
      "Umum: Pengembangan Diri dan Profesionalisme",
      "Umum: Komunikasi Efektif",
      "Umum: Landasan Ilmu Biomedik, Anestesiologi, dan Instrumentasi",
      "Khusus: Asuhan Kepenataan Pra, Intra, Pasca Anestesi",
      "Khusus: Tatalaksana Obat, Gas, Mesin, dan Peralatan Anestesi",
      "Khusus: Asuhan Kepenataan Anestesi pada Kegawatdaruratan dan Bencana",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Penata Anestesi Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 201, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Etik, keselamatan, komunikasi, dan biomedik anestesi",
        body: "Penata anestesi bekerja sesuai kewenangan dan standar profesi di bawah tanggung jawab dokter anestesi. Keselamatan pasien kamar operasi: identifikasi pasien, surgical safety checklist WHO (sign in sebelum induksi, time out sebelum insisi verifikasi pasien-lokasi-prosedur, sign out sebelum pasien meninggalkan kamar operasi hitung kasa/alat dan spesimen), serta pemantauan tanda vital. Informed consent anestesi menjelaskan teknik, risiko, manfaat, dan alternatif. Komunikasi closed-loop: perintah diulang dan dikonfirmasi; SBAR untuk serah terima. Landasan biomedik: jalan napas atas hidung-mulut-faring-laring, diafragma otot napas utama, pertukaran gas di alveolus, SpO2 normal 95–100%, EtCO2 normal 35–45 mmHg, tekanan darah dipengaruhi curah jantung dan resistensi vaskular. Klasifikasi ASA menilai status fisik pra-anestesi; ASA I sehat normal.",
        points: ["Sign in, time out, sign out.", "EtCO2 35–45 mmHg.", "Closed-loop communication."],
        sync: "Soal tryout menanyakan checklist, komunikasi, dan fisiologi anestesi.",
        examples: [{ question: "Time out pada surgical safety checklist dilakukan …", options: ["Sebelum induksi", "Sebelum insisi", "Setelah operasi", "Saat pasien pulang"], answerIndex: 1, explanation: "Time out sebelum insisi verifikasi pasien, lokasi, prosedur." }],
      },
      {
        heading: "Obat, gas, mesin, dan peralatan anestesi",
        body: "Obat inhalasi: sevofluran, isofluran; intravena: propofol, ketamin, etomidat; opioid fentanil/morfin (antagonis nalokson); pelumpuh otot rokuronium/atrakurium dan suksinilkolin depolarisasi singkat (reversal neostigmin atau sugammadeks); benzodiazepin antagonis flumazenil. Spinal menyuntikkan anestesi lokal ke ruang subaraknoid, epidural ke ruang epidural; komplikasi spinal hipotensi dan nyeri kepala pasca pungsi dura. Mesin anestesi mengalirkan gas medis dan uap inhalasi terkontrol; vaporizer mengubah cairan volatil menjadi uap terukur; soda lime menyerap CO2 dan jenuh ditandai perubahan warna serta EtCO2 inspirasi naik. N2O anestesi lemah analgesik; hipoksia difusi dicegah oksigen 100% beberapa menit setelah N2O dihentikan. Laringoskop visualisasi glotis, ETT ke trakea dikonfirmasi kapnografi, LMA di hipofaring di atas glotis. Spuit obat wajib label nama dan konsentrasi.",
        points: ["Nalokson opioid, flumazenil benzodiazepin.", "Soda lime menyerap CO2.", "Konfirmasi ETT dengan kapnografi."],
        sync: "Soal tryout menguji farmakologi, gas, mesin, dan alat jalan napas.",
      },
      {
        heading: "Asuhan pra, intra, dan pasca anestesi",
        body: "Pra-anestesi: kunjungan, penilaian jalan napas (Mallampati, jarak tiromental, mobilitas leher; Mallampati IV hanya palatum durum terlihat), puasa padat 6–8 jam dan cairan jernih sampai 2 jam untuk mencegah aspirasi, persiapan mesin-oksigen-suction-alat jalan napas-monitor-obat emergensi (adrenalin, atropin, efedrin/fenilefrin). Preoksigenasi mengisi cadangan oksigen paru. Intra-anestesi: induksi, pemeliharaan kedalaman-analgesia-relaksasi-hemodinamik, emergence pemulihan sadar. Ekstubasi bila sadar, napas adekuat, refleks jalan napas kembali, hemodinamik stabil. Komplikasi: laringospasme, bronkospasme, aspirasi (RSI pada risiko tinggi), hipotensi, bradikardia, hipertermia maligna dipicu volatil/suksinilkolin diobati dantrolen, anafilaksis diobati adrenalin. Pasca-anestesi di PACU pantau jalan napas, napas, sirkulasi, kesadaran, nyeri, mual muntah; skor Aldrete menilai kesiapan keluar ruang pemulihan; analgesia multimodal mengurangi opioid; cegah hipotermia dan cedera posisi.",
        points: ["Puasa padat 6–8 jam, cairan jernih 2 jam.", "Ekstubasi: sadar, napas adekuat, refleks kembali.", "Hipertermia maligna: dantrolen."],
        sync: "Soal tryout berbentuk kasus pra-intra-pasca anestesi dan komplikasi.",
      },
      {
        heading: "Kegawatdaruratan dan bencana",
        body: "Anestesi kegawatdaruratan memperhatikan ABC dan stabilisasi, lambung dianggap penuh (risiko aspirasi), akses intravena besar untuk resusitasi cairan dan transfusi cepat. Transfusi masif waspada hipotermia, hipokalsemia, hiperkalemia, dan koagulopati. Anestesi anak: dosis berdasarkan berat badan, jalan napas kecil, risiko hipotermia. Anestesi obstetri: risiko aspirasi, penekanan vena cava oleh uterus dikurangi posisi miring kiri (left uterine displacement), keselamatan janin; spinal untuk seksio sesarea membuat ibu sadar tanpa instrumentasi jalan napas. Blok perifer memberi anestesi/analgesia area tertentu; toksisitas anestesi lokal sistemik ditandai kesemutan mulut, tinitus, kejang, aritmia. Pada bencana, triase memprioritaskan korban: merah gawat darurat segera, kuning dapat menunggu, hijau luka ringan, hitam meninggal.",
        points: ["Emergensi: ABC, lambung penuh.", "Triase merah segera, hijau ringan, hitam meninggal.", "Ibu hamil miring kiri cegah aortocaval compression."],
        sync: "Soal tryout menguji anestesi emergensi, obstetri, anak, dan triase bencana.",
      },
    ],
  },
  {
    id: "skb-teknisi-elektromedis",
    track: "skb",
    title: "SKB Teknisi Elektromedis Ahli Pertama",
    subtitle: "SKB · Kesehatan · B/5457/2024 no. 434",
    info: INFO("Bagian dari 13.362 formasi tenaga kesehatan — rincian per jabatan lihat daftar formasi SSCASN"),
    intro:
      "Materi pokok Teknisi Elektromedis Ahli Pertama (B/5457/2024 no. 434): Kemampuan Umum meliputi identifikasi regulasi pengelolaan alat elektromedik, pengembangan karir elektromedis, jabatan fungsional elektromedis, kebijakan pelayanan elektromedik, tata cara menjadi pejabat fungsional elektromedis, pelayanan kegiatan kalibrasi alat kesehatan, dasar alur dan proses pelayanan elektromedis, dasar area kompetensi dan kode etik elektromedis, serta pelayanan kegiatan pemeliharaan alat kesehatan. Kemampuan Khusus meliputi pemeliharaan, perbaikan, pengujian/kalibrasi, pengkajian teknis, serta instalasi alat elektromedik dan alat ukur standar. Metode SKB tenaga kesehatan Kemenkes: CAT BKN 100%. " +
      SUMBER,
    tips: [
      "Bedakan pemeliharaan preventif terjadwal dan korektif setelah kerusakan.",
      "Kuasai keselamatan listrik: arus bocor, grounding, kelas proteksi, applied part tipe CF.",
      "Latih pengujian/kalibrasi: defibrillator, infusion pump, ventilator, NIBP, keselamatan listrik.",
      "Ingat ketertelusuran alat ukur standar dan kriteria alat laik/tidak laik pakai.",
    ],
    topics: [
      "Umum: Regulasi Pengelolaan Alat Elektromedik",
      "Umum: Jabatan Fungsional dan Pengembangan Karir Elektromedis",
      "Umum: Kebijakan dan Alur Pelayanan Elektromedik",
      "Umum: Pelayanan Kalibrasi Alat Kesehatan",
      "Umum: Area Kompetensi dan Kode Etik Elektromedis",
      "Umum: Pelayanan Pemeliharaan Alat Kesehatan",
      "Khusus: Pemeliharaan dan Perbaikan Alat Elektromedik",
      "Khusus: Pengujian dan Kalibrasi",
      "Khusus: Pengkajian Teknis",
      "Khusus: Instalasi Alat Elektromedik dan Alat Ukur Standar",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Teknisi Elektromedis Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 434, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Regulasi, jabatan fungsional, dan alur pelayanan elektromedis",
        body: "Pengelolaan alat elektromedik menjamin keamanan, mutu, dan manfaat alat bagi pasien dan petugas; alat kesehatan yang beredar harus memiliki izin edar Kementerian Kesehatan, pesawat sinar-X memerlukan izin pemanfaatan BAPETEN dan uji kesesuaian. Teknisi elektromedis mengelola pelayanan elektromedis: pemeliharaan, perbaikan, pengujian/kalibrasi, pengkajian teknis, dan instalasi. Pengembangan karir melalui pendidikan, pelatihan, sertifikasi kompetensi, dan angka kredit jabatan fungsional. Kode etik mengutamakan keselamatan pasien dan kejujuran pengujian; memalsukan hasil kalibrasi dilarang. Alur pelayanan: permintaan/keluhan unit pengguna, identifikasi masalah, tindakan, pengujian, serah terima, dan dokumentasi pada kartu riwayat alat/logbook. Inventarisasi mengetahui jumlah, kondisi, lokasi, dan usia alat. Alat tidak laik diberi tanda, dipisahkan/ditarik dari pelayanan, diperbaiki atau dihapuskan sesuai prosedur aset.",
        points: ["Izin edar Kemenkes; sinar-X izin BAPETEN.", "Alat tidak laik ditarik dari pelayanan.", "Dokumentasi riwayat alat."],
        sync: "Soal tryout menanyakan regulasi, etika, dan alur pelayanan elektromedis.",
        examples: [{ question: "Pemeliharaan preventif alat kesehatan dilakukan …", options: ["Setelah rusak total", "Terjadwal berkala sebelum alat rusak", "Hanya bila ada keluhan", "Tanpa jadwal"], answerIndex: 1, explanation: "Preventif terjadwal sebelum kerusakan." }],
      },
      {
        heading: "Pemeliharaan dan perbaikan alat",
        body: "Pemeliharaan preventif terjadwal berkala sebelum rusak; korektif perbaikan setelah kerusakan/ketidaksesuaian. PM patient monitor meliputi pembersihan, pemeriksaan kabel/elektroda, uji alarm, dan uji fungsi parameter; alarm tidak boleh dimatikan permanen tanpa pemantauan pengganti. Perbaikan dimulai identifikasi gejala, pemeriksaan visual, pengukuran, dan analisis rangkaian sesuai service manual. Suku cadang pengganti sesuai spesifikasi dan diuji kembali keamanan serta kinerjanya; setelah perbaikan alat diuji fungsi dan keselamatan sebelum diserahkan ke pengguna. Baterai alat portabel diperiksa kapasitasnya. Firmware diperbarui sesuai rekomendasi pabrikan dengan dokumentasi dan uji ulang; alat terhubung jaringan perlu keamanan siber dan perlindungan data pasien. Downtime alat kritis diminimalkan; MTBF indikator keandalan alat.",
        points: ["Preventif terjadwal, korektif setelah rusak.", "Uji fungsi/keselamatan pascaperbaikan.", "Alarm tidak dimatikan permanen."],
        sync: "Soal tryout berbentuk kasus pemeliharaan, troubleshooting, dan perbaikan.",
      },
      {
        heading: "Pengujian dan kalibrasi",
        body: "Kalibrasi memastikan hasil pengukuran/pengeluaran alat akurat sesuai standar; pengujian memastikan keamanan dan kinerja. Alat ukur standar harus tertelusur ke standar nasional/internasional melalui rantai kalibrasi terdokumentasi dan terkalibrasi berkala; ketidakpastian pengukuran menilai keandalan hasil. Hasil laik bila penyimpangan dalam batas toleransi; label kalibrasi memuat tanggal kalibrasi, berikutnya, dan hasil laik/tidak laik; sertifikat memuat identitas alat, hasil, ketidakpastian, tanggal, dan petugas/lembaga. Contoh uji: NIBP dengan manometer acuan, defibrillator energi keluaran dalam joule dan sinkronisasi, infusion pump keakuratan laju aliran/volume dan alarm oklusi, ventilator volume tidal-frekuensi-tekanan-FiO2-alarm dengan test lung, sensor oksigen dengan gas acuan. Keselamatan listrik diuji electrical safety analyzer: resistansi pembumian, arus bocor, isolasi. Simulator pasien menguji monitor/EKG; multimeter mengukur tegangan-arus-resistansi; luxmeter intensitas pencahayaan.",
        points: ["Ketertelusuran alat ukur standar.", "Laik bila dalam toleransi.", "Uji energi defibrillator, aliran pompa infus, ventilator."],
        sync: "Soal tryout menguji metode pengujian dan kalibrasi berbagai alat.",
      },
      {
        heading: "Pengkajian teknis, instalasi, dan keselamatan alat",
        body: "Pengkajian teknis alat baru meliputi kebutuhan klinis, spesifikasi, keamanan, kompatibilitas, dan biaya siklus hidup; spesifikasi disusun berdasarkan kebutuhan pelayanan dan standar, bukan promosi vendor. Penerimaan alat disertai uji fungsi, pelatihan pengguna, manual, dan garansi. Instalasi memperhatikan daya listrik, pembumian, ventilasi, ruang gerak, dan keamanan pengguna. Keselamatan listrik: arus bocor berlebihan menyebabkan sengatan; grounding mengalirkan arus gangguan ke tanah; applied part tipe CF kontak langsung jantung dengan batas arus bocor paling ketat. UPS memberi daya cadangan sesaat, genset diuji berkala untuk beban kritis. Kenali alat: defibrillator kejut fibrilasi ventrikel, pulse oximeter saturasi oksigen, EKG aktivitas listrik jantung, ventilator membantu pernapasan, ESU memotong/mengkoagulasi jaringan (plate netral menempel sempurna mencegah luka bakar), inkubator menjaga suhu-kelembapan bayi, fototerapi menurunkan bilirubin, hemodialisis menyaring darah, autoklaf sterilisasi uap bertekanan, MRI medan magnet, USG gelombang suara, CT sinar-X berputar.",
        points: ["Grounding cegah sengatan; tipe CF paling ketat.", "Acceptance test alat baru.", "Plate ESU menempel sempurna."],
        sync: "Soal tryout menguji pengkajian teknis, instalasi, dan fungsi alat elektromedik.",
      },
    ],
  },
];
