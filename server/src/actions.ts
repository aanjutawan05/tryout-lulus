import {
defineAction,
z,
type ActionsModule,
type Ctx,
} from "@hatch/space-sdk";
import { desc, eq } from "drizzle-orm";
import * as schema from "./schema";
import { EXAMS, type ExamDef } from "./questions";
import { BELAJAR_AI_VIDEOS, BELAJAR_PAGES } from "./belajar";
import { MATERI_PDF_BASE64, MATERI_PDF_FILENAME } from "./materi-pdf";
import { AI_VIDEO_CLIP_DATA } from "./ai-videos/index";
import { buildResultPdfBase64 } from "./result-pdf";

// ------------------------------------------------------------------ seeding
const DEFAULT_PACKAGES = [
  {
    slug: "cpns-gratis",
    track: "cpns" as const,
    title: "Tryout CPNS Gratis",
    description:
      "Simulasi mini SKD: TWK, TIU, dan TKP. Cocok untuk mengukur kemampuan awal sebelum membuka Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 1,
  },
  {
    slug: "cpns-premium",
    track: "cpns" as const,
    title: "Tryout CPNS Paket 1",
    description:
      "Paket 1 simulasi SKD format CAT asli: 110 soal (TWK 30, TIU 35, TKP 45) dalam 100 menit, pembahasan lengkap, dan indikator passing grade. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 2,
  },
  {
    slug: "snbt-gratis",
    track: "snbt" as const,
    title: "Tryout SNBT Gratis",
    description:
      "Latihan awal Penalaran Umum, Kuantitatif, dan Literasi. Gratis untuk merasakan format soalnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 3,
  },
  {
    slug: "snbt-premium",
    track: "snbt" as const,
    title: "Tryout SNBT Lengkap",
    description:
      "120 soal Penalaran Umum, Kuantitatif, dan Literasi (termasuk teks bahasa Inggris) dengan pembahasan lengkap. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 4,
  },
  {
    slug: "akses-semua",
    track: "bundle" as const,
    title: "Akses Semua Tryout Lulus",
    description:
      "Sekali bayar untuk membuka semua tryout lengkap dan menu Belajar (materi + video pembelajaran).",
    price: 50000,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 5,
  },
  ...[2, 3, 4, 5].map((n) => ({
    slug: `cpns-paket-${n}`,
    track: "cpns" as const,
    title: `Tryout CPNS Paket ${n}`,
    description: `Paket ${n} simulasi SKD format CAT asli: 110 soal baru (TWK 30, TIU 35, TKP 45) dalam 100 menit, pembahasan lengkap, dan indikator passing grade. Termasuk dalam Akses Semua.`,
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 5 + n,
  })),
  // SKB per jabatan Batch 1 (materi pokok B/5457/2024): paket lengkap
  // 100 soal/90 menit termasuk Akses Semua, paket gratis 24 soal contoh.
  {
    slug: "skb-polhut-gratis",
    track: "skb" as const,
    title: "SKB Polisi Kehutanan Gratis",
    description:
      "Contoh soal SKB Polisi Kehutanan Ahli Pertama: 24 soal orisinal materi pokok B/5457/2024 no. 393 dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 11,
  },
  {
    slug: "skb-polhut",
    track: "skb" as const,
    title: "SKB Polisi Kehutanan Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (Kemampuan Umum + Khusus) sesuai materi pokok B/5457/2024 no. 393, 90 menit, skor maks 500, pembahasan lengkap. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 12,
  },
  {
    slug: "skb-perawat-gratis",
    track: "skb" as const,
    title: "SKB Perawat Gratis",
    description:
      "Contoh soal SKB Perawat Ahli Pertama: 24 soal orisinal materi pokok B/5457/2024 no. 375 dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 13,
  },
  {
    slug: "skb-perawat",
    track: "skb" as const,
    title: "SKB Perawat Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (Kemampuan Umum + Khusus asuhan keperawatan) sesuai materi pokok B/5457/2024 no. 375, 90 menit, skor maks 500, pembahasan lengkap. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 14,
  },
  {
    slug: "skb-apoteker-gratis",
    track: "skb" as const,
    title: "SKB Apoteker Gratis",
    description:
      "Contoh soal SKB Apoteker Ahli Pertama: 24 soal orisinal materi pokok B/5457/2024 dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 15,
  },
  {
    slug: "skb-apoteker",
    track: "skb" as const,
    title: "SKB Apoteker Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (Kemampuan Umum + Khusus kefarmasian) sesuai materi pokok B/5457/2024, 90 menit, skor maks 500, pembahasan lengkap. Jumlah soal akan disesuaikan bila ketentuan resmi (80/100) sudah terkonfirmasi. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 16,
  },
  {
    slug: "skb-dosen-gratis",
    track: "skb" as const,
    title: "SKB Dosen Gratis",
    description:
      "Contoh soal SKB Dosen Asisten Ahli: 24 soal orisinal materi pokok B/5457/2024 no. 76 dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 17,
  },
  {
    slug: "skb-dosen",
    track: "skb" as const,
    title: "SKB Dosen Asisten Ahli",
    description:
      "100 soal orisinal SKB CAT (Etika & Tri Dharma, penalaran, dimensi psikologi, Bahasa Inggris) sesuai materi pokok B/5457/2024 no. 76, 90 menit, skor maks 500, pembahasan lengkap. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 18,
  },
  // SKB Batch 2 — Kehutanan lanjutan (materi pokok B/5457/2024).
  {
    slug: "skb-polhut-pemula-gratis",
    track: "skb" as const,
    title: "SKB Polisi Kehutanan Pemula Gratis",
    description:
      "Contoh soal SKB Polisi Kehutanan Pemula: 24 soal orisinal materi pokok B/5457/2024 no. 394: UU 20/2023 ASN, UU 41/1999, UU 5/1990, UU 18/2013, Permenhut P.75/Menhut-II/2014, PP 23/2021, Perkapolri 9/2021 dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 19,
  },
  {
    slug: "skb-polhut-pemula",
    track: "skb" as const,
    title: "SKB Polisi Kehutanan Pemula",
    description:
      "100 soal orisinal SKB CAT (50 Kemampuan Umum + 50 Kemampuan Khusus) sesuai materi pokok B/5457/2024 no. 394: UU 20/2023 ASN, UU 41/1999, UU 5/1990, UU 18/2013, Permenhut P.75/Menhut-II/2014, PP 23/2021, Perkapolri 9/2021, 90 menit, skor maks 500, pembahasan lengkap. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 20,
  },
  {
    slug: "skb-polhut-terampil-gratis",
    track: "skb" as const,
    title: "SKB Polisi Kehutanan Terampil Gratis",
    description:
      "Contoh soal SKB Polisi Kehutanan Terampil: 24 soal orisinal materi pokok B/5457/2024 no. 395: wawasan kehutanan, operasi fungsional pengamanan hutan dan peredaran hasil hutan, kesamaptaan, kebakaran hutan, penjagaan, patroli, keterampilan teknis dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 21,
  },
  {
    slug: "skb-polhut-terampil",
    track: "skb" as const,
    title: "SKB Polisi Kehutanan Terampil",
    description:
      "100 soal orisinal SKB CAT (50 Kemampuan Umum + 50 Kemampuan Khusus) sesuai materi pokok B/5457/2024 no. 395: wawasan kehutanan, operasi fungsional pengamanan hutan dan peredaran hasil hutan, kesamaptaan, kebakaran hutan, penjagaan, patroli, keterampilan teknis, 90 menit, skor maks 500, pembahasan lengkap. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 22,
  },
  {
    slug: "skb-manggala-agni-gratis",
    track: "skb" as const,
    title: "SKB Manggala Agni Terampil Gratis",
    description:
      "Contoh soal SKB Manggala Agni Terampil: 24 soal orisinal materi pokok B/5457/2024 no. 144: regulasi dan wawasan pengendalian kebakaran hutan dan lahan, pencegahan, deteksi dini, groundcheck hotspot, pemadaman darat dan udara, evakuasi dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 23,
  },
  {
    slug: "skb-manggala-agni",
    track: "skb" as const,
    title: "SKB Manggala Agni Terampil",
    description:
      "100 soal orisinal SKB CAT (50 Kemampuan Umum + 50 Kemampuan Khusus) sesuai materi pokok B/5457/2024 no. 144: regulasi dan wawasan pengendalian kebakaran hutan dan lahan, pencegahan, deteksi dini, groundcheck hotspot, pemadaman darat dan udara, evakuasi, 90 menit, skor maks 500, pembahasan lengkap. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 24,
  },
  {
    slug: "skb-peh-gratis",
    track: "skb" as const,
    title: "SKB Pengendali Ekosistem Hutan (PEH) Ahli Pertama Gratis",
    description:
      "Contoh soal SKB Pengendali Ekosistem Hutan (PEH) Ahli Pertama: 24 soal orisinal materi pokok B/5457/2024 no. 316: konservasi SDH dan ekosistem, tata hutan, perlindungan lingkungan hidup, pengendalian perubahan iklim, kawasan suaka dan pelestarian alam dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 25,
  },
  {
    slug: "skb-peh",
    track: "skb" as const,
    title: "SKB Pengendali Ekosistem Hutan (PEH) Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Kemampuan Umum + 50 Kemampuan Khusus) sesuai materi pokok B/5457/2024 no. 316: konservasi SDH dan ekosistem, tata hutan, perlindungan lingkungan hidup, pengendalian perubahan iklim, kawasan suaka dan pelestarian alam, 90 menit, skor maks 500, pembahasan lengkap. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 26,
  },
  {
    slug: "skb-penyuluh-kehutanan-gratis",
    track: "skb" as const,
    title: "SKB Penyuluh Kehutanan Ahli Pertama Gratis",
    description:
      "Contoh soal SKB Penyuluh Kehutanan Ahli Pertama: 24 soal orisinal materi pokok B/5457/2024 no. 362: perencanaan, penyebarluasan informasi, pendampingan pemberdayaan sasaran, pengembangan sistem, pemantauan evaluasi dan pelaporan penyuluhan kehutanan dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 27,
  },
  {
    slug: "skb-penyuluh-kehutanan",
    track: "skb" as const,
    title: "SKB Penyuluh Kehutanan Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Kemampuan Umum + 50 Kemampuan Khusus) sesuai materi pokok B/5457/2024 no. 362: perencanaan, penyebarluasan informasi, pendampingan pemberdayaan sasaran, pengembangan sistem, pemantauan evaluasi dan pelaporan penyuluhan kehutanan, 90 menit, skor maks 500, pembahasan lengkap. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 28,
  },
  // SKB Batch 3 — Kesehatan lanjutan (materi pokok B/5457/2024).
  {
    slug: "skb-dokter-gratis",
    track: "skb" as const,
    title: "SKB Dokter Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 70 (SKDI, UU 17/2023, keselamatan pasien, praktik klinis FKTP) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 29,
  },
  {
    slug: "skb-dokter",
    track: "skb" as const,
    title: "SKB Dokter Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 70 (SKDI, UU 17/2023, keselamatan pasien, praktik klinis FKTP), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 30,
  },
  {
    slug: "skb-dokter-gigi-gratis",
    track: "skb" as const,
    title: "SKB Dokter Gigi Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 (JKN, SKN, Permenkes 19/2024, penyakit gigi dan mulut) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 31,
  },
  {
    slug: "skb-dokter-gigi",
    track: "skb" as const,
    title: "SKB Dokter Gigi Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 (JKN, SKN, Permenkes 19/2024, penyakit gigi dan mulut), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 32,
  },
  {
    slug: "skb-perawat-terampil-gratis",
    track: "skb" as const,
    title: "SKB Perawat Terampil Gratis",
    description:
      "Contoh soal SKB Perawat Terampil: 24 soal orisinal materi pokok B/5457/2024: praktik keperawatan etik legal peka budaya, pemberdayaan masyarakat, asuhan medikal bedah, maternitas, anak, jiwa, komunitas dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 33,
  },
  {
    slug: "skb-perawat-terampil",
    track: "skb" as const,
    title: "SKB Perawat Terampil",
    description:
      "100 soal orisinal SKB CAT (50 Kemampuan Umum + 50 Kemampuan Khusus) sesuai materi pokok B/5457/2024: praktik keperawatan etik legal peka budaya, pemberdayaan masyarakat, asuhan medikal bedah, maternitas, anak, jiwa, komunitas, 90 menit, skor maks 500, pembahasan lengkap. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 34,
  },
  {
    slug: "skb-bidan-gratis",
    track: "skb" as const,
    title: "SKB Bidan Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 (kesehatan ibu, anak, reproduksi dan KB, KIE, pengelolaan pelayanan) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 35,
  },
  {
    slug: "skb-bidan",
    track: "skb" as const,
    title: "SKB Bidan Terampil",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 (kesehatan ibu, anak, reproduksi dan KB, KIE, pengelolaan pelayanan), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 36,
  },
  {
    slug: "skb-radiografer-gratis",
    track: "skb" as const,
    title: "SKB Radiografer Gratis",
    description:
      "Contoh soal SKB Radiografer Ahli Pertama: 24 soal orisinal materi pokok B/5457/2024: standar kompetensi dan kode etik, SKKNI 237/2020, proteksi radiasi, QA QC, pemeriksaan radiografi dan CT scan dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 37,
  },
  {
    slug: "skb-radiografer",
    track: "skb" as const,
    title: "SKB Radiografer Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Kemampuan Umum + 50 Kemampuan Khusus) sesuai materi pokok B/5457/2024: standar kompetensi dan kode etik, SKKNI 237/2020, proteksi radiasi, QA QC, pemeriksaan radiografi dan CT scan, 90 menit, skor maks 500, pembahasan lengkap. Termasuk dalam Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 38,
  },
  {
    slug: "skb-asisten-apoteker-gratis",
    track: "skb" as const,
    title: "SKB Asisten Apoteker Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 40 (CPOB/CPKB, farmasi klinik, pengelolaan sediaan farmasi) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 39,
  },
  {
    slug: "skb-asisten-apoteker",
    track: "skb" as const,
    title: "SKB Asisten Apoteker Terampil",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 40 (CPOB/CPKB, farmasi klinik, pengelolaan sediaan farmasi), 90 menit, skor maks 500, pembahasan lengkap. Jumlah soal disesuaikan bila ketentuan resmi (80/100) terkonfirmasi. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 40,
  },
  {
    slug: "skb-pranata-lab-gratis",
    track: "skb" as const,
    title: "SKB Pranata Laboratorium Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 407 (spesimen, IQC, hematologi, kimia darah, mikroskopik, molekuler) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 41,
  },
  {
    slug: "skb-pranata-lab",
    track: "skb" as const,
    title: "SKB Pranata Laboratorium Kesehatan Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 407 (spesimen, IQC, hematologi, kimia darah, mikroskopik, molekuler), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 42,
  },
  {
    slug: "skb-penata-anestesi-gratis",
    track: "skb" as const,
    title: "SKB Penata Anestesi Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 201 (asuhan pra-intra-pasca anestesi, obat gas mesin, emergensi) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 43,
  },
  {
    slug: "skb-penata-anestesi",
    track: "skb" as const,
    title: "SKB Penata Anestesi Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 201 (asuhan pra-intra-pasca anestesi, obat gas mesin, emergensi), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 44,
  },
  {
    slug: "skb-teknisi-elektromedis-gratis",
    track: "skb" as const,
    title: "SKB Teknisi Elektromedis Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 434 (pemeliharaan, perbaikan, pengujian kalibrasi, instalasi alat) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 45,
  },
  {
    slug: "skb-teknisi-elektromedis",
    track: "skb" as const,
    title: "SKB Teknisi Elektromedis Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 434 (pemeliharaan, perbaikan, pengujian kalibrasi, instalasi alat), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 46,
  },
  // SKB Batch 4 — Guru + Hukum (materi pokok B/5457/2024).
  {
    slug: "skb-guru-gratis",
    track: "skb" as const,
    title: "SKB Guru Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 92 (teori belajar, Taksonomi Bloom, asesmen, diferensiasi) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 47,
  },
  {
    slug: "skb-guru",
    track: "skb" as const,
    title: "SKB Guru Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 92 (teori belajar Ausubel/Gagne/Piaget, desain pembelajaran, asesmen kelas, kode etik guru), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 48,
  },
  {
    slug: "skb-jaksa-gratis",
    track: "skb" as const,
    title: "SKB Jaksa Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 103 (hukum pidana, acara pidana, perdata, kriminologi) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 49,
  },
  {
    slug: "skb-jaksa",
    track: "skb" as const,
    title: "SKB Jaksa Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 103 (pidana, acara pidana, pidana khusus, litigasi, perdata, TUN, HKI, agraria), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 50,
  },
  {
    slug: "skb-analis-hukum-gratis",
    track: "skb" as const,
    title: "SKB Analis Hukum Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 7 (pembentukan peraturan, advokasi, perjanjian, JDIH) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 51,
  },
  {
    slug: "skb-analis-hukum",
    track: "skb" as const,
    title: "SKB Analis Hukum Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 7 (analisis-evaluasi peraturan, perjanjian, informasi hukum, perizinan, advokasi litigasi dan nonlitigasi), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 52,
  },
  {
    slug: "skb-pemeriksa-keimigrasian-gratis",
    track: "skb" as const,
    title: "SKB Pemeriksa Keimigrasian Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 197 (UU Keimigrasian, paspor, visa, izin tinggal) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 53,
  },
  {
    slug: "skb-pemeriksa-keimigrasian",
    track: "skb" as const,
    title: "SKB Pemeriksa Keimigrasian Pemula",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 197 (peraturan keimigrasian, intelijen, izin tinggal, lalu lintas, pengawasan-penindakan, SIMKIM), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 54,
  },
  // SKB Batch 5 — Keuangan + Statistik (materi pokok B/5457/2024).
  {
    slug: "skb-auditor-gratis",
    track: "skb" as const,
    title: "SKB Auditor Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 60 (standar audit, kode etik, SPIP, fraud) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 55,
  },
  {
    slug: "skb-auditor",
    track: "skb" as const,
    title: "SKB Auditor Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 60 (assurance/consulting, audit universe, governance-risk-control, KKA), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 56,
  },
  {
    slug: "skb-analis-anggaran-gratis",
    track: "skb" as const,
    title: "SKB Analis Anggaran Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 5 (UU 17/2003, APBN, defisit, PNBP) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 57,
  },
  {
    slug: "skb-analis-anggaran",
    track: "skb" as const,
    title: "SKB Analis Anggaran Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 5 (Nota Keuangan, RKA-K/L, HKPD, PP 6/2023), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 58,
  },
  {
    slug: "skb-pemeriksa-bpk-gratis",
    track: "skb" as const,
    title: "SKB Pemeriksa BPK Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 194 (lembaga BPK, IIP, opini LK, pengadaan) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 59,
  },
  {
    slug: "skb-pemeriksa-bpk",
    track: "skb" as const,
    title: "SKB Pemeriksa Ahli Pertama (BPK)",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 194 (SPKN, SPI, pelaporan, auditing data), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 60,
  },
  {
    slug: "skb-analis-keuangan-gratis",
    track: "skb" as const,
    title: "SKB Analis Keuangan Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 15 (akuntansi pemerintah, statistik, ekonomi) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 61,
  },
  {
    slug: "skb-analis-keuangan",
    track: "skb" as const,
    title: "SKB Analis Keuangan Pusat dan Daerah Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 15 (keuangan negara/daerah, desentralisasi fiskal, hukum administrasi keuangan), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 62,
  },
  {
    slug: "skb-pranata-keuangan-apbn-gratis",
    track: "skb" as const,
    title: "SKB Pranata Keuangan APBN Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 402 (keuangan negara, perbendaharaan, pemeriksaan) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 63,
  },
  {
    slug: "skb-pranata-keuangan-apbn",
    track: "skb" as const,
    title: "SKB Pranata Keuangan APBN Terampil",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 402 (penyelesaian pembayaran, IKPA, penatausahaan, akuntansi K/L, kontrak pengadaan), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 64,
  },
  {
    slug: "skb-statistisi-gratis",
    track: "skb" as const,
    title: "SKB Statistisi Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 428 (statistik dasar, distribusi, inferensia) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 65,
  },
  {
    slug: "skb-statistisi",
    track: "skb" as const,
    title: "SKB Statistisi Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 428 (persiapan, pengumpulan, pengolahan, analisis, diseminasi), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 66,
  },
  {
    slug: "skb-asisten-statistisi-gratis",
    track: "skb" as const,
    title: "SKB Asisten Statistisi Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 enam topik (statistik dasar, pencacahan, editing) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 67,
  },
  {
    slug: "skb-asisten-statistisi",
    track: "skb" as const,
    title: "SKB Asisten Statistisi Terampil",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 enam topik (persiapan, pengumpulan, pengolahan, analisis, diseminasi), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 68,
  },
  {
    slug: "skb-surveyor-pemetaan-gratis",
    track: "skb" as const,
    title: "SKB Surveyor Pemetaan Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 429 (informasi geospasial, peta, SIG, GNSS) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 69,
  },
  {
    slug: "skb-surveyor-pemetaan",
    track: "skb" as const,
    title: "SKB Surveyor Pemetaan Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 429 (survei terestris-hidrografi, fotogrametri, penginderaan jauh), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 70,
  },
  // SKB Batch 6 — Administrasi (materi pokok B/5457/2024).
  {
    slug: "skb-analis-kebijakan-gratis",
    track: "skb" as const,
    title: "SKB Analis Kebijakan Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 11 (kebijakan publik, riset kebijakan, stakeholder, advokasi) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 71,
  },
  {
    slug: "skb-analis-kebijakan",
    track: "skb" as const,
    title: "SKB Analis Kebijakan Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Kemampuan Analisis + 50 Kemampuan Politis) sesuai materi pokok B/5457/2024 no. 11, 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 72,
  },
  {
    slug: "skb-arsiparis-gratis",
    track: "skb" as const,
    title: "SKB Arsiparis Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 36 (UU 43/2009 kearsipan, arsip dinamis-statis, penyusutan) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 73,
  },
  {
    slug: "skb-arsiparis",
    track: "skb" as const,
    title: "SKB Arsiparis Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 36 (arsip dinamis-statis, preservasi, layanan, SIKN), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 74,
  },
  {
    slug: "skb-pranata-humas-gratis",
    track: "skb" as const,
    title: "SKB Pranata Humas Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 400 (ruang lingkup humas, etika kehumasan, media, publisitas) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 75,
  },
  {
    slug: "skb-pranata-humas",
    track: "skb" as const,
    title: "SKB Pranata Humas Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 400 (manajemen isu, media baru, teori komunikasi, audit komunikasi), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 76,
  },
  {
    slug: "skb-administrator-kesehatan-gratis",
    track: "skb" as const,
    title: "SKB Administrator Kesehatan Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 2 (UU 17/2023 Kesehatan, tata kelola, perizinan, akreditasi) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 77,
  },
  {
    slug: "skb-administrator-kesehatan",
    track: "skb" as const,
    title: "SKB Administrator Kesehatan Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 2 (program pembangunan kesehatan, perizinan fasyankes, akreditasi, sertifikasi), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 78,
  },
  // SKB Batch 7 — Teknis & IT + Diplomasi (materi pokok B/5457/2024).
  {
    slug: "skb-pranata-komputer-gratis",
    track: "skb" as const,
    title: "SKB Pranata Komputer Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 404 (IT enterprise, layanan TI, data, infrastruktur) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 79,
  },
  {
    slug: "skb-pranata-komputer",
    track: "skb" as const,
    title: "SKB Pranata Komputer Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 404 (manajemen risiko TI, jaringan, sistem informasi), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 80,
  },
  {
    slug: "skb-sandiman-gratis",
    track: "skb" as const,
    title: "SKB Sandiman Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 423 (TIK, kriptografi, budaya Kaminfo) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 81,
  },
  {
    slug: "skb-sandiman",
    track: "skb" as const,
    title: "SKB Sandiman Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 423 (penanggulangan insiden, standar dan regulasi Kaminfo), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 82,
  },
  {
    slug: "skb-forensik-digital-gratis",
    track: "skb" as const,
    title: "SKB Pemeriksa Forensik Digital Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 196 (prinsip forensik, bukti digital, etika) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 83,
  },
  {
    slug: "skb-forensik-digital",
    track: "skb" as const,
    title: "SKB Pemeriksa Forensik Digital Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 196 (mobile, cloud, malware, email, blockchain, AI), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 84,
  },
  {
    slug: "skb-manggala-informatika-gratis",
    track: "skb" as const,
    title: "SKB Manggala Informatika Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 145 (TIK, kriptografi, budaya Kaminfo) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 85,
  },
  {
    slug: "skb-manggala-informatika",
    track: "skb" as const,
    title: "SKB Manggala Informatika Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 145 (manajemen risiko, standar dan regulasi Kaminfo), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 86,
  },
  {
    slug: "skb-diplomat-gratis",
    track: "skb" as const,
    title: "SKB Diplomat Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 68 (politik luar negeri, advokasi, negosiasi) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 87,
  },
  {
    slug: "skb-diplomat",
    track: "skb" as const,
    title: "SKB Diplomat Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 68 (multilateral, ASEAN, konsuler, perjanjian internasional), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 88,
  },
  {
    slug: "skb-pranata-informasi-diplomatik-gratis",
    track: "skb" as const,
    title: "SKB Pranata Informasi Diplomatik Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 (jaringan, pusat data, perangkat lunak, keamanan informasi) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 89,
  },
  {
    slug: "skb-pranata-informasi-diplomatik",
    track: "skb" as const,
    title: "SKB Pranata Informasi Diplomatik Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 (tata kelola TI, knowledge management, big data/AI, media digital), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 90,
  },
  // SKB Batch 8 — Pangan & Kelautan (materi pokok B/5457/2024).
  {
    slug: "skb-analis-akuakultur-gratis",
    track: "skb" as const,
    title: "SKB Analis Akuakultur Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 4 (pedoman pembudidayaan ikan, kawasan dan pembenihan) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 91,
  },
  {
    slug: "skb-analis-akuakultur",
    track: "skb" as const,
    title: "SKB Analis Akuakultur Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 4 (data produksi, sertifikasi, pakan, dan pengelolaan usaha budidaya), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 92,
  },
  {
    slug: "skb-teknisi-akuakultur-gratis",
    track: "skb" as const,
    title: "SKB Teknisi Akuakultur Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 433 (pedoman pembudidayaan ikan dan perbenihan) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 93,
  },
  {
    slug: "skb-teknisi-akuakultur",
    track: "skb" as const,
    title: "SKB Teknisi Akuakultur Terampil",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 433 (bahan baku pakan, sertifikasi, dan rehabilitasi lingkungan budidaya), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 94,
  },
  {
    slug: "skb-teknisi-kesehatan-ikan-gratis",
    track: "skb" as const,
    title: "SKB Teknisi Kesehatan Ikan Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 438 (kebijakan kesehatan ikan dan jenis penyakit ikan) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 95,
  },
  {
    slug: "skb-teknisi-kesehatan-ikan",
    track: "skb" as const,
    title: "SKB Teknisi Kesehatan Ikan Terampil",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 438 (surveilan, biosecurity, pengujian laboratorium, dan uji residu), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 96,
  },
  {
    slug: "skb-pengendali-hama-penyakit-ikan-gratis",
    track: "skb" as const,
    title: "SKB Pengendali Hama dan Penyakit Ikan Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 321 (UU Perikanan, UU Karantina, konservasi SDI, dan WOAH) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 97,
  },
  {
    slug: "skb-pengendali-hama-penyakit-ikan",
    track: "skb" as const,
    title: "SKB Pengendali Hama dan Penyakit Ikan Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 321 (SPS, PNBP, pemantauan penyakit karantina, ikan invasif, dan pengambilan sampel), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 98,
  },
  {
    slug: "skb-penyuluh-pertanian-gratis",
    track: "skb" as const,
    title: "SKB Penyuluh Pertanian Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 369 (regulasi penyuluhan, budidaya, pascapanen, dan pemasaran) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 99,
  },
  {
    slug: "skb-penyuluh-pertanian",
    track: "skb" as const,
    title: "SKB Penyuluh Pertanian Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 369 (programa, rencana kerja, metode/media penyuluhan, dan kelembagaan petani), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 100,
  },
  {
    slug: "skb-medik-veteriner-gratis",
    track: "skb" as const,
    title: "SKB Medik Veteriner Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 157 (Keswan, Kesmavet, Kesrawan, dan zoonosis) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 101,
  },
  {
    slug: "skb-medik-veteriner",
    track: "skb" as const,
    title: "SKB Medik Veteriner Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 157 (pengendalian penyakit hewan serta reproduksi dan kebidanan hewan), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 102,
  },
  {
    slug: "skb-pengendali-opt-gratis",
    track: "skb" as const,
    title: "SKB Pengendali OPT Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 324 (regulasi OPT/DPI, budidaya tanaman, dan pengendalian OPT) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 103,
  },
  {
    slug: "skb-pengendali-opt",
    track: "skb" as const,
    title: "SKB Pengendali Organisme Pengganggu Tumbuhan (OPT) Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 324 (musuh alami, PHT, koleksi OPT, pengamatan, peramalan, dan analisis OPT), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 104,
  },
  // SKB Batch 9 (terakhir) — Koperasi + Generasi Unggul (B/5457/2024).
  {
    slug: "skb-pengawas-koperasi-gratis",
    track: "skb" as const,
    title: "SKB Pengawas Koperasi Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 279 (kebijakan pengawasan koperasi dan manajemen perkoperasian) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 105,
  },
  {
    slug: "skb-pengawas-koperasi",
    track: "skb" as const,
    title: "SKB Pengawas Koperasi Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 279 (pemeriksaan, penilaian kesehatan, laporan hasil pemeriksaan, dan pemantauan tindak lanjut), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 106,
  },
  {
    slug: "skb-penyuluh-kb-gratis",
    track: "skb" as const,
    title: "SKB Penyuluh KB Gratis",
    description:
      "Contoh soal SKB: 24 soal orisinal materi pokok B/5457/2024 no. 365 (pengendalian penduduk, kontrasepsi, dan pembangunan keluarga) dengan pembahasan. Gratis untuk merasakan formatnya.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 107,
  },
  {
    slug: "skb-penyuluh-kb",
    track: "skb" as const,
    title: "SKB Penyuluh Keluarga Berencana Ahli Pertama",
    description:
      "100 soal orisinal SKB CAT (50 Umum + 50 Khusus) sesuai materi pokok B/5457/2024 no. 365 (BKB, BKR, BKL, PIK Remaja, pendataan, pencatatan-pelaporan, dan pembinaan IMP), 90 menit, skor maks 500, pembahasan lengkap. Termasuk Akses Semua.",
    price: 0,
    comparePrice: 0,
    isFree: 0,
    active: 1,
    sort: 108,
  },
];

const DEFAULT_SETTINGS: Record<string, string> = {
  // Kata sandi admin TIDAK diberi nilai awal: pemilik membuatnya sendiri
  // saat pertama kali membuka panel admin (aksi adminSetup).
  // Info pembayaran pemilik (diberikan 2026-12-08). Admin dapat mengubahnya
  // dari panel admin; teks yang sudah diubah admin tidak ditimpa kode.
  payment_info: [
    "Pembayaran bisa melalui QRIS Aanjutawan Store (NMID ID102326355264), bank, atau e-wallet berikut. Transfer sesuai nominal paket, lalu kirim bukti pembayaran beserta kode pesananmu ke WhatsApp admin.",
    "",
    "Bank A/n Alrahmanto:",
    "Bank BCA 0322399471",
    "Bank Jago 100990716618",
    "SeaBank 901185682746",
    "BNI 2096622981",
    "",
    "E-wallet:",
    "GoPay 082384898167 (Alrahmanto)",
    "GoPay 085159809665 (Turiyah)",
    "DANA 085805421635 (ALRAHMANTO)",
    "OVO 082384898167 (Alrahmanto)",
  ].join("\n"),
  wa_admin: "",
  announcement: "",
  // Jumlah soal SKB Apoteker (80/100) belum terverifikasi resmi; admin dapat
  // mengubahnya di panel admin bila ketentuan resmi sudah terkonfirmasi.
  skb_apoteker_soal: "100",
  // Jumlah soal SKB Asisten Apoteker (80/100) juga belum terverifikasi
  // resmi; admin dapat mengubahnya di panel admin.
  skb_asisten_apoteker_soal: "100",
};

async function ensureSeed(ctx: Ctx) {
  const db = ctx.db<typeof schema>();
  const existing = await db.select().from(schema.packages);
  const haveSlugs = new Set(existing.map((r) => r.slug));
  const missingPkgs = DEFAULT_PACKAGES.filter((pkg) => !haveSlugs.has(pkg.slug));
  if (missingPkgs.length > 0) {
    await db.insert(schema.packages).values(missingPkgs);
  }
  const rows = await db.select().from(schema.settings);
  const have = new Set(rows.map((r) => r.key));
  const missing = Object.entries(DEFAULT_SETTINGS)
    .filter(([k]) => !have.has(k))
    .map(([key, value]) => ({ key, value }));
  if (missing.length > 0) {
    await db.insert(schema.settings).values(missing);
  }
  // Info pembayaran bawaan lama diganti info pembayaran pemilik; hanya
  // bila teksnya masih persis bawaan lama (ubahan admin tidak disentuh).
  const paymentRow = rows.find((r) => r.key === "payment_info");
  if (
    paymentRow &&
    paymentRow.value ===
      "Pembayaran via transfer bank / e-wallet / QRIS. Hubungi admin lewat WhatsApp untuk detail nomor tujuan, lalu kirim bukti transfer beserta kode pesananmu."
  ) {
    await db
      .update(schema.settings)
      .set({ value: DEFAULT_SETTINGS.payment_info ?? "" })
      .where(eq(schema.settings.key, "payment_info"));
  }
}

async function getSettings(ctx: Ctx): Promise<Record<string, string>> {
  await ensureSeed(ctx);
  const db = ctx.db<typeof schema>();
  const rows = await db.select().from(schema.settings);
  const out: Record<string, string> = { ...DEFAULT_SETTINGS };
  for (const r of rows) out[r.key] = r.value;
  return out;
}

async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return [...new Uint8Array(buf)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function verifyAdmin(ctx: Ctx, password: string) {
  const settings = await getSettings(ctx);
  if (!settings.admin_password_hash) {
    throw new Error(
      "Kata sandi admin belum dibuat. Pemilik situs perlu membuatnya dulu di panel admin.",
    );
  }
  const hash = await sha256Hex(password);
  if (hash !== settings.admin_password_hash) {
    throw new Error("Kata sandi admin salah.");
  }
}

// ------------------------------------------------------------------- views
type PackageRow = typeof schema.packages.$inferSelect;
type AttemptRow = typeof schema.attempts.$inferSelect;

function examMeta(
  slug: string,
  farmasiSoal: { apoteker: number; asistenApoteker: number } = {
    apoteker: 100,
    asistenApoteker: 100,
  },
) {
  if (slug === "akses-semua" || slug === "bundle-premium") {
    return {
      questionCount: 230,
      durationMin: 0,
      subtests: ["TWK", "TIU", "TKP", "Penalaran Umum", "Kuantitatif", "Literasi", "SKB per Jabatan"],
    };
  }
  const exam = EXAMS[slug];
  if (!exam) return { questionCount: 0, durationMin: 0, subtests: [] as string[] };
  return {
    questionCount:
      slug === "skb-apoteker"
        ? Math.min(farmasiSoal.apoteker, exam.questions.length)
        : slug === "skb-asisten-apoteker"
          ? Math.min(farmasiSoal.asistenApoteker, exam.questions.length)
          : exam.questions.length,
    durationMin: exam.durationMin,
    subtests: [...new Set(exam.questions.map((q) => q.subtest))],
  };
}

function packageView(
  row: PackageRow,
  farmasiSoal: { apoteker: number; asistenApoteker: number } = {
    apoteker: 100,
    asistenApoteker: 100,
  },
) {
  const meta = examMeta(row.slug, farmasiSoal);
  return {
    slug: row.slug,
    track: row.track,
    title: row.title,
    description: row.description,
    price: row.price,
    comparePrice: row.comparePrice,
    isFree: row.isFree === 1,
    active: row.active === 1,
    questionCount: meta.questionCount,
    durationMin: meta.durationMin,
    subtests: meta.subtests,
  };
}

const packageSchema = z.object({
  slug: z.string(),
  track: z.string(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  comparePrice: z.number(),
  isFree: z.boolean(),
  active: z.boolean(),
  questionCount: z.number(),
  durationMin: z.number(),
  subtests: z.array(z.string()),
});

const subscoreSchema = z.object({
  name: z.string(),
  score: z.number(),
  maxScore: z.number(),
  correct: z.number(),
  wrong: z.number(),
  blank: z.number(),
  total: z.number(),
  targetPct: z.number().nullable(),
});

type Subscore = z.infer<typeof subscoreSchema>;

/** Potong soal SKB farmasi (Apoteker/Asisten Apoteker) menjadi 80 (40 Umum + 40 Khusus) bila admin mengatur demikian. */
function apotekerExam(exam: ExamDef, count: number): ExamDef {
  if (count >= exam.questions.length) return exam;
  const perSubtest = Math.floor(count / 2);
  const umum = exam.questions
    .filter((q) => q.subtest === "Kemampuan Umum")
    .slice(0, perSubtest);
  const khusus = exam.questions
    .filter((q) => q.subtest === "Kemampuan Khusus")
    .slice(0, count - perSubtest);
  return { ...exam, questions: [...umum, ...khusus] };
}

async function resolveExam(
  ctx: Ctx,
  slug: string,
): Promise<ExamDef | undefined> {
  const exam = EXAMS[slug];
  if (!exam || (slug !== "skb-apoteker" && slug !== "skb-asisten-apoteker"))
    return exam;
  const settings = await getSettings(ctx);
  const setting =
    slug === "skb-apoteker"
      ? settings.skb_apoteker_soal
      : settings.skb_asisten_apoteker_soal;
  return apotekerExam(exam, setting === "80" ? 80 : 100);
}

/** Soal untuk hasil attempt: jumlah mengikuti jawaban yang dikirim peserta. */
function examForAttempt(slug: string, answerCount: number): ExamDef | undefined {
  const exam = EXAMS[slug];
  if (!exam || (slug !== "skb-apoteker" && slug !== "skb-asisten-apoteker"))
    return exam;
  if (answerCount === 80 || answerCount === 100)
    return apotekerExam(exam, answerCount);
  return exam;
}

function scoreExam(exam: ExamDef, answers: (number | null)[]) {
  const bySubtest = new Map<string, Subscore>();
  let score = 0;
  let maxScore = 0;
  let correct = 0;
  let wrong = 0;
  let blank = 0;
  exam.questions.forEach((q, i) => {
    let sub = bySubtest.get(q.subtest);
    if (!sub) {
      sub = {
        name: q.subtest,
        score: 0,
        maxScore: 0,
        correct: 0,
        wrong: 0,
        blank: 0,
        total: 0,
        targetPct: exam.targets?.[q.subtest] ?? null,
      };
      bySubtest.set(q.subtest, sub);
    }
    sub.total += 1;
    // SKD CPNS dan SKB CAT: benar 5. SNBT: benar 1 (skala estimasi).
    const qMax = exam.track === "snbt" ? 1 : 5;
    sub.maxScore += qMax;
    maxScore += qMax;
    const a = answers[i] ?? null;
    if (a === null || a === undefined) {
      sub.blank += 1;
      blank += 1;
      return;
    }
    let gained = 0;
    if (q.weights) {
      gained = q.weights[a] ?? 0;
    } else if (a === q.answer) {
      gained = qMax;
    }
    sub.score += gained;
    score += gained;
    if (a === q.answer) {
      sub.correct += 1;
      correct += 1;
    } else {
      sub.wrong += 1;
      wrong += 1;
    }
  });
  return {
    score,
    maxScore,
    correct,
    wrong,
    blank,
    subscores: [...bySubtest.values()],
  };
}

function resultView(row: AttemptRow, packageTitle = row.packageSlug) {
  const answers = JSON.parse(row.answersJson) as (number | null)[];
  const exam = examForAttempt(row.packageSlug, answers.length);
  const subscores = JSON.parse(row.subscoresJson) as Subscore[];
  return {
    attemptId: row.id,
    packageSlug: row.packageSlug,
    packageTitle,
    track: row.track,
    name: row.name,
    score: row.score,
    maxScore: row.maxScore,
    correct: row.correct,
    wrong: row.wrong,
    blank: row.blank,
    durationUsedSec: row.durationUsedSec,
    submittedAt: row.submittedAt ? row.submittedAt.toISOString() : null,
    subscores,
    review: (exam?.questions ?? []).map((q, i) => ({
      subtest: q.subtest,
      passage: q.passage ?? null,
      stem: q.stem,
      options: q.options,
      userAnswer: answers[i] ?? null,
      correctAnswer: q.answer,
      weights: q.weights ?? null,
      explanation: q.explanation,
    })),
  };
}

const resultSchema = z.object({
  attemptId: z.number(),
  packageSlug: z.string(),
  packageTitle: z.string(),
  track: z.string(),
  name: z.string(),
  score: z.number(),
  maxScore: z.number(),
  correct: z.number(),
  wrong: z.number(),
  blank: z.number(),
  durationUsedSec: z.number(),
  submittedAt: z.string().nullable(),
  subscores: z.array(subscoreSchema),
  review: z.array(
    z.object({
      subtest: z.string(),
      passage: z.string().nullable(),
      stem: z.string(),
      options: z.array(z.string()),
      userAnswer: z.number().nullable(),
      correctAnswer: z.number(),
      weights: z.array(z.number()).nullable(),
      explanation: z.string(),
    }),
  ),
});

async function findPackage(ctx: Ctx, slug: string): Promise<PackageRow> {
  await ensureSeed(ctx);
  const db = ctx.db<typeof schema>();
  const rows = await db
    .select()
    .from(schema.packages)
    .where(eq(schema.packages.slug, slug))
    .limit(1);
  const row = rows[0];
  if (!row) throw new Error("Paket tidak ditemukan.");
  return row;
}

function unlocksFor(packageSlug: string): string[] {
  if (packageSlug === "akses-semua" || packageSlug === "bundle-premium")
    return [
      "cpns-premium",
      "cpns-paket-2",
      "cpns-paket-3",
      "cpns-paket-4",
      "cpns-paket-5",
      "snbt-premium",
      "skb-polhut",
      "skb-perawat",
      "skb-apoteker",
      "skb-dosen",
      "skb-polhut-pemula",
      "skb-polhut-terampil",
      "skb-manggala-agni",
      "skb-peh",
      "skb-penyuluh-kehutanan",
      "skb-dokter",
      "skb-dokter-gigi",
      "skb-perawat-terampil",
      "skb-bidan",
      "skb-radiografer",
      "skb-asisten-apoteker",
      "skb-pranata-lab",
      "skb-penata-anestesi",
      "skb-teknisi-elektromedis",
      "skb-guru",
      "skb-jaksa",
      "skb-analis-hukum",
      "skb-pemeriksa-keimigrasian",
      "skb-auditor",
      "skb-analis-anggaran",
      "skb-pemeriksa-bpk",
      "skb-analis-keuangan",
      "skb-pranata-keuangan-apbn",
      "skb-statistisi",
      "skb-asisten-statistisi",
      "skb-surveyor-pemetaan",
      "skb-analis-kebijakan",
      "skb-arsiparis",
      "skb-pranata-humas",
      "skb-administrator-kesehatan",
      "skb-pranata-komputer",
      "skb-sandiman",
      "skb-forensik-digital",
      "skb-manggala-informatika",
      "skb-diplomat",
      "skb-pranata-informasi-diplomatik",
      "skb-analis-akuakultur",
      "skb-teknisi-akuakultur",
      "skb-teknisi-kesehatan-ikan",
      "skb-pengendali-hama-penyakit-ikan",
      "skb-penyuluh-pertanian",
      "skb-medik-veteriner",
      "skb-pengendali-opt",
      "skb-pengawas-koperasi",
      "skb-penyuluh-kb",
    ];
  return [packageSlug];
}

// ------------------------------------------------------------- peserta
type ParticipantRow = typeof schema.participants.$inferSelect;
type OrderRow = typeof schema.orders.$inferSelect;

function normalizeWhatsapp(raw: string): string {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("62")) digits = `0${digits.slice(2)}`;
  else if (digits.startsWith("8")) digits = `0${digits}`;
  return digits;
}

function validWhatsapp(raw: string): string {
  const wa = normalizeWhatsapp(raw);
  if (!/^08\d{8,11}$/.test(wa)) {
    throw new Error("Nomor WhatsApp tidak valid. Gunakan nomor aktif, contoh 081234567890.");
  }
  return wa;
}

function sameName(a: string, b: string): boolean {
  return a.trim().replace(/\s+/g, " ").toLowerCase() ===
    b.trim().replace(/\s+/g, " ").toLowerCase();
}

async function participantByWhatsapp(ctx: Ctx, whatsapp: string) {
  const db = ctx.db<typeof schema>();
  const rows = await db
    .select()
    .from(schema.participants)
    .where(eq(schema.participants.whatsapp, whatsapp))
    .limit(1);
  return rows[0] ?? null;
}

async function participantByToken(ctx: Ctx, token: string) {
  const clean = token.trim();
  if (!clean) return null;
  const db = ctx.db<typeof schema>();
  const hash = await sha256Hex(clean);
  const sessions = await db
    .select()
    .from(schema.participantSessions)
    .where(eq(schema.participantSessions.tokenHash, hash))
    .limit(1);
  const session = sessions[0];
  if (!session) return null;
  const rows = await db
    .select()
    .from(schema.participants)
    .where(eq(schema.participants.id, session.participantId))
    .limit(1);
  return rows[0] ?? null;
}

async function requireParticipant(ctx: Ctx, token: string): Promise<ParticipantRow> {
  const participant = await participantByToken(ctx, token);
  if (!participant) throw new Error("Sesi peserta tidak ditemukan. Daftar atau masuk lagi di menu Peserta.");
  return participant;
}

function makeSecretToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function createParticipantSession(ctx: Ctx, participantId: number): Promise<string> {
  const token = makeSecretToken();
  const db = ctx.db<typeof schema>();
  await db.insert(schema.participantSessions).values({
    tokenHash: await sha256Hex(token),
    participantId,
  });
  return token;
}

async function ordersForParticipant(ctx: Ctx, participant: ParticipantRow): Promise<OrderRow[]> {
  const db = ctx.db<typeof schema>();
  const all = await db.select().from(schema.orders).orderBy(desc(schema.orders.id));
  return all.filter(
    (o) => o.participantId === participant.id || normalizeWhatsapp(o.whatsapp) === participant.whatsapp,
  );
}

function entitlementFromOrders(orders: OrderRow[]) {
  const unlocks = new Set<string>();
  let member = false;
  for (const order of orders) {
    if (order.status !== "confirmed") continue;
    member = true;
    for (const slug of unlocksFor(order.packageSlug)) unlocks.add(slug);
  }
  const accessStatus = member
    ? "active"
    : orders.some((o) => o.status === "pending")
      ? "pending"
      : "none";
  return { member, unlocks: [...unlocks], accessStatus };
}

// Hasil tryout hanya boleh dibuka/diunduh pemiliknya: peserta yang login
// dan tercatat sebagai pemilik attempt, atau pemegang token hasil yang
// diterbitkan saat sesi tryout dimulai (termasuk peserta tamu/kode akses).
async function attemptForOwner(
  ctx: Ctx,
  attemptId: number,
  participantToken: string,
  resultToken: string,
): Promise<AttemptRow> {
  const db = ctx.db<typeof schema>();
  const rows = await db
    .select()
    .from(schema.attempts)
    .where(eq(schema.attempts.id, attemptId))
    .limit(1);
  const attempt = rows[0];
  if (!attempt || attempt.status !== "submitted") {
    throw new Error("Hasil tryout tidak ditemukan.");
  }
  const participant = await participantByToken(ctx, participantToken);
  const ownByAccount =
    participant !== null &&
    attempt.participantId !== null &&
    attempt.participantId === participant.id;
  const ownByToken =
    attempt.resultTokenHash !== null &&
    resultToken.trim().length > 0 &&
    (await sha256Hex(resultToken.trim())) === attempt.resultTokenHash;
  if (!ownByAccount && !ownByToken) {
    throw new Error(
      "Hasil ini hanya bisa dibuka oleh peserta yang mengerjakannya. Masuk dengan akun peserta pemilik hasil, atau buka dari riwayat di perangkat yang sama.",
    );
  }
  return attempt;
}

async function packageTitleFor(ctx: Ctx, slug: string): Promise<string> {
  const db = ctx.db<typeof schema>();
  const rows = await db
    .select()
    .from(schema.packages)
    .where(eq(schema.packages.slug, slug))
    .limit(1);
  return rows[0]?.title ?? slug;
}

async function participantPhotoUrl(ctx: Ctx, participant: ParticipantRow): Promise<string | null> {
  if (!participant.photoBlobKey) return null;
  try {
    return await ctx.blobs.getUrl(participant.photoBlobKey);
  } catch {
    return null;
  }
}

const participantOrderSchema = z.object({
  code: z.string(),
  packageTitle: z.string(),
  price: z.number(),
  status: z.string(),
  createdAt: z.string(),
});

const participantAttemptSchema = z.object({
  attemptId: z.number(),
  packageSlug: z.string(),
  packageTitle: z.string(),
  track: z.string(),
  score: z.number(),
  maxScore: z.number(),
  durationUsedSec: z.number(),
  submittedAt: z.string().nullable(),
  subscores: z.array(
    z.object({ name: z.string(), score: z.number(), maxScore: z.number() }),
  ),
});

const participantViewSchema = z.object({
  id: z.number(),
  name: z.string(),
  whatsapp: z.string(),
  photoUrl: z.string().nullable(),
  member: z.boolean(),
  accessStatus: z.string(),
  unlocks: z.array(z.string()),
  createdAt: z.string(),
  orders: z.array(participantOrderSchema),
  attempts: z.array(participantAttemptSchema),
});

async function participantView(ctx: Ctx, participant: ParticipantRow) {
  const db = ctx.db<typeof schema>();
  const orders = await ordersForParticipant(ctx, participant);
  const entitlement = entitlementFromOrders(orders);
  const pkgs = await db.select().from(schema.packages);
  const titleBySlug = new Map(pkgs.map((pkg) => [pkg.slug, pkg.title]));
  const attemptRows = await db
    .select()
    .from(schema.attempts)
    .where(eq(schema.attempts.participantId, participant.id))
    .orderBy(desc(schema.attempts.id));
  return {
    id: participant.id,
    name: participant.name,
    whatsapp: participant.whatsapp,
    photoUrl: await participantPhotoUrl(ctx, participant),
    member: entitlement.member,
    accessStatus: entitlement.accessStatus,
    unlocks: entitlement.unlocks,
    createdAt: participant.createdAt.toISOString(),
    orders: orders.map((o) => ({
      code: o.code,
      packageTitle: o.packageTitle,
      price: o.price,
      status: o.status,
      createdAt: o.createdAt.toISOString(),
    })),
    attempts: attemptRows
      .filter((a) => a.status === "submitted")
      .map((a) => ({
        attemptId: a.id,
        packageSlug: a.packageSlug,
        packageTitle: titleBySlug.get(a.packageSlug) ?? a.packageSlug,
        track: a.track,
        score: a.score,
        maxScore: a.maxScore,
        durationUsedSec: a.durationUsedSec,
        submittedAt: a.submittedAt ? a.submittedAt.toISOString() : null,
        subscores: (JSON.parse(a.subscoresJson) as Subscore[]).map((x) => ({
          name: x.name,
          score: x.score,
          maxScore: x.maxScore,
        })),
      })),
  };
}

async function hasAccess(
  ctx: Ctx,
  slug: string,
  code: string,
  participantToken = "",
): Promise<boolean> {
  const pkg = await findPackage(ctx, slug);
  if (pkg.isFree === 1) return true;
  const participant = await participantByToken(ctx, participantToken);
  if (participant) {
    const entitlement = entitlementFromOrders(await ordersForParticipant(ctx, participant));
    if (entitlement.unlocks.includes(slug)) return true;
  }
  const clean = code.trim().toUpperCase();
  if (!clean) return false;
  const db = ctx.db<typeof schema>();
  const rows = await db
    .select()
    .from(schema.orders)
    .where(eq(schema.orders.code, clean))
    .limit(1);
  const order = rows[0];
  if (!order || order.status !== "confirmed") return false;
  return unlocksFor(order.packageSlug).includes(slug);
}

// Keanggotaan menu Belajar: peserta login dengan pesanan terkonfirmasi,
// atau pemegang kode akses pesanan yang sudah terkonfirmasi.
async function isBelajarMember(
  ctx: Ctx,
  codes: string[],
  participantToken: string,
): Promise<boolean> {
  const participant = await participantByToken(ctx, participantToken);
  if (
    participant &&
    entitlementFromOrders(await ordersForParticipant(ctx, participant)).member
  ) {
    return true;
  }
  const db = ctx.db<typeof schema>();
  for (const raw of codes) {
    const code = raw.trim().toUpperCase();
    if (!code) continue;
    const rows = await db
      .select()
      .from(schema.orders)
      .where(eq(schema.orders.code, code))
      .limit(1);
    const order = rows[0];
    if (order && order.status === "confirmed") return true;
  }
  return false;
}

function makeOrderCode(): string {
  const alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  const body = [...bytes].map((b) => alphabet[b % alphabet.length]).join("");
  return `TL-${body}`;
}

// ------------------------------------------------------------------ actions
export const Actions = {
  getHome: defineAction({
    description:
      "Mengambil katalog paket tryout, info pembayaran, dan statistik peserta untuk halaman utama.",
    request: z.object({}),
    response: z.object({
      packages: z.array(packageSchema),
      paymentInfo: z.string(),
      waAdmin: z.string(),
      announcement: z.string(),
      stats: z.object({
        totalAttempts: z.number(),
        totalParticipants: z.number(),
      }),
    }),
    async handler(ctx) {
      const settings = await getSettings(ctx);
      const db = ctx.db<typeof schema>();
      const pkgs = await db
        .select()
        .from(schema.packages)
        .orderBy(schema.packages.sort);
      const submitted = await db
        .select()
        .from(schema.attempts)
        .where(eq(schema.attempts.status, "submitted"));
      const participants = new Set(
        submitted.map((a) => a.name.trim().toLowerCase()),
      );
      return {
        packages: pkgs
          .filter((p) => p.active === 1)
          .map((p) =>
            packageView(p, {
              apoteker: settings.skb_apoteker_soal === "80" ? 80 : 100,
              asistenApoteker:
                settings.skb_asisten_apoteker_soal === "80" ? 80 : 100,
            }),
          ),
        paymentInfo: settings.payment_info ?? "",
        waAdmin: settings.wa_admin ?? "",
        announcement: settings.announcement ?? "",
        stats: {
          totalAttempts: submitted.length,
          totalParticipants: participants.size,
        },
      };
    },
  }),

  registerParticipant: defineAction({
    description:
      "Peserta daftar atau masuk dengan nama dan nomor WhatsApp; nomor baru otomatis terdaftar, nomor lama langsung masuk.",
    request: z.object({
      name: z.string().trim().min(1, "Isi nama dulu.").max(60),
      whatsapp: z.string().trim().min(9, "Nomor WhatsApp tidak valid.").max(20),
    }),
    response: z.object({
      token: z.string(),
      created: z.boolean(),
      participant: participantViewSchema,
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const whatsapp = validWhatsapp(args.whatsapp);
      const db = ctx.db<typeof schema>();
      let participant = await participantByWhatsapp(ctx, whatsapp);
      let created = false;
      if (participant) {
        if (!sameName(participant.name, args.name)) {
          throw new Error(
            "Nomor WhatsApp ini sudah terdaftar dengan nama lain. Masukkan nama sesuai pendaftaran, atau hubungi admin bila lupa.",
          );
        }
      } else {
        const inserted = await db
          .insert(schema.participants)
          .values({ name: args.name.trim(), whatsapp })
          .returning();
        participant = inserted[0] ?? null;
        created = true;
        if (!participant) throw new Error("Gagal mendaftarkan peserta.");
      }
      const token = await createParticipantSession(ctx, participant.id);
      ctx.invalidateQueries();
      return { token, created, participant: await participantView(ctx, participant) };
    },
  }),

  getParticipant: defineAction({
    description:
      "Mengambil profil peserta yang sedang masuk: foto, status Akses Semua, pesanan, dan riwayat tryout.",
    request: z.object({ token: z.string().min(1).max(200) }),
    response: z.object({ participant: participantViewSchema }),
    async handler(ctx, args) {
      const participant = await requireParticipant(ctx, args.token);
      return { participant: await participantView(ctx, participant) };
    },
  }),

  updateParticipantName: defineAction({
    description: "Peserta mengubah nama tampilannya.",
    request: z.object({
      token: z.string().min(1).max(200),
      name: z.string().trim().min(1, "Isi nama dulu.").max(60),
    }),
    response: z.object({ participant: participantViewSchema }),
    async handler(ctx, args) {
      const participant = await requireParticipant(ctx, args.token);
      const db = ctx.db<typeof schema>();
      const updated = await db
        .update(schema.participants)
        .set({ name: args.name.trim(), updatedAt: new Date() })
        .where(eq(schema.participants.id, participant.id))
        .returning();
      const row = updated[0];
      if (!row) throw new Error("Gagal mengubah nama.");
      ctx.invalidateQueries();
      return { participant: await participantView(ctx, row) };
    },
  }),

  updateParticipantPhoto: defineAction({
    description: "Peserta mengganti foto profilnya.",
    request: z.object({
      token: z.string().min(1).max(200),
      dataBase64: z.string().min(1).max(3_000_000),
      mimeType: z.string().max(50),
    }),
    response: z.object({ participant: participantViewSchema }),
    async handler(ctx, args) {
      const participant = await requireParticipant(ctx, args.token);
      const allowed: Record<string, string> = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
      };
      const ext = allowed[args.mimeType];
      if (!ext) throw new Error("Foto harus berupa JPG, PNG, atau WebP.");
      let bytes: Uint8Array;
      try {
        const binary = atob(args.dataBase64);
        bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
      } catch {
        throw new Error("Foto tidak terbaca. Coba pilih foto lain.");
      }
      if (bytes.length === 0 || bytes.length > 2_000_000) {
        throw new Error("Ukuran foto terlalu besar. Pilih foto lain ya.");
      }
      const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8;
      const isPng =
        bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
      const isWebp =
        bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46;
      if (
        (args.mimeType === "image/jpeg" && !isJpeg) ||
        (args.mimeType === "image/png" && !isPng) ||
        (args.mimeType === "image/webp" && !isWebp)
      ) {
        throw new Error("File itu bukan foto yang valid. Pilih foto JPG, PNG, atau WebP.");
      }
      const key = `participants/${participant.id}/photo-${Date.now()}.${ext}`;
      await ctx.blobs.put(key, bytes, { contentType: args.mimeType });
      const db = ctx.db<typeof schema>();
      const updated = await db
        .update(schema.participants)
        .set({ photoBlobKey: key, updatedAt: new Date() })
        .where(eq(schema.participants.id, participant.id))
        .returning();
      const row = updated[0];
      if (!row) throw new Error("Gagal menyimpan foto.");
      if (participant.photoBlobKey && participant.photoBlobKey !== key) {
        try {
          await ctx.blobs.delete(participant.photoBlobKey);
        } catch {
          /* foto lama gagal dihapus tidak menggagalkan unggahan */
        }
      }
      ctx.invalidateQueries();
      return { participant: await participantView(ctx, row) };
    },
  }),

  removeParticipantPhoto: defineAction({
    description: "Peserta menghapus foto profilnya.",
    request: z.object({ token: z.string().min(1).max(200) }),
    response: z.object({ participant: participantViewSchema }),
    async handler(ctx, args) {
      const participant = await requireParticipant(ctx, args.token);
      const db = ctx.db<typeof schema>();
      const updated = await db
        .update(schema.participants)
        .set({ photoBlobKey: null, updatedAt: new Date() })
        .where(eq(schema.participants.id, participant.id))
        .returning();
      const row = updated[0];
      if (!row) throw new Error("Gagal menghapus foto.");
      if (participant.photoBlobKey) {
        try {
          await ctx.blobs.delete(participant.photoBlobKey);
        } catch {
          /* abaikan */
        }
      }
      ctx.invalidateQueries();
      return { participant: await participantView(ctx, row) };
    },
  }),

  logoutParticipant: defineAction({
    description: "Peserta keluar dari akunnya di perangkat ini.",
    request: z.object({ token: z.string().min(1).max(200) }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      await db
        .delete(schema.participantSessions)
        .where(eq(schema.participantSessions.tokenHash, await sha256Hex(args.token.trim())));
      return { ok: true };
    },
  }),

  getRanking: defineAction({
    description:
      "Mengambil papan peringkat (skor terbaik per peserta) untuk satu paket tryout.",
    request: z.object({ packageSlug: z.string().min(1).max(60) }),
    response: z.object({
      entries: z.array(
        z.object({
          rank: z.number(),
          name: z.string(),
          photoUrl: z.string().nullable(),
          score: z.number(),
          maxScore: z.number(),
          durationUsedSec: z.number(),
          submittedAt: z.string().nullable(),
        }),
      ),
      totalParticipants: z.number(),
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.attempts)
        .where(eq(schema.attempts.packageSlug, args.packageSlug));
      const submitted = rows
        .filter((r) => r.status === "submitted")
        .sort(
          (a, b) =>
            b.score - a.score || a.durationUsedSec - b.durationUsedSec,
        );
      const seen = new Set<string>();
      const best: AttemptRow[] = [];
      for (const r of submitted) {
        const key = r.name.trim().toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        best.push(r);
      }
      const participantRows = await db.select().from(schema.participants);
      const photoByParticipant = new Map<number, string | null>();
      for (const participant of participantRows) {
        photoByParticipant.set(participant.id, await participantPhotoUrl(ctx, participant));
      }
      return {
        entries: best.slice(0, 50).map((r, i) => ({
          rank: i + 1,
          name: r.name,
          photoUrl: r.participantId ? (photoByParticipant.get(r.participantId) ?? null) : null,
          score: r.score,
          maxScore: r.maxScore,
          durationUsedSec: r.durationUsedSec,
          submittedAt: r.submittedAt ? r.submittedAt.toISOString() : null,
        })),
        totalParticipants: best.length,
      };
    },
  }),

  startAttempt: defineAction({
    description:
      "Memulai sesi tryout: memvalidasi akses paket dan mengirim soal tanpa kunci jawaban.",
    request: z.object({
      packageSlug: z.string().min(1).max(60),
      name: z.string().trim().min(1, "Isi nama peserta dulu.").max(60),
      accessCode: z.string().max(30).default(""),
      participantToken: z.string().max(200).default(""),
    }),
    response: z.object({
      attemptId: z.number(),
      resultToken: z.string(),
      packageSlug: z.string(),
      packageTitle: z.string(),
      track: z.string(),
      durationMin: z.number(),
      questions: z.array(
        z.object({
          subtest: z.string(),
          passage: z.string().nullable(),
          stem: z.string(),
          options: z.array(z.string()),
        }),
      ),
    }),
    async handler(ctx, args) {
      const pkg = await findPackage(ctx, args.packageSlug);
      if (pkg.active !== 1) throw new Error("Paket ini sedang tidak aktif.");
      const exam = await resolveExam(ctx, args.packageSlug);
      if (!exam) throw new Error("Paket ini bukan paket soal langsung.");
      const participant = await participantByToken(ctx, args.participantToken);
      const allowed = await hasAccess(
        ctx,
        args.packageSlug,
        args.accessCode,
        args.participantToken,
      );
      if (!allowed) {
        throw new Error(
          "Tryout lengkap belum terbuka. Buka Akses Semua sekali bayar, lalu tunggu konfirmasi admin.",
        );
      }
      const db = ctx.db<typeof schema>();
      const resultToken = makeSecretToken();
      const inserted = await db
        .insert(schema.attempts)
        .values({
          packageId: pkg.id,
          packageSlug: pkg.slug,
          participantId: participant?.id ?? null,
          resultTokenHash: await sha256Hex(resultToken),
          track: exam.track,
          name: participant?.name ?? args.name.trim(),
        })
        .returning({ id: schema.attempts.id });
      const row = inserted[0];
      if (!row) throw new Error("Gagal memulai tryout.");
      return {
        attemptId: row.id,
        resultToken,
        packageSlug: pkg.slug,
        packageTitle: pkg.title,
        track: exam.track,
        durationMin: exam.durationMin,
        questions: exam.questions.map((q) => ({
          subtest: q.subtest,
          passage: q.passage ?? null,
          stem: q.stem,
          options: q.options,
        })),
      };
    },
  }),

  submitAttempt: defineAction({
    description:
      "Mengirim jawaban tryout, menghitung skor di server, dan mengembalikan hasil beserta pembahasan.",
    request: z.object({
      attemptId: z.number().int().positive(),
      resultToken: z.string().max(200).default(""),
      answers: z.array(z.number().int().min(0).max(4).nullable()).max(200),
    }),
    response: resultSchema,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.attempts)
        .where(eq(schema.attempts.id, args.attemptId))
        .limit(1);
      const attempt = rows[0];
      if (!attempt) throw new Error("Sesi tryout tidak ditemukan.");
      if (
        attempt.resultTokenHash !== null &&
        (await sha256Hex(args.resultToken.trim())) !== attempt.resultTokenHash
      ) {
        throw new Error("Sesi tryout ini bukan milikmu.");
      }
      if (attempt.status === "submitted") {
        return resultView(
          attempt,
          await packageTitleFor(ctx, attempt.packageSlug),
        );
      }
      const exam = examForAttempt(attempt.packageSlug, args.answers.length);
      if (!exam) throw new Error("Paket soal tidak ditemukan.");
      const answers = exam.questions.map((_, i) => args.answers[i] ?? null);
      const scored = scoreExam(exam, answers);
      const elapsedSec = Math.floor(
        (Date.now() - attempt.startedAt.getTime()) / 1000,
      );
      const durationUsedSec = Math.max(
        0,
        Math.min(elapsedSec, exam.durationMin * 60),
      );
      const updated = await db
        .update(schema.attempts)
        .set({
          answersJson: JSON.stringify(answers),
          score: scored.score,
          maxScore: scored.maxScore,
          correct: scored.correct,
          wrong: scored.wrong,
          blank: scored.blank,
          subscoresJson: JSON.stringify(scored.subscores),
          durationUsedSec,
          status: "submitted",
          submittedAt: new Date(),
        })
        .where(eq(schema.attempts.id, attempt.id))
        .returning();
      const row = updated[0];
      if (!row) throw new Error("Gagal menyimpan hasil.");
      ctx.invalidateQueries();
      return resultView(row, await packageTitleFor(ctx, row.packageSlug));
    },
  }),

  getResult: defineAction({
    description:
      "Mengambil hasil dan pembahasan tryout milik peserta yang login atau pemegang token hasil sesi tersebut.",
    request: z.object({
      attemptId: z.number().int().positive(),
      participantToken: z.string().max(200).default(""),
      resultToken: z.string().max(200).default(""),
    }),
    response: resultSchema,
    async handler(ctx, args) {
      const attempt = await attemptForOwner(
        ctx,
        args.attemptId,
        args.participantToken,
        args.resultToken,
      );
      return resultView(
        attempt,
        await packageTitleFor(ctx, attempt.packageSlug),
      );
    },
  }),

  downloadResultPdf: defineAction({
    description:
      "Membuat PDF hasil tryout (skor, jawaban, kunci, dan pembahasan) untuk diunduh peserta pemilik hasil tersebut.",
    request: z.object({
      attemptId: z.number().int().positive(),
      participantToken: z.string().max(200).default(""),
      resultToken: z.string().max(200).default(""),
    }),
    response: z.object({
      filename: z.string(),
      dataBase64: z.string(),
    }),
    async handler(ctx, args) {
      const attempt = await attemptForOwner(
        ctx,
        args.attemptId,
        args.participantToken,
        args.resultToken,
      );
      const view = resultView(
        attempt,
        await packageTitleFor(ctx, attempt.packageSlug),
      );
      const safeName =
        view.name
          .normalize("NFKD")
          .replace(/[^\w\s-]/g, "")
          .trim()
          .replace(/\s+/g, "-")
          .slice(0, 40) || "Peserta";
      return {
        filename: `Hasil-${view.packageSlug}-${safeName}.pdf`,
        dataBase64: buildResultPdfBase64(view),
      };
    },
  }),

  createOrder: defineAction({
    description:
      "Membuat pesanan Akses Semua sekali bayar dan mengembalikan kode pesanan beserta info pembayaran.",
    request: z.object({
      packageSlug: z.string().min(1).max(60),
      name: z.string().trim().min(1, "Isi nama dulu.").max(60),
      whatsapp: z
        .string()
        .trim()
        .min(9, "Nomor WhatsApp tidak valid.")
        .max(20),
      participantToken: z.string().max(200).default(""),
    }),
    response: z.object({
      code: z.string(),
      packageTitle: z.string(),
      price: z.number(),
      paymentInfo: z.string(),
      waAdmin: z.string(),
      participantToken: z.string().nullable(),
    }),
    async handler(ctx, args) {
      const pkg = await findPackage(ctx, args.packageSlug);
      if (pkg.slug !== "akses-semua") {
        throw new Error("Sekarang cukup satu pembayaran Akses Semua untuk membuka semuanya.");
      }
      if (pkg.active !== 1) throw new Error("Akses Semua sedang tidak aktif.");
      const settings = await getSettings(ctx);
      const db = ctx.db<typeof schema>();
      const whatsapp = validWhatsapp(args.whatsapp);
      let participant = await participantByToken(ctx, args.participantToken);
      let newToken: string | null = null;
      if (!participant) {
        participant = await participantByWhatsapp(ctx, whatsapp);
        if (participant && !sameName(participant.name, args.name)) {
          throw new Error(
            "Nomor WhatsApp ini sudah terdaftar dengan nama lain. Masuk dulu di menu Peserta, atau hubungi admin bila lupa.",
          );
        }
        if (!participant) {
          const inserted = await db
            .insert(schema.participants)
            .values({ name: args.name.trim(), whatsapp })
            .returning();
          participant = inserted[0] ?? null;
          if (!participant) throw new Error("Gagal mendaftarkan peserta.");
        }
        newToken = await createParticipantSession(ctx, participant.id);
      }
      const existingOrders = await ordersForParticipant(ctx, participant);
      if (entitlementFromOrders(existingOrders).unlocks.length >= 2) {
        throw new Error("Akses Semua kamu sudah aktif, tidak perlu membayar lagi.");
      }
      let code = makeOrderCode();
      for (let attempt = 0; attempt < 5; attempt++) {
        const clash = await db
          .select()
          .from(schema.orders)
          .where(eq(schema.orders.code, code))
          .limit(1);
        if (clash.length === 0) break;
        code = makeOrderCode();
      }
      await db.insert(schema.orders).values({
        code,
        packageId: pkg.id,
        packageSlug: pkg.slug,
        packageTitle: pkg.title,
        participantId: participant.id,
        name: participant.name,
        whatsapp: participant.whatsapp,
        price: pkg.price,
      });
      ctx.invalidateQueries();
      return {
        code,
        packageTitle: pkg.title,
        price: pkg.price,
        paymentInfo: settings.payment_info ?? "",
        waAdmin: settings.wa_admin ?? "",
        participantToken: newToken,
      };
    },
  }),

  checkAccess: defineAction({
    description:
      "Memeriksa status kode akses pesanan dan paket apa saja yang terbuka olehnya.",
    request: z.object({ code: z.string().trim().min(1).max(30) }),
    response: z.object({
      found: z.boolean(),
      status: z.string(),
      packageTitle: z.string(),
      unlocks: z.array(z.string()),
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.orders)
        .where(eq(schema.orders.code, args.code.trim().toUpperCase()))
        .limit(1);
      const order = rows[0];
      if (!order) {
        return { found: false, status: "not_found", packageTitle: "", unlocks: [] };
      }
      return {
        found: true,
        status: order.status,
        packageTitle: order.packageTitle,
        unlocks:
          order.status === "confirmed" ? unlocksFor(order.packageSlug) : [],
      };
    },
  }),


  getBelajar: defineAction({
    description:
      "Mengambil menu Belajar: daftar topik per subtes untuk semua pengunjung; materi lengkap dan video pembelajaran hanya untuk peserta Akses Semua yang terkonfirmasi.",
    request: z.object({
      codes: z.array(z.string().trim().max(30)).max(10).default([]),
      participantToken: z.string().max(200).default(""),
    }),
    response: z.object({
      member: z.boolean(),
      materiPdf: z.object({
        title: z.string(),
        description: z.string(),
        available: z.boolean(),
      }),
      pages: z.array(
        z.object({
          id: z.string(),
          track: z.string(),
          title: z.string(),
          subtitle: z.string(),
          info: z.array(z.object({ label: z.string(), value: z.string() })),
          intro: z.string(),
          tips: z.array(z.string()),
          topics: z.array(z.string()),
          sections: z.array(
            z.object({
              heading: z.string(),
              body: z.string(),
              points: z.array(z.string()),
              sync: z.string(),
              traps: z.array(z.string()),
              examples: z.array(
                z.object({
                  question: z.string(),
                  options: z.array(z.string()),
                  answerIndex: z.number(),
                  explanation: z.string(),
                }),
              ),
            }),
          ),
          syncNote: z.string(),
          sectionCount: z.number(),
          exampleCount: z.number(),
          videoCount: z.number(),
          related: z.array(
            z.object({
              slug: z.string(),
              subtest: z.string(),
              questionCount: z.number(),
            }),
          ),
          videos: z.array(
            z.object({
              title: z.string(),
              channel: z.string(),
              url: z.string(),
              embedId: z.string(),
              topic: z.string(),
              note: z.string().nullable(),
            }),
          ),
          links: z.array(z.object({ label: z.string(), url: z.string() })),
          aiVideo: z
            .object({
              sectionTitle: z.string(),
              title: z.string(),
              description: z.string(),
              clips: z.array(
                z.object({ key: z.string(), label: z.string() }),
              ),
            })
            .nullable(),
        }),
      ),
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const member = await isBelajarMember(
        ctx,
        args.codes,
        args.participantToken,
      );
      // Sinkronisasi halaman Belajar dengan soal tryout: subtes soal yang
      // dilatih halaman ini, beserta jumlah soalnya di tiap paket.
      const PAGE_SUBTEST: Record<string, string> = {
        twk: "TWK",
        tiu: "TIU",
        tkp: "TKP",
        pu: "Penalaran Umum",
        pk: "Kuantitatif",
        pm: "Kuantitatif",
        "lit-bi": "Literasi",
        "lit-bing": "Literasi",
        ppu: "Literasi",
        pbm: "Literasi",
      };
      const SKB_PAGE_SLUGS: Record<string, string[]> = {
        "skb-polhut": ["skb-polhut-gratis", "skb-polhut"],
        "skb-perawat": ["skb-perawat-gratis", "skb-perawat"],
        "skb-apoteker": ["skb-apoteker-gratis", "skb-apoteker"],
        "skb-dosen": ["skb-dosen-gratis", "skb-dosen"],
        "skb-polhut-pemula": ["skb-polhut-pemula-gratis", "skb-polhut-pemula"],
        "skb-polhut-terampil": ["skb-polhut-terampil-gratis", "skb-polhut-terampil"],
        "skb-manggala-agni": ["skb-manggala-agni-gratis", "skb-manggala-agni"],
        "skb-peh": ["skb-peh-gratis", "skb-peh"],
        "skb-penyuluh-kehutanan": [
          "skb-penyuluh-kehutanan-gratis",
          "skb-penyuluh-kehutanan",
        ],
        "skb-dokter": ["skb-dokter-gratis", "skb-dokter"],
        "skb-dokter-gigi": ["skb-dokter-gigi-gratis", "skb-dokter-gigi"],
        "skb-perawat-terampil": ["skb-perawat-terampil-gratis", "skb-perawat-terampil"],
        "skb-bidan": ["skb-bidan-gratis", "skb-bidan"],
        "skb-radiografer": ["skb-radiografer-gratis", "skb-radiografer"],
        "skb-asisten-apoteker": ["skb-asisten-apoteker-gratis", "skb-asisten-apoteker"],
        "skb-pranata-lab": ["skb-pranata-lab-gratis", "skb-pranata-lab"],
        "skb-penata-anestesi": ["skb-penata-anestesi-gratis", "skb-penata-anestesi"],
        "skb-teknisi-elektromedis": ["skb-teknisi-elektromedis-gratis", "skb-teknisi-elektromedis"],
        "skb-guru": ["skb-guru-gratis", "skb-guru"],
        "skb-jaksa": ["skb-jaksa-gratis", "skb-jaksa"],
        "skb-analis-hukum": ["skb-analis-hukum-gratis", "skb-analis-hukum"],
        "skb-pemeriksa-keimigrasian": [
          "skb-pemeriksa-keimigrasian-gratis",
          "skb-pemeriksa-keimigrasian",
        ],
        "skb-auditor": ["skb-auditor-gratis", "skb-auditor"],
        "skb-analis-anggaran": ["skb-analis-anggaran-gratis", "skb-analis-anggaran"],
        "skb-pemeriksa-bpk": ["skb-pemeriksa-bpk-gratis", "skb-pemeriksa-bpk"],
        "skb-analis-keuangan": ["skb-analis-keuangan-gratis", "skb-analis-keuangan"],
        "skb-pranata-keuangan-apbn": ["skb-pranata-keuangan-apbn-gratis", "skb-pranata-keuangan-apbn"],
        "skb-statistisi": ["skb-statistisi-gratis", "skb-statistisi"],
        "skb-asisten-statistisi": ["skb-asisten-statistisi-gratis", "skb-asisten-statistisi"],
        "skb-surveyor-pemetaan": ["skb-surveyor-pemetaan-gratis", "skb-surveyor-pemetaan"],
        "skb-analis-kebijakan": ["skb-analis-kebijakan-gratis", "skb-analis-kebijakan"],
        "skb-arsiparis": ["skb-arsiparis-gratis", "skb-arsiparis"],
        "skb-pranata-humas": ["skb-pranata-humas-gratis", "skb-pranata-humas"],
        "skb-administrator-kesehatan": [
          "skb-administrator-kesehatan-gratis",
          "skb-administrator-kesehatan",
        ],
        "skb-pranata-komputer": ["skb-pranata-komputer-gratis", "skb-pranata-komputer"],
        "skb-sandiman": ["skb-sandiman-gratis", "skb-sandiman"],
        "skb-forensik-digital": ["skb-forensik-digital-gratis", "skb-forensik-digital"],
        "skb-manggala-informatika": ["skb-manggala-informatika-gratis", "skb-manggala-informatika"],
        "skb-diplomat": ["skb-diplomat-gratis", "skb-diplomat"],
        "skb-pranata-informasi-diplomatik": ["skb-pranata-informasi-diplomatik-gratis", "skb-pranata-informasi-diplomatik"],
        "skb-analis-akuakultur": ["skb-analis-akuakultur-gratis", "skb-analis-akuakultur"],
        "skb-teknisi-akuakultur": ["skb-teknisi-akuakultur-gratis", "skb-teknisi-akuakultur"],
        "skb-teknisi-kesehatan-ikan": [
          "skb-teknisi-kesehatan-ikan-gratis",
          "skb-teknisi-kesehatan-ikan",
        ],
        "skb-pengendali-hama-penyakit-ikan": [
          "skb-pengendali-hama-penyakit-ikan-gratis",
          "skb-pengendali-hama-penyakit-ikan",
        ],
        "skb-penyuluh-pertanian": ["skb-penyuluh-pertanian-gratis", "skb-penyuluh-pertanian"],
        "skb-medik-veteriner": ["skb-medik-veteriner-gratis", "skb-medik-veteriner"],
        "skb-pengendali-opt": ["skb-pengendali-opt-gratis", "skb-pengendali-opt"],
        "skb-pengawas-koperasi": ["skb-pengawas-koperasi-gratis", "skb-pengawas-koperasi"],
        "skb-penyuluh-kb": ["skb-penyuluh-kb-gratis", "skb-penyuluh-kb"],
      };
      const relatedFor = (pageId: string, track: string) => {
        if (track === "skb") {
          return (SKB_PAGE_SLUGS[pageId] ?? []).map((slug) => ({
            slug,
            subtest: "Kemampuan Umum & Khusus",
            questionCount: EXAMS[slug]?.questions.length ?? 0,
          }));
        }
        const subtest = PAGE_SUBTEST[pageId];
        if (!subtest) return [];
        const slugs =
          track === "cpns"
            ? ["cpns-gratis", "cpns-premium"]
            : ["snbt-gratis", "snbt-premium"];
        return slugs.map((slug) => ({
          slug,
          subtest,
          questionCount: (EXAMS[slug]?.questions ?? []).filter(
            (q) => q.subtest === subtest,
          ).length,
        }));
      };
      return {
        member,
        materiPdf: {
          title: "Materi Lengkap (PDF)",
          description:
            "30 halaman A4 berisi materi TWK, TIU, TKP, semua subtes SNBT, info Formasi CPNS 2026, dan daftar video belajar. Simpan untuk belajar di rumah.",
          available: member,
        },
        pages: BELAJAR_PAGES.map((page) => {
          const open = member || page.id === "sumber-resmi";
          const aiVideo = BELAJAR_AI_VIDEOS[page.id];
          return {
            id: page.id,
            track: page.track,
            title: page.title,
            subtitle: page.subtitle,
            info: page.info,
            intro: open ? page.intro : "",
            tips: open ? page.tips : [],
            topics: page.topics,
            // Materi mendalam (termasuk contoh soal & jebakan) hanya untuk
            // member; non-member hanya melihat jumlah bagian/contohnya.
            sections: open
              ? (page.sections ?? []).map((sec) => ({
                  heading: sec.heading,
                  body: sec.body,
                  points: sec.points,
                  sync: sec.sync,
                  traps: sec.traps ?? [],
                  examples: sec.examples ?? [],
                }))
              : [],
            syncNote: page.syncNote ?? "",
            sectionCount: (page.sections ?? []).length,
            exampleCount: (page.sections ?? []).reduce(
              (n, sec) => n + (sec.examples?.length ?? 0),
              0,
            ),
            // Total video pembelajaran: video YouTube + klip video
            // AI/animasi buatan Tryout Lulus di halaman ini.
            videoCount: page.videos.length + (aiVideo?.clips.length ?? 0),
            related: relatedFor(page.id, page.track),
            videos: open
              ? page.videos.map((v) => ({ ...v, note: v.note ?? null }))
              : [],
            links: open ? page.links : [],
            // Video AI: judul terlihat semua pengunjung, daftar klip hanya
            // untuk member — pola kunci yang sama dengan video YouTube.
            aiVideo: aiVideo
              ? {
                  sectionTitle: aiVideo.sectionTitle,
                  title: aiVideo.title,
                  description: aiVideo.description,
                  clips: open ? aiVideo.clips : [],
                }
              : null,
          };
        }),
      };
    },
  }),

  downloadMateriPdf: defineAction({
    description:
      "Mengunduh PDF Materi Lengkap Tryout Lulus untuk peserta Akses Semua yang terkonfirmasi.",
    request: z.object({
      codes: z.array(z.string().trim().max(30)).max(10).default([]),
      participantToken: z.string().max(200).default(""),
    }),
    response: z.object({
      filename: z.string(),
      dataBase64: z.string(),
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const member = await isBelajarMember(
        ctx,
        args.codes,
        args.participantToken,
      );
      if (!member) {
        throw new Error(
          "PDF Materi Lengkap khusus peserta Akses Semua. Aktifkan akses dulu untuk mengunduhnya.",
        );
      }
      return {
        filename: MATERI_PDF_FILENAME,
        dataBase64: MATERI_PDF_BASE64,
      };
    },
  }),

  getAiVideoClip: defineAction({
    description:
      "Mengambil satu klip video pembelajaran AI/animasi Tryout Lulus untuk peserta Akses Semua yang terkonfirmasi; berkasnya tidak tersedia sebagai aset publik.",
    request: z.object({
      key: z.string().trim().min(1).max(60),
      codes: z.array(z.string().trim().max(30)).max(10).default([]),
      participantToken: z.string().max(200).default(""),
    }),
    response: z.object({
      key: z.string(),
      mimeType: z.string(),
      dataBase64: z.string(),
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const member = await isBelajarMember(
        ctx,
        args.codes,
        args.participantToken,
      );
      if (!member) {
        throw new Error(
          "Video ini khusus peserta Akses Semua. Aktifkan akses dulu untuk memutarnya.",
        );
      }
      const dataBase64 = AI_VIDEO_CLIP_DATA[args.key];
      if (!dataBase64) {
        throw new Error("Klip video tidak ditemukan.");
      }
      return { key: args.key, mimeType: "video/mp4", dataBase64 };
    },
  }),

  adminPreviewQuestions: defineAction({
    description:
      "Admin membuka dan melihat semua soal satu paket (gratis maupun lengkap) beserta kunci dan pembahasannya, tanpa perlu membeli.",
    request: z.object({
      password: z.string().min(1).max(100),
      packageSlug: z.string().min(1).max(60),
    }),
    response: z.object({
      packageSlug: z.string(),
      questions: z.array(
        z.object({
          subtest: z.string(),
          passage: z.string().nullable(),
          stem: z.string(),
          options: z.array(z.string()),
          answer: z.number(),
          weights: z.array(z.number()).nullable(),
          explanation: z.string(),
        }),
      ),
    }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      const exam = await resolveExam(ctx, args.packageSlug);
      if (!exam) throw new Error("Paket soal tidak ditemukan.");
      return {
        packageSlug: args.packageSlug,
        questions: exam.questions.map((q) => ({
          subtest: q.subtest,
          passage: q.passage ?? null,
          stem: q.stem,
          options: q.options,
          answer: q.answer,
          weights: q.weights ?? null,
          explanation: q.explanation,
        })),
      };
    },
  }),

  // -------------------------------------------------------------- admin
  adminStatus: defineAction({
    description:
      "Memeriksa apakah kata sandi admin sudah dibuat oleh pemilik situs.",
    request: z.object({}),
    response: z.object({ configured: z.boolean() }),
    async handler(ctx) {
      const settings = await getSettings(ctx);
      return { configured: Boolean(settings.admin_password_hash) };
    },
  }),

  adminSetup: defineAction({
    description:
      "Pemilik situs membuat kata sandi admin pertama kali; hanya bisa dilakukan sekali sebelum kata sandi ada.",
    request: z.object({
      password: z
        .string()
        .min(6, "Kata sandi minimal 6 karakter.")
        .max(100),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      const settings = await getSettings(ctx);
      if (settings.admin_password_hash) {
        throw new Error(
          "Kata sandi admin sudah dibuat. Masuk dengan kata sandi tersebut.",
        );
      }
      const db = ctx.db<typeof schema>();
      const hash = await sha256Hex(args.password);
      await db
        .insert(schema.settings)
        .values({ key: "admin_password_hash", value: hash })
        .onConflictDoUpdate({
          target: schema.settings.key,
          set: { value: hash },
        });
      return { ok: true };
    },
  }),

  adminLogin: defineAction({
    description: "Memverifikasi kata sandi admin.",
    request: z.object({ password: z.string().min(1).max(100) }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      return { ok: true };
    },
  }),

  adminGet: defineAction({
    description:
      "Mengambil data panel admin: paket Akses Semua, pesanan, peserta terdaftar, hasil tryout, dan pengaturan.",
    request: z.object({ password: z.string().min(1).max(100) }),
    response: z.object({
      packages: z.array(packageSchema),
      orders: z.array(
        z.object({
          id: z.number(),
          code: z.string(),
          packageTitle: z.string(),
          name: z.string(),
          whatsapp: z.string(),
          price: z.number(),
          status: z.string(),
          createdAt: z.string(),
        }),
      ),
      participants: z.array(
        z.object({
          id: z.number(),
          name: z.string(),
          whatsapp: z.string(),
          photoUrl: z.string().nullable(),
          accessStatus: z.string(),
          attemptCount: z.number(),
          createdAt: z.string(),
        }),
      ),
      attempts: z.array(
        z.object({
          id: z.number(),
          packageSlug: z.string(),
          name: z.string(),
          score: z.number(),
          maxScore: z.number(),
          durationUsedSec: z.number(),
          submittedAt: z.string().nullable(),
        }),
      ),
      stats: z.object({
        revenue: z.number(),
        ordersPending: z.number(),
        ordersConfirmed: z.number(),
        totalAttempts: z.number(),
        totalParticipants: z.number(),
        registeredParticipants: z.number(),
      }),
      settings: z.object({
        paymentInfo: z.string(),
        waAdmin: z.string(),
        announcement: z.string(),
        skbApotekerSoal: z.string(),
        skbAsistenApotekerSoal: z.string(),
      }),
    }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      const settings = await getSettings(ctx);
      const db = ctx.db<typeof schema>();
      const pkgs = await db
        .select()
        .from(schema.packages)
        .orderBy(schema.packages.sort);
      const orders = await db
        .select()
        .from(schema.orders)
        .orderBy(desc(schema.orders.id));
      const attempts = await db
        .select()
        .from(schema.attempts)
        .orderBy(desc(schema.attempts.id))
        .limit(100);
      const submitted = attempts.filter((a) => a.status === "submitted");
      const allSubmitted = await db
        .select()
        .from(schema.attempts)
        .where(eq(schema.attempts.status, "submitted"));
      const participantRows = await db
        .select()
        .from(schema.participants)
        .orderBy(desc(schema.participants.id));
      const participants = [];
      for (const participant of participantRows) {
        const participantOrders = orders.filter(
          (o) =>
            o.participantId === participant.id ||
            normalizeWhatsapp(o.whatsapp) === participant.whatsapp,
        );
        participants.push({
          id: participant.id,
          name: participant.name,
          whatsapp: participant.whatsapp,
          photoUrl: await participantPhotoUrl(ctx, participant),
          accessStatus: entitlementFromOrders(participantOrders).accessStatus,
          attemptCount: allSubmitted.filter((a) => a.participantId === participant.id).length,
          createdAt: participant.createdAt.toISOString(),
        });
      }
      return {
        packages: pkgs.map((p) =>
          packageView(p, {
              apoteker: settings.skb_apoteker_soal === "80" ? 80 : 100,
              asistenApoteker:
                settings.skb_asisten_apoteker_soal === "80" ? 80 : 100,
            }),
        ),
        orders: orders.map((o) => ({
          id: o.id,
          code: o.code,
          packageTitle: o.packageTitle,
          name: o.name,
          whatsapp: o.whatsapp,
          price: o.price,
          status: o.status,
          createdAt: o.createdAt.toISOString(),
        })),
        participants,
        attempts: submitted.map((a) => ({
          id: a.id,
          packageSlug: a.packageSlug,
          name: a.name,
          score: a.score,
          maxScore: a.maxScore,
          durationUsedSec: a.durationUsedSec,
          submittedAt: a.submittedAt ? a.submittedAt.toISOString() : null,
        })),
        stats: {
          revenue: orders
            .filter((o) => o.status === "confirmed")
            .reduce((sum, o) => sum + o.price, 0),
          ordersPending: orders.filter((o) => o.status === "pending").length,
          ordersConfirmed: orders.filter((o) => o.status === "confirmed")
            .length,
          totalAttempts: allSubmitted.length,
          totalParticipants: new Set(
            allSubmitted.map((a) => a.name.trim().toLowerCase()),
          ).size,
          registeredParticipants: participantRows.length,
        },
        settings: {
          paymentInfo: settings.payment_info ?? "",
          waAdmin: settings.wa_admin ?? "",
          announcement: settings.announcement ?? "",
          skbApotekerSoal: settings.skb_apoteker_soal === "80" ? "80" : "100",
          skbAsistenApotekerSoal:
            settings.skb_asisten_apoteker_soal === "80" ? "80" : "100",
        },
      };
    },
  }),

  adminUpdatePackage: defineAction({
    description:
      "Admin mengubah nama, deskripsi, harga, harga coret, dan status aktif sebuah paket.",
    request: z.object({
      password: z.string().min(1).max(100),
      slug: z.string().min(1).max(60),
      title: z.string().trim().min(1).max(80),
      description: z.string().trim().min(1).max(300),
      price: z.number().int().min(0).max(100_000_000),
      comparePrice: z.number().int().min(0).max(100_000_000),
      active: z.boolean(),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      const pkg = await findPackage(ctx, args.slug);
      const db = ctx.db<typeof schema>();
      await db
        .update(schema.packages)
        .set({
          title: args.title,
          description: args.description,
          price: pkg.isFree === 1 ? 0 : args.price,
          comparePrice: args.comparePrice,
          active: args.active ? 1 : 0,
        })
        .where(eq(schema.packages.slug, args.slug));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  adminUpdateSettings: defineAction({
    description:
      "Admin mengubah info pembayaran, nomor WhatsApp admin, dan pengumuman halaman utama.",
    request: z.object({
      password: z.string().min(1).max(100),
      paymentInfo: z.string().trim().max(1000),
      waAdmin: z.string().trim().max(20),
      announcement: z.string().trim().max(300),
      skbApotekerSoal: z.enum(["80", "100"]).default("100"),
      skbAsistenApotekerSoal: z.enum(["80", "100"]).default("100"),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      await ensureSeed(ctx);
      const db = ctx.db<typeof schema>();
      const pairs: [string, string][] = [
        ["payment_info", args.paymentInfo],
        ["wa_admin", args.waAdmin],
        ["announcement", args.announcement],
        ["skb_apoteker_soal", args.skbApotekerSoal],
        ["skb_asisten_apoteker_soal", args.skbAsistenApotekerSoal],
      ];
      for (const [key, value] of pairs) {
        await db
          .insert(schema.settings)
          .values({ key, value })
          .onConflictDoUpdate({ target: schema.settings.key, set: { value } });
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  adminOrderAction: defineAction({
    description:
      "Admin mengonfirmasi, menolak, atau menghapus pesanan paket.",
    request: z.object({
      password: z.string().min(1).max(100),
      orderId: z.number().int().positive(),
      action: z.enum(["confirm", "reject", "delete"]),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      const db = ctx.db<typeof schema>();
      if (args.action === "delete") {
        await db
          .delete(schema.orders)
          .where(eq(schema.orders.id, args.orderId));
      } else {
        await db
          .update(schema.orders)
          .set({
            status: args.action === "confirm" ? "confirmed" : "rejected",
            confirmedAt: args.action === "confirm" ? new Date() : null,
          })
          .where(eq(schema.orders.id, args.orderId));
      }
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  adminDeleteAttempt: defineAction({
    description: "Admin menghapus satu hasil tryout peserta (misalnya dari ranking).",
    request: z.object({
      password: z.string().min(1).max(100),
      attemptId: z.number().int().positive(),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      const db = ctx.db<typeof schema>();
      await db
        .delete(schema.attempts)
        .where(eq(schema.attempts.id, args.attemptId));
      ctx.invalidateQueries();
      return { ok: true };
    },
  }),

  adminChangePassword: defineAction({
    description: "Admin mengganti kata sandi panel admin.",
    request: z.object({
      password: z.string().min(1).max(100),
      newPassword: z.string().min(6, "Kata sandi baru minimal 6 karakter.").max(100),
    }),
    response: z.object({ ok: z.boolean() }),
    async handler(ctx, args) {
      await verifyAdmin(ctx, args.password);
      const db = ctx.db<typeof schema>();
      const hash = await sha256Hex(args.newPassword);
      await db
        .insert(schema.settings)
        .values({ key: "admin_password_hash", value: hash })
        .onConflictDoUpdate({
          target: schema.settings.key,
          set: { value: hash },
        });
      return { ok: true };
    },
  }),
} satisfies ActionsModule;
