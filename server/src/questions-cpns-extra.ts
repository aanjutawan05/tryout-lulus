// Soal tambahan Tryout CPNS Paket 2–5 (orisinal). Setiap paket berisi
// 30 TWK + 35 TIU + 45 TKP = 110 soal format SKD, dengan variasi soal dan
// pembahasan. Kunci tetap hanya di server melalui questions.ts.

export type Raw = [string, string[], number, string];
export type RawTkp = [string, [string, number][], string];

const pick = <T,>(items: T[], index: number): T =>
  items[((index % items.length) + items.length) % items.length] as T;

function options(correct: string, pool: string[], seed: number): string[] {
  const distractors: string[] = [];
  for (let i = 0; distractors.length < 4 && i < pool.length * 2; i++) {
    const candidate = pick(pool, seed + i * 3 + 1);
    if (candidate !== correct && !distractors.includes(candidate)) {
      distractors.push(candidate);
    }
  }
  return [correct, ...distractors];
}

function numOptions(correct: number, deltas: number[], format = (n: number) => String(n)): string[] {
  const values = [correct];
  for (const delta of deltas) {
    let value = correct + delta;
    if (value <= 0 || values.includes(value)) value = correct + Math.abs(delta) + values.length;
    values.push(value);
  }
  return values.map(format);
}

const rp = (n: number) => `Rp${n.toLocaleString("id-ID")}`;

// ------------------------------------------------------------------- TWK
const SILA: [string, string, string, string][] = [
  ["Pertama", "Ketuhanan Yang Maha Esa", "Bintang", "Beribadah sesuai agama dan menghormati pemeluk agama lain"],
  ["Kedua", "Kemanusiaan yang adil dan beradab", "Rantai", "Membantu korban bencana tanpa membedakan latar belakang"],
  ["Ketiga", "Persatuan Indonesia", "Pohon beringin", "Menjaga persatuan dan bangga menggunakan bahasa Indonesia"],
  ["Keempat", "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan", "Kepala banteng", "Memilih ketua RT melalui musyawarah untuk mencapai mufakat"],
  ["Kelima", "Keadilan sosial bagi seluruh rakyat Indonesia", "Padi dan kapas", "Membantu tetangga yang kurang mampu dan hidup sederhana"],
];

const PASAL: [string, string][] = [
  ["1 ayat (1)", "bentuk negara kesatuan yang berbentuk republik"],
  ["1 ayat (2)", "kedaulatan berada di tangan rakyat"],
  ["1 ayat (3)", "Indonesia adalah negara hukum"],
  ["2", "Majelis Permusyawaratan Rakyat (MPR)"],
  ["3", "kewenangan MPR mengubah dan menetapkan UUD"],
  ["4", "Presiden memegang kekuasaan pemerintahan"],
  ["5", "Presiden berhak mengajukan rancangan undang-undang kepada DPR"],
  ["6A", "pemilihan Presiden dan Wakil Presiden secara langsung"],
  ["7", "masa jabatan Presiden dan Wakil Presiden"],
  ["7C", "Presiden tidak dapat membubarkan DPR"],
  ["9", "sumpah Presiden dan Wakil Presiden"],
  ["11", "pernyataan perang, perdamaian, dan perjanjian dengan negara lain"],
  ["12", "keadaan bahaya"],
  ["14", "grasi, rehabilitasi, amnesti, dan abolisi"],
  ["15", "gelar, tanda jasa, dan tanda kehormatan"],
  ["17", "kementerian negara"],
  ["18", "pemerintahan daerah"],
  ["18B", "satuan pemerintahan daerah yang bersifat khusus atau istimewa"],
  ["19", "Dewan Perwakilan Rakyat (DPR)"],
  ["20A", "fungsi legislasi, anggaran, dan pengawasan DPR"],
  ["22", "peraturan pemerintah pengganti undang-undang"],
  ["22C", "Dewan Perwakilan Daerah (DPD)"],
  ["22E", "pemilihan umum"],
  ["23", "keuangan negara dan APBN"],
  ["23A", "pajak dan pungutan lain yang bersifat memaksa"],
  ["23B", "macam dan harga mata uang"],
  ["23E", "Badan Pemeriksa Keuangan (BPK)"],
  ["24", "kekuasaan kehakiman"],
  ["24A", "Mahkamah Agung (MA)"],
  ["24B", "Komisi Yudisial (KY)"],
  ["24C", "Mahkamah Konstitusi (MK)"],
  ["26", "warga negara dan penduduk"],
  ["27", "hak dan kewajiban warga negara"],
  ["28", "kemerdekaan berserikat, berkumpul, dan mengeluarkan pendapat"],
  ["28A", "hak untuk hidup dan mempertahankan kehidupan"],
  ["28E", "kebebasan memeluk agama dan beribadat"],
  ["28I", "hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun"],
  ["29", "negara berdasar atas Ketuhanan Yang Maha Esa"],
  ["30", "pertahanan dan keamanan negara"],
  ["31", "pendidikan"],
  ["32", "kebudayaan nasional Indonesia"],
  ["33", "perekonomian dan kesejahteraan sosial"],
  ["34", "fakir miskin dan anak terlantar dipelihara oleh negara"],
  ["35", "bendera negara Sang Merah Putih"],
  ["36", "bahasa negara ialah bahasa Indonesia"],
  ["36A", "lambang negara Garuda Pancasila"],
  ["36B", "lagu kebangsaan Indonesia Raya"],
  ["37", "perubahan Undang-Undang Dasar"],
];

const LEMBAGA: [string, string][] = [
  ["MPR", "mengubah dan menetapkan Undang-Undang Dasar"],
  ["DPR", "membentuk undang-undang bersama Presiden serta mengawasi jalannya pemerintahan"],
  ["DPD", "mengajukan dan ikut membahas RUU yang berkaitan dengan otonomi daerah"],
  ["Presiden", "memegang kekuasaan pemerintahan menurut UUD 1945"],
  ["Mahkamah Agung", "mengadili pada tingkat kasasi dan menguji peraturan di bawah undang-undang"],
  ["Mahkamah Konstitusi", "menguji undang-undang terhadap UUD 1945"],
  ["Komisi Yudisial", "mengusulkan pengangkatan hakim agung dan menjaga kehormatan hakim"],
  ["BPK", "memeriksa pengelolaan dan tanggung jawab keuangan negara"],
  ["KPU", "menyelenggarakan pemilihan umum"],
  ["Bawaslu", "mengawasi penyelenggaraan pemilihan umum"],
  ["KPK", "memberantas tindak pidana korupsi"],
  ["Ombudsman", "mengawasi penyelenggaraan pelayanan publik"],
  ["Bank Indonesia", "menetapkan dan melaksanakan kebijakan moneter sebagai bank sentral"],
  ["OJK", "mengawasi kegiatan jasa keuangan"],
  ["Komnas HAM", "melakukan pengkajian, penelitian, dan perlindungan hak asasi manusia"],
  ["PPATK", "menganalisis transaksi keuangan untuk mencegah tindak pidana pencucian uang"],
];

const SEJARAH: [string, string][] = [
  ["berdirinya Budi Utomo", "1908"],
  ["Sumpah Pemuda", "1928"],
  ["pidato lahirnya Pancasila oleh Soekarno", "1 Juni 1945"],
  ["Proklamasi Kemerdekaan Indonesia", "17 Agustus 1945"],
  ["sidang pertama PPKI yang mengesahkan UUD 1945", "18 Agustus 1945"],
  ["pertempuran Surabaya yang diperingati sebagai Hari Pahlawan", "10 November 1945"],
  ["Perjanjian Linggarjati", "1946"],
  ["Perjanjian Renville", "1948"],
  ["Konferensi Meja Bundar", "1949"],
  ["kembalinya Indonesia ke bentuk negara kesatuan NKRI", "17 Agustus 1950"],
  ["pemilihan umum pertama di Indonesia", "1955"],
  ["Dekrit Presiden yang kembali ke UUD 1945", "5 Juli 1959"],
  ["Surat Perintah Sebelas Maret (Supersemar)", "11 Maret 1966"],
  ["amandemen pertama UUD 1945", "1999"],
  ["pemilihan Presiden secara langsung untuk pertama kali", "2004"],
];

const TOKOH: [string, string][] = [
  ["Soekarno", "proklamator dan Presiden pertama Republik Indonesia"],
  ["Mohammad Hatta", "proklamator dan Wakil Presiden pertama Republik Indonesia"],
  ["Ki Hajar Dewantara", "Bapak Pendidikan Nasional dan pendiri Taman Siswa"],
  ["R.A. Kartini", "pelopor emansipasi perempuan Indonesia"],
  ["Pangeran Diponegoro", "pemimpin Perang Jawa melawan Belanda"],
  ["Kapitan Pattimura", "pemimpin perlawanan rakyat Maluku melawan Belanda"],
  ["Cut Nyak Dien", "pahlawan perempuan dari Aceh"],
  ["Tuanku Imam Bonjol", "pemimpin Perang Padri di Sumatera Barat"],
  ["Sultan Hasanuddin", "raja Gowa yang melawan VOC di Makassar"],
  ["Dewi Sartika", "pelopor pendidikan bagi perempuan di Jawa Barat"],
  ["Wahidin Soedirohoesodo", "penggagas berdirinya Budi Utomo"],
  ["K.H. Ahmad Dahlan", "pendiri Muhammadiyah"],
  ["K.H. Hasyim Asy'ari", "pendiri Nahdlatul Ulama"],
  ["Jenderal Soedirman", "Panglima Besar Tentara Nasional Indonesia"],
  ["Bung Tomo", "penggerak semangat perlawanan rakyat Surabaya pada 1945"],
  ["Soepomo", "anggota BPUPKI yang menyampaikan gagasan dasar negara"],
];

const BUDAYA: [string, string][] = [
  ["Rumah Gadang", "Minangkabau, Sumatera Barat"],
  ["Rumah Joglo", "Jawa"],
  ["Rumah Tongkonan", "Toraja, Sulawesi Selatan"],
  ["Rumah Honai", "Papua"],
  ["Rumah Lamin", "Kalimantan Timur"],
  ["Rumah Bolon", "Batak, Sumatera Utara"],
  ["Rumah Limas", "Palembang, Sumatera Selatan"],
  ["Tari Saman", "Aceh"],
  ["Tari Kecak", "Bali"],
  ["Tari Piring", "Minangkabau, Sumatera Barat"],
  ["Tari Jaipong", "Jawa Barat"],
  ["Reog", "Ponorogo, Jawa Timur"],
  ["Tari Caci", "Nusa Tenggara Timur"],
  ["Tari Yospan", "Papua"],
  ["Tari Maengket", "Sulawesi Utara"],
  ["Gending Sriwijaya", "Sumatera Selatan"],
];

const KONSEP: [string, string, string[]][] = [
  ["Wawasan Nusantara menekankan Indonesia sebagai …", "satu kesatuan wilayah, bangsa, dan negara", ["kumpulan daerah yang berdiri sendiri", "wilayah tanpa batas yang jelas", "negara federasi", "kesatuan budaya satu daerah"]],
  ["Bela negara bagi warga negara dapat diwujudkan dengan …", "menjaga persatuan dan menaati hukum yang berlaku", ["hanya menjadi anggota TNI", "mengabaikan aturan daerah", "menolak semua kebijakan pemerintah", "memisahkan diri dari masyarakat"]],
  ["Sikap integritas seorang ASN ditunjukkan dengan …", "menolak gratifikasi dan bekerja sesuai aturan", ["menerima hadiah dari pemohon layanan", "menggunakan jabatan untuk keluarga", "memalsukan laporan kegiatan", "mengutamakan kepentingan pribadi"]],
  ["Demokrasi Pancasila menekankan pengambilan keputusan melalui …", "musyawarah untuk mencapai mufakat", ["keputusan satu orang tanpa diskusi", "pemaksaan kehendak mayoritas", "kekuatan fisik", "pengabaian pendapat minoritas"]],
  ["Otonomi daerah bertujuan untuk …", "mempercepat pelayanan dan pembangunan sesuai kebutuhan daerah", ["memisahkan daerah dari NKRI", "menghapus peran pemerintah pusat", "membuat mata uang daerah", "menutup akses antar daerah"]],
  ["Hak asasi manusia yang tidak dapat dikurangi dalam keadaan apa pun antara lain …", "hak untuk hidup", ["hak memilih pekerjaan", "hak berlibur", "hak memiliki kendaraan", "hak membuka usaha"]],
  ["Gotong royong mencerminkan nilai Pancasila terutama sila …", "ketiga dan kelima", ["pertama saja", "kedua saja", "keempat saja", "tidak ada kaitannya"]],
  ["Toleransi antarumat beragama berarti …", "menghormati ibadah dan keyakinan orang lain", ["memaksakan keyakinan sendiri", "melarang rumah ibadah lain", "menghindari semua perbedaan", "menganggap agama sendiri paling benar di ruang publik"]],
  ["Cinta tanah air dapat ditunjukkan dengan …", "bangga menggunakan produk dan bahasa Indonesia", ["meremehkan budaya daerah", "menolak belajar sejarah bangsa", "mengutamakan produk asing selalu", "tidak peduli lingkungan"]],
  ["Persatuan Indonesia dapat terancam apabila masyarakat …", "menyebarkan ujaran kebencian berdasarkan SARA", ["menghormati perbedaan budaya", "menggunakan bahasa Indonesia", "ikut musyawarah warga", "membantu korban bencana"]],
  ["Negara hukum berarti …", "kekuasaan dijalankan berdasarkan hukum yang berlaku", ["penguasa bebas menentukan segalanya", "hukum hanya untuk rakyat kecil", "aturan dapat dilanggar pejabat", "tidak ada pengadilan"]],
  ["Kedaulatan rakyat berarti kekuasaan tertinggi berada di tangan …", "rakyat", ["Presiden", "DPR", "partai politik", "Mahkamah Konstitusi"]],
  ["Pancasila sebagai pandangan hidup bangsa berfungsi sebagai …", "pedoman sikap dan perilaku dalam kehidupan bermasyarakat", ["hiasan lambang negara saja", "pengganti semua peraturan", "slogan tanpa makna", "aturan khusus pejabat"]],
  ["Sikap anti korupsi sejak dini dapat dilakukan dengan …", "jujur dalam ujian dan tidak mencontek", ["menyuap petugas agar cepat dilayani", "memakai fasilitas kantor untuk pribadi", "memanipulasi absensi", "menerima titipan proyek"]],
  ["Keberagaman budaya Indonesia sebaiknya disikapi dengan …", "saling menghormati dan menjadikannya kekayaan bangsa", ["memaksakan satu budaya untuk semua", "merendahkan budaya daerah lain", "melarang bahasa daerah", "menghindari pergaulan antar daerah"]],
  ["Tujuan negara Indonesia tercantum dalam Pembukaan UUD 1945 alinea …", "keempat", ["pertama", "kedua", "ketiga", "kelima"]],
];

function twkExtra(paket: number): Raw[] {
  const base = paket - 2;
  const raws: Raw[] = [];
  // 5 soal Pancasila, tipe bergantian tiap paket
  SILA.forEach(([nomor, bunyi, lambang, contoh], i) => {
    const type = (base + i) % 4;
    if (type === 0) {
      raws.push([
        `Bunyi sila ${nomor.toLowerCase()} Pancasila adalah …`,
        options(bunyi, SILA.map((s) => s[1]), base + i), 0,
        `Sila ${nomor.toLowerCase()} Pancasila berbunyi “${bunyi}”.`,
      ]);
    } else if (type === 1) {
      raws.push([
        `Lambang sila ${nomor.toLowerCase()} Pancasila pada perisai Garuda adalah …`,
        options(lambang, SILA.map((s) => s[2]), base + i), 0,
        `Sila ${nomor.toLowerCase()} dilambangkan ${lambang.toLowerCase()}.`,
      ]);
    } else if (type === 2) {
      raws.push([
        `Contoh pengamalan sila ${nomor.toLowerCase()} Pancasila adalah …`,
        options(contoh, SILA.map((s) => s[3]), base + i), 0,
        `“${contoh}” merupakan pengamalan sila ${nomor.toLowerCase()} (${bunyi}).`,
      ]);
    } else {
      raws.push([
        `“${bunyi}” adalah bunyi sila … Pancasila.`,
        options(nomor, SILA.map((s) => s[0]), base + i), 0,
        `“${bunyi}” adalah sila ${nomor.toLowerCase()} Pancasila.`,
      ]);
    }
  });
  // 8 soal pasal UUD 1945
  for (let i = 0; i < 8; i++) {
    const [pasal, topik] = pick(PASAL, base * 8 + i);
    if ((base + i) % 2 === 0) {
      raws.push([
        `Ketentuan mengenai ${topik} diatur dalam UUD 1945 Pasal …`,
        options(pasal, PASAL.map((p) => p[0]), base * 8 + i), 0,
        `${topik[0]?.toUpperCase()}${topik.slice(1)} diatur dalam Pasal ${pasal} UUD 1945.`,
      ]);
    } else {
      raws.push([
        `Pasal ${pasal} UUD 1945 mengatur tentang …`,
        options(topik, PASAL.map((p) => p[1]), base * 8 + i), 0,
        `Pasal ${pasal} UUD 1945 mengatur ${topik}.`,
      ]);
    }
  }
  // 5 soal lembaga negara
  for (let i = 0; i < 5; i++) {
    const lembagaIndex = base * 5 + i;
    const [lembaga, fungsi] = pick(LEMBAGA, lembagaIndex);
    if ((lembagaIndex + Math.floor(lembagaIndex / LEMBAGA.length)) % 2 === 0) {
      raws.push([
        `Lembaga yang bertugas ${fungsi} adalah …`,
        options(lembaga, LEMBAGA.map((l) => l[0]), base * 5 + i), 0,
        `${lembaga} bertugas ${fungsi}.`,
      ]);
    } else {
      raws.push([
        `Tugas utama ${lembaga} adalah …`,
        options(fungsi, LEMBAGA.map((l) => l[1]), base * 5 + i), 0,
        `${lembaga} bertugas ${fungsi}.`,
      ]);
    }
  }
  // 5 soal sejarah & tokoh
  for (let i = 0; i < 5; i++) {
    if (i % 2 === 0) {
      const [peristiwa, waktu] = pick(SEJARAH, base * 3 + i);
      raws.push([
        `Peristiwa ${peristiwa} terjadi pada …`,
        options(waktu, SEJARAH.map((s) => s[1]), base * 3 + i), 0,
        `${peristiwa[0]?.toUpperCase()}${peristiwa.slice(1)} terjadi pada ${waktu}.`,
      ]);
    } else {
      const [tokoh, peran] = pick(TOKOH, base * 3 + i);
      raws.push([
        `${tokoh} dikenal sebagai …`,
        options(peran, TOKOH.map((t) => t[1]), base * 3 + i), 0,
        `${tokoh} adalah ${peran}.`,
      ]);
    }
  }
  // 4 soal budaya daerah
  for (let i = 0; i < 4; i++) {
    const [budaya, daerah] = pick(BUDAYA, base * 4 + i);
    raws.push([
      `${budaya} berasal dari daerah …`,
      options(daerah, BUDAYA.map((b) => b[1]), base * 4 + i), 0,
      `${budaya} berasal dari ${daerah}.`,
    ]);
  }
  // 3 soal konsep kebangsaan
  for (let i = 0; i < 3; i++) {
    const [stem, correct, distractors] = pick(KONSEP, base * 3 + i);
    raws.push([stem, [correct, ...distractors], 0, `Jawaban yang tepat: ${correct}.`]);
  }
  return raws;
}

// ------------------------------------------------------------------- TIU
const ANALOGI: [string, string, string, string, string[]][] = [
  ["Buku", "Penulis", "Lagu", "Pencipta lagu", ["Penyanyi", "Pendengar", "Radio", "Panggung"]],
  ["Dokter", "Pasien", "Guru", "Murid", ["Sekolah", "Buku", "Kepala sekolah", "Kelas"]],
  ["Api", "Panas", "Es", "Dingin", ["Air", "Putih", "Keras", "Cair"]],
  ["Kaki", "Berjalan", "Mata", "Melihat", ["Mendengar", "Berbicara", "Berpikir", "Menulis"]],
  ["Hujan", "Basah", "Matahari", "Terang", ["Panas sekali", "Siang", "Kering", "Silau"]],
  ["Benih", "Pohon", "Telur", "Ayam", ["Sarang", "Induk", "Kandang", "Bulu"]],
  ["Kunci", "Pintu", "Kata sandi", "Akun", ["Komputer", "Internet", "Layar", "Ponsel"]],
  ["Nelayan", "Laut", "Petani", "Sawah", ["Gunung", "Pasar", "Kota", "Hutan"]],
];
const SINONIM: [string, string, string[]][] = [
  ["Cermat", "Teliti", ["Ceroboh", "Cepat", "Lalai", "Kasar"]],
  ["Gigih", "Tekun", ["Malas", "Lelah", "Ragu", "Santai"]],
  ["Sederhana", "Tidak berlebihan", ["Mewah", "Rumit", "Mahal", "Megah"]],
  ["Tegas", "Jelas dan pasti", ["Ragu-ragu", "Lembut", "Lambat", "Samar"]],
  ["Berani", "Tidak takut", ["Pengecut", "Cemas", "Gemetar", "Mundur"]],
  ["Rajin", "Suka bekerja", ["Pemalas", "Bosan", "Lambat", "Acuh"]],
  ["Cerdas", "Pandai", ["Bodoh", "Lamban", "Pelupa", "Bingung"]],
  ["Jujur", "Tidak berbohong", ["Licik", "Curang", "Munafik", "Sombong"]],
];
const ANTONIM: [string, string, string[]][] = [
  ["Mudah", "Sulit", ["Ringan", "Cepat", "Sederhana", "Lancar"]],
  ["Tinggi", "Rendah", ["Besar", "Panjang", "Lebar", "Dalam"]],
  ["Cepat", "Lambat", ["Kencang", "Segera", "Gesit", "Lincah"]],
  ["Terang", "Gelap", ["Cerah", "Jelas", "Bersih", "Putih"]],
  ["Kuat", "Lemah", ["Kokoh", "Tegap", "Sehat", "Berani"]],
  ["Penuh", "Kosong", ["Padat", "Ramai", "Banyak", "Sesak"]],
  ["Awal", "Akhir", ["Mulai", "Pertama", "Pembuka", "Permulaan"]],
  ["Naik", "Turun", ["Mendaki", "Bertambah", "Melonjak", "Tumbuh"]],
];
const KELOMPOK: [string[], string][] = [
  [["Mangga", "Apel", "Jeruk", "Pisang"], "Wortel"],
  [["Kucing", "Anjing", "Kambing", "Sapi"], "Elang"],
  [["Merah", "Biru", "Hijau", "Kuning"], "Bulat"],
  [["Sepeda", "Motor", "Mobil", "Bus"], "Kapal selam"],
  [["Dokter", "Guru", "Polisi", "Petani"], "Pasien"],
  [["Senin", "Selasa", "Rabu", "Kamis"], "Januari"],
  [["Besi", "Tembaga", "Aluminium", "Emas"], "Kayu"],
  [["Jakarta", "Bandung", "Surabaya", "Medan"], "Jawa Barat"],
];

function tiuExtra(paket: number): Raw[] {
  const p = paket;
  const raws: Raw[] = [];
  const add = (stem: string, opts: string[], explanation: string) =>
    raws.push([stem, opts, 0, explanation]);

  // 1 deret aritmetika
  {
    const a = 3 + p * 2, d = 3 + p;
    const seq = [0, 1, 2, 3, 4].map((i) => a + i * d);
    const next = a + 5 * d;
    add(`Deret ${seq.join(", ")}, … Bilangan berikutnya adalah …`,
      numOptions(next, [d, -d, 2, -2]),
      `Selisih tetap ${d}, jadi berikutnya ${seq[4]} + ${d} = ${next}.`);
  }
  // 2 deret geometri
  {
    const a = p, r = 2;
    const seq = [0, 1, 2, 3].map((i) => a * r ** i);
    const next = a * r ** 4;
    add(`Deret ${seq.join(", ")}, … Bilangan berikutnya adalah …`,
      numOptions(next, [a * 4, -a * 4, a * 8, -a * 2]),
      `Setiap suku dikali ${r}, jadi berikutnya ${seq[3]} × ${r} = ${next}.`);
  }
  // 3 deret kuadrat
  {
    const start = p + 2;
    const seq = [0, 1, 2, 3].map((i) => (start + i) ** 2);
    const next = (start + 4) ** 2;
    add(`Deret ${seq.join(", ")}, … Bilangan berikutnya adalah …`,
      numOptions(next, [2 * start + 9, -(2 * start + 7), 10, -10]),
      `Deret kuadrat ${start}², ${start + 1}², … berikutnya ${start + 4}² = ${next}.`);
  }
  // 4 deret selisih bertingkat
  {
    const a = 2 + p;
    const diffs = [2, 4, 6, 8];
    const seq = [a];
    for (const d of diffs) seq.push((seq[seq.length - 1] as number) + d);
    const next = (seq[4] as number) + 10;
    add(`Deret ${seq.join(", ")}, … Bilangan berikutnya adalah …`,
      numOptions(next, [2, -2, 4, -4]),
      `Selisih bertambah 2 setiap langkah (2, 4, 6, 8, 10), jadi berikutnya ${seq[4]} + 10 = ${next}.`);
  }
  // 5 persen
  {
    const base = 200 + p * 50, pct = 10 + p * 5;
    const result = base + (base * pct) / 100;
    add(`Sebuah harga ${rp(base * 1000)} naik ${pct}%. Harga setelah kenaikan adalah …`,
      numOptions(result * 1000, [base * 100, -base * 100, 50000, -50000], rp),
      `Kenaikan = ${pct}% × ${rp(base * 1000)} = ${rp((base * pct * 10))}, harga baru ${rp(result * 1000)}.`);
  }
  // 6 diskon
  {
    const price = (100 + p * 20) * 1000, pct = 20;
    const pay = price * (1 - pct / 100);
    add(`Baju seharga ${rp(price)} mendapat diskon ${pct}%. Uang yang harus dibayar adalah …`,
      numOptions(pay, [10000, -10000, 20000, -20000], rp),
      `Bayar = 80% × ${rp(price)} = ${rp(pay)}.`);
  }
  // 7 perbandingan senilai
  {
    const a = 3 + p, priceEach = 4000 + p * 500, b = a + 4;
    add(`${a} buku harganya ${rp(a * priceEach)}. Harga ${b} buku yang sama adalah …`,
      numOptions(b * priceEach, [priceEach, -priceEach, 2 * priceEach, -2 * priceEach], rp),
      `Harga satu buku ${rp(priceEach)}, jadi ${b} buku = ${rp(b * priceEach)}.`);
  }
  // 8 pekerja berbalik nilai
  {
    const workers = 6 + p, days = 12, workers2 = workers + 6;
    const days2 = (workers * days) / workers2;
    add(`${workers} pekerja menyelesaikan pekerjaan dalam ${days} hari. Jika pekerja menjadi ${workers2} orang, pekerjaan selesai dalam … hari.`,
      numOptions(days2, [1, -1, 2, -2]),
      `Total beban ${workers} × ${days} = ${workers * days}; dibagi ${workers2} pekerja = ${days2} hari.`);
  }
  // 9 kecepatan
  {
    const speed = 40 + p * 5, hours = 3;
    add(`Sebuah mobil melaju ${speed} km/jam selama ${hours} jam. Jarak yang ditempuh adalah … km.`,
      numOptions(speed * hours, [speed, -speed, 10, -10]),
      `Jarak = kecepatan × waktu = ${speed} × ${hours} = ${speed * hours} km.`);
  }
  // 10 waktu tempuh
  {
    const speed = 50 + p * 10, hours = 2 + (p % 3);
    add(`Jarak dua kota ${speed * hours} km. Dengan kecepatan ${speed} km/jam, waktu tempuhnya adalah … jam.`,
      numOptions(hours, [1, -1, 2, -2]),
      `Waktu = jarak ÷ kecepatan = ${speed * hours} ÷ ${speed} = ${hours} jam.`);
  }
  // 11 rata-rata
  {
    const values = [70 + p, 75 + p, 80 + p, 85 + p];
    const avg = values.reduce((a, b) => a + b, 0) / values.length;
    add(`Nilai ulangan seorang siswa: ${values.join(", ")}. Rata-rata nilainya adalah …`,
      numOptions(avg, [2.5, -2.5, 5, -5]),
      `Jumlah ${values.reduce((a, b) => a + b, 0)} dibagi 4 = ${avg}.`);
  }
  // 12 median
  {
    const values = [5 + p, 7 + p, 9 + p, 11 + p, 13 + p];
    add(`Median dari data ${values.join(", ")} adalah …`,
      numOptions(values[2] as number, [2, -2, 4, -4]),
      `Data sudah urut, nilai tengahnya ${values[2]}.`);
  }
  // 13 FPB
  {
    const a = 12 + p * 6, b = 18 + p * 6;
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
    const result = gcd(a, b);
    add(`FPB dari ${a} dan ${b} adalah …`,
      numOptions(result, [result, -Math.max(1, result / 2), 2, -1]),
      `Pembagi bersama terbesar ${a} dan ${b} adalah ${result}.`);
  }
  // 14 KPK
  {
    const a = 4 + p, b = 6 + p * 2;
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
    const result = (a * b) / gcd(a, b);
    add(`KPK dari ${a} dan ${b} adalah …`,
      numOptions(result, [a, -b, a + b, -a]),
      `Kelipatan persekutuan terkecil ${a} dan ${b} adalah ${result}.`);
  }
  // 15 pecahan
  {
    const den = 4 + p;
    add(`Hasil dari 1/${den} + 2/${den} adalah …`,
      [`3/${den}`, `2/${den}`, `3/${den * 2}`, `1/${den}`, `4/${den}`],
      `Penyebut sama, pembilang dijumlahkan: (1+2)/${den} = 3/${den}.`);
  }
  // 16 persamaan linear
  {
    const x = 4 + p, coef = 3, constant = 5;
    add(`Jika ${coef}x + ${constant} = ${coef * x + constant}, nilai x adalah …`,
      numOptions(x, [1, -1, 2, -2]),
      `${coef}x = ${coef * x}, jadi x = ${x}.`);
  }
  // 17 umur
  {
    const child = 8 + p, diff = 24;
    add(`Umur ayah ${diff} tahun lebih tua dari anaknya. Jika umur anak ${child} tahun, umur ayah adalah … tahun.`,
      numOptions(child + diff, [2, -2, 4, -4]),
      `Umur ayah = ${child} + ${diff} = ${child + diff} tahun.`);
  }
  // 18 bunga sederhana
  {
    const principal = 1000000, pct = 5 + p;
    const interest = (principal * pct) / 100;
    add(`Tabungan ${rp(principal)} mendapat bunga ${pct}% per tahun. Bunga setelah 1 tahun adalah …`,
      numOptions(interest, [10000, -10000, 20000, -20000], rp),
      `Bunga = ${pct}% × ${rp(principal)} = ${rp(interest)}.`);
  }
  // 19 peluang
  {
    const red = 2 + p, blue = 3 + p, total = red + blue;
    add(`Dalam kantong ada ${red} kelereng merah dan ${blue} kelereng biru. Peluang mengambil kelereng merah adalah …`,
      [`${red}/${total}`, `${blue}/${total}`, `${red}/${blue}`, `1/${total}`, `${total}/${red}`],
      `Peluang = ${red} dari total ${total} kelereng = ${red}/${total}.`);
  }
  // 20 luas
  {
    const length = 10 + p, width = 6 + p;
    add(`Luas persegi panjang berukuran ${length} cm × ${width} cm adalah … cm².`,
      numOptions(length * width, [length, -width, 20, -20]),
      `Luas = panjang × lebar = ${length} × ${width} = ${length * width} cm².`);
  }
  // 21 keliling
  {
    const side = 8 + p * 2;
    add(`Keliling persegi dengan sisi ${side} cm adalah … cm.`,
      numOptions(side * 4, [side, -side, side * 2, -side * 2]),
      `Keliling persegi = 4 × sisi = 4 × ${side} = ${side * 4} cm.`);
  }
  // 22 volume balok
  {
    const a = 5 + p, b = 4, c = 3;
    add(`Volume balok berukuran ${a} cm × ${b} cm × ${c} cm adalah … cm³.`,
      numOptions(a * b * c, [a * b, -a * c, 24, -24]),
      `Volume = ${a} × ${b} × ${c} = ${a * b * c} cm³.`);
  }
  // 23 sudut segitiga
  {
    const a = 40 + p * 5, b = 60;
    const c = 180 - a - b;
    add(`Dua sudut segitiga besarnya ${a}° dan ${b}°. Sudut ketiga besarnya …°.`,
      numOptions(c, [10, -10, 20, -20]),
      `Jumlah sudut segitiga 180°, jadi sudut ketiga = 180 − ${a} − ${b} = ${c}°.`);
  }
  // 24 himpunan
  {
    const a = 15 + p, b = 12 + p, both = 5;
    add(`Di kelas, ${a} siswa suka matematika, ${b} suka bahasa, dan ${both} suka keduanya. Siswa yang suka matematika atau bahasa ada … orang.`,
      numOptions(a + b - both, [both, -both, 2, -2]),
      `Gabungan = ${a} + ${b} − ${both} = ${a + b - both} orang.`);
  }
  // 25 pangkat & akar
  {
    const n = 6 + p;
    add(`Hasil dari ${n}² − ${n} adalah …`,
      numOptions(n * n - n, [n, -n, 2 * n, -2 * n]),
      `${n}² = ${n * n}, dikurangi ${n} menjadi ${n * n - n}.`);
  }
  // 26 logika
  {
    const names = ["Andi", "Budi", "Citra", "Dewi", "Eko"];
    const name = pick(names, p);
    add(`Semua peserta tryout membawa kartu ujian. ${name} adalah peserta tryout. Kesimpulan yang benar adalah …`,
      [
        `${name} membawa kartu ujian`,
        `${name} tidak membawa kartu ujian`,
        `Semua yang membawa kartu ujian adalah ${name}`,
        `${name} mungkin membawa kartu ujian`,
        `Tidak dapat disimpulkan apa pun`,
      ],
      `Karena semua peserta membawa kartu dan ${name} peserta, ${name} membawa kartu ujian.`);
  }
  // 27 analogi
  {
    const [a, b, c, d, distractors] = pick(ANALOGI, p);
    add(`${a} : ${b} = ${c} : …`, [d, ...distractors],
      `Hubungan ${a}–${b} sama dengan ${c}–${d}.`);
  }
  // 28 sinonim
  {
    const [word, correct, distractors] = pick(SINONIM, p);
    add(`Sinonim kata “${word.toLowerCase()}” adalah …`, [correct, ...distractors],
      `“${word}” bersinonim dengan “${correct.toLowerCase()}”.`);
  }
  // 29 antonim
  {
    const [word, correct, distractors] = pick(ANTONIM, p);
    add(`Antonim kata “${word.toLowerCase()}” adalah …`, [correct, ...distractors],
      `Lawan kata “${word.toLowerCase()}” adalah “${correct.toLowerCase()}”.`);
  }
  // 30 kelompok kata
  {
    const [members, odd] = pick(KELOMPOK, p);
    add(`Kata yang tidak sekelompok dengan kata lainnya (${[...members, odd].join(", ")}) adalah …`,
      [odd, ...members],
      `${members.join(", ")} sekelompok; ${odd} berbeda kelompok.`);
  }
  // 31 kode huruf
  {
    const shift = p;
    const word = pick(["BUKU", "PENA", "MEJA", "KOTA", "DESA"], p);
    const coded = word.split("").map((ch) =>
      String.fromCharCode(((ch.charCodeAt(0) - 65 + shift) % 26) + 65),
    ).join("");
    const wrong = (s: number) => word.split("").map((ch) =>
      String.fromCharCode(((ch.charCodeAt(0) - 65 + s) % 26) + 65),
    ).join("");
    add(`Jika setiap huruf digeser ${shift} langkah ke depan dalam alfabet, kata ${word} menjadi …`,
      [coded, wrong(shift + 1), wrong(shift - 1), wrong(shift + 2), word],
      `Setiap huruf ${word} digeser ${shift} langkah menjadi ${coded}.`);
  }
  // 32 urutan logika
  {
    const names = ["Andi", "Budi", "Citra", "Dewi"];
    const first = pick(names, p);
    const others = names.filter((n) => n !== first);
    add(`${first} lebih tinggi dari ${others[0]}. ${others[0]} lebih tinggi dari ${others[1]}. ${others[1]} lebih tinggi dari ${others[2]}. Yang paling tinggi adalah …`,
      [first, ...others, "Tidak dapat ditentukan"],
      `Urutan dari paling tinggi: ${first}, ${others.join(", ")}.`);
  }
  // 33 belanja
  {
    const qty = 2 + p, price = 7500, pay = 100000;
    const total = qty * price;
    add(`Sinta membeli ${qty} pulpen seharga ${rp(price)} per buah dan membayar dengan ${rp(pay)}. Kembaliannya adalah …`,
      numOptions(pay - total, [price, -price, 5000, -5000], rp),
      `Total belanja ${qty} × ${rp(price)} = ${rp(total)}; kembalian ${rp(pay)} − ${rp(total)} = ${rp(pay - total)}.`);
  }
  // 34 bilangan
  {
    const n = 20 + p * 4;
    add(`Bilangan genap tepat setelah ${n} adalah …`,
      numOptions(n + 2, [1, -1, 4, -2]),
      `Bilangan genap berikutnya setelah ${n} adalah ${n + 2}.`);
  }
  // 35 perbandingan umur/rasio
  {
    const ratioA = 2, ratioB = 3, total = (ratioA + ratioB) * (6 + p);
    const partA = (total * ratioA) / (ratioA + ratioB);
    add(`Perbandingan uang Ani dan Budi adalah ${ratioA} : ${ratioB}. Jumlah uang mereka ${rp(total * 1000)}. Uang Ani adalah …`,
      numOptions(partA * 1000, [10000, -10000, 20000, -20000], rp),
      `Uang Ani = ${ratioA}/${ratioA + ratioB} × ${rp(total * 1000)} = ${rp(partA * 1000)}.`);
  }
  return raws;
}

// ------------------------------------------------------------------- TKP
type TkpCore = [string, string]; // [situasi, tindakan terbaik]
const TKP_CORES: Record<string, TkpCore[]> = {
  pelayanan: [
    ["Seorang warga datang dengan berkas tidak lengkap dan tampak kebingungan", "Menjelaskan kekurangan berkas dengan ramah dan memberi daftar periksa agar ia dapat melengkapinya"],
    ["Antrean layanan sangat panjang dan beberapa warga mulai mengeluh", "Mengatur antrean, memberi informasi perkiraan waktu, dan memprioritaskan warga lanjut usia serta disabilitas"],
    ["Warga marah karena layanannya terlambat diproses", "Mendengarkan keluhannya, meminta maaf, lalu mengecek status proses dan memberi kepastian tindak lanjut"],
    ["Seorang warga tidak memahami formulir yang harus diisi", "Membantu menjelaskan isi formulir tanpa mengisikan data pribadinya secara sembarangan"],
    ["Sistem layanan daring sedang gangguan saat banyak warga membutuhkan layanan", "Mengumumkan gangguan, memberi alternatif layanan manual, dan mencatat permohonan agar tetap diproses"],
    ["Warga meminta diprioritaskan karena mengenal pejabat", "Menjelaskan bahwa layanan mengikuti urutan dan aturan yang sama untuk semua warga"],
    ["Seorang ibu membawa anak kecil dan kesulitan mengantre lama", "Menawarkan tempat duduk dan mengarahkan ke jalur prioritas bila tersedia"],
    ["Warga salah membawa dokumen dan harus kembali lagi", "Memberi tahu dokumen yang benar secara tertulis agar kunjungan berikutnya tidak terulang"],
  ],
  jejaring: [
    ["Rekan satu tim belum memahami tugas bersama yang mendesak", "Menjelaskan pembagian tugas dan menawarkan bantuan agar pekerjaan selesai tepat waktu"],
    ["Terjadi perbedaan pendapat dalam rapat tim", "Mendengarkan semua pendapat lalu mencari titik temu berdasarkan data dan tujuan bersama"],
    ["Unit lain terlambat mengirim data yang dibutuhkan tim Anda", "Menghubungi unit tersebut secara sopan, menanyakan kendala, dan menyepakati waktu pengiriman"],
    ["Anggota tim baru kesulitan beradaptasi dengan pekerjaan", "Mendampinginya, memperkenalkan alur kerja, dan memberi kesempatan bertanya"],
    ["Atasan memberi tugas tambahan saat pekerjaan Anda sedang penuh", "Menyampaikan beban kerja saat ini dan meminta prioritas agar semua tugas terkelola"],
    ["Rekan kerja melakukan kesalahan yang memengaruhi hasil tim", "Membahas kesalahan secara pribadi dan membantu memperbaikinya tanpa mempermalukannya"],
    ["Dua rekan berselisih dan mengganggu suasana kerja", "Menjadi penengah secara netral dan mengajak keduanya fokus pada penyelesaian masalah"],
    ["Tim harus bekerja sama dengan instansi lain untuk sebuah program", "Membangun komunikasi yang jelas mengenai peran, jadwal, dan penanggung jawab masing-masing"],
  ],
  sosial: [
    ["Rekan kerja berbeda agama sedang menjalankan ibadah", "Menghormati waktu ibadahnya dan menyesuaikan jadwal rapat bila memungkinkan"],
    ["Di lingkungan kerja terdapat rekan dari berbagai daerah dan budaya", "Menghargai perbedaan dan tidak menjadikan asal daerah sebagai bahan candaan"],
    ["Tetangga kantor mengadakan kegiatan budaya yang berbeda dengan kebiasaan Anda", "Menghormati kegiatan tersebut dan menjaga ketertiban bersama"],
    ["Seorang rekan menyampaikan pendapat dengan logat daerah yang kental", "Mendengarkan isi pendapatnya tanpa mengejek cara bicaranya"],
    ["Masyarakat sekitar kantor mengeluhkan kebisingan kegiatan Anda", "Menindaklanjuti keluhan dan mengatur kegiatan agar tidak mengganggu warga"],
    ["Anda melihat ujaran kebencian terhadap kelompok tertentu di grup percakapan", "Menegur dengan sopan, tidak ikut menyebarkan, dan melaporkan bila melanggar aturan"],
    ["Rekan kerja merayakan hari besar keagamaannya", "Mengucapkan selamat dan menghormati perayaannya"],
    ["Warga dari latar belakang berbeda membutuhkan bantuan yang sama", "Memberikan bantuan secara adil tanpa membeda-bedakan latar belakang"],
  ],
  tik: [
    ["Anda menerima pesan berantai berisi informasi yang belum jelas kebenarannya", "Memeriksa sumber resmi terlebih dahulu dan tidak meneruskan pesan sebelum terverifikasi"],
    ["Data pekerjaan penting tersimpan hanya di satu komputer", "Membuat cadangan data secara berkala di tempat penyimpanan yang aman"],
    ["Anda diminta membagikan kata sandi akun kantor kepada rekan", "Menolak membagikan kata sandi dan menyarankan rekan memakai akunnya sendiri"],
    ["Aplikasi layanan baru mulai digunakan di kantor", "Mempelajari cara penggunaannya dan membantu rekan yang kesulitan"],
    ["Anda menemukan tautan mencurigakan di email kantor", "Tidak mengklik tautan dan melaporkannya kepada pengelola teknologi informasi"],
    ["Dokumen digital harus dikirim ke banyak pihak", "Memastikan dokumen benar, memakai format yang tepat, dan menjaga kerahasiaan data"],
    ["Rapat daring terganggu karena koneksi internet tidak stabil", "Menyiapkan bahan rapat dalam bentuk dokumen dan menyepakati tindak lanjut tertulis"],
    ["Data pribadi warga tersimpan dalam berkas layanan", "Menjaga kerahasiaan data dan hanya menggunakannya untuk keperluan layanan"],
  ],
  profesional: [
    ["Anda melakukan kesalahan dalam laporan yang sudah dikirim", "Segera mengakui kesalahan, memperbaikinya, dan menyampaikan laporan revisi"],
    ["Tenggat pekerjaan sangat dekat dan tugas masih banyak", "Menyusun prioritas, fokus pada yang paling mendesak, dan mengomunikasikan progres kepada atasan"],
    ["Anda belum menguasai keterampilan yang dibutuhkan pekerjaan baru", "Belajar secara mandiri dan mengikuti pelatihan yang relevan"],
    ["Hasil evaluasi menunjukkan kinerja Anda perlu ditingkatkan", "Menerima masukan, membuat rencana perbaikan, dan memantau kemajuannya"],
    ["Pekerjaan Anda selesai lebih cepat dari jadwal", "Memeriksa kembali hasil kerja dan membantu pekerjaan tim lain yang membutuhkan"],
    ["Anda merasa lelah dan konsentrasi menurun saat bekerja", "Mengambil jeda singkat lalu kembali bekerja dengan fokus"],
    ["Atasan meminta laporan mendadak di luar rencana", "Menyesuaikan prioritas dan menyelesaikan laporan sesuai kebutuhan atasan"],
    ["Anda menemukan cara kerja yang lebih efisien", "Mengusulkan cara tersebut kepada tim dengan penjelasan manfaatnya"],
  ],
  integritas: [
    ["Pemohon layanan menawarkan uang agar urusannya dipercepat", "Menolak dengan sopan dan memproses layanan sesuai prosedur"],
    ["Rekan kerja mengajak memanipulasi data laporan", "Menolak ajakan tersebut dan menyarankan data dilaporkan apa adanya"],
    ["Anda melihat dugaan pungutan liar di unit kerja", "Melaporkan dugaan tersebut melalui saluran pengaduan resmi"],
    ["Kerabat meminta bantuan agar diterima bekerja tanpa seleksi", "Menjelaskan bahwa penerimaan harus melalui seleksi yang adil dan transparan"],
    ["Anda ditawari hadiah mahal oleh rekanan setelah proyek selesai", "Menolak hadiah yang berkaitan dengan jabatan sesuai aturan gratifikasi"],
    ["Seseorang menyebarkan paham yang mengancam persatuan bangsa", "Tidak ikut menyebarkan dan melaporkan kepada pihak berwenang bila membahayakan"],
    ["Anda menemukan dokumen rahasia negara tercecer", "Mengamankan dokumen dan menyerahkannya kepada pejabat yang berwenang"],
    ["Rekan kerja mengajak membolos dengan alasan palsu", "Menolak dan tetap masuk kerja sesuai ketentuan"],
  ],
};

const TKP_LESSER: Record<string, [string, string, string, string]> = {
  pelayanan: [
    "Membantu sebisa saya, lalu meneruskan ke petugas terkait bila belum selesai",
    "Menunggu arahan atasan sebelum bertindak",
    "Menunda sampai antrean sepi karena bukan tugas utama saya",
    "Menolak membantu karena merepotkan",
  ],
  jejaring: [
    "Membantu sebatas kemampuan saya dan mengoordinasikan sisanya dengan tim",
    "Menunggu orang lain yang mengambil inisiatif",
    "Fokus pada pekerjaan sendiri saja",
    "Mengabaikan masalah tim karena bukan urusan saya",
  ],
  sosial: [
    "Menghormati perbedaan tersebut sebisa saya",
    "Bersikap netral dan tidak ikut campur",
    "Menghindari orang yang berbeda kebiasaan dengan saya",
    "Mengejek perbedaan tersebut bersama rekan lain",
  ],
  tik: [
    "Berhati-hati dan bertanya kepada rekan yang lebih paham teknologi",
    "Menunggu petugas teknologi informasi menangani semuanya",
    "Mengabaikan masalah teknologi tersebut",
    "Menggunakan cara pintas yang berisiko bagi keamanan data",
  ],
  profesional: [
    "Berusaha menyelesaikan sebaik mungkin dan meminta masukan rekan",
    "Menunggu arahan atasan untuk setiap langkah",
    "Menunda pekerjaan sampai suasana hati membaik",
    "Menyalahkan keadaan dan tidak berusaha memperbaiki",
  ],
  integritas: [
    "Menolak secara halus tanpa melaporkan kejadian tersebut",
    "Diam saja agar tidak menimbulkan masalah",
    "Mengikuti ajakan tersebut bila tidak ada yang tahu",
    "Memanfaatkan kesempatan tersebut untuk keuntungan pribadi",
  ],
};

const TKP_CONTEXTS = [
  "Di tempat kerja Anda, ",
  "Saat menjalankan tugas, ",
  "Dalam kegiatan pelayanan dan pekerjaan sehari-hari, ",
  "Ketika bertugas bersama tim, ",
];

function tkpExtra(paket: number): RawTkp[] {
  const base = paket - 2;
  const aspects = Object.keys(TKP_CORES);
  const raws: RawTkp[] = [];
  for (let i = 0; i < 45; i++) {
    const globalIndex = base * 45 + i;
    const coreIndex = globalIndex % 48;
    const aspect = aspects[Math.floor(coreIndex / 8)] as string;
    const cores = TKP_CORES[aspect] as TkpCore[];
    const [situation, best] = cores[coreIndex % 8] as TkpCore;
    const context = pick(TKP_CONTEXTS, Math.floor(globalIndex / 48));
    const stem = `${context}${situation.charAt(0).toLowerCase()}${situation.slice(1)}. Sikap Anda adalah …`;
    const lesser = TKP_LESSER[aspect] as [string, string, string, string];
    raws.push([
      stem,
      [
        [best, 5],
        [lesser[0], 4],
        [lesser[1], 3],
        [lesser[2], 2],
        [lesser[3], 1],
      ],
      `Sikap terbaik adalah ${best.charAt(0).toLowerCase()}${best.slice(1)}.`,
    ]);
  }
  return raws;
}

export function cpnsExtraRaws(paket: number): { twk: Raw[]; tiu: Raw[]; tkp: RawTkp[] } {
  return { twk: twkExtra(paket), tiu: tiuExtra(paket), tkp: tkpExtra(paket) };
}
