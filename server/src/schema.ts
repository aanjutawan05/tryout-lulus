import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const packages = sqliteTable("packages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  track: text("track", { enum: ["cpns", "snbt", "bundle", "skb"] }).notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull().default(0),
  comparePrice: integer("compare_price").notNull().default(0),
  isFree: integer("is_free").notNull().default(0),
  active: integer("active").notNull().default(1),
  sort: integer("sort").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const participants = sqliteTable("participants", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  whatsapp: text("whatsapp").notNull().unique(),
  photoBlobKey: text("photo_blob_key"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const participantSessions = sqliteTable("participant_sessions", {
  tokenHash: text("token_hash").primaryKey(),
  participantId: integer("participant_id").notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  code: text("code").notNull().unique(),
  packageId: integer("package_id").notNull(),
  packageSlug: text("package_slug").notNull(),
  packageTitle: text("package_title").notNull(),
  participantId: integer("participant_id"),
  name: text("name").notNull(),
  whatsapp: text("whatsapp").notNull(),
  price: integer("price").notNull(),
  status: text("status", { enum: ["pending", "confirmed", "rejected"] })
    .notNull()
    .default("pending"),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  confirmedAt: integer("confirmed_at", { mode: "timestamp_ms" }),
});

export const attempts = sqliteTable("attempts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  packageId: integer("package_id").notNull(),
  packageSlug: text("package_slug").notNull(),
  participantId: integer("participant_id"),
  resultTokenHash: text("result_token_hash"),
  track: text("track").notNull(),
  name: text("name").notNull(),
  answersJson: text("answers_json").notNull().default("[]"),
  score: integer("score").notNull().default(0),
  maxScore: integer("max_score").notNull().default(0),
  correct: integer("correct").notNull().default(0),
  wrong: integer("wrong").notNull().default(0),
  blank: integer("blank").notNull().default(0),
  subscoresJson: text("subscores_json").notNull().default("[]"),
  durationUsedSec: integer("duration_used_sec").notNull().default(0),
  status: text("status", { enum: ["in_progress", "submitted"] })
    .notNull()
    .default("in_progress"),
  startedAt: integer("started_at", { mode: "timestamp_ms" })
    .notNull()
    .$defaultFn(() => new Date()),
  submittedAt: integer("submitted_at", { mode: "timestamp_ms" }),
});

export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});
