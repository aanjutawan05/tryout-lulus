// Materi Belajar SKB Batch 7 — Teknis & IT + Diplomasi. Topik mengikuti
// materi pokok Surat MenPANRB B/5457/M.SM.01.00/2024 (laporan riset SKB
// formasi 2026-12-08 §10–§11, §19 prioritas 8–9). Surat materi pokok
// SKB 2026 belum terbit per 8 Desember 2026. Daftar topik terlihat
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
const FORMASI_LINTAS =
  "Tersebar lintas instansi — rincian per instansi lihat daftar formasi SSCASN";

export const SKB_BATCH7_BELAJAR_PAGES: BelajarPage[] = [
  {
    id: "skb-pranata-komputer",
    track: "skb",
    title: "SKB Pranata Komputer Ahli Pertama",
    subtitle: "SKB · Teknis & IT · B/5457/2024 no. 404",
    info: INFO(FORMASI_LINTAS),
    intro:
      "Materi pokok Pranata Komputer Ahli Pertama (B/5457/2024 no. 404) meliputi enam bidang: IT Enterprise, Manajemen Layanan TI, Pengelolaan Data, Manajemen Risiko TI, Infrastruktur TI, serta Sistem Informasi dan Multimedia. Standar pendukung yang relevan antara lain Perpres 95/2018 tentang SPBE, COBIT, ITIL, ISO/IEC 20000, SQL dan normalisasi, Satu Data Indonesia, CIA dan kriptografi, OSI/TCP-IP, subnetting, serta SDLC/UML. Pembina jabatan Pranata Komputer adalah BPS. " +
      SUMBER,
    tips: [
      "Kuasai SPBE (Perpres 95/2018), Satu Data Indonesia (Perpres 39/2019), COBIT untuk tata kelola TI, dan ITIL untuk manajemen layanan TI.",
      "Latih SQL dasar (SELECT, WHERE, JOIN), primary/foreign key, normalisasi, dan sifat ACID transaksi.",
      "Pahami triad CIA, manajemen risiko TI, DRP/BCP, RTO dan RPO.",
      "Hafalkan model OSI/TCP-IP, perbedaan TCP-UDP, subnetting /24 (254 host), DNS, DHCP, router dan switch.",
    ],
    topics: [
      "IT Enterprise dan Arsitektur Enterprise",
      "SPBE (Perpres 95/2018) dan Tata Kelola TI (COBIT)",
      "Manajemen Layanan TI (ITIL, SLA, Service Desk)",
      "Pengelolaan Data: Basis Data Relasional dan SQL",
      "Satu Data Indonesia, Metadata, dan Interoperabilitas",
      "Manajemen Risiko TI dan Keamanan Informasi (CIA)",
      "Infrastruktur TI: Jaringan, Server, dan Cloud",
      "Sistem Informasi dan Multimedia",
      "SDLC, UML, dan Pengujian Perangkat Lunak",
      "UU ITE dan UU Pelindungan Data Pribadi",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Pranata Komputer Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 404, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "IT enterprise, SPBE, dan manajemen layanan TI",
        body: "Arsitektur enterprise menyelaraskan proses bisnis, data, aplikasi, dan teknologi dengan tujuan organisasi. SPBE (Perpres 95/2018) mewujudkan tata kelola pemerintahan yang bersih, efektif, transparan, dan akuntabel serta pelayanan publik berkualitas. COBIT adalah kerangka tata kelola dan manajemen TI, sedangkan ITIL berfokus pada manajemen layanan TI: incident management memulihkan layanan secepat mungkin, problem management mencari akar penyebab, change management mengendalikan perubahan, service desk menjadi titik kontak tunggal pengguna, dan SLA menetapkan kesepakatan tingkat layanan.",
        points: ["SPBE diatur Perpres 95/2018; Satu Data Perpres 39/2019.", "Incident memulihkan layanan; problem mencari akar penyebab.", "Pembina jabatan Pranata Komputer adalah BPS."],
        sync: "Soal tryout menguji SPBE, COBIT, ITIL, SLA, dan katalog layanan.",
        examples: [{ question: "Dalam ITIL, yang bertugas memulihkan layanan secepat mungkin setelah gangguan adalah …", options: ["Incident management", "Problem management", "Change management", "Capacity management"], answerIndex: 0, explanation: "Incident management memulihkan layanan; problem management mencari akar penyebab." }],
      },
      {
        heading: "Pengelolaan data dan basis data",
        body: "Basis data relasional menyimpan data dalam tabel yang saling berhubungan melalui primary key (identitas unik baris) dan foreign key (penghubung antar tabel). Normalisasi mengurangi redundansi dan anomali data. SQL dipakai mengambil data (SELECT), menyaring baris (WHERE), dan menggabungkan tabel (JOIN); transaksi memenuhi sifat ACID dan indeks mempercepat pencarian. Satu Data Indonesia (Perpres 39/2019) mensyaratkan standar data, metadata, interoperabilitas, dan kode referensi; ETL memindahkan data ke data warehouse untuk analisis historis, dan backup mengikuti strategi 3-2-1.",
        points: ["Primary key unik; foreign key menjaga integritas referensial.", "ACID: Atomicity, Consistency, Isolation, Durability.", "Backup 3-2-1: 3 salinan, 2 media, 1 lokasi terpisah."],
        sync: "Soal tryout berbentuk kasus SQL, normalisasi, kualitas data, dan backup.",
      },
      {
        heading: "Manajemen risiko TI dan keamanan informasi",
        body: "Keamanan informasi melindungi kerahasiaan, integritas, dan ketersediaan (triad CIA). Manajemen risiko TI mengidentifikasi, menilai (kemungkinan × dampak), dan mengendalikan risiko aset dan layanan TI. Disaster Recovery Plan memulihkan layanan TI pascabencana, Business Continuity Plan menjaga kelangsungan proses bisnis kritis, RTO adalah target waktu pemulihan, dan RPO batas toleransi kehilangan data. Kontrol meliputi firewall, antivirus, enkripsi, VPN, patch management, autentikasi dua faktor, dan prinsip least privilege; ancaman umum antara lain phishing dan ransomware.",
        points: ["RTO target waktu pulih; RPO toleransi kehilangan data.", "Least privilege: hak akses minimum sesuai tugas.", "UU PDP No. 27/2022; UU ITE terakhir UU No. 1/2024."],
        sync: "Soal tryout menguji CIA, DRP/BCP, ancaman siber, dan kontrol keamanan.",
      },
      {
        heading: "Infrastruktur TI, jaringan, dan sistem informasi",
        body: "Model OSI terdiri atas 7 lapisan; TCP andal dan berorientasi koneksi sedangkan UDP cepat tanpa jaminan pengiriman. IPv4 32 bit dan IPv6 128 bit; subnet /24 menyediakan 254 host yang dapat dipakai. DNS menerjemahkan nama domain menjadi alamat IP, DHCP memberi konfigurasi IP otomatis, router mengarahkan paket antar jaringan, dan switch meneruskan frame berdasarkan alamat MAC. Virtualisasi menjalankan banyak mesin virtual pada satu server fisik, load balancer membagi beban antar server, dan cloud menyediakan layanan SaaS, IaaS, dan PaaS. Pengembangan sistem mengikuti SDLC dengan model waterfall atau Agile, dimodelkan dengan UML, dan diuji termasuk UAT oleh pengguna.",
        points: ["Subnet /24 = 254 host usable.", "SaaS aplikasi siap pakai; IaaS infrastruktur virtual; PaaS platform pengembangan.", "Full HD 1920×1080; PNG mendukung transparansi."],
        sync: "Soal tryout menguji jaringan, cloud, SDLC, dan multimedia.",
      },
    ],
  },
  {
    id: "skb-sandiman",
    track: "skb",
    title: "SKB Sandiman Ahli Pertama",
    subtitle: "SKB · Teknis & IT · B/5457/2024 no. 423",
    info: INFO("260 formasi di Kejaksaan"),
    intro:
      "Materi pokok Sandiman Ahli Pertama (B/5457/2024 no. 423): Kemampuan Umum meliputi konsep dasar TIK, sistem komputer, jaringan komputer, sistem informasi, dan kriptografi. Kemampuan Khusus meliputi budaya Kaminfo (keamanan informasi), penanggulangan dan pemulihan insiden, penerapan Kaminfo, serta standar dan regulasi Kaminfo. Sandiman adalah jabatan fungsional keamanan informasi dan persandian yang dibina BSSN. " +
      SUMBER,
    tips: [
      "Bedakan kriptografi simetris (AES, satu kunci) dan asimetris (RSA, pasangan kunci publik-privat), fungsi hash satu arah (SHA-256), dan tanda tangan digital.",
      "Kuasai tahapan penanggulangan insiden: persiapan, deteksi-analisis, containment, eradication, recovery, lessons learned.",
      "Pahami ISO/IEC 27001 (SMKI), kontrol teknis-administratif-fisik, klasifikasi informasi, dan UU PDP.",
      "Hafalkan ancaman umum: phishing, ransomware, DDoS, man-in-the-middle, SQL injection, dan social engineering.",
    ],
    topics: [
      "Umum: Konsep Dasar TIK dan Sistem Komputer",
      "Umum: Jaringan Komputer",
      "Umum: Sistem Informasi",
      "Umum: Kriptografi Simetris dan Asimetris",
      "Umum: Fungsi Hash, Tanda Tangan Digital, dan PKI",
      "Khusus: Budaya Keamanan Informasi (Kaminfo)",
      "Khusus: Penanggulangan dan Pemulihan Insiden",
      "Khusus: Penerapan Kaminfo dan Kontrol Keamanan",
      "Khusus: Standar Kaminfo (ISO/IEC 27001)",
      "Khusus: Regulasi Kaminfo (UU ITE, UU PDP, UU KIP)",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Sandiman Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 423, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Kriptografi dan persandian",
        body: "Kriptografi mengamankan informasi melalui penyandian: enkripsi mengubah plaintext menjadi ciphertext dengan algoritma dan kunci, dekripsi mengembalikannya. Kriptografi simetris memakai satu kunci yang sama (contoh AES), asimetris memakai pasangan kunci publik dan privat (contoh RSA); kunci privat wajib dirahasiakan, kunci publik boleh disebarluaskan. Fungsi hash bersifat satu arah (SHA-256) untuk sidik jari data, tanda tangan digital menjamin keaslian pengirim dan integritas dokumen, sertifikat digital diterbitkan CA/PSrE dalam infrastruktur PKI, dan HTTPS mengamankan web melalui enkripsi TLS. Base64 hanyalah pengkodean, bukan enkripsi.",
        points: ["Simetris satu kunci; asimetris pasangan kunci publik-privat.", "Hash bersifat satu arah; Base64 bukan enkripsi.", "Pembina Sandiman adalah BSSN."],
        sync: "Soal tryout menguji enkripsi, hash, PKI, dan manajemen kunci.",
        examples: [{ question: "Contoh algoritma kriptografi asimetris adalah …", options: ["RSA", "AES", "DES", "Blowfish"], answerIndex: 0, explanation: "RSA memakai pasangan kunci publik dan privat." }],
      },
      {
        heading: "Sistem komputer, jaringan, dan ancaman",
        body: "Sistem komputer terdiri atas perangkat keras, perangkat lunak, dan brainware; RAM bersifat volatile dan SSD lebih cepat tanpa bagian bergerak. Malware meliputi virus, worm yang menyebar mandiri melalui jaringan, trojan yang menyamar sebagai program sah, spyware, dan keylogger. Jaringan LAN mencakup area terbatas, WAN wilayah luas, dan internet berbasis TCP/IP. Ancaman keamanan informasi antara lain phishing, ransomware, DDoS yang menyerang ketersediaan, man-in-the-middle, SQL injection, dan social engineering yang memanipulasi psikologi manusia. Risiko timbul dari kombinasi ancaman, kerentanan, dan dampak terhadap aset.",
        points: ["Worm menyebar mandiri; trojan menyamar program sah.", "DDoS menyerang ketersediaan layanan.", "Risiko = ancaman × kerentanan × dampak."],
        sync: "Soal tryout berbentuk kasus malware, jaringan, dan ancaman siber.",
      },
      {
        heading: "Budaya dan penerapan Kaminfo",
        body: "Budaya keamanan informasi dibangun melalui sosialisasi, pelatihan kesadaran keamanan (security awareness), dan keteladanan pimpinan, didukung kebijakan keamanan informasi yang mengikat seluruh pegawai. Klasifikasi informasi mengelompokkan informasi menurut sensitivitas agar perlindungannya sesuai; informasi yang dikecualikan dari keterbukaan diatur UU 14/2008 dan ASN wajib menjaga rahasia jabatan. Kontrol keamanan bersifat teknis, administratif, dan fisik; manajemen akses menerapkan least privilege, need to know, pemisahan tugas, peninjauan hak akses berkala, clean desk dan clear screen policy, serta sanitasi media untuk data sensitif.",
        points: ["Kontrol: teknis, administratif, fisik.", "Need to know membatasi distribusi informasi.", "Clean desk dan clear screen melindungi informasi sensitif."],
        sync: "Soal tryout menguji budaya Kaminfo, klasifikasi, dan kontrol keamanan.",
      },
      {
        heading: "Penanggulangan insiden dan standar regulasi",
        body: "Insiden keamanan informasi adalah kejadian yang mengancam kerahasiaan, integritas, atau ketersediaan informasi; langkah pertama adalah melaporkan kepada tim keamanan/CSIRT dan menjaga bukti. Tahapan penanggulangan meliputi persiapan, deteksi-analisis, containment untuk membatasi dampak, eradication untuk menghilangkan penyebab, recovery untuk memulihkan layanan, dan lessons learned. ISO/IEC 27001 adalah standar Sistem Manajemen Keamanan Informasi berbasis risiko. Regulasi terkait meliputi UU ITE, UU PDP No. 27/2022 termasuk kewajiban pemberitahuan kegagalan pelindungan data, serta keamanan SPBE. SIEM menganalisis log keamanan dan SOC memantau ancaman berkelanjutan.",
        points: ["Containment membatasi; eradication memberantas; recovery memulihkan.", "ISO/IEC 27001 = SMKI berbasis risiko.", "Chain of custody menjaga bukti insiden."],
        sync: "Soal tryout menguji incident response, SMKI, dan regulasi Kaminfo.",
      },
    ],
  },
  {
    id: "skb-forensik-digital",
    track: "skb",
    title: "SKB Pemeriksa Forensik Digital Ahli Pertama",
    subtitle: "SKB · Teknis & IT · B/5457/2024 no. 196",
    info: INFO(FORMASI_LINTAS),
    intro:
      "Materi pokok Pemeriksa Forensik Digital Ahli Pertama (B/5457/2024 no. 196): Kemampuan Umum meliputi prinsip dasar forensik digital, pengumpulan bukti digital, analisis data digital, penanganan dan pelestarian bukti digital, enkripsi dan forensik, penggunaan alat forensik digital, etika forensik digital, serta hukum dan regulasi forensik digital. Kemampuan Khusus (20) meliputi pemulihan data terhapus, keamanan jaringan dan forensik, forensik sistem operasi, perangkat bergerak, cloud, analisis malware, media sosial, kriptografi, email, pengawasan digital, kepatuhan regulasi, gambar dan video, pengenalan pola dan big data, web dan log, IoT, trafik internet, blockchain dan cryptocurrency, AI dan machine learning, ancaman internal, serta simulasi dan modelling. " +
      SUMBER,
    tips: [
      "Pegang prinsip utama: jangan mengubah bukti asli, gunakan write blocker dan salinan forensik (imaging bit-per-bit), verifikasi dengan nilai hash, jaga chain of custody.",
      "Ingat urutan volatilitas: isi RAM dikumpulkan sebelum mematikan komputer; isolasi perangkat dari jaringan (mode pesawat/Faraday bag) mencegah remote wipe.",
      "Kuasai artefak: registry, Event Log, Prefetch Windows, metadata/EXIF, header email, riwayat peramban, dan log sistem.",
      "Pahami UU ITE tentang bukti elektronik, etika objektivitas dan kerahasiaan, serta validasi hasil AI oleh pemeriksa.",
    ],
    topics: [
      "Umum: Prinsip Dasar Forensik Digital",
      "Umum: Pengumpulan Bukti Digital dan Chain of Custody",
      "Umum: Analisis Data Digital dan Artefak",
      "Umum: Penanganan dan Pelestarian Bukti Digital",
      "Umum: Enkripsi dan Forensik",
      "Umum: Alat Forensik Digital",
      "Umum: Etika, Hukum, dan Regulasi Forensik Digital",
      "Khusus: Pemulihan Data, Sistem Operasi, dan Perangkat Bergerak",
      "Khusus: Forensik Jaringan, Cloud, Malware, dan Email",
      "Khusus: Media Sosial, Gambar-Video, Web-Log, dan IoT",
      "Khusus: Blockchain, AI, Big Data, dan Ancaman Internal",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Pemeriksa Forensik Digital Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 196, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Prinsip, pengumpulan, dan pelestarian bukti",
        body: "Forensik digital menerapkan ilmu dan teknik untuk mengidentifikasi, mengumpulkan, menganalisis, dan menyajikan bukti digital bagi keperluan hukum. Prinsip utamanya adalah tidak mengubah bukti asli dan setiap tindakan dapat dipertanggungjawabkan serta diulang. Write blocker mencegah penulisan pada media bukti, imaging membuat salinan bit-per-bit untuk dianalisis, nilai hash memverifikasi integritas salinan, dan chain of custody mencatat rantai penguasaan bukti. Urutan volatilitas mengharuskan data paling mudah hilang seperti isi RAM dikumpulkan terlebih dahulu; perangkat diisolasi dari jaringan dengan mode pesawat atau Faraday bag untuk mencegah remote wipe.",
        points: ["Simpan asli, analisis salinan forensik.", "Hash memverifikasi integritas bukti.", "Data volatil (RAM) dikumpulkan lebih dulu."],
        sync: "Soal tryout menguji write blocker, imaging, hash, dan volatilitas.",
        examples: [{ question: "Alat yang mencegah perubahan data pada media bukti saat diakses adalah …", options: ["Write blocker", "Antivirus", "Firewall", "VPN"], answerIndex: 0, explanation: "Write blocker melindungi media bukti dari penulisan." }],
      },
      {
        heading: "Analisis artefak dan pemulihan data",
        body: "Analisis data digital menemukan artefak dan pola relevan seperti riwayat peramban, log sistem, metadata berkas, dan entri registry; metadata dan EXIF menunjukkan waktu serta kadang perangkat dan lokasi. Timestamp harus ditafsirkan dengan memperhatikan zona waktu. Data terhapus umumnya masih dapat dipulihkan selama belum tertimpa, termasuk dari unallocated space dan slack space, melalui file carving berdasarkan header berkas. Timeline analysis menyusun urutan kejadian, korelasi artefak antar sumber memperkuat kesimpulan, dan bias konfirmasi dihindari dengan menguji hipotesis alternatif. Alat forensik seperti EnCase, FTK, dan Autopsy harus tervalidasi.",
        points: ["Data terhapus dapat dipulihkan bila belum tertimpa.", "File carving berdasarkan header/signature berkas.", "Hasil harus reproducible oleh pemeriksa lain."],
        sync: "Soal tryout berbentuk kasus artefak, metadata, dan pemulihan data.",
      },
      {
        heading: "Forensik jaringan, mobile, cloud, malware, dan email",
        body: "Forensik jaringan menganalisis lalu lintas dan log, termasuk packet capture dengan Wireshark; alamat IP menunjukkan sumber koneksi, bukan identitas mutlak. Forensik sistem operasi Windows memeriksa registry, Event Log, Prefetch, dan Recycle Bin. Forensik perangkat bergerak terkendala enkripsi dan kunci layar; IMEI adalah identitas perangkat dan IMSI identitas pelanggan pada kartu SIM. Forensik cloud bergantung pada akses legal ke penyedia. Analisis malware dilakukan statis tanpa eksekusi dan dinamis di sandbox terisolasi. Forensik email memeriksa header, jalur server, dan lampiran; SPF, DKIM, dan DMARC memverifikasi keaslian pengirim.",
        points: ["IP bukan identitas mutlak seseorang.", "Sandbox mengisolasi eksekusi malware.", "Header email memuat rute pengiriman."],
        sync: "Soal tryout menguji network, mobile, cloud, malware, dan email forensics.",
      },
      {
        heading: "Media, IoT, blockchain, AI, hukum, dan etika",
        body: "Forensik media sosial, gambar, dan video memeriksa metadata serta tanda manipulasi, termasuk deepfake hasil AI; tangkapan layar perlu diperkuat metadata dan data asli. Forensik web memeriksa riwayat, cache, cookie, dan log server; forensik IoT mengambil data kamera CCTV, smartwatch, dan sensor dengan perhatian pada ketepatan waktu rekaman. Blockchain bersifat permanen dan transparan sehingga transaksi antar alamat dompet dapat ditelusuri, dan kunci privat yang hilang berarti aset tidak dapat diakses. AI membantu menyaring data besar dan mendeteksi anomali tetapi hasilnya wajib divalidasi pemeriksa. Informasi elektronik sebagai alat bukti diatur UU ITE dengan syarat dapat diakses, ditampilkan, dijamin keutuhannya, dan dapat dipertanggungjawabkan; pemeriksa wajib objektif, menjaga kerahasiaan, dan membatasi akses pada data relevan perkara.",
        points: ["Screenshot perlu verifikasi pendukung.", "Hasil AI wajib divalidasi pemeriksa.", "Bukti elektronik sah menurut UU ITE bila utuh dan dapat dipertanggungjawabkan."],
        sync: "Soal tryout menguji deepfake, IoT, blockchain, AI, dan etika forensik.",
      },
    ],
  },
  {
    id: "skb-manggala-informatika",
    track: "skb",
    title: "SKB Manggala Informatika Ahli Pertama",
    subtitle: "SKB · Teknis & IT · B/5457/2024 no. 145",
    info: INFO(FORMASI_LINTAS),
    intro:
      "Materi pokok Manggala Informatika Ahli Pertama (B/5457/2024 no. 145): Kemampuan Umum meliputi konsep dasar TIK, sistem komputer, jaringan komputer, sistem informasi, dan kriptografi. Kemampuan Khusus meliputi budaya Kaminfo, manajemen risiko, serta standar dan regulasi Kaminfo. Manggala Informatika adalah jabatan fungsional keamanan informasi yang mengelola dan mengawasi penerapan keamanan informasi di instansi. " +
      SUMBER,
    tips: [
      "Kuasai konsep TIK: sistem operasi, virtualisasi/hypervisor, cloud SaaS, protokol HTTP/HTTPS/SSH/SMTP dan port standarnya.",
      "Bedakan autentikasi (siapa pengguna) dan otorisasi (apa yang boleh dilakukan), SSO, IAM, dan prinsip zero trust.",
      "Pahami manajemen risiko Kaminfo: identifikasi aset, BIA, strategi penanganan risiko, risiko sisa, register risiko, dan KRI.",
      "Hafalkan ISO/IEC 27001/27002, siklus PDCA, NIST Cybersecurity Framework, dan UU PDP.",
    ],
    topics: [
      "Umum: Konsep Dasar TIK dan Sistem Komputer",
      "Umum: Jaringan Komputer dan Protokol",
      "Umum: Sistem Informasi dan Basis Data",
      "Umum: Kriptografi dan Keamanan Komunikasi",
      "Umum: Identitas, Autentikasi, dan Otorisasi",
      "Khusus: Budaya Keamanan Informasi",
      "Khusus: Manajemen Risiko Keamanan Informasi",
      "Khusus: Standar Kaminfo (ISO 27001/27002, NIST CSF)",
      "Khusus: Regulasi Kaminfo dan Pelindungan Data Pribadi",
      "Khusus: Pengelolaan Kerentanan dan Pertahanan Berlapis",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Manggala Informatika Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 145, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Konsep TIK, sistem komputer, dan jaringan",
        body: "Sistem komputer terdiri atas perangkat keras, perangkat lunak, dan pengguna; BIOS/UEFI menginisialisasi perangkat keras dan memuat sistem operasi saat booting. Virtualisasi menjalankan beberapa sistem operasi di atas satu perangkat keras melalui hypervisor, dan komputasi awan menyediakan layanan seperti SaaS. Jaringan komputer memungkinkan berbagi data dan perangkat; HTTP untuk web (port 80), HTTPS port 443, SSH untuk akses jarak jauh terenkripsi, SMTP untuk mengirim email, NAT menerjemahkan IP privat menjadi publik, dan segmentasi jaringan membatasi penyebaran serangan.",
        points: ["HTTPS port 443; HTTP port 80.", "IPv6 128 bit; IP privat contoh 192.168.x.x.", "Segmentasi membatasi lateral movement serangan."],
        sync: "Soal tryout menguji sistem komputer, protokol, dan jaringan.",
        examples: [{ question: "Port standar HTTPS adalah …", options: ["443", "80", "21", "25"], answerIndex: 0, explanation: "HTTPS menggunakan port 443." }],
      },
      {
        heading: "Sistem informasi, kriptografi, dan identitas",
        body: "Sistem informasi manajemen menghasilkan informasi untuk perencanaan, pengendalian, dan pengambilan keputusan; basis data dikelola DBMS seperti MySQL dan PostgreSQL. Big data ditandai volume, kecepatan, dan ragam yang besar; AI dan machine learning mengenali pola dari data. Kriptografi simetris modern adalah AES (kunci 128/192/256 bit), DES tidak aman karena kunci 56 bit, hash SHA-256 menghasilkan 256 bit, dan MD5 rentan kolisi. Autentikasi memverifikasi identitas pengguna, otorisasi menentukan hak aksesnya; IAM dan SSO mengelola identitas dan akses, sedangkan zero trust berprinsip tidak mempercayai secara otomatis dan setiap akses diverifikasi.",
        points: ["Autentikasi siapa; otorisasi boleh apa.", "MD5 rentan kolisi; SHA-256 output 256 bit.", "Zero trust: never trust, always verify."],
        sync: "Soal tryout berbentuk kasus basis data, kriptografi, dan IAM.",
      },
      {
        heading: "Budaya Kaminfo dan manajemen risiko",
        body: "Budaya keamanan informasi yang baik ditandai pegawai yang waspada phishing, menjaga kata sandi, dan melaporkan insiden, didukung keteladanan pimpinan, pelatihan berkala, dan simulasi phishing untuk edukasi. Manajemen risiko dimulai dengan identifikasi aset informasi, dilanjutkan penilaian dampak bisnis (BIA) untuk menentukan proses kritis. Strategi penanganan risiko meliputi menghindari, mengurangi, memindahkan (misalnya asuransi), atau menerima risiko yang dapat ditoleransi dengan persetujuan pihak berwenang; risiko sisa adalah risiko setelah kontrol diterapkan, didokumentasikan dalam register risiko dengan pemilik risiko dan indikator risiko utama (KRI).",
        points: ["Penanganan risiko: avoid, reduce, transfer, accept.", "Risiko sisa setelah kontrol diterapkan.", "KRI memberi sinyal dini peningkatan risiko."],
        sync: "Soal tryout menguji budaya Kaminfo dan manajemen risiko.",
      },
      {
        heading: "Standar dan regulasi Kaminfo",
        body: "ISO/IEC 27001 mensyaratkan organisasi menetapkan, menerapkan, memelihara, dan terus memperbaiki Sistem Manajemen Keamanan Informasi melalui siklus PDCA, audit internal, dan tinjauan manajemen; ISO/IEC 27002 berisi panduan praktik kontrol keamanan informasi. NIST Cybersecurity Framework terdiri atas fungsi Identify, Protect, Detect, Respond, dan Recover. Regulasi pelindungan data pribadi adalah UU No. 27/2022 dan lembaga keamanan siber dan sandi adalah BSSN. Pengelolaan kerentanan meliputi pemindaian, prioritisasi dengan CVSS, penambalan, dan verifikasi; pertahanan berlapis (defense in depth) memakai beberapa kontrol yang saling melengkapi, dan backup yang baik diuji pemulihannya secara berkala.",
        points: ["NIST CSF: Identify, Protect, Detect, Respond, Recover.", "CVSS menilai keparahan kerentanan.", "Defense in depth adalah kontrol berlapis."],
        sync: "Soal tryout menguji ISO 27001/27002, NIST CSF, dan pengelolaan kerentanan.",
      },
    ],
  },
  {
    id: "skb-diplomat",
    track: "skb",
    title: "SKB Diplomat Ahli Pertama",
    subtitle: "SKB · Diplomasi · B/5457/2024 no. 68",
    info: INFO("120 formasi di Kementerian Luar Negeri (dari total Kemlu 285)"),
    intro:
      "Materi pokok Diplomat Ahli Pertama (B/5457/2024 no. 68, 18 butir): Kemampuan Umum meliputi perumusan kebijakan penyelenggaraan hubungan luar negeri dan politik luar negeri, advokasi kebijakan, dan negosiasi. Kemampuan Khusus (15) meliputi manajemen kinerja Kemenlu dan Perwakilan RI; penanganan dan kerja sama multilateral; penanganan dan kerja sama regional dan ASEAN; diseminasi informasi kebijakan politik luar negeri; perlindungan WNI dan badan hukum Indonesia di luar negeri; pelayanan kekonsuleran; pelayanan keprotokolan; penanganan dan pengelolaan media; penguasaan substansi dan kawasan/negara; pelayanan fasilitas diplomatik; pembuatan perjanjian internasional; diplomasi publik; kerja sama dan bantuan luar negeri; layanan keamanan diplomatik; serta manajemen kelembagaan diplomasi. " +
      SUMBER,
    tips: [
      "Kuasai politik luar negeri bebas aktif, UU 37/1999 Hubungan Luar Negeri, UU 24/2000 Perjanjian Internasional, dan Konvensi Wina 1961/1963/1969.",
      "Pahami ASEAN (1967, Piagam 2008, tiga pilar komunitas, Sekretariat di Jakarta), PBB dan Dewan Keamanan, serta Dasasila Bandung 1955.",
      "Latih konsep negosiasi: BATNA, win-win, mandat delegasi, dan advokasi kebijakan serta soft power.",
      "Hafalkan UNCLOS: laut teritorial 12 mil laut dan ZEE 200 mil laut, perlindungan WNI, kekonsuleran, keprotokolan, dan ratifikasi perjanjian.",
    ],
    topics: [
      "Umum: Perumusan Kebijakan Hubungan dan Politik Luar Negeri",
      "Umum: Advokasi Kebijakan Luar Negeri",
      "Umum: Negosiasi Diplomatik",
      "Khusus: Manajemen Kinerja Kemenlu dan Perwakilan RI",
      "Khusus: Kerja Sama Multilateral dan Regional ASEAN",
      "Khusus: Diseminasi Informasi dan Diplomasi Publik",
      "Khusus: Perlindungan WNI dan Pelayanan Kekonsuleran",
      "Khusus: Keprotokolan dan Fasilitas Diplomatik",
      "Khusus: Pengelolaan Media dan Substansi Kawasan",
      "Khusus: Perjanjian Internasional",
      "Khusus: Kerja Sama, Bantuan Luar Negeri, Keamanan, dan Kelembagaan",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Diplomat Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024 no. 68, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Politik luar negeri, advokasi, dan negosiasi",
        body: "Politik luar negeri Indonesia bersifat bebas dan aktif berdasarkan Pembukaan UUD 1945: bebas menentukan sikap dan aktif berperan dalam perdamaian dunia. Hubungan luar negeri diatur UU 37/1999 dan perjanjian internasional UU 24/2000; Presiden mengangkat duta dan konsul serta menerima duta negara lain dengan memperhatikan pertimbangan DPR. Konvensi Wina 1961 mengatur hubungan diplomatik, 1963 hubungan konsuler, dan 1969 hukum perjanjian internasional. Negosiasi bertujuan mencapai kesepakatan yang dapat diterima para pihak dengan memahami kepentingan, BATNA, dan batas mandat; advokasi kebijakan memperjuangkan posisi Indonesia, didukung soft power berupa daya tarik budaya dan nilai.",
        points: ["Bebas aktif landasan politik luar negeri Indonesia.", "BATNA alternatif terbaik bila tanpa kesepakatan.", "Persona non grata ditolak negara penerima."],
        sync: "Soal tryout menguji bebas aktif, Konvensi Wina, dan negosiasi.",
        examples: [{ question: "Politik luar negeri Indonesia bersifat …", options: ["Bebas dan aktif", "Netral pasif", "Berpihak pada blok", "Isolasionis"], answerIndex: 0, explanation: "Bebas menentukan sikap, aktif untuk perdamaian dunia." }],
      },
      {
        heading: "Multilateral, ASEAN, dan isu global",
        body: "Kerja sama multilateral dilakukan melalui PBB dan organisasi internasional; Dewan Keamanan PBB memiliki lima anggota tetap pemegang hak veto dan Majelis Umum beranggotakan seluruh negara anggota. ASEAN didirikan melalui Deklarasi Bangkok 1967, Piagam ASEAN berlaku 2008, Sekretariatnya di Jakarta, dan Komunitas ASEAN bertumpu pada pilar Politik-Keamanan, Ekonomi, dan Sosial-Budaya dengan prinsip non-intervensi dan konsensus. Konferensi Asia-Afrika 1955 menghasilkan Dasasila Bandung. UNCLOS 1982 mengatur hukum laut: laut teritorial 12 mil laut dan Zona Ekonomi Eksklusif 200 mil laut dari garis pangkal.",
        points: ["ASEAN 1967; Piagam ASEAN berlaku 2008.", "Veto milik lima anggota tetap DK PBB.", "Laut teritorial 12 mil laut; ZEE 200 mil laut."],
        sync: "Soal tryout berbentuk kasus ASEAN, PBB, dan hukum laut.",
      },
      {
        heading: "Perlindungan WNI, kekonsuleran, dan keprotokolan",
        body: "Perwakilan RI melindungi WNI dan badan hukum Indonesia di luar negeri, termasuk pendampingan kekonsuleran bagi WNI yang menghadapi masalah hukum tanpa membebaskannya dari hukum setempat. Pelayanan kekonsuleran meliputi penerbitan paspor dan visa, legalisasi dokumen, dan bantuan WNI; apostille menyederhanakan pengesahan dokumen publik antarnegara peserta konvensi. Pelayanan keprotokolan mengatur tata cara resmi penerimaan tamu negara dan precedence atau urutan kehormatan pejabat. Gedung perwakilan diplomatik bersifat tidak dapat diganggu gugat menurut Konvensi Wina, dan fasilitas diplomatik diberikan untuk kelancaran tugas, bukan untuk melanggar hukum setempat.",
        points: ["Bantuan kekonsuleran bagi WNI bermasalah hukum.", "Precedence adalah urutan kehormatan pejabat.", "Premises perwakilan bersifat inviolable."],
        sync: "Soal tryout menguji perlindungan WNI, konsuler, dan protokol.",
      },
      {
        heading: "Perjanjian internasional, diplomasi publik, dan kelembagaan",
        body: "Pembuatan perjanjian internasional melalui perundingan, penandatanganan, dan pengesahan dengan undang-undang atau Peraturan Presiden sesuai materi muatannya; ratifikasi mengikat negara pada perjanjian dan reservasi mengecualikan ketentuan tertentu. Diplomasi publik memengaruhi publik asing melalui promosi budaya, pendidikan seperti beasiswa Darmasiswa, dan citra positif Indonesia; diseminasi informasi menyebarluaskan kebijakan politik luar negeri. Kerja sama dan bantuan luar negeri antara lain melalui Indonesian AID, layanan keamanan diplomatik melindungi perwakilan dan personel, dan manajemen kelembagaan mengelola organisasi serta SDM Kemlu dan Perwakilan RI. Diplomat dibina Kementerian Luar Negeri dengan jenjang Ahli Pertama sampai Ahli Utama dan rotasi pusat-perwakilan.",
        points: ["Ratifikasi mengikat negara pada perjanjian.", "Darmasiswa beasiswa bahasa-budaya Indonesia bagi WNA.", "Kontingen Garuda pasukan perdamaian PBB Indonesia."],
        sync: "Soal tryout menguji perjanjian internasional, diplomasi publik, dan kelembagaan.",
      },
    ],
  },
  {
    id: "skb-pranata-informasi-diplomatik",
    track: "skb",
    title: "SKB Pranata Informasi Diplomatik Ahli Pertama",
    subtitle: "SKB · Diplomasi · B/5457/2024",
    info: INFO("40 formasi di Kementerian Luar Negeri"),
    intro:
      "Materi pokok Pranata Informasi Diplomatik Ahli Pertama (B/5457/2024) meliputi komunikasi data dan jaringan; teknologi pusat data; rekayasa perangkat lunak; algoritma pemrograman; arsitektur data; teknologi keamanan informasi; konsep dasar keamanan informasi; kerawanan dan ancaman keamanan informasi; tata kelola TI; knowledge management; information retrieval; big data, machine learning dan AI; komunikasi digital; serta pengelolaan media digital. Jabatan ini mendukung teknologi dan keamanan informasi di lingkungan Kementerian Luar Negeri. " +
      SUMBER,
    tips: [
      "Kuasai komunikasi data dan jaringan, teknologi pusat data (tier, redundansi, UPS, disaster recovery), dan VPN pusat-perwakilan.",
      "Pahami rekayasa perangkat lunak (SDLC, kebutuhan fungsional-nonfungsional, pengujian, Git) dan algoritma (stack LIFO, queue FIFO, binary search, Big O).",
      "Bedakan kerawanan dan ancaman, spear phishing, social engineering, serta tata kelola TI (COBIT, ITIL).",
      "Latih knowledge management, information retrieval, big data/AI yang terverifikasi, komunikasi digital resmi, dan penanganan hoaks/disinformasi.",
    ],
    topics: [
      "Komunikasi Data dan Jaringan",
      "Teknologi Pusat Data",
      "Rekayasa Perangkat Lunak",
      "Algoritma Pemrograman dan Struktur Data",
      "Arsitektur Data",
      "Teknologi dan Konsep Dasar Keamanan Informasi",
      "Kerawanan dan Ancaman Keamanan Informasi",
      "Tata Kelola TI",
      "Knowledge Management dan Information Retrieval",
      "Big Data, Machine Learning, dan AI",
      "Komunikasi Digital dan Pengelolaan Media Digital",
    ],
    videos: [],
    links: LINKS,
    syncNote:
      "Tryout SKB Pranata Informasi Diplomatik Ahli Pertama berisi 100 soal orisinal (50 Kemampuan Umum + 50 Kemampuan Khusus) mengikuti materi pokok B/5457/2024, plus paket gratis 24 soal.",
    sections: [
      {
        heading: "Komunikasi data, jaringan, dan pusat data",
        body: "Komunikasi data adalah pertukaran data digital antar perangkat melalui media transmisi kabel seperti UTP dan serat optik maupun nirkabel seperti Wi-Fi. Protokol mengatur format dan aturan pertukaran data; model TCP/IP terdiri atas lapisan aplikasi, transport, internet, dan akses jaringan. VPN mengamankan komunikasi terenkripsi antara pusat dan Perwakilan RI. Pusat data menempatkan server dan penyimpanan secara terpusat dan andal dengan tier sebagai tingkat redundansi, UPS sebagai daya cadangan sementara, pendinginan untuk menjaga perangkat, dan disaster recovery site untuk memulihkan layanan bila pusat data utama terganggu.",
        points: ["VPN mengamankan komunikasi pusat-perwakilan.", "Tier menunjukkan redundansi pusat data.", "UPS daya cadangan sementara."],
        sync: "Soal tryout menguji jaringan, VPN, dan teknologi pusat data.",
        examples: [{ question: "Fasilitas cadangan untuk memulihkan layanan TI bila pusat data utama terganggu disebut …", options: ["Disaster recovery site", "Ruang arsip", "Pusat pelatihan", "Gudang perangkat"], answerIndex: 0, explanation: "DR site untuk pemulihan layanan." }],
      },
      {
        heading: "Rekayasa perangkat lunak, algoritma, dan arsitektur data",
        body: "Rekayasa perangkat lunak mengembangkan perangkat lunak secara sistematis melalui analisis kebutuhan, desain, implementasi, pengujian, penyebaran, dan pemeliharaan; kebutuhan fungsional adalah layanan yang harus disediakan sistem, kebutuhan nonfungsional meliputi kinerja, keamanan, dan keandalan. Pengujian unit menguji komponen terkecil, pengujian integrasi menguji interaksi antar modul, dan Git mengelola perubahan kode sumber. Algoritma adalah langkah logis terbatas menyelesaikan masalah; stack bekerja LIFO, queue FIFO, binary search mensyaratkan data terurut, dan kompleksitas dinyatakan notasi Big O. Arsitektur data merancang struktur dan aliran data organisasi, termasuk model relasional, NoSQL, data lake, dan master data sebagai rujukan bersama.",
        points: ["Stack LIFO; queue FIFO.", "Binary search pada data terurut.", "Master data rujukan bersama organisasi."],
        sync: "Soal tryout berbentuk kasus SDLC, struktur data, dan arsitektur data.",
      },
      {
        heading: "Keamanan informasi, kerawanan, dan tata kelola TI",
        body: "Konsep dasar keamanan informasi adalah kerahasiaan, integritas, dan ketersediaan; teknologi pendukungnya antara lain firewall, antivirus, enkripsi, IDS yang mendeteksi intrusi, dan IPS yang sekaligus mencegah serangan. Kerawanan adalah kelemahan yang dapat dieksploitasi ancaman seperti malware, phishing, spear phishing yang menyasar pejabat tertentu, ancaman orang dalam, dan rekayasa sosial. Hak akses diberikan berdasarkan least privilege, enkripsi melindungi data saat transit dan saat disimpan, dan backup yang aman terenkripsi, terpisah lokasi, serta diuji pemulihannya. Tata kelola TI memastikan TI mendukung tujuan organisasi dengan risiko terkendali, berkerangka COBIT dan ITIL.",
        points: ["IDS mendeteksi; IPS mendeteksi dan mencegah.", "Spear phishing menyasar target spesifik.", "COBIT tata kelola TI; ITIL manajemen layanan TI."],
        sync: "Soal tryout menguji Kaminfo, ancaman, dan tata kelola TI.",
      },
      {
        heading: "Knowledge management, big data, dan media digital",
        body: "Knowledge management mengelola pengetahuan organisasi agar disimpan, dibagikan, dan dimanfaatkan kembali; pengetahuan eksplisit terdokumentasi, pengetahuan tacit melekat pada pengalaman individu. Information retrieval menemukan informasi relevan dari kumpulan dokumen melalui crawling, indexing, dan ranking dengan penilaian relevansi terhadap kebutuhan pengguna. Big data, machine learning, dan AI membantu analisis tren isu global, klasifikasi dokumen, dan analisis sentimen, tetapi AI generatif dapat menghasilkan informasi keliru yang meyakinkan sehingga wajib diverifikasi dan data sensitif diplomatik harus dilindungi. Komunikasi digital resmi Kemlu memperhatikan keakuratan, kecepatan, keamanan, dan konsistensi; hoaks ditangani dengan klarifikasi faktual melalui saluran resmi, dibedakan disinformasi yang sengaja menyesatkan dan misinformasi tanpa niat menyesatkan.",
        points: ["Eksplisit terdokumentasi; tacit pengalaman individu.", "Hasil AI wajib diverifikasi manusia.", "Disinformasi sengaja; misinformasi tanpa niat menyesatkan."],
        sync: "Soal tryout menguji knowledge management, IR, AI, dan media digital.",
      },
    ],
  },
];
