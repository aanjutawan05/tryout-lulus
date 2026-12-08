# Deploy "Tryout Lulus" ke Hostinger (tryout.aanjutawan.pro)

Paket ini = build v4 yang sudah jadi + adapter `server.mjs`. **Tidak ada
langkah build.** Yang dibutuhkan di server: Node.js 20, `npm install`,
env var, dan startup file `server.mjs`.

> Subdomain `tryout.aanjutawan.pro` harus sudah ada di akun Hostinger
> (aanjutawan.pro, Cloud Startup). Bila belum ada, buat dulu di
> hPanel → Domains → Subdomains → `tryout` → domain `aanjutawan.pro`.

## 1. Buat aplikasi Node.js

1. Di hPanel, buka **Websites → tryout.aanjutawan.pro → Dashboard**
   (atau **File Manager**).
2. Buat aplikasi Node.js baru bila belum ada: **Websites → Add Website →
   Web App → Node.js** (atau di dashboard subdomain: **Node.js**).
   - **Node.js version: 20.x** (18/22/24 juga bisa, tapi 20 yang ditargetkan).
   - **Application root / folder aplikasi:** folder subdomain
     `tryout.aanjutawan.pro` (hPanel yang menentukan path persisnya,
     contoh: `/home/u877205344/domains/tryout.aanjutawan.pro`).
   - **Startup file: `server.mjs`**
   - **Application mode: production**

## 2. Isi kode dari GitHub

Repo: `https://github.com/aanjutawan05/tryout-lulus` (berisi source +
`server.mjs` + `client/dist/` + `server/dist/` + `drizzle/` +
`.env.example`).

- Bila hPanel menyediakan **Git deployment**, arahkan ke repo di atas,
  branch `main`, startup file `server.mjs`.
- Atau clone manual lewat terminal/SSH di folder aplikasi:

```bash
git clone https://github.com/aanjutawan05/tryout-lulus.git .
npm install
```

Jangan jalankan `npm run build` — tidak ada build step di paket ini
(`dist/` sudah jadi di repo). Update berikutnya: `git pull` + redeploy
(lihat langkah 5).

## 3. Install dependensi

Di hPanel → aplikasi Node.js → **terminal / SSH** (atau menu install
yang disediakan hPanel), jalankan dari folder aplikasi:

```bash
npm install
```

Dependensi runtime: `drizzle-orm 0.45.2` + `@libsql/client 0.14.0`
(`package-lock.json` ikut di repo, jadi versi terkunci).

## 4. Isi environment variables

Di hPanel → aplikasi Node.js → **Environment Variables**, isi:

| Variabel | Nilai |
| --- | --- |
| `STORAGE_DIR` | Path absolut folder data, contoh `/home/u877205344/tryout-lulus-data` (sesuaikan username/path dari hPanel). Folder ini menyimpan `app.db` — jangan dihapus saat redeploy. |
| `NODE_ENV` | `production` |
| `PORT` | **Diisi otomatis oleh Hostinger** — jangan isi manual. |

Catatan:

- **Jangan buat file `.env` di server** bila hPanel sudah menyediakan
  Environment Variables — pakai menu itu. File `.env` hanya untuk uji lokal.
- `STORAGE_DIR` harus writable oleh proses Node. Folder dibuat otomatis
  saat startup; database mulai kosong (paket, soal, dan info pembayaran
  di-seed otomatis dari kode saat pertama jalan).
- **Kata sandi admin TIDAK ada di env var**: dibuat sekali lewat form
  setup saat pertama kali membuka tab Admin di situs, tersimpan (hash)
  di `app.db`, dan dipakai untuk Preview Soal + konfirmasi pesanan.
  Tanpa kata sandi admin, pesanan tidak bisa dikonfirmasi.
- Info pembayaran default (QRIS Aanjutawan Store + bank/e-wallet)
  sudah termasuk di paket dan bisa diubah dari panel admin
  (Pengaturan → Info Pembayaran).

## 5. Deploy / redeploy

1. Pastikan **Startup file** = `server.mjs`.
2. Untuk deploy pertama dan setiap update berikutnya, klik
   **"Simpan dan deploy ulang"** di pengaturan aplikasi Node.js.
   **JANGAN pakai tombol Restart di dashboard** — Restart tidak
   me-restart proses Node dengan benar.
3. Tunggu sampai status **Selesai** dan deployment berstatus
   **"Saat ini"**, lalu cek log sampai muncul `ready`. Log startup
   yang benar:
   - `loaded 18 actions from server/dist/actions.js`
   - `Tryout Lulus listening on 0.0.0.0:<PORT> ...` lalu `ready`
   - Bila database baru: `migration applied: 0001_initial.sql` lalu
     `migration applied: 0002_tryout_core_tables.sql`

## 6. Verifikasi (lakukan semua, dari HP + laptop)

1. `https://tryout.aanjutawan.pro/` membuka halaman (judul
   "Tryout Lulus", dashboard biru-putih gaya EduNova).
2. `https://tryout.aanjutawan.pro/healthz` menampilkan JSON
   (`ok: true`, `actions: 18`).
3. Menu **Formasi** menampilkan banner pendaftaran CPNS 2026 dan
   daftar instansi.
4. Menu **Belajar** menampilkan 11 halaman materi; materi mendalam
   terkunci untuk pengunjung gratis.
5. Tryout gratis CPNS bisa dimulai dan diselesaikan (24 soal + hasil
   dan pembahasan).
6. Tryout premium terkunci tanpa kode akses (pesan bahwa paket belum
   terbuka).
7. Buat pesanan paket premium → modal pembayaran menampilkan poster
   QRIS dan daftar bank/e-wallet dengan tombol salin → tombol
   konfirmasi WhatsApp admin aktif.
8. Tab **Admin** pertama kali meminta pembuatan kata sandi admin;
   setelah dibuat, login admin membuka panel (Preview Soal, pesanan,
   paket, pengaturan).
9. Alur order → konfirmasi admin → kode akses aktif → premium terbuka
   (uji dengan satu pesanan percobaan, lalu hapus/tolak pesanan
   percobaan itu dari panel admin).

## 7. Bila ada yang gagal

- **Halaman tidak terbuka / 503:** cek log aplikasi hPanel; pastikan
  `npm install` selesai dan startup file `server.mjs`.
- **`/healthz` 404 atau halaman 403:** startup file mungkin kosong —
  isi `server.mjs` di pengaturan aplikasi lalu **"Simpan dan deploy
  ulang"**.
- **Error database saat pertama jalan:** pastikan `STORAGE_DIR`
  terisi dan writable; hapus `app.db` yang rusak di `STORAGE_DIR`
  (hanya bila belum ada data produksi!) lalu redeploy — migrasi
  berjalan ulang dari nol.
- **Pesanan tidak bisa dikonfirmasi:** kata sandi admin belum dibuat —
  buat dulu lewat tab Admin di situs.

## Yang TIDAK boleh dilakukan

- Jangan commit/upload `.env`, `data/`, `*.db`, atau `blobs/` ke GitHub —
  berisi data pelanggan (nama + nomor WhatsApp) dan hash kata sandi admin.
- Jangan ubah `client/dist/` atau `server/dist/` dengan tangan — rebuild
  hanya lewat builder Muse, lalu paket ulang.
- Jangan pernah membagikan kata sandi admin di chat, issue, atau laporan.
- Jangan menghapus isi `STORAGE_DIR` saat redeploy — di sanalah
  `app.db` produksi tinggal.
