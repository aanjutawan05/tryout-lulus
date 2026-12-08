// Pembuat PDF hasil tryout peserta (bahan belajar di rumah).
// PDF dibuat di server dari hasil milik peserta yang terverifikasi, lalu
// dikirim ke klien sebagai base64 untuk diunduh. Tanpa dependensi tambahan:
// teks memakai font standar Helvetica (WinAnsi), simbol matematika yang
// tidak ada di WinAnsi dialihaksarakan (mis. akar, pi, panah).

export type ResultPdfSubscore = {
  name: string;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  blank: number;
  total: number;
  targetPct: number | null;
};

export type ResultPdfReview = {
  subtest: string;
  passage: string | null;
  stem: string;
  options: string[];
  userAnswer: number | null;
  correctAnswer: number;
  weights: number[] | null;
  explanation: string;
};

export type ResultPdfData = {
  packageTitle: string;
  track: string;
  name: string;
  score: number;
  maxScore: number;
  correct: number;
  wrong: number;
  blank: number;
  durationUsedSec: number;
  submittedAt: string | null;
  subscores: ResultPdfSubscore[];
  review: ResultPdfReview[];
};

const LETTERS = ["A", "B", "C", "D", "E"];
const PAGE_W = 595.28;
const PAGE_H = 841.89;
const MARGIN = 48;
const CONTENT_W = PAGE_W - MARGIN * 2;
const TOP_Y = PAGE_H - 52;
const BOTTOM_Y = 58;

type FontKind = "regular" | "bold" | "italic";
type PdfLine = {
  text: string;
  size: number;
  font: FontKind;
  color: [number, number, number];
  indent: number;
  spaceBefore: number;
  keepWithNext?: boolean;
};

const NAVY: [number, number, number] = [0.09, 0.14, 0.25];
const BLUE: [number, number, number] = [0.11, 0.44, 0.95];
const GRAY: [number, number, number] = [0.39, 0.45, 0.56];
const GREEN: [number, number, number] = [0.09, 0.55, 0.25];
const RED: [number, number, number] = [0.8, 0.15, 0.15];

function transliterate(text: string): string {
  return text
    .replace(/−/g, "-")
    .replace(/→/g, "->")
    .replace(/√/g, "sqrt")
    .replace(/θ/g, "theta")
    .replace(/π/g, "pi")
    .replace(/⊂/g, "subset")
    .replace(/≈/g, "~")
    .replace(/≤/g, "<=")
    .replace(/≥/g, ">=")
    .replace(/∘/g, " derajat")
    .replace(/⁻/g, "^-")
    .replace(/¹/g, "^1")
    .replace(/⁵/g, "^5")
    .replace(/⁶/g, "^6")
    .replace(/⁸/g, "^8")
    .replace(/\s+/g, " ")
    .trim();
}

// Byte WinAnsi untuk tanda baca yang didukung Helvetica standar.
const WINANSI: Record<string, number> = {
  "…": 0x85,
  "‘": 0x91,
  "’": 0x92,
  "“": 0x93,
  "”": 0x94,
  "•": 0x95,
  "–": 0x96,
  "—": 0x97,
  "°": 0xb0,
  "±": 0xb1,
  "²": 0xb2,
  "³": 0xb3,
  "½": 0xbd,
  "×": 0xd7,
  "÷": 0xf7,
};

function escapePdfText(text: string): string {
  let out = "";
  for (const ch of transliterate(text)) {
    const code = ch.codePointAt(0) ?? 63;
    if (ch === "\\" || ch === "(" || ch === ")") out += `\\${ch}`;
    else if (code >= 32 && code <= 126) out += ch;
    else if (WINANSI[ch] !== undefined)
      out += `\\${(WINANSI[ch] ?? 63).toString(8).padStart(3, "0")}`;
    else if (code >= 160 && code <= 255)
      out += `\\${code.toString(8).padStart(3, "0")}`;
    else out += "?";
  }
  return out;
}

function charFactor(ch: string): number {
  if ("ilj.,:;'|! ".includes(ch)) return 0.3;
  if ("mwMW".includes(ch)) return 0.88;
  if (ch >= "A" && ch <= "Z") return 0.68;
  if (ch >= "0" && ch <= "9") return 0.56;
  if ("-()[]/".includes(ch)) return 0.36;
  return 0.52;
}

function textWidth(text: string, size: number): number {
  let w = 0;
  for (const ch of text) w += charFactor(ch) * size;
  return w;
}

function wrapText(text: string, size: number, indent: number): string[] {
  const maxW = CONTENT_W - indent;
  const words = transliterate(text).split(" ").filter(Boolean);
  const lines: string[] = [];
  let current = "";
  const pushLongWord = (word: string) => {
    let rest = word;
    while (textWidth(rest, size) > maxW && rest.length > 1) {
      let cut = rest.length;
      while (cut > 1 && textWidth(rest.slice(0, cut), size) > maxW) cut -= 1;
      lines.push(rest.slice(0, cut));
      rest = rest.slice(cut);
    }
    return rest;
  };
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (textWidth(candidate, size) <= maxW) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = textWidth(word, size) > maxW ? pushLongWord(word) : word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [""];
}

function addWrapped(
  lines: PdfLine[],
  text: string,
  opts: Partial<PdfLine> = {},
) {
  const size = opts.size ?? 10.5;
  const indent = opts.indent ?? 0;
  const wrapped = wrapText(text, size, indent);
  wrapped.forEach((part, i) => {
    lines.push({
      text: part,
      size,
      font: opts.font ?? "regular",
      color: opts.color ?? NAVY,
      indent,
      spaceBefore: i === 0 ? (opts.spaceBefore ?? 0) : 0,
      keepWithNext: opts.keepWithNext && i === wrapped.length - 1,
    });
  });
}

function fmtDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m} menit ${s} detik` : `${s} detik`;
}

function fmtDate(iso: string | null): string {
  if (!iso) return "-";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "-";
  return `${d.toLocaleString("id-ID", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  })} WIB`;
}

function buildLines(data: ResultPdfData): PdfLine[] {
  const lines: PdfLine[] = [];
  const isCpns = data.track === "cpns";
  const isSkb = data.track === "skb";
  const pct = data.maxScore
    ? Math.round((data.score / data.maxScore) * 100)
    : 0;
  const snbtEstimate = data.maxScore
    ? Math.round(200 + 800 * (data.score / data.maxScore))
    : 200;

  addWrapped(lines, "Tryout Lulus", {
    size: 12,
    font: "bold",
    color: BLUE,
  });
  addWrapped(lines, "Hasil Tryout & Pembahasan", {
    size: 19,
    font: "bold",
    color: NAVY,
    spaceBefore: 9,
  });
  addWrapped(lines, data.packageTitle, {
    size: 12,
    font: "bold",
    color: BLUE,
    spaceBefore: 4,
  });
  addWrapped(lines, `Nama peserta: ${data.name}`, { spaceBefore: 10 });
  addWrapped(lines, `Tanggal selesai: ${fmtDate(data.submittedAt)}`);
  addWrapped(lines, `Durasi pengerjaan: ${fmtDuration(data.durationUsedSec)}`);
  addWrapped(
    lines,
    isCpns || isSkb
      ? `Skor total${isSkb ? " SKB" : ""}: ${data.score} dari ${data.maxScore} (${pct}% dari nilai maksimal)`
      : `Estimasi skor SNBT: ${snbtEstimate} (skala 200-1000) · benar ${data.score} dari ${data.maxScore} soal`,
    { font: "bold", size: 12, spaceBefore: 8 },
  );
  addWrapped(
    lines,
    `Benar ${data.correct} · Salah ${data.wrong} · Kosong ${data.blank} · Total ${data.review.length} soal`,
  );

  addWrapped(lines, "Skor per subtes", {
    size: 13,
    font: "bold",
    spaceBefore: 16,
    keepWithNext: true,
  });
  for (const s of data.subscores) {
    const ratio = s.maxScore ? s.score / s.maxScore : 0;
    let targetText = "";
    if (s.targetPct !== null) {
      const target = Math.ceil(s.targetPct * s.maxScore);
      targetText =
        ratio >= s.targetPct
          ? ` · indikator passing grade ${target} — melewati indikator`
          : ` · indikator passing grade ${target} — masih di bawah indikator`;
    }
    addWrapped(
      lines,
      `${s.name}: ${s.score}/${s.maxScore} · benar ${s.correct}/${s.total} · salah ${s.wrong} · kosong ${s.blank}${targetText}`,
      { indent: 12, spaceBefore: 3 },
    );
  }
  if (isCpns) {
    const below = data.subscores.filter(
      (s) =>
        s.targetPct !== null &&
        s.maxScore > 0 &&
        s.score / s.maxScore < s.targetPct,
    );
    addWrapped(
      lines,
      below.length === 0
        ? "Semua subtes melewati indikator passing grade latihan."
        : `Subtes yang masih di bawah indikator passing grade latihan: ${below.map((s) => s.name).join(", ")}.`,
      {
        font: "bold",
        color: below.length === 0 ? GREEN : RED,
        spaceBefore: 8,
      },
    );
  }

  addWrapped(lines, "Pembahasan soal", {
    size: 13,
    font: "bold",
    spaceBefore: 18,
    keepWithNext: true,
  });
  addWrapped(
    lines,
    "Setiap soal dilengkapi jawaban peserta, kunci jawaban, dan pembahasan sebagai bahan belajar di rumah.",
    { color: GRAY, size: 9.5 },
  );

  data.review.forEach((r, idx) => {
    const status =
      r.userAnswer === null
        ? "KOSONG"
        : r.userAnswer === r.correctAnswer
          ? "BENAR"
          : "SALAH";
    addWrapped(lines, `Soal ${idx + 1} · ${r.subtest} · ${status}`, {
      font: "bold",
      size: 11,
      color: status === "BENAR" ? GREEN : status === "SALAH" ? RED : GRAY,
      spaceBefore: 14,
      keepWithNext: true,
    });
    if (r.passage) {
      addWrapped(lines, `Bacaan: ${r.passage}`, {
        font: "italic",
        color: GRAY,
        size: 10,
        spaceBefore: 4,
      });
    }
    addWrapped(lines, r.stem, { font: "bold", spaceBefore: 4 });
    r.options.forEach((opt, i) => {
      const marks: string[] = [];
      if (i === r.userAnswer) marks.push("jawabanmu");
      if (i === r.correctAnswer) marks.push("kunci jawaban");
      if (r.weights) marks.push(`bobot ${r.weights[i] ?? 0}`);
      const suffix = marks.length > 0 ? ` [${marks.join(" · ")}]` : "";
      addWrapped(lines, `${LETTERS[i] ?? ""}. ${opt}${suffix}`, {
        indent: 16,
        spaceBefore: 2,
        color:
          i === r.correctAnswer
            ? GREEN
            : i === r.userAnswer
              ? RED
              : NAVY,
        font: i === r.correctAnswer || i === r.userAnswer ? "bold" : "regular",
      });
    });
    const userText =
      r.userAnswer === null
        ? "Kosong (tidak dijawab)"
        : `${LETTERS[r.userAnswer] ?? ""}. ${r.options[r.userAnswer] ?? ""}`;
    const keyText = `${LETTERS[r.correctAnswer] ?? ""}. ${r.options[r.correctAnswer] ?? ""}`;
    addWrapped(lines, `Jawaban peserta: ${userText}`, {
      indent: 16,
      spaceBefore: 5,
    });
    addWrapped(lines, `Kunci jawaban: ${keyText}`, {
      indent: 16,
      font: "bold",
      color: GREEN,
    });
    addWrapped(lines, `Pembahasan: ${r.explanation}`, {
      indent: 16,
      spaceBefore: 4,
    });
  });

  addWrapped(
    lines,
    "Dokumen ini adalah hasil latihan pribadi peserta di Tryout Lulus.",
    { color: GRAY, size: 9, spaceBefore: 18 },
  );
  return lines;
}

function lineHeight(line: PdfLine): number {
  return line.size * 1.38 + line.spaceBefore;
}

function paginate(lines: PdfLine[]): PdfLine[][] {
  const pages: PdfLine[][] = [];
  let page: PdfLine[] = [];
  let y = TOP_Y;
  lines.forEach((line, i) => {
    const h = lineHeight(line);
    const next = lines[i + 1];
    const needNext =
      line.keepWithNext && next ? lineHeight(next) : 0;
    if (page.length > 0 && y - h - needNext < BOTTOM_Y) {
      pages.push(page);
      page = [];
      y = TOP_Y;
    }
    page.push(line);
    y -= h;
  });
  if (page.length > 0) pages.push(page);
  return pages.length > 0 ? pages : [[]];
}

const FONT_IDS: Record<FontKind, string> = {
  regular: "F1",
  bold: "F2",
  italic: "F3",
};

function pageContent(page: PdfLine[], pageNo: number, totalPages: number): string {
  const cmds: string[] = [];
  let y = TOP_Y;
  for (const line of page) {
    y -= line.spaceBefore;
    const [r, g, b] = line.color;
    cmds.push(
      `BT /${FONT_IDS[line.font]} ${line.size} Tf ${r} ${g} ${b} rg ` +
        `${(MARGIN + line.indent).toFixed(2)} ${y.toFixed(2)} Td (${escapePdfText(line.text)}) Tj ET`,
    );
    y -= line.size * 1.38;
  }
  const footer = `Tryout Lulus · Halaman ${pageNo} dari ${totalPages}`;
  cmds.push(
    `BT /F1 8.5 Tf 0.39 0.45 0.56 rg ${MARGIN} 36 Td (${escapePdfText(footer)}) Tj ET`,
  );
  return cmds.join("\n");
}

function base64Encode(bytes: Uint8Array): string {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

export function buildResultPdfBase64(data: ResultPdfData): string {
  const pages = paginate(buildLines(data));
  const objects: string[] = [];
  // 1 katalog, 2 daftar halaman, 3-5 font, lalu pasangan halaman/isi.
  const pageObjectIds = pages.map((_, i) => 6 + i * 2);
  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] =
    `<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(" ")}] ` +
    `/Count ${pages.length} >>`;
  objects[3] =
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  objects[4] =
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
  objects[5] =
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>";
  pages.forEach((page, i) => {
    const pageId = pageObjectIds[i] ?? 6;
    const contentId = pageId + 1;
    const content = pageContent(page, i + 1, pages.length);
    objects[pageId] =
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] ` +
      `/Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> ` +
      `/Contents ${contentId} 0 R >>`;
    objects[contentId] =
      `<< /Length ${content.length} >>\nstream\n${content}\nendstream`;
  });

  const encoder = new TextEncoder();
  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (let id = 1; id < objects.length; id += 1) {
    offsets[id] = encoder.encode(pdf).length;
    pdf += `${id} 0 obj\n${objects[id] ?? ""}\nendobj\n`;
  }
  const xrefAt = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let id = 1; id < objects.length; id += 1) {
    pdf += `${String(offsets[id] ?? 0).padStart(10, "0")} 00000 n \n`;
  }
  pdf +=
    `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\n` +
    `startxref\n${xrefAt}\n%%EOF\n`;
  return base64Encode(encoder.encode(pdf));
}
