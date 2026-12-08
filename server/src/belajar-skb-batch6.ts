// Materi Belajar SKB Batch 6 — Administrasi. Topik mengikuti materi
// pokok Surat MenPANRB B/5457/M.SM.01.00/2024 (laporan riset SKB
// formasi 2026-12-08 §9, §19 prioritas 7). Surat materi pokok SKB 2026
// belum terbit per 8 Desember 2026. Bidang administrasi lintas instansi,
// tidak punya satu angka formasi sendiri. Daftar topik terlihat semua
// pengunjung; isi materi mendalam hanya member Akses Semua.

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
const FORMASI_LINTAS =
  "Tersebar lintas instansi — rincian per instansi lihat daftar formasi SSCASN";

export const SKB_BATCH6_BELAJAR_PAGES: BelajarPage[] = [
  {
    id: "skb-analis-kebijakan",
    track: "skb",
    title: "SKB Analis Kebijakan Ahli Pertama",
    subtitle: "SKB · Administrasi · B/5457/2024 no. 11",
    info: INFO(FORMASI_LINTAS),
    intro:
      "Materi pokok Analis Kebijakan Ahli Pertama (B/5457/2024 no. 11) terdiri atas Kemampuan Analisis — Konsep & Studi Kebijakan Publik, Manajemen Kebijakan Publik, Metodologi Riset Kebijakan, Analisis Kebijakan Publik, Dokumentasi Saran Kebijakan — dan Kemampuan Politis — Publikasi Saran Kebijakan, Komunikasi & Konsultasi Kebijakan, Pemetaan Stakeholder & Advokasi Kebijakan Publik. Analis Kebijakan memberi saran kebijakan berbasis bukti kepada pimpinan di berbagai instansi. " +
      SUMBER,
    tips: [
      "Kuasai siklus kebijakan: agenda setting, formulasi, legitimasi, implementasi, evaluasi — dan model Dye, Lindblom, Kingdon.",
      "Bedakan efektivitas, efisiensi, ekuitas; output vs outcome; monitoring vs evaluasi.",
      "Latih metodologi riset: validitas-reliabilitas, triangulasi, RCT/kuasi-eksperimen, analisis biaya-manfaat.",
      "Pahami matriks stakeholder kepentingan-pengaruh dan strategi advokasi berbasis bukti tanpa gratifikasi.",
    ],
    topics: [
      "Analisis: Konsep & Studi Kebijakan Publik",
      "Analisis: Siklus Kebijakan dan Agenda Setting",
      "Analisis: Manajemen Kebijakan Publik",
      "Analisis: Metodologi Riset Kebijakan",
      "Analisis: Analisis Kebijakan Publik dan Kriteria Penilaian",
      "Analisis: Dokumentasi Saran Kebijakan dan Policy Brief",
      "Politis: Publikasi Saran Kebijakan",
      "Politis: Komunikasi & Konsultasi Kebijakan",
      "Politis: Pemetaan Stakeholder",
      "Politis: Advokasi Kebijakan Publik",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Analis Kebijakan Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Analisis + 50 Kemampuan Politis) mengikuti materi pokok B/5457/2024 no. 11, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Konsep dan siklus kebijakan publik",
        body: "Kebijakan publik adalah tindakan atau keputusan pemerintah untuk mengatasi masalah publik; Thomas Dye merumuskannya sebagai apa pun yang dipilih pemerintah untuk dilakukan atau tidak dilakukan. Siklus kebijakan bergerak dari identifikasi masalah dan agenda setting, formulasi alternatif, legitimasi oleh pejabat berwenang, implementasi, sampai evaluasi dan kemungkinan terminasi. Intervensi pemerintah dibenarkan antara lain oleh kegagalan pasar: eksternalitas, barang publik yang non-rival dan non-eksklusif, monopoli, dan asimetri informasi. Instrumen kebijakan meliputi regulasi, instrumen fiskal seperti subsidi dan pajak, penyediaan langsung, dan kampanye informasi.",
        points: ["Siklus: agenda setting → formulasi → legitimasi → implementasi → evaluasi.", "Barang publik bersifat non-rival dan non-eksklusif.", "Model inkremental Lindblom: perubahan kecil bertahap."],
        sync: "Soal tryout menguji definisi, tahapan siklus, kegagalan pasar, dan instrumen kebijakan.",
        examples: [{ question: "Pencemaran sungai oleh pabrik yang merugikan warga sekitar adalah contoh …", options: ["Eksternalitas negatif", "Barang publik", "Monopoli", "Asimetri informasi"], answerIndex: 0, explanation: "Dampak merugikan pihak ketiga di luar transaksi adalah eksternalitas negatif." }],
      },
      {
        heading: "Analisis dan riset kebijakan",
        body: "Analisis kebijakan menilai alternatif dengan kriteria efektivitas (pencapaian tujuan), efisiensi (hasil dibanding sumber daya), ekuitas (keadilan distribusi), kelayakan politik, dan kelayakan administratif. Analisis biaya-manfaat membandingkan total biaya dan manfaat secara terukur, dengan diskonto untuk nilai masa depan dan analisis sensitivitas terhadap asumsi kunci. Riset kebijakan yang mengukur dampak kausal memakai eksperimen atau kuasi-eksperimen dengan kelompok pembanding; validitas berarti instrumen mengukur yang hendak diukur, reliabilitas berarti hasil konsisten, dan triangulasi memadukan berbagai sumber/metode. Indikator kinerja mengikuti prinsip SMART dan membedakan output kegiatan dari outcome berupa perubahan yang dirasakan masyarakat.",
        points: ["Efektivitas = tujuan tercapai; efisiensi = hasil per sumber daya.", "RCT mengacak kelompok perlakuan dan kontrol.", "Output adalah produk kegiatan; outcome adalah perubahan."],
        sync: "Soal tryout berbentuk kasus kriteria penilaian, CBA, dan metodologi riset kebijakan.",
      },
      {
        heading: "Manajemen dan dokumentasi saran kebijakan",
        body: "Manajemen kebijakan publik mengelola perencanaan, pengorganisasian, pelaksanaan, dan pengendalian kebijakan; monitoring memantau pelaksanaan selama kebijakan berjalan, sedangkan evaluasi menilai hasil dan dampaknya. Dokumentasi saran kebijakan yang baik memuat latar belakang masalah, bukti/data, alternatif, rekomendasi yang dapat dilaksanakan (jelas siapa melakukan apa dan kapan), serta risiko pelaksanaan, dan diarsipkan agar dasar rekomendasi dapat ditelusuri. Policy brief menyampaikan inti masalah dan rekomendasi secara ringkas kepada pengambil keputusan, sedangkan naskah akademik memberi landasan ilmiah bagi rancangan peraturan.",
        points: ["Monitoring memantau proses; evaluasi menilai dampak.", "Rekomendasi actionable: siapa, apa, kapan, sumber daya apa.", "Policy brief ringkas dan berbasis bukti."],
        sync: "Soal tryout menguji monitoring-evaluasi, indikator SMART, dan dokumentasi saran kebijakan.",
      },
      {
        heading: "Stakeholder, konsultasi, dan advokasi",
        body: "Pemetaan stakeholder mengidentifikasi kepentingan dan pengaruh aktor: kuadran pengaruh-kepentingan tinggi dikelola secara dekat, pengaruh tinggi-kepentingan rendah dijaga kepuasannya. Konsultasi publik menampung masukan sebelum kebijakan ditetapkan, dengan umpan balik yang didokumentasikan dan ditindaklanjuti; konsultasi yang hanya formalitas disebut tokenism. Advokasi kebijakan adalah upaya sistematis memengaruhi pengambil keputusan, idealnya berbasis bukti; jendela kebijakan Kingdon terbuka saat arus masalah, kebijakan, dan politik bertemu. Analis wajib menjaga objektivitas, tidak memanipulasi data, dan menolak gratifikasi.",
        points: ["Stakeholder pengaruh-kepentingan tinggi: manage closely.", "Policy window: problem, policy, dan politics streams bertemu.", "Gratifikasi dalam advokasi dilarang."],
        sync: "Soal tryout menguji matriks stakeholder, konsultasi publik, framing, dan etika advokasi.",
      },
    ],
  },
  {
    id: "skb-arsiparis",
    track: "skb",
    title: "SKB Arsiparis Ahli Pertama",
    subtitle: "SKB · Administrasi · B/5457/2024 no. 36",
    info: INFO(FORMASI_LINTAS),
    intro:
      "Materi pokok Arsiparis Ahli Pertama (B/5457/2024 no. 36): Kemampuan Umum meliputi sejarah, konsep dan teori dasar kearsipan; UU dan PP di bidang kearsipan; UU ASN; dan UU Keterbukaan Informasi Publik. Kemampuan Khusus (11) meliputi arsip dinamis (konsep/teori, peraturan pengelolaan, penyusutan, pemusnahan dan penyerahan statis), arsip statis (konsep/teori, peraturan, preservasi, layanan dan pemanfaatan), SOP kearsipan, penilaian kinerja Arsiparis, serta identifikasi dan pengolahan data arsip untuk SIKN. Acuan utama: UU 43/2009 tentang Kearsipan dan PP 28/2012. " +
      SUMBER,
    tips: [
      "Kuasai UU 43/2009 dan PP 28/2012: arsip dinamis/statis/vital/terjaga, penyusutan, dan sanksi pemusnahan ilegal.",
      "Bedakan arsip aktif-inaktif, nilai guna primer-sekunder, asas provenance dan original order.",
      "Hafalkan alur penyusutan: pemindahan inaktif, pemusnahan sesuai JRA, penyerahan arsip statis ke lembaga kearsipan.",
      "Pahami UU 20/2023 ASN, UU 14/2008 KIP, serta SIKN/JIKN dan metadata arsip.",
    ],
    topics: [
      "Umum: Sejarah, Konsep, dan Teori Dasar Kearsipan",
      "Umum: UU 43/2009 dan PP 28/2012 Bidang Kearsipan",
      "Umum: UU ASN (UU 20/2023) dan Jabatan Fungsional Arsiparis",
      "Umum: UU Keterbukaan Informasi Publik (UU 14/2008)",
      "Khusus: Konsep dan Pengelolaan Arsip Dinamis",
      "Khusus: Penyusutan, Pemusnahan, dan Penyerahan Arsip Statis",
      "Khusus: Konsep dan Pengelolaan Arsip Statis",
      "Khusus: Preservasi Arsip Statis",
      "Khusus: Layanan dan Pemanfaatan Arsip Statis",
      "Khusus: SOP Kearsipan dan Penilaian Kinerja Arsiparis",
      "Khusus: Identifikasi dan Pengolahan Data Arsip untuk SIKN",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Arsiparis Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 36, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Konsep dasar dan peraturan kearsipan",
        body: "UU 43/2009 tentang Kearsipan dan PP 28/2012 adalah acuan utama; ANRI adalah lembaga kearsipan nasional yang menetapkan norma, standar, prosedur, dan kriteria serta membina lembaga kearsipan. Arsip dinamis digunakan langsung oleh penciptanya (aktif bila sering digunakan, inaktif bila frekuensinya menurun), arsip statis bernilai kesejarahan dan dipermanenkan, arsip vital tidak tergantikan bagi kelangsungan operasional, dan arsip terjaga berkaitan dengan keberadaan bangsa dan negara. Asas provenance menjaga arsip menurut penciptanya dan original order mempertahankan susunan aslinya; nilai guna primer untuk pencipta, nilai guna sekunder untuk pihak lain terutama kesejarahan.",
        points: ["UU 43/2009 dan PP 28/2012 adalah acuan kearsipan.", "Arsip statis bernilai kesejarahan dan dipermanenkan.", "Provenance dan original order adalah asas dasar."],
        sync: "Soal tryout menguji definisi jenis arsip, asas kearsipan, dan peran ANRI.",
        examples: [{ question: "Arsip yang frekuensi penggunaannya telah menurun disebut arsip …", options: ["Inaktif", "Aktif", "Statis", "Vital"], answerIndex: 0, explanation: "Arsip dinamis yang jarang digunakan adalah arsip inaktif." }],
      },
      {
        heading: "Pengelolaan arsip dinamis dan penyusutan",
        body: "Pengelolaan arsip dinamis meliputi penciptaan, penggunaan dan pemeliharaan, serta penyusutan. Arsip aktif dikelola unit pengolah, arsip inaktif oleh unit kearsipan; pemindahan disertai berita acara dan daftar arsip. Instrumen wajib pencipta arsip adalah klasifikasi arsip, Jadwal Retensi Arsip (JRA) yang memuat jangka simpan dan nasib akhir, serta sistem klasifikasi keamanan dan akses arsip. Penyusutan meliputi pemindahan arsip inaktif, pemusnahan arsip tidak bernilai guna sesuai JRA dengan persetujuan dan berita acara, dan penyerahan arsip statis kepada lembaga kearsipan; pemusnahan di luar prosedur diancam sanksi pidana.",
        points: ["JRA menentukan retensi dan nasib akhir arsip.", "Pemusnahan wajib prosedural dan terdokumentasi.", "Arsip statis diserahkan ke ANRI/lembaga kearsipan daerah."],
        sync: "Soal tryout berbentuk kasus pemindahan, penilaian, pemusnahan, dan penyerahan arsip.",
      },
      {
        heading: "Arsip statis, preservasi, dan layanan",
        body: "Arsip statis diakuisisi lembaga kearsipan melalui penyerahan dari pencipta arsip, kemudian diolah melalui penataan dan pendeskripsian dengan sarana temu kembali seperti inventaris dan guide; keseluruhan arsip satu pencipta disebut khazanah (fonds). Preservasi preventif mengendalikan suhu, kelembapan relatif sekitar 45–55%, cahaya, dan hama; restorasi memperbaiki arsip rusak dan alih media/digitalisasi melestarikan informasi serta membuka akses dengan pengendalian mutu dan metadata. Layanan arsip statis pada prinsipnya terbuka untuk publik kecuali arsip tertutup, dan dimanfaatkan untuk penelitian, pendidikan, dan pembuktian hak.",
        points: ["Preservasi preventif mengendalikan lingkungan simpan.", "Inventaris dan guide adalah sarana temu kembali.", "Arsip statis terbuka kecuali yang dinyatakan tertutup."],
        sync: "Soal tryout menguji pengolahan, preservasi, alih media, dan layanan arsip statis.",
      },
      {
        heading: "ASN, keterbukaan informasi, dan SIKN",
        body: "UU 20/2023 tentang ASN mengatur PNS dan PPPK dengan nilai dasar BerAKHLAK; jabatan fungsional Arsiparis jenjang keahlian meliputi Ahli Pertama sampai Ahli Utama dan kinerjanya dinilai dari capaian serta perilaku kerja. UU 14/2008 tentang Keterbukaan Informasi Publik menganut prinsip informasi terbuka kecuali yang dikecualikan, dilayani PPID dan diawasi Komisi Informasi. SIKN menghubungkan lembaga kearsipan dan pencipta arsip untuk pengelolaan dan akses arsip, sedangkan JIKN menghubungkan simpul jaringan informasi arsip statis; pengolahan data arsip untuk SIKN memperhatikan standar metadata dan interoperabilitas.",
        points: ["ASN = PNS + PPPK; nilai dasar BerAKHLAK.", "Informasi publik terbuka kecuali yang dikecualikan.", "Metadata menjelaskan konteks, isi, dan struktur arsip."],
        sync: "Soal tryout menguji UU ASN, UU KIP, SOP, penilaian kinerja, dan SIKN.",
      },
    ],
  },
  {
    id: "skb-pranata-humas",
    track: "skb",
    title: "SKB Pranata Humas Ahli Pertama",
    subtitle: "SKB · Administrasi · B/5457/2024 no. 400",
    info: INFO(FORMASI_LINTAS),
    intro:
      "Materi pokok Pranata Humas Ahli Pertama (B/5457/2024 no. 400): Kemampuan Umum meliputi ruang lingkup humas dan etika kehumasan. Kemampuan Khusus (14) meliputi manajemen isu; manajemen komunikasi; karakteristik media; media baru; komunikasi massa; publisitas; penulisan kehumasan; kegiatan-kegiatan humas; komunikasi organisasi; komunikasi interpersonal; teori komunikasi; model komunikasi; metode penelitian komunikasi; dan audit komunikasi. Pranata Humas adalah jabatan fungsional pelayanan informasi dan kehumasan pemerintah. " +
      SUMBER,
    tips: [
      "Kuasai empat model humas Grunig-Hunt: press agentry, informasi publik, dua arah asimetris, dua arah simetris.",
      "Bedakan humas, pemasaran, iklan, dan publisitas; pahami etika humas dan UU 40/1999 Pers serta UU 14/2008 KIP.",
      "Hafalkan teori komunikasi: agenda setting, jarum hipodermik, aliran dua tahap, uses and gratifications, model Lasswell dan Shannon-Weaver.",
      "Latih penulisan siaran pers piramida terbalik 5W+1H, manajemen isu/krisis, dan audit komunikasi.",
    ],
    topics: [
      "Umum: Ruang Lingkup Humas",
      "Umum: Etika Kehumasan",
      "Khusus: Manajemen Isu",
      "Khusus: Manajemen Komunikasi",
      "Khusus: Karakteristik Media dan Media Baru",
      "Khusus: Komunikasi Massa dan Publisitas",
      "Khusus: Penulisan Kehumasan",
      "Khusus: Kegiatan-Kegiatan Humas",
      "Khusus: Komunikasi Organisasi dan Interpersonal",
      "Khusus: Teori dan Model Komunikasi",
      "Khusus: Metode Penelitian Komunikasi",
      "Khusus: Audit Komunikasi",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Pranata Humas Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 400, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Ruang lingkup dan etika kehumasan",
        body: "Humas adalah fungsi manajemen yang membangun hubungan baik dan saling pengertian antara organisasi dan publiknya, berbeda dari pemasaran yang berfokus pada penjualan dan iklan yang berbayar dengan pesan dikendalikan pengiklan; publisitas diperoleh melalui media tanpa membayar ruang/waktu. Empat model humas Grunig-Hunt bergerak dari press agentry yang propagandistis, informasi publik satu arah yang benar, dua arah asimetris yang memakai riset untuk persuasi, sampai dua arah simetris yang dialogis dan saling menyesuaikan. Etika kehumasan menuntut kejujuran, tidak menyesatkan publik, mengungkapkan konflik kepentingan, dan menolak suap/gratifikasi; humas pemerintah membuka informasi sesuai UU 14/2008 dan menghormati kemerdekaan pers UU 40/1999 termasuk hak jawab.",
        points: ["Dua arah simetris adalah model ideal humas modern.", "Iklan berbayar; publisitas diperoleh melalui media.", "Etika humas: jujur dan mengutamakan kepentingan publik."],
        sync: "Soal tryout menguji model humas, publik internal-eksternal, dan etika kehumasan.",
        examples: [{ question: "Model humas yang menekankan dialog dan saling pengertian adalah …", options: ["Dua arah simetris", "Press agentry", "Informasi publik", "Dua arah asimetris"], answerIndex: 0, explanation: "Dua arah simetris bersifat dialogis dan saling menyesuaikan." }],
      },
      {
        heading: "Manajemen isu, komunikasi, dan media",
        body: "Manajemen isu mengidentifikasi, menganalisis, dan menangani isu sebelum berkembang menjadi krisis, melalui strategi respons dan evaluasi; komunikasi krisis menuntut satu pintu juru bicara serta informasi cepat, akurat, konsisten, dan empatik. Manajemen komunikasi mencakup perencanaan berbasis analisis situasi dan tujuan terukur, pelaksanaan, dan evaluasi. Media cetak mendalam dan dapat disimpan, televisi audio-visual dan berdampak emosional, radio auditif dan cepat, sedangkan media baru bersifat digital, interaktif, dan berbasis internet dengan risiko hoaks dan krisis yang menyebar cepat sehingga klarifikasi faktual melalui saluran resmi menjadi kunci.",
        points: ["Isu yang diabaikan berkembang menjadi krisis.", "Media baru digital dan interaktif.", "Klarifikasi faktual menangani hoaks dan disinformasi."],
        sync: "Soal tryout berbentuk kasus manajemen isu/krisis dan karakteristik media.",
      },
      {
        heading: "Teori, model, dan penelitian komunikasi",
        body: "Komunikasi massa ditujukan kepada khalayak luas melalui media massa dengan fungsi pengawasan lingkungan, korelasi, dan transmisi warisan sosial menurut Lasswell. Teori agenda setting menyatakan media memengaruhi isu yang dianggap penting publik, teori jarum hipodermik menganggap pengaruh media langsung dan kuat, aliran dua tahap mengalirkan pesan melalui pemimpin opini, dan uses and gratifications menekankan khalayak aktif. Model Lasswell dirumuskan who says what in which channel to whom with what effect, sedangkan Shannon-Weaver memuat sumber, pemancar, saluran, penerima, tujuan, dan noise. Penelitian komunikasi memakai survei, analisis isi, FGD, dan audit komunikasi untuk menilai efektivitas komunikasi organisasi.",
        points: ["Agenda setting: media menetapkan agenda isu.", "Noise adalah gangguan komunikasi.", "Audit komunikasi menilai efektivitas untuk perbaikan."],
        sync: "Soal tryout menguji teori/model komunikasi dan metode penelitian komunikasi.",
      },
      {
        heading: "Penulisan dan kegiatan kehumasan",
        body: "Siaran pers ditulis dengan struktur piramida terbalik dan unsur 5W+1H, lead merangkum inti berita, dan nilai berita meliputi aktualitas, kedekatan, dampak, ketokohan, dan keunikan. Kegiatan humas meliputi konferensi pers, media gathering, kunjungan pers, pameran, layanan informasi publik, dan media monitoring beserta kliping untuk analisis kecenderungan pemberitaan. Komunikasi organisasi berjalan formal melalui saluran resmi dan informal melalui grapevine, dengan arus ke bawah, ke atas, dan horizontal yang seimbang; komunikasi interpersonal yang efektif ditandai empati, keterbukaan, mendengarkan aktif, dan kesadaran atas komunikasi nonverbal.",
        points: ["Siaran pers: piramida terbalik dan 5W+1H.", "Media monitoring memantau pemberitaan dan percakapan publik.", "Mendengarkan aktif adalah kunci komunikasi interpersonal."],
        sync: "Soal tryout menguji penulisan kehumasan, kegiatan humas, dan komunikasi organisasi-interpersonal.",
      },
    ],
  },
  {
    id: "skb-administrator-kesehatan",
    track: "skb",
    title: "SKB Administrator Kesehatan Ahli Pertama",
    subtitle: "SKB · Administrasi · B/5457/2024 no. 2",
    info: INFO(FORMASI_LINTAS),
    intro:
      "Materi pokok Administrator Kesehatan Ahli Pertama (B/5457/2024 no. 2): Kemampuan Umum meliputi peraturan kepegawaian dan jabatan fungsional; peraturan bidang kesehatan; kebijakan bidang kesehatan; tata kelola bidang kesehatan; struktur organisasi Kementerian Kesehatan; dan jabatan fungsional Adminkes. Kemampuan Khusus meliputi pelayanan administrasi kebijakan program pembangunan kesehatan; analisis administrasi dan kebijakan kesehatan dalam program pembangunan kesehatan; perizinan pada fasilitas pelayanan kesehatan dan pemberi jasa kesehatan; akreditasi fasilitas pelayanan kesehatan; serta sertifikasi tenaga kesehatan dan produk-produk yang terkait bidang kesehatan. Acuan utama: UU 17/2023 tentang Kesehatan. " +
      SUMBER,
    tips: [
      "Kuasai UU 17/2023 Kesehatan, UU 20/2023 ASN, PermenPANRB 1/2023 jabatan fungsional, dan struktur Kemenkes.",
      "Bedakan UKM-UKP, FKTP-rujukan, STR-SIP, akreditasi, dan sertifikasi tenaga kesehatan/produk.",
      "Pahami JKN/UHC, pembiayaan kesehatan, SPM, transformasi kesehatan, dan SATUSEHAT.",
      "Latih kasus perizinan OSS berbasis risiko, sanksi administratif, evaluasi program, dan ABK Kes.",
    ],
    topics: [
      "Umum: Peraturan Kepegawaian dan Jabatan Fungsional",
      "Umum: Peraturan Bidang Kesehatan (UU 17/2023)",
      "Umum: Kebijakan dan Tata Kelola Bidang Kesehatan",
      "Umum: Struktur Organisasi Kementerian Kesehatan",
      "Umum: Jabatan Fungsional Administrator Kesehatan",
      "Khusus: Administrasi Kebijakan Program Pembangunan Kesehatan",
      "Khusus: Analisis Administrasi dan Kebijakan Kesehatan",
      "Khusus: Perizinan Fasyankes dan Pemberi Jasa Kesehatan",
      "Khusus: Akreditasi Fasilitas Pelayanan Kesehatan",
      "Khusus: Sertifikasi Tenaga Kesehatan dan Produk Kesehatan",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Administrator Kesehatan Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 2, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Peraturan dan tata kelola kesehatan",
        body: "UU 17/2023 tentang Kesehatan adalah acuan utama bidang kesehatan, dilengkapi UU 40/2004 tentang SJSN dan UU 24/2011 tentang BPJS untuk Jaminan Kesehatan Nasional. Kementerian Kesehatan dipimpin Menteri Kesehatan dengan unit utama antara lain Sekretariat Jenderal, Direktorat Jenderal, Inspektorat Jenderal, dan Badan Kebijakan Pembangunan Kesehatan; urusan kesehatan dibagi antara pusat dan daerah dengan Standar Pelayanan Minimal sebagai pelayanan dasar wajib daerah. Tata kelola kesehatan yang baik menekankan transparansi, akuntabilitas, partisipasi, dan efektivitas, sejalan dengan transformasi kesehatan pada layanan primer, rujukan, ketahanan, pembiayaan, SDM, dan teknologi kesehatan termasuk SATUSEHAT.",
        points: ["UU 17/2023 adalah UU Kesehatan yang berlaku.", "SPM adalah pelayanan dasar wajib pemerintah daerah.", "SATUSEHAT mengintegrasikan data kesehatan nasional."],
        sync: "Soal tryout menguji peraturan kesehatan, struktur Kemenkes, dan tata kelola.",
        examples: [{ question: "Badan yang menyelenggarakan Jaminan Kesehatan Nasional adalah …", options: ["BPJS Kesehatan", "BPOM", "Konsil Kesehatan Indonesia", "Dinas Kesehatan"], answerIndex: 0, explanation: "BPJS Kesehatan menyelenggarakan program JKN." }],
      },
      {
        heading: "Program pembangunan kesehatan",
        body: "Administrasi kebijakan program pembangunan kesehatan mencakup perencanaan, penganggaran berbasis kinerja, pelaksanaan, monitoring, dan evaluasi program; indikator dampak berupa perubahan status kesehatan seperti penurunan angka kematian ibu dan bayi, bukan sekadar jumlah kegiatan. Upaya kesehatan masyarakat berorientasi populasi seperti imunisasi dan promosi kesehatan, sedangkan upaya kesehatan perseorangan berorientasi pasien; puskesmas adalah fasilitas tingkat pertama dan rujukan berjenjang memastikan pasien ditangani sesuai kebutuhan. GERMAS membudayakan hidup sehat, PIS-PK berbasis kunjungan keluarga, dan posyandu adalah wujud peran serta masyarakat.",
        points: ["Monitoring memantau proses; evaluasi menilai dampak program.", "UKM berorientasi masyarakat; UKP berorientasi pasien.", "Penganggaran berbasis kinerja dikaitkan output/outcome."],
        sync: "Soal tryout berbentuk kasus perencanaan, indikator, dan evaluasi program kesehatan.",
      },
      {
        heading: "Perizinan dan akreditasi fasyankes",
        body: "Perizinan berusaha fasilitas pelayanan kesehatan diselenggarakan melalui OSS berbasis risiko; izin operasional diterbitkan setelah persyaratan administrasi, teknis, dan standar pelayanan terpenuhi, dengan pembinaan-pengawasan pemerintah dan sanksi administratif bertahap sampai pencabutan izin. Pemberi jasa kesehatan memerlukan STR sebagai bukti registrasi dan SIP untuk praktik di fasyankes tertentu; praktik tanpa izin dikenai sanksi. Akreditasi adalah penilaian eksternal mutu dan keselamatan pelayanan berdasarkan standar oleh lembaga yang ditetapkan Menteri Kesehatan, dengan status paripurna sebagai tingkat tertinggi dan perbaikan mutu berkelanjutan melalui siklus PDCA.",
        points: ["Perizinan fasyankes melalui OSS berbasis risiko.", "STR bukti registrasi; SIP izin praktik di fasyankes tertentu.", "Akreditasi menilai mutu dan keselamatan pelayanan."],
        sync: "Soal tryout menguji perizinan, sanksi, akreditasi, dan keselamatan pasien.",
      },
      {
        heading: "Sertifikasi tenaga kesehatan dan produk",
        body: "Sertifikasi tenaga kesehatan menjamin kompetensi sesuai standar profesi melalui uji kompetensi; Konsil Kesehatan Indonesia mengatur registrasi, pendidikan profesi, dan disiplin tenaga medis/kesehatan menurut UU 17/2023. Perencanaan kebutuhan tenaga kesehatan memakai analisis beban kerja kesehatan (ABK Kes) dan pemerataan dilakukan antara lain melalui penugasan khusus seperti Nusantara Sehat. Produk terkait kesehatan seperti obat dan alat kesehatan memerlukan izin edar/registrasi untuk menjamin keamanan, mutu, dan manfaat, dengan pengawasan pasca edar termasuk farmakovigilans untuk memantau keamanan dan efek samping obat.",
        points: ["Uji kompetensi menilai standar kompetensi profesi.", "ABK Kes menghitung kebutuhan nakes berbasis beban kerja.", "Farmakovigilans memantau keamanan obat."],
        sync: "Soal tryout menguji sertifikasi nakes, perencanaan SDM, dan izin edar produk kesehatan.",
      },
    ],
  },
];
