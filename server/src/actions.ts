import {
defineAction,
z,
type ActionsModule,
type Ctx,
} from "@hatch/space-sdk";
import { desc, eq } from "drizzle-orm";
import * as schema from "./schema";
import { EXAMS, type ExamDef } from "./questions";
import { BELAJAR_PAGES } from "./belajar";

// ------------------------------------------------------------------ seeding
const DEFAULT_PACKAGES = [
  {
    slug: "cpns-gratis",
    track: "cpns" as const,
    title: "Tryout CPNS Gratis",
    description:
      "Simulasi mini SKD: TWK, TIU, dan TKP. Cocok untuk mengukur kemampuan awal sebelum ambil paket premium.",
    price: 0,
    comparePrice: 0,
    isFree: 1,
    active: 1,
    sort: 1,
  },
  {
    slug: "cpns-premium",
    track: "cpns" as const,
    title: "Tryout CPNS Premium",
    description:
      "Simulasi SKD format CAT asli: 110 soal (TWK 30, TIU 35, TKP 45) dalam 100 menit, pembahasan lengkap, indikator passing grade, plus menu Belajar berisi materi & video pembelajaran.",
    price: 29000,
    comparePrice: 59000,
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
    title: "Tryout SNBT Premium",
    description:
      "120 soal Penalaran Umum, Kuantitatif, dan Literasi (termasuk teks bahasa Inggris) dengan pembahasan lengkap, plus menu Belajar berisi materi & video pembelajaran.",
    price: 29000,
    comparePrice: 59000,
    isFree: 0,
    active: 1,
    sort: 4,
  },
  {
    slug: "bundle-premium",
    track: "bundle" as const,
    title: "Bundle CPNS + SNBT",
    description:
      "Sekali bayar, membuka Tryout CPNS Premium (110 soal), Tryout SNBT Premium (120 soal), dan menu Belajar sekaligus. Paling hemat untuk dua target.",
    price: 49000,
    comparePrice: 118000,
    isFree: 0,
    active: 1,
    sort: 5,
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
};

async function ensureSeed(ctx: Ctx) {
  const db = ctx.db<typeof schema>();
  const existing = await db.select().from(schema.packages).limit(1);
  if (existing.length === 0) {
    await db.insert(schema.packages).values(DEFAULT_PACKAGES);
  } else {
    // Perbarui deskripsi bawaan lama (jumlah soal berubah); deskripsi yang
    // sudah diubah admin tidak disentuh.
    const stale: Record<string, string> = {
      "Simulasi SKD lebih dalam: 45 soal TWK, TIU, TKP dengan pembahasan lengkap dan indikator passing grade.":
        DEFAULT_PACKAGES[1]?.description ?? "",
      "45 soal Penalaran Umum, Kuantitatif, dan Literasi (termasuk teks bahasa Inggris) dengan pembahasan lengkap.":
        DEFAULT_PACKAGES[3]?.description ?? "",
      "Sekali bayar, membuka Tryout CPNS Premium dan Tryout SNBT Premium sekaligus. Paling hemat untuk dua target.":
        DEFAULT_PACKAGES[4]?.description ?? "",
    };
    const all = await db.select().from(schema.packages);
    for (const row of all) {
      const next = stale[row.description];
      if (next && next !== row.description) {
        await db
          .update(schema.packages)
          .set({ description: next })
          .where(eq(schema.packages.id, row.id));
      }
    }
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

function examMeta(slug: string) {
  if (slug === "bundle-premium") {
    return {
      questionCount: 230,
      durationMin: 0,
      subtests: ["TWK", "TIU", "TKP", "Penalaran Umum", "Kuantitatif", "Literasi"],
    };
  }
  const exam = EXAMS[slug];
  if (!exam) return { questionCount: 0, durationMin: 0, subtests: [] as string[] };
  return {
    questionCount: exam.questions.length,
    durationMin: exam.durationMin,
    subtests: [...new Set(exam.questions.map((q) => q.subtest))],
  };
}

function packageView(row: PackageRow) {
  const meta = examMeta(row.slug);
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
    const isCpns = exam.track === "cpns";
    const qMax = isCpns ? 5 : 1;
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

function resultView(row: AttemptRow) {
  const exam = EXAMS[row.packageSlug];
  const answers = JSON.parse(row.answersJson) as (number | null)[];
  const subscores = JSON.parse(row.subscoresJson) as Subscore[];
  return {
    attemptId: row.id,
    packageSlug: row.packageSlug,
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
  if (packageSlug === "bundle-premium")
    return ["cpns-premium", "snbt-premium"];
  return [packageSlug];
}

async function hasAccess(
  ctx: Ctx,
  slug: string,
  code: string,
): Promise<boolean> {
  const pkg = await findPackage(ctx, slug);
  if (pkg.isFree === 1) return true;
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
        packages: pkgs.filter((p) => p.active === 1).map(packageView),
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

  getRanking: defineAction({
    description:
      "Mengambil papan peringkat (skor terbaik per peserta) untuk satu paket tryout.",
    request: z.object({ packageSlug: z.string().min(1).max(60) }),
    response: z.object({
      entries: z.array(
        z.object({
          rank: z.number(),
          name: z.string(),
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
      return {
        entries: best.slice(0, 50).map((r, i) => ({
          rank: i + 1,
          name: r.name,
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
    }),
    response: z.object({
      attemptId: z.number(),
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
      const exam = EXAMS[args.packageSlug];
      if (!exam) throw new Error("Paket ini bukan paket soal langsung.");
      const allowed = await hasAccess(ctx, args.packageSlug, args.accessCode);
      if (!allowed) {
        throw new Error(
          "Paket premium belum terbuka. Masukkan kode akses dari pesanan yang sudah dikonfirmasi admin.",
        );
      }
      const db = ctx.db<typeof schema>();
      const inserted = await db
        .insert(schema.attempts)
        .values({
          packageId: pkg.id,
          packageSlug: pkg.slug,
          track: exam.track,
          name: args.name.trim(),
        })
        .returning({ id: schema.attempts.id });
      const row = inserted[0];
      if (!row) throw new Error("Gagal memulai tryout.");
      return {
        attemptId: row.id,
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
      if (attempt.status === "submitted") return resultView(attempt);
      const exam = EXAMS[attempt.packageSlug];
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
      return resultView(row);
    },
  }),

  getResult: defineAction({
    description: "Mengambil hasil dan pembahasan dari sesi tryout yang sudah terkirim.",
    request: z.object({ attemptId: z.number().int().positive() }),
    response: resultSchema,
    async handler(ctx, args) {
      const db = ctx.db<typeof schema>();
      const rows = await db
        .select()
        .from(schema.attempts)
        .where(eq(schema.attempts.id, args.attemptId))
        .limit(1);
      const attempt = rows[0];
      if (!attempt || attempt.status !== "submitted") {
        throw new Error("Hasil tryout tidak ditemukan.");
      }
      return resultView(attempt);
    },
  }),

  createOrder: defineAction({
    description:
      "Membuat pesanan paket berbayar dan mengembalikan kode pesanan beserta info pembayaran.",
    request: z.object({
      packageSlug: z.string().min(1).max(60),
      name: z.string().trim().min(1, "Isi nama dulu.").max(60),
      whatsapp: z
        .string()
        .trim()
        .min(9, "Nomor WhatsApp tidak valid.")
        .max(20),
    }),
    response: z.object({
      code: z.string(),
      packageTitle: z.string(),
      price: z.number(),
      paymentInfo: z.string(),
      waAdmin: z.string(),
    }),
    async handler(ctx, args) {
      const pkg = await findPackage(ctx, args.packageSlug);
      if (pkg.isFree === 1) throw new Error("Paket ini gratis, langsung kerjakan saja.");
      if (pkg.active !== 1) throw new Error("Paket ini sedang tidak aktif.");
      const settings = await getSettings(ctx);
      const db = ctx.db<typeof schema>();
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
        name: args.name.trim(),
        whatsapp: args.whatsapp.trim(),
        price: pkg.price,
      });
      ctx.invalidateQueries();
      return {
        code,
        packageTitle: pkg.title,
        price: pkg.price,
        paymentInfo: settings.payment_info ?? "",
        waAdmin: settings.wa_admin ?? "",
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
      "Mengambil menu Belajar: daftar topik per subtes untuk semua pengunjung; materi lengkap dan video pembelajaran hanya untuk member paket premium/bundle yang terkonfirmasi.",
    request: z.object({
      codes: z.array(z.string().trim().max(30)).max(10).default([]),
    }),
    response: z.object({
      member: z.boolean(),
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
            }),
          ),
          syncNote: z.string(),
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
        }),
      ),
    }),
    async handler(ctx, args) {
      await ensureSeed(ctx);
      const db = ctx.db<typeof schema>();
      let member = false;
      for (const raw of args.codes) {
        const code = raw.trim().toUpperCase();
        if (!code) continue;
        const rows = await db
          .select()
          .from(schema.orders)
          .where(eq(schema.orders.code, code))
          .limit(1);
        const order = rows[0];
        if (order && order.status === "confirmed") {
          member = true;
          break;
        }
      }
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
      const relatedFor = (pageId: string, track: string) => {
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
        pages: BELAJAR_PAGES.map((page) => {
          const open = member || page.id === "sumber-resmi";
          return {
            id: page.id,
            track: page.track,
            title: page.title,
            subtitle: page.subtitle,
            info: page.info,
            intro: open ? page.intro : "",
            tips: open ? page.tips : [],
            topics: page.topics,
            sections: open ? (page.sections ?? []) : [],
            syncNote: page.syncNote ?? "",
            videoCount: page.videos.length,
            related: relatedFor(page.id, page.track),
            videos: open
              ? page.videos.map((v) => ({ ...v, note: v.note ?? null }))
              : [],
            links: open ? page.links : [],
          };
        }),
      };
    },
  }),

  adminPreviewQuestions: defineAction({
    description:
      "Admin membuka dan melihat semua soal satu paket (gratis maupun premium) beserta kunci dan pembahasannya, tanpa perlu membeli.",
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
      const exam = EXAMS[args.packageSlug];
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
      "Mengambil data panel admin: semua paket, pesanan, hasil peserta, dan pengaturan.",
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
      }),
      settings: z.object({
        paymentInfo: z.string(),
        waAdmin: z.string(),
        announcement: z.string(),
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
      return {
        packages: pkgs.map(packageView),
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
        },
        settings: {
          paymentInfo: settings.payment_info ?? "",
          waAdmin: settings.wa_admin ?? "",
          announcement: settings.announcement ?? "",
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
