CREATE TABLE participants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  whatsapp TEXT NOT NULL UNIQUE,
  photo_blob_key TEXT,
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE participant_sessions (
  token_hash TEXT PRIMARY KEY,
  participant_id INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
--> statement-breakpoint
ALTER TABLE orders ADD COLUMN participant_id INTEGER;
--> statement-breakpoint
ALTER TABLE attempts ADD COLUMN participant_id INTEGER;
--> statement-breakpoint
INSERT OR IGNORE INTO packages (slug, track, title, description, price, compare_price, is_free, active, sort, created_at)
VALUES ('akses-semua', 'bundle', 'Akses Semua Tryout Lulus', 'Sekali bayar untuk membuka semua tryout lengkap dan menu Belajar (materi + video pembelajaran).', 50000, 0, 0, 1, 5, CAST(strftime('%s', 'now') AS INTEGER) * 1000);
--> statement-breakpoint
UPDATE packages SET price = 50000, active = 1 WHERE slug = 'akses-semua';
--> statement-breakpoint
UPDATE packages SET active = 0 WHERE slug = 'bundle-premium';
--> statement-breakpoint
UPDATE packages SET price = 0, compare_price = 0 WHERE slug IN ('cpns-premium', 'snbt-premium');
--> statement-breakpoint
UPDATE packages SET title = 'Tryout CPNS Paket 1', description = 'Paket 1 simulasi SKD format CAT asli: 110 soal (TWK 30, TIU 35, TKP 45) dalam 100 menit, pembahasan lengkap, dan indikator passing grade. Termasuk dalam Akses Semua.'
WHERE slug = 'cpns-premium' AND title = 'Tryout CPNS Premium';
--> statement-breakpoint
UPDATE packages SET title = 'Tryout SNBT Lengkap', description = '120 soal Penalaran Umum, Kuantitatif, dan Literasi (termasuk teks bahasa Inggris) dengan pembahasan lengkap. Termasuk dalam Akses Semua.'
WHERE slug = 'snbt-premium' AND title = 'Tryout SNBT Premium';
--> statement-breakpoint
UPDATE packages SET title = 'Tryout CPNS Paket 1' WHERE slug = 'cpns-premium' AND title = 'Tryout CPNS Lengkap';
--> statement-breakpoint
INSERT OR IGNORE INTO packages (slug, track, title, description, price, compare_price, is_free, active, sort, created_at) VALUES
('cpns-paket-2', 'cpns', 'Tryout CPNS Paket 2', 'Paket 2 simulasi SKD format CAT asli: 110 soal baru (TWK 30, TIU 35, TKP 45) dalam 100 menit, pembahasan lengkap, dan indikator passing grade. Termasuk dalam Akses Semua.', 0, 0, 0, 1, 7, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
('cpns-paket-3', 'cpns', 'Tryout CPNS Paket 3', 'Paket 3 simulasi SKD format CAT asli: 110 soal baru (TWK 30, TIU 35, TKP 45) dalam 100 menit, pembahasan lengkap, dan indikator passing grade. Termasuk dalam Akses Semua.', 0, 0, 0, 1, 8, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
('cpns-paket-4', 'cpns', 'Tryout CPNS Paket 4', 'Paket 4 simulasi SKD format CAT asli: 110 soal baru (TWK 30, TIU 35, TKP 45) dalam 100 menit, pembahasan lengkap, dan indikator passing grade. Termasuk dalam Akses Semua.', 0, 0, 0, 1, 9, CAST(strftime('%s', 'now') AS INTEGER) * 1000),
('cpns-paket-5', 'cpns', 'Tryout CPNS Paket 5', 'Paket 5 simulasi SKD format CAT asli: 110 soal baru (TWK 30, TIU 35, TKP 45) dalam 100 menit, pembahasan lengkap, dan indikator passing grade. Termasuk dalam Akses Semua.', 0, 0, 0, 1, 10, CAST(strftime('%s', 'now') AS INTEGER) * 1000);
