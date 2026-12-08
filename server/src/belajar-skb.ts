// Materi Belajar SKB per jabatan (Batch 1). Topik mengikuti materi pokok
// Surat MenPANRB B/5457/M.SM.01.00/2024 (Apoteker dari laporan farmasi
// 2026-12-08). Surat materi pokok SKB 2026 belum terbit/terverifikasi per
// 8 Desember 2026 — label sumber ditampilkan di halaman SKB dan akan
// dicocokkan ulang bila surat 2026 terbit. PP 51/2009 tidak dipakai sebagai
// rujukan berlaku (dicabut PP 28/2024).
// Daftar topik terlihat semua pengunjung; isi materi mendalam hanya dikirim
// server ke peserta Akses Semua (pola getBelajar yang sama).

import type { BelajarPage } from "./belajar";
import { SKB_BATCH2_BELAJAR_PAGES } from "./belajar-skb-batch2";
import { SKB_BATCH3_BELAJAR_PAGES } from "./belajar-skb-batch3";
import { SKB_BATCH4_BELAJAR_PAGES } from "./belajar-skb-batch4";
import { SKB_BATCH5_BELAJAR_PAGES } from "./belajar-skb-batch5";
import { SKB_BATCH6_BELAJAR_PAGES } from "./belajar-skb-batch6";
import { SKB_BATCH7_BELAJAR_PAGES } from "./belajar-skb-batch7";
import { SKB_BATCH8_BELAJAR_PAGES } from "./belajar-skb-batch8";
import { SKB_BATCH9_BELAJAR_PAGES } from "./belajar-skb-batch9";

const SUMBER =
  "Materi pokok: Surat MenPANRB B/5457/M.SM.01.00/2024. Surat materi pokok SKB 2026 belum terbit per 8 Desember 2026 — akan dicocokkan ulang bila sudah terbit.";

export const SKB_BELAJAR_PAGES: BelajarPage[] = [
  {
    id: "skb-polhut",
    track: "skb",
    title: "SKB Polisi Kehutanan Ahli Pertama",
    subtitle: "SKB · Kehutanan · B/5457/2024 no. 393",
    info: [
      { label: "Formasi Polhut 2026", value: "60.000 (SLTA 21.000 · D-III 18.000 · S-1 21.000)" },
      { label: "Format SKB CAT", value: "100 soal · 90 menit · benar 5 · maks 500" },
      { label: "Bobot nilai akhir", value: "SKD 40% + SKB 60%" },
      { label: "Jadwal SKB CAT", value: "30 Maret–6 April 2027" },
    ],
    intro:
      "Materi pokok Polisi Kehutanan Ahli Pertama (B/5457/2024 no. 393) terdiri atas Kemampuan Umum (pengendalian kebakaran hutan, sosialisasi, tindak pidana kehutanan, wawasan peraturan, yustisi, pelaksanaan perlindungan) dan Kemampuan Khusus (pelaksanaan, perencanaan, dan wawasan umum perlindungan dan pengamanan hutan, kawasan hutan, dan hasil hutan). " +
      SUMBER,
    tips: [
      "Kuasai peraturan inti: UU 41/1999 Kehutanan, UU 18/2013 Pencegahan dan Pemberantasan Perusakan Hutan, UU 5/1990 Konservasi, PP 23/2021 Penyelenggaraan Kehutanan.",
      "Latih soal studi kasus: penindakan di tempat kejadian, dokumen angkutan hasil hutan (SKSHH), dan prosedur yustisi.",
      "Pahami pengendalian kebakaran hutan: segitiga api, tipe kebakaran, hotspot dan groundcheck, sekat bakar, gambut basah.",
      "Ingat peran Polhut sebagai PNS dengan wewenang kepolisian khusus kehutanan dan PPNS Kehutanan dalam penyidikan.",
    ],
    topics: [
      "Umum: Pengendalian Kebakaran Hutan",
      "Umum: Metode Sosialisasi Perlindungan dan Pengamanan Hutan",
      "Umum: Tindak Pidana Kehutanan",
      "Umum: Wawasan Tentang Peraturan Perlindungan dan Pengamanan Hutan",
      "Umum: Pelaksanaan Kegiatan Yustisi Tindak Pidana Kehutanan",
      "Umum: Pelaksanaan Perlindungan dan Pengamanan Hutan, Kawasan Hutan dan Hasil Hutan",
      "Khusus: Pelaksanaan Perlindungan dan Pengamanan Hutan, Kawasan Hutan dan Hasil Hutan",
      "Khusus: Perencanaan Perlindungan dan Pengamanan Hutan, Kawasan Hutan dan Hasil Hutan",
      "Khusus: Wawasan Umum Perlindungan dan Pengamanan Hutan",
    ],
    videos: [],
    links: [
      { label: "SSCASN — portal resmi pendaftaran CPNS", url: "https://sscasn.bkn.go.id/" },
      { label: "Daftar formasi SSCASN", url: "https://sscasn.bkn.go.id/daftar-formasi" },
    ],
    syncNote:
      "Tryout SKB Polisi Kehutanan di Tryout Lulus berisi 100 soal orisinal (60 Kemampuan Umum + 40 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 393, plus paket gratis 24 soal sebagai contoh.",
    sections: [
      {
        heading: "Pengendalian kebakaran hutan dan lahan",
        body: "Kebakaran hutan memerlukan tiga unsur segitiga api: bahan bakar, oksigen, dan sumber panas. Memutus salah satu unsur memadamkan api. Tipe kebakaran meliputi kebakaran permukaan (serasah dan tumbuhan bawah), kebakaran tajuk, dan kebakaran bawah tanah pada gambut yang membara lama dan sulit dipadamkan. Informasi titik panas (hotspot) dari satelit wajib diverifikasi melalui pengecekan lapangan (groundcheck) sebelum menentukan tindakan. Pencegahan meliputi sosialisasi larangan membakar, patroli musim kemarau, sekat bakar untuk memutus kesinambungan bahan bakar, dan menjaga gambut tetap basah dengan mempertahankan muka air. Setelah api padam, sisa bara harus didinginkan dan dipantau (mopping up) agar tidak menyala lagi.",
        points: [
          "Segitiga api: bahan bakar + oksigen + sumber panas.",
          "Hotspot satelit harus di-groundcheck di lapangan.",
          "Gambut basah sulit terbakar; drainase berlebihan meningkatkan risiko.",
          "Pemadaman dini saat api kecil mencegah kebakaran besar.",
          "APD wajib: helm, sarung tangan, masker, sepatu boot.",
        ],
        sync: "Soal tryout menguji segitiga api, tipe kebakaran, groundcheck hotspot, sekat bakar, dan pemantauan sisa bara.",
        traps: ["Menganggap hotspot pasti kebakaran tanpa verifikasi lapangan."],
        examples: [
          {
            question: "Petugas menerima informasi hotspot di kawasan gambut. Langkah pertama yang tepat adalah …",
            options: ["Mengumumkan kebakaran besar", "Groundcheck untuk memastikan ada tidaknya api", "Menunggu seminggu", "Membakar sekat di sekitar titik"],
            answerIndex: 1,
            explanation: "Hotspot adalah indikasi satelit yang harus diverifikasi di lapangan (groundcheck).",
          },
        ],
      },
      {
        heading: "Peraturan perlindungan dan pengamanan hutan",
        body: "Undang-undang pokok kehutanan adalah UU No. 41 Tahun 1999. UU No. 18 Tahun 2013 mengatur Pencegahan dan Pemberantasan Perusakan Hutan, termasuk pertanggungjawaban pidana korporasi. UU No. 5 Tahun 1990 mengatur Konservasi Sumber Daya Alam Hayati dan Ekosistemnya, termasuk perlindungan satwa liar. PP No. 23 Tahun 2021 mengatur Penyelenggaraan Kehutanan. Polisi Kehutanan diatur antara lain dalam Permenhut No. P.75/Menhut-II/2014, dan Kepolisian Khusus dalam Perkapolri No. 9 Tahun 2021. Berdasarkan fungsi pokoknya hutan dibedakan menjadi hutan konservasi, hutan lindung, dan hutan produksi.",
        points: [
          "UU 41/1999 Kehutanan; UU 18/2013 P3H; UU 5/1990 KSDAE.",
          "PP 23/2021 Penyelenggaraan Kehutanan.",
          "Permenhut P.75/Menhut-II/2014 tentang Polisi Kehutanan.",
          "Fungsi hutan: konservasi, lindung, produksi.",
        ],
        sync: "Soal tryout menanyakan nomor dan isi peraturan inti serta fungsi pokok hutan.",
      },
      {
        heading: "Tindak pidana kehutanan",
        body: "Tindak pidana kehutanan antara lain penebangan pohon di kawasan hutan tanpa izin, pengangkutan hasil hutan tanpa dokumen sah seperti Surat Keterangan Sahnya Hasil Hutan (SKSHH), perambahan kawasan hutan, perdagangan satwa dilindungi tanpa izin, pembakaran hutan, dan penambangan tanpa izin di kawasan hutan. Penyelidikan dan penyidikan dilakukan oleh Penyidik Pegawai Negeri Sipil (PPNS) Kehutanan dan/atau Polri sesuai ketentuan. Barang bukti disita dan diproses sesuai hukum dan dapat dirampas untuk negara. Korporasi yang melakukan perusakan hutan dapat dimintai pertanggungjawaban pidana menurut UU 18/2013.",
        points: [
          "Angkutan hasil hutan wajib dokumen sah (SKSHH).",
          "Perambahan = pendudukan kawasan hutan tanpa hak.",
          "Penyidikan oleh PPNS Kehutanan dan/atau Polri.",
          "Korporasi dapat dipidana dalam perusakan hutan.",
        ],
        sync: "Soal tryout berbentuk kasus: muatan kayu tanpa dokumen, jerat satwa, alat berat tanpa izin, dan barang bukti.",
      },
      {
        heading: "Kegiatan yustisi tindak pidana kehutanan",
        body: "Yustisi adalah penegakan hukum terhadap tindak pidana kehutanan. Saat menemukan dugaan tindak pidana, petugas mengamankan tempat kejadian dan barang bukti, membuat berita acara, dan melaporkan kepada penyidik. Penggeledahan dan penyitaan mengikuti hukum acara pidana dan kewenangan penyidik. Saksi adalah orang yang melihat, mendengar, atau mengalami sendiri peristiwa pidana. Alat bukti yang sah meliputi keterangan saksi, keterangan ahli, surat, petunjuk, dan keterangan terdakwa. Tersangka berhak atas bantuan hukum dan asas praduga tak bersalah. Dalam hal tertangkap tangan, penangkapan dapat dilakukan sesuai KUHAP.",
        points: [
          "Amankan TKP dan barang bukti, buat berita acara, laporkan ke penyidik.",
          "Upaya paksa mengikuti KUHAP dan kewenangan penyidik.",
          "Tersangka berhak bantuan hukum dan praduga tak bersalah.",
        ],
        sync: "Soal tryout menguji langkah awal penindakan, berita acara, saksi, dan alat bukti.",
      },
      {
        heading: "Pelaksanaan perlindungan dan pengamanan hutan",
        body: "Pelaksanaan pengamanan meliputi patroli untuk mencegah dan mendeteksi dini gangguan, penjagaan pos dan pintu masuk kawasan, pemeriksaan dokumen angkutan hasil hutan, pemeliharaan tanda batas kawasan, pemanfaatan penginderaan jauh dan kamera jebak, serta kerja sama dengan kelompok masyarakat peduli hutan. Pengamanan hasil hutan mengawasi rantai penebangan, pengangkutan, dan peredaran agar sesuai izin. Laporan gangguan hutan memuat waktu, lokasi, jenis gangguan, pelaku/barang bukti, dan tindakan petugas. Keselamatan petugas dijaga melalui patroli berkelompok, alat komunikasi, dan SOP. Integritas petugas berarti menolak suap dan tidak membocorkan jadwal operasi.",
        points: [
          "Patroli mencegah dan mendeteksi dini gangguan hutan.",
          "Tanda batas memberi kepastian hukum kawasan.",
          "Laporan gangguan memuat fakta dan tindakan petugas.",
          "Integritas: menolak suap, konsisten menegakkan aturan.",
        ],
        sync: "Soal tryout menguji patroli, pemeriksaan dokumen, tanda batas, dan integritas petugas.",
      },
      {
        heading: "Perencanaan perlindungan dan pengamanan hutan",
        body: "Perencanaan pengamanan disusun berdasarkan data gangguan, peta kerawanan kawasan, dan sumber daya yang tersedia. Peta daerah rawan menentukan prioritas patroli dan operasi. Rencana operasi memuat tujuan, sasaran, personel, waktu, sarana, dan anggaran. Kebutuhan personel dihitung dari luas dan tingkat kerawanan kawasan serta beban tugas. Perencanaan pencegahan kebakaran meliputi sosialisasi, patroli musim kemarau, sekat bakar, dan kesiapan sarana pemadaman. Evaluasi menilai capaian — misalnya menurunnya luas perambahan dan jumlah tindak pidana kehutanan — dan memperbaiki perencanaan berikutnya. Rencana diperbarui bila pola gangguan berubah.",
        points: [
          "Rencana berbasis data kerawanan dan sumber daya.",
          "Peta rawan menentukan prioritas patroli/operasi.",
          "Evaluasi menilai capaian dan memperbaiki rencana.",
        ],
        sync: "Soal tryout menguji dasar perencanaan, peta kerawanan, indikator kinerja, dan evaluasi.",
      },
      {
        heading: "Sosialisasi dan wawasan umum perlindungan hutan",
        body: "Sosialisasi bertujuan menumbuhkan kesadaran dan partisipasi masyarakat sekitar hutan, bukan menakut-nakuti. Metode efektif adalah diskusi kelompok dan pendekatan tokoh masyarakat/adat dengan bahasa setempat, menyampaikan larangan membakar dan alternatif pembukaan lahan tanpa bakar, serta sanksi hukum sebagai pencegahan. Keberhasilan terlihat dari berkurangnya pelanggaran dan meningkatnya laporan masyarakat. Secara umum, hutan bermanfaat sebagai penyedia air, penyerap karbon, habitat satwa, dan sumber penghidupan. Deforestasi adalah hilangnya tutupan hutan permanen, sedangkan degradasi adalah penurunan kualitas hutan. Perlindungan jangka panjang memadukan penegakan hukum, pembinaan masyarakat, dan pengelolaan hutan lestari.",
        points: [
          "Sosialisasi partisipatif melalui tokoh masyarakat dan bahasa setempat.",
          "Deforestasi ≠ degradasi hutan.",
          "Perlindungan jangka panjang: hukum + pembinaan + pengelolaan lestari.",
        ],
        sync: "Soal tryout menguji metode sosialisasi, indikator keberhasilan, dan konsep deforestasi/degradasi.",
      },
    ],
  },
  {
    id: "skb-perawat",
    track: "skb",
    title: "SKB Perawat Ahli Pertama",
    subtitle: "SKB · Kesehatan · B/5457/2024 no. 375",
    info: [
      { label: "Formasi Perawat 2026 (rincian)", value: "352 kursi — Kemenimipas 173 · Kemenkes 85 · Polri 43 · Kejaksaan 40 · Kemenhut 5 · MA 5 · BIN 1" },
      { label: "Format SKB CAT", value: "100 soal · 90 menit · benar 5 · maks 500" },
      { label: "Bobot nilai akhir", value: "SKD 40% + SKB 60%" },
      { label: "Catatan angka formasi", value: "Angka rincian per instansi; sumber lain menyebut headline berbeda — pakai rincian ini dengan catatan selisih sumber" },
    ],
    intro:
      "Materi pokok Perawat Ahli Pertama (B/5457/2024 no. 375): Kemampuan Umum meliputi praktik keperawatan berdasarkan etik, legal, dan peka budaya, area praktik keperawatan profesional, kepemimpinan dan manajemen, pendidikan dan penelitian, serta pengembangan kualitas personal dan profesional. Kemampuan Khusus meliputi asuhan keperawatan medikal bedah, maternitas, anak, jiwa, dan komunitas. Metode SKB berbeda per instansi: Kemenkes CAT 100% untuk tenaga kesehatan; Kemenimipas CAT 70% + tes kesehatan 20% (menggugurkan) + wawancara 10%; Kejaksaan CAT 50% + praktik kerja 40% + wawancara 10%. " +
      SUMBER,
    tips: [
      "Kuasai proses keperawatan: pengkajian, diagnosis, perencanaan, implementasi, evaluasi.",
      "Hafalkan prinsip etik: otonomi, beneficence, nonmaleficence, keadilan, kerahasiaan, veracity, fidelity.",
      "Latih kasus asuhan: hipertensi, diabetes, gagal jantung, tanda bahaya kehamilan, dehidrasi anak, halusinasi, PHBS.",
      "Perhatikan metode SKB instansi tujuanmu — ada yang menambah tes kesehatan menggugurkan, praktik kerja, dan wawancara.",
    ],
    topics: [
      "Umum: Praktik keperawatan berdasarkan Etik",
      "Umum: Praktik keperawatan berdasarkan Legal",
      "Umum: Praktik keperawatan berdasarkan Peka Budaya",
      "Umum: Area Praktik Keperawatan Profesional",
      "Umum: Area Kepemimpinan dan Manajemen",
      "Umum: Area Pendidikan dan Penelitian",
      "Umum: Area Pengembangan Kualitas Personal dan Profesional",
      "Khusus: Asuhan Keperawatan Medikal Bedah",
      "Khusus: Asuhan Keperawatan Maternitas",
      "Khusus: Asuhan Keperawatan Anak",
      "Khusus: Asuhan Keperawatan Jiwa",
      "Khusus: Asuhan Keperawatan Komunitas",
    ],
    videos: [],
    links: [
      { label: "SSCASN — portal resmi pendaftaran CPNS", url: "https://sscasn.bkn.go.id/" },
      { label: "Daftar formasi SSCASN", url: "https://sscasn.bkn.go.id/daftar-formasi" },
    ],
    syncNote:
      "Tryout SKB Perawat di Tryout Lulus berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 375, plus paket gratis 24 soal sebagai contoh.",
    sections: [
      {
        heading: "Etik, legal, dan peka budaya",
        body: "Prinsip etik keperawatan meliputi otonomi (menghormati keputusan pasien), beneficence (berbuat baik), nonmaleficence (tidak membahayakan), keadilan (pelayanan sesuai kebutuhan tanpa diskriminasi), kerahasiaan, veracity (kejujuran), dan fidelity (menepati janji). Secara legal, tindakan keperawatan dibatasi kompetensi, kewenangan, dan standar; persetujuan tindakan memerlukan informed consent; dokumentasi asuhan adalah bukti legal yang harus akurat dan tepat waktu; perawat memerlukan STR sebagai bukti registrasi. Kesalahan pemberian obat harus dilaporkan, pasien dipantau, dan kejadian didokumentasikan. Praktik peka budaya menghormati nilai, keyakinan, bahasa, dan kebiasaan pasien — misalnya penyesuaian jadwal obat saat pasien berpuasa dibahas dengan dokter, bukan memaksa atau memberi obat diam-diam.",
        points: [
          "Otonomi, beneficence, nonmaleficence, keadilan, kerahasiaan.",
          "Informed consent sebelum tindakan; dokumentasi akurat dan tepat waktu.",
          "Kesalahan obat: laporkan, pantau pasien, dokumentasikan.",
          "Peka budaya: hormati keyakinan, bahasa, dan privasi pasien.",
        ],
        sync: "Soal tryout berbentuk kasus etik/legal: penolakan tindakan, kerahasiaan, kesalahan obat, dan pasien berpuasa.",
        examples: [
          {
            question: "Pasien kompeten menolak infus setelah penjelasan lengkap. Sikap perawat yang tepat adalah …",
            options: ["Memaksa demi kebaikan pasien", "Menghormati keputusan, mendokumentasikan, dan melaporkan ke tim", "Melakukan saat pasien tidur", "Meminta keluarga memaksa"],
            answerIndex: 1,
            explanation: "Otonomi pasien harus dihormati; penolakan didokumentasikan dan dilaporkan.",
          },
        ],
      },
      {
        heading: "Praktik keperawatan profesional",
        body: "Proses keperawatan berjalan sistematis: pengkajian (data subjektif dari ungkapan pasien dan data objektif terukur), diagnosis keperawatan (respons manusia terhadap masalah kesehatan, berbeda dari diagnosis medis), perencanaan dengan tujuan SMART, implementasi, dan evaluasi pencapaian tujuan. Keselamatan pasien dalam pemberian obat menggunakan prinsip benar pasien, benar obat, benar dosis, benar rute, benar waktu, dan dokumentasi. Kebersihan tangan sebelum dan sesudah kontak pasien mencegah infeksi terkait pelayanan kesehatan. Perubahan frekuensi pernapasan sering menjadi tanda dini perburukan kondisi pasien.",
        points: [
          "Pengkajian–diagnosis–perencanaan–implementasi–evaluasi.",
          "Diagnosis keperawatan = respons manusia terhadap masalah kesehatan.",
          "Prinsip benar pemberian obat dan kebersihan tangan.",
        ],
        sync: "Soal tryout menguji urutan proses keperawatan, data subjektif/objektif, dan keselamatan pemberian obat.",
      },
      {
        heading: "Kepemimpinan, manajemen, pendidikan, dan penelitian",
        body: "Delegasi tugas mempertimbangkan kompetensi penerima delegasi dan kondisi pasien. Triase bencana memberi label merah untuk gawat darurat yang perlu penanganan segera. Komunikasi SBAR menyampaikan kondisi pasien secara terstruktur kepada dokter/tim. Supervisi membimbing dan memastikan mutu asuhan; indikator mutu antara lain angka infeksi, kejadian jatuh, dan kepuasan pasien. Pendidikan kesehatan pulang (discharge planning) dimulai sejak awal perawatan; keterampilan seperti menyuntik insulin diajarkan dengan demonstrasi dan praktik. Dalam penelitian, variabel bebas memengaruhi variabel terikat; sampel representatif mewakili populasi; etik penelitian memerlukan informed consent dan kerahasiaan; evidence based practice memadukan bukti ilmiah terbaik, keahlian klinis, dan nilai pasien.",
        points: [
          "Delegasi sesuai kompetensi dan kondisi pasien; triase merah = gawat darurat.",
          "SBAR untuk komunikasi terstruktur antarprofesional.",
          "Discharge planning sejak awal; demonstrasi untuk keterampilan.",
          "Variabel, sampel representatif, validitas, dan etik penelitian.",
        ],
        sync: "Soal tryout menguji delegasi, triase, SBAR, discharge planning, dan dasar penelitian.",
      },
      {
        heading: "Asuhan medikal bedah",
        body: "Kasus yang sering diuji: hipertensi berat (pantau tanda vital, nilai gejala, laporkan dokter; diet rendah garam), diabetes melitus (tanda hipoglikemia: keringat dingin, gemetar, lemas), gagal jantung (posisi duduk/semi-Fowler memudahkan pernapasan), perawatan luka dengan teknik aseptik dan pengenalan tanda infeksi (kemerahan, bengkak, nyeri bertambah, nanah), pengkajian nyeri sebelum intervensi, PPOK dengan teknik pursed-lip breathing, pencegahan trombosis vena melalui mobilisasi dini, dan risiko jatuh serta aspirasi pada pasien stroke.",
        points: [
          "Hipoglikemia: keringat dingin, tremor, lemas.",
          "Gagal jantung sesak: posisi duduk/semi-Fowler.",
          "Tanda infeksi luka: merah, bengkak, nyeri, nanah.",
          "Mobilisasi dini mencegah trombosis vena.",
        ],
        sync: "Soal tryout medikal bedah berbentuk kasus hipertensi, diabetes, gagal jantung, luka, PPOK, dan stroke.",
      },
      {
        heading: "Asuhan maternitas",
        body: "Tanda bahaya kehamilan antara lain perdarahan pervaginam serta nyeri kepala hebat dengan pandangan kabur (gejala preeklamsia: hipertensi kehamilan dengan proteinuria/kerusakan organ). Pemeriksaan kehamilan (ANC) memantau ibu-janin dan mendeteksi risiko dini; anemia dicegah dengan tablet tambah darah dan makanan kaya zat besi. Persalinan sejati ditandai kontraksi teratur makin kuat dengan pembukaan serviks. Perdarahan pascapersalinan paling sering disebabkan atonia uteri. Masa nifas dipantau involusi uterus, lokia, tanda infeksi, dan menyusui. ASI eksklusif diberikan 6 bulan pertama dengan perlekatan yang benar: mulut bayi terbuka lebar, areola masuk, dagu menempel payudara.",
        points: [
          "Tanda bahaya: perdarahan, nyeri kepala hebat + pandangan kabur.",
          "Preeklamsia = hipertensi kehamilan + proteinuria/kerusakan organ.",
          "Atonia uteri penyebab tersering perdarahan pascapersalinan.",
          "ASI eksklusif 6 bulan pertama.",
        ],
        sync: "Soal tryout maternitas menguji tanda bahaya, preeklamsia, nifas, dan menyusui.",
      },
      {
        heading: "Asuhan anak",
        body: "Imunisasi dasar melindungi anak dari penyakit yang dapat dicegah dengan imunisasi. Pada diare, oralit mengganti cairan dan elektrolit; dehidrasi berat ditandai mata cekung, sangat lemas, dan turgor kulit kembali sangat lambat. Demam anak dengan kejang, sesak, atau sangat lemas harus segera ke fasilitas kesehatan; saat kejang demam anak dimiringkan dan mulut tidak dimasuki benda apa pun. Tumbuh kembang dipantau melalui penimbangan, pengukuran, dan penilaian perkembangan sesuai usia. Gizi buruk ditandai sangat kurus, edema, rambut kemerahan mudah rontok. Pneumonia anak ditandai batuk dan napas cepat/sesak. Bermain terapeutik mengurangi kecemasan anak yang dirawat.",
        points: [
          "Oralit mengganti cairan-elektrolit diare.",
          "Dehidrasi berat: mata cekung, lemas, turgor sangat lambat.",
          "Kejang demam: miringkan anak, jangan masukkan benda ke mulut.",
        ],
        sync: "Soal tryout anak menguji imunisasi, diare-dehidrasi, kejang demam, dan gizi buruk.",
      },
      {
        heading: "Asuhan jiwa",
        body: "Komunikasi terapeutik menekankan empati, mendengar aktif, dan membangun rasa percaya. Halusinasi adalah persepsi tanpa rangsang nyata (misalnya mendengar suara yang tidak ada), sedangkan waham adalah keyakinan salah yang dipertahankan meski bertentangan dengan kenyataan. Pasien risiko bunuh diri memerlukan pengawasan ketat, menjauhkan benda berbahaya, dan dukungan profesional. Ansietas berat ditandai gelisah, jantung berdebar, sulit berkonsentrasi; relaksasi napas dalam membantu menguranginya. Keluarga berperan memberi dukungan, mengawasi obat, dan mengenali tanda kekambuhan; putus obat pada skizofrenia meningkatkan risiko kekambuhan. Stigma membuat pasien enggan berobat dan dikucilkan. Menghadapi pasien agitasi: tetap tenang, jaga jarak aman, komunikasi menenangkan.",
        points: [
          "Halusinasi = persepsi tanpa stimulus; waham = keyakinan salah menetap.",
          "Risiko bunuh diri: pengawasan ketat dan lingkungan aman.",
          "Keluarga mengawasi obat dan tanda kekambuhan.",
        ],
        sync: "Soal tryout jiwa menguji halusinasi, waham, risiko bunuh diri, ansietas, dan peran keluarga.",
      },
      {
        heading: "Asuhan komunitas dan pengembangan profesional",
        body: "PHBS rumah tangga antara lain mencuci tangan pakai sabun dan menggunakan jamban sehat. Posyandu melayani kesehatan dasar ibu-anak dan pemantauan tumbuh kembang; kader kesehatan menggerakkan masyarakat dan menghubungkan ke pelayanan kesehatan. Kunjungan rumah menilai kondisi keluarga dan memberi pendidikan kesehatan. Pencegahan demam berdarah melalui 3M Plus. Kelompok rentan prioritas: ibu hamil, bayi, balita, lansia. Deteksi dini hipertensi melalui pengukuran tekanan darah berkala. Dalam wabah, perawat komunitas berperan dalam surveilans, pelaporan, edukasi, dan pengendalian. Pengembangan profesional berkelanjutan, refleksi praktik, komunikasi terapeutik, kolaborasi interprofesional, dan manajemen waktu menjaga mutu asuhan dan mencegah burnout.",
        points: [
          "PHBS, posyandu, kader, kunjungan rumah, 3M Plus.",
          "Kelompok rentan: ibu hamil, bayi, balita, lansia.",
          "CPD dan refleksi praktik menjaga kompetensi.",
        ],
        sync: "Soal tryout komunitas menguji PHBS, posyandu, 3M Plus, dan peran perawat komunitas.",
      },
    ],
  },
  {
    id: "skb-apoteker",
    track: "skb",
    title: "SKB Apoteker Ahli Pertama",
    subtitle: "SKB · Kesehatan (Farmasi) · B/5457/2024",
    info: [
      { label: "Formasi Apoteker 2026", value: "201 kursi di 7 instansi — Kemenimipas 130 · Polri 35 · Kejaksaan 26 · Kemenhut 3 · Kemenkes 3 · Kementan 3 · Kemenkop 1" },
      { label: "Syarat", value: "Profesi Apoteker + STR aktif · usia 18–35 tahun" },
      { label: "Format SKB CAT", value: "100 soal · 90 menit · benar 5 · maks 500" },
      { label: "Catatan jumlah soal", value: "Jumlah soal SKB farmasi (80 atau 100) belum terverifikasi resmi — paket ini dibangun 100 soal dan jumlahnya dapat diubah admin bila sudah terkonfirmasi" },
    ],
    intro:
      "Materi pokok Apoteker Ahli Pertama: Kemampuan Umum meliputi UU 17/2023 tentang Kesehatan, Kepmenkes 13/2023 tentang Standar Profesi Apoteker, Permenkes 72/2016 (standar pelayanan kefarmasian di rumah sakit), Permenkes 74/2016 (di Puskesmas), dan Kode Etik Apoteker. Kemampuan Khusus meliputi penyusunan rencana praktik kefarmasian, pengelolaan sediaan farmasi/alkes/BMHP, pelayanan farmasi klinik, pelayanan farmasi khusus, dan penerapan farmakoekonomi. PP 51/2009 tentang Pekerjaan Kefarmasian sudah dicabut PP 28/2024 dan tidak dipakai sebagai rujukan berlaku. " +
      SUMBER,
    tips: [
      "Kuasai regulasi inti: UU 17/2023, PP 28/2024 (termasuk pengecualian obat keras tertentu Pasal 922), Permenkes 72/2016 dan 74/2016.",
      "Latih perhitungan farmasi: dosis mg/kgBB, konversi sirup mg/5 ml, pengenceran C1V1=C2V2, jumlah obat.",
      "Pahami pengelolaan: FEFO/FIFO, LASA, high-alert, penyimpanan rantai dingin dan narkotika.",
      "Farmakoekonomi: bedakan CMA, CEA, CUA (QALY), CBA, dan hitung ICER = selisih biaya/selisih efektivitas.",
    ],
    topics: [
      "Regulasi & praktik kefarmasian (UU 17/2023, PP 28/2024, Kode Etik)",
      "Standar pelayanan kefarmasian (Permenkes 72/2016 RS, 74/2016 Puskesmas)",
      "Pengelolaan sediaan farmasi, alkes, dan BMHP (FEFO/FIFO, LASA, high-alert)",
      "Pelayanan farmasi klinik (pengkajian resep, PIO, konseling, PTO, MESO, rekonsiliasi)",
      "Perhitungan farmasi (dosis anak, konversi kadar, pengenceran)",
      "Farmakologi & farmakoterapi (DRP, interaksi, penggunaan obat rasional)",
      "Keselamatan pasien (medication error, LASA, high-alert, rekonsiliasi)",
      "Farmasi khusus & sterilisasi sentral (sediaan steril, pencampuran)",
      "Farmakoekonomi (CMA, CEA, CUA/QALY, CBA, ICER)",
      "Komunikasi & konseling pasien",
      "Penyusunan rencana praktik kefarmasian",
      "Standar Profesi Apoteker (Kepmenkes 13/2023, 6 area kompetensi)",
    ],
    videos: [],
    links: [
      { label: "SSCASN — portal resmi pendaftaran CPNS", url: "https://sscasn.bkn.go.id/" },
      { label: "Daftar formasi SSCASN", url: "https://sscasn.bkn.go.id/daftar-formasi" },
    ],
    syncNote:
      "Tryout SKB Apoteker di Tryout Lulus berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 dan 12 topik materi laporan farmasi, plus paket gratis 24 soal sebagai contoh. Jumlah soal dapat diubah admin (80/100) bila ketentuan resmi sudah terkonfirmasi.",
    sections: [
      {
        heading: "Regulasi dan praktik kefarmasian",
        body: "UU No. 17 Tahun 2023 tentang Kesehatan mendefinisikan sediaan farmasi sebagai obat, bahan obat, obat bahan alam, dan kosmetika (Pasal 1 angka 13). Tenaga kefarmasian terdiri atas apoteker dan tenaga vokasi farmasi; apoteker berpraktik dengan STR dan SIP sesuai ketentuan dan wajib melayani sesuai standar profesi dan standar pelayanan. Obat keras pada prinsipnya diserahkan berdasarkan resep dokter, dengan pengecualian terbatas menurut PP 28/2024 Pasal 922 (swamedikasi, penyakit kronis pada resep ulangan, penggunaan topikal, daftar yang ditetapkan Menteri) — narkotika tidak termasuk pengecualian. PP 28/2024 mencabut PP 51/2009 tentang Pekerjaan Kefarmasian, sehingga PP 51/2009 tidak lagi menjadi rujukan berlaku. Pengawasan sediaan farmasi beredar dilakukan pemerintah melalui BPOM.",
        points: [
          "Sediaan farmasi: obat, bahan obat, obat bahan alam, kosmetika.",
          "Obat keras atas resep; pengecualian terbatas PP 28/2024 Pasal 922.",
          "PP 51/2009 dicabut PP 28/2024 — jangan dipakai sebagai rujukan berlaku.",
        ],
        sync: "Soal tryout menguji definisi UU 17/2023, pengecualian obat keras, dan pencabutan PP 51/2009.",
        traps: ["Menjawab berdasarkan PP 51/2009 yang sudah dicabut."],
      },
      {
        heading: "Standar profesi dan standar pelayanan kefarmasian",
        body: "Kepmenkes No. 13 Tahun 2023 menetapkan Standar Profesi Apoteker dengan enam area kompetensi: profesionalisme, mawas diri dan pengembangan diri, komunikasi efektif, landasan ilmiah ilmu farmasi/biomedik/humaniora/kesehatan masyarakat, keterampilan apoteker, dan pengelolaan praktik kefarmasian. Permenkes 72/2016 mengatur standar pelayanan kefarmasian di rumah sakit: pengelolaan sediaan farmasi/alkes/BMHP dan pelayanan farmasi klinik, dipimpin apoteker di instalasi farmasi. Permenkes 74/2016 mengatur standar di Puskesmas; tanpa apoteker, pelayanan kefarmasian dilakukan secara terbatas oleh tenaga kefarmasian sesuai ketentuan. Kode Etik Apoteker memandu perilaku profesional: mengutamakan keselamatan pasien, menjaga kerahasiaan, menolak konflik kepentingan, dan tidak mempromosikan obat keras langsung ke publik.",
        points: [
          "Kepmenkes 13/2023: 6 area kompetensi apoteker.",
          "Permenkes 72/2016 = RS; Permenkes 74/2016 = Puskesmas.",
          "Kode etik: keselamatan pasien utama, kerahasiaan, tanpa konflik kepentingan.",
        ],
        sync: "Soal tryout membedakan Permenkes 72/2016 dan 74/2016 serta area kompetensi standar profesi.",
      },
      {
        heading: "Pengelolaan sediaan farmasi, alkes, dan BMHP",
        body: "Pengelolaan meliputi perencanaan, pengadaan, penerimaan, penyimpanan, pendistribusian, pemusnahan, pengendalian, pencatatan, dan pelaporan. Pengeluaran obat memakai FEFO (kedaluwarsa terdekat keluar dulu) dan FIFO (pertama masuk pertama keluar). Penerimaan memeriksa dokumen pengiriman, jumlah, nomor batch, dan tanggal kedaluwarsa. Obat LASA (Look Alike Sound Alike) tidak ditempatkan berdekatan dan diberi penandaan khusus; obat high-alert berisiko bahaya serius bila salah digunakan; obat emergensi harus tersedia, mudah dijangkau, dan diperiksa berkala. Obat rantai dingin disimpan pada 2–8°C di lemari pendingin khusus terpantau; narkotika/psikotropika di lemari khusus terkunci. Obat rusak/kedaluwarsa dipisahkan dan dimusnahkan dengan berita acara dan saksi. Stock opname mencocokkan stok fisik dengan catatan; kartu stok mencatat mutasi.",
        points: [
          "FEFO dan FIFO dalam pengeluaran obat.",
          "LASA dipisah + penandaan; high-alert diawasi ketat.",
          "Rantai dingin 2–8°C; narkotika lemari khusus terkunci.",
          "Pemusnahan dengan berita acara dan saksi.",
        ],
        sync: "Soal tryout menguji FEFO/FIFO, LASA, high-alert, penyimpanan, dan pemusnahan obat.",
        examples: [
          {
            question: "Dua obat dengan kemasan mirip (LASA) sebaiknya …",
            options: ["Ditempatkan berdekatan", "Tidak berdekatan dan diberi penandaan khusus", "Diberi label sama", "Disimpan tanpa label"],
            answerIndex: 1,
            explanation: "Obat LASA dipisah dan ditandai khusus untuk mencegah tertukar.",
          },
        ],
      },
      {
        heading: "Pelayanan farmasi klinik dan keselamatan pasien",
        body: "Pelayanan farmasi klinik meliputi pengkajian resep (aspek administrasi, farmasetik, dan klinis: indikasi, dosis, interaksi, kontraindikasi), dispensing dengan etiket jelas, Pelayanan Informasi Obat (PIO), konseling, Pelayanan Kefarmasian di Rumah, Pemantauan Terapi Obat (PTO), Monitoring Efek Samping Obat (MESO/farmakovigilans), rekonsiliasi obat saat transisi pelayanan, dan visite bersama tim medis. Resep yang meragukan harus diklarifikasi kepada dokter penulis resep. Drug Related Problem (DRP) adalah kejadian terkait terapi obat yang mengganggu hasil terapi. Antibiotik digunakan sesuai resep untuk mencegah resistensi. Keselamatan pasien dijaga melalui pencegahan medication error, pengelolaan LASA/high-alert, dan rekonsiliasi obat.",
        points: [
          "Pengkajian resep: administrasi, farmasetik, klinis.",
          "PIO, konseling, PTO, MESO, rekonsiliasi, visite.",
          "Resep meragukan diklarifikasi ke dokter.",
        ],
        sync: "Soal tryout menguji pengkajian resep, DRP, interaksi obat, dan konseling kepatuhan.",
      },
      {
        heading: "Perhitungan farmasi",
        body: "Perhitungan yang sering diuji: dosis anak berdasarkan berat badan (mg/kgBB × berat anak), konversi kadar sirup (misalnya 120 mg/5 ml untuk dosis 180 mg memerlukan 7,5 ml), pengenceran dengan C1V1 = C2V2, dan jumlah obat (frekuensi × lama terapi). Bedakan dosis sekali minum dan dosis harian, serta periksa kewajaran dosis saat pengkajian resep. Contoh: anak 20 kg dengan dosis 10 mg/kgBB memerlukan 200 mg sekali minum. Larutan stok 10% diencerkan menjadi 100 ml larutan 2% memerlukan 20 ml stok. Obat 3 kali sehari selama 7 hari memerlukan 21 tablet.",
        points: [
          "Dosis anak = mg/kgBB × berat badan.",
          "Konversi sirup: dosis/kadar × volume satuan.",
          "Pengenceran: C1V1 = C2V2.",
          "Jumlah obat = frekuensi × lama terapi.",
        ],
        sync: "Soal tryout memuat perhitungan dosis anak, volume sirup, pengenceran, dan jumlah tablet.",
        examples: [
          {
            question: "Sirup mengandung 120 mg per 5 ml. Volume untuk dosis 180 mg adalah …",
            options: ["5 ml", "6 ml", "7,5 ml", "10 ml"],
            answerIndex: 2,
            explanation: "180/120 × 5 ml = 7,5 ml.",
          },
        ],
      },
      {
        heading: "Farmasi khusus, sterilisasi, dan rencana praktik",
        body: "Pelayanan farmasi khusus antara lain pencampuran obat suntik steril (IV admixture) secara aseptik, penyiapan sitostatika di fasilitas khusus dengan perlindungan petugas, penyiapan Total Parenteral Nutrition (TPN) oleh instalasi farmasi, dan sterilisasi sentral alat kesehatan. Sediaan steril yang dicampur memperhatikan teknik aseptik, kompatibilitas, dan stabilitas. Pasien geriatri perlu perhatian pada perubahan fungsi ginjal/hati dan polifarmasi; terapi kronis khusus memerlukan kerahasiaan dan kepatuhan. Penyusunan rencana praktik kefarmasian diawali analisis kebutuhan dan sumber daya; rencana kebutuhan obat berdasarkan data pemakaian, pola penyakit, dan sisa stok, dilengkapi stok pengaman (buffer stock), SOP, dan evaluasi berkala.",
        points: [
          "IV admixture dan sitostatika: aseptik dan fasilitas khusus.",
          "Sterilisasi sentral menjamin kesterilan alkes.",
          "Rencana kebutuhan obat berbasis data pemakaian dan pola penyakit.",
        ],
        sync: "Soal tryout menguji sediaan steril, sitostatika, TPN, dan perencanaan kebutuhan obat.",
      },
      {
        heading: "Farmakoekonomi",
        body: "Farmakoekonomi membandingkan biaya dan konsekuensi (outcome) terapi obat dari perspektif pasien, rumah sakit, pembayar, atau masyarakat. Analisis minimisasi biaya (CMA) dipakai bila outcome kedua terapi sama dan dipilih biaya terendah. Analisis efektivitas biaya (CEA) mengukur outcome dalam satuan klinis. Analisis utilitas biaya (CUA) menggunakan QALY (Quality Adjusted Life Year). Analisis manfaat biaya (CBA) mengukur biaya dan manfaat dalam uang. ICER (Incremental Cost Effectiveness Ratio) adalah selisih biaya dibagi selisih efektivitas dua terapi, digunakan untuk menilai apakah tambahan biaya sebanding dengan tambahan manfaat.",
        points: [
          "CMA: outcome sama, pilih biaya terendah.",
          "CEA: outcome klinis; CUA: QALY; CBA: uang.",
          "ICER = Δbiaya / Δefektivitas.",
        ],
        sync: "Soal tryout membedakan CMA/CEA/CUA/CBA dan menghitung ICER secara konsep.",
      },
    ],
  },
  {
    id: "skb-dosen",
    track: "skb",
    title: "SKB Dosen Asisten Ahli",
    subtitle: "SKB · Pendidikan · B/5457/2024 no. 76",
    info: [
      { label: "Formasi Asisten Ahli 2026", value: "Kemendiktisaintek 6.565 · Kemenag 5.132" },
      { label: "Format SKB CAT", value: "100 soal · 90 menit · benar 5 · maks 500" },
      { label: "Metode Kemendiktisaintek", value: "CAT 80% + wawancara daring 10% + microteaching 10% (menggugurkan, passing grade 12,5)" },
      { label: "Metode Kemenag", value: "CAT 50% + Praktik & Sikap Kerja Berwawasan Moderasi Beragama 40% + Wawancara Moderasi Beragama 10%" },
    ],
    intro:
      "Materi pokok Dosen Asisten Ahli (B/5457/2024 no. 76): Kemampuan Khusus adalah Etika & Tri Dharma Perguruan Tinggi (etika, pendidikan-pengajaran, penelitian, pengabdian masyarakat). Kemampuan Umum meliputi Penalaran & Pemecahan Masalah (analytical, creative, critical, strategic thinking), Dimensi Psikologi (integritas akademik, keterampilan interpersonal, motivasi berprestasi, belajar berkelanjutan, kemampuan sosial, perilaku kolaboratif), dan Bahasa Inggris (teks artikel ilmiah, argumentatif, pengumuman, berita). " +
      SUMBER,
    tips: [
      "Kuasai Tri Dharma dan etika akademik: plagiarisme, integritas, konflik kepentingan, penilaian objektif.",
      "Latih penalaran: silogisme, deret, persentase, korelasi vs kausalitas, berpikir kritis-kreatif-strategis.",
      "Bahasa Inggris: baca teks ilmiah dan pengumuman, kuasai kosakata akademik dan tata bahasa dasar.",
      "Siapkan microteaching (Kemendiktisaintek, menggugurkan) atau moderasi beragama (Kemenag) sesuai instansi tujuan.",
    ],
    topics: [
      "Khusus: Etika & Tri Dharma Perguruan Tinggi — etika",
      "Khusus: Pendidikan dan pengajaran",
      "Khusus: Penelitian",
      "Khusus: Pengabdian kepada masyarakat",
      "Umum: Penalaran & Pemecahan Masalah (analytical, creative, critical, strategic thinking)",
      "Umum: Dimensi Psikologi (integritas akademik, interpersonal, motivasi berprestasi, belajar berkelanjutan, kemampuan sosial, kolaboratif)",
      "Umum: Bahasa Inggris (artikel ilmiah, argumentatif, pengumuman, berita)",
    ],
    videos: [],
    links: [
      { label: "SSCASN — portal resmi pendaftaran CPNS", url: "https://sscasn.bkn.go.id/" },
      { label: "Daftar formasi SSCASN", url: "https://sscasn.bkn.go.id/daftar-formasi" },
    ],
    syncNote:
      "Tryout SKB Dosen di Tryout Lulus berisi 100 soal orisinal (50 Kemampuan Khusus Etika & Tri Dharma + 50 Kemampuan Umum penalaran, psikologi, dan Bahasa Inggris) mengikuti materi pokok B/5457/2024 no. 76, plus paket gratis 24 soal sebagai contoh.",
    sections: [
      {
        heading: "Etika dan Tri Dharma Perguruan Tinggi",
        body: "Tri Dharma Perguruan Tinggi terdiri atas pendidikan dan pengajaran, penelitian, dan pengabdian kepada masyarakat. Etika dosen menuntut integritas akademik: jujur dalam penelitian, pengajaran, dan penilaian; tidak melakukan plagiarisme (mengambil karya orang lain tanpa atribusi); mengungkapkan konflik kepentingan; menjaga kerahasiaan data mahasiswa; menilai objektif berdasarkan capaian dan rubrik; serta menolak imbalan untuk mengubah nilai atau membocorkan soal. Jenjang jabatan fungsional dosen adalah Asisten Ahli, Lektor, Lektor Kepala, dan Guru Besar (Profesor). Sertifikasi dosen mengakui profesionalisme dosen sebagai pendidik profesional. Kebebasan akademik dibatasi etika ilmiah, hukum, dan tanggung jawab akademik.",
        points: [
          "Tri Dharma: pendidikan, penelitian, pengabdian masyarakat.",
          "Plagiarisme dan manipulasi data melanggar integritas akademik.",
          "Jenjang: Asisten Ahli → Lektor → Lektor Kepala → Guru Besar.",
        ],
        sync: "Soal tryout menguji Tri Dharma, plagiarisme, konflik kepentingan, dan jabatan fungsional.",
        examples: [
          {
            question: "Dosen menerima hadiah dari mahasiswa agar nilai diubah. Perbuatan ini …",
            options: ["Wajar sebagai terima kasih", "Melanggar etika dan integritas akademik", "Hak dosen", "Tidak diatur"],
            answerIndex: 1,
            explanation: "Imbalan untuk mengubah nilai melanggar etika profesi dosen.",
          },
        ],
      },
      {
        heading: "Pendidikan dan pengajaran",
        body: "Rencana Pembelajaran Semester (RPS) memuat capaian pembelajaran, materi, metode, dan penilaian. Capaian pembelajaran lulusan (CPL) adalah kemampuan yang harus dimiliki lulusan program studi. Pembelajaran berpusat pada mahasiswa menempatkan mahasiswa aktif melalui diskusi, proyek, dan pemecahan masalah, dengan dosen sebagai fasilitator. Penilaian formatif memberi umpan balik perbaikan selama proses belajar; rubrik membuat penilaian konsisten dan transparan; umpan balik efektif bersifat spesifik dan tepat waktu. Taksonomi Bloom revisi mencapai tingkat tertinggi pada mencipta (create). Mahasiswa berkebutuhan khusus diberi akomodasi pembelajaran yang wajar. Microteaching menilai keterampilan mengajar dalam praktik singkat — pada seleksi Kemendiktisaintek bersifat menggugurkan dengan passing grade 12,5.",
        points: [
          "RPS: capaian, materi, metode, penilaian.",
          "Student-centered learning; dosen sebagai fasilitator.",
          "Formatif = umpan balik; rubrik = penilaian transparan.",
          "Microteaching Kemendiktisaintek menggugurkan (PG 12,5).",
        ],
        sync: "Soal tryout menguji RPS, CPL, penilaian formatif, rubrik, dan microteaching.",
      },
      {
        heading: "Penelitian",
        body: "Penelitian diawali rumusan masalah yang jelas, spesifik, dan dapat diteliti, dengan hipotesis sebagai dugaan sementara yang diuji. Variabel bebas memengaruhi variabel terikat. Instrumen yang valid mengukur apa yang seharusnya diukur; reliabilitas adalah konsistensi hasil pengukuran. Penelitian kualitatif memahami makna fenomena secara mendalam, sedangkan sampel acak memberi peluang sama sehingga representatif. Etik penelitian manusia memerlukan informed consent dan kerahasiaan. Data yang tidak sesuai hipotesis dilaporkan apa adanya. Publikasi jurnal melalui penelaahan sejawat (peer review) dan sitasi mengakui sumber untuk menghindari plagiarisme. Luaran penelitian dapat berupa artikel, buku, paten, atau teknologi tepat guna.",
        points: [
          "Hipotesis = dugaan sementara yang diuji.",
          "Validitas = ketepatan; reliabilitas = konsistensi.",
          "Peer review dan sitasi menjaga integritas publikasi.",
        ],
        sync: "Soal tryout menguji hipotesis, variabel, validitas-reliabilitas, dan etik penelitian.",
      },
      {
        heading: "Pengabdian kepada masyarakat",
        body: "Pengabdian kepada masyarakat menerapkan ilmu untuk memecahkan masalah dan memberdayakan masyarakat agar mandiri, diawali identifikasi kebutuhan masyarakat sasaran dan menghormati nilai budaya setempat. Kuliah Kerja Nyata (KKN) adalah pengabdian mahasiswa sebagai bagian pendidikan, didampingi dosen sebagai fasilitator. Kemitraan dapat dilakukan dengan pemerintah daerah, kelompok masyarakat, dan dunia usaha. Penerapan hasil penelitian untuk masyarakat adalah hilirisasi ilmu pengetahuan. Keberhasilan dinilai dari perubahan pengetahuan/keterampilan dan kemandirian masyarakat, dan keberlanjutan dijaga melalui kader lokal dan pendampingan bertahap. Laporan pengabdian menggambarkan proses, hasil, dan manfaat secara jujur.",
        points: [
          "Pengabdian diawali identifikasi kebutuhan masyarakat.",
          "Pemberdayaan = kemandirian masyarakat.",
          "Keberlanjutan melalui kader lokal.",
        ],
        sync: "Soal tryout menguji tujuan pengabdian, KKN, pemberdayaan, dan keberlanjutan program.",
      },
      {
        heading: "Penalaran dan pemecahan masalah",
        body: "Penalaran analitis memecah masalah dan memeriksa alternatif serta konsekuensinya; berpikir kritis memeriksa bukti, asumsi, dan sudut pandang sebelum menyimpulkan; berpikir kreatif menghasilkan cara baru yang inovatif; berpikir strategis merencanakan dengan mempertimbangkan tujuan jangka panjang dan lingkungan. Logika dasar yang diuji antara lain modus tollens (jika hujan jalan basah; jalan tidak basah maka hujan tidak turun), silogisme (semua A adalah B, semua B adalah C, maka semua A adalah C), relasi transitif, deret angka/huruf, persentase, perbandingan, dan rata-rata. Korelasi antara dua variabel tidak membuktikan hubungan sebab-akibat, dan kesimpulan sebab-akibat harus mewaspadai faktor pengganggu.",
        points: [
          "Analitis, kritis, kreatif, strategis.",
          "Modus tollens dan silogisme dasar.",
          "Korelasi ≠ kausalitas; waspadai faktor pengganggu.",
        ],
        sync: "Soal tryout memuat silogisme, deret, persentase, rata-rata, dan analisis sebab-akibat.",
        examples: [
          {
            question: "Jika semua A adalah B dan semua B adalah C, maka …",
            options: ["Semua C adalah A", "Semua A adalah C", "Sebagian A bukan C", "Tidak ada A yang C"],
            answerIndex: 1,
            explanation: "A⊂B⊂C sehingga semua A adalah C.",
          },
        ],
      },
      {
        heading: "Dimensi psikologi",
        body: "Dimensi psikologi dosen meliputi integritas akademik, keterampilan interpersonal (empati, komunikasi efektif, kerja sama), motivasi berprestasi (menetapkan target, tekun, belajar dari kegagalan), belajar berkelanjutan sepanjang hayat, kemampuan sosial menghadapi perbedaan pendapat secara santun, dan perilaku kolaboratif dalam tim. Kecerdasan emosional membantu mengendalikan emosi dan membangun hubungan positif dengan mahasiswa. Dosen reflektif mengevaluasi dan memperbaiki pengajarannya serta terbuka terhadap kritik. Mahasiswa cemas ujian dibantu dengan kejelasan materi dan dukungan belajar. Ketekunan (grit) tampak dari konsistensi memperbaiki karya setelah penolakan jurnal. Manajemen stres melalui pengaturan waktu, olahraga, dan dukungan menjaga kinerja.",
        points: [
          "Integritas, interpersonal, motivasi berprestasi, lifelong learning.",
          "Empati dan kolaborasi dalam tim.",
          "Refleksi dan keterbukaan terhadap kritik.",
        ],
        sync: "Soal tryout menguji integritas akademik, motivasi, empati, kolaborasi, dan grit.",
      },
      {
        heading: "Bahasa Inggris akademik",
        body: "Bahasa Inggris SKB Dosen menguji pemahaman teks artikel ilmiah, teks argumentatif, pengumuman, dan berita. Kuasai kosakata akademik: suggest (mengindikasikan), require (mewajibkan), hold a conference (menyelenggarakan konferensi), aim (bertujuan), despite (meskipun, menunjukkan konsesi), conduct a study (melakukan penelitian). Tata bahasa dasar yang sering muncul: simple present (she doesn't like), simple past dengan yesterday (I went), present perfect (has decided), conditional type 2 (If I had…, I would…), dan passive voice (data were collected). Strategi membaca: temukan ide utama, perhatikan kata penghubung (so = hasil, despite = pertentangan), dan simpulkan makna kata dari konteks.",
        points: [
          "Kosakata akademik: suggest, require, aim, despite, conduct.",
          "Present, past, present perfect, conditional, passive voice.",
          "Ide utama dan kata penghubung menentukan makna teks.",
        ],
        sync: "Soal tryout memuat kosakata, tata bahasa, dan pemahaman teks pengumuman/artikel.",
      },
    ],
  },
];

// Batch 2 — Kehutanan lanjutan (belajar-skb-batch2.ts)
SKB_BELAJAR_PAGES.push(...SKB_BATCH2_BELAJAR_PAGES);
// Batch 3 — Kesehatan lanjutan (belajar-skb-batch3.ts)
SKB_BELAJAR_PAGES.push(...SKB_BATCH3_BELAJAR_PAGES);
// Batch 4 — Guru + Hukum (belajar-skb-batch4.ts)
SKB_BELAJAR_PAGES.push(...SKB_BATCH4_BELAJAR_PAGES);
// Batch 5 — Keuangan + Statistik (belajar-skb-batch5.ts)
SKB_BELAJAR_PAGES.push(...SKB_BATCH5_BELAJAR_PAGES);
// Batch 6 — Administrasi (belajar-skb-batch6.ts)
SKB_BELAJAR_PAGES.push(...SKB_BATCH6_BELAJAR_PAGES);
// Batch 7 — Teknis & IT + Diplomasi (belajar-skb-batch7.ts)
SKB_BELAJAR_PAGES.push(...SKB_BATCH7_BELAJAR_PAGES);
// Batch 8 — Pangan & Kelautan (belajar-skb-batch8.ts)
SKB_BELAJAR_PAGES.push(...SKB_BATCH8_BELAJAR_PAGES);
// Batch 9 — Koperasi + Generasi Unggul (belajar-skb-batch9.ts)
SKB_BELAJAR_PAGES.push(...SKB_BATCH9_BELAJAR_PAGES);
