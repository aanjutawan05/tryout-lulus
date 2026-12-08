// Materi Belajar SKB Batch 2 — Kehutanan lanjutan. Topik mengikuti materi
// pokok Surat MenPANRB B/5457/M.SM.01.00/2024 (laporan riset SKB formasi
// 2026-12-08). Surat materi pokok SKB 2026 belum terbit per 8 Desember 2026.
// Daftar topik terlihat semua pengunjung; isi materi mendalam hanya member.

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

export const SKB_BATCH2_BELAJAR_PAGES: BelajarPage[] = [
  {
    id: "skb-polhut-pemula",
    track: "skb",
    title: "SKB Polisi Kehutanan Pemula",
    subtitle: "SKB · Kehutanan · B/5457/2024 no. 394",
    info: INFO("Bagian dari 60.000 formasi Polhut (SLTA 21.000 · D-III 18.000 · S-1 21.000)"),
    intro:
      "Materi pokok Polisi Kehutanan Pemula (B/5457/2024 no. 394): Kemampuan Umum meliputi UU 20/2023 tentang ASN, UU 41/1999 tentang Kehutanan, UU 5/1990 tentang Konservasi Sumber Daya Alam Hayati dan Ekosistem, serta pengetahuan umum dan teknis. Kemampuan Khusus meliputi UU 18/2013 tentang Pencegahan dan Pemberantasan Perusakan Hutan, Permenhut P.75/Menhut-II/2014 tentang Polisi Kehutanan, PP 23/2021 tentang Penyelenggaraan Kehutanan, dan Perkapolri 9/2021 tentang Kepolisian Khusus. " +
      SUMBER,
    tips: [
      "Hafalkan pasangan nomor dan isi peraturan: UU 20/2023 ASN, UU 41/1999 Kehutanan, UU 5/1990 Konservasi, UU 18/2013 P3H, PP 23/2021 Penyelenggaraan Kehutanan.",
      "Pahami fungsi pokok hutan (konservasi, lindung, produksi) dan kawasan suaka/pelestarian alam.",
      "Latih kasus dasar: kayu tanpa SKSHH, jerat satwa, hotspot dan groundcheck, suap dari pelanggar.",
      "Ingat Polhut adalah PNS berwenang kepolisian khusus kehutanan; penyidikan oleh PPNS Kehutanan dan/atau Polri.",
    ],
    topics: [
      "Umum: UU 20/2023 tentang ASN",
      "Umum: UU 41/1999 tentang Kehutanan",
      "Umum: UU 5/1990 tentang Konservasi SDA Hayati dan Ekosistem",
      "Umum: Pengetahuan Umum dan Teknis Kehutanan",
      "Khusus: UU 18/2013 Pencegahan dan Pemberantasan Perusakan Hutan",
      "Khusus: Permenhut P.75/Menhut-II/2014 tentang Polisi Kehutanan",
      "Khusus: PP 23/2021 Penyelenggaraan Kehutanan",
      "Khusus: Perkapolri 9/2021 Kepolisian Khusus",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Polisi Kehutanan Pemula berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 394, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "ASN dan peraturan kehutanan dasar",
        body: "UU 20/2023 mengatur ASN yang terdiri atas PNS dan PPPK, dengan nilai dasar BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif. UU 41/1999 adalah UU Kehutanan: berdasarkan fungsi pokoknya hutan dibedakan menjadi hutan konservasi, hutan lindung (sistem penyangga kehidupan), dan hutan produksi. UU 5/1990 mengatur konservasi: kawasan suaka alam (cagar alam, suaka margasatwa) dan kawasan pelestarian alam (taman nasional, taman hutan raya, taman wisata alam), serta perlindungan tumbuhan dan satwa liar. Hutan negara berada pada tanah yang tidak dibebani hak atas tanah; hutan hak sebaliknya.",
        points: ["UU 20/2023 ASN; UU 41/1999 Kehutanan; UU 5/1990 Konservasi.", "Fungsi hutan: konservasi, lindung, produksi.", "Suaka alam ≠ pelestarian alam."],
        sync: "Soal tryout menanyakan nomor UU, BerAKHLAK, fungsi hutan, dan kawasan konservasi.",
        examples: [{ question: "Undang-undang tentang Konservasi Sumber Daya Alam Hayati dan Ekosistemnya adalah …", options: ["UU 41/1999", "UU 5/1990", "UU 18/2013", "UU 20/2023"], answerIndex: 1, explanation: "UU 5/1990 adalah UU Konservasi." }],
      },
      {
        heading: "Pengetahuan umum dan teknis kehutanan",
        body: "Konsep dasar yang diuji: deforestasi (hilangnya tutupan hutan permanen) berbeda dari degradasi (penurunan kualitas hutan); rehabilitasi memulihkan fungsi hutan rusak; hasil hutan bukan kayu contohnya rotan dan madu; jasa lingkungan contohnya wisata alam dan penyerapan karbon. Keterampilan teknis dasar: pita diameter untuk diameter batang, kompas untuk arah, GPS untuk koordinat, skala peta (1:50.000 berarti 1 cm = 500 m), dan tanda batas kawasan untuk kepastian hukum. Perambahan adalah pendudukan kawasan hutan tanpa hak; pembalakan liar adalah penebangan tanpa izin sah; angkutan hasil hutan wajib dokumen sah SKSHH.",
        points: ["Deforestasi ≠ degradasi.", "SKSHH dokumen sah angkutan hasil hutan.", "Skala 1:50.000 → 1 cm = 500 m."],
        sync: "Soal tryout menguji konsep dasar, alat ukur, skala peta, dan hitungan luas/kecepatan patroli.",
      },
      {
        heading: "UU 18/2013 dan tindak pidana kehutanan",
        body: "UU 18/2013 tentang Pencegahan dan Pemberantasan Perusakan Hutan (P3H) melarang pembalakan liar, penggunaan kawasan hutan tanpa izin, menampung/membeli/menjual kayu ilegal, memalsukan dokumen hasil hutan, dan membakar hutan. Korporasi pelaku perusakan hutan dapat dimintai pertanggungjawaban pidana; alat berat yang digunakan dapat disita sebagai barang bukti. Penyidikan dilakukan PPNS Kehutanan dan/atau Polri mengikuti hukum acara pidana: tersangka berhak bantuan hukum dan praduga tak bersalah, alat bukti sah meliputi keterangan saksi, ahli, surat, petunjuk, dan keterangan terdakwa.",
        points: ["UU P3H: korporasi dapat dipidana.", "Barang bukti disita dan dicatat resmi.", "Penyidikan PPNS Kehutanan dan/atau Polri."],
        sync: "Soal tryout berbentuk kasus muatan kayu, dokumen palsu, dan langkah penindakan awal.",
      },
      {
        heading: "Polisi Kehutanan, penyelenggaraan kehutanan, dan Polsus",
        body: "Permenhut P.75/Menhut-II/2014 mengatur Polisi Kehutanan: PNS dengan wewenang kepolisian khusus di bidang kehutanan, bertugas melindungi dan mengamankan hutan, kawasan hutan, dan hasil hutan melalui patroli, penjagaan, dan pemeriksaan dokumen. PP 23/2021 mengatur Penyelenggaraan Kehutanan termasuk perencanaan, pengelolaan, perhutanan sosial, persetujuan berusaha pemanfaatan hutan, dan persetujuan penggunaan kawasan hutan. Perkapolri 9/2021 mengatur Kepolisian Khusus: kepolisian pada instansi pemerintah tertentu dengan wewenang terbatas pada bidang instansinya, berkoordinasi dengan Polri. Integritas petugas: menolak suap, tidak membocorkan jadwal operasi, laporan faktual.",
        points: ["P.75/2014 Polhut; PP 23/2021 Penyelenggaraan Kehutanan; Perkapolri 9/2021 Polsus.", "Wewenang Polsus terbatas bidang instansi.", "Integritas: tolak suap, laporan faktual."],
        sync: "Soal tryout menguji tugas Polhut, patroli, pemeriksaan dokumen, dan integritas.",
      },
    ],
  },
  {
    id: "skb-polhut-terampil",
    track: "skb",
    title: "SKB Polisi Kehutanan Terampil",
    subtitle: "SKB · Kehutanan · B/5457/2024 no. 395",
    info: INFO("Bagian dari 60.000 formasi Polhut (SLTA 21.000 · D-III 18.000 · S-1 21.000)"),
    intro:
      "Materi pokok Polisi Kehutanan Terampil (B/5457/2024 no. 395): Kemampuan Umum meliputi UU 20/2023, wawasan kehutanan, pengetahuan umum, UU 41/1999, PP 23/2021, dan UU 5/1990. Kemampuan Khusus meliputi UU 18/2013, Permenhut P.75/Menhut-II/2014, Perkapolri 9/2021, tugas pokok fungsi dan peran Polhut, operasi fungsional pengamanan hutan dan peredaran hasil hutan, kesamaptaan, penanganan kebakaran hutan, penjagaan, patroli, dan keterampilan teknis. " +
      SUMBER,
    tips: [
      "Kuasai operasi fungsional dan gabungan, pemeriksaan SKSHH (jenis, volume, asal, tujuan, masa berlaku), dan tata usaha hasil hutan.",
      "Latih keterampilan teknis: peta topografi, koordinat UTM, volume kayu, GPS, kamera jebak, citra satelit.",
      "Pahami kesamaptaan, pertolongan pertama lapangan, penjagaan pos, register, dan serah terima jaga.",
      "Penanganan karhutla: pemadaman dini, sekat bakar, pompa jinjing, mopping up, keselamatan tim.",
    ],
    topics: [
      "Umum: UU 20/2023, Wawasan Kehutanan, Pengetahuan Umum",
      "Umum: UU 41/1999, PP 23/2021, UU 5/1990",
      "Khusus: UU 18/2013, Permenhut P.75/2014, Perkapolri 9/2021",
      "Khusus: Tugas Pokok, Fungsi dan Peran Polisi Kehutanan",
      "Khusus: Operasi Fungsional Pengamanan Hutan dan Peredaran Hasil Hutan",
      "Khusus: Kesamaptaan",
      "Khusus: Penanganan Kebakaran Hutan",
      "Khusus: Penjagaan dan Patroli",
      "Khusus: Keterampilan Teknis",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Polisi Kehutanan Terampil berisi 100 soal orisinal (50 Umum + 50 Khusus) mengikuti materi pokok B/5457/2024 no. 395, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Wawasan kehutanan dan pengelolaan lestari",
        body: "Pengelolaan hutan lestari menyeimbangkan aspek ekologi, ekonomi, dan sosial. Pengukuhan kawasan hutan meliputi penunjukan, penataan batas, pemetaan, dan penetapan sehingga kawasan memiliki kepastian hukum. Kesatuan Pengelolaan Hutan (KPH) mengelola hutan di tingkat tapak. Konsep penting: hutan primer dan sekunder, spesies endemik dan invasif, koridor satwa, fragmentasi habitat, konflik manusia-satwa, mangrove pelindung pantai, gambut penyimpan karbon yang rusak oleh drainase berlebihan, serta perhutanan sosial untuk masyarakat setempat.",
        points: ["Lestari = ekologi + ekonomi + sosial.", "KPH pengelola tingkat tapak.", "Fragmentasi mengisolasi populasi satwa."],
        sync: "Soal tryout menguji wawasan kehutanan, KPH, gambut, mangrove, dan konflik satwa.",
        examples: [{ question: "Kontur yang rapat pada peta topografi menunjukkan lereng …", options: ["Landai", "Curam", "Datar", "Berair"], answerIndex: 1, explanation: "Kontur rapat berarti perubahan ketinggian cepat: lereng curam." }],
      },
      {
        heading: "Operasi pengamanan dan peredaran hasil hutan",
        body: "Operasi fungsional dilaksanakan rutin oleh Polhut sesuai rencana; operasi gabungan melibatkan Polri dan instansi terkait, diawali briefing tugas, sasaran, dan keselamatan. Pemeriksaan angkutan hasil hutan memeriksa kesesuaian jenis, jumlah/volume, asal, tujuan, dan masa berlaku SKSHH — dokumen kedaluwarsa tidak sah. Tata usaha hasil hutan mengawasi legalitas peredaran; penandaan kayu untuk ketertelusuran asal-usul. Stok penampungan yang jauh melebihi dokumen masuk menunjukkan dugaan kayu ilegal. Barang sitaan diamankan di tempat aman dan tercatat dengan berita acara penyitaan.",
        points: ["Periksa SKSHH: jenis, volume, asal, tujuan, masa berlaku.", "Kelebihan stok = dugaan kayu ilegal.", "Sitaan aman dan tercatat resmi."],
        sync: "Soal tryout berbentuk kasus dokumen, stok penampungan, dan operasi gabungan.",
      },
      {
        heading: "Kesamaptaan, penjagaan, dan patroli",
        body: "Kesamaptaan meliputi kesiapan fisik, mental, dan keterampilan lapangan, dijaga dengan latihan berkala. Pertolongan pertama: pingsan karena panas dipindahkan ke tempat teduh dan diberi cairan bila sadar; gigitan ular berbisa diimobilisasi dan segera dievakuasi ke fasilitas kesehatan — jangan diiris atau disedot. Penjagaan pos mencatat kejadian dalam buku register dan serah terima disertai pemeriksaan inventaris. Patroli preventif mencegah gangguan, patroli represif menindak pelaku; rute bervariasi mencakup titik rawan agar tidak mudah ditebak, temuan didokumentasikan dengan foto berkoordinat dan waktu.",
        points: ["Gigitan ular: imobilisasi + evakuasi.", "Register pos dan serah terima inventaris.", "Rute patroli bervariasi, titik rawan."],
        sync: "Soal tryout menguji kesamaptaan, P3K lapangan, pos jaga, dan strategi patroli.",
      },
      {
        heading: "Penanganan kebakaran hutan dan keterampilan teknis",
        body: "Pemadaman dini saat api kecil mencegah kebakaran besar. Teknik: pemadaman langsung pada tepi api yang aman, sekat bakar memutus bahan bakar, pompa jinjing menyemprotkan air, mopping up mendinginkan sisa bara. Keselamatan: perhatikan arah angin, jalur evakuasi, komunikasi tim, dan APD lengkap; api tajuk berangin kencang berbahaya didekati. Keterampilan teknis: membaca peta dan kontur, koordinat UTM dalam meter, volume kayu dari diameter dan panjang, GPS, kamera jebak, dan citra satelit untuk perubahan tutupan hutan dan hotspot.",
        points: ["Pemadaman dini, sekat bakar, mopping up.", "UTM satuan meter; volume dari diameter × panjang.", "Keselamatan tim di atas segalanya."],
        sync: "Soal tryout menguji teknik pemadaman, hitungan volume kayu, peta, dan GPS.",
      },
    ],
  },
  {
    id: "skb-manggala-agni",
    track: "skb",
    title: "SKB Manggala Agni Terampil",
    subtitle: "SKB · Kehutanan · B/5457/2024 no. 144",
    info: INFO("5.465 formasi Manggala Agni"),
    intro:
      "Materi pokok Manggala Agni Terampil (B/5457/2024 no. 144): Kemampuan Umum meliputi wawasan regulasi dan wawasan umum lingkungan hidup dan kehutanan, pengendalian kebakaran hutan dan lahan, serta jabatan fungsional Manggala Agni. Kemampuan Khusus meliputi pendampingan pencegahan karhutla, pemeliharaan sekat bakar/sekat kanal/embung/kantong air, penyadartahuan, sistem peringatan dan deteksi dini, patroli pencegahan, groundcheck hotspot, pemadaman darat, dukungan pemadaman udara, evakuasi korban, inventarisasi areal bekas karhutla, dan inovasi pengendalian karhutla. " +
      SUMBER,
    tips: [
      "Kuasai segitiga api, tipe kebakaran (permukaan, tajuk, bawah tanah/gambut), dan perilaku api (kepala, sayap, ekor).",
      "Pahami gambut: rewetting, sekat kanal, embung dan kantong air sebagai sumber air pemadaman.",
      "Hotspot satelit wajib groundcheck; laporan memuat koordinat, kondisi api, luas, vegetasi, tindakan.",
      "Keselamatan pemadaman: APD, zona aman, jalur evakuasi, komunikasi, rotasi regu, hidrasi.",
    ],
    topics: [
      "Umum: Regulasi Lingkungan Hidup dan Kehutanan",
      "Umum: Regulasi Pengendalian Kebakaran Hutan dan Lahan",
      "Umum: Regulasi Jabatan Fungsional Manggala Agni",
      "Umum: Wawasan Umum Lingkungan Hidup, Kehutanan, dan Karhutla",
      "Khusus: Pendampingan dan Penyadartahuan Pencegahan Karhutla",
      "Khusus: Pemeliharaan Sekat Bakar, Sekat Kanal, Embung, Kantong Air",
      "Khusus: Sistem Peringatan dan Deteksi Dini, Patroli Pencegahan",
      "Khusus: Groundcheck Hotspot",
      "Khusus: Pemadaman Darat dan Dukungan Pemadaman Udara",
      "Khusus: Evakuasi Korban, Inventarisasi Bekas Karhutla, Inovasi",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Manggala Agni berisi 100 soal orisinal (50 Umum + 50 Khusus) mengikuti materi pokok B/5457/2024 no. 144, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Dasar kebakaran hutan dan lahan",
        body: "Api memerlukan segitiga api: bahan bakar, oksigen, sumber panas. Tipe kebakaran: permukaan (serasah dan tumbuhan bawah), tajuk (menyebar di pucuk pohon dibantu angin), dan bawah tanah pada gambut yang membara lama. Perilaku api dipengaruhi bahan bakar, cuaca, dan topografi; kepala api menyebar tercepat searah angin, sayap ke samping, ekor melawan angin dan lambat. Api lebih cepat menanjak lereng karena memanaskan bahan bakar di atasnya. Kemarau panjang, kelembapan rendah, angin kencang, dan El Niño meningkatkan bahaya karhutla. Asap mengganggu pernapasan terutama anak, lansia, ibu hamil, dan penderita asma; kualitas udara diinformasikan melalui ISPU.",
        points: ["Segitiga api dan tiga tipe kebakaran.", "Head fire tercepat searah angin.", "Gambut terbakar di bawah permukaan."],
        sync: "Soal tryout menguji segitiga api, tipe dan perilaku api, cuaca, dan dampak asap.",
        examples: [{ question: "Pompa mengalirkan 200 liter/menit. Dalam 30 menit air yang dialirkan adalah …", options: ["600 liter", "6.000 liter", "60.000 liter", "3.000 liter"], answerIndex: 1, explanation: "200 × 30 = 6.000 liter." }],
      },
      {
        heading: "Pencegahan, deteksi dini, dan patroli",
        body: "Pencegahan melalui pendampingan dan penyadartahuan masyarakat: larangan membakar, dampak asap, sanksi, dan alternatif pembukaan lahan tanpa bakar (mekanis/manual, sisa vegetasi menjadi kompos/mulsa), dibantu Masyarakat Peduli Api (MPA). Sarana pencegahan dipelihara: sekat bakar dibersihkan dari bahan bakar, sekat kanal menahan air agar gambut basah (rewetting), embung dan kantong air menampung air pemadaman. Deteksi dini memanfaatkan hotspot satelit, data cuaca, menara pengawas, dan laporan masyarakat; hotspot bukan pasti kebakaran sehingga wajib groundcheck. Patroli pencegahan ditingkatkan pada musim kemarau memeriksa titik rawan, sekat, dan sumber air.",
        points: ["Alternatif tanpa bakar: mekanis + kompos.", "Sekat kanal dan rewetting menjaga gambut basah.", "Hotspot wajib groundcheck."],
        sync: "Soal tryout menguji pencegahan, sarana karhutla, deteksi dini, dan patroli.",
      },
      {
        heading: "Pemadaman darat dan udara",
        body: "Pemadaman langsung (direct attack) pada tepi api yang aman didekati; pemadaman tidak langsung membuat sekat bakar di depan laju api; backfiring hanya oleh petugas terlatih secara terkendali. Prioritas: keselamatan manusia, permukiman, lalu hutan/lahan. Peralatan: pompa jinjing, selang, nozzle (kabut untuk pendinginan/perlindungan), gepyok, sekop, dan APD lengkap. Kebakaran gambut memerlukan pembasahan menyeluruh hingga dingin, bukan sekali siram permukaan. Dukungan udara water bombing efektif bila dikoordinasikan tim darat, dengan area jatuhan air bebas personel dan warga. Posko mengoordinasikan data, personel, dan logistik; rotasi regu mencegah kelelahan.",
        points: ["Direct vs indirect attack.", "Gambut dibasahi menyeluruh.", "Water bombing terkoordinasi darat."],
        sync: "Soal tryout berbentuk kasus pemadaman, peralatan, hitungan air/selang/regu, dan keselamatan.",
      },
      {
        heading: "Evakuasi, inventarisasi bekas karhutla, dan inovasi",
        body: "Evakuasi korban diprioritaskan bagi warga terdampak asap/api terutama kelompok rentan, ke udara bersih dan fasilitas kesehatan bila bergejala sesak napas. Setelah api benar-benar padam dan area aman, inventarisasi areal bekas karhutla mencatat luas terbakar (GPS/citra satelit dan verifikasi), jenis vegetasi, tingkat kerusakan, dan kebutuhan pemulihan berupa rehabilitasi vegetasi dan pembasahan gambut. Perusahaan pemegang izin wajib memiliki sarana pengendalian karhutla dan bertanggung jawab atas kebakaran di arealnya. Inovasi pengendalian karhutla contohnya aplikasi pelaporan titik api dan patroli berbasis data satelit yang teruji membantu respons lebih cepat.",
        points: ["Evakuasi prioritas kelompok rentan.", "Inventarisasi setelah area aman.", "Inovasi teruji dan aplikatif."],
        sync: "Soal tryout menguji evakuasi, inventarisasi, tanggung jawab perusahaan, dan inovasi.",
      },
    ],
  },
  {
    id: "skb-peh",
    track: "skb",
    title: "SKB Pengendali Ekosistem Hutan (PEH) Ahli Pertama",
    subtitle: "SKB · Kehutanan · B/5457/2024 no. 316",
    info: INFO("1.136 formasi Pengendali Ekosistem Hutan"),
    intro:
      "Materi pokok PEH Ahli Pertama (B/5457/2024 no. 316): Kemampuan Umum meliputi wawasan umum jabatan PEH, wawasan umum lingkungan hidup dan kehutanan, peraturan data dan informasi konservasi sumber daya hutan dan ekosistem, serta pengendalian kebakaran hutan dan lahan. Kemampuan Khusus meliputi peraturan data dan informasi PEH, perlindungan dan pengelolaan lingkungan hidup, tata hutan dan penyusunan rencana pengelolaan hutan, konservasi sumber daya hutan dan ekosistem, pengendalian perubahan iklim, serta pengelolaan kawasan suaka alam dan kawasan pelestarian alam. " +
      SUMBER,
    tips: [
      "Kuasai ekologi dasar: produsen-konsumen-pengurai, biodiversitas gen/spesies/ekosistem, endemik vs invasif, suksesi.",
      "Teknik inventarisasi: plot contoh, dbh 1,3 m, transek, kamera jebak, kerapatan populasi, SIG dan penginderaan jauh.",
      "Konservasi in-situ vs ex-situ, zonasi taman nasional, daya dukung wisata, patroli SMART.",
      "Iklim: stok karbon, alometrik biomassa, restorasi gambut 3R, mitigasi dan adaptasi.",
    ],
    topics: [
      "Umum: Wawasan Umum Jabatan PEH",
      "Umum: Wawasan Umum Lingkungan Hidup dan Kehutanan",
      "Umum: Peraturan, Data dan Informasi Konservasi SDH dan Ekosistem",
      "Umum: Pengendalian Kebakaran Hutan dan Lahan",
      "Khusus: Peraturan, Data dan Informasi PEH",
      "Khusus: Perlindungan dan Pengelolaan Lingkungan Hidup",
      "Khusus: Tata Hutan dan Penyusunan Rencana Pengelolaan Hutan",
      "Khusus: Konservasi SDH dan Ekosistem",
      "Khusus: Pengendalian Perubahan Iklim",
      "Khusus: Pengelolaan Kawasan Suaka Alam dan Pelestarian Alam",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB PEH berisi 100 soal orisinal (50 Umum + 50 Khusus) mengikuti materi pokok B/5457/2024 no. 316, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Ekologi hutan dan biodiversitas",
        body: "Ekosistem hutan terdiri atas komponen biotik (pohon, satwa, jamur, mikroba) dan abiotik (tanah, air, udara, cahaya). Tumbuhan hijau adalah produsen utama; energi mengalir melalui rantai makanan dan pengurai mengembalikan unsur hara. Keanekaragaman hayati meliputi tingkat gen, spesies, dan ekosistem. Spesies endemik hanya ditemukan alami di wilayah tertentu, sedangkan spesies invasif menggeser spesies asli. Habitat adalah tempat hidup alami; relung ekologi adalah peran spesies. Suksesi adalah perubahan komunitas bertahap menuju stabil; hutan primer masih alami, hutan sekunder tumbuh pascagangguan. Monokultur berisiko hama meluas dan biodiversitas rendah; agroforestri memadukan pohon dengan pertanian.",
        points: ["Biotik + abiotik; produsen tumbuhan hijau.", "Endemik vs invasif.", "Suksesi, hutan primer/sekunder."],
        sync: "Soal tryout menguji ekologi dasar, biodiversitas, dan tipe hutan.",
        examples: [{ question: "Plot 20 m × 20 m luasnya …", options: ["0,04 hektare", "0,4 hektare", "4 hektare", "400 hektare"], answerIndex: 0, explanation: "400 m² = 0,04 ha." }],
      },
      {
        heading: "Inventarisasi, data, dan informasi ekosistem",
        body: "Inventarisasi flora-fauna mengetahui jenis dan kelimpahan spesies. Plot contoh mengukur tegakan mewakili areal luas; diameter setinggi dada (dbh) diukur 1,3 m; luas bidang dasar dari penampang batang per hektare. Transek garis untuk survei vegetasi dan satwa; kamera jebak memantau satwa sulit diamati; jejak dan kotoran adalah tanda keberadaan satwa. Kerapatan populasi adalah individu per satuan luas. SIG mengelola data spasial dan penginderaan jauh memantau tutupan hutan, kebakaran, dan perubahan lahan. Data konservasi harus akurat, mutakhir, dan dapat dipertanggungjawabkan; etika PEH melarang manipulasi data.",
        points: ["Dbh 1,3 m; plot contoh mewakili areal.", "Kerapatan = individu per luas.", "SIG dan citra satelit untuk data spasial."],
        sync: "Soal tryout menguji teknik inventarisasi dan hitungan plot/kerapatan/tutupan.",
      },
      {
        heading: "Tata hutan, lingkungan hidup, dan konservasi",
        body: "Tata hutan menata ruang hutan berdasarkan fungsi dan rencana pengelolaan; rencana jangka panjang memuat visi, misi, dan program kawasan. Blok kawasan konservasi dibagi menurut fungsi ekosistem dan pemanfaatan yang diperbolehkan. Perlindungan lingkungan hidup berprinsip pencegahan pencemaran/kerusakan; AMDAL untuk kegiatan berdampak penting; limbah diolah sesuai baku mutu. Konservasi in-situ di habitat alami, ex-situ di penangkaran/kebun raya berizin dengan standar kesejahteraan satwa. Pelepasliaran dan translokasi memerlukan kajian kesehatan, perilaku, genetik, dan habitat. Ancaman kawasan: perambahan, perburuan, kebakaran, invasif, pencemaran; patroli SMART mencatat dan menganalisis data pengamanan.",
        points: ["Tata hutan dan blok pengelolaan.", "AMDAL dampak penting.", "In-situ vs ex-situ."],
        sync: "Soal tryout menguji tata hutan, AMDAL, konservasi, dan ancaman kawasan.",
      },
      {
        heading: "Perubahan iklim dan pengelolaan KSA/KPA",
        body: "Karbon hutan tersimpan pada biomassa, tanah, serasah, dan kayu mati; deforestasi dan kebakaran gambut melepaskan emisi besar. Mitigasi: mengurangi deforestasi/degradasi dan menanam kembali hutan; adaptasi: jenis tahan kekeringan dan konektivitas habitat. Biomassa diukur dengan persamaan alometrik dari diameter dan tinggi. Restorasi gambut meliputi pembasahan, penanaman kembali, dan kesejahteraan masyarakat (3R). Pengelolaan kawasan suaka alam dan pelestarian alam mengutamakan kelestarian ekosistem: zona inti taman nasional perlindungan mutlak, zona pemanfaatan untuk wisata terbatas sesuai daya dukung, penelitian berizin, dan restorasi dengan jenis asli serta pemantauan keberhasilan tumbuh.",
        points: ["Mitigasi vs adaptasi iklim.", "Restorasi gambut 3R.", "Zona inti mutlak, pemanfaatan terbatas."],
        sync: "Soal tryout menguji karbon, alometrik, restorasi, dan zonasi kawasan.",
      },
    ],
  },
  {
    id: "skb-penyuluh-kehutanan",
    track: "skb",
    title: "SKB Penyuluh Kehutanan Ahli Pertama",
    subtitle: "SKB · Kehutanan · B/5457/2024 no. 362",
    info: INFO("1.147 formasi Penyuluh Kehutanan"),
    intro:
      "Materi pokok Penyuluh Kehutanan Ahli Pertama (B/5457/2024 no. 362): Kemampuan Umum meliputi wawasan umum perencanaan penyuluhan, penyebarluasan informasi, pendampingan pemberdayaan sasaran, pengembangan sistem penyuluhan, serta pemantauan evaluasi dan pelaporan penyuluhan kehutanan. Kemampuan Khusus adalah teknis kelima bidang tersebut. Sasaran penyuluhan antara lain petani hutan, Kelompok Tani Hutan (KTH), dan masyarakat sekitar hutan, termasuk pengelola perhutanan sosial. " +
      SUMBER,
    tips: [
      "Prinsip penyuluhan: partisipatif, dialogis, bahasa sederhana, sesuai kebutuhan sasaran.",
      "Metode perorangan, kelompok (diskusi, sekolah lapang), dan massal; demplot sebagai contoh praktik.",
      "Perencanaan berbasis identifikasi kebutuhan; programa dan rencana kerja dengan indikator terukur.",
      "Pendampingan KTH: kelembagaan, rencana usaha, pembukuan, pemasaran, legalitas kayu, etika anti-suap.",
    ],
    topics: [
      "Umum: Perencanaan Penyuluhan Kehutanan",
      "Umum: Penyebarluasan Informasi Penyuluhan Kehutanan",
      "Umum: Pendampingan Pemberdayaan Sasaran Penyuluhan",
      "Umum: Pengembangan Sistem Penyuluhan Kehutanan",
      "Umum: Pemantauan, Evaluasi dan Pelaporan Penyuluhan",
      "Khusus: Teknis Perencanaan Penyuluhan",
      "Khusus: Teknis Penyebarluasan Informasi",
      "Khusus: Teknis Pendampingan Pemberdayaan Sasaran",
      "Khusus: Teknis Pengembangan Sistem Penyuluhan",
      "Khusus: Teknis Pemantauan, Evaluasi dan Pelaporan",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Penyuluh Kehutanan berisi 100 soal orisinal (50 Umum + 50 Khusus) mengikuti materi pokok B/5457/2024 no. 362, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Dasar dan perencanaan penyuluhan kehutanan",
        body: "Penyuluhan kehutanan meningkatkan pengetahuan, keterampilan, dan sikap masyarakat sasaran — petani hutan, Kelompok Tani Hutan, masyarakat sekitar hutan — dalam pengelolaan hutan lestari, termasuk perhutanan sosial (hutan kemasyarakatan, hutan desa, hutan tanaman rakyat, kemitraan kehutanan) yang memberi akses kelola legal kepada masyarakat. Penyuluhan yang baik partisipatif dan dialogis dengan bahasa sederhana. Perencanaan diawali identifikasi potensi wilayah dan kebutuhan sasaran melalui survei, diskusi, dan pengamatan; hasilnya dituangkan dalam programa penyuluhan dan rencana kerja berisi tujuan spesifik terukur, sasaran, materi, metode, waktu, indikator keberhasilan, dan biaya. Adopsi inovasi melalui tahap sadar, minat, menilai, mencoba, menerapkan.",
        points: ["Sasaran: KTH dan masyarakat sekitar hutan.", "Perencanaan dari identifikasi kebutuhan.", "Tujuan spesifik dan terukur."],
        sync: "Soal tryout menguji sasaran, perhutanan sosial, programa, dan adopsi inovasi.",
        examples: [{ question: "Biaya usaha kelompok Rp4 juta dan penerimaan Rp5,5 juta. Keuntungannya …", options: ["Rp500 ribu", "Rp1,5 juta", "Rp4 juta", "Rp9,5 juta"], answerIndex: 1, explanation: "5,5 − 4 = 1,5 juta." }],
      },
      {
        heading: "Metode dan penyebarluasan informasi",
        body: "Metode perorangan: kunjungan rumah/kebun dan konsultasi. Metode kelompok: diskusi kelompok dan sekolah lapang (praktik langsung di lapangan). Metode massal: radio, televisi, media sosial, kampanye. Media penyuluhan meliputi poster, leaflet, video fokus satu pesan, dan demonstrasi plot (demplot) sebagai contoh praktik langsung. Informasi yang disebarluaskan harus benar dan jelas sumbernya; hoaks diluruskan dengan informasi resmi. Materi yang sering disuluhkan: pencegahan karhutla dan lahan tanpa bakar, agroforestri, hasil hutan bukan kayu (madu, rotan, bambu, tanaman obat), rehabilitasi lahan kritis, dan mitigasi konflik satwa. Kearifan lokal dihargai dan dipadukan dengan ilmu kehutanan.",
        points: ["Perorangan, kelompok, massal.", "Demplot contoh praktik langsung.", "Informasi benar bersumber resmi."],
        sync: "Soal tryout menguji metode, media, dan materi penyuluhan.",
      },
      {
        heading: "Pendampingan pemberdayaan sasaran",
        body: "Pendampingan bertujuan masyarakat mandiri mengelola usaha dan hutan lestari. Penguatan kelembagaan KTH meliputi AD/ART, kepengurusan, pertemuan rutin, dan pembukuan transparan. Rencana usaha memuat produk, pasar, modal, analisis biaya-penerimaan-keuntungan, dan risiko. Koperasi memperkuat modal, pemasaran, dan posisi tawar; kemitraan dituangkan dalam perjanjian tertulis; harga jual berdasarkan biaya, kualitas, dan pasar. Partisipasi perempuan dan pemuda didorong setara. Legalitas kayu hutan rakyat dibuktikan dokumen asal usul dan verifikasi legalitas agar kayu dapat dipasarkan sah. Bantuan program disalurkan transparan tepat sasaran; etika penyuluh melarang suap dan keuntungan pribadi dari bantuan.",
        points: ["Kelembagaan dan pembukuan transparan.", "Analisis usaha: biaya, penerimaan, untung.", "Legalitas kayu dan etika anti-suap."],
        sync: "Soal tryout berbentuk kasus usaha KTH, hitungan keuntungan, dan etika penyuluh.",
      },
      {
        heading: "Sistem penyuluhan serta pemantauan dan evaluasi",
        body: "Sistem penyuluhan meliputi kelembagaan, ketenagaan, penyelenggaraan, dan sarana prasarana. Selain penyuluh PNS ada penyuluh swadaya (pelaku utama/usaha dari masyarakat) dan penyuluh swasta (dunia usaha/lembaga nonpemerintah). Kompetensi penyuluh: pengetahuan teknis, komunikasi, dan fasilitasi pemberdayaan — mendengarkan aktif, bertanya menggali pendapat, bahasa tubuh ramah. Pemantauan memastikan kegiatan sesuai rencana; evaluasi menilai perubahan pengetahuan, sikap, keterampilan, dan praktik sasaran, antara lain dengan kuesioner sebelum-sesudah. Buku kerja mencatat kegiatan, materi, peserta, tindak lanjut; laporan faktual berdata disampaikan tepat waktu; data sasaran dijaga kerahasiaan dan keakuratannya.",
        points: ["Penyuluh PNS, swadaya, swasta.", "Evaluasi perubahan sasaran.", "Laporan faktual tepat waktu."],
        sync: "Soal tryout menguji sistem penyuluhan, fasilitasi, monev, dan hitungan persentase.",
      },
    ],
  },
];
