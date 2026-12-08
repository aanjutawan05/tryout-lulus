// Materi Belajar SKB Batch 8 — Pangan & Kelautan. Topik mengikuti
// materi pokok Surat MenPANRB B/5457/M.SM.01.00/2024 (laporan riset SKB
// formasi 2026-12-08 §12, §19 prioritas 10). Surat materi pokok SKB
// 2026 belum terbit per 8 Desember 2026. Metode SKB KKP/Kementan di
// luar format umum CAT BKN belum terverifikasi dari pengumuman resmi.
// Daftar topik terlihat semua pengunjung; isi materi mendalam hanya
// member Akses Semua.

import type { BelajarPage } from "./belajar";

const SUMBER =
  "Materi pokok: Surat MenPANRB B/5457/M.SM.01.00/2024. Surat materi pokok SKB 2026 belum terbit per 8 Desember 2026 — akan dicocokkan ulang bila sudah terbit. Metode SKB instansi (KKP/Kementan) di luar format umum CAT BKN (100 soal, 90 menit, KepmenPANRB 674/2026) belum terverifikasi dari pengumuman resmi — cek pengumuman instansi tujuan.";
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
const FORMASI_KKP = "Bagian dari 2.132 formasi Kementerian Kelautan dan Perikanan (KKP)";
const FORMASI_KEMENTAN = "Bagian dari 2.364 formasi Kementerian Pertanian (Kementan)";

export const SKB_BATCH8_BELAJAR_PAGES: BelajarPage[] = [
  {
    id: "skb-analis-akuakultur",
    track: "skb",
    title: "SKB Analis Akuakultur Ahli Pertama",
    subtitle: "SKB · Pangan & Kelautan · B/5457/2024 no. 4",
    info: INFO(FORMASI_KKP),
    intro:
      "Materi pokok Analis Akuakultur Ahli Pertama (B/5457/2024 no. 4): Kemampuan Umum pedoman tentang pembudidayaan ikan. Kemampuan Khusus meliputi pengelolaan sarana dan prasarana serta kawasan perikanan budidaya; pengelolaan dan pengembangan pembenihan ikan air tawar, air payau, dan laut; identifikasi, inventarisasi, dan analisis data proses produksi dan sertifikasi bidang perikanan budidaya; identifikasi, inventarisasi, dan analisis data pakan ikan; perlindungan pelaku utama sektor kelautan dan perikanan dan usaha perikanan; serta pengelolaan usaha perikanan budidaya. " +
      SUMBER,
    tips: [
      "Kuasai pedoman budidaya: CBIB/CPIB, kualitas air (DO, pH, amonia), padat tebar, FCR, dan biosekuriti.",
      "Bedakan pembenihan air tawar (lele, nila), air payau (nener bandeng, benur udang), dan laut (kerapu, kakap).",
      "Latih hitungan biomassa, ransum pakan dari persentase biomassa, dan analisis usaha (biaya, BEP).",
      "Pahami sertifikasi, ketertelusuran, asuransi perikanan, dan peran Pokdakan/koperasi bagi pelaku utama.",
    ],
    topics: [
      "Umum: Pedoman Pembudidayaan Ikan (CBIB/CPIB)",
      "Umum: Kualitas Air dan Daya Dukung Wadah",
      "Umum: Benih, Pakan, FCR, dan Pertumbuhan",
      "Khusus: Sarana, Prasarana, dan Kawasan Budidaya",
      "Khusus: Pembenihan Air Tawar, Payau, dan Laut",
      "Khusus: Data Produksi dan Sertifikasi Budidaya",
      "Khusus: Data dan Analisis Pakan Ikan",
      "Khusus: Perlindungan Pelaku Utama Perikanan",
      "Khusus: Pengelolaan Usaha Perikanan Budidaya",
      "Khusus: Perizinan, Lingkungan, dan Pemasaran",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Analis Akuakultur Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 4, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Pedoman pembudidayaan ikan",
        body: "Akuakultur adalah pembudidayaan organisme perairan dalam lingkungan terkendali. CBIB (Cara Budidaya Ikan yang Baik) dan CPIB (Cara Pembenihan Ikan yang Baik) menjadi pedoman keamanan, mutu, dan keberlanjutan. Parameter air dasar yang dipantau adalah oksigen terlarut (DO), pH sekitar 6,5–8,5 untuk air tawar, suhu, dan amonia dari sisa pakan serta kotoran. Padat tebar harus sesuai daya dukung wadah; FCR menunjukkan efisiensi pakan (semakin kecil semakin efisien). Benih baik berukuran seragam, aktif, dan sehat, diawali aklimatisasi dan karantina serta biosekuriti untuk mencegah penyakit.",
        points: ["CBIB untuk budidaya, CPIB untuk pembenihan.", "DO rendah membuat ikan stres hingga mati.", "FCR kecil berarti pakan efisien."],
        sync: "Soal tryout menguji CBIB/CPIB, kualitas air, padat tebar, dan FCR.",
        examples: [{ question: "FCR yang lebih kecil menunjukkan …", options: ["Penggunaan pakan lebih efisien", "Pakan lebih boros", "Ikan lebih lambat tumbuh", "Kualitas air lebih buruk"], answerIndex: 0, explanation: "FCR adalah pakan per satuan pertambahan bobot; semakin kecil semakin efisien." }],
      },
      {
        heading: "Sarana, prasarana, kawasan, dan pembenihan",
        body: "Sarana produksi meliputi benih, pakan, pupuk, dan obat-obatan; prasarana meliputi irigasi, jalan produksi, listrik, dan instalasi air. Kawasan budidaya terpadu mengatur zonasi, infrastruktur bersama, daya dukung, dan pengendalian limbah agar tidak mencemari perairan. Pembenihan air tawar memproduksi benih lele, nila, patin, gurami; air payau nener bandeng dan benur udang; laut kerapu, kakap putih, dan bawal bintang. Hatchery menangani induk, pemijahan, penetasan, pakan larva (rotifera/artemia), grading, dan pengemasan benih dengan oksigen.",
        points: ["Daya dukung kawasan membatasi beban budidaya.", "Grading menyeragamkan ukuran benih, mencegah kanibalisme.", "Limbah budidaya perlu diolah sebelum dibuang."],
        sync: "Soal tryout berbentuk kasus kawasan, hatchery, dan jenis benih per perairan.",
      },
      {
        heading: "Data produksi, sertifikasi, dan pakan",
        body: "Data proses produksi yang diinventarisasi meliputi padat tebar, jumlah pakan, mortalitas, biomassa (jumlah ikan × bobot rata-rata), survival rate, dan hasil panen untuk menilai efisiensi dan merencanakan siklus berikutnya. Sertifikasi CBIB/CPIB menjamin proses memenuhi standar keamanan dan mutu, didukung pencatatan dan ketertelusuran produk. Analisis pakan mencakup jenis, jumlah, kandungan nutrisi, dan FCR; ikan karnivora membutuhkan protein lebih tinggi. Pakan disimpan kering dan sejuk, pakan tengik/jamuran tidak diberikan, dan ransum harian ditentukan dari persentase biomassa.",
        points: ["Biomassa = jumlah ikan × bobot rata-rata.", "Ransum dari persentase biomassa dan tahap pertumbuhan.", "Residu antibiotik berbahaya bagi konsumen."],
        sync: "Soal tryout menguji hitungan biomassa, data produksi, dan mutu pakan.",
      },
      {
        heading: "Perlindungan pelaku utama dan pengelolaan usaha",
        body: "Pelaku utama sektor kelautan dan perikanan meliputi pembudidaya, nelayan, dan pengolah hasil perikanan. Perlindungan dapat berupa asuransi perikanan, akses pembiayaan, pendampingan, serta penguatan Pokdakan dan koperasi untuk sarana produksi dan pemasaran bersama. Pengelolaan usaha budidaya mencakup perencanaan produksi, pencatatan keuangan, analisis biaya-penerimaan-keuntungan dan titik impas (BEP), sortir ukuran saat panen, penanganan kesegaran, perizinan melalui OSS, dan dokumen lingkungan AMDAL/UKL-UPL sesuai skala usaha. Komponen biaya terbesar budidaya intensif umumnya pakan.",
        points: ["BEP: penerimaan sama dengan total biaya.", "Biaya variabel contohnya pakan dan benih.", "Perizinan berusaha melalui OSS."],
        sync: "Soal tryout menguji asuransi, Pokdakan, analisis usaha, dan pemasaran.",
      },
    ],
  },
  {
    id: "skb-teknisi-akuakultur",
    track: "skb",
    title: "SKB Teknisi Akuakultur Terampil",
    subtitle: "SKB · Pangan & Kelautan · B/5457/2024 no. 433",
    info: INFO(FORMASI_KKP),
    intro:
      "Materi pokok Teknisi Akuakultur Terampil (B/5457/2024 no. 433): Kemampuan Umum pedoman tentang pembudidayaan ikan. Kemampuan Khusus meliputi pengelolaan sarana, prasarana, dan kawasan budidaya perikanan; pengelolaan perbenihan ikan; pembinaan unit pembenihan ikan; pengelolaan bahan baku pakan ikan dan pakan ikan; pengelolaan sertifikasi bidang perikanan budidaya; serta pengelolaan dan rehabilitasi lingkungan budidaya. " +
      SUMBER,
    tips: [
      "Kuasai teknis lapangan: persiapan kolam, pengapuran, pemupukan, pengukuran DO/pH/salinitas, dan pencatatan harian.",
      "Pahami perbenihan: induk matang gonad, hormon pemijahan, kakaban, pakan larva, dan penyiponan.",
      "Bedakan bahan baku pakan sumber protein (tepung ikan/kedelai) dan sumber energi (dedak/jagung), serta FIFO penyimpanan.",
      "Pahami rehabilitasi lingkungan: mangrove, silvofishery, lumpur tambak, H2S, probiotik, dan eutrofikasi.",
    ],
    topics: [
      "Umum: Pedoman dan Teknis Pembudidayaan Ikan",
      "Umum: Persiapan Kolam dan Kualitas Air",
      "Umum: Pakan, Induk, Larva, dan Panen",
      "Khusus: Sarana, Prasarana, dan Kawasan Budidaya",
      "Khusus: Pengelolaan Perbenihan Ikan",
      "Khusus: Pembinaan Unit Pembenihan (UPR)",
      "Khusus: Bahan Baku dan Pengelolaan Pakan",
      "Khusus: Sertifikasi CBIB/CPIB",
      "Khusus: Rehabilitasi Lingkungan Budidaya",
      "Khusus: Keselamatan Kerja dan Dokumentasi",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Teknisi Akuakultur Terampil berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 433, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Teknis pembudidayaan di lapangan",
        body: "Teknisi melaksanakan pemeliharaan, pemantauan air, dan pencatatan harian. Persiapan kolam tanah meliputi pengeringan hingga dasar retak, perbaikan pematang, pengapuran dolomit (kalsium-magnesium), dan pemupukan untuk menumbuhkan plankton; air hijau muda menandakan plankton baik, sedangkan terlalu pekat berisiko oksigen turun malam hari. DO paling kritis diukur dini hari; ikan megap di permukaan menandakan kekurangan oksigen sehingga aerator dinyalakan dan pakan dihentikan. Alat ukur meliputi pH meter, refraktometer untuk salinitas, secchi disk untuk kecerahan, dan test kit amonia.",
        points: ["DO terendah dini hari sebelum matahari terbit.", "Saringan saluran masuk mencegah hama dan ikan liar.", "Ikan mati segera diangkat dan dibuang jauh."],
        sync: "Soal tryout menguji persiapan kolam, alat ukur, dan tindakan darurat oksigen.",
        examples: [{ question: "Refraktometer pada tambak digunakan untuk mengukur …", options: ["Salinitas air", "pH air", "Oksigen terlarut", "Kekeruhan"], answerIndex: 0, explanation: "Refraktometer mengukur kadar garam (salinitas) air tambak." }],
      },
      {
        heading: "Perbenihan dan pembinaan unit pembenihan",
        body: "Pengelolaan perbenihan mencakup pemeliharaan induk, pemijahan, penetasan, dan pendederan. Induk betina matang gonad berperut besar lunak; induk jantan mengeluarkan sperma saat diurut lembut. Pemijahan buatan dibantu hormon seperti Ovaprim/HCG dengan dosis sesuai berat induk dan waktu laten menuju ovulasi; kakaban menjadi media telur menempel pada ikan mas/lele, sarang ijuk untuk gurami. Larva memanfaatkan kuning telur lalu pakan alami kecil, dengan penyiponan dasar bak. Pembinaan unit pembenihan rakyat (UPR) meningkatkan mutu benih melalui manajemen induk, pakan larva, dan pencatatan.",
        points: ["Stripping mengeluarkan telur/sperma dengan pengurutan.", "Unit pembenihan baik memiliki wadah induk, pemijahan, penetasan, pendederan, tandon.", "Filter pasir dan UV menjaga air hatchery."],
        sync: "Soal tryout berbentuk kasus induk, hormon, larva, dan UPR.",
      },
      {
        heading: "Bahan baku pakan, pakan, dan sertifikasi",
        body: "Bahan baku sumber protein contohnya tepung ikan dan tepung kedelai; sumber energi dedak, jagung, dan tapioka. Formulasi pakan memenuhi kebutuhan nutrisi dengan biaya efisien, dilengkapi premix vitamin-mineral dan binder agar pelet tidak mudah hancur; pelet terapung/tenggelam dipilih sesuai kebiasaan makan ikan. Penyimpanan bahan baku kering dengan sistem FIFO (masuk dulu dipakai dulu) dan pemeriksaan mutu berkala. Sertifikasi CBIB untuk budidaya dan CPIB untuk pembenihan dipersiapkan melalui penerapan standar, pencatatan, audit fasilitas-proses-keamanan produk, dan perbaikan ketidaksesuaian.",
        points: ["FIFO: bahan masuk lebih dulu digunakan lebih dulu.", "Binder mengikat pelet agar stabil di air.", "Audit memeriksa fasilitas, proses, pencatatan, keamanan produk."],
        sync: "Soal tryout menguji formulasi pakan, penyimpanan, dan audit sertifikasi.",
      },
      {
        heading: "Pengelolaan dan rehabilitasi lingkungan budidaya",
        body: "Rehabilitasi lingkungan memulihkan kualitas perairan dan lahan budidaya yang rusak. Mangrove di sekitar tambak menahan abrasi, menyaring limbah, dan menjadi habitat biota; silvofishery memadukan budidaya dengan hutan mangrove. Lumpur dasar tambak berlebih menimbulkan gas hidrogen sulfida (H2S) berbau telur busuk sehingga perlu pengangkatan lumpur. Probiotik membantu menguraikan bahan organik dan menekan patogen sesuai dosis. Air buangan kaya nutrien memicu eutrofikasi dan ledakan alga yang menurunkan oksigen saat alga membusuk, sehingga pemantauan air masuk, wadah, dan buangan dilakukan berkala.",
        points: ["Silvofishery: budidaya dipadu mangrove.", "H2S berasal dari dasar tambak kaya bahan organik.", "Eutrofikasi memicu blooming alga."],
        sync: "Soal tryout menguji mangrove, lumpur, probiotik, dan eutrofikasi.",
      },
    ],
  },
  {
    id: "skb-teknisi-kesehatan-ikan",
    track: "skb",
    title: "SKB Teknisi Kesehatan Ikan Terampil",
    subtitle: "SKB · Pangan & Kelautan · B/5457/2024 no. 438",
    info: INFO(FORMASI_KKP),
    intro:
      "Materi pokok Teknisi Kesehatan Ikan Terampil (B/5457/2024 no. 438): Kemampuan Umum kebijakan bidang pengelolaan kesehatan ikan dan lingkungan perikanan budidaya. Kemampuan Khusus meliputi jenis-jenis penyakit ikan; monitoring dan/atau surveilan penyakit ikan; biosecurity; penanganan penyakit; metode pengujian laboratorium; substansi uji residu; dan monitoring lingkungan. " +
      SUMBER,
    tips: [
      "Pahami segitiga penyakit (inang, patogen, lingkungan) dan utamakan pencegahan serta biosekuriti.",
      "Hafalkan penyakit penting: WSSV udang, KHV koi/mas, TiLV nila, vibriosis, aeromoniasis, AHPND.",
      "Bedakan surveilan aktif (sampel terencana) dan pasif (laporan kasus), serta metode PCR, ELISA, mikroskopis, kultur.",
      "Pahami uji residu (antibiotik, pestisida, logam berat) dan bahan terlarang seperti kloramfenikol dan malachite green.",
    ],
    topics: [
      "Umum: Kebijakan Kesehatan Ikan dan Lingkungan Budidaya",
      "Umum: Pencegahan, Karantina, dan Biosekuriti",
      "Umum: Obat Ikan, Residu, dan Masa Henti",
      "Khusus: Jenis Penyakit Ikan dan Udang",
      "Khusus: Monitoring dan Surveilan Penyakit",
      "Khusus: Biosecurity Unit Budidaya",
      "Khusus: Penanganan dan Pengobatan Penyakit",
      "Khusus: Metode Pengujian Laboratorium",
      "Khusus: Substansi Uji Residu",
      "Khusus: Monitoring Lingkungan Budidaya",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Teknisi Kesehatan Ikan Terampil berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 438, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Kebijakan kesehatan ikan dan lingkungan budidaya",
        body: "Kesehatan ikan ditentukan interaksi inang, patogen, dan lingkungan; ikan stres akibat air buruk, padat tebar tinggi, dan penanganan kasar daya tahannya menurun. Kebijakan pengelolaan kesehatan ikan mengutamakan pencegahan karena lebih murah, efektif, dan mengurangi residu obat: benih sehat (termasuk SPF bebas patogen tertentu dan SPR tahan patogen), air baik, pakan bermutu, karantina, dan biosekuriti. Antibiotik hanya melawan bakteri, bukan virus; penggunaan obat harus sesuai diagnosis, dosis, terdaftar, dan memperhatikan masa henti sebelum panen. Wabah wajib segera dilaporkan.",
        points: ["Segitiga penyakit: inang, patogen, lingkungan.", "Carrier membawa penyakit tanpa gejala.", "SPF bebas patogen spesifik; SPR tahan patogen spesifik."],
        sync: "Soal tryout menguji pencegahan, karantina, obat, dan residu.",
        examples: [{ question: "Antibiotik pada ikan hanya efektif melawan …", options: ["Bakteri, bukan virus", "Virus", "Jamur saja", "Semua penyakit"], answerIndex: 0, explanation: "Antibiotik bersifat antibakteri; penyakit virus dikendalikan dengan pencegahan dan biosekuriti." }],
      },
      {
        heading: "Jenis-jenis penyakit ikan",
        body: "Penyakit virus penting antara lain white spot (WSSV) pada udang, KHV pada koi/ikan mas, dan TiLV pada nila. Bakteri penyebab penyakit meliputi Vibrio (vibriosis dan AHPND oleh V. parahaemolyticus), Aeromonas hydrophila (aeromoniasis), Streptococcus pada nila (mata menonjol, berenang berputar), Flavobacterium pada insang, dan Edwardsiella. Jamur Saprolegnia tampak seperti kapas; parasit meliputi Ich (bintik putih), Trichodina, Argulus kutu ikan, Lernaea cacing jangkar, Dactylogyrus di insang, dan Gyrodactylus di kulit/sirip. Mycobacteriosis bersifat kronis dan dapat zoonosis.",
        points: ["WSSV udang, KHV koi/mas, TiLV nila.", "AHPND: nekrosis hepatopankreas akut udang.", "Dactylogyrus insang; Gyrodactylus kulit/sirip."],
        sync: "Soal tryout menguji penyebab dan gejala penyakit ikan/udang.",
      },
      {
        heading: "Monitoring, surveilan, biosecurity, dan penanganan",
        body: "Monitoring adalah pengamatan berkala kesehatan ikan; surveilan mendeteksi dini kemunculan dan penyebaran penyakit, baik aktif dengan sampel terencana maupun pasif dari laporan pembudidaya. Biosecurity meliputi karantina benih, disinfeksi, pembatasan akses, footbath, pemisahan zona bersih-kotor, dan alur kerja dari bersih ke kotor. Penanganan penyakit dimulai dari diagnosis dan perbaikan lingkungan; ikan sakit parah dimusnahkan aman, pengobatan oral untuk ikan yang masih makan dan penyakit bakteri sistemik, perendaman untuk parasit eksternal, serta garam membantu stres osmotik dan parasit tertentu.",
        points: ["Surveilan aktif sampel terencana; pasif laporan kasus.", "Alur kerja unit: bersih ke kotor.", "Bath untuk parasit eksternal; oral untuk bakteri sistemik."],
        sync: "Soal tryout berbentuk kasus surveilan, biosecurity, dan pengobatan.",
      },
      {
        heading: "Pengujian laboratorium, uji residu, dan monitoring lingkungan",
        body: "Metode laboratorium meliputi PCR untuk materi genetik patogen, ELISA untuk antigen/antibodi, mikroskopis lendir/insang untuk parasit eksternal, kultur dan uji sensitivitas bakteri, histopatologi jaringan, serta nekropsi organ dalam. Substansi uji residu meliputi antibiotik, pestisida, dan logam berat (merkuri, timbal, kadmium); kloramfenikol, nitrofuran, dan malachite green dilarang karena residunya berbahaya. Monitoring lingkungan mengukur DO, pH, suhu, amonia, nitrit, dan salinitas berkala untuk koreksi sebelum ikan stres, termasuk menghentikan pemasukan air tercemar dan melapor.",
        points: ["PCR deteksi genetik patogen; ELISA antigen/antibodi.", "Logam berat dipantau: Hg, Pb, Cd.", "Malachite green dilarang untuk ikan konsumsi."],
        sync: "Soal tryout menguji metode lab, residu terlarang, dan parameter lingkungan.",
      },
    ],
  },
  {
    id: "skb-pengendali-hama-penyakit-ikan",
    track: "skb",
    title: "SKB Pengendali Hama dan Penyakit Ikan Ahli Pertama",
    subtitle: "SKB · Pangan & Kelautan · B/5457/2024 no. 321",
    info: INFO(FORMASI_KKP),
    intro:
      "Materi pokok Pengendali Hama dan Penyakit Ikan Ahli Pertama (B/5457/2024 no. 321): Kemampuan Umum UU 31/2004 tentang Perikanan, UU 21/2019 tentang Karantina Hewan, Ikan dan Tumbuhan, PP 60/2007 tentang Konservasi SDI, WOAH, PermenPANRB 46/2022, dan Kepmen KP 1/2021 tentang jenis ikan yang dilindungi. Kemampuan Khusus meliputi UU 21/2019 (tugas/fungsi karantina), SPS Agreement, WOAH, PP 85/2021 tentang PNBP, Permen KP 11/2019, 38/2019, 9/2019, 32/2012, 19/2020, 8/2022, Kepmen KP 1/2021, 55/2022, 17/2021, pedoman pemantauan penyakit ikan karantina, pemetaan sebaran jenis ikan invasif, pengelolaan laboratorium, dan teknik pengambilan sampel. " +
      SUMBER,
    tips: [
      "Hafalkan peta regulasi: UU 31/2004 jo. 45/2009 Perikanan, UU 21/2019 Karantina, PP 60/2007 Konservasi SDI, PP 85/2021 PNBP KKP.",
      "Bedakan Permen KP 11/2019 (pemasukan), 38/2019 (pengeluaran), 9/2019 (lalu lintas domestik), 32/2012 (penggolongan HPIK).",
      "Pahami SPS Agreement berbasis bukti ilmiah, standar WOAH, dan HPIK golongan I/II.",
      "Kuasai teknik sampel: representatif, aseptik, rantai dingin, label, serta pengelolaan lab ISO/IEC 17025.",
    ],
    topics: [
      "Umum: UU Perikanan dan Pengelolaan SDI",
      "Umum: UU Karantina dan HPIK",
      "Umum: Konservasi SDI dan Ikan Dilindungi",
      "Umum: WOAH dan Jabatan PHPI",
      "Khusus: Tugas/Fungsi Karantina Ikan",
      "Khusus: SPS Agreement dan Analisis Risiko",
      "Khusus: PNBP dan Peraturan Menteri/Kepmen KP",
      "Khusus: Pemantauan Penyakit Ikan Karantina",
      "Khusus: Pemetaan Ikan Invasif",
      "Khusus: Laboratorium dan Pengambilan Sampel",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Pengendali Hama dan Penyakit Ikan Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 321, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "UU Perikanan, karantina, konservasi, dan WOAH",
        body: "UU 31/2004 jo. UU 45/2009 mengatur perikanan, sumber daya ikan, wilayah pengelolaan, usaha, dan pengendalian hama penyakit ikan. UU 21/2019 mengatur karantina hewan, ikan, dan tumbuhan untuk mencegah masuk dan tersebarnya Hama dan Penyakit Ikan Karantina (HPIK) melalui pemeriksaan, pengasingan, pengamatan, perlakuan, penahanan, penolakan, pemusnahan, dan pembebasan media pembawa. PP 60/2007 mengatur konservasi sumber daya ikan dan kawasan konservasi perairan; Kepmen KP 1/2021 menetapkan jenis ikan yang dilindungi. WOAH (dahulu OIE) menetapkan standar kesehatan hewan termasuk hewan akuatik, dan PermenPANRB 46/2022 mengatur jabatan fungsional PHPI yang dibina KKP.",
        points: ["HPIK: Hama dan Penyakit Ikan Karantina.", "WOAH dahulu bernama OIE.", "Ikan dilindungi penuh tidak boleh ditangkap/diperdagangkan kecuali berizin."],
        sync: "Soal tryout menguji UU/PP/Kepmen dan peran WOAH/PHPI.",
        examples: [{ question: "PP No. 60 Tahun 2007 mengatur tentang …", options: ["Konservasi Sumber Daya Ikan", "Karantina Ikan", "PNBP KKP", "Jabatan Fungsional"], answerIndex: 0, explanation: "PP 60/2007 adalah tentang Konservasi Sumber Daya Ikan." }],
      },
      {
        heading: "Karantina, SPS, PNBP, dan peraturan KP",
        body: "Fungsi karantina ikan mencegah masuk, tersebar, dan keluarnya HPIK; pejabat karantina melakukan tindakan terhadap media pembawa, dengan pembebasan hanya bila memenuhi syarat dan bebas HPIK, penolakan bila tidak memenuhi syarat, dan pemusnahan bila terinfeksi berbahaya. SPS Agreement WTO mensyaratkan tindakan sanitasi/fitosanitasi berdasarkan bukti ilmiah dan tidak diskriminatif, didukung analisis risiko. PP 85/2021 mengatur jenis dan tarif PNBP pada KKP termasuk jasa karantina. Permen KP 11/2019 pemasukan, 38/2019 pengeluaran, 9/2019 lalu lintas domestik media pembawa, 32/2012 penggolongan HPIK, 19/2020 benih bening lobster, 8/2022 pengelolaan lobster/kepiting/rajungan; Kepmen KP 55/2022 menetapkan jenis HPIK.",
        points: ["HPIK golongan I belum ada di Indonesia dan sangat berbahaya.", "SPS berbasis ilmiah dan nondiskriminatif.", "PNBP: Penerimaan Negara Bukan Pajak."],
        sync: "Soal tryout menguji tindakan karantina dan peta Permen/Kepmen KP.",
      },
      {
        heading: "Pemantauan penyakit karantina dan ikan invasif",
        body: "Pemantauan penyakit ikan karantina dilakukan melalui surveilan aktif dan pasif di sentra budidaya dan perairan; daerah bebas penyakit ditetapkan berdasarkan hasil surveilan dan bukti tidak ditemukannya penyakit tertentu. Ikan asing invasif seperti sapu-sapu dan red devil mengancam ikan asli dan ekosistem, sehingga pelepasan tanpa izin dilarang. Pemetaan sebaran invasif mengumpulkan data survei lapangan, laporan masyarakat, dan identifikasi morfologi/molekuler untuk menentukan lokasi, luas penyebaran, dan pengendalian melalui penangkapan serta pencegahan pelepasan baru. Darurat wabah meliputi isolasi, penghentian lalu lintas, pemusnahan/disinfeksi sesuai ketentuan.",
        points: ["Zona bebas penyakit berbasis bukti surveilan.", "Invasif contohnya sapu-sapu dan red devil.", "Wabah: isolasi dan stop lalu lintas ikan."],
        sync: "Soal tryout berbentuk kasus surveilan, zona bebas, dan invasif.",
      },
      {
        heading: "Pengelolaan laboratorium dan teknik pengambilan sampel",
        body: "Laboratorium kesehatan ikan dikelola dengan standar mutu, keselamatan kerja, ketertelusuran sampel, akreditasi kompetensi (ISO/IEC 17025 untuk laboratorium pengujian), kalibrasi alat, dan pengelolaan limbah infeksius/B3. Pengambilan sampel harus representatif, aseptik, berlabel identitas-lokasi-tanggal-pengirim, dan menjaga rantai dingin: sampel virus dingin/beku, bakteri segar dingin segera diperiksa, histopatologi diawetkan formalin buffer 10%. Jumlah sampel ditentukan ukuran populasi, prevalensi dugaan, dan tingkat kepercayaan; prevalensi adalah proporsi terinfeksi, insidensi kasus baru, dan mortalitas jumlah mati dibagi populasi awal.",
        points: ["ISO/IEC 17025: kompetensi laboratorium pengujian.", "Histopatologi: formalin buffer 10%.", "Prevalensi proporsi terinfeksi dalam populasi."],
        sync: "Soal tryout menguji lab, sampel, prevalensi, dan mortalitas.",
      },
    ],
  },
  {
    id: "skb-penyuluh-pertanian",
    track: "skb",
    title: "SKB Penyuluh Pertanian Ahli Pertama",
    subtitle: "SKB · Pangan & Kelautan · B/5457/2024 no. 369",
    info: INFO(FORMASI_KEMENTAN),
    intro:
      "Materi pokok Penyuluh Pertanian Ahli Pertama (B/5457/2024 no. 369): Kemampuan Umum UU, PP, dan regulasi di bidang penyuluhan pertanian; ilmu-ilmu pertanian, metodologi evaluasi, budidaya pertanian, panen dan pasca panen, pengolahan, pemasaran; akses informasi dan teknologi, akses kelembagaan keuangan, alat mesin pertanian, dan sarana produksi. Kemampuan Khusus meliputi potensi wilayah, penyusunan programa, dan rencana kerja penyuluh; materi, metode, media penyuluhan pertanian dan evaluasi penyuluhan; serta kelembagaan petani, kelembagaan ekonomi petani, dan kelembagaan penyuluhan. " +
      SUMBER,
    tips: [
      "Kuasai UU 16/2006 SP3K, pelaku utama/usaha, WKPP, dan BPP kecamatan.",
      "Pahami ilmu pertanian dasar: hara NPK, pemupukan berimbang, benih bersertifikat, legowo, rotasi, pascapanen gabah ≤14%.",
      "Bedakan metode perorangan, kelompok, massal; susun programa dan RKPP berbasis potensi wilayah.",
      "Pahami Poktan/Gapoktan, koperasi/BUMDes/korporasi petani, KUR, alsintan, e-RDKK, dan AUTP.",
    ],
    topics: [
      "Umum: Regulasi Penyuluhan Pertanian (SP3K)",
      "Umum: Ilmu Pertanian dan Budidaya Tanaman",
      "Umum: Panen, Pascapanen, Pengolahan, Pemasaran",
      "Umum: Akses Informasi, Keuangan, Alsintan, Saprodi",
      "Umum: Metodologi Evaluasi Penyuluhan",
      "Khusus: Potensi Wilayah dan Programa Penyuluhan",
      "Khusus: Rencana Kerja Penyuluh Pertanian",
      "Khusus: Materi, Metode, dan Media Penyuluhan",
      "Khusus: Evaluasi Penyuluhan Pertanian",
      "Khusus: Kelembagaan Petani, Ekonomi, dan Penyuluhan",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Penyuluh Pertanian Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 369, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Regulasi dan dasar ilmu pertanian",
        body: "Penyuluhan pertanian adalah proses pembelajaran pelaku utama (petani, pekebun, peternak) dan pelaku usaha agar mau dan mampu meningkatkan produksi serta kesejahteraan, diatur UU 16/2006 tentang Sistem Penyuluhan Pertanian, Perikanan, dan Kehutanan (SP3K). Penyuluh bekerja di WKPP dengan BPP sebagai pusat pembelajaran kecamatan. Dasar budidaya meliputi tanah dan bahan organik, hara makro nitrogen-fosfor-kalium, pemupukan berimbang, benih unggul bersertifikat, pengolahan tanah, irigasi, jajar legowo padi, rotasi, dan tumpangsari. Panen tepat saat matang fisiologis; pascapanen meliputi perontokan, pengeringan gabah hingga kadar air sekitar 14% ke bawah, penyimpanan kering bebas hama, pengolahan tambah nilai, serta sortasi/grading dan pemasaran efisien.",
        points: ["SP3K diatur UU 16/2006.", "Gabah aman disimpan kadar air ≤14%.", "N vegetatif, P akar/bunga/biji, K kualitas/ketahanan."],
        sync: "Soal tryout menguji SP3K, budidaya, pascapanen, dan pemasaran.",
        examples: [{ question: "Kadar air gabah yang aman untuk penyimpanan sekitar …", options: ["14 persen atau kurang", "25 persen", "30 persen", "40 persen"], answerIndex: 0, explanation: "Gabah disimpan aman pada kadar air sekitar 14% atau kurang." }],
      },
      {
        heading: "Akses teknologi, keuangan, alsintan, dan evaluasi",
        body: "Akses informasi dan teknologi petani melalui penyuluh, media digital, demplot sebagai bukti nyata teknologi, dan sekolah lapang partisipatif selama musim tanam. Kelembagaan keuangan meliputi KUR perbankan, koperasi, dan lembaga keuangan mikro. Alsintan (alat dan mesin pertanian) pra-panen contohnya traktor, transplanter, pompa; combine harvester memanen, merontokkan, dan membersihkan gabah sekaligus. Saprodi meliputi benih, pupuk, pestisida, dan alsintan; pupuk bersubsidi untuk petani kecil sesuai ketentuan. Evaluasi penyuluhan menilai perubahan pengetahuan, sikap, keterampilan, dan produktivitas, secara formatif selama kegiatan dan sumatif pada akhir kegiatan.",
        points: ["KUR: Kredit Usaha Rakyat.", "Demplot bukti nyata teknologi di lahan contoh.", "Evaluasi formatif selama kegiatan; sumatif di akhir."],
        sync: "Soal tryout menguji demplot, KUR, alsintan, saprodi, dan evaluasi.",
      },
      {
        heading: "Potensi wilayah, programa, dan rencana kerja",
        body: "Potensi wilayah meliputi lahan, air, iklim, komoditas, dan sumber daya manusia, diidentifikasi melalui survei, data sekunder, dan diskusi petani. Programa penyuluhan adalah rencana kegiatan sistematis berdasarkan potensi dan kebutuhan petani, disusun partisipatif berjenjang dari desa hingga nasional, berisi keadaan, masalah, tujuan, cara mencapai tujuan, dan rencana kegiatan. Rencana kerja penyuluh pertanian (RKPP) menerjemahkan programa menjadi kegiatan periode tertentu di wilayah binaan. Materi penyuluhan harus sesuai kebutuhan, mudah dipahami, dan dapat diterapkan; metode perorangan (kunjungan), kelompok (pertemuan Poktan, sekolah lapang), dan massal (radio/TV, pameran, media sosial) dipilih sesuai tujuan dan karakteristik sasaran, didukung media leaflet, poster, video, dan aplikasi digital.",
        points: ["Programa disusun partisipatif berjenjang.", "RKPP berbasis programa dan kebutuhan binaan.", "Metode: perorangan, kelompok, massal."],
        sync: "Soal tryout berbentuk kasus programa, RKPP, metode, dan media.",
      },
      {
        heading: "Kelembagaan petani, ekonomi, dan penyuluhan",
        body: "Kelompok tani berfungsi sebagai kelas belajar, wahana kerja sama, dan unit produksi; Gapoktan adalah gabungan kelompok tani. Kelembagaan ekonomi petani meliputi koperasi tani, BUMDes, dan korporasi petani untuk saprodi, pemasaran bersama, pembiayaan, skala usaha, dan daya tawar. Kelembagaan penyuluhan di kecamatan adalah BPP, di kabupaten/kota dinas terkait, didukung penyuluh swadaya (petani maju) dan swasta. Pendukung penting lainnya: adopsi inovasi bertahap, kemitraan saling menguntungkan, asuransi usaha tani padi (AUTP), Kartu Tani, e-RDKK kebutuhan pupuk bersubsidi, adaptasi perubahan iklim, dan laporan kegiatan untuk evaluasi serta perencanaan berikutnya.",
        points: ["Poktan: kelas belajar, kerja sama, unit produksi.", "e-RDKK data kebutuhan pupuk bersubsidi.", "AUTP melindungi risiko gagal panen."],
        sync: "Soal tryout menguji Poktan/Gapoktan, koperasi, BPP, dan e-RDKK.",
      },
    ],
  },
  {
    id: "skb-medik-veteriner",
    track: "skb",
    title: "SKB Medik Veteriner Ahli Pertama",
    subtitle: "SKB · Pangan & Kelautan · B/5457/2024 no. 157",
    info: INFO(FORMASI_KEMENTAN),
    intro:
      "Materi pokok Medik Veteriner Ahli Pertama (B/5457/2024 no. 157): Kemampuan Umum UU dan PP di bidang kesehatan hewan (Keswan), kesehatan masyarakat veteriner (Kesmavet), dan kesejahteraan hewan (Kesrawan), antara lain UU 18/2009 jo. UU 41/2014 tentang Peternakan dan Kesehatan Hewan. Kemampuan Khusus meliputi tatacara pengendalian dan penanggulangan penyakit hewan dan zoonosis, serta identifikasi status reproduksi dan penanganan reproduksi dan kebidanan pada hewan. " +
      SUMBER,
    tips: [
      "Bedakan Keswan, Kesmavet, Kesrawan dan kuasai UU 18/2009 jo. 41/2014.",
      "Hafalkan zoonosis dan penyakit penting: rabies, antraks, brucellosis, PMK, LSD, flu burung, ASF.",
      "Pahami ASUH, antemortem/postmortem, residu, AMR, biosekuriti, dan surveilan penyakit hewan.",
      "Kuasai reproduksi: birahi, siklus estrus sapi 21 hari, IB, kebuntingan, distokia, kolostrum.",
    ],
    topics: [
      "Umum: UU Peternakan dan Kesehatan Hewan",
      "Umum: Keswan, Kesmavet, dan Kesrawan",
      "Umum: Zoonosis dan Penyakit Hewan Menular",
      "Umum: Keamanan Produk Hewan (ASUH)",
      "Umum: Karantina, Vaksinasi, dan Biosekuriti",
      "Khusus: Pengendalian Penyakit Hewan",
      "Khusus: Penanggulangan Wabah dan Zoonosis",
      "Khusus: Identifikasi Status Reproduksi",
      "Khusus: Penanganan Reproduksi dan IB",
      "Khusus: Kebidanan Hewan dan Pascamelahirkan",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Medik Veteriner Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 157, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Keswan, Kesmavet, Kesrawan, dan regulasi",
        body: "UU 18/2009 jo. UU 41/2014 mengatur peternakan dan kesehatan hewan. Keswan (kesehatan hewan) mencakup pencegahan, pengendalian, dan pemberantasan penyakit hewan; Kesmavet (kesehatan masyarakat veteriner) melindungi manusia dari zoonosis dan produk hewan tidak aman; Kesrawan (kesejahteraan hewan) menerapkan lima kebebasan dari lapar/haus, ketidaknyamanan, sakit, takut, dan dapat berperilaku alami. Medik veteriner adalah dokter hewan praktisi, otoritas veteriner adalah lembaga pemerintah penanggung jawab kesehatan hewan. Produk hewan harus ASUH (aman, sehat, utuh, halal), diperiksa antemortem sebelum potong dan postmortem pada karkas/organ, dengan masa henti obat untuk mencegah residu.",
        points: ["ASUH: aman, sehat, utuh, halal.", "Antemortem sebelum potong; postmortem karkas/organ.", "AMR: mikroba kebal antimikroba."],
        sync: "Soal tryout menguji regulasi, ASUH, pemeriksaan daging, dan AMR.",
        examples: [{ question: "Kesmavet adalah singkatan dari …", options: ["Kesehatan Masyarakat Veteriner", "Kesehatan Hewan", "Kesejahteraan Hewan", "Keamanan Makanan Veteriner"], answerIndex: 0, explanation: "Kesmavet = Kesehatan Masyarakat Veteriner." }],
      },
      {
        heading: "Penyakit hewan menular dan zoonosis",
        body: "Zoonosis menular hewan ke manusia, contohnya rabies melalui gigitan, antraks oleh Bacillus anthracis, brucellosis penyebab keguguran, dan flu burung. Penyakit hewan penting lainnya: PMK virus pada hewan berkuku belah dengan lepuh mulut-kuku, LSD nodul kulit sapi yang ditularkan serangga pengisap darah, Newcastle disease pada unggas, dan ASF pada babi. Karantina, vaksinasi dengan rantai dingin, biosekuriti peternakan, karantina ternak baru, pemusnahan bangkai aman, surveilan, pelaporan wabah, zona/kompartemen bebas penyakit, dan penggunaan antibiotik bijak berdasarkan diagnosis dokter hewan menjadi fondasi pengendalian.",
        points: ["Rabies gigitan; antraks Bacillus anthracis.", "PMK hewan berkuku belah; ASF babi.", "Wabah segera dilaporkan ke otoritas veteriner."],
        sync: "Soal tryout menguji penyebab, gejala, dan penularan penyakit hewan.",
      },
      {
        heading: "Pengendalian dan penanggulangan penyakit serta zoonosis",
        body: "Pengendalian meliputi vaksinasi, biosekuriti, surveilan, dan pembatasan lalu lintas; penanggulangan wabah meliputi isolasi, stamping out hewan terinfeksi/kontak berisiko bila perlu, disinfeksi, dan vaksinasi darurat sesuai ketentuan. Rabies dicegah vaksinasi anjing; orang tergigit mencuci luka dengan sabun dan segera mendapat vaksin anti rabies. Bangkai tersangka antraks tidak dibuka karena spora menyebar. Brucellosis dikendalikan uji-potong reaktor dan pasteurisasi susu. PMK, LSD, flu burung, dan ASF menekankan vaksinasi/biosekuriti sesuai penyakit, pengendalian vektor, serta larangan menjual/memindah hewan sakit dan pemberian sisa dapur berisiko ke babi.",
        points: ["Stamping out memusnahkan terinfeksi dan kontak berisiko.", "Gigitan rabies: cuci sabun, segera VAR.", "Susu mentah brucellosis berbahaya; pasteurisasi membunuh patogen."],
        sync: "Soal tryout berbentuk kasus wabah, rabies, antraks, dan PMK.",
      },
      {
        heading: "Reproduksi dan kebidanan hewan",
        body: "Status reproduksi sapi diidentifikasi melalui palpasi rektal dan/atau USG untuk ovarium, uterus, dan kebuntingan. Tanda birahi meliputi gelisah, menaiki/dinaiki, dan lendir bening vulva; siklus estrus sapi sekitar 21 hari. Inseminasi buatan dilakukan saat birahi dengan semen beku dari nitrogen cair. Kebuntingan sapi sekitar 280 hari, kambing/domba 150 hari, babi 114 hari. Gangguan meliputi anestrus, repeat breeding, endometritis, retensio sekundinae, distokia (sulit melahirkan), dan prolapsus uteri darurat. Penanganan distokia/sesar oleh medik veteriner terlatih secara higienis; anak baru lahir segera mendapat kolostrum berantibodi pada jam-jam pertama, dan pencatatan reproduksi dilakukan lengkap.",
        points: ["Siklus estrus sapi ±21 hari; bunting ±280 hari.", "Semen beku disimpan nitrogen cair.", "Kolostrum segera setelah lahir untuk antibodi."],
        sync: "Soal tryout menguji birahi, IB, kebuntingan, distokia, dan kolostrum.",
      },
    ],
  },
  {
    id: "skb-pengendali-opt",
    track: "skb",
    title: "SKB Pengendali Organisme Pengganggu Tumbuhan (OPT) Ahli Pertama",
    subtitle: "SKB · Pangan & Kelautan · B/5457/2024 no. 324",
    info: INFO(FORMASI_KEMENTAN),
    intro:
      "Materi pokok Pengendali Organisme Pengganggu Tumbuhan (OPT) Ahli Pertama (B/5457/2024 no. 324): Kemampuan Umum regulasi terkait OPT/DPI, budidaya tanaman, pengetahuan umum OPT/DPI, dan pengendalian OPT/penanganan DPI secara umum. Kemampuan Khusus meliputi pengenalan OPT; pengenalan dan penanganan DPI (Dampak Perubahan Iklim); musuh alami; pengendalian OPT termasuk Pengendalian Hama Terpadu; koleksi OPT; serta pengamatan, peramalan, dan analisis OPT. " +
      SUMBER,
    tips: [
      "Bedakan hama, penyakit, gulma; kuasai karantina tumbuhan UU 21/2019 dan OPTK.",
      "Hafalkan OPT penting: wereng cokelat, penggerek batang, tikus, keong mas, ulat grayak, blas, hawar bakteri, tungro.",
      "Pahami PHT: tanaman sehat, musuh alami, pengamatan berkala, petani ahli; pestisida pilihan terakhir.",
      "Kuasai pengamatan, ambang ekonomi, peramalan, analisis OPT, serta koleksi spesimen berlabel.",
    ],
    topics: [
      "Umum: Regulasi OPT/DPI dan Karantina Tumbuhan",
      "Umum: Budidaya Tanaman Sehat",
      "Umum: Pengetahuan Umum Hama, Penyakit, Gulma",
      "Umum: Pengendalian OPT dan Penanganan DPI",
      "Khusus: Pengenalan OPT dan Gejala Serangan",
      "Khusus: Pengenalan dan Penanganan DPI",
      "Khusus: Musuh Alami dan Pengendalian Hayati",
      "Khusus: Pengendalian OPT dan PHT",
      "Khusus: Koleksi OPT",
      "Khusus: Pengamatan, Peramalan, dan Analisis OPT",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Pengendali OPT Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 324, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Regulasi OPT/DPI dan budidaya tanaman sehat",
        body: "OPT (Organisme Pengganggu Tumbuhan) meliputi hama, penyakit, dan gulma; DPI adalah Dampak Perubahan Iklim — menurut definisi resmi Petunjuk Teknis Perlindungan Tanaman Pangan dari Gangguan OPT dan DPI (Kementan, 2018) dan Petunjuk Teknis Pengamatan dan Pelaporan OPT-DPI 2021, DPI adalah dampak sebagai akibat perubahan rata-rata unsur iklim (kenaikan temperatur, perubahan pola curah hujan dan angin) dan perubahan variabilitas iklim, meliputi banjir, kekeringan, bencana alam, dan gangguan fisiologis tanaman, yang penanganannya melalui PPDPI (Penerapan Penanganan Dampak Perubahan Iklim). DPI bukan daftar pestisida. Karantina tumbuhan menurut UU 21/2019 mencegah masuk dan menyebarnya OPT karantina (OPTK). Budidaya tanaman sehat menjadi dasar pengendalian: varietas tahan, benih sehat bebas penyakit, sanitasi sisa tanaman sakit dan gulma inang, rotasi memutus siklus OPT spesifik inang, tumpangsari, jarak tanam untuk sirkulasi udara/cahaya, pemupukan tidak berlebihan nitrogen, serta pengairan/drainase seimbang. Perubahan iklim menggeser musim, memicu kekeringan/banjir, ledakan hama, dan penyakit baru sehingga adaptasi varietas, jadwal tanam, dan pengelolaan air diperlukan.",
        points: ["OPT: hama, penyakit, gulma.", "DPI: Dampak Perubahan Iklim (banjir, kekeringan, bencana alam, gangguan fisiologis; ditangani lewat PPDPI) — bukan daftar pestisida.", "N berlebih membuat tanaman rentan OPT."],
        sync: "Soal tryout menguji regulasi, budidaya sehat, dan DPI.",
        examples: [{ question: "DPI dalam perlindungan tanaman adalah …", options: ["Dampak Perubahan Iklim", "Daftar Pestisida Indonesia", "Daerah Pengendalian Intensif", "Dosis Pestisida Ideal"], answerIndex: 0, explanation: "DPI = Dampak Perubahan Iklim: dampak akibat perubahan rata-rata unsur iklim (kenaikan temperatur, perubahan pola curah hujan dan angin) dan variabilitas iklim, meliputi banjir, kekeringan, bencana alam, dan gangguan fisiologis; ditangani melalui PPDPI. Bukan daftar pestisida." }],
      },
      {
        heading: "Pengenalan OPT penting dan gejala serangan",
        body: "Hama pengunyah membuat daun berlubang; pengisap membuat daun keriting dan menguning; jamur menimbulkan bercak miselium/spora, bakteri bercak berair dan layu, virus mosaik, menguning, keriting, dan kerdil. OPT penting antara lain wereng batang cokelat dan penggerek batang padi, tikus sawah fase generatif, keong mas padi muda, ulat grayak jagung, penyakit blas oleh jamur Pyricularia oryzae, hawar daun bakteri Xanthomonas oryzae, tungro ditularkan wereng hijau, layu bakteri Ralstonia, virus kuning cabai ditularkan kutu kebul, nematoda puru akar, serta gulma pesaing air, hara, cahaya, dan ruang. Metamorfosis sempurna telur-larva-pupa-imago; tidak sempurna telur-nimfa-imago.",
        points: ["Blas jamur; hawar daun bakteri; tungro wereng hijau.", "Ulat grayak menyerang jagung.", "Larva ulat stadia paling merusak."],
        sync: "Soal tryout menguji gejala, penyebab, dan inang OPT penting.",
      },
      {
        heading: "Musuh alami dan Pengendalian Hama Terpadu",
        body: "Musuh alami meliputi predator (laba-laba, kumbang koksi pemangsa kutu daun, capung, burung hantu Tyto alba pemangsa tikus), parasitoid yang membunuh inang hama, dan patogen serangga seperti Beauveria bassiana, Bacillus thuringiensis untuk ulat, serta virus NPV. Konservasi musuh alami mengurangi pestisida spektrum luas dan menyediakan refugia. PHT memadukan kultur teknis, mekanis, hayati, dan kimia berdasarkan ekologi-ekonomi dengan prinsip budidaya tanaman sehat, pelestarian musuh alami, pengamatan berkala, dan petani ahli PHT; keputusan berdasarkan populasi OPT, musuh alami, dan ambang ekonomi, pestisida sebagai pilihan terakhir tepat sasaran-dosis-waktu-cara untuk mencegah resistansi dan resurgensi.",
        points: ["Prinsip PHT: tanaman sehat, musuh alami, pengamatan, petani ahli.", "Pestisida pilihan terakhir dalam PHT.", "Resurgensi: hama meledak karena musuh alami terbunuh."],
        sync: "Soal tryout berbentuk kasus musuh alami, perangkap, dan keputusan PHT.",
      },
      {
        heading: "Koleksi, pengamatan, peramalan, dan analisis OPT",
        body: "Koleksi OPT adalah spesimen awetan untuk identifikasi dan referensi: serangga kering dipin dalam kotak berlabel, spesimen basah dalam alkohol 70%, dan herbarium bagian tanaman sakit; label memuat nama OPT, lokasi, tanggal, inang, dan pengumpul. Pengamatan dilakukan dengan contoh tanaman sistematis/acak, menghitung intensitas serangan dan populasi per rumpun untuk menilai ambang pengendalian. Peramalan OPT memprakirakan kemunculan dan perkembangan OPT dari populasi, musuh alami, cuaca, dan fase tanaman. Analisis OPT menentukan status serangan, risiko ledakan (outbreak), dan rekomendasi pengendalian spesifik lokasi yang ramah lingkungan.",
        points: ["Spesimen basah alkohol 70% berlabel.", "Intensitas serangan: persen terserang dan kerusakan.", "Peramalan berbasis data pengamatan dan lingkungan."],
        sync: "Soal tryout menguji koleksi, intensitas serangan, peramalan, dan outbreak.",
      },
    ],
  },
];
