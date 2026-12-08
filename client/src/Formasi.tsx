import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  ExternalLink,
  Landmark,
  Search,
  ShieldCheck,
  TriangleAlert,
  Users,
  Wallet,
} from "lucide-react";

// Data formasi CPNS 2026 dari riset 8 Desember 2026 (SSCASN/BKN dan
// pengumuman resmi instansi). Angka per instansi: daftar SSCASN per
// 2–4 Desember 2026. Kemenpora belum merilis rincian per 4 Desember 2026,
// jadi tidak ditampilkan angkanya.

type Level = "SMA/SMK" | "D-III" | "S-1/D-IV" | "S-2/S-3";

type Instansi = {
  name: string;
  quota: number | null;
  highlight: string;
  qualification: string;
  levels: Level[];
  announcement?: string;
  portal?: string;
};

const INSTANSI: Instansi[] = [
  {
    name: "Kementerian Kehutanan",
    quota: 70000,
    highlight:
      "Polisi Kehutanan 60.000 (SLTA 21.000, D-III 18.000, S-1 21.000); Manggala Agni 5.465; Penyuluh Kehutanan 1.147; Pengendali Ekosistem Hutan 1.136; Pelatih & Perawat Satwa Liar 1.000.",
    qualification:
      "SMK/SLTA 26.671, D-III 20.290, S-1/D-IV 22.526, S-2 513. SLTA nilai min. 7,00; D-III/S-1 IPK min. 3,00; S-2 min. 3,25. Tinggi Polhut/Manggala Agni min. 165 cm (pria) / 160 cm (wanita).",
    levels: ["SMA/SMK", "D-III", "S-1/D-IV", "S-2/S-3"],
    announcement: "PG.2/MENHUT-SETJEN/ROSDM/PEG.02/11/2026",
    portal: "casn.kehutanan.go.id",
  },
  {
    name: "Kementerian Kesehatan",
    quota: 12612,
    highlight:
      "Dokter umum 4.325; dokter gigi 4.161; dokter spesialis ±2.340; radiografer 1.329. Sebanyak 9.340 formasi ditempatkan di puskesmas.",
    qualification:
      "D-III s.d. dokter spesialis; wajib STR. Usia 18–35 tahun (spesialis/dokter pendidik klinis s.d. 40 tahun). Pendaftaran Kemenkes 30 Nov – 21 Des 2026.",
    levels: ["D-III", "S-1/D-IV", "S-2/S-3"],
    announcement: "KP.01.02/A/19423/2026",
  },
  {
    name: "Kementerian Imigrasi dan Pemasyarakatan",
    quota: 10629,
    highlight:
      "Termasuk Pengaman Pemasyarakatan & Pemeriksa Keimigrasian (formasi SMA 3.627).",
    qualification:
      "Ada formasi SMA. Rincian jabatan lengkap ada di PDF pengumuman resmi instansi / menu Formasi SSCASN.",
    levels: ["SMA/SMK"],
    announcement: "SDM/SA.02.01/19/2026",
  },
  {
    name: "Kemendiktisaintek",
    quota: 10456,
    highlight:
      "Dosen 8.291; non-dosen 1.618; pelaksana 113; SMA Unggul Garuda Baru 434.",
    qualification:
      "D-III s.d. S-3/spesialis; tidak ada SMA kecuali 434 formasi SMA Unggul Garuda Baru. Pendaftaran 5 – 21 Des 2026.",
    levels: ["SMA/SMK", "D-III", "S-1/D-IV", "S-2/S-3"],
    announcement: "4471/DST/A3/KP.01.00/2026",
  },
  {
    name: "Badan Pusat Statistik (BPS)",
    quota: 7285,
    highlight: "Formasi statistik & data pembangunan. SKB hanya CAT.",
    qualification: "D-IV/S-1; tidak ada SMA.",
    levels: ["S-1/D-IV"],
    announcement: "B-2/02000/KP.100/2026",
  },
  {
    name: "Kementerian Agama",
    quota: 5840,
    highlight:
      "Dosen Asisten Ahli 5.132; Dosen Lektor 708 (semua dosen PT keagamaan negeri).",
    qualification:
      "S-2/S-3 saja; tidak ada SMA. Usia maks. 35 tahun (S-2), 40 tahun (S-3). Jenis formasi: umum, disabilitas, Papua.",
    levels: ["S-2/S-3"],
    announcement: "1/SJ/KP.00.1/Peng/11/2026",
  },
  {
    name: "Mahkamah Agung",
    quota: 4430,
    highlight:
      "Petugas Pengamanan Persidangan (SLTA) 906 — formasi SLTA terbesar di instansi ini.",
    qualification: "Ada formasi SLTA.",
    levels: ["SMA/SMK"],
    announcement: "34/SEK/PENG.KP1.1.2/XI/2026",
    portal: "rekrutmen.mahkamahagung.go.id",
  },
  {
    name: "Kemendikdasmen",
    quota: 3187,
    highlight: "Termasuk jabatan fungsional guru (wajib sertifikat pendidik).",
    qualification: "S-1/D-IV & D-III; tidak ada SMA.",
    levels: ["D-III", "S-1/D-IV"],
    announcement: "26289/B/MDM.A/KP.01.01/2026",
  },
  {
    name: "Kementerian Pertanian",
    quota: 2364,
    highlight:
      "169 unit kerja; ada jabatan guru & tenaga kesehatan (wajib STR).",
    qualification:
      "Ada SLTA (nilai ijazah min. 7,50). IPK min. 3,00 (S-2 min. 3,25).",
    levels: ["SMA/SMK", "S-1/D-IV", "S-2/S-3"],
    announcement: "B-3728/KP.110/A2/11/2026",
    portal: "casn.pertanian.go.id",
  },
  {
    name: "Kementerian Kelautan dan Perikanan",
    quota: 2132,
    highlight:
      "Penata Kelola Kelautan & Perikanan; Penyuluh Perikanan; Analis Pengusahaan Jasa Kelautan; Inspektur Mutu Hasil Perikanan.",
    qualification: "Ada SLTA 100 (93 awak kapal + 7 Asisten Pengawas Perikanan).",
    levels: ["SMA/SMK"],
    announcement: "B.1389/SJ/KP.310/XI/2026",
    portal: "sdmao.kkp.go.id",
  },
  {
    name: "BPKP",
    quota: 2007,
    highlight: "Audit internal pemerintah, 10 jabatan.",
    qualification: "Min. D-III; tidak ada SLTA.",
    levels: ["D-III", "S-1/D-IV"],
    announcement: "KP.00.01/PENG-2/SU/02/2026",
    portal: "bpkp.go.id",
  },
  {
    name: "Kementerian Keuangan",
    quota: 1915,
    highlight: "Bea & Cukai 898; Pajak 599.",
    qualification:
      "Ada SMA 785 (sebagian besar Bea Cukai). S-1/D-IV maks. 28 th, D-III maks. 25 th, SLTA maks. 22 th; IPK min. 3,00; SLTA nilai min. 7,00.",
    levels: ["SMA/SMK", "D-III", "S-1/D-IV"],
    announcement: "PENG-1/PANREK/2026",
  },
  {
    name: "Kejaksaan RI",
    quota: 1660,
    highlight:
      "Jaksa Ahli Pertama 600 (S-1 Hukum); Pranata Komputer Terampil D-III 520; Sandiman Ahli Pertama 260; tenaga kesehatan 280.",
    qualification:
      "Tidak ada SMA. Jaksa: usia maks. 24 th, belum menikah, IPK min. 3,00; tinggi min. 160 cm (pria) / 155 cm (wanita); sertifikat bahasa Inggris.",
    levels: ["D-III", "S-1/D-IV"],
    announcement: "PENG-1/C/Cp.2/11/2026",
    portal: "rekrutmen.kejaksaan.go.id",
  },
  {
    name: "Badan Gizi Nasional",
    quota: 1618,
    highlight:
      "Penelaah Teknis Kebijakan terbanyak; 509 rincian jabatan/unit kerja.",
    qualification:
      "S-1/D-IV; tidak ada SMA. IPK min. 3,00 (2,75 untuk disabilitas & Papua). 1.563 umum, 33 disabilitas, 16 cum laude, 6 Papua.",
    levels: ["S-1/D-IV"],
    announcement: "001/PANSELNAS.BGN/XI/2026",
    portal: "bgn.go.id",
  },
  {
    name: "Kementerian Hukum",
    quota: 1297,
    highlight:
      "Pengolah Data & Informasi D-III 200; Pranata Komputer 200; Pengadministrasi Perkantoran (SLTA) 180.",
    qualification:
      "Ada SLTA 180. Usia: SLTA maks. 28, D-III 30, S-1/D-IV/S-2 35; IPK min. 2,75.",
    levels: ["SMA/SMK", "D-III", "S-1/D-IV", "S-2/S-3"],
    announcement: "SEK.2-KP.02.01-326",
    portal: "casn.kemenkum.go.id",
  },
  {
    name: "Kemendukbangga / BKKBN",
    quota: 1049,
    highlight: "Formasi pembangunan keluarga & kependudukan.",
    qualification: "D-III & D-IV/S-1; tidak ada SMA.",
    levels: ["D-III", "S-1/D-IV"],
    announcement: "7608/KP.02.02/B4/2026",
  },
  {
    name: "Kementerian HAM",
    quota: 1000,
    highlight: "895 formasi umum, 105 khusus (cum laude, disabilitas, Papua).",
    qualification: "Ada SLTA 267.",
    levels: ["SMA/SMK"],
    announcement: "SEK-1143.KP.02.01/2026",
    portal: "kemenham.go.id",
  },
  {
    name: "Kementerian Koperasi",
    quota: 986,
    highlight: "Termasuk Pengawas Koperasi.",
    qualification: "D-III & S-1; tidak ada SMA.",
    levels: ["D-III", "S-1/D-IV"],
    announcement: "12/Pum/SM.KOP/2026",
  },
  {
    name: "Badan Pemeriksa Keuangan",
    quota: 952,
    highlight: "Pemeriksa; Pranata Komputer, dan jabatan lainnya.",
    qualification: "S-1 & D-III; tidak ada SMA. 920 umum, 32 khusus.",
    levels: ["D-III", "S-1/D-IV"],
    announcement: "01/B/S.Peng/SETJEN/KPG.02.01/11/2026",
    portal: "rekrutmen-asn.bpk.go.id",
  },
  {
    name: "Polri (PNS Polri)",
    quota: 750,
    highlight: "Pegawai negeri sipil di lingkungan Polri.",
    qualification: "D-III s.d. S-3 & profesi; tidak ada SMA.",
    levels: ["D-III", "S-1/D-IV", "S-2/S-3"],
    announcement: "Peng/33/XI/KEP./2026",
  },
  {
    name: "Badan Intelijen Negara (BIN)",
    quota: 300,
    highlight: "Rincian jabatan ada di lampiran pengumuman resmi BIN.",
    qualification: "Ada SMA 58.",
    levels: ["SMA/SMK"],
  },
  {
    name: "Kementerian Luar Negeri",
    quota: 285,
    highlight:
      "Diplomat Ahli Pertama 120; Pranata Informasi Diplomatik 40; Penata Kanselerai 40; Pengolah Data & Informasi 25.",
    qualification:
      "S-1 & D-III; tidak ada SMA. Diplomat IPK min. 2,80; wajib TOEFL; bersedia ditempatkan di seluruh perwakilan RI. 273 umum, 6 Papua, 6 disabilitas.",
    levels: ["D-III", "S-1/D-IV"],
    announcement: "PENGUMUMAN/00006/KP/11/2026/03",
    portal: "e-casn.kemlu.go.id",
  },
  {
    name: "Badan Siber dan Sandi Negara (BSSN)",
    quota: 200,
    highlight:
      "Semua Pengadministrasi Perkantoran. Penempatan Jakarta, Depok, Bogor, Yogyakarta, Batam.",
    qualification:
      "SMA/MA IPA atau SMK tertentu (komputer, elektronika, informatika, audio video, dsb.); Kurikulum Merdeka boleh semua jurusan SMA/MA. 196 umum, 4 disabilitas.",
    levels: ["SMA/SMK"],
    announcement: "PENG.102/BSSN/SU/KP.02.01/11/2026 (versi revisi)",
    portal: "bssn.go.id",
  },
  {
    name: "Kementerian Pemuda dan Olahraga",
    quota: null,
    highlight:
      "Termasuk 24 instansi dalam jadwal BKN, tetapi formasinya belum tampil di SSCASN dan PDF pengumumannya belum terbit per 4 Desember 2026.",
    qualification: "Belum diumumkan — cek berkala di SSCASN.",
    levels: [],
  },
];

const JADWAL: { label: string; date: string }[] = [
  { label: "Pengumuman seleksi", date: "25 November – 9 Desember 2026" },
  { label: "Pendaftaran (SSCASN)", date: "27 November – 21 Desember 2026" },
  { label: "Seleksi administrasi", date: "27 November 2026 – 4 Januari 2027" },
  { label: "Pengumuman hasil administrasi", date: "5 – 8 Januari 2027" },
  {
    label: "Masa sanggah",
    date: "9 – 11 Januari 2027 (jawab sanggah 9 – 13 Januari 2027)",
  },
  { label: "SKD (CAT BKN)", date: "2 – 21 Februari 2027" },
  { label: "Pengumuman hasil SKD", date: "1 – 7 Maret 2027" },
  { label: "SKB (CAT)", date: "30 Maret – 6 April 2027" },
  { label: "Pengumuman kelulusan akhir", date: "15 – 20 April 2027" },
  {
    label: "Pengisian DRH untuk penetapan NIP",
    date: "3 – 17 Mei 2027 (rangkaian sampai 22 Mei 2027; target selesai 1 Juni 2027)",
  },
];

const BIDANG_PHTC: { label: string; quota: number }[] = [
  { label: "Kehutanan", quota: 70000 },
  { label: "Dosen & tenaga teknis kependidikan tinggi", quota: 26614 },
  { label: "Tenaga kesehatan", quota: 13362 },
  { label: "Guru & tenaga kependidikan", quota: 3621 },
  { label: "Audit internal pemerintah", quota: 2007 },
  { label: "Pelayanan pemenuhan gizi", quota: 1618 },
  { label: "Pengawas koperasi", quota: 986 },
];

const BIDANG_PRIORITAS: { label: string; quota: number }[] = [
  { label: "Hukum, HAM, peradilan & pemasyarakatan", quota: 19016 },
  { label: "Statistik & data pembangunan", quota: 7285 },
  { label: "Swasembada pangan & ekonomi biru", quota: 4496 },
  { label: "Penerimaan & pengawasan keuangan", quota: 2867 },
  { label: "Pembangunan generasi unggul nasional", quota: 1395 },
  { label: "Keamanan, siber & diplomasi", quota: 785 },
];

const LEVELS: ("Semua" | Level)[] = [
  "Semua",
  "SMA/SMK",
  "D-III",
  "S-1/D-IV",
  "S-2/S-3",
];

const fmtNum = (n: number) => n.toLocaleString("id-ID");

function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);
  const deadline = new Date("2026-12-21T23:59:59+07:00").getTime();
  const diff = deadline - now;
  if (diff <= 0) return null;
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  return { days, hours };
}

export function FormasiView(props: { onGoTryout: () => void; onGoSkb?: () => void }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("Semua");
  const countdown = useCountdown();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INSTANSI.filter((inst) => {
      if (level !== "Semua" && !inst.levels.includes(level)) return false;
      if (!q) return true;
      return `${inst.name} ${inst.highlight} ${inst.qualification}`
        .toLowerCase()
        .includes(q);
    });
  }, [query, level]);

  return (
    <div className="pt-4">
      <h1 className="flex items-center gap-2 text-2xl font-extrabold">
        <Briefcase size={26} className="text-[#1d6ff2]" /> Formasi CPNS 2026
      </h1>
      <p className="mt-1 text-sm font-semibold text-[var(--dim)]">
        Data diperbarui 8 Desember 2026, bersumber dari SSCASN/BKN dan
        pengumuman resmi instansi.
      </p>

      {/* Banner status */}
      <section
        aria-label="Status pendaftaran CPNS 2026"
        className="mt-4 rounded-3xl bg-[#1d6ff2] p-5 text-white shadow-soft"
      >
        <p className="text-xs font-extrabold uppercase tracking-wider text-blue-100">
          {countdown ? "Pendaftaran dibuka" : "Pendaftaran CPNS 2026"}
        </p>
        <p className="mt-1 text-xl font-extrabold leading-snug sm:text-2xl">
          27 November s.d. 21 Desember 2026
        </p>
        <p className="mt-1 text-sm font-semibold text-blue-100">
          {countdown
            ? `Tersisa ${countdown.days} hari ${countdown.hours} jam lagi. Daftar hanya lewat portal resmi SSCASN — gratis, tanpa pungutan biaya.`
            : "Periode pendaftaran 27 November – 21 Desember 2026. Cek status terbaru hanya lewat portal resmi SSCASN."}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="https://sscasn.bkn.go.id/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white px-5 text-sm font-extrabold text-[#1d6ff2]"
          >
            Daftar di SSCASN <ExternalLink size={15} />
          </a>
          <a
            href="https://sscasn.bkn.go.id/daftar-formasi"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/60 px-5 text-sm font-extrabold text-white"
          >
            Lihat Daftar Formasi <ExternalLink size={15} />
          </a>
        </div>
      </section>

      {/* Ringkasan */}
      <section
        aria-label="Ringkasan formasi CPNS 2026"
        className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4"
      >
        {[
          {
            label: "Total formasi CPNS",
            value: "154.052",
            sub: "dari total kebutuhan ASN 167.113 orang",
            icon: Briefcase,
          },
          {
            label: "Instansi pusat",
            value: "24",
            sub: "23 sudah merilis rincian, 1 belum",
            icon: Landmark,
          },
          {
            label: "Formasi pemda",
            value: "0",
            sub: "tahun ini hanya instansi pusat",
            icon: Users,
          },
          {
            label: "Biaya pendaftaran",
            value: "Gratis",
            sub: "waspada calo & janji kelulusan",
            icon: Wallet,
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-soft"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-extrabold text-[var(--dim)]">
                {card.label}
              </p>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--amber-soft)] text-[#1d6ff2]">
                <card.icon size={18} />
              </span>
            </div>
            <p className="tnum mt-1 text-3xl font-extrabold leading-none">
              {card.value}
            </p>
            <p className="mt-1.5 text-xs font-semibold text-[var(--dim)]">
              {card.sub}
            </p>
          </div>
        ))}
      </section>

      <div className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft">
        <p className="flex items-center gap-2 font-extrabold">
          <ShieldCheck size={18} className="text-[#1d6ff2]" /> Yang perlu kamu
          tahu
        </p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--dim)]">
          <li>
            <b className="text-[var(--text)]">Hanya instansi pusat</b> — tidak
            ada formasi pemerintah daerah untuk CPNS 2026. MenPANRB Rini
            Widyantini (25 November 2026): “Daerah belum ada, ini memang
            dibuka untuk Program Hasil Terbaik Cepat Bapak Presiden … Ini
            untuk di pusat dulu semuanya.”
          </li>
          <li>
            Syarat umum: WNI, usia 18–35 tahun (batas berbeda per
            instansi/jabatan), 1 pelamar hanya boleh memilih 1 instansi dan 1
            jabatan.
          </li>
          <li>
            Dokumen disederhanakan: tidak wajib unggah ijazah (cukup transkrip
            nilai), tidak perlu pas foto terpisah, surat lamaran + surat
            pernyataan digabung jadi satu dokumen, meterai boleh
            fisik/elektronik, tanda tangan boleh basah/digital.
          </li>
          <li>
            Passing grade SKD formasi umum: <b className="text-[var(--text)]">TWK 65 · TIU 80 · TKP 166</b>.
          </li>
          <li>
            Perkiraan pelamar ±3 juta orang. Data BKN per 1 Desember 2026
            pukul 09.49 WIB: 297.061 pelamar sudah memilih formasi.
          </li>
        </ul>
        <button
          type="button"
          onClick={props.onGoTryout}
          className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#1d6ff2] px-5 text-sm font-extrabold text-white"
        >
          Latihan SKD Sekarang <ArrowRight size={15} />
        </button>
        {props.onGoSkb && (
          <button
            type="button"
            onClick={props.onGoSkb}
            className="ml-2 mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-5 text-sm font-extrabold text-[#1d6ff2]"
          >
            Tryout SKB per Jabatan <ArrowRight size={15} />
          </button>
        )}
      </div>

      {/* Jadwal */}
      <section
        aria-label="Jadwal seleksi CPNS 2026"
        className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft"
      >
        <h2 className="flex items-center gap-2 font-extrabold">
          <CalendarDays size={18} className="text-[#1d6ff2]" /> Jadwal Lengkap
          Seleksi
        </h2>
        <p className="mt-1 text-xs font-semibold text-[var(--dim)]">
          Surat Kepala BKN Nomor 7758/B-KS.04.01/SD/K/2026 (24 November 2026).
          Pembuatan akun SSCASN sejak 17 November 2026.
        </p>
        <ol className="mt-3 space-y-0">
          {JADWAL.map((j, i) => (
            <li
              key={j.label}
              className={`flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2.5 ${
                i > 0 ? "border-t border-[var(--border)]" : ""
              }`}
            >
              <span className="text-sm font-bold">{j.label}</span>
              <span className="tnum text-sm font-semibold text-[var(--dim)]">
                {j.date}
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* Rincian per bidang */}
      <section
        aria-label="Rincian formasi per bidang"
        className="mt-4 grid gap-4 md:grid-cols-2"
      >
        {[
          {
            title: "Program Hasil Terbaik Cepat & Prioritas Presiden",
            total: 118208,
            rows: BIDANG_PHTC,
          },
          {
            title: "Sektor Prioritas Nasional",
            total: 35844,
            rows: BIDANG_PRIORITAS,
          },
        ].map((group) => (
          <div
            key={group.title}
            className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft"
          >
            <h2 className="font-extrabold leading-snug">{group.title}</h2>
            <p className="tnum mt-0.5 text-sm font-extrabold text-[#1d6ff2]">
              {fmtNum(group.total)} formasi
            </p>
            <ul className="mt-3">
              {group.rows.map((r, i) => (
                <li
                  key={r.label}
                  className={`flex items-baseline justify-between gap-4 py-2 ${
                    i > 0 ? "border-t border-[var(--border)]" : ""
                  }`}
                >
                  <span className="text-sm font-semibold">{r.label}</span>
                  <span className="tnum shrink-0 text-sm font-extrabold">
                    {fmtNum(r.quota)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <p className="mt-2 text-xs font-semibold text-[var(--dim)]">
        Angka per bidang adalah pengelompokan Panselnas, bukan penjumlahan per
        instansi. Lulusan SMA/SMK: total 33.009 kursi di 10 instansi; lulusan
        S-1/D4: total 48.891 kursi di 20 instansi.
      </p>

      {/* Filter + daftar instansi */}
      <h2 className="mt-6 text-xl font-extrabold">Formasi per Instansi</h2>
      <p className="mt-1 text-sm font-semibold text-[var(--dim)]">
        142.954 formasi dari 23 instansi terverifikasi (daftar SSCASN per 2–4
        Desember 2026). Selisihnya terhadap total 154.052 belum dirinci per
        instansi — Kemenpora belum merilis PDF/rinciannya per 4 Desember
        2026.
      </p>
      <label className="relative mt-4 block">
        <Search
          size={18}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--dim)]"
        />
        <input
          aria-label="Cari instansi atau jabatan formasi CPNS"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari instansi atau jabatan… contoh: polisi kehutanan"
          className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-3 pl-10 pr-4 text-sm font-semibold outline-none focus:border-[#1d6ff2]"
        />
      </label>
      <div
        className="mt-3 flex flex-wrap gap-2"
        role="group"
        aria-label="Filter jenjang pendidikan"
      >
        {LEVELS.map((lv) => (
          <button
            key={lv}
            type="button"
            aria-pressed={level === lv}
            onClick={() => setLevel(lv)}
            className={`min-h-10 rounded-full px-4 text-sm font-extrabold ${
              level === lv
                ? "bg-[#1d6ff2] text-white"
                : "border border-[var(--border)] bg-[var(--surface)] text-[var(--dim)]"
            }`}
          >
            {lv}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {filtered.map((inst) => (
          <article
            key={inst.name}
            className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-extrabold leading-snug">{inst.name}</h3>
              {inst.quota !== null ? (
                <span className="shrink-0 text-right">
                  <span className="tnum block text-2xl font-extrabold leading-none text-[#1d6ff2]">
                    {fmtNum(inst.quota)}
                  </span>
                  <span className="text-[11px] font-bold text-[var(--dim)]">
                    formasi
                  </span>
                </span>
              ) : (
                <span className="shrink-0 rounded-full bg-[var(--amber-soft)] px-3 py-1 text-xs font-extrabold text-[#1d6ff2]">
                  Belum diumumkan
                </span>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed">{inst.highlight}</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
              <b className="text-[var(--text)]">Kualifikasi:</b>{" "}
              {inst.qualification}
            </p>
            {inst.levels.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {inst.levels.map((lv) => (
                  <span
                    key={lv}
                    className="rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-[11px] font-extrabold text-[var(--dim)]"
                  >
                    {lv}
                  </span>
                ))}
              </div>
            )}
            <div className="mt-3 space-y-0.5 text-xs font-semibold text-[var(--dim)]">
              {inst.announcement && (
                <p>Pengumuman: {inst.announcement}</p>
              )}
              {inst.portal && <p>Portal instansi: {inst.portal}</p>}
            </div>
            <a
              href="https://sscasn.bkn.go.id/daftar-formasi"
              target="_blank"
              rel="noreferrer"
              aria-label={`Cek formasi ${inst.name} di SSCASN`}
              className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-blue-200 px-4 text-sm font-extrabold text-[#1d6ff2]"
            >
              Cek di SSCASN <ExternalLink size={14} />
            </a>
          </article>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-center text-sm font-semibold text-[var(--dim)]">
          Tidak ada instansi yang cocok dengan pencarian/filter ini. Coba kata
          kunci lain, atau cek langsung daftar formasi di SSCASN.
        </p>
      )}

      {/* Catatan & sumber */}
      <section
        aria-label="Catatan dan sumber resmi"
        className="mt-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft"
      >
        <h2 className="flex items-center gap-2 font-extrabold">
          <TriangleAlert size={18} className="text-[#1d6ff2]" /> Catatan
          Penting
        </h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[var(--dim)]">
          <li>
            Data per 8 Desember 2026, bersumber dari SSCASN/BKN. Formasi dapat
            bertambah sampai pendaftaran ditutup — cek berkala di
            sscasn.bkn.go.id.
          </li>
          <li>
            Rincian jabatan lengkap tiap instansi ada di PDF pengumuman resmi
            instansi / menu Formasi SSCASN. Untuk kepastian akhir, selalu cek
            sumber resmi tersebut.
          </li>
          <li>
            Daftar ini murni CPNS — tidak termasuk formasi PPPK dan bukan
            jalur sekolah kedinasan.
          </li>
          <li>
            Pendaftaran gratis. Waspada calo/penipuan yang menjanjikan
            kelulusan dengan imbalan uang.
          </li>
        </ul>
        <h3 className="mt-4 font-extrabold">Sumber resmi</h3>
        <ul className="mt-2 space-y-1.5 text-sm font-semibold">
          {[
            ["Portal SSCASN (pendaftaran & formasi)", "https://sscasn.bkn.go.id/"],
            ["Daftar formasi SSCASN (tanpa login)", "https://sscasn.bkn.go.id/daftar-formasi"],
            ["BKN", "https://bkn.go.id/"],
            [
              "Setneg — Pendaftaran CPNS 2026 dibuka",
              "https://www.setneg.go.id/baca/index/pendaftaran_cpns_2026_dibuka_hari_ini_pemerintah_sederhanakan_persyaratan",
            ],
            [
              "Setneg — 154.052 formasi CPNS 2026",
              "https://www.setneg.go.id/baca/index/seleksi_cpns_2026_dibuka_27_november_pemerintah_siapkan_154052_formasi",
            ],
            [
              "Bakom — Formasi CPNS 2026 fokus instansi pusat",
              "https://bakom.go.id/formasi-rekrutmen-cpns-2026-difokuskan-untuk-instansi-pusat-hanya-ada-1-portal-resmi/",
            ],
          ].map(([label, url]) => (
            <li key={url}>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#1d6ff2]"
              >
                {label} <ExternalLink size={13} />
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs font-semibold text-[var(--dim)]">
          Rujukan silang (agregator sekunder, bukan situs resmi):{" "}
          <a
            href="https://www.drillo.id/blog/formasi-cpns-2026-pdf"
            target="_blank"
            rel="noreferrer"
            className="text-[#1d6ff2]"
          >
            drillo.id — daftar formasi CPNS 2026
          </a>
          . Dasar hukum: Surat Kepala BKN 7758/B-KS.04.01/SD/K/2026;
          KepmenPANRB 613/2026, 15/2026, dan 674/2026; PermenPANRB 18/2026.
        </p>
      </section>
    </div>
  );
}
