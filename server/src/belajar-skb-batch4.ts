// Materi Belajar SKB Batch 4 — Guru + Hukum. Topik mengikuti materi
// pokok Surat MenPANRB B/5457/M.SM.01.00/2024 (laporan riset SKB formasi
// 2026-12-08). Surat materi pokok SKB 2026 belum terbit per 8 Desember
// 2026. Metode SKB per instansi yang bersumber sekunder diberi catatan
// apa adanya. Daftar topik terlihat semua pengunjung; isi materi
// mendalam hanya member Akses Semua.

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

export const SKB_BATCH4_BELAJAR_PAGES: BelajarPage[] = [
  {
    id: "skb-guru",
    track: "skb",
    title: "SKB Guru Ahli Pertama",
    subtitle: "SKB · Pendidikan · B/5457/2024 no. 92",
    info: INFO("3.621 formasi (Kemendikdasmen 3.187 · SMA Unggul Garuda Baru 434)"),
    intro:
      "Materi pokok Guru Ahli Pertama (B/5457/2024 no. 92): konsep dan materi disiplin ilmu yang relevan, hirarki konsep, prasyarat disiplin ilmu, dan keterkaitan antar konsep; teori belajar Ausubel, Gagne, dan Piaget; Taksonomi Bloom; karakteristik murid berkebutuhan khusus; tahapan perkembangan; Profil Pelajar Indonesia; learning objective; IEP dan differentiated learning; teori dasar komunikasi dan active listening; kesepakatan dan kebiasaan positif; motivasi; behavior modification dan habit formation; reward/punishment/reinforcement; desain pembelajaran; facilitating learning; berpikir kritis; teknik asesmen kelas; assessment as/of/for learning; pemanfaatan hasil asesmen dan feedback; remedial dan pengayaan; refleksi; procedural dan declarative knowledge; working memory dan long-term memory; kode etik guru; interaksi guru-murid; school safety; diversity; serta pengembangan potensi dan perencanaan karir. Metode SKB Guru Kemendikdasmen menurut sumber sekunder: CAT BKN + praktik mengajar + tes kemampuan bahasa Inggris — cek pengumuman resmi Kemendikdasmen untuk kepastiannya. Formasi guru Kemendikdasmen mensyaratkan sertifikat pendidik. " +
      SUMBER,
    tips: [
      "Kuasai pasangan tokoh-teori: Ausubel (belajar bermakna, advance organizer), Piaget (tahap perkembangan kognitif), Gagne (peristiwa pembelajaran), Vygotsky (ZPD, scaffolding), Skinner (reinforcement).",
      "Bedakan assessment as/for/of learning dan tindak lanjutnya: formatif untuk perbaikan, sumatif untuk capaian akhir, refleksi diri murid untuk metakognisi.",
      "Latih soal kasus kelas: diferensiasi konten-proses-produk, IEP untuk murid berkebutuhan khusus, remedial vs pengayaan, dan feedback yang spesifik.",
      "Ingat empat kompetensi guru (pedagogik, kepribadian, sosial, profesional) dan kode etik, termasuk menolak hadiah terkait nilai.",
    ],
    topics: [
      "Konsep Disiplin Ilmu, Hirarki Konsep, dan Prasyarat Belajar",
      "Teori Belajar Ausubel, Gagne, dan Piaget",
      "Taksonomi Bloom (Kognitif, Afektif, Psikomotorik)",
      "Tahapan Perkembangan dan Karakteristik Murid Berkebutuhan Khusus",
      "Profil Pelajar Indonesia dan Learning Objective",
      "IEP dan Differentiated Learning",
      "Komunikasi, Active Listening, dan Interaksi Guru-Murid",
      "Motivasi, Reinforcement, Behavior Modification, dan Habit Formation",
      "Desain Pembelajaran dan Facilitating Learning",
      "Asesmen Kelas: Assessment As/Of/For Learning dan Feedback",
      "Remedial, Pengayaan, dan Refleksi Pembelajaran",
      "Kode Etik Guru, School Safety, Diversity, dan Perencanaan Karir",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Guru Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 92, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Teori belajar dan perkembangan murid",
        body: "Ausubel menekankan belajar bermakna: materi baru dikaitkan dengan struktur pengetahuan yang sudah dimiliki, dibantu advance organizer sebagai kerangka awal. Piaget membagi perkembangan kognitif menjadi sensorimotor (0–2 tahun, object permanence), praoperasional (2–7 tahun, egosentris), operasional konkret (7–11 tahun, konservasi), dan operasional formal (11 tahun ke atas, berpikir abstrak-hipotetis). Gagne menyusun peristiwa pembelajaran dari menarik perhatian, menyampaikan tujuan, mengingatkan prasyarat, menyajikan materi, memberi bimbingan, memancing kinerja, memberi umpan balik, menilai, hingga meningkatkan retensi dan transfer. Vygotsky menambahkan ZPD dan scaffolding: bantuan bertahap yang dilepas seiring kemandirian. Taksonomi Bloom revisi mengurutkan kognitif dari mengingat sampai mencipta, di samping ranah afektif (sikap) dan psikomotorik (keterampilan).",
        points: ["Ausubel: advance organizer dan belajar bermakna.", "Piaget: konkret 7–11 tahun, formal mulai 11 tahun.", "Scaffolding dilepas bertahap menuju kemandirian."],
        sync: "Soal tryout menguji pasangan tokoh-teori, tahap Piaget, dan tingkatan Bloom lewat kasus kelas.",
        examples: [{ question: "Guru memberi kerangka konsep umum sebelum masuk ke materi rinci agar murid dapat mengaitkannya dengan pengetahuan lama. Ini penerapan teori …", options: ["Ausubel (advance organizer)", "Skinner (reinforcement)", "Maslow (hierarki kebutuhan)", "Bandura (modeling)"], answerIndex: 0, explanation: "Advance organizer Ausubel menjembatani pengetahuan lama dan materi baru." }],
      },
      {
        heading: "Desain pembelajaran, diferensiasi, dan IEP",
        body: "Desain pembelajaran yang baik berangkat dari tujuan (learning objective yang terukur, misalnya format ABCD: audience, behavior, condition, degree), lalu asesmen, kemudian aktivitas (backward design). Tujuan Pembelajaran diturunkan dari Capaian Pembelajaran dan diurutkan dalam Alur Tujuan Pembelajaran. Differentiated learning menyesuaikan konten, proses, dan produk berdasarkan kesiapan, minat, dan profil belajar murid — bukan menurunkan tujuan. Untuk murid berkebutuhan khusus, IEP/RPI disusun dari hasil asesmen individual dan ditinjau berkala. Universal Design for Learning merancang akses bagi semua sejak awal melalui beragam cara representasi, aksi-ekspresi, dan keterlibatan. Guru berperan sebagai fasilitator yang merancang pengalaman belajar, bukan satu-satunya sumber pengetahuan.",
        points: ["Backward design: tujuan → asesmen → aktivitas.", "Diferensiasi: konten, proses, produk.", "IEP berangkat dari asesmen individual."],
        sync: "Soal tryout berbentuk kasus diferensiasi, IEP, dan penyusunan tujuan pembelajaran.",
      },
      {
        heading: "Asesmen kelas, feedback, remedial, dan pengayaan",
        body: "Assessment for learning bersifat formatif selama proses (misalnya exit ticket) untuk memperbaiki pembelajaran; assessment of learning bersifat sumatif di akhir periode; assessment as learning melatih murid menilai dan merefleksikan belajarnya sendiri. Instrumen yang baik valid (mengukur yang seharusnya diukur) dan reliabel (konsisten), dengan soal yang daya bedanya baik dan pengecoh yang berfungsi. Feedback efektif bersifat spesifik, tepat waktu, dan menunjukkan langkah perbaikan. Hasil asesmen ditindaklanjuti: remedial bagi yang belum tuntas dengan pembelajaran dan penilaian ulang, pengayaan bagi yang tuntas lebih cepat dengan tantangan lebih dalam. Rubrik analitik menilai tiap aspek terpisah, rubrik holistik memberi satu penilaian menyeluruh.",
        points: ["Formatif = perbaikan proses; sumatif = capaian akhir.", "Validitas ≠ reliabilitas.", "Remedial untuk belum tuntas, pengayaan untuk tuntas cepat."],
        sync: "Soal tryout menguji jenis asesmen, validitas-reliabilitas, analisis butir soal, dan tindak lanjut hasil asesmen.",
      },
      {
        heading: "Motivasi, pengelolaan kelas, etika, dan keamanan sekolah",
        body: "Motivasi intrinsik tumbuh dari minat, otonomi, relevansi, dan tantangan yang terjangkau; pengakuan spesifik atas usaha lebih sehat daripada hadiah materi terus-menerus. Reinforcement positif menambah stimulus menyenangkan, reinforcement negatif menghilangkan stimulus tidak menyenangkan — keduanya menguatkan perilaku, berbeda dari punishment yang melemahkannya. Kesepakatan kelas disusun bersama murid, kebiasaan positif dibentuk lewat rutinitas konsisten dan teladan, dan manajemen kelas preventif menekankan hubungan positif serta keterlibatan belajar. Kode etik guru menuntut kerahasiaan informasi murid dan penolakan hadiah terkait nilai. School safety mencakup pencegahan perundungan serta keamanan fisik dan psikologis, dan keberagaman (diversity) dihargai lewat bahan ajar yang mewakili latar murid.",
        points: ["Negative reinforcement menguatkan, punishment melemahkan.", "Kesepakatan kelas disusun bersama murid.", "Hadiah terkait nilai = konflik kepentingan."],
        sync: "Soal tryout menguji motivasi, reinforcement, kesepakatan kelas, kode etik, dan school safety.",
      },
    ],
  },
  {
    id: "skb-jaksa",
    track: "skb",
    title: "SKB Jaksa Ahli Pertama",
    subtitle: "SKB · Hukum · B/5457/2024 no. 103 · Kejaksaan",
    info: INFO("600 formasi Jaksa di Kejaksaan"),
    intro:
      "Materi pokok Jaksa Ahli Pertama (B/5457/2024 no. 103): Kemampuan Khusus meliputi asas-asas hukum pidana, hukum pidana, hukum acara pidana, hukum pidana khusus, hukum pidana internasional, kemahiran litigasi, hukum perjanjian internasional, hukum dan HAM, hukum perdata, hukum waris perdata, hukum perjanjian, hukum acara perdata, hukum acara TUN, hukum tata negara, hukum adat, ilmu negara, pengantar ilmu hukum, hukum HKI, hukum ketenagakerjaan, hukum otonomi daerah dan desa, hukum perusahaan, hukum agraria, hukum internasional, hukum dan masyarakat, hukum laut internasional, hukum bisnis, serta etika dan tanggung jawab profesi. Pengetahuan Umum meliputi sosiologi dan budaya dasar, kriminologi, filsafat hukum, argumentasi hukum, metode penelitian dan penulisan hukum, statistik dasar, kesehatan dasar, penggunaan bahasa asing, dan penguasaan komputer. Metode SKB Kejaksaan menurut sumber sekunder yang mengutip pengumuman Kejaksaan: CAT 50% + tes praktik kerja 40% + wawancara 10%, dengan tes kesehatan (jasmani, jiwa, psikotes) yang menggugurkan; praktik kerja Jaksa berupa simulasi analisis berkas perkara menjadi telaah berisi analisis hukum, pertimbangan, dan rekomendasi. Syarat menurut sumber yang sama antara lain usia maks 24 tahun, belum menikah, IPK min 3,00, tinggi badan min 160 cm (pria)/155 cm (wanita), dan sertifikat bahasa Inggris — cek pengumuman resmi Kejaksaan untuk kepastiannya. " +
      SUMBER,
    tips: [
      "Kuasai peran jaksa: dominus litis, asas oportunitas/deponering oleh Jaksa Agung, dakwaan, requisitoir, dan eksekusi putusan.",
      "Bedakan alasan pembenar vs pemaaf, putusan bebas vs lepas, banding vs kasasi vs peninjauan kembali, dan ne bis in idem.",
      "Hafalkan pasangan undang-undang khusus: Tipikor UU 31/1999 jo. 20/2001, TPPU UU 8/2010, Narkotika UU 35/2009, Terorisme UU 5/2018, TPPO UU 21/2007, Kejaksaan UU 11/2021.",
      "Latih analisis berkas perkara: unsur tindak pidana, alat bukti, dan rekomendasi penuntutan — sesuai praktik kerja SKB Kejaksaan.",
    ],
    topics: [
      "Umum: Sosiologi, Budaya Dasar, dan Kriminologi",
      "Umum: Filsafat Hukum dan Argumentasi Hukum",
      "Umum: Metode Penelitian & Penulisan Hukum, Statistik Dasar",
      "Umum: Kesehatan Dasar, Bahasa Asing, dan Komputer",
      "Khusus: Asas Hukum Pidana, Hukum Pidana, dan Hukum Acara Pidana",
      "Khusus: Hukum Pidana Khusus dan Hukum Pidana Internasional",
      "Khusus: Kemahiran Litigasi dan Etika Profesi Jaksa",
      "Khusus: Hukum Perdata, Waris, Perjanjian, dan Acara Perdata",
      "Khusus: Hukum Tata Negara, Acara TUN, Adat, dan Ilmu Negara",
      "Khusus: HKI, Ketenagakerjaan, Perusahaan, Agraria, dan Bisnis",
      "Khusus: Hukum Internasional, Perjanjian Internasional, dan Hukum Laut",
      "Khusus: Hukum & HAM, Hukum & Masyarakat, Otonomi Daerah & Desa",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Jaksa Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 103, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Peran jaksa dan hukum acara pidana",
        body: "Jaksa adalah dominus litis, pengendali penuntutan: meneliti berkas penyidikan, menyusun surat dakwaan yang memuat identitas terdakwa serta uraian cermat-jelas-lengkap tindak pidana, membuktikan di persidangan, menyampaikan requisitoir (tuntutan), dan mengeksekusi putusan berkekuatan hukum tetap. Asas oportunitas memberi Jaksa Agung kewenangan mengesampingkan perkara demi kepentingan umum (deponering). Alat bukti sah meliputi keterangan saksi, keterangan ahli, surat, petunjuk, dan keterangan terdakwa. Praperadilan menguji sah tidaknya penangkapan, penahanan, dan penghentian penyidikan/penuntutan. Banding memeriksa ulang perkara di pengadilan tinggi, kasasi menilai penerapan hukum, dan peninjauan kembali adalah upaya luar biasa atas putusan inkracht. UU Kejaksaan yang berlaku adalah UU 11/2021.",
        points: ["Dominus litis = jaksa pengendali penuntutan.", "Deponering hanya oleh Jaksa Agung demi kepentingan umum.", "Banding = fakta+hukum, kasasi = penerapan hukum."],
        sync: "Soal tryout menguji dakwaan, alat bukti, praperadilan, dan upaya hukum.",
        examples: [{ question: "Kewenangan mengesampingkan perkara demi kepentingan umum (deponering) dimiliki oleh …", options: ["Jaksa Agung", "Kepala Kejaksaan Negeri", "Penyidik Polri", "Hakim ketua majelis"], answerIndex: 0, explanation: "Deponering adalah wujud asas oportunitas oleh Jaksa Agung." }],
      },
      {
        heading: "Hukum pidana materiil dan pidana khusus",
        body: "Asas legalitas melarang pemidanaan tanpa peraturan pidana yang telah ada sebelumnya. Kesalahan berbentuk kesengajaan atau kealpaan; alasan pembenar menghapus sifat melawan hukum perbuatan, alasan pemaaf menghapus kesalahan pelaku. Percobaan dipidana bila niat telah nyata dengan permulaan pelaksanaan. Tindak pidana khusus yang wajib dikuasai: korupsi (UU 31/1999 jo. UU 20/2001, kerugian negara harus nyata dan dapat dihitung), pencucian uang (UU 8/2010), narkotika (UU 35/2009, rehabilitasi bagi penyalahguna), terorisme (UU 5/2018), dan perdagangan orang (UU 21/2007). Restorative justice menekankan pemulihan dan perdamaian, diatur antara lain dalam Perja 15/2020. Putusan bebas dijatuhkan bila tidak terbukti, putusan lepas bila perbuatan terbukti tetapi bukan tindak pidana.",
        points: ["Pembenar menyangkut perbuatan, pemaaf menyangkut pelaku.", "Kerugian negara harus actual loss.", "Bebas ≠ lepas dari tuntutan."],
        sync: "Soal tryout menguji asas pidana, unsur kesalahan, dan pasangan undang-undang pidana khusus.",
      },
      {
        heading: "Hukum perdata, tata negara, dan bidang khusus lain",
        body: "Syarat sah perjanjian (Pasal 1320 KUHPerdata): kesepakatan, kecakapan, hal tertentu, sebab yang halal; wanprestasi adalah tidak memenuhi prestasi, perbuatan melawan hukum (Pasal 1365) mewajibkan ganti rugi. Ahli waris golongan I BW adalah pasangan dan keturunan. Mahkamah Konstitusi menguji UU terhadap UUD 1945, Mahkamah Agung menguji peraturan di bawah UU, dan PTUN mengadili sengketa keputusan TUN. HKI meliputi hak cipta (lahir deklaratif), paten (baru, langkah inventif, penerapan industri), dan merek. PT adalah badan hukum bermodal saham dengan organ RUPS, Direksi, dan Dewan Komisaris. Hukum agraria berlandaskan UUPA UU 5/1960, dan ZEE Indonesia membentang 200 mil laut menurut UNCLOS 1982.",
        points: ["Pasal 1320: empat syarat sah perjanjian.", "MK uji UU, MA uji peraturan di bawah UU.", "Hak cipta deklaratif, paten konstitutif."],
        sync: "Soal tryout menguji perdata, waris, HTN, HKI, perusahaan, agraria, dan hukum laut.",
      },
      {
        heading: "Pengetahuan umum: kriminologi, filsafat, dan argumentasi",
        body: "Kriminologi mengkaji kejahatan, pelaku, korban, dan reaksi masyarakat; teori asosiasi diferensial Sutherland menyatakan perilaku kriminal dipelajari dari pergaulan. Filsafat hukum membahas hakikat dan tujuan hukum — Radbruch menyebut keadilan, kemanfaatan, dan kepastian hukum. Argumentasi hukum memadukan fakta, norma, dan penalaran logis; dalam silogisme, norma adalah premis mayor dan fakta premis minor. Penelitian hukum normatif meneliti bahan hukum primer (peraturan, putusan), sekunder, dan tersier. Statistik dasar: median nilai tengah, modus terbanyak, mean rata-rata. Kesehatan dasar bagi jaksa terutama memahami visum et repertum yang dibuat dokter atas permintaan penyidik.",
        points: ["Radbruch: keadilan, kemanfaatan, kepastian.", "Norma = premis mayor, fakta = premis minor.", "VeR dibuat dokter atas permintaan penyidik."],
        sync: "Soal tryout menguji kriminologi, filsafat hukum, argumentasi, metpen, dan statistik dasar.",
      },
    ],
  },
  {
    id: "skb-analis-hukum",
    track: "skb",
    title: "SKB Analis Hukum Ahli Pertama",
    subtitle: "SKB · Hukum · B/5457/2024 no. 7",
    info: INFO("Bagian dari 19.016 formasi bidang Hukum, HAM, peradilan & pemasyarakatan — rincian per jabatan lihat daftar formasi SSCASN"),
    intro:
      "Materi pokok Analis Hukum Ahli Pertama (B/5457/2024 no. 7): Kemampuan Umum meliputi hukum pidana, hukum perdata, hukum acara, hukum tata negara, hukum internasional, hukum administrasi negara, dan hukum umum. Kemampuan Khusus meliputi data/bahan pemantauan dan peninjauan serta analisis dan evaluasi permasalahan hukum dan peraturan; penyelesaian permasalahan hukum dan pengawasan pelaksanaan peraturan; penyusunan/evaluasi dokumen perjanjian; pengelolaan dan pengembangan informasi hukum; pelayanan hukum dan perizinan; serta advokasi hukum (perdata, TUN, uji materiil; nonlitigasi; adjudikasi; forum alternatif penyelesaian sengketa). " +
      SUMBER,
    tips: [
      "Kuasai hierarki peraturan dan asas lex superior, lex specialis, lex posterior beserta contoh penerapannya.",
      "Pahami alur kerja analis hukum: pemantauan-peninjauan peraturan, analisis-evaluasi, telaahan hukum, lalu rekomendasi yang dapat dilaksanakan.",
      "Bedakan advokasi litigasi (perdata, TUN, uji materiil) dan nonlitigasi (negosiasi, mediasi, konsiliasi, arbitrase, adjudikasi).",
      "Ingat pasangan aturan: pembentukan peraturan UU 12/2011 jo. UU 13/2022, administrasi pemerintahan UU 30/2014, keterbukaan informasi UU 14/2008, arbitrase UU 30/1999, JDIH Perpres 33/2012.",
    ],
    topics: [
      "Umum: Hukum Pidana dan Hukum Perdata",
      "Umum: Hukum Acara dan Hukum Tata Negara",
      "Umum: Hukum Internasional dan Hukum Administrasi Negara",
      "Umum: Hukum Umum dan Pembentukan Peraturan Perundang-undangan",
      "Khusus: Pemantauan & Peninjauan Peraturan",
      "Khusus: Analisis & Evaluasi Permasalahan Hukum dan Peraturan",
      "Khusus: Penyelesaian Permasalahan Hukum & Pengawasan Pelaksanaan Peraturan",
      "Khusus: Penyusunan dan Evaluasi Dokumen Perjanjian",
      "Khusus: Pengelolaan & Pengembangan Informasi Hukum (JDIH)",
      "Khusus: Pelayanan Hukum dan Perizinan",
      "Khusus: Advokasi Litigasi (Perdata, TUN, Uji Materiil)",
      "Khusus: Advokasi Nonlitigasi, Adjudikasi, dan APS",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Analis Hukum Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 7, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Pembentukan peraturan dan hierarki norma",
        body: "Hierarki peraturan perundang-undangan: UUD 1945, Ketetapan MPR, UU/Perppu, PP, Peraturan Presiden, Perda Provinsi, Perda Kabupaten/Kota. Asas lex superior: peraturan lebih tinggi mengesampingkan yang lebih rendah; lex specialis: ketentuan khusus mengesampingkan yang umum; lex posterior: peraturan baru mengesampingkan yang lama sederajat. Perppu ditetapkan Presiden dalam kegentingan yang memaksa dan harus disetujui DPR. Naskah akademik memuat kajian ilmiah urgensi RUU, Prolegnas adalah instrumen perencanaan pembentukan UU, dan partisipasi masyarakat dijamin melalui masukan lisan/tertulis. Pengharmonisasian menyelaraskan substansi antarperaturan dan teknik perancangan agar tidak terjadi disharmoni. Metode omnibus mengubah banyak UU sekaligus dalam satu UU payung.",
        points: ["Hierarki: UUD 1945 sampai Perda kab/kota.", "Lex superior, specialis, posterior — jangan tertukar.", "Perppu hanya untuk kegentingan yang memaksa."],
        sync: "Soal tryout menguji hierarki, asas konflik norma, naskah akademik, dan harmonisasi.",
        examples: [{ question: "Peraturan daerah yang bertentangan dengan undang-undang diuji melalui …", options: ["Mahkamah Agung (uji materiil peraturan di bawah UU)", "Mahkamah Konstitusi", "PTUN", "DPRD"], answerIndex: 0, explanation: "MA menguji peraturan di bawah UU terhadap UU; MK menguji UU terhadap UUD." }],
      },
      {
        heading: "Pemantauan, peninjauan, dan analisis-evaluasi peraturan",
        body: "Analis hukum mengumpulkan data/bahan pemantauan dari laporan pelaksanaan, pengaduan masyarakat, dan putusan pengadilan untuk menilai keberlakuan dan efektivitas peraturan. Peninjauan (review) dapat berujung rekomendasi peraturan tetap berlaku, diubah, atau dicabut — misalnya bila banyak ketentuan tidak dapat dilaksanakan atau multitafsir. Analisis dan evaluasi menilai kesesuaian dengan Pancasila/UUD, efektivitas, serta dampak sosial-ekonomi. Telaahan hukum (legal opinion) yang baik memuat fakta, isu hukum, analisis norma dan yurisprudensi, kesimpulan, serta rekomendasi yang jelas, dapat dilaksanakan, dan menyebutkan dasar hukum beserta risikonya. Pengawasan pelaksanaan peraturan memastikan peraturan dilaksanakan sesuai tujuan dan tidak disalahgunakan.",
        points: ["Review: pertahankan, ubah, atau cabut.", "Telaahan: fakta-isu-analisis-kesimpulan-rekomendasi.", "Data pemantauan harus valid dan terverifikasi."],
        sync: "Soal tryout menguji indikator revisi peraturan, disharmoni, dan struktur telaahan hukum.",
      },
      {
        heading: "Perjanjian, informasi hukum, dan perizinan",
        body: "MoU berisi kesepahaman awal, sedangkan perjanjian kerja sama (PKS) mengatur para pihak, ruang lingkup, hak-kewajiban, jangka waktu, dan penyelesaian perselisihan secara rinci; adendum mengubah/melengkapi perjanjian pokok, dan klausul force majeure mengatur keadaan kahar. Analis hukum memeriksa kewenangan para pihak, kesesuaian dengan peraturan, dan keseimbangan hak-kewajiban. JDIH (Perpres 33/2012) menyediakan akses informasi hukum yang lengkap, akurat, mutakhir status keberlakuannya, dan mudah ditelusuri. Perizinan berusaha berbasis risiko melalui OSS mengelompokkan usaha menurut tingkat risiko; NIB adalah identitas sekaligus perizinan dasar. Izin tanpa kewenangan atau diperoleh dengan data palsu dapat dibatalkan.",
        points: ["MoU pendahuluan, PKS rinci mengikat.", "JDIH: akurat dan mutakhir statusnya.", "NIB = identitas + perizinan dasar OSS."],
        sync: "Soal tryout menguji MoU vs PKS, adendum, JDIH, dan perizinan berbasis risiko.",
      },
      {
        heading: "Advokasi litigasi dan alternatif penyelesaian sengketa",
        body: "Advokasi litigasi membela kepentingan instansi di pengadilan: perdata (jawaban gugatan dan bukti), TUN (menjawab gugatan atas KTUN yang konkret-individual-final), dan uji materiil (memberi keterangan bahwa peraturan tidak bertentangan dengan peraturan lebih tinggi). Advokasi nonlitigasi menyelesaikan sengketa di luar pengadilan melalui konsultasi, negosiasi, mediasi (mediator memfasilitasi), konsiliasi (konsiliator dapat mengusulkan solusi), penilaian ahli, arbitrase (putusan final dan mengikat berdasarkan perjanjian arbitrase, UU 30/1999), dan adjudikasi dalam sengketa konstruksi. Kesepakatan mediasi pengadilan dapat dikuatkan menjadi akta perdamaian yang berkekuatan eksekutorial. Putusan inkracht wajib dilaksanakan para pihak.",
        points: ["KTUN: konkret, individual, final.", "Mediasi memfasilitasi, konsiliasi mengusulkan, arbitrase memutus.", "Akta perdamaian berkekuatan eksekutorial."],
        sync: "Soal tryout menguji advokasi perdata/TUN/uji materiil dan perbedaan forum APS.",
      },
    ],
  },
  {
    id: "skb-pemeriksa-keimigrasian",
    track: "skb",
    title: "SKB Pemeriksa Keimigrasian Pemula",
    subtitle: "SKB · Hukum & Keimigrasian · B/5457/2024 no. 197 · Kemenimipas",
    info: INFO("869 formasi Pemeriksa Keimigrasian Pemula (SLTA) di Kemenimipas"),
    intro:
      "Materi pokok Pemeriksa Keimigrasian Pemula (B/5457/2024 no. 197): Kemampuan Umum meliputi pengetahuan umum dan peraturan keimigrasian. Kemampuan Khusus meliputi pengetahuan umum, peraturan keimigrasian, intelijen keimigrasian, izin tinggal keimigrasian, kerja sama keimigrasian, lalu lintas keimigrasian, pengawasan dan penindakan keimigrasian, serta sistem dan teknologi informasi keimigrasian. Metode SKB Kemenimipas untuk Pemeriksa Keimigrasian Pemula menurut sumber sekunder yang mengutip pengumuman Kemenimipas: CAT substansi jabatan 50% + kesamaptaan 30% (menggugurkan) + kesehatan 10% (menggugurkan) + wawancara 10% — cek pengumuman resmi Kemenimipas untuk kepastiannya. " +
      SUMBER,
    tips: [
      "Kuasai UU 6/2011: definisi keimigrasian, paspor, visa, izin tinggal kunjungan/ITAS/ITAP, pencegahan vs penangkalan, deportasi, dan detensi.",
      "Bedakan pencegahan (larangan keluar) dan penangkalan (larangan masuk), serta tindakan administratif keimigrasian vs tindak pidana keimigrasian.",
      "Pahami alur pemeriksaan di TPI: dokumen perjalanan, visa/izin tinggal, daftar cekal, biometrik, autogate, dan SIMKIM.",
      "Ingat prinsip selective policy: orang asing yang masuk harus bermanfaat dan tidak membahayakan keamanan serta ketertiban umum.",
    ],
    topics: [
      "Umum: Pengetahuan Umum (Pancasila, UUD 1945, Geografi, ASEAN)",
      "Umum: Peraturan Keimigrasian (UU 6/2011)",
      "Khusus: Intelijen Keimigrasian",
      "Khusus: Izin Tinggal Keimigrasian (Kunjungan, ITAS, ITAP)",
      "Khusus: Kerja Sama Keimigrasian",
      "Khusus: Lalu Lintas Keimigrasian dan TPI",
      "Khusus: Pengawasan dan Penindakan Keimigrasian",
      "Khusus: Sistem dan Teknologi Informasi Keimigrasian (SIMKIM)",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Pemeriksa Keimigrasian Pemula berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 197, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Peraturan keimigrasian dan dokumen perjalanan",
        body: "UU 6/2011 mengatur lalu lintas orang masuk/keluar wilayah Indonesia serta pengawasannya demi kedaulatan negara, dengan prinsip selective policy: orang asing yang boleh masuk adalah yang bermanfaat dan tidak membahayakan keamanan serta ketertiban umum. Paspor RI adalah dokumen perjalanan WNI (e-paspor dilengkapi chip biometrik), visa adalah persetujuan masuk bagi orang asing, dan bebas visa kunjungan diatur Peraturan Presiden untuk negara tertentu. Pemeriksaan di Tempat Pemeriksaan Imigrasi (bandara, pelabuhan, pos lintas batas) meliputi dokumen perjalanan, visa/izin tinggal, dan daftar pencegahan/penangkalan. Pengangkut wajib memastikan penumpangnya berdokumen sah; orang asing yang ditolak masuk dikembalikan dengan pengangkutan yang membawanya.",
        points: ["Selective policy: bermanfaat + tidak membahayakan.", "TPI: bandara, pelabuhan, pos lintas batas.", "Pengangkut wajib memeriksa dokumen penumpang."],
        sync: "Soal tryout menguji definisi UU 6/2011, paspor, visa, dan pemeriksaan TPI.",
        examples: [{ question: "Larangan masuk wilayah Indonesia terhadap orang asing tertentu disebut …", options: ["Penangkalan", "Pencegahan", "Deportasi", "Detensi"], answerIndex: 0, explanation: "Penangkalan = larangan masuk; pencegahan = larangan keluar." }],
      },
      {
        heading: "Izin tinggal keimigrasian",
        body: "Izin tinggal kunjungan untuk kunjungan singkat (wisata, keluarga, tugas pemerintahan) dan tidak boleh dipakai bekerja menerima upah. Izin Tinggal Terbatas (ITAS) untuk tinggal terbatas, misalnya bekerja (dengan pengesahan RPTKA dan izin kerja), belajar, investasi, atau penyatuan keluarga. Izin Tinggal Tetap (ITAP) diberikan setelah memenuhi syarat dari ITAS. Alih status mengubah status izin tinggal (kunjungan menjadi terbatas, terbatas menjadi tetap), dan izin masuk kembali melekat pada ITAS/ITAP untuk perjalanan keluar-masuk. Penjamin/sponsor bertanggung jawab atas keberadaan dan kegiatan orang asing yang dijaminnya. Overstay dikenai biaya beban per hari sesuai tarif PNBP dan dapat berujung deportasi serta penangkalan.",
        points: ["Kunjungan ≠ izin bekerja.", "ITAS kerja perlu RPTKA + izin kerja.", "Overstay: biaya beban, deportasi, penangkalan."],
        sync: "Soal tryout menguji jenis izin tinggal, alih status, penjamin, dan overstay.",
      },
      {
        heading: "Pengawasan, penindakan, dan intelijen keimigrasian",
        body: "Pengawasan keimigrasian dilakukan saat orang asing masuk, selama berada, dan saat keluar wilayah Indonesia, termasuk kewajiban pengelola penginapan melaporkan tamu asing dan kewajiban orang asing melaporkan perubahan alamat. Tindakan administratif keimigrasian meliputi pencegahan, penangkalan, pembatalan izin tinggal, deportasi, dan detensi di Rumah Detensi Imigrasi — bersifat administratif, bukan pidana. Tindak pidana keimigrasian, misalnya pemalsuan data dokumen perjalanan dan penyelundupan manusia, disidik PPNS Keimigrasian berkoordinasi dengan Polri. Intelijen keimigrasian mengumpulkan dan menganalisis informasi untuk pengawasan, pencegahan, penangkalan, dan penindakan terhadap ancaman keamanan dan ketertiban.",
        points: ["TAK bersifat administratif, bukan pidana.", "PPNS imigrasi menyidik tindak pidana keimigrasian.", "Pengawasan: masuk, berada, keluar."],
        sync: "Soal tryout menguji TAK, detensi, PPNS, dan intelijen keimigrasian.",
      },
      {
        heading: "Lalu lintas, kerja sama, dan teknologi informasi keimigrasian",
        body: "Lalu lintas keimigrasian melewati TPI di bandara dan pelabuhan internasional serta pos lintas batas negara di perbatasan darat dengan Malaysia, Papua Nugini, dan Timor Leste; penduduk perbatasan dapat memakai pas lintas batas sesuai perjanjian antarnegara. Kerja sama keimigrasian bilateral/multilateral mendukung pertukaran informasi dan penanganan kejahatan lintas negara, termasuk dalam ASEAN. Sistem informasi manajemen keimigrasian (SIMKIM) mengelola data lalu lintas orang, dokumen perjalanan, dan izin tinggal secara terpadu; autogate dan pengenalan wajah mempercepat pemeriksaan paspor elektronik, dan data biometrik (foto wajah, sidik jari) memastikan identitas pemegang dokumen. Petugas wajib berintegritas dan menolak gratifikasi terkait pelayanan.",
        points: ["Perbatasan darat: Malaysia, PNG, Timor Leste.", "SIMKIM terpadu + biometrik + autogate.", "Gratifikasi pelayanan wajib ditolak/dilaporkan."],
        sync: "Soal tryout menguji PLBN, pas lintas batas, kerja sama, SIMKIM, dan biometrik.",
      },
    ],
  },
];
