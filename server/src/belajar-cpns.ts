// Perluasan materi Belajar CPNS (v8, 2026-12-08): sub-topik tambahan TWK,
// TIU, TKP sesuai kisi-kisi KepmenPANRB No. 674 Tahun 2026, contoh soal
// orisinal dengan pembahasan langkah demi langkah, jebakan umum, strategi
// ujian, dan halaman "Strategi Lolos CPNS". Angka passing grade dan struktur
// SKD berasal dari laporan riset terverifikasi 2026-12-08; target skor aman
// dan alokasi waktu adalah rekomendasi latihan yang diturunkan dari angka
// resmi itu, bukan jaminan kelulusan.

import type { BelajarPage, BelajarSection } from "./belajar";

/** Kalimat tambahan untuk intro halaman TWK/TIU/TKP yang sudah ada. */
export const CPNS_EXTRA_INTRO: Record<string, string> = {
  twk:
    "Di halaman ini materinya diperluas jauh lebih dalam: Empat Konsensus Kebangsaan, isi tiap alinea Pembukaan UUD 1945, HAM, lembaga negara, Bahasa Indonesia, sampai strategi mencapai passing grade 65 dengan aman. Setiap bagian dilengkapi contoh soal yang bisa kamu jawab dulu sebelum melihat pembahasannya.",
  tiu:
    "Di halaman ini materinya diperluas jauh lebih dalam: penalaran analitis, berhitung cepat, deret lanjutan, perbandingan dan KPK/FPB, soal cerita, figural, sampai strategi waktu agar passing grade 80 tercapai dengan aman. Setiap bagian dilengkapi contoh soal yang bisa kamu jawab dulu sebelum melihat pembahasannya.",
  tkp:
    "TKP adalah subtes terbesar SKD (45 soal, nilai maksimal 225) dan passing grade-nya paling tinggi secara persentase, jadi subtes ini sangat menentukan. Di halaman ini tiap aspek dibahas lebih dalam dengan contoh situasi, cara membedakan jawaban berbobot 4 dan 5, jebakan umum, dan strategi waktunya.",
};

/** Topik checklist tambahan (ditambahkan di akhir agar progres lama tetap pas). */
export const CPNS_EXTRA_TOPICS: Record<string, string[]> = {
  twk: [
    "Empat Konsensus Kebangsaan sebagai satu kesatuan",
    "Pembukaan UUD 1945: isi keempat alinea",
    "HAM Pasal 28A–28J & kewajiban warga negara",
    "Lembaga negara: Mahkamah Konstitusi vs Mahkamah Agung",
    "Pasal 33 & 34: perekonomian dan kesejahteraan sosial",
    "Bahasa Indonesia: kata baku & kalimat efektif dasar",
    "Sejarah pergerakan: Sumpah Pemuda, BPUPKI, PPKI, Proklamasi",
    "Nasionalisme dalam soal situasi: bangsa di atas golongan",
    "Integritas dalam soal situasi: gratifikasi & titip absen",
    "Bela negara masa kini: hoaks, persatuan, ruang digital",
    "Wawasan Nusantara & negara kepulauan",
    "Strategi TWK: target skor aman & jebakan opsi",
  ],
  tiu: [
    "Verbal analitis: urutan, posisi, dan jadwal",
    "Verbal induktif: menarik kesimpulan dari pola/data",
    "Verbal: analogi kata, sinonim, antonim, pengelompokan",
    "Berhitung cepat: persen, pecahan, pangkat, akar, estimasi",
    "Deret lanjutan: selang-seling & operasi bergantian",
    "Deret kuadrat/kubik dan selisih bertingkat",
    "KPK & FPB dalam soal cerita",
    "Aritmetika sosial: diskon bertingkat, untung, rugi",
    "Soal cerita: jarak, kecepatan, waktu, berpapasan",
    "Figural: matriks 3×3 dan ketidaksamaan gambar",
    "Strategi TIU: target skor aman, aturan melewati soal sulit",
  ],
  tkp: [
    "Pelayanan publik mendalam: antrean, berkas, warga marah",
    "Jejaring kerja mendalam: relasi, ide berbeda, konflik tim",
    "Sosial budaya mendalam: adat setempat & adaptasi",
    "TIK mendalam: sistem baru, keamanan data, hoaks",
    "Profesionalisme mendalam: target, kesalahan, disiplin",
    "Anti radikalisme mendalam: hasutan & jalur resmi",
    "Integritas: gratifikasi, pungli, titip absen",
    "Membedakan jawaban berbobot 4 dan 5",
    "Mengeliminasi opsi berbobot 1–2 dengan cepat",
    "Strategi waktu TKP & target rata-rata bobot",
    "Jebakan TKP: terlalu kaku vs melanggar aturan",
  ],
};

/** Tips tambahan per halaman CPNS. */
export const CPNS_EXTRA_TIPS: Record<string, string[]> = {
  twk: [
    "Target aman latihan TWK: 17–18 jawaban benar (skor 85–90), jauh di atas passing grade 65 yang setara 13 benar.",
    "Soal situasi TWK: coret opsi yang menguntungkan diri sendiri atau golongan tertentu lebih dulu.",
    "Tanggal yang sering tertukar: 1 Juni 1945 (pidato Soekarno), 22 Juni 1945 (Piagam Jakarta), 18 Agustus 1945 (Pancasila disahkan PPKI).",
  ],
  tiu: [
    "Target aman latihan TIU: 20–22 jawaban benar (skor 100–110), di atas passing grade 80 yang setara 16 benar.",
    "Aturan lewati: bila satu soal TIU belum ketemu jalannya setelah sekitar 90 detik, tandai dan lanjut — kembali lagi bila waktu tersisa.",
    "Salah dan kosong sama-sama 0 di TIU, jadi di akhir waktu isi tebakan terbaikmu untuk soal yang masih kosong.",
  ],
  tkp: [
    "Target aman latihan TKP: skor 185–200, artinya rata-rata bobot sekitar 4,1–4,4 per soal.",
    "Cara cepat: coret opsi pasif/menyalahkan orang lain (bobot 1–2), lalu pilih yang paling proaktif dan tetap sesuai aturan (bobot 5).",
    "TKP tidak butuh hitungan, jadi kerjakan dengan ritme cepat dan jangan menghabiskan waktu ujian di sini.",
  ],
};

export const CPNS_EXTRA_SECTIONS: Record<string, BelajarSection[]> = {
  twk: [
    {
      heading: "Empat Konsensus Kebangsaan: peta besar TWK",
      body: "Kisi-kisi CPNS 2026 memakai istilah Empat Konsensus Kebangsaan untuk empat hal yang menjadi kesepakatan dasar bangsa: Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika. Istilah ini menggantikan sebutan lama Pilar Negara. Hampir semua soal TWK bisa dipetakan ke salah satu dari empat ini, ditambah Nasionalisme, Integritas, Bela Negara, dan Bahasa Indonesia. Kalau kamu tahu soal sedang menguji konsensus yang mana, opsi pengecoh biasanya langsung terlihat.",
      points: [
        "Pancasila = dasar negara dan pandangan hidup bangsa.",
        "UUD NRI 1945 = hukum dasar tertulis; Pembukaannya memuat rumusan Pancasila.",
        "NKRI = bentuk negara kesatuan berbentuk republik dan negara kepulauan.",
        "Bhinneka Tunggal Ika = semboyan persatuan dalam keberagaman, dari Kakawin Sutasoma karya Mpu Tantular.",
        "Soal yang menyebut perbedaan suku, agama, budaya hampir selalu mengarah ke Bhinneka Tunggal Ika atau sila ke-3.",
      ],
      traps: [
        "Menjawab Pancasila untuk semua soal kebangsaan, padahal soal menanyakan bentuk negara (NKRI) atau semboyan (Bhinneka Tunggal Ika).",
        "Tertukar istilah lama Pilar Negara dengan istilah resmi kisi-kisi 2026, Empat Konsensus Kebangsaan.",
      ],
      examples: [
        {
          question:
            "Dalam kisi-kisi SKD CPNS 2026, Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika disebut sebagai …",
          options: [
            "Pilar Negara",
            "Empat Konsensus Kebangsaan",
            "Empat Pilar Kebangsaan",
            "Dasar Negara",
            "Wawasan Nusantara",
          ],
          answerIndex: 1,
          explanation:
            "Langkahnya: ingat istilah resmi terbaru. Kisi-kisi 2026 (KepmenPANRB No. 674 Tahun 2026) mengganti istilah lama Pilar Negara menjadi Empat Konsensus Kebangsaan. Opsi A dan C adalah istilah lama/pengecoh, D hanya merujuk Pancasila, E adalah cara pandang bangsa tentang wilayahnya.",
        },
      ],
      sync: "Pemetaan empat konsensus ini membantu menjawab soal TWK tryout yang menanyakan dasar negara, bentuk negara, dan semboyan secara bergantian.",
    },
    {
      heading: "Pancasila mendalam: sejarah rumusan dan pengamalan",
      body: "Rumusan Pancasila mengalami perjalanan: pidato Soekarno 1 Juni 1945 (diperingati sebagai Hari Lahir Pancasila), Piagam Jakarta 22 Juni 1945, lalu rumusan resmi yang disahkan PPKI pada 18 Agustus 1945 dan tercantum dalam Pembukaan UUD 1945 alinea keempat. Soal pengamalan sila bekerja dengan kata kunci: ketuhanan dan toleransi beragama (sila 1), kemanusiaan dan keadilan terhadap sesama (sila 2), persatuan dan kepentingan bangsa (sila 3), musyawarah dan perwakilan (sila 4), keadilan sosial dan kesejahteraan bersama (sila 5).",
      points: [
        "Lambang tiap sila: bintang, rantai, pohon beringin, kepala banteng, padi dan kapas.",
        "Sila ke-4 menekankan musyawarah untuk mufakat dan hikmat kebijaksanaan dalam perwakilan.",
        "Sila ke-5 menekankan keadilan sosial: pemerataan, kesejahteraan, dan tidak bergaya hidup mewah berlebihan.",
        "Jika dua sila terasa cocok, pilih yang kata kuncinya paling spesifik disebut dalam soal.",
      ],
      traps: [
        "Tertukar 1 Juni (pidato), 22 Juni (Piagam Jakarta), dan 18 Agustus (disahkan PPKI).",
        "Memilih sila ke-2 untuk soal toleransi beragama, padahal kata kuncinya ketuhanan (sila ke-1).",
      ],
      examples: [
        {
          question:
            "Warga sebuah kampung yang berbeda-beda agama saling menjaga keamanan dan ketenangan saat tetangganya menjalankan ibadah. Perilaku tersebut terutama mencerminkan pengamalan Pancasila sila …",
          options: ["Kesatu", "Kedua", "Ketiga", "Keempat", "Kelima"],
          answerIndex: 0,
          explanation:
            "Cari kata kuncinya: berbeda agama dan ibadah. Itu wilayah ketuhanan dan toleransi beragama, yaitu sila kesatu (Ketuhanan Yang Maha Esa). Sila kedua tentang kemanusiaan secara umum, sila ketiga persatuan, sila keempat musyawarah, sila kelima keadilan sosial.",
        },
      ],
      sync: "Soal pengamalan sila dengan pola kata kunci seperti ini adalah tipe TWK yang paling sering muncul di tryout gratis maupun Paket 1–5.",
    },
    {
      heading: "Pembukaan UUD 1945: isi keempat alinea",
      body: "Pembukaan UUD 1945 terdiri dari empat alinea dan tidak ikut diubah dalam amandemen. Alinea pertama menyatakan kemerdekaan adalah hak segala bangsa dan penjajahan harus dihapuskan. Alinea kedua menceritakan perjuangan kemerdekaan dan cita-cita negara yang merdeka, bersatu, berdaulat, adil, dan makmur. Alinea ketiga adalah pernyataan kemerdekaan atas berkat rahmat Allah Yang Maha Kuasa. Alinea keempat memuat tujuan negara dan rumusan Pancasila sebagai dasar negara.",
      points: [
        "Tujuan negara di alinea keempat: melindungi segenap bangsa, memajukan kesejahteraan umum, mencerdaskan kehidupan bangsa, dan ikut melaksanakan ketertiban dunia.",
        "Rumusan resmi Pancasila ada di alinea keempat Pembukaan.",
        "Amandemen UUD dilakukan 4 kali (1999, 2000, 2001, 2002) dan hanya mengubah batang tubuh, bukan Pembukaan.",
      ],
      traps: [
        "Mengira pernyataan kemerdekaan ada di alinea pertama, padahal alinea pertama berisi prinsip kemerdekaan hak segala bangsa.",
        "Menyebut tujuan negara berasal dari batang tubuh, padahal ada di alinea keempat Pembukaan.",
      ],
      examples: [
        {
          question:
            "Pernyataan kemerdekaan Indonesia atas berkat rahmat Allah Yang Maha Kuasa tercantum dalam Pembukaan UUD 1945 alinea …",
          options: ["Kesatu", "Kedua", "Ketiga", "Keempat", "Kelima"],
          answerIndex: 2,
          explanation:
            "Urutkan isinya: alinea 1 prinsip kemerdekaan, alinea 2 perjuangan dan cita-cita, alinea 3 pernyataan kemerdekaan atas berkat rahmat Allah, alinea 4 tujuan negara dan Pancasila. Pembukaan hanya punya empat alinea, jadi opsi kelima pasti salah.",
        },
      ],
      sync: "Soal alinea Pembukaan dan tujuan negara muncul sebagai soal fakta TWK di tryout; hafalkan urutan 1–4 di atas.",
    },
    {
      heading: "HAM dan kewajiban warga negara",
      body: "Hak asasi manusia diatur dalam Pasal 28A sampai 28J UUD 1945, hasil amandemen. Di sisi lain, warga negara juga punya kewajiban: Pasal 27 tentang hak dan kewajiban warga negara, Pasal 30 tentang usaha pertahanan dan keamanan negara, dan Pasal 29 ayat (2) menjamin kemerdekaan tiap penduduk untuk memeluk agamanya dan beribadat menurut agama dan kepercayaannya. Soal TWK sering menguji keseimbangan hak dan kewajiban: hak seseorang berhenti ketika melanggar hak orang lain dan aturan.",
      points: [
        "Pasal 28A–28J = rumpun pasal HAM.",
        "Pasal 29 ayat (2) = jaminan kemerdekaan beragama.",
        "Pasal 30 = pertahanan dan keamanan negara, hak dan kewajiban warga ikut serta di dalamnya.",
        "Pasal 26 mengatur siapa yang menjadi warga negara; Pasal 25A menegaskan Indonesia negara kepulauan.",
      ],
      traps: [
        "Menganggap kebebasan berpendapat boleh dipakai untuk menyebar kebencian atau hoaks tanpa batas.",
        "Tertukar Pasal 29 (agama) dengan Pasal 30 (pertahanan) dan Pasal 31 (pendidikan).",
      ],
      examples: [
        {
          question:
            "Jaminan negara atas kemerdekaan tiap penduduk untuk memeluk agamanya masing-masing dan beribadat menurut agama dan kepercayaannya diatur dalam UUD 1945 Pasal …",
          options: ["27", "29 ayat (2)", "30", "31", "33"],
          answerIndex: 1,
          explanation:
            "Petakan pasalnya: 27 hak-kewajiban warga negara, 29 agama (ayat 2 jaminan kemerdekaan beragama), 30 pertahanan, 31 pendidikan, 33 perekonomian. Kata kunci agama langsung mengarah ke Pasal 29 ayat (2).",
        },
      ],
      sync: "Pasal-pasal kunci ini persis daftar yang berulang ditanyakan di soal TWK tryout; buat kartu hafalan kecil untuk pasal 25A–37.",
    },
    {
      heading: "Lembaga negara: MK, MA, dan pembagian kekuasaan",
      body: "Indonesia membagi kekuasaan agar tidak terpusat pada satu pihak. Yang paling sering tertukar adalah Mahkamah Konstitusi (MK) dan Mahkamah Agung (MA): MK menguji undang-undang terhadap UUD 1945, sedangkan MA menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang. Presiden memegang kekuasaan pemerintahan, DPR memegang kekuasaan membentuk undang-undang bersama Presiden, dan MPR berwenang mengubah dan menetapkan UUD.",
      points: [
        "MK: uji undang-undang terhadap UUD (Pasal 24C).",
        "MA: uji peraturan di bawah undang-undang terhadap undang-undang.",
        "Perubahan UUD diatur Pasal 37 dan dilakukan MPR.",
        "Pasal 1 ayat (2): kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD; ayat (3): Indonesia negara hukum.",
      ],
      traps: [
        "Menjawab MA untuk pengujian undang-undang terhadap UUD, padahal itu kewenangan MK.",
        "Mengira Pembukaan UUD bisa diamandemen seperti pasal-pasal batang tubuh.",
      ],
      examples: [
        {
          question:
            "Sebuah undang-undang diduga bertentangan dengan UUD 1945. Lembaga yang berwenang menguji undang-undang tersebut adalah …",
          options: [
            "Mahkamah Agung",
            "Mahkamah Konstitusi",
            "Dewan Perwakilan Rakyat",
            "Majelis Permusyawaratan Rakyat",
            "Komisi Yudisial",
          ],
          answerIndex: 1,
          explanation:
            "Kata kuncinya: undang-undang diuji terhadap UUD. Itu kewenangan Mahkamah Konstitusi. Mahkamah Agung menguji peraturan di bawah undang-undang, DPR membentuk undang-undang, MPR mengubah UUD.",
        },
      ],
      sync: "Perbandingan MK vs MA adalah soal TWK klasik di tryout; ingat pasangan ujiannya: MK–UUD, MA–undang-undang.",
    },
    {
      heading: "Pasal 33 dan 34: ekonomi dan kesejahteraan",
      body: "Pasal 33 mengatur perekonomian: cabang-cabang produksi yang penting bagi negara dan menguasai hajat hidup orang banyak dikuasai oleh negara, dan bumi, air, serta kekayaan alam yang terkandung di dalamnya dikuasai oleh negara untuk sebesar-besar kemakmuran rakyat. Pasal 34 mengatur kesejahteraan sosial, termasuk fakir miskin dan anak-anak terlantar dipelihara oleh negara. Soal situasi ekonomi kerakyatan, koperasi, dan penguasaan sumber daya alam hampir selalu mengarah ke dua pasal ini.",
      points: [
        "Pasal 33: perekonomian disusun sebagai usaha bersama berdasar asas kekeluargaan.",
        "Sumber daya alam dikuasai negara untuk sebesar-besar kemakmuran rakyat, bukan untuk segelintir pihak.",
        "Pasal 34: fakir miskin dan anak terlantar dipelihara negara; negara mengembangkan sistem jaminan sosial.",
        "Anggaran pendidikan minimal 20% APBN/APBD ada di Pasal 31 ayat (4), jangan tertukar dengan Pasal 34.",
      ],
      traps: [
        "Menjawab Pasal 31 untuk soal kesejahteraan sosial, padahal Pasal 31 tentang pendidikan.",
        "Menganggap penguasaan negara atas sumber daya alam berarti negara boleh mengabaikan kemakmuran rakyat.",
      ],
      examples: [
        {
          question:
            "Ketentuan bahwa bumi, air, dan kekayaan alam yang terkandung di dalamnya dikuasai oleh negara untuk sebesar-besar kemakmuran rakyat terdapat dalam UUD 1945 Pasal …",
          options: ["30", "31", "33", "34", "37"],
          answerIndex: 2,
          explanation:
            "Kata kuncinya kekayaan alam dan kemakmuran rakyat: itu Pasal 33 tentang perekonomian. Pasal 34 tentang kesejahteraan sosial, 31 pendidikan, 30 pertahanan, 37 perubahan UUD.",
        },
      ],
      sync: "Soal pasal ekonomi dan kesejahteraan muncul bergantian dengan soal pendidikan di TWK tryout; bedakan 31, 33, dan 34.",
    },
    {
      heading: "Bahasa Indonesia sebagai komponen TWK",
      body: "Bahasa Indonesia adalah salah satu dari lima komponen TWK: memahami dan menggunakan Bahasa Indonesia sebagai bahasa nasional dan bahasa negara. Bahasa nasional lahir dari Sumpah Pemuda 28 Oktober 1928 (satu tanah air, satu bangsa, satu bahasa), sedangkan bahasa negara berarti bahasa resmi kenegaraan. Soal biasanya menanyakan kata baku, kalimat efektif, dan fungsi bahasa Indonesia sebagai pemersatu bangsa yang beragam.",
      points: [
        "Sumpah Pemuda: satu tanah air, satu bangsa, satu bahasa — bahasa Indonesia.",
        "Kata baku yang sering keliru: aktivitas (bukan aktifitas), praktik (bukan praktek), risiko, analisis, izin, jadwal.",
        "Kalimat efektif punya subjek dan predikat jelas serta hemat kata.",
        "Bahasa Indonesia berfungsi sebagai pemersatu dan identitas nasional.",
      ],
      traps: [
        "Memilih bentuk tidak baku yang terasa lebih familiar, seperti aktifitas atau praktek.",
        "Kalimat yang diawali kata depan (bagi, dalam, menurut) di depan subjek sehingga kehilangan subjek.",
      ],
      examples: [
        {
          question: "Pasangan kata yang keduanya merupakan kata baku adalah …",
          options: [
            "aktifitas dan praktek",
            "aktivitas dan praktik",
            "aktivitas dan praktek",
            "aktifitas dan praktik",
            "aktipitas dan praktik",
          ],
          answerIndex: 1,
          explanation:
            "Uji satu per satu: bentuk baku adalah aktivitas (dengan v) dan praktik (tanpa e). Hanya opsi B yang keduanya baku; opsi lain mencampur bentuk tidak baku.",
        },
      ],
      sync: "Komponen Bahasa Indonesia di TWK tryout menanyakan kata baku dan kalimat efektif dasar seperti contoh ini.",
    },
    {
      heading: "Strategi TWK: target skor, jebakan, dan cara latihan",
      body: "Passing grade TWK adalah 65 dari nilai maksimal 150, setara 13 jawaban benar dari 30 soal. Itu batas minimum, bukan target yang aman. Untuk latihan, bidik 17–18 benar (skor 85–90) agar ada cadangan bila soal aslinya lebih sulit. TWK paling cepat naik nilainya lewat dua jalur: hafalan pasal/tanggal kunci dan latihan soal situasi dengan kata kunci. Kerjakan soal fakta yang kamu tahu lebih dulu, lalu soal situasi; jangan menghabiskan waktu menebak satu pasal yang lupa.",
      points: [
        "13 benar = tepat passing grade 65; 17–18 benar = target aman latihan.",
        "Buat daftar pasal kunci (1, 25A, 26, 27, 28A–28J, 29, 30, 31, 33, 34, 37) dan baca ulang berkala.",
        "Soal situasi: utamakan kepentingan bangsa, persatuan, dan kejujuran; coret opsi egois/golongan.",
        "Salah dan kosong sama-sama 0, jadi jangan sisakan soal TWK kosong di akhir waktu.",
      ],
      traps: [
        "Opsi yang benar secara fakta tetapi tidak menjawab inti pertanyaan.",
        "Kata mutlak seperti selalu, pasti, tidak pernah pada opsi yang tidak didukung soal.",
        "Hanya menghafal bunyi sila tanpa latihan soal pengamalan/situasi.",
      ],
      examples: [
        {
          question:
            "Seorang pejabat lebih mengutamakan kepentingan kelompoknya daripada kepentingan bangsa dalam mengambil keputusan. Sikap tersebut bertentangan terutama dengan nilai …",
          options: [
            "Nasionalisme",
            "Profesionalisme",
            "Teknologi informasi",
            "Pelayanan publik",
            "Sosial budaya",
          ],
          answerIndex: 0,
          explanation:
            "Kata kuncinya: kepentingan kelompok di atas kepentingan bangsa. Nasionalisme berarti cinta tanah air dan mengutamakan kepentingan bangsa di atas kepentingan pribadi atau golongan, jadi itulah nilai yang dilanggar. Opsi lain adalah aspek TKP, pengecoh lintas subtes.",
        },
      ],
      sync: "Gunakan hasil tryout Paket 1–5 untuk melihat TWK-mu sudah di atas 17 benar atau belum; bila belum, ulangi bagian pasal kunci dan pengamalan sila di halaman ini.",
    },
  ],
};

CPNS_EXTRA_SECTIONS.tiu = [
  {
    heading: "Verbal analitis: urutan, posisi, dan jadwal",
    body: "Penalaran analitis memberi sekumpulan syarat lalu menanyakan urutan, posisi, atau jadwal yang mungkin. Cara tercepat bukan menebak, melainkan membuat coretan urutan: tulis posisi 1 sampai terakhir, masukkan syarat yang paling pasti dulu (misalnya paling depan/paling belakang), lalu coret kemungkinan yang dilarang syarat lain. Satu opsi cukup gugur bila melanggar satu syarat saja.",
    points: [
      "Syarat mutlak (paling depan, tepat di belakang) dimasukkan pertama.",
      "Syarat relatif (di depan, sebelum, sesudah) dipakai untuk mengeliminasi opsi.",
      "Uji tiap opsi terhadap semua syarat; yang lolos semua adalah jawaban.",
      "Jangan memakai pengetahuan di luar syarat yang diberikan soal.",
    ],
    traps: [
      "Menukar arti tepat di belakang dengan sekadar di belakang (tidak harus bersebelahan).",
      "Berhenti setelah menemukan opsi yang memenuhi satu syarat, tanpa menguji syarat lainnya.",
    ],
    examples: [
      {
        question:
          "Empat orang antre: Dita paling depan, Andi tepat di belakang Dita, Budi di belakang Andi, dan Citra paling belakang. Siapa yang berada di urutan ketiga?",
        options: ["Andi", "Budi", "Citra", "Dita", "Tidak dapat ditentukan"],
        answerIndex: 1,
        explanation:
          "Susun dari syarat pasti: posisi 1 Dita, posisi 2 Andi (tepat di belakang Dita), posisi 4 Citra (paling belakang). Sisa posisi 3 untuk Budi, yang juga memenuhi syarat di belakang Andi. Jadi urutan ketiga adalah Budi.",
      },
    ],
    sync: "Soal urutan dan posisi adalah bagian verbal analitis TIU di tryout; coretan posisi membuat soal ini selesai tanpa menebak.",
  },
  {
    heading: "Verbal induktif: kesimpulan dari pola dan data",
    body: "Penalaran induktif menarik kesimpulan umum dari contoh atau data. Kesimpulan yang benar harus didukung data dan tidak melompat terlalu jauh: data tiga bulan tidak membuktikan sesuatu berlaku selamanya. Perhatikan kata semua, sebagian, cenderung, dan meningkat pada stimulus, lalu pilih opsi yang kekuatannya sama dengan data, tidak lebih mutlak.",
    points: [
      "Opsi berkekuatan mutlak (selalu, pasti, tidak pernah) biasanya salah kecuali data menyatakannya.",
      "Kesimpulan induktif yang baik memakai kata cenderung atau pada periode tersebut.",
      "Dua hal yang terjadi bersamaan belum tentu sebab-akibat.",
      "Bandingkan opsi dengan data, bukan dengan pengetahuan umum.",
    ],
    traps: [
      "Menggeneralisasi berlebihan dari data yang terbatas.",
      "Memilih opsi yang benar secara umum tetapi tidak disebut dalam stimulus.",
    ],
    examples: [
      {
        question:
          "Data sebuah perpustakaan menunjukkan jumlah peminjam buku naik setiap bulan selama tiga bulan terakhir. Kesimpulan yang paling tepat adalah …",
        options: [
          "Jumlah peminjam pasti terus naik selamanya",
          "Semua warga gemar membaca buku",
          "Jumlah peminjam cenderung meningkat dalam tiga bulan terakhir",
          "Perpustakaan tidak perlu menambah koleksi",
          "Kenaikan disebabkan oleh liburan sekolah",
        ],
        answerIndex: 2,
        explanation:
          "Data hanya bicara tiga bulan terakhir. Opsi C kekuatannya sama dengan data (cenderung meningkat dalam tiga bulan terakhir). Opsi A dan B terlalu mutlak, D tidak berhubungan, E menambahkan sebab yang tidak ada di data.",
      },
    ],
    sync: "Soal kesimpulan dari data pendek muncul di verbal induktif TIU tryout dengan jebakan kata mutlak seperti ini.",
  },
  {
    heading: "Analogi kata, sinonim, antonim, dan pengelompokan",
    body: "Kemampuan verbal resmi TIU berfokus pada silogisme, penalaran induktif, dan analitis; analogi kata dan sinonim-antonim adalah latihan verbal pendukung yang sering muncul di bank soal latihan. Untuk analogi, tentukan dulu hubungan pasangan pertama: fungsi (pena untuk menulis), sebab-akibat, bagian-keseluruhan, atau tempat. Baru terapkan hubungan yang sama persis ke pasangan kedua. Untuk sinonim, pilih makna yang paling dekat, bukan yang sekadar berhubungan.",
    points: [
      "Ucapkan hubungannya dalam kalimat: A digunakan untuk B, A adalah bagian dari B, A menyebabkan B.",
      "Sinonim cermat = teliti; antonim hemat = boros.",
      "Pengelompokan kata: cari kategori yang mencakup semua kata kecuali satu.",
      "Waspadai opsi yang hubungannya terbalik arah.",
    ],
    traps: [
      "Memilih kata yang berhubungan topiknya tetapi hubungannya berbeda.",
      "Menukar arah hubungan, misalnya alat-fungsi menjadi fungsi-alat.",
    ],
    examples: [
      {
        question: "Buku : Membaca = Pena : …",
        options: ["Kertas", "Menulis", "Tinta", "Meja", "Penulis"],
        answerIndex: 1,
        explanation:
          "Hubungan pasangan pertama: buku adalah benda yang digunakan untuk membaca (alat/sarana dan kegiatan). Pena digunakan untuk menulis. Kertas dan tinta berhubungan dengan pena, tetapi bukan kegiatannya; penulis adalah pelakunya.",
      },
    ],
    sync: "Analogi dan sinonim melatih kecepatan verbal TIU di tryout, melengkapi silogisme dan analitis yang resmi di kisi-kisi.",
  },
  {
    heading: "Berhitung cepat: persen, pecahan, pangkat, dan estimasi",
    body: "Numerik TIU menilai kecepatan berhitung: pecahan, desimal, persen, pangkat, dan akar. Trik utamanya adalah memecah angka menjadi bagian yang mudah. Persen dipecah menjadi 10% dan 5%; pecahan disederhanakan sebelum dikalikan; perkalian besar didekati dengan estimasi lalu opsi yang jauh dibuang. Sering kali jawaban bisa ditemukan dengan eliminasi tanpa hitungan penuh.",
    points: [
      "15% dari 240 = 10% (24) + 5% (12) = 36.",
      "Sederhanakan pecahan dulu: 18/24 = 3/4 = 0,75 = 75%.",
      "Hafalkan kuadrat 11–20 dan akar kuadrat bilangan kuadrat sempurna.",
      "Estimasi: hasil 49 × 51 dekat 50 × 50 = 2.500, buang opsi yang jauh dari itu.",
    ],
    traps: [
      "Menghitung persen dari angka yang salah, misalnya diskon dari harga setelah diskon.",
      "Terburu-buru mengalikan angka besar padahal bisa disederhanakan dulu.",
    ],
    examples: [
      {
        question: "15% dari 240 adalah …",
        options: ["24", "30", "36", "42", "48"],
        answerIndex: 2,
        explanation:
          "Pecah persennya: 10% dari 240 = 24, 5% dari 240 = 12. Jumlahkan: 24 + 12 = 36. Cara pecah seperti ini jauh lebih cepat daripada mengalikan 15 × 240 lalu membagi 100.",
      },
    ],
    sync: "Berhitung persen dan pecahan adalah fondasi soal numerik TIU tryout, termasuk aritmetika sosial dan perbandingan.",
  },
  {
    heading: "Deret lanjutan: selang-seling dan operasi bergantian",
    body: "Bila selisih deret terlihat berantakan, pisahkan suku posisi ganjil dan genap — sering ada dua pola sederhana yang berjalan bergantian. Pola lain yang sering keluar: operasi bergantian (kali lalu tambah), selisih bertingkat (selisihnya sendiri berpola), dan deret kuadrat/kubik ditambah konstanta. Selalu tulis selisih di bawah deret sebelum menebak.",
    points: [
      "Cek berurutan: selisih, rasio, selisih dari selisih, lalu pisah ganjil-genap.",
      "Deret 3, 10, 6, 20, 12, 30: posisi ganjil 3, 6, 12 (kali 2), posisi genap 10, 20, 30 (tambah 10).",
      "Deret kuadrat: 4, 9, 16, 25, 36 adalah 2² sampai 6², berikutnya 49.",
      "Operasi bergantian misalnya ×2, +3, ×2, +3 secara berulang.",
    ],
    traps: [
      "Memaksakan satu pola selisih pada deret selang-seling.",
      "Berhenti pada pola yang cocok untuk tiga suku pertama tetapi gagal di suku berikutnya.",
    ],
    examples: [
      {
        question: "3, 10, 6, 20, 12, 30, … Bilangan berikutnya adalah …",
        options: ["18", "24", "36", "40", "60"],
        answerIndex: 1,
        explanation:
          "Pisahkan posisinya. Posisi ganjil: 3, 6, 12 — tiap suku dikali 2, jadi berikutnya 24. Posisi genap: 10, 20, 30 — tiap suku ditambah 10. Suku yang ditanyakan berada di posisi ganjil setelah 30, jadi jawabannya 24.",
      },
    ],
    sync: "Deret selang-seling adalah pola deret TIU yang paling sering mengecoh di tryout; metode pisah posisi menyelesaikannya dengan cepat.",
  },
  {
    heading: "Perbandingan, KPK, dan FPB dalam soal cerita",
    body: "Perbandingan senilai: satu naik, yang lain ikut naik (harga dan jumlah barang). Perbandingan tak senilai: satu naik, yang lain turun (jumlah pekerja dan waktu selesai) — kuncinya total pekerjaan tetap, jadi kalikan pekerja × waktu. KPK dipakai untuk kejadian berulang yang bertemu lagi bersamaan; FPB untuk membagi rata sebanyak-banyaknya tanpa sisa.",
    points: [
      "Pekerja bertambah → waktu berkurang: total pekerjaan = pekerja × waktu.",
      "Dua lampu berkedip tiap 6 dan 8 menit bertemu lagi tiap KPK(6, 8) = 24 menit.",
      "Membagi 36 permen dan 48 cokelat rata ke paket terbanyak: FPB(36, 48) = 12 paket.",
      "Perbandingan kuantitatif: sederhanakan kedua nilai ke bentuk yang sama sebelum membandingkan.",
    ],
    traps: [
      "Memakai perbandingan senilai untuk soal pekerja-waktu yang sebenarnya tak senilai.",
      "Tertukar KPK (bertemu lagi) dengan FPB (membagi rata).",
    ],
    examples: [
      {
        question:
          "Suatu pekerjaan selesai dalam 12 hari oleh 6 pekerja. Jika dikerjakan 8 pekerja dengan kemampuan sama, pekerjaan selesai dalam … hari.",
        options: ["8", "9", "10", "14", "16"],
        answerIndex: 1,
        explanation:
          "Ini perbandingan tak senilai. Total pekerjaan = 6 pekerja × 12 hari = 72 satuan. Dibagi 8 pekerja: 72 ÷ 8 = 9 hari. Pekerja bertambah, waktu berkurang — bila jawabanmu lebih dari 12, pasti terbalik.",
      },
      {
        question:
          "Lampu A berkedip tiap 6 menit dan lampu B tiap 8 menit. Keduanya berkedip bersama pada awal pengamatan. Keduanya berkedip bersama lagi setelah … menit.",
        options: ["12", "14", "24", "36", "48"],
        answerIndex: 2,
        explanation:
          "Kejadian berulang yang bertemu lagi memakai KPK. Kelipatan 6: 6, 12, 18, 24. Kelipatan 8: 8, 16, 24. Yang pertama sama adalah 24 menit.",
      },
    ],
    sync: "Pekerja-waktu, KPK, dan FPB adalah soal cerita numerik TIU yang berulang di tryout Paket 1–5.",
  },
  {
    heading: "Soal cerita: jarak-kecepatan-waktu dan aritmetika sosial",
    body: "Rumus intinya sederhana: jarak = kecepatan × waktu. Soal berpapasan menjumlahkan kecepatan kedua pihak; soal menyusul memakai selisih kecepatan. Aritmetika sosial menghitung untung, rugi, dan diskon dari harga awal. Diskon bertingkat tidak bisa dijumlahkan langsung: hitung bertahap dari harga setelah diskon pertama.",
    points: [
      "Berpapasan: waktu bertemu = jarak awal ÷ (kecepatan A + kecepatan B).",
      "Diskon 20% lalu 10% bukan 30%: harga 200.000 → 160.000 → 144.000.",
      "Untung/rugi dihitung dari harga beli, bukan harga jual.",
      "Samakan satuan dulu: km/jam dengan jam, menit diubah ke jam bila perlu.",
    ],
    traps: [
      "Menjumlahkan diskon bertingkat menjadi satu persen.",
      "Lupa menyamakan satuan waktu dan kecepatan.",
    ],
    examples: [
      {
        question:
          "Sebuah tas seharga Rp200.000 mendapat diskon 20%, lalu diskon tambahan 10% dari harga setelah diskon pertama. Harga yang dibayar adalah …",
        options: ["Rp140.000", "Rp144.000", "Rp150.000", "Rp160.000", "Rp180.000"],
        answerIndex: 1,
        explanation:
          "Hitung bertahap. Diskon pertama 20% dari 200.000 = 40.000, harga menjadi 160.000. Diskon kedua 10% dari 160.000 = 16.000, harga akhir 144.000. Bila diskon dijumlahkan jadi 30%, hasilnya 140.000 — itu jebakannya.",
      },
    ],
    sync: "Diskon bertingkat dan jarak-kecepatan adalah soal cerita TIU tryout yang paling sering menjebak peserta yang menghitung terlalu cepat.",
  },
  {
    heading: "Figural dan strategi waktu TIU",
    body: "Figural terdiri dari serial gambar, analogi gambar, dan penalaran matriks 3×3. Periksa satu aspek dalam satu waktu: rotasi, jumlah elemen, posisi, lalu arsiran. Pada matriks, baca pola per baris dulu lalu per kolom. Untuk keseluruhan TIU, passing grade 80 setara 16 benar dari 35 soal; target aman latihan 20–22 benar. TIU adalah subtes yang paling memakan waktu, jadi aturan melewati soal sulit sangat menentukan.",
    points: [
      "Serial gambar: ikuti satu objek bergerak, abaikan objek lain dulu.",
      "Analogi gambar: temukan aturan gambar 1 ke 2, terapkan persis ke gambar 3.",
      "Matriks 3×3: jumlah atau gabungan dua gambar pertama sering menghasilkan gambar ketiga.",
      "Aturan 90 detik: belum ketemu jalannya, tandai dan lanjut; kembali bila waktu tersisa.",
      "Salah dan kosong sama-sama 0: isi tebakan terbaik untuk soal kosong di akhir.",
    ],
    traps: [
      "Terpaku pada satu soal hitungan panjang sampai kehabisan waktu untuk soal mudah berikutnya.",
      "Memeriksa semua aspek figural sekaligus sehingga pola sederhana terlewat.",
    ],
    examples: [
      {
        question:
          "Sebuah deret gambar menunjukkan segitiga, persegi, lalu segi lima. Gambar berikutnya dalam pola jumlah sisi adalah …",
          options: ["Segi tiga", "Segi empat", "Segi lima", "Segi enam", "Lingkaran"],
          answerIndex: 3,
          explanation:
          "Hitung sisinya: segitiga 3 sisi, persegi 4 sisi, segi lima 5 sisi. Jumlah sisi naik satu tiap langkah, jadi berikutnya segi enam (6 sisi). Soal figural sering sesederhana menghitung satu aspek seperti ini.",
      },
    ],
    sync: "Tryout TIU berbasis teks melatih verbal dan numeriknya; figural dilatih lewat video figural di halaman ini agar siap menghadapi CAT asli.",
  },
];

CPNS_EXTRA_SECTIONS.tkp = [
  {
    heading: "Pelayanan publik mendalam: antrean, berkas, warga marah",
    body: "Pelayanan publik adalah aspek TKP yang paling sering muncul. Pola jawaban berbobot tertinggi selalu menggabungkan tiga hal: empati kepada warga, ketegasan pada prosedur, dan solusi atau alternatif yang sah. Terlalu kaku tanpa empati biasanya hanya berbobot 3–4; melanggar prosedur demi kasihan juga tidak pernah berbobot 5. Bantu warga memahami dan melengkapi syaratnya, bukan memotong aturan untuknya.",
    points: [
      "Warga marah: dengarkan, tunjukkan empati, jelaskan prosedur, tawarkan jalan keluar yang sah.",
      "Berkas kurang: bantu cek kelengkapan dan jelaskan yang harus dilengkapi, jangan terima berkas tidak lengkap.",
      "Antrean panjang: beri informasi perkiraan waktu dan pastikan urutan antrean adil.",
      "Prioritaskan bantuan ekstra untuk warga yang kesulitan, tanpa melanggar urutan dan aturan.",
    ],
    traps: [
      "Mendahulukan kenalan atau yang memberi imbalan di luar antrean.",
      "Menjawab dengan kaku tanpa empati sampai warga makin emosi.",
      "Menjanjikan hasil yang bukan kewenanganmu.",
    ],
    examples: [
      {
        question:
          "Seorang warga marah karena berkasnya dinyatakan kurang lengkap padahal ia sudah antre lama. Sikap terbaikmu adalah …",
        options: [
          "Meminta warga pulang dan kembali besok tanpa penjelasan",
          "Menerima berkasnya apa adanya agar warga tidak marah",
          "Mendengarkan keluhannya, meminta maaf atas ketidaknyamanan, menunjukkan bagian yang kurang, dan membantu mengecek kelengkapan berkasnya",
          "Menyerahkan warga tersebut kepada rekan lain",
          "Membalas dengan nada tegas agar warga menghormati petugas",
        ],
        answerIndex: 2,
        explanation:
          "Opsi C menggabungkan empati, penjelasan, dan bantuan nyata tanpa melanggar prosedur — pola bobot 5. Menerima berkas tidak lengkap melanggar aturan, menyuruh pulang tanpa penjelasan dan menyerahkan ke rekan adalah pasif, membalas nada memperkeruh suasana.",
      },
    ],
    sync: "Skenario antrean, berkas, dan keluhan warga adalah soal TKP terbanyak di tryout; pembahasan tryout menunjukkan bobot tiap opsinya.",
  },
  {
    heading: "Jejaring kerja mendalam: relasi, ide berbeda, konflik tim",
    body: "Jejaring kerja menilai kemampuan membangun dan merawat hubungan kerja: aktif berkolaborasi, terbuka pada ide rekan dari latar belakang berbeda, dan menyelesaikan konflik dengan komunikasi. Jawaban berbobot 5 bersifat aktif mendekat dan menyelesaikan, bukan menghindar, diam, atau hanya bekerja dengan orang yang sepemikiran.",
    points: [
      "Ide rekan berbeda: dengarkan, nilai isinya, gabungkan yang terbaik untuk tujuan bersama.",
      "Konflik tim: ajak bicara langsung, fokus pada masalah bukan pribadi.",
      "Relasi baru: perkenalkan diri dan bangun komunikasi, jangan menunggu diajak.",
      "Keberhasilan tim dirayakan bersama; kegagalan dievaluasi bersama.",
    ],
    traps: [
      "Menghindar dan membiarkan konflik membesar.",
      "Hanya mau bekerja sama dengan rekan yang sepaham.",
      "Menyalahkan rekan di depan atasan untuk menyelamatkan diri.",
    ],
    examples: [
      {
        question:
          "Dalam rapat, rekan dari bidang lain menyampaikan ide yang berbeda dengan rencanamu. Sikap terbaikmu adalah …",
        options: [
          "Mempertahankan rencanamu karena kamu yang paling paham",
          "Diam saja agar rapat cepat selesai",
          "Mendengarkan idenya, menanyakan dasar pertimbangannya, dan mengusulkan menggabungkan kelebihan kedua ide",
          "Meminta atasan langsung memutuskan tanpa diskusi",
          "Mengkritik idenya di depan peserta rapat",
        ],
        answerIndex: 2,
        explanation:
          "Opsi C terbuka, aktif berdiskusi, dan berorientasi hasil terbaik bersama — bobot tertinggi. Diam adalah pasif, mempertahankan ego dan mengkritik di depan umum merusak jejaring, menyerahkan ke atasan tanpa usaha diskusi kurang proaktif.",
      },
    ],
    sync: "Soal kerja tim dan perbedaan ide muncul berulang di TKP tryout; kuncinya aktif berkomunikasi, bukan menghindar.",
  },
  {
    heading: "Sosial budaya mendalam: adat setempat dan adaptasi",
    body: "Sosial budaya menilai kemampuan beradaptasi dan menghormati keberagaman: adat, bahasa, dan kebiasaan masyarakat tempat bertugas. Jawaban terbaik menunjukkan rasa ingin tahu dan penghormatan — mempelajari kebiasaan setempat, menyesuaikan cara berkomunikasi, dan tidak memaksakan kebiasaan asal. Meremehkan atau menganggap budaya sendiri paling benar adalah bobot terendah.",
    points: [
      "Bertugas di daerah baru: pelajari adat dan bahasa setempat sebisanya.",
      "Perbedaan kebiasaan disikapi dengan menghormati, selama tidak melanggar aturan dan hukum.",
      "Ajak masyarakat setempat berdialog sebelum menjalankan program.",
      "Jaga sikap di acara adat: ikuti tata cara yang berlaku dengan sopan.",
    ],
    traps: [
      "Memaksakan kebiasaan daerah asal kepada masyarakat setempat.",
      "Menolak berbaur dan hanya bergaul dengan sesama pendatang.",
      "Mengomentari adat setempat secara merendahkan.",
    ],
    examples: [
      {
        question:
          "Kamu ditugaskan di daerah yang adat dan bahasanya berbeda dari daerah asalmu. Sikap terbaikmu adalah …",
        options: [
          "Tetap memakai kebiasaan daerah asal karena itu yang paling benar",
          "Mempelajari adat dan bahasa setempat, berbaur dengan masyarakat, dan menyesuaikan cara berkomunikasi",
          "Hanya bergaul dengan rekan sesama pendatang",
          "Menghindari kegiatan masyarakat agar tidak salah sikap",
          "Meminta dipindahkan ke daerah asal",
        ],
        answerIndex: 1,
        explanation:
          "Opsi B menunjukkan adaptasi aktif dan penghormatan pada budaya setempat — bobot 5. Memaksakan kebiasaan asal dan meremehkan budaya lain berbobot rendah, menghindar dan meminta pindah adalah pasif.",
      },
    ],
    sync: "Skenario penugasan di daerah berbeda budaya adalah pola soal sosial budaya TKP di tryout.",
  },
  {
    heading: "Teknologi informasi mendalam: sistem baru, data, hoaks",
    body: "Aspek teknologi informasi dan komunikasi menilai kemauan beradaptasi dengan sistem digital dan menjaga keamanan informasi. Jawaban terbaik: mau belajar sistem baru dan membantu rekan yang kesulitan, menjaga kata sandi dan data pribadi/lembaga, serta memeriksa kebenaran informasi sebelum meneruskannya. Menolak teknologi atau menyebar informasi belum terverifikasi berbobot rendah.",
    points: [
      "Sistem digital baru: pelajari, praktikkan, dan bantu rekan yang kesulitan.",
      "Kata sandi dan data tidak dibagikan sembarangan, termasuk kepada rekan yang meminta.",
      "Informasi meragukan: cek sumber resmi sebelum menanggapi atau meneruskan.",
      "Gunakan teknologi untuk mempercepat dan mempermudah pelayanan.",
    ],
    traps: [
      "Memberikan kata sandi akun kerja kepada rekan yang mengaku terburu-buru.",
      "Meneruskan pesan berantai tanpa memeriksa kebenarannya.",
      "Menolak memakai sistem baru dan bertahan dengan cara manual.",
    ],
    examples: [
      {
        question:
          "Kantormu menerapkan sistem layanan digital baru dan beberapa rekan kesulitan menggunakannya. Sikap terbaikmu adalah …",
        options: [
          "Menunggu sampai sistemnya diganti lagi",
          "Mempelajari sistem tersebut, menggunakannya, dan membantu rekan yang kesulitan",
          "Tetap memakai cara manual karena lebih terbiasa",
          "Mengeluhkan sistem baru di grup percakapan",
          "Meminta rekan lain mengerjakan bagianmu",
        ],
        answerIndex: 1,
        explanation:
          "Opsi B proaktif belajar sekaligus membantu rekan — pola bobot 5 aspek TIK. Menunggu, bertahan manual, mengeluh, dan menyerahkan pekerjaan adalah sikap pasif berbobot rendah.",
      },
    ],
    sync: "Soal adaptasi sistem digital dan keamanan data muncul di TKP tryout, sejalan dengan video TKP teknologi informasi di halaman ini.",
  },
  {
    heading: "Profesionalisme mendalam: target, kesalahan, disiplin",
    body: "Profesionalisme menilai tanggung jawab, disiplin, dan pengembangan diri. Jawaban berbobot tertinggi mengakui kesalahan dan memperbaikinya, mengevaluasi penyebab kegagalan mencapai target lalu menyusun perbaikan, serta terus belajar meningkatkan kompetensi. Menyalahkan keadaan, orang lain, atau menyembunyikan kesalahan berbobot rendah.",
    points: [
      "Berbuat salah: akui, perbaiki dampaknya, dan cegah terulang.",
      "Target tidak tercapai: evaluasi penyebab dan buat rencana perbaikan yang terukur.",
      "Disiplin waktu dan aturan berlaku juga saat tidak diawasi atasan.",
      "Pengembangan diri: ikuti pelatihan dan pelajari hal baru sesuai tugas.",
    ],
    traps: [
      "Menyembunyikan kesalahan agar tidak diketahui atasan.",
      "Menyalahkan rekan atau keadaan atas kegagalan target.",
      "Bekerja hanya saat diawasi.",
    ],
    examples: [
      {
        question:
          "Laporan yang kamu buat ternyata mengandung kesalahan data dan sudah terlanjur dikirim ke atasan. Sikap terbaikmu adalah …",
        options: [
          "Diam saja, berharap atasan tidak menyadarinya",
          "Menyalahkan rekan yang memberi data",
          "Segera melapor kepada atasan, menyampaikan koreksinya, dan memperbaiki laporan tersebut",
          "Mengubah laporan diam-diam tanpa memberi tahu",
          "Menunggu ditegur baru mengaku",
        ],
        answerIndex: 2,
        explanation:
          "Opsi C bertanggung jawab dan proaktif memperbaiki — bobot 5 profesionalisme. Diam, menyalahkan, mengubah diam-diam, dan menunggu teguran menunjukkan penghindaran tanggung jawab.",
      },
    ],
    sync: "Skenario kesalahan laporan dan kegagalan target adalah soal profesionalisme TKP yang berulang di tryout.",
  },
  {
    heading: "Anti radikalisme mendalam: hasutan dan jalur resmi",
    body: "Anti radikalisme menilai sikap menolak paham dan konten yang menghasut kebencian serta kekerasan. Jawaban terbaik bersifat aktif mencegah penyebaran, tetap tenang dan tidak membalas dengan kebencian, mengajak dialog dengan pemahaman kebangsaan, dan memakai jalur resmi bila berlanjut. Diam saja atau sekadar keluar dari grup biasanya berbobot rendah karena tidak menyelesaikan masalah.",
    points: [
      "Konten provokatif di grup kantor: ingatkan dengan sopan, jangan ikut menyebar, laporkan bila berlanjut.",
      "Periksa kebenaran informasi sebelum menanggapi atau meneruskan.",
      "Bedakan kritik yang sah terhadap kebijakan dengan hasutan kebencian terhadap kelompok.",
      "Ajak dialog dan beri pemahaman, bukan memusuhi orangnya.",
    ],
    traps: [
      "Ikut menyebarkan konten provokatif karena merasa sependapat.",
      "Membalas ujaran kebencian dengan kebencian.",
      "Diam dan membiarkan hasutan menyebar di lingkungan kerja.",
    ],
    examples: [
      {
        question:
          "Di grup percakapan kantor, seorang rekan berulang kali membagikan konten yang menghasut kebencian terhadap kelompok tertentu. Sikap terbaikmu adalah …",
        options: [
          "Ikut membagikan agar grup ramai",
          "Keluar dari grup tanpa berkata apa-apa",
          "Mengingatkan dengan sopan bahwa konten tersebut menghasut kebencian, tidak ikut menyebarkannya, dan melaporkannya melalui jalur resmi bila berlanjut",
          "Membalas dengan ujaran kebencian terhadap rekan tersebut",
          "Diam saja karena bukan urusanmu",
        ],
        answerIndex: 2,
        explanation:
          "Opsi C aktif mencegah, tetap sopan, dan memakai jalur resmi — bobot 5. Keluar grup dan diam bersifat pasif, ikut menyebar dan membalas kebencian adalah yang terburuk.",
      },
    ],
    sync: "Skenario grup percakapan dan ujaran kebencian adalah pola soal anti radikalisme TKP di tryout.",
  },
  {
    heading: "Integritas di TKP: gratifikasi, pungli, titip absen",
    body: "Situasi integritas sering menyusup ke soal TKP dan TWK: tawaran imbalan untuk memenangkan tender, uang pelicin untuk mempercepat layanan, titip absen, sampai manipulasi data. Jawaban berbobot 5 selalu menolak dan, bila perlu, melaporkan melalui jalur resmi. Menerima dengan alasan jumlahnya kecil atau semua orang melakukannya adalah bobot terendah.",
    points: [
      "Ditawari imbalan terkait jabatan: tolak dan laporkan lewat jalur resmi.",
      "Diminta titip absen: tolak dengan sopan dan jelaskan risikonya.",
      "Data tidak sesuai kenyataan: laporkan apa adanya, jangan dimanipulasi demi terlihat baik.",
      "Kebaikan sesaat yang melanggar aturan tidak pernah berbobot 5.",
    ],
    traps: [
      "Menerima imbalan karena jumlahnya kecil atau dianggap tanda terima kasih.",
      "Membantu rekan melanggar aturan atas nama solidaritas.",
      "Diam melihat pungli karena takut bermasalah.",
    ],
    examples: [
      {
        question:
          "Seorang rekan memintamu menitipkan absen karena ia terlambat datang. Sikap terbaikmu adalah …",
        options: [
          "Menitipkan absennya karena sesama rekan harus saling membantu",
          "Menolak dengan sopan dan menyarankannya melapor jujur kepada atasan",
          "Menitipkan absennya asal ia membalas budi nanti",
          "Diam saja dan membiarkan rekan lain yang menitipkan",
          "Melaporkannya dengan menyebarkan ke grup kantor",
        ],
        answerIndex: 1,
        explanation:
          "Opsi B menolak pelanggaran dengan sopan dan memberi jalan yang benar — bobot tertinggi. Menitipkan absen adalah manipulasi, diam membiarkan pelanggaran, dan menyebar ke grup mempermalukan tanpa menyelesaikan masalah.",
      },
    ],
    sync: "Soal gratifikasi dan titip absen muncul di TKP dan TWK tryout; prinsipnya sama: tolak, jelaskan, jalur resmi.",
  },
  {
    heading: "Strategi TKP: membedakan bobot 4 dan 5, target, dan waktu",
    body: "Passing grade TKP 166 dari 45 soal berarti rata-rata bobot di atas 3,7 per soal; target aman latihan 185–200 berarti rata-rata sekitar 4,1–4,4. Cara cepat memilih: coret opsi pasif, menghindar, dan menyalahkan orang lain (bobot 1–2). Dari sisa opsi, bobot 5 adalah yang paling proaktif menyelesaikan masalah, empatik, mematuhi aturan, dan menjaga hubungan baik sekaligus. Opsi yang baik tetapi hanya sebagian — misalnya empatik tetapi melanggar prosedur, atau tegas tetapi tanpa empati — biasanya bobot 3–4.",
    points: [
      "Jangan pernah kosong: opsi terburuk bernilai 1, kosong bernilai 0.",
      "Bobot 5 = proaktif + empatik + sesuai aturan + menjaga hubungan baik.",
      "Bobot 4 sering berupa tindakan benar tetapi kurang lengkap, misalnya hanya melapor tanpa membantu menyelesaikan.",
      "Kerjakan TKP dengan ritme cepat dan konsisten; jangan berlama-lama menimbang dua opsi yang mirip.",
      "Latih intuisi bobot dari pembahasan tryout yang menampilkan bobot tiap opsi.",
    ],
    traps: [
      "Memilih opsi paling kaku karena terasa paling benar, padahal tanpa empati dan solusi.",
      "Memilih opsi paling baik hati yang ternyata melanggar prosedur.",
      "Mengosongkan soal karena semua opsi terasa kurang ideal.",
    ],
    examples: [
      {
        question:
          "Atasanmu memberi tugas mendadak di luar jam kerja padahal kamu sudah ada janji keluarga. Sikap terbaikmu adalah …",
        options: [
          "Menolak mentah-mentah karena di luar jam kerja",
          "Mengerjakannya sambil mengeluh kepada rekan",
          "Menanyakan urgensi dan tenggatnya, menyampaikan kondisi keluargamu, dan mengusulkan penyelesaian yang tetap memenuhi kebutuhan tugas",
          "Mengabaikan pesan atasan sampai besok",
          "Menyuruh rekan lain mengerjakannya tanpa memberi tahu atasan",
        ],
        answerIndex: 2,
        explanation:
          "Opsi C berkomunikasi, mencari kejelasan, dan tetap berorientasi menyelesaikan tugas — pola bobot 5. Menolak mentah-mentah, mengeluh, mengabaikan, dan menyerahkan diam-diam tidak menyelesaikan masalah secara profesional.",
      },
    ],
    sync: "Gunakan rincian jawaban tryout untuk memeriksa rata-rata bobot TKP-mu; bila masih di bawah 4, ulangi bagian aspek yang paling banyak kehilangan poin di halaman ini.",
  },
];

/**
 * Halaman "Strategi Lolos CPNS": passing grade, target skor, manajemen
 * waktu, dan rencana belajar 30 hari. Bahasanya meningkatkan peluang lolos,
 * bukan jaminan — hasil akhir tetap bergantung pada peserta dan persaingan
 * formasi yang dipilih.
 */
export const STRATEGI_PAGE: BelajarPage = {
  id: "strategi-lolos",
  track: "cpns",
  title: "Strategi Lolos CPNS",
  subtitle: "CPNS · SKD",
  info: [
    { label: "SKD resmi", value: "110 soal · 100 menit" },
    { label: "Nilai maksimal", value: "550" },
    { label: "Passing grade", value: "TWK 65 · TIU 80 · TKP 166" },
    { label: "Dasar kisi-kisi", value: "KepmenPANRB No. 674/2026" },
  ],
  intro:
    "Halaman ini merangkum cara membaca passing grade SKD, menentukan target skor yang aman untuk latihan, mengatur 100 menit ujian, dan menyusun rencana belajar 30 hari dengan materi dan tryout di Tryout Lulus. Strategi yang tepat meningkatkan peluang lolosmu, tetapi tidak ada yang bisa menjamin kelulusan — yang menentukan tetap persiapanmu dan persaingan pada formasi yang kamu pilih.",
  tips: [
    "Kejar target aman latihan, bukan sekadar passing grade: TWK 85–90, TIU 100–110, TKP 185–200.",
    "TKP adalah subtes terbesar dan passing grade-nya tertinggi secara persentase — jangan pernah mengabaikannya.",
    "Latihan selalu dengan timer dan selalu baca rincian jawaban setelah tryout selesai.",
    "Pendaftaran dan seleksi CPNS gratis melalui portal resmi SSCASN; waspadai calo dan janji kelulusan.",
  ],
  topics: [
    "Peta SKD: 110 soal, 100 menit, nilai maksimal 550",
    "Passing grade TWK 65, TIU 80, TKP 166",
    "Target skor aman latihan tiap subtes",
    "Subtes paling menentukan: TKP",
    "Manajemen waktu 100 menit",
    "Aturan melewati soal sulit dan mengisi tebakan",
    "Rencana belajar 30 hari",
    "Siklus belajar: materi, tryout, rincian jawaban, ulangi",
    "Jebakan umum dan kesalahan fatal peserta",
    "Cek jadwal dan pengumuman resmi di SSCASN/BKN",
  ],
  videos: [],
  links: [
    { label: "Portal pendaftaran CPNS — SSCASN BKN", url: "https://sscasn.bkn.go.id/" },
    { label: "Badan Kepegawaian Negara (BKN)", url: "https://bkn.go.id/" },
    {
      label: "Kisi-kisi SKD CPNS 2026 lengkap (topik.id)",
      url: "https://www.topik.id/kisi-kisi-skd-cpns-2026-resmi-lengkap-dengan-materi-twk-tiu-dan-tkp",
    },
  ],
  syncNote:
    "Strategi ini dipakai bersama Tryout CPNS Gratis dan Paket 1–5 (110 soal, 100 menit per paket): kerjakan tryout dengan timer, bandingkan skor per subtes dengan target aman di halaman ini, lalu pelajari materi subtes yang masih di bawah target.",
  sections: [
    {
      heading: "Peta SKD dan passing grade yang harus dilewati",
      body: "SKD CPNS terdiri dari 110 soal dalam 100 menit dengan nilai maksimal 550, sesuai KepmenPANRB No. 674 Tahun 2026. TWK 30 soal (maksimal 150, passing grade 65), TIU 35 soal (maksimal 175, passing grade 80), dan TKP 45 soal (maksimal 225, passing grade 166). Ketiga passing grade harus dilewati; skor total tinggi tidak menolong bila satu subtes berada di bawah passing grade-nya. Untuk formasi kebutuhan khusus berlaku ketentuan tersendiri, misalnya cum laude/diaspora total minimal 311 dengan TIU minimal 85, serta disabilitas/Papua total minimal 286 dengan TIU minimal 60.",
      points: [
        "TWK: passing grade 65 setara 13 jawaban benar dari 30 soal.",
        "TIU: passing grade 80 setara 16 jawaban benar dari 35 soal.",
        "TKP: passing grade 166 berarti rata-rata bobot di atas 3,7 dari 45 soal.",
        "Total nilai maksimal SKD 550 = TWK 150 + TIU 175 + TKP 225.",
        "Rata-rata waktu hanya sekitar 54 detik per soal, jadi kecepatan sama pentingnya dengan ketepatan.",
      ],
      traps: [
        "Hanya mengejar skor total dan mengabaikan satu subtes yang di bawah passing grade.",
        "Menganggap passing grade sebagai target akhir, padahal itu batas minimum.",
      ],
      examples: [
        {
          question:
            "Seorang peserta menjawab benar 12 soal TWK. Skor TWK-nya dan statusnya terhadap passing grade adalah …",
          options: [
            "60, sudah melewati passing grade 65",
            "60, belum melewati passing grade 65",
            "65, tepat di passing grade",
            "70, sudah melewati passing grade 65",
            "12, belum melewati passing grade 65",
          ],
          answerIndex: 1,
          explanation:
            "Tiap jawaban benar TWK bernilai 5, jadi 12 × 5 = 60. Passing grade TWK adalah 65, sehingga peserta ini belum melewatinya dan butuh minimal 13 jawaban benar.",
        },
      ],
      sync: "Halaman hasil tryout menampilkan skor per subtes beserta indikator passing grade-nya; bandingkan selalu dengan angka di bagian ini.",
    },
    {
      heading: "Subtes paling menentukan: TKP, tanpa mengabaikan TWK dan TIU",
      body: "TKP adalah subtes paling menentukan karena dua alasan: nilai maksimalnya terbesar (225 dari 550) dan passing grade-nya tertinggi secara persentase (166 dari 225, sekitar 74%, dibandingkan TWK 65 dari 150 dan TIU 80 dari 175 yang masing-masing di bawah 50%). Artinya, peserta yang mengabaikan TKP hampir pasti gagal di gerbang pertama. Meski begitu, TWK dan TIU tetap gerbang yang harus dilewati, dan skor total tetap penting untuk bersaing dengan peserta lain pada formasi yang sama.",
      points: [
        "TKP menyumbang 225 dari 550 nilai maksimal SKD.",
        "Rata-rata bobot TKP harus di atas 3,7; jawaban asal pilih biasanya tidak cukup.",
        "TWK paling cepat naik lewat hafalan pasal kunci dan latihan soal situasi.",
        "TIU paling memakan waktu; latih kecepatan deret, berhitung, dan aturan melewati soal sulit.",
      ],
      traps: [
        "Menganggap TKP mudah karena tidak ada jawaban salah, lalu tidak pernah melatihnya.",
        "Menghabiskan seluruh waktu belajar untuk TIU dan membiarkan TKP di bawah passing grade.",
      ],
      examples: [
        {
          question:
            "Dari 45 soal TKP, seorang peserta memperoleh bobot 4 pada 20 soal pertama. Agar mencapai passing grade 166, rata-rata bobot minimum yang dibutuhkan pada 25 soal sisanya adalah sekitar …",
          options: ["2,4", "3,0", "3,4", "4,0", "4,4"],
          answerIndex: 2,
          explanation:
            "20 soal berbobot 4 menghasilkan 80 poin. Kekurangan menuju 166 adalah 86 poin dari 25 soal, jadi rata-ratanya 86 ÷ 25 = 3,44 atau sekitar 3,4. Ini menunjukkan konsistensi bobot 4 sangat membantu, dan bobot 1–2 harus dihindari.",
        },
      ],
      sync: "Di rincian jawaban tryout, periksa bobot TKP yang kamu peroleh per soal; hitung rata-ratanya untuk tahu jarakmu ke passing grade.",
    },
    {
      heading: "Target skor aman untuk latihan",
      body: "Passing grade adalah batas minimum, bukan target latihan. Soal asli bisa terasa lebih sulit dan kondisi ujian bisa berbeda, jadi bidik skor latihan yang memberi cadangan. Rekomendasi target aman di Tryout Lulus: TWK 85–90 (17–18 benar), TIU 100–110 (20–22 benar), dan TKP 185–200 (rata-rata bobot sekitar 4,1–4,4). Bila tryout lengkapmu konsisten berada di kisaran itu, peluangmu melewati passing grade jauh lebih besar — tetap bukan jaminan, karena hasil akhir juga bergantung pada persaingan formasi.",
      points: [
        "TWK target aman 85–90, cadangan 20–25 poin di atas passing grade 65.",
        "TIU target aman 100–110, cadangan 20–30 poin di atas passing grade 80.",
        "TKP target aman 185–200, cadangan 19–34 poin di atas passing grade 166.",
        "Nilai konsistensi dari beberapa tryout, bukan satu hasil terbaik saja.",
      ],
      traps: [
        "Berpuas diri setelah sekali melewati passing grade di tryout gratis yang soalnya lebih sedikit.",
        "Membandingkan skor antar paket tanpa melihat skor per subtesnya.",
      ],
      examples: [],
      sync: "Paket Tryout CPNS 1–5 masing-masing 110 soal format SKD; gunakan kelimanya untuk mengukur konsistensi target aman ini.",
    },
    {
      heading: "Manajemen waktu 100 menit",
      body: "Seratus menit untuk 110 soal berarti kamu harus punya alokasi dan berani melewati soal sulit. Alokasi latihan yang disarankan: TWK sekitar 25 menit, TIU sekitar 40 menit, TKP sekitar 30 menit, dan sisa sekitar 5 menit untuk memeriksa soal kosong. TIU diberi porsi terbesar karena ada hitungan; TKP dikerjakan dengan ritme cepat dan konsisten. Bila satu soal belum ketemu jalannya setelah sekitar 90 detik, tandai, lanjut, dan kembali bila waktu tersisa.",
      points: [
        "Alokasi latihan: TWK ±25 menit, TIU ±40 menit, TKP ±30 menit, cadangan ±5 menit.",
        "Kerjakan soal yang kamu kuasai lebih dulu di tiap subtes.",
        "TWK dan TIU: salah dan kosong sama-sama 0, jadi isi tebakan terbaik untuk soal kosong di akhir.",
        "TKP: jangan pernah kosong, opsi terburuk pun bernilai 1.",
        "Latihan tryout selalu memakai timer agar ritme ini terbentuk sebelum ujian asli.",
      ],
      traps: [
        "Terpaku pada satu soal TIU panjang sampai mengorbankan banyak soal mudah.",
        "Menyisakan soal kosong padahal tebakan tidak mengurangi skor TWK/TIU.",
        "Menghabiskan waktu di TKP menimbang dua opsi yang mirip.",
      ],
      examples: [],
      sync: "Timer tryout Paket 1–5 berjalan 100 menit seperti SKD asli; catat subtes mana yang paling sering kehabisan waktu.",
    },
    {
      heading: "Rencana belajar 30 hari",
      body: "Rencana ini membagi 30 hari menjadi empat fase. Hari 1–2: kerjakan tryout gratis sebagai diagnostik, catat subtes terlemah, lalu baca halaman Strategi ini dan materi subtes tersebut. Hari 3–10: perdalam TWK dan TKP bergantian (pasal kunci, pengamalan sila, enam aspek TKP) sambil menjawab contoh soal di tiap bagian materi. Hari 11–20: fokus TIU (deret, berhitung cepat, perbandingan, verbal) dan satu tryout lengkap di tengah fase. Hari 21–28: tryout lengkap Paket 1–5 bergantian dengan membaca rincian jawaban dan mengulang materi dari soal yang salah. Hari 29–30: satu tryout terakhir dengan timer penuh, ulasan ringan pasal kunci dan jebakan TKP, lalu istirahat cukup.",
      points: [
        "Hari 1–2: diagnostik tryout gratis dan tentukan subtes terlemah.",
        "Hari 3–10: TWK + TKP, contoh soal tiap bagian materi, checklist topik.",
        "Hari 11–20: TIU intensif plus satu tryout lengkap sebagai pengukur.",
        "Hari 21–28: tryout lengkap bergantian dengan membaca rincian jawaban per soal.",
        "Hari 29–30: simulasi terakhir, ulasan ringan, tidur cukup sebelum ujian.",
        "Sesuaikan porsi hari dengan subtes terlemahmu; rencana ini kerangka, bukan aturan kaku.",
      ],
      traps: [
        "Belajar materi terus tanpa pernah tryout dengan timer.",
        "Tryout terus tanpa membaca pembahasan, sehingga kesalahan yang sama berulang.",
        "Begadang semalam sebelum ujian sampai konsentrasi turun.",
      ],
      examples: [],
      sync: "Checklist topik di halaman TWK, TIU, dan TKP membantumu menandai materi yang sudah selesai selama rencana 30 hari ini.",
    },
    {
      heading: "Siklus belajar yang membuat skor naik",
      body: "Skor naik dari siklus yang berulang, bukan dari sekali baca materi. Siklusnya: pelajari satu bagian materi, jawab contoh soalnya sebelum melihat pembahasan, kerjakan tryout dengan timer, baca rincian jawaban per soal (jawabanmu, kunci jawaban, dan pembahasannya), catat pola kesalahanmu, lalu ulangi materi bagian itu. Unduh PDF hasil tryout sebagai bahan belajar di rumah dan tandai soal yang masih salah untuk diulang beberapa hari kemudian.",
      points: [
        "Contoh soal di materi: jawab dulu, baru buka pembahasannya.",
        "Rincian jawaban: periksa soal salah dan kosong lebih dulu, lalu soal benar yang masih ragu.",
        "Catat pola kesalahan: pasal yang tertukar, deret selang-seling, opsi TKP berbobot rendah, dan sebagainya.",
        "Ulangi soal yang salah setelah beberapa hari, bukan langsung menghafal jawabannya.",
      ],
      traps: [
        "Membaca pembahasan tanpa mencoba menjawab lebih dulu.",
        "Hanya melihat skor total tanpa membuka rincian jawaban per soal.",
      ],
      examples: [],
      sync: "Tombol materi terkait pada rincian jawaban tryout membawamu langsung ke halaman Belajar subtes soal tersebut.",
    },
    {
      heading: "Jebakan umum, kesalahan fatal, dan info resmi",
      body: "Kesalahan yang paling sering menggagalkan peserta sebenarnya bisa dihindari: hanya menghafal tanpa latihan soal situasi, mengabaikan TKP, terpaku pada soal TIU sulit, menyisakan soal kosong, dan belajar tanpa timer. Di luar ujian, pendaftaran CPNS dilakukan gratis melalui portal resmi SSCASN dan jadwal seleksi diumumkan BKN — sesuai jadwal BKN, SKD CAT dilaksanakan 2–21 Februari 2027. Waspadai calo dan pihak yang menjanjikan kelulusan dengan imbalan; tidak ada jalur resmi seperti itu.",
      points: [
        "Cek pengumuman dan jadwal hanya di SSCASN dan situs BKN.",
        "Pendaftaran CPNS gratis; janji kelulusan berbayar adalah penipuan.",
        "Siapkan diri jauh sebelum jadwal SKD, jangan menunggu pengumuman hasil administrasi.",
        "Strategi dan latihan meningkatkan peluang lolos, tetapi tidak ada jaminan kelulusan dari pihak mana pun.",
      ],
      traps: [
        "Percaya bocoran soal atau janji lulus dari calo.",
        "Mengikuti jadwal dari media sosial tanpa memeriksa situs resmi.",
        "Menunda belajar sampai jadwal ujian dekat.",
      ],
      examples: [],
      sync: "Menu Formasi di Tryout Lulus merangkum formasi dan jadwal CPNS 2026 dengan tautan resminya; selalu verifikasi ulang di SSCASN/BKN.",
    },
  ],
};
