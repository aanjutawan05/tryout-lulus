// Materi Belajar SKB Batch 9 (terakhir) — Koperasi + Generasi Unggul.
// Topik mengikuti materi pokok Surat MenPANRB B/5457/M.SM.01.00/2024
// (laporan riset SKB formasi 2026-12-08 §14–§15, §19 prioritas 11–12).
// Surat materi pokok SKB 2026 belum terbit per 8 Desember 2026. Metode
// SKB CAT 100% baru terverifikasi untuk jabatan farmasi di Kemenkop —
// apakah berlaku untuk semua jabatan Kemenkop belum terverifikasi.
// Daftar topik terlihat semua pengunjung; isi materi mendalam hanya
// member Akses Semua.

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

export const SKB_BATCH9_BELAJAR_PAGES: BelajarPage[] = [
  {
    id: "skb-pengawas-koperasi",
    track: "skb",
    title: "SKB Pengawas Koperasi Ahli Pertama",
    subtitle: "SKB · Koperasi · B/5457/2024 no. 279",
    info: INFO("586 formasi Pengawas Koperasi Ahli Pertama di Kementerian Koperasi (dari total Kemenkop 986)"),
    intro:
      "Materi pokok Pengawas Koperasi Ahli Pertama (B/5457/2024 no. 279): Kemampuan Umum kebijakan pengawasan koperasi dan manajemen perkoperasian. Kemampuan Khusus meliputi pemeriksaan koperasi; penilaian kesehatan koperasi; penyusunan laporan hasil pemeriksaan; serta pemantauan tindak lanjut hasil pemeriksaan. Regulasi pendukung: UU 25/1992 tentang Perkoperasian, PP 7/2021 tentang kemudahan, perlindungan, dan pemberdayaan koperasi dan UMKM, serta Permenkop UKM 9/2020 tentang Pengawasan Koperasi. Metode SKB CAT 100% baru terverifikasi untuk jabatan farmasi di Kemenkop — apakah berlaku untuk semua jabatan Kemenkop termasuk Pengawas Koperasi belum terverifikasi, jadi cek pengumuman resmi Kemenkop dan jangan menganggapnya pasti. " +
      SUMBER,
    tips: [
      "Kuasai UU 25/1992: prinsip koperasi, perangkat organisasi, permodalan, SHU, dan RAT.",
      "Bedakan Pengawas perangkat organisasi (internal, dari anggota) dan Pengawas Koperasi jabatan fungsional (aparatur pemerintah, eksternal).",
      "Pahami alur pemeriksaan: perencanaan, surat tugas, entry meeting, pengujian, kertas kerja, exit meeting, LHP, pemantauan tindak lanjut.",
      "Hafalkan aspek penilaian kesehatan KSP dan predikatnya: sehat, cukup sehat, dalam pengawasan, dalam pengawasan khusus.",
    ],
    topics: [
      "Umum: Kebijakan Pengawasan Koperasi",
      "Umum: Prinsip dan Perangkat Organisasi Koperasi",
      "Umum: Permodalan, SHU, dan RAT",
      "Umum: Manajemen dan Tata Kelola Perkoperasian",
      "Khusus: Pemeriksaan Koperasi",
      "Khusus: Penilaian Kesehatan Koperasi",
      "Khusus: Penyusunan Laporan Hasil Pemeriksaan",
      "Khusus: Pemantauan Tindak Lanjut Hasil Pemeriksaan",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Pengawas Koperasi Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 279, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Kebijakan pengawasan dan dasar perkoperasian",
        body: "Menurut UU 25/1992, koperasi adalah badan usaha beranggotakan orang-seorang atau badan hukum koperasi, melandaskan kegiatan pada prinsip koperasi dan asas kekeluargaan. Prinsipnya: keanggotaan sukarela dan terbuka, pengelolaan demokratis (satu anggota satu suara), pembagian SHU adil sebanding jasa usaha, balas jasa modal terbatas, kemandirian, pendidikan perkoperasian, dan kerja sama antar koperasi. Perangkat organisasi terdiri atas Rapat Anggota (kekuasaan tertinggi), Pengurus, dan Pengawas. Modal sendiri berasal dari simpanan pokok, simpanan wajib, dana cadangan, dan hibah; SHU adalah pendapatan satu tahun buku dikurangi biaya, penyusutan, dan kewajiban termasuk pajak. PP 7/2021 mengatur kemudahan, perlindungan, dan pemberdayaan koperasi dan UMKM, termasuk perizinan berusaha berbasis risiko. Permenkop UKM 9/2020 mengatur pengawasan koperasi oleh Pemerintah (Menteri, gubernur, bupati/wali kota sesuai kewenangan) untuk mewujudkan koperasi sehat, kuat, mandiri, dan tangguh serta melindungi anggota dan masyarakat. Bedakan Pengawas perangkat organisasi yang berasal dari anggota (pengawasan internal) dengan Pengawas Koperasi jabatan fungsional aparatur pemerintah (pengawasan eksternal).",
        points: ["Asas kekeluargaan; satu anggota satu suara.", "Modal sendiri: simpanan pokok, wajib, dana cadangan, hibah.", "Permenkop UKM 9/2020 tentang Pengawasan Koperasi."],
        sync: "Soal tryout menguji prinsip, perangkat organisasi, permodalan, SHU, dan regulasi pengawasan.",
        examples: [{ question: "Pemegang kekuasaan tertinggi dalam koperasi adalah …", options: ["Rapat Anggota", "Pengurus", "Pengawas", "Manajer"], answerIndex: 0, explanation: "Rapat Anggota adalah pemegang kekuasaan tertinggi koperasi." }],
      },
      {
        heading: "Manajemen perkoperasian dan tata kelola",
        body: "Manajemen perkoperasian yang baik menjalankan perencanaan, pengorganisasian, pelaksanaan, dan pengendalian secara transparan dan akuntabel kepada anggota. Rencana kerja dan rencana anggaran pendapatan dan belanja koperasi ditetapkan Rapat Anggota; RAT diselenggarakan paling sedikit sekali dalam satu tahun buku untuk membahas laporan pertanggungjawaban Pengurus termasuk laporan keuangan (neraca, perhitungan hasil usaha, dan penjelasannya). Tata kelola yang baik menekankan transparansi, akuntabilitas, tanggung jawab, kemandirian, dan kewajaran. Anggota berkewajiban mematuhi AD/ART dan keputusan Rapat Anggota serta berpartisipasi dalam usaha koperasi, dan berhak bersuara dalam Rapat Anggota serta memperoleh SHU sesuai jasa usaha. Pengendalian internal yang baik memisahkan tugas penerima, pencatat, dan penyimpan kas serta melakukan rekonsiliasi kas dan bank berkala.",
        points: ["RAT minimal sekali setahun; laporan pertanggungjawaban Pengurus.", "Tata kelola: transparansi, akuntabilitas, tanggung jawab, kemandirian, kewajaran.", "Kas: pisahkan tugas dan rekonsiliasi berkala."],
        sync: "Soal tryout berbentuk kasus RAT, hak-kewajiban anggota, dan pengendalian kas.",
      },
      {
        heading: "Pemeriksaan dan penilaian kesehatan koperasi",
        body: "Pemeriksaan koperasi menilai kepatuhan, kelembagaan (badan hukum, AD/ART, keanggotaan, perangkat organisasi, RAT), usaha (kegiatan, pelayanan anggota, perizinan), dan keuangan (laporan keuangan, permodalan, simpanan, pinjaman, SHU). Tahapnya: perencanaan berbasis data/risiko, surat tugas, entry meeting, pengumpulan bukti melalui pengujian dokumen, wawancara, observasi, konfirmasi, dan pengambilan sampel, dicatat dalam kertas kerja pemeriksaan, lalu exit meeting untuk konfirmasi temuan. Pemeriksa wajib independen, bebas benturan kepentingan, menjaga kerahasiaan data, dan menolak gratifikasi. Penilaian kesehatan koperasi simpan pinjam menilai permodalan, kualitas aktiva produktif (termasuk pinjaman bermasalah), manajemen, efisiensi, likuiditas, kemandirian dan pertumbuhan, serta jatidiri koperasi (partisipasi dan manfaat ekonomi anggota), dengan predikat sehat, cukup sehat, dalam pengawasan, atau dalam pengawasan khusus.",
        points: ["Ruang lingkup: kelembagaan, usaha, keuangan.", "Temuan dirumuskan kondisi–kriteria–sebab–akibat.", "Predikat KSP: sehat s.d. dalam pengawasan khusus."],
        sync: "Soal tryout menguji tahapan pemeriksaan, teknik bukti, dan aspek kesehatan KSP.",
        examples: [{ question: "Aspek jatidiri koperasi dalam penilaian kesehatan menilai …", options: ["Partisipasi dan manfaat ekonomi anggota", "Logo koperasi", "Jumlah cabang", "Usia pengurus"], answerIndex: 0, explanation: "Jatidiri koperasi dinilai dari partisipasi dan manfaat ekonomi anggota." }],
      },
      {
        heading: "Laporan hasil pemeriksaan dan pemantauan tindak lanjut",
        body: "Laporan Hasil Pemeriksaan (LHP) sekurang-kurangnya memuat pendahuluan, hasil pemeriksaan/temuan, kesimpulan (penilaian menyeluruh kondisi koperasi), dan rekomendasi. Temuan yang baik memuat kondisi (keadaan sebenarnya), kriteria (ketentuan yang seharusnya), sebab, dan akibat; rekomendasi harus spesifik, dapat dilaksanakan, terukur, dan berbatas waktu. Sebelum LHP diterbitkan, temuan dikonfirmasikan kepada pengurus (exit meeting) untuk memperoleh tanggapan. Pemantauan tindak lanjut memastikan rekomendasi dilaksanakan dalam batas waktu, diverifikasi dari bukti dokumen perbaikan yang dapat diuji, dengan status selesai, dalam proses, atau belum ditindaklanjuti. Koperasi yang tidak menindaklanjuti tanpa alasan sah dapat diusulkan pembinaan lebih lanjut atau sanksi administratif sesuai ketentuan, misalnya teguran tertulis hingga pembekuan kegiatan usaha.",
        points: ["LHP: pendahuluan, temuan, kesimpulan, rekomendasi.", "Status tindak lanjut: selesai, dalam proses, belum ditindaklanjuti.", "Bukti tindak lanjut harus dapat diverifikasi."],
        sync: "Soal tryout menguji isi LHP, rumusan temuan-rekomendasi, dan pemantauan tindak lanjut.",
      },
    ],
  },
  {
    id: "skb-penyuluh-kb",
    track: "skb",
    title: "SKB Penyuluh Keluarga Berencana Ahli Pertama",
    subtitle: "SKB · Generasi Unggul · B/5457/2024 no. 365",
    info: INFO("Bagian dari 1.049 formasi Kemendukbangga/BKKBN"),
    intro:
      "Materi pokok Penyuluh Keluarga Berencana Ahli Pertama (B/5457/2024 no. 365): Kompetensi Umum Pengendalian Penduduk; Alat dan Metode Kontrasepsi; Pembangunan Keluarga; Konsep Dasar Keluarga; serta Advokasi, Komunikasi Informasi dan Edukasi, dan Komunikasi Interpersonal. Kompetensi Khusus meliputi Tumbuh Kembang Anak dan BKB; Generasi Remaja dan BKR; BKL; Kemandirian Ekonomi Keluarga; PIK Remaja; Pendataan Keluarga; Pencatatan dan Pelaporan Keluarga; Pembinaan IMP; dan Penyuluh KB. " +
      SUMBER,
    tips: [
      "Kuasai indikator kependudukan: TFR, CPR, unmet need, PUS, bonus demografi, dan replacement level 2,1.",
      "Bedakan MKJP (IUD, implan, MOW, MOP) dan metode jangka pendek (pil, suntik, kondom) beserta konseling informed choice.",
      "Hafalkan kelompok kegiatan BKB (0–6 tahun), BKR (remaja 10–24 tahun), BKL (lansia 60+), PIK Remaja, dan UPPKA.",
      "Pahami pendataan keluarga, pencatatan-pelaporan, pembinaan IMP (PPKBD/sub-PPKBD), dan tugas penyuluh KB di wilayah binaan.",
    ],
    topics: [
      "Umum: Pengendalian Penduduk",
      "Umum: Alat dan Metode Kontrasepsi",
      "Umum: Pembangunan Keluarga",
      "Umum: Konsep Dasar Keluarga",
      "Umum: Advokasi, KIE, dan Komunikasi Interpersonal",
      "Khusus: Tumbuh Kembang Anak dan BKB",
      "Khusus: Generasi Remaja dan BKR",
      "Khusus: BKL (Bina Keluarga Lansia)",
      "Khusus: Kemandirian Ekonomi Keluarga",
      "Khusus: PIK Remaja",
      "Khusus: Pendataan Keluarga",
      "Khusus: Pencatatan dan Pelaporan Keluarga",
      "Khusus: Pembinaan IMP",
      "Khusus: Penyuluh KB",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Penyuluh Keluarga Berencana Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 365, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Pengendalian penduduk dan kontrasepsi",
        body: "Pengendalian penduduk mewujudkan penduduk tumbuh seimbang dan keluarga berkualitas. Indikator penting: TFR (rata-rata anak per perempuan selama masa reproduksi; replacement level sekitar 2,1), CPR (persentase pasangan usia subur berkontrasepsi), unmet need (ingin menunda/membatasi kelahiran tetapi tidak berkontrasepsi), dan PUS (istri 15–49 tahun). Bonus demografi terjadi ketika usia produktif jauh lebih besar daripada usia tidak produktif sehingga rasio ketergantungan rendah. Metode kontrasepsi jangka panjang (MKJP) meliputi IUD dalam rahim, implan bawah kulit lengan atas, MOW (tubektomi), dan MOP (vasektomi); metode jangka pendek meliputi pil, suntik hormonal, dan kondom yang juga mencegah IMS/HIV. Konseling KB menjamin pilihan berdasarkan informasi lengkap (informed choice) tanpa paksaan, dibantu ABPK; KB pascapersalinan mencegah kehamilan terlalu dekat yang berisiko bagi ibu dan bayi.",
        points: ["Replacement level TFR sekitar 2,1.", "MKJP: IUD, implan, MOW, MOP.", "Konseling menjamin informed choice tanpa paksaan."],
        sync: "Soal tryout menguji TFR/CPR/unmet need, MKJP, dan konseling KB.",
        examples: [{ question: "Yang termasuk MKJP adalah …", options: ["IUD, implan, MOW, dan MOP", "Pil dan suntik", "Kondom saja", "Metode kalender"], answerIndex: 0, explanation: "MKJP meliputi IUD, implan, MOW, dan MOP." }],
      },
      {
        heading: "Pembangunan keluarga, konsep dasar keluarga, advokasi dan KIE",
        body: "Pembangunan keluarga mewujudkan keluarga berkualitas, sejahtera, sehat, maju, mandiri, dan harmonis melalui delapan fungsi keluarga: agama, sosial budaya, cinta kasih, perlindungan, reproduksi, sosialisasi dan pendidikan, ekonomi, serta pembinaan lingkungan. Keluarga inti terdiri atas ayah, ibu, dan anak; siklus hidup keluarga berjalan dari perkawinan, kelahiran dan pembesaran anak, anak mandiri, sampai masa tua. Ketahanan keluarga adalah kemampuan mengelola sumber daya dan masalah menuju kesejahteraan dan keharmonisan. Advokasi memengaruhi pemangku kepentingan agar mendukung program Bangga Kencana (Pembangunan Keluarga, Kependudukan, dan Keluarga Berencana); KIE (Komunikasi, Informasi, dan Edukasi) menyampaikan pesan yang jelas, benar, dan sesuai sasaran; komunikasi interpersonal bersifat dua arah dan empatik, misalnya melalui kunjungan rumah dan konseling.",
        points: ["8 fungsi keluarga dari agama sampai pembinaan lingkungan.", "Advokasi untuk pemangku kepentingan; KIE untuk sasaran program.", "Komunikasi interpersonal dua arah dan empatik."],
        sync: "Soal tryout menguji fungsi keluarga, ketahanan keluarga, advokasi, dan KIE.",
      },
      {
        heading: "BKB, BKR, BKL, kemandirian ekonomi, dan PIK Remaja",
        body: "BKB (Bina Keluarga Balita) membina keluarga beranak 0–6 tahun agar terampil mengasuh dan menstimulasi tumbuh kembang anak, dipantau dengan Kartu Kembang Anak; pencegahan stunting melalui ASI eksklusif, MP-ASI bergizi, imunisasi, sanitasi bersih, dan pemantauan pertumbuhan dalam 1000 Hari Pertama Kehidupan. BKR (Bina Keluarga Remaja) membina keluarga beranak remaja 10–24 tahun, termasuk menghadapi Triad KRR (seksualitas, NAPZA, HIV/AIDS) dan pendewasaan usia perkawinan (anjuran minimal 21 tahun perempuan, 25 tahun laki-laki). BKL (Bina Keluarga Lansia) membina keluarga berlansia 60 tahun ke atas menuju lansia tangguh yang sehat, aktif, mandiri, dan produktif dalam tujuh dimensi. Kemandirian ekonomi keluarga ditingkatkan antara lain melalui UPPKA (Usaha Peningkatan Pendapatan Keluarga Akseptor). PIK Remaja (Pusat Informasi dan Konseling Remaja) dikelola remaja melalui pendidik sebaya dan konselor sebaya.",
        points: ["BKB 0–6 tahun; BKR remaja 10–24 tahun; BKL lansia 60+.", "Triad KRR: seksualitas, NAPZA, HIV/AIDS.", "PIK Remaja: pendidik sebaya dan konselor sebaya."],
        sync: "Soal tryout menguji sasaran dan kegiatan BKB/BKR/BKL, UPPKA, dan PIK Remaja.",
        examples: [{ question: "Sasaran kelompok BKB adalah keluarga yang memiliki anak usia …", options: ["0–6 tahun", "10–24 tahun", "60 tahun ke atas", "7–12 tahun"], answerIndex: 0, explanation: "BKB untuk keluarga beranak balita 0–6 tahun." }],
      },
      {
        heading: "Pendataan, pencatatan-pelaporan, pembinaan IMP, dan penyuluh KB",
        body: "Pendataan keluarga memperoleh data akurat sebagai dasar perencanaan dan penentuan sasaran program, termasuk keluarga berisiko stunting, dengan menjaga kerahasiaan dan kebenaran data. Pencatatan dan pelaporan memantau capaian program, peserta KB aktif terhadap PUS, dan kegiatan penyuluhan secara berkala; data tidak akurat membuat perencanaan dan evaluasi tidak tepat sasaran. IMP (Institusi Masyarakat Pedesaan/Perkotaan) di tingkat desa/kelurahan adalah PPKBD dan di dusun/RW adalah sub-PPKBD; kadernya menggerakkan dan membina masyarakat, dibina penyuluh melalui pertemuan berkala, pelatihan, pendampingan, dan evaluasi. Penyuluh KB adalah jabatan fungsional yang melakukan penyuluhan, pelayanan, penggerakan, dan pembinaan program Bangga Kencana di wilayah binaan desa/kelurahan, menyusun rencana kerja berbasis data, berkoordinasi dengan pemerintah desa dan Tim Pendamping Keluarga untuk keluarga berisiko stunting.",
        points: ["PPKBD di desa/kelurahan; sub-PPKBD di dusun/RW.", "Data akurat menentukan ketepatan sasaran program.", "Penyuluh KB bekerja di wilayah binaan desa/kelurahan."],
        sync: "Soal tryout berbentuk kasus pendataan, pelaporan, pembinaan kader, dan tugas penyuluh.",
      },
    ],
  },
];
