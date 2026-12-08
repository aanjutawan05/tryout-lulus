# Tryout Lulus

Platform tryout online CPNS (TWK, TIU, TKP) dan SNBT (Penalaran Umum,
Kuantitatif, Literasi) berbahasa Indonesia, lengkap dengan timer,
pembahasan soal, skor, ranking, menu Belajar, dan daftar formasi CPNS
yang sedang dibuka.
Live: [tryout.aanjutawan.pro](https://tryout.aanjutawan.pro)

## Fitur

- **Tryout CPNS format CAT asli**: 110 soal (TWK 30, TIU 35, TKP 45),
  100 menit, indikator passing grade (TWK 65, TIU 80, TKP 166).
- **Tryout SNBT**: 120 soal (Penalaran Umum, Kuantitatif, Literasi),
  120 menit.
- **Paket gratis** 24 soal per track sebagai contoh; **Premium
  Rp29.000** per track; **Bundle CPNS + SNBT Rp49.000**. Harga bisa
  diubah admin.
- **Menu Belajar**: 11 halaman materi (TWK, TIU, TKP, PU, PK, Literasi
  BI, Literasi Inggris, Penalaran Matematika, PPU, PBM) + Sumber Resmi,
  dengan video pembelajaran dan checklist topik; materi tersinkron
  dengan soal tryout.
- **Formasi CPNS**: daftar formasi yang sedang dibuka (CPNS 2026:
  154.052 formasi, 24 instansi pusat) dengan filter instansi dan
  jenjang pendidikan, plus tautan resmi SSCASN/BKN.
- **Pembayaran**: QRIS Aanjutawan Store + Bank BCA/Jago/SeaBank/BNI dan
  e-wallet GoPay/DANA/OVO, dengan tombol salin nomor dan konfirmasi
  via WhatsApp admin.
- **Kode akses**: pembeli menerima kode pesanan saat order; kode aktif
  sebagai kode akses setelah admin mengonfirmasi pembayaran.
- **Panel admin**: Preview Soal (membuka semua soal gratis + premium),
  kelola paket dan harga, konfirmasi/tolak pesanan, ubah info
  pembayaran dan nomor WhatsApp admin, lihat peserta dan pendapatan.

## Stack

- **Bun** + **TypeScript**
- **React 19** (client)
- **drizzle-orm** + **SQLite** (server)
- **Tailwind CSS 4**

## Menjalankan lokal

```bash
bun install
bun run build        # build server + client
bun run typecheck    # cek tipe client & server
```

Repo ini adalah source publik dari sebuah Hatch space; server dijalankan
oleh runtime space (entry `client/dist/index.html`, lihat `space.json`).
Untuk menjalankan di server sendiri / Hostinger, lihat
[DEPLOY.md](DEPLOY.md).

## Konfigurasi

Salin `.env.example` menjadi `.env` dan isi nilainya:

```bash
cp .env.example .env
```

| Variabel | Keterangan |
| --- | --- |
| `PORT` | Port server (default `3000`) |
| `STORAGE_DIR` | Direktori data SQLite (default `./data`) |
| `NODE_ENV` | `production` |

> Catatan: kata sandi admin **tidak** ada di env var. Pemilik membuatnya
> sekali lewat form setup saat pertama kali membuka tab Admin di situs;
> kata sandi tersimpan (hash) di database dan tidak pernah ditampilkan
> lagi.

## Keamanan

**Kata sandi tidak pernah di-commit.** File `.env`, database (`*.db`),
dan folder penyimpanan sudah ada di `.gitignore`. Info pembayaran yang
tampil di situs adalah data pembayaran publik milik pemilik (QRIS +
rekening bank/e-wallet) yang memang dimaksudkan untuk dilihat pembeli.
Jangan pernah menempel kata sandi admin di issue, commit, atau file
apa pun di repo ini.
