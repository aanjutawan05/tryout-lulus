import { useEffect, useMemo, useRef, useState } from "react";
import {
useMutation,
useQuery,
useQueryClient,
} from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import {
ArrowRight,
BarChart3,
Bell,
Bot,
CalendarDays,
ClipboardList,
LayoutDashboard,
Search,
BadgeCheck,
BookOpen,
BookOpenCheck,
Brain,
Briefcase,
Calculator,
Check,
CheckCircle2,
ChevronLeft,
ChevronRight,
Circle,
Clock,
Copy,
Crown,
ExternalLink,
Flag,
GraduationCap,
History,
Home,
Landmark,
Languages,
ListChecks,
Lock,
LogOut,
MessageCircle,
Play,
RotateCcw,
Settings,
ShieldCheck,
Sparkles,
Target,
Timer,
Trash2,
Trophy,
Users,
Wallet,
X,
XCircle,
} from "lucide-react";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { api, type ApiResponse } from "./api";
import heroTutor from "./assets/hero-tutor.webp";
import qrisPoster from "./assets/qris-pembayaran.png";
import { FormasiView } from "./Formasi";

const FIELDS = actionFields<typeof Actions>();

type HomeData = ApiResponse<typeof api, "getHome">;
type Pkg = HomeData["packages"][number];
type ExamStart = ApiResponse<typeof api, "startAttempt">;
type Result = ApiResponse<typeof api, "submitAttempt">;
type AdminData = ApiResponse<typeof api, "adminGet">;

type Session = ExamStart & {
  name: string;
  accessCode: string;
  answers: (number | null)[];
  flags: boolean[];
  deadline: number;
};

type HistoryEntry = {
  attemptId: number;
  packageSlug: string;
  packageTitle: string;
  score: number;
  maxScore: number;
  track: string;
  submittedAt: string;
  subscores?: { name: string; score: number; maxScore: number }[];
};

const LETTERS = ["A", "B", "C", "D", "E"];

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* abaikan */
  }
}

const rupiah = (n: number) =>
  n === 0
    ? "Gratis"
    : new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(n);

function fmtClock(totalSec: number) {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
function fmtDuration(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m > 0 ? `${m} mnt ${s} dtk` : `${s} dtk`;
}
function waLink(number: string, text: string) {
  let digits = number.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `62${digits.slice(1)}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
function snbtEstimate(score: number, maxScore: number) {
  if (maxScore === 0) return 200;
  return Math.round(200 + 800 * (score / maxScore));
}

function subtestIcon(name: string) {
  if (name === "TWK") return <Landmark size={14} />;
  if (name === "TIU" || name === "Penalaran Umum") return <Brain size={14} />;
  if (name === "TKP") return <Users size={14} />;
  if (name === "Kuantitatif") return <Calculator size={14} />;
  return <Languages size={14} />;
}

/** Sinkronisasi subtes soal tryout dengan halaman menu Belajar. */
const SUBTEST_BELAJAR: Record<string, { id: string; label: string }[]> = {
  TWK: [{ id: "twk", label: "Materi TWK" }],
  TIU: [{ id: "tiu", label: "Materi TIU" }],
  TKP: [{ id: "tkp", label: "Materi TKP" }],
  "Penalaran Umum": [{ id: "pu", label: "Materi Penalaran Umum" }],
  Kuantitatif: [
    { id: "pk", label: "Materi Pengetahuan Kuantitatif" },
    { id: "pm", label: "Materi Penalaran Matematika" },
  ],
  Literasi: [
    { id: "lit-bi", label: "Materi Literasi Bahasa Indonesia" },
    { id: "lit-bing", label: "Materi Literasi Bahasa Inggris" },
  ],
};

// ------------------------------------------------------------------- App
export function App() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<"home" | "belajar" | "formasi" | "ranking" | "history" | "admin">(
    () => (location.hash === "#admin" ? "admin" : "home"),
  );
  const [track, setTrack] = useState<"cpns" | "snbt">("cpns");
  const [name, setName] = useState(() => load<string>("tl_name", ""));
  const [codes, setCodes] = useState<string[]>(() => load("tl_codes", []));
  const [history, setHistory] = useState<HistoryEntry[]>(() =>
    load("tl_history", []),
  );
  const [session, setSession] = useState<Session | null>(() =>
    load<Session | null>("tl_session", null),
  );
  const [result, setResult] = useState<Result | null>(null);
  const [startPkg, setStartPkg] = useState<Pkg | null>(null);
  const [orderPkg, setOrderPkg] = useState<Pkg | null>(null);
  const [rankingSlug, setRankingSlug] = useState("cpns-gratis");
  const [belajarPageId, setBelajarPageId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const onHash = () => {
      if (location.hash === "#admin") setTab("admin");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const home = useQuery({ queryKey: ["home"], queryFn: () => api.getHome({}) });

  const access = useQuery({
    queryKey: ["access", codes.join(",")],
    enabled: codes.length > 0,
    queryFn: async () => {
      const results = await Promise.all(
        codes.map(async (code) => ({ code, ...(await api.checkAccess({ code })) })),
      );
      return results;
    },
  });
  const unlocked = useMemo(() => {
    const set = new Set<string>();
    for (const r of access.data ?? []) for (const s of r.unlocks) set.add(s);
    return set;
  }, [access.data]);
  const codeFor = (slug: string) =>
    (access.data ?? []).find((r) => r.unlocks.includes(slug))?.code ?? "";

  const addCode = (code: string) => {
    const clean = code.trim().toUpperCase();
    if (!clean) return;
    setCodes((prev) => {
      const next = prev.includes(clean) ? prev : [...prev, clean];
      save("tl_codes", next);
      return next;
    });
  };

  const finishResult = (res: Result, packageTitle: string) => {
    setSession(null);
    save("tl_session", null);
    setResult(res);
    setHistory((prev) => {
      const entry: HistoryEntry = {
        attemptId: res.attemptId,
        packageSlug: res.packageSlug,
        packageTitle,
        score: res.score,
        maxScore: res.maxScore,
        track: res.track,
        submittedAt: res.submittedAt ?? new Date().toISOString(),
        subscores: res.subscores.map((x) => ({
          name: x.name,
          score: x.score,
          maxScore: x.maxScore,
        })),
      };
      const next = [entry, ...prev.filter((h) => h.attemptId !== res.attemptId)];
      save("tl_history", next);
      return next;
    });
    queryClient.invalidateQueries({ queryKey: ["home"] });
    queryClient.invalidateQueries({ queryKey: ["ranking"] });
    window.scrollTo({ top: 0 });
  };

  if (session) {
    return (
      <ExamView
        session={session}
        onChange={(s) => {
          setSession(s);
          save("tl_session", s);
        }}
        onFinish={(res) => finishResult(res, session.packageTitle)}
      />
    );
  }

  if (result) {
    return (
      <ResultView
        result={result}
        myName={name}
        onHome={() => {
          setResult(null);
          setTab("home");
        }}
        onRanking={() => {
          setRankingSlug(result.packageSlug);
          setResult(null);
          setTab("ranking");
        }}
        onGoBelajar={(pageId) => {
          setResult(null);
          setBelajarPageId(pageId);
          setTab("belajar");
          window.scrollTo({ top: 0 });
        }}
        onRetry={() => {
          const pkg = home.data?.packages.find(
            (p) => p.slug === result.packageSlug,
          );
          setResult(null);
          if (pkg) setStartPkg(pkg);
        }}
      />
    );
  }

  const goTab = (key: typeof tab) => {
    setTab(key);
    if (key === "admin") location.hash = "admin";
    else if (location.hash === "#admin")
      window.history.replaceState(null, "", location.pathname);
    window.scrollTo({ top: 0 });
  };
  const goPaket = () => {
    goTab("home");
    setTimeout(
      () => document.getElementById("paket-tryout")?.scrollIntoView({ behavior: "smooth" }),
      60,
    );
  };
  const pendingCount = (access.data ?? []).filter((a) => a.status === "pending").length;
  const notifCount = pendingCount + (home.data?.announcement ? 1 : 0);
  const displayName = name.trim() || "Pejuang Lulus";
  const initials = displayName.split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("");
  const sideItems: { label: string; icon: typeof Home; active: boolean; onClick: () => void }[] = [
    { label: "Dashboard", icon: LayoutDashboard, active: tab === "home", onClick: () => goTab("home") },
    { label: "Tryout Saya", icon: ClipboardList, active: tab === "history", onClick: () => goTab("history") },
    { label: "Belajar", icon: BookOpen, active: tab === "belajar", onClick: () => { setBelajarPageId(null); goTab("belajar"); } },
    { label: "Formasi CPNS", icon: Briefcase, active: tab === "formasi", onClick: () => goTab("formasi") },
    { label: "Ranking", icon: Trophy, active: tab === "ranking", onClick: () => goTab("ranking") },
    { label: "Riwayat", icon: History, active: false, onClick: () => goTab("history") },
    { label: "Paket", icon: Wallet, active: false, onClick: goPaket },
    { label: "Pengaturan", icon: Settings, active: tab === "admin", onClick: () => goTab("admin") },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      {/* Sidebar (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[236px] flex-col border-r border-[var(--border)] bg-[var(--surface)] px-4 py-5 lg:flex">
        <div className="flex items-center gap-2.5 px-1">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#1d6ff2] text-white">
            <GraduationCap size={22} />
          </span>
          <span>
            <span className="block text-lg font-extrabold leading-none">Tryout Lulus</span>
            <span className="mt-1 block text-[11px] font-semibold leading-tight text-[var(--dim)]">
              CPNS &amp; SNBT, belajar sampai lulus
            </span>
          </span>
        </div>
        <button
          type="button"
          onClick={() => goTab("home")}
          className="mt-5 flex min-h-12 items-center gap-2 rounded-2xl bg-[#1d6ff2] px-4 text-left font-extrabold text-white shadow-soft"
        >
          <LayoutDashboard size={19} /> Tryout Lulus 2026
        </button>
        <nav aria-label="Menu utama" className="mt-4 flex-1 space-y-1 overflow-y-auto">
          {sideItems.map((item) => (
            <button
              key={item.label}
              type="button"
              aria-current={item.active ? "page" : undefined}
              onClick={item.onClick}
              className={`flex min-h-11 w-full items-center gap-3 rounded-full px-4 text-sm font-bold ${
                item.active
                  ? "bg-[var(--amber-soft)] text-[#1d6ff2]"
                  : "text-[var(--dim)] hover:bg-[var(--surface-2)]"
              }`}
            >
              <item.icon size={19} /> {item.label}
            </button>
          ))}
          <p className="px-4 pb-1 pt-4 text-[11px] font-extrabold uppercase tracking-wider text-[var(--dim)]">Admin</p>
          <button
            type="button"
            aria-current={tab === "admin" ? "page" : undefined}
            onClick={() => goTab("admin")}
            className={`flex min-h-11 w-full items-center gap-3 rounded-full px-4 text-sm font-bold ${
              tab === "admin" ? "bg-[var(--amber-soft)] text-[#1d6ff2]" : "text-[var(--dim)] hover:bg-[var(--surface-2)]"
            }`}
          >
            <ShieldCheck size={19} /> Panel Admin
          </button>
        </nav>
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--amber-soft)] p-4">
          <p className="flex items-center gap-2 font-extrabold"><Bot size={19} className="text-[#1d6ff2]" /> Asisten Belajar</p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]">
            Materi, video, dan pembahasan yang tersinkron dengan soal tryout-mu.
          </p>
          <button
            type="button"
            onClick={() => { setBelajarPageId(null); goTab("belajar"); }}
            className="mt-3 min-h-10 rounded-full bg-[#1d6ff2] px-4 text-sm font-extrabold text-white"
          >
            Buka Menu Belajar
          </button>
        </div>
      </aside>

      <div className="lg:pl-[236px]">
        {/* Top bar */}
        <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/95 pt-safe backdrop-blur">
          <div className="mx-auto flex w-full max-w-[1440px] items-center gap-3 px-4 py-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#1d6ff2] text-white lg:hidden">
              <GraduationCap size={20} />
            </span>
            <label className="relative min-w-0 flex-1 sm:max-w-md sm:mx-auto">
              <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--dim)]" />
              <input
                aria-label="Cari paket tryout"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); if (tab !== "home") goTab("home"); }}
                placeholder="Cari paket tryout, materi, ranking…"
                className="w-full rounded-full border border-[var(--border)] bg-[var(--bg)] py-2.5 pl-10 pr-4 text-sm font-semibold outline-none focus:border-[#1d6ff2]"
              />
            </label>
            <button
              type="button"
              aria-label={notifCount > 0 ? `Notifikasi, ${notifCount} belum dibaca` : "Notifikasi"}
              onClick={() => { goTab("home"); setTimeout(() => document.getElementById("pengingat")?.scrollIntoView({ behavior: "smooth" }), 60); }}
              className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--dim)] hover:bg-[var(--surface-2)]"
            >
              <Bell size={21} />
              {notifCount > 0 && (
                <span className="tnum absolute right-1 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--red)] px-1 text-[11px] font-extrabold text-white">
                  {notifCount}
                </span>
              )}
            </button>
            {home.data?.waAdmin ? (
              <a
                href={waLink(home.data.waAdmin, "Halo admin Tryout Lulus, saya mau bertanya.")}
                target="_blank"
                rel="noreferrer"
                aria-label="Chat WhatsApp admin"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--dim)] hover:bg-[var(--surface-2)]"
              >
                <MessageCircle size={21} />
              </a>
            ) : (
              <button
                type="button"
                aria-label="Pesan admin (nomor WhatsApp belum diatur)"
                onClick={() => goTab("admin")}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--dim)] hover:bg-[var(--surface-2)]"
              >
                <MessageCircle size={21} />
              </button>
            )}
            <div className="flex shrink-0 items-center gap-2.5">
              <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1d6ff2] text-sm font-extrabold text-white">
                {initials || "TL"}
              </span>
              <span className="hidden sm:block">
                <span className="block max-w-[140px] truncate text-sm font-extrabold leading-tight">{displayName}</span>
                <span className="block text-xs font-semibold text-[var(--dim)]">{tab === "admin" ? "Admin" : "Peserta"}</span>
              </span>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-4 pb-28 lg:pb-10">
        {tab === "home" && (
          <HomeView
            home={home}
            track={track}
            setTrack={setTrack}
            unlocked={unlocked}
            accessData={access.data ?? []}
            userName={displayName}
            history={history}
            codes={codes}
            searchQuery={searchQuery}
            onStart={setStartPkg}
            onOrder={setOrderPkg}
            onAddCode={addCode}
            onNavigate={goTab}
            onSeeRanking={(slug) => {
              setRankingSlug(slug);
              setTab("ranking");
            }}
            onGoBelajar={() => {
              setBelajarPageId(null);
              setTab("belajar");
              window.scrollTo({ top: 0 });
            }}
          />
        )}
        {tab === "belajar" && (
          <div className="mx-auto w-full max-w-3xl">
          <BelajarView
            codes={codes}
            packages={home.data?.packages ?? []}
            initialPageId={belajarPageId}
            onOrder={setOrderPkg}
            onAddCode={addCode}
            onStart={setStartPkg}
          />
          </div>
        )}
        {tab === "formasi" && (
          <FormasiView onGoTryout={goPaket} />
        )}
        {tab === "ranking" && (
          <div className="mx-auto w-full max-w-3xl">
          <RankingView
            slug={rankingSlug}
            setSlug={setRankingSlug}
            myName={name}
            packages={home.data?.packages ?? []}
          />
          </div>
        )}
        {tab === "history" && (
          <div className="mx-auto w-full max-w-3xl">
          <HistoryView
            history={history}
            onOpen={(res) => setResult(res)}
            onGoHome={() => setTab("home")}
          />
          </div>
        )}
        {tab === "admin" && <AdminView />}
        </main>
      </div>

      {startPkg && (
        <StartModal
          pkg={startPkg}
          name={name}
          accessCode={codeFor(startPkg.slug)}
          onClose={() => setStartPkg(null)}
          onStarted={(s) => {
            setName(s.name);
            save("tl_name", s.name);
            setStartPkg(null);
            setSession(s);
            save("tl_session", s);
            window.scrollTo({ top: 0 });
          }}
        />
      )}
      {orderPkg && home.data && (
        <OrderModal
          pkg={orderPkg}
          name={name}
          paymentInfo={home.data.paymentInfo}
          waAdmin={home.data.waAdmin}
          onClose={() => setOrderPkg(null)}
          onCode={addCode}
        />
      )}

      <nav
        aria-label="Navigasi utama"
        className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--surface)] lg:hidden"
      >
        <div className="mx-auto grid max-w-3xl grid-cols-6">
          {(
            [
              ["home", "Dashboard", LayoutDashboard],
              ["belajar", "Belajar", BookOpen],
              ["formasi", "Formasi", Briefcase],
              ["ranking", "Ranking", Trophy],
              ["history", "Riwayat", History],
              ["admin", "Admin", Settings],
            ] as const
          ).map(([key, label, Icon]) => (
            <button
              key={key}
              type="button"
              aria-label={label}
              aria-current={tab === key ? "page" : undefined}
              onClick={() => goTab(key)}
              className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
                tab === key ? "text-[#1d6ff2]" : "text-[var(--dim)]"
              }`}
            >
              <Icon size={21} />
              {label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

// ------------------------------------------------------------- Dashboard bits
function Sparkline(props: { values: number[]; color: string }) {
  const vals = props.values.length > 1 ? props.values : [0, ...(props.values.length ? props.values : [0])];
  const max = Math.max(...vals, 1);
  const pts = vals.map((v, i) => `${(i / (vals.length - 1)) * 72},${22 - (v / max) * 18}`).join(" ");
  return (
    <svg viewBox="0 0 72 24" className="h-6 w-[72px]" aria-hidden>
      <polyline points={pts} fill="none" stroke={props.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Donut(props: { pct: number; label: string }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const filled = (Math.min(100, Math.max(0, props.pct)) / 100) * c;
  return (
    <div className="relative h-[92px] w-[92px] shrink-0" role="img" aria-label={`${props.label}: ${props.pct}%`}>
      <svg viewBox="0 0 84 84" className="h-full w-full -rotate-90">
        <circle cx="42" cy="42" r={r} fill="none" stroke="var(--surface-2)" strokeWidth="10" />
        <circle cx="42" cy="42" r={r} fill="none" stroke="#1d6ff2" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${filled} ${c}`} />
      </svg>
      <span className="tnum absolute inset-0 flex items-center justify-center text-lg font-extrabold">{props.pct}%</span>
    </div>
  );
}

function MiniCalendar(props: { marked: Set<string> }) {
  const now = new Date();
  const [cursor, setCursor] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1));
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const monthName = cursor.toLocaleDateString("id-ID", { month: "long", year: "numeric" });
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  return (
    <section aria-label="Kalender" className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-extrabold"><CalendarDays size={18} className="text-[#1d6ff2]" /> Kalender</h2>
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Bulan sebelumnya" onClick={() => setCursor(new Date(year, month - 1, 1))} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--surface-2)]"><ChevronLeft size={17} /></button>
          <span className="min-w-[104px] text-center text-sm font-extrabold">{monthName}</span>
          <button type="button" aria-label="Bulan berikutnya" onClick={() => setCursor(new Date(year, month + 1, 1))} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--surface-2)]"><ChevronRight size={17} /></button>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-[11px] font-extrabold text-[var(--dim)]">
        {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((d) => <span key={d} className="py-1">{d}</span>)}
      </div>
      <div className="grid grid-cols-7 gap-1 text-center text-sm font-semibold">
        {cells.map((d, i) => {
          if (d === null) return <span key={`x${i}`} />;
          const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
          const isToday = d === now.getDate() && month === now.getMonth() && year === now.getFullYear();
          return (
            <span key={key} className={`tnum relative flex h-9 items-center justify-center rounded-full ${isToday ? "bg-[#1d6ff2] font-extrabold text-white" : ""}`}>
              {d}
              {props.marked.has(key) && !isToday && <span aria-hidden className="absolute bottom-1 h-1.5 w-1.5 rounded-full bg-[#1d6ff2]" />}
            </span>
          );
        })}
      </div>
      <p className="mt-2 text-xs font-semibold text-[var(--dim)]">Titik biru = hari kamu menyelesaikan tryout.</p>
    </section>
  );
}

// ------------------------------------------------------------------ Home
function HomeView(props: {
  home: ReturnType<typeof useQuery<HomeData>>;
  track: "cpns" | "snbt";
  setTrack: (t: "cpns" | "snbt") => void;
  unlocked: Set<string>;
  accessData: { code: string; status: string; packageTitle: string }[];
  userName: string;
  history: HistoryEntry[];
  codes: string[];
  searchQuery: string;
  onNavigate: (tab: "home" | "belajar" | "formasi" | "ranking" | "history" | "admin") => void;
  onStart: (p: Pkg) => void;
  onOrder: (p: Pkg) => void;
  onAddCode: (code: string) => void;
  onSeeRanking: (slug: string) => void;
  onGoBelajar: () => void;
}) {
  const { home, track } = props;
  const [codeInput, setCodeInput] = useState("");
  const [codeMsg, setCodeMsg] = useState("");
  const check = useMutation({
    mutationFn: (code: string) => api.checkAccess({ code }),
    onSuccess: (res, code) => {
      if (!res.found) setCodeMsg("Kode tidak ditemukan. Periksa lagi kodenya.");
      else if (res.status === "pending")
        setCodeMsg(
          `Pesanan ${res.packageTitle} masih menunggu konfirmasi admin. Kode tersimpan, akses terbuka otomatis setelah dikonfirmasi.`,
        );
      else if (res.status === "rejected")
        setCodeMsg("Pesanan dengan kode ini ditolak. Hubungi admin ya.");
      else setCodeMsg(`Berhasil! ${res.packageTitle} sudah terbuka. Selamat berlatih.`);
      if (res.found) props.onAddCode(code);
    },
    onError: (e) => setCodeMsg(e.message),
  });

  const belajar = useQuery({
    queryKey: ["belajar", props.codes.join(",")],
    queryFn: () => api.getBelajar({ codes: props.codes }),
  });
  const myName = load<string>("tl_name", "");
  const rankSlugs = [...new Set(props.history.map((h) => h.packageSlug))];
  const rankings = useQuery({
    queryKey: ["best-rank", rankSlugs.join(","), myName],
    enabled: rankSlugs.length > 0 && myName.trim().length > 0,
    queryFn: async () =>
      Promise.all(rankSlugs.map((slug) => api.getRanking({ packageSlug: slug }))),
  });
  const myRanks = (rankings.data ?? [])
    .map((r) => r.entries.find((e) => e.name.trim().toLowerCase() === myName.trim().toLowerCase())?.rank)
    .filter((r): r is number => typeof r === "number");
  const bestRank = myRanks.length ? Math.min(...myRanks) : null;

  if (home.isPending)
    return <p className="py-16 text-center text-[var(--dim)]">Memuat paket tryout…</p>;
  if (home.error || !home.data)
    return (
      <div className="py-16 text-center">
        <p className="text-[var(--dim)]">Gagal memuat data.</p>
        <button
          type="button"
          onClick={() => home.refetch()}
          className="mt-4 rounded-full bg-[var(--accent)] px-5 py-2 font-bold text-[var(--on-accent)]"
        >
          Coba Lagi
        </button>
      </div>
    );

  const data = home.data;
  const trackPkgs = data.packages.filter((p) => p.track === track);
  const bundle = data.packages.find((p) => p.track === "bundle");
  const pending = props.accessData.filter((a) => a.status === "pending");
  const progress = load<Record<string, number[]>>("tl_belajar_progress", {});
  const totalTopics = (belajar.data?.pages ?? []).reduce((n, pg) => n + pg.topics.length, 0);
  const doneTopics = Object.values(progress).reduce((n, arr) => n + arr.length, 0);
  const belajarPct = totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0;
  const hist = props.history;
  const pctOf = (h: HistoryEntry) => (h.maxScore ? Math.round((h.score / h.maxScore) * 100) : 0);
  const avgPct = hist.length ? Math.round(hist.reduce((n, h) => n + pctOf(h), 0) / hist.length) : 0;
  const bestPct = hist.length ? Math.max(...hist.map(pctOf)) : 0;
  const last = hist[0];
  const hour = new Date().getHours();
  const greeting = hour < 11 ? "Selamat pagi" : hour < 15 ? "Selamat siang" : hour < 19 ? "Selamat sore" : "Selamat malam";
  const query = props.searchQuery.trim().toLowerCase();
  const shownPkgs = query
    ? trackPkgs.filter((pkg) => `${pkg.title} ${pkg.description} ${pkg.subtests.join(" ")}`.toLowerCase().includes(query))
    : trackPkgs;
  const markedDays = new Set(hist.map((h) => h.submittedAt.slice(0, 10)));
  const weakest = last?.subscores?.length
    ? [...last.subscores].sort((a, b) => a.score / Math.max(1, a.maxScore) - b.score / Math.max(1, b.maxScore))[0]
    : undefined;

  return (
    <div className="grid items-start gap-5 pt-5 xl:grid-cols-[minmax(0,1fr)_330px]">
    <div className="min-w-0">
      <h1 className="text-xl font-extrabold">Dashboard Peserta</h1>
      {data.announcement && (
        <div className="mt-4 flex items-start gap-2 rounded-2xl bg-[var(--amber-soft)] px-4 py-3 text-sm font-semibold">
          <Sparkles size={18} className="mt-0.5 shrink-0 text-[var(--amber)]" />
          <span>{data.announcement}</span>
        </div>
      )}

      {/* Hero sapaan */}
      <section className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_250px]">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[#e6effd] via-[#f2f7fe] to-white shadow-soft dark:from-[#12294f] dark:via-[#12203c] dark:to-[#12203c]">
          <img
            src={heroTutor}
            alt="Ilustrasi tutor Tryout Lulus memegang buku"
            className="pointer-events-none absolute bottom-0 left-0 h-full w-[40%] object-cover object-left opacity-90 sm:w-[36%]"
          />
          <div className="relative px-5 py-6 pl-[43%] sm:px-7 sm:pl-[38%]">
            <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
              {greeting}, {props.userName}!
            </h2>
            <p className="mt-1.5 text-sm font-semibold text-[var(--dim)]">
              Latihan seperti ujian aslinya, sampai lulus.
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              {hist.length > 0
                ? <>Kamu sudah mengikuti <b>{hist.length} tryout</b>{last ? <> · skor terakhir <b>{last.score}/{last.maxScore}</b> ({last.packageTitle})</> : null}.</>
                : <>Mulai dari tryout gratis, lalu perdalam lewat menu Belajar yang tersinkron dengan soalnya.</>}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => document.getElementById("paket-tryout")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1d6ff2] px-5 text-sm font-extrabold text-white shadow-soft"
              >
                Mulai Tryout <ArrowRight size={16} />
              </button>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-xs font-bold dark:bg-white/10">
                <Users size={14} /> {data.stats.totalParticipants} peserta
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-xs font-bold dark:bg-white/10">
                <Target size={14} /> Target SKD: TWK 65 · TIU 80 · TKP 166
              </span>
            </div>
          </div>
        </div>
        <div className="grid gap-4">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-soft">
            <p className="flex items-center gap-2 font-extrabold"><BookOpen size={18} className="text-[#1d6ff2]" /> Materi &amp; Video Belajar</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]">Materi mendalam + video semua subtes, tersinkron dengan soal tryout.</p>
            <button type="button" onClick={props.onGoBelajar} className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-blue-200 px-4 text-sm font-extrabold text-[#1d6ff2]">
              Buka Belajar <ChevronRight size={15} />
            </button>
          </div>
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-soft">
            <p className="flex items-center gap-2 font-extrabold"><BarChart3 size={18} className="text-[#1d6ff2]" /> Analisis &amp; Pembahasan</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]">Skor per subtes, pembahasan tiap soal, dan peringkatmu.</p>
            <button type="button" onClick={() => props.onNavigate(hist.length ? "history" : "ranking")} className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-blue-200 px-4 text-sm font-extrabold text-[#1d6ff2]">
              {hist.length ? "Lihat Riwayat" : "Lihat Ranking"} <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* Statistik */}
      <section aria-label="Statistik belajarmu" className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          { label: "Tryout Diikuti", value: String(hist.length), sub: hist.length ? `Terakhir: ${last?.packageTitle ?? "-"}` : "Belum ada, mulai yang gratis", icon: ClipboardList, spark: hist.slice(0, 8).reverse().map(pctOf), color: "#1d6ff2" },
          { label: "Skor Rata-rata", value: hist.length ? `${avgPct}%` : "-", sub: "Dari semua tryout selesai", icon: BarChart3, spark: hist.slice(0, 8).reverse().map(pctOf), color: "#16a34a" },
          { label: "Peringkat Terbaik", value: bestRank ? `#${bestRank}` : "-", sub: hist.length ? `Skor terbaik ${bestPct}% · ${data.stats.totalParticipants} peserta` : "Selesaikan tryout untuk masuk ranking", icon: Trophy, spark: hist.slice(0, 8).reverse().map((h) => h.score), color: "#7c5cf0" },
          { label: "Materi Selesai", value: `${doneTopics}/${totalTopics || "-"}`, sub: totalTopics ? `${belajarPct}% topik Belajar tuntas` : "Memuat topik Belajar…", icon: BookOpen, spark: [0, doneTopics], color: "#f59e0b" },
        ].map((card) => (
          <div key={card.label} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-soft">
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-extrabold text-[var(--dim)]">{card.label}</p>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--amber-soft)] text-[#1d6ff2]"><card.icon size={18} /></span>
            </div>
            <p className="tnum mt-1 text-3xl font-extrabold leading-none">{card.value}</p>
            <p className="mt-1.5 line-clamp-2 text-xs font-semibold text-[var(--dim)]">{card.sub}</p>
            <div className="mt-2"><Sparkline values={card.spark} color={card.color} /></div>
          </div>
        ))}
      </section>

      {/* Quick Links */}
      <section aria-label="Tautan cepat" className="mt-5">
        <h2 className="font-extrabold">Tautan Cepat</h2>
        <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
          {[
            { label: "Tryout CPNS", icon: Landmark, onClick: () => { props.setTrack("cpns"); document.getElementById("paket-tryout")?.scrollIntoView({ behavior: "smooth" }); } },
            { label: "Tryout SNBT", icon: GraduationCap, onClick: () => { props.setTrack("snbt"); document.getElementById("paket-tryout")?.scrollIntoView({ behavior: "smooth" }); } },
            { label: "Belajar", icon: BookOpen, onClick: props.onGoBelajar },
            { label: "Ranking", icon: Trophy, onClick: () => props.onNavigate("ranking") },
            { label: "Formasi CPNS", icon: Briefcase, onClick: () => props.onNavigate("formasi") },
            { label: "Paket Premium", icon: Crown, onClick: () => document.getElementById("paket-tryout")?.scrollIntoView({ behavior: "smooth" }) },
          ].map((link) => (
            <button key={link.label} type="button" onClick={link.onClick} aria-label={link.label} className="flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-2 text-center text-xs font-extrabold shadow-soft">
              <link.icon size={22} className="text-[#1d6ff2]" /> {link.label}
            </button>
          ))}
        </div>
      </section>

      {/* Performa + progres */}
      <section className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft">
          <h2 className="flex items-center gap-2 font-extrabold"><BarChart3 size={18} className="text-[#1d6ff2]" /> Performa per Subtes</h2>
          {last?.subscores?.length ? (
            <>
              <p className="mt-1 text-xs font-semibold text-[var(--dim)]">Dari tryout terakhir: {last.packageTitle}</p>
              <div className="mt-4 flex h-36 items-end gap-3" role="img" aria-label={last.subscores.map((x) => `${x.name} ${x.score} dari ${x.maxScore}`).join(", ")}>
                {last.subscores.map((x) => {
                  const pct = x.maxScore ? Math.round((x.score / x.maxScore) * 100) : 0;
                  return (
                    <div key={x.name} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                      <span className="tnum text-xs font-extrabold">{pct}%</span>
                      <div className="flex h-24 w-full items-end rounded-xl bg-[var(--surface-2)]">
                        <div className="w-full rounded-xl bg-gradient-to-t from-[#1d6ff2] to-[#7db4ff]" style={{ height: `${Math.max(4, pct)}%` }} />
                      </div>
                      <span className="w-full truncate text-center text-[11px] font-bold text-[var(--dim)]">{x.name}</span>
                    </div>
                  );
                })}
              </div>
              {weakest && (
                <p className="mt-3 text-sm font-semibold">Fokus berikutnya: <b>{weakest.name}</b> — pelajari materinya di menu Belajar.</p>
              )}
            </>
          ) : (
            <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
              Belum ada data performa. Selesaikan satu tryout, grafik skor per subtesmu muncul di sini.
            </p>
          )}
        </div>
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft">
          <h2 className="flex items-center gap-2 font-extrabold"><BookOpen size={18} className="text-[#1d6ff2]" /> Progres Belajar</h2>
          <div className="mt-4 flex items-center gap-4">
            <Donut pct={belajarPct} label="Progres topik Belajar selesai" />
            <ul className="min-w-0 flex-1 space-y-1.5 text-sm font-semibold">
              <li className="flex justify-between gap-2"><span className="text-[var(--dim)]">Topik selesai</span><span className="tnum font-extrabold">{doneTopics}</span></li>
              <li className="flex justify-between gap-2"><span className="text-[var(--dim)]">Total topik</span><span className="tnum font-extrabold">{totalTopics || "-"}</span></li>
              <li className="flex justify-between gap-2"><span className="text-[var(--dim)]">Halaman materi</span><span className="tnum font-extrabold">{belajar.data?.pages.length ?? "-"}</span></li>
              <li className="flex justify-between gap-2"><span className="text-[var(--dim)]">Video pembelajaran</span><span className="tnum font-extrabold">{(belajar.data?.pages ?? []).reduce((n, pg) => n + pg.videoCount, 0) || "-"}</span></li>
            </ul>
          </div>
          <button type="button" onClick={props.onGoBelajar} className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#1d6ff2] px-4 text-sm font-extrabold text-white">
            Lanjut Belajar <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* Track switch */}
      <div
        role="tablist"
        aria-label="Pilih jalur ujian"
        className="mt-5 grid grid-cols-2 gap-1 rounded-2xl bg-[var(--surface-2)] p-1"
      >
        {(
          [
            ["cpns", "CPNS · SKD", Landmark],
            ["snbt", "SNBT · UTBK", GraduationCap],
          ] as const
        ).map(([key, label, Icon]) => (
          <button
            key={key}
            role="tab"
            aria-selected={track === key}
            type="button"
            onClick={() => props.setTrack(key)}
            className={`flex min-h-12 items-center justify-center gap-2 rounded-xl text-sm font-extrabold transition ${
              track === key
                ? "bg-[#1d6ff2] text-white shadow"
                : "text-[var(--dim)]"
            }`}
          >
            <Icon size={18} /> {label}
          </button>
        ))}
      </div>

      <p className="mt-4 text-sm text-[var(--dim)]">
        {track === "cpns"
          ? "SKD terdiri dari TWK, TIU, dan TKP. Nilai TWK/TIU: benar 5, salah 0. TKP berbobot 1–5 tiap pilihan."
          : "Fokus tiga kelompok: Penalaran Umum, Kuantitatif, dan Literasi (Bahasa Indonesia & Inggris). Skor akhir berupa estimasi skala 200–1000."}
      </p>

      {/* Packages */}
      <section id="paket-tryout" aria-label="Paket tryout" className="mt-4 scroll-mt-24 space-y-4">
        {shownPkgs.length === 0 && (
          <p className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm font-semibold text-[var(--dim)] shadow-soft">Tidak ada paket yang cocok dengan pencarian “{props.searchQuery}” di jalur ini.</p>
        )}
        {shownPkgs.map((pkg) => (
          <PackageCard
            key={pkg.slug}
            pkg={pkg}
            unlocked={pkg.isFree || props.unlocked.has(pkg.slug)}
            onStart={() => props.onStart(pkg)}
            onOrder={() => props.onOrder(pkg)}
          />
        ))}
        {bundle && (
          <PackageCard
            pkg={bundle}
            unlocked={
              props.unlocked.has("cpns-premium") &&
              props.unlocked.has("snbt-premium")
            }
            onStart={() => {
              const target = data.packages.find(
                (p) => p.slug === `${track}-premium`,
              );
              if (target) props.onStart(target);
            }}
            onOrder={() => props.onOrder(bundle)}
          />
        )}
      </section>

      <button
        type="button"
        onClick={props.onGoBelajar}
        aria-label="Buka menu Belajar: materi dan video pembelajaran"
        className="mt-4 flex w-full items-center gap-3 rounded-3xl bg-[#1d6ff2] p-5 text-left text-white"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1d6ff2] text-white">
          <BookOpen size={24} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold">Menu Belajar: materi + video pembelajaran</span>
          <span className="mt-0.5 block text-sm text-blue-100">
            Materi mendalam + video pembelajaran semua subtes CPNS &amp; SNBT, tersinkron dengan soal tryout-nya.
          </span>
        </span>
        <ArrowRight size={20} className="shrink-0" />
      </button>

      {pending.length > 0 && (
        <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-soft px-4 py-3 text-sm">
          <p className="font-bold">Pesanan menunggu konfirmasi</p>
          {pending.map((p) => (
            <p key={p.code} className="mt-1 text-[var(--dim)]">
              {p.packageTitle} · kode{" "}
              <span className="font-bold text-[var(--text)]">{p.code}</span> —
              akses terbuka otomatis setelah admin mengonfirmasi pembayaran.
            </p>
          ))}
        </div>
      )}

      {/* Access code */}
      <section className="mt-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-5">
        <h2 className="flex items-center gap-2 font-extrabold">
          <ShieldCheck size={19} className="text-[var(--amber)]" />
          Sudah punya kode akses?
        </h2>
        <p className="mt-1 text-sm text-[var(--dim)]">
          Kode akses (token) kamu terima setelah membuat pesanan paket
          premium/bundle, dan aktif setelah admin mengonfirmasi pembayaran.
          Masukkan kodenya di sini untuk membuka akses di perangkat ini.
        </p>
        <div className="mt-3 flex gap-2">
          <input
            {...FIELDS.checkAccess.code}
            aria-label="Kode akses"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
            placeholder="TL-XXXXXX"
            className="tnum min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-bold uppercase outline-none focus:border-[var(--amber)]"
          />
          <button
            type="button"
            disabled={!codeInput.trim() || check.isPending}
            onClick={() => check.mutate(codeInput.trim())}
            className="shrink-0 rounded-xl bg-[var(--accent)] px-4 font-bold text-[var(--on-accent)] disabled:opacity-50"
          >
            {check.isPending ? "Memeriksa…" : "Buka Akses"}
          </button>
        </div>
        {codeMsg && <p className="mt-2 text-sm font-semibold">{codeMsg}</p>}
      </section>

      {/* Ranking preview */}
      <RankingPreview
        slug={`${track}-gratis`}
        title={`Ranking ${track === "cpns" ? "CPNS" : "SNBT"} Gratis`}
        onSeeAll={() => props.onSeeRanking(`${track}-gratis`)}
      />

      {/* How it works */}
      <section className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          [Play, "1. Pilih paket", "Mulai dari yang gratis, atau buka premium untuk soal lebih banyak."],
          [Timer, "2. Kerjakan dengan timer", "Tandai soal ragu-ragu, jawaban terkirim otomatis saat waktu habis."],
          [BookOpenCheck, "3. Baca pembahasan", "Lihat skor, posisi ranking, dan pembahasan setiap soal."],
        ].map(([Icon, title, desc]) => {
          const I = Icon as typeof Play;
          return (
            <div
              key={title as string}
              className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4"
            >
              <I size={22} className="text-[var(--amber)]" />
              <p className="mt-2 font-extrabold">{title as string}</p>
              <p className="mt-1 text-sm text-[var(--dim)]">{desc as string}</p>
            </div>
          );
        })}
      </section>

      <footer className="mt-8 text-center text-xs leading-relaxed text-[var(--dim)]">
        <p>
          Soal-soal di sini adalah soal latihan orisinal untuk persiapan, bukan
          soal resmi BKN/SNPMB dan tidak berafiliasi dengan keduanya. Skor SNBT
          adalah estimasi latihan.
        </p>
      </footer>
    </div>

    {/* Kolom kanan: kalender, jadwal, pengingat */}
    <aside className="space-y-4">
      <MiniCalendar marked={markedDays} />
      <section aria-label="Saran belajar hari ini" className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft">
        <h2 className="font-extrabold">Saran Hari Ini</h2>
        <ol className="mt-3 space-y-3">
          {[
            weakest
              ? { title: `Perdalam materi ${weakest.name}`, sub: "Subtes terlemah di tryout terakhirmu", onClick: props.onGoBelajar }
              : { title: "Baca materi satu subtes", sub: "Mulai dari menu Belajar", onClick: props.onGoBelajar },
            { title: hist.length ? "Ulangi tryout & naikkan skor" : "Kerjakan tryout gratis pertama", sub: track === "cpns" ? "Jalur CPNS · SKD" : "Jalur SNBT · UTBK", onClick: () => document.getElementById("paket-tryout")?.scrollIntoView({ behavior: "smooth" }) },
            { title: "Cek posisi rankingmu", sub: "Bandingkan dengan peserta lain", onClick: () => props.onNavigate("ranking") },
          ].map((item, i) => (
            <li key={item.title}>
              <button type="button" onClick={item.onClick} className="flex w-full items-start gap-3 rounded-2xl border-l-4 border-[#1d6ff2] bg-[var(--surface-2)] px-3.5 py-3 text-left">
                <span className="tnum flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1d6ff2] text-xs font-extrabold text-white">{i + 1}</span>
                <span className="min-w-0">
                  <span className="block text-sm font-extrabold leading-snug">{item.title}</span>
                  <span className="block text-xs font-semibold text-[var(--dim)]">{item.sub}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </section>
      <section id="pengingat" aria-label="Pengingat" className="scroll-mt-24 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft">
        <h2 className="flex items-center gap-2 font-extrabold"><Bell size={18} className="text-[#1d6ff2]" /> Pengingat Pintar</h2>
        <ul className="mt-3 space-y-2.5 text-sm font-semibold">
          {data.announcement && <li className="rounded-2xl bg-[var(--amber-soft)] px-3.5 py-3">{data.announcement}</li>}
          {pending.map((pend) => (
            <li key={pend.code} className="rounded-2xl bg-[var(--amber-soft)] px-3.5 py-3">
              Pesanan {pend.packageTitle} menunggu konfirmasi admin (kode {pend.code}).
            </li>
          ))}
          {last && (
            <li className="rounded-2xl bg-[var(--surface-2)] px-3.5 py-3">
              Tryout terakhir: {last.packageTitle} · skor {last.score}/{last.maxScore}.
            </li>
          )}
          {!data.announcement && pending.length === 0 && !last && (
            <li className="rounded-2xl bg-[var(--surface-2)] px-3.5 py-3 text-[var(--dim)]">
              Belum ada pengingat. Mulai tryout gratis pertamamu hari ini.
            </li>
          )}
        </ul>
      </section>
    </aside>
    </div>
  );
}

function PackageCard(props: {
  pkg: Pkg;
  unlocked: boolean;
  onStart: () => void;
  onOrder: () => void;
}) {
  const { pkg } = props;
  const isBundle = pkg.track === "bundle";
  return (
    <article
      className={`rounded-3xl border p-5 ${
        isBundle
          ? "border-blue-300 bg-[var(--amber-soft)]"
          : "border-[var(--border)] bg-[var(--surface)]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold leading-snug">{pkg.title}</h3>
          <p className="mt-1 text-sm text-[var(--dim)]">{pkg.description}</p>
        </div>
        {pkg.isFree ? (
          <span className="shrink-0 rounded-full bg-[var(--green-soft)] px-3 py-1 text-xs font-extrabold text-[var(--green)]">
            GRATIS
          </span>
        ) : props.unlocked ? (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--green-soft)] px-3 py-1 text-xs font-extrabold text-[var(--green)]">
            <BadgeCheck size={14} /> TERBUKA
          </span>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--surface-2)] px-3 py-1 text-xs font-extrabold text-[var(--dim)]">
            <Lock size={13} /> PREMIUM
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {pkg.subtests.map((s) => (
          <span
            key={s}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-xs font-bold"
          >
            {subtestIcon(s)} {s}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <div className="text-sm font-semibold text-[var(--dim)]">
          <span className="inline-flex items-center gap-1">
            <ListChecks size={16} /> {pkg.questionCount} soal
          </span>
          {pkg.durationMin > 0 && (
            <span className="ml-3 inline-flex items-center gap-1">
              <Clock size={16} /> {pkg.durationMin} menit
            </span>
          )}
          {!pkg.isFree && (
            <div className="mt-1">
              {pkg.comparePrice > pkg.price && (
                <span className="tnum mr-2 line-through">
                  {rupiah(pkg.comparePrice)}
                </span>
              )}
              <span className="tnum text-xl font-extrabold text-[var(--text)]">
                {rupiah(pkg.price)}
              </span>
            </div>
          )}
        </div>
        {props.unlocked ? (
          <button
            type="button"
            onClick={props.onStart}
            aria-label={`Mulai ${pkg.title}`}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1d6ff2] px-5 font-extrabold text-white"
          >
            <Play size={18} /> Mulai Tryout
          </button>
        ) : (
          <button
            type="button"
            onClick={props.onOrder}
            aria-label={`Beli ${pkg.title}`}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--amber)] px-5 font-extrabold text-white"
          >
            <Wallet size={18} /> Beli Paket
          </button>
        )}
      </div>
    </article>
  );
}

function RankingPreview(props: {
  slug: string;
  title: string;
  onSeeAll: () => void;
}) {
  const ranking = useQuery({
    queryKey: ["ranking", props.slug],
    queryFn: () => api.getRanking({ packageSlug: props.slug }),
  });
  const entries = ranking.data?.entries.slice(0, 5) ?? [];
  return (
    <section className="mt-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-5">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-extrabold">
          <Trophy size={19} className="text-[var(--amber)]" /> {props.title}
        </h2>
        <button
          type="button"
          onClick={props.onSeeAll}
          className="inline-flex items-center gap-1 text-sm font-bold text-[var(--amber)]"
        >
          Lihat semua <ArrowRight size={15} />
        </button>
      </div>
      {entries.length === 0 ? (
        <p className="mt-3 text-sm text-[var(--dim)]">
          Belum ada peserta yang menyelesaikan tryout ini. Jadilah yang pertama
          di puncak ranking.
        </p>
      ) : (
        <ol className="mt-3 space-y-2">
          {entries.map((e) => (
            <li
              key={e.rank}
              className="flex items-center gap-3 rounded-xl bg-[var(--surface-2)] px-3 py-2.5"
            >
              <span
                className={`tnum flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-extrabold ${
                  e.rank === 1
                    ? "bg-[#1d6ff2] text-white"
                    : "bg-[var(--surface)] text-[var(--dim)]"
                }`}
              >
                {e.rank}
              </span>
              <span className="min-w-0 flex-1 truncate font-bold">{e.name}</span>
              <span className="tnum font-extrabold">
                {e.score}
                <span className="text-sm font-semibold text-[var(--dim)]">
                  /{e.maxScore}
                </span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

// ----------------------------------------------------------------- Modals
function ModalShell(props: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label={props.title}
        className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[var(--surface)] p-5 pb-safe text-[var(--text)] sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-lg font-extrabold">{props.title}</h2>
          <button
            type="button"
            aria-label="Tutup"
            onClick={props.onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)]"
          >
            <X size={18} />
          </button>
        </div>
        {props.children}
      </div>
    </div>
  );
}

function StartModal(props: {
  pkg: Pkg;
  name: string;
  accessCode: string;
  onClose: () => void;
  onStarted: (s: Session) => void;
}) {
  const [name, setName] = useState(props.name);
  const [error, setError] = useState("");
  const start = useMutation({
    mutationFn: () =>
      api.startAttempt({
        packageSlug: props.pkg.slug,
        name: name.trim(),
        accessCode: props.accessCode,
      }),
    onSuccess: (res) => {
      props.onStarted({
        ...res,
        name: name.trim(),
        accessCode: props.accessCode,
        answers: res.questions.map(() => null),
        flags: res.questions.map(() => false),
        deadline: Date.now() + res.durationMin * 60_000,
      });
    },
    onError: (e) => setError(e.message),
  });
  return (
    <ModalShell title={props.pkg.title} onClose={props.onClose}>
      <div className="mt-2 flex flex-wrap gap-2 text-sm font-bold">
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-2)] px-3 py-1.5">
          <ListChecks size={15} /> {props.pkg.questionCount} soal
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-2)] px-3 py-1.5">
          <Timer size={15} /> {props.pkg.durationMin} menit
        </span>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-2)] px-3 py-1.5">
          {props.pkg.subtests.join(" · ")}
        </span>
      </div>
      <ul className="mt-4 space-y-1.5 text-sm text-[var(--dim)]">
        <li>• Timer mulai berjalan begitu kamu menekan tombol mulai.</li>
        <li>• Tandai soal yang ragu-ragu untuk kembali lagi nanti.</li>
        <li>• Jawaban terkirim otomatis saat waktu habis.</li>
        <li>• Skor, ranking, dan pembahasan langsung keluar setelah selesai.</li>
      </ul>
      <label htmlFor="start-name" className="mt-5 block text-sm font-bold">
        Nama peserta (tampil di ranking)
      </label>
      <input
        {...FIELDS.startAttempt.name}
        id="start-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Contoh: Budi Santoso"
        className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-3 font-semibold outline-none focus:border-[var(--amber)]"
      />
      {error && <p className="mt-2 text-sm font-semibold text-[var(--red)]">{error}</p>}
      <button
        type="button"
        disabled={start.isPending}
        onClick={() => {
          if (!name.trim()) {
            setError("Isi nama peserta dulu ya.");
            return;
          }
          setError("");
          start.mutate();
        }}
        className="mt-5 flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-[#1d6ff2] py-3.5 font-extrabold text-white disabled:opacity-60"
      >
        <Play size={19} />
        {start.isPending ? "Menyiapkan soal…" : "Mulai Sekarang"}
      </button>
    </ModalShell>
  );
}

// ---------------------------------------------------------- Pembayaran
const PAYMENT_METHODS: { group: string; rows: { label: string; number: string; holder: string }[] }[] = [
  {
    group: "Bank (A/n Alrahmanto)",
    rows: [
      { label: "Bank BCA", number: "0322399471", holder: "A/n Alrahmanto" },
      { label: "Bank Jago", number: "100990716618", holder: "A/n Alrahmanto" },
      { label: "SeaBank", number: "901185682746", holder: "A/n Alrahmanto" },
      { label: "BNI", number: "2096622981", holder: "A/n Alrahmanto" },
    ],
  },
  {
    group: "E-Wallet",
    rows: [
      { label: "GoPay", number: "082384898167", holder: "Alrahmanto" },
      { label: "GoPay", number: "085159809665", holder: "Turiyah" },
      { label: "DANA", number: "085805421635", holder: "ALRAHMANTO" },
      { label: "OVO", number: "082384898167", holder: "Alrahmanto" },
    ],
  },
];

function CopyNumberButton(props: { label: string; number: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={`Salin nomor ${props.label} ${props.number}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(props.number);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
      className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-full border border-blue-200 px-3 text-xs font-extrabold text-[#1d6ff2]"
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
      {copied ? "Tersalin" : "Salin"}
    </button>
  );
}

function PaymentMethods(props: { paymentInfo: string }) {
  // Info pembayaran bawaan ditampilkan terstruktur (poster QRIS + daftar
  // bank/e-wallet dengan tombol salin). Jika admin mengubah teks info
  // pembayaran di panel admin, teks admin yang ditampilkan apa adanya.
  if (!props.paymentInfo.includes("0322399471")) {
    return (
      <p className="mt-1 whitespace-pre-line text-[var(--dim)]">
        {props.paymentInfo}
      </p>
    );
  }
  return (
    <div className="mt-2">
      <p className="text-[var(--dim)]">
        Transfer sesuai nominal paket ke salah satu tujuan di bawah, atau scan
        QRIS Aanjutawan Store, lalu kirim bukti pembayaran beserta kode
        pesananmu ke WhatsApp admin.
      </p>
      <img
        src={qrisPoster}
        alt="Poster QRIS Aanjutawan Store (NMID ID102326355264) beserta daftar pembayaran bank dan e-wallet"
        className="mx-auto mt-3 max-h-[420px] w-auto rounded-2xl border border-[var(--border)] object-contain"
        loading="lazy"
      />
      {PAYMENT_METHODS.map((group) => (
        <div key={group.group} className="mt-4">
          <p className="text-xs font-extrabold uppercase tracking-wide text-[var(--dim)]">
            {group.group}
          </p>
          <ul className="mt-1.5 divide-y divide-[var(--border)]">
            {group.rows.map((row) => (
              <li
                key={`${row.label}-${row.number}`}
                className="flex items-center justify-between gap-3 py-2"
              >
                <span className="min-w-0">
                  <span className="block font-extrabold">{row.label}</span>
                  <span className="tnum block text-sm font-semibold text-[var(--dim)]">
                    {row.number} · {row.holder}
                  </span>
                </span>
                <CopyNumberButton label={row.label} number={row.number} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function OrderModal(props: {
  pkg: Pkg;
  name: string;
  paymentInfo: string;
  waAdmin: string;
  onClose: () => void;
  onCode: (code: string) => void;
}) {
  const [name, setName] = useState(props.name);
  const [whatsapp, setWhatsapp] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState<ApiResponse<typeof api, "createOrder"> | null>(
    null,
  );
  const [statusMsg, setStatusMsg] = useState("");
  const order = useMutation({
    mutationFn: () =>
      api.createOrder({
        packageSlug: props.pkg.slug,
        name: name.trim(),
        whatsapp: whatsapp.trim(),
      }),
    onSuccess: (res) => {
      setDone(res);
      props.onCode(res.code);
    },
    onError: (e) => setError(e.message),
  });
  const check = useMutation({
    mutationFn: (code: string) => api.checkAccess({ code }),
    onSuccess: (res) => {
      if (res.status === "confirmed")
        setStatusMsg("Sudah dikonfirmasi! Paketmu terbuka, tutup jendela ini dan mulai tryout.");
      else if (res.status === "rejected")
        setStatusMsg("Pesanan ditolak admin. Hubungi admin untuk info lebih lanjut.");
      else
        setStatusMsg("Masih menunggu konfirmasi admin. Setelah pembayaranmu dicek, akses terbuka otomatis.");
    },
    onError: (e) => setStatusMsg(e.message),
  });

  if (done) {
    return (
      <ModalShell title="Pesanan dibuat" onClose={props.onClose}>
        <p className="mt-2 text-sm text-[var(--dim)]">
          {done.packageTitle} ·{" "}
          <span className="tnum font-extrabold text-[var(--text)]">
            {rupiah(done.price)}
          </span>
        </p>
        <div className="mt-4 rounded-2xl bg-[var(--surface-2)] p-4 text-center">
          <p className="text-xs font-bold uppercase tracking-wide text-[var(--dim)]">
            Kode akses (token) kamu
          </p>
          <p className="tnum mt-1 text-3xl font-extrabold tracking-widest">
            {done.code}
          </p>
          <p className="mt-1 text-xs text-[var(--dim)]">
            Simpan token ini. Token yang sama membuka paket premium dan menu
            Belajar setelah pembayaranmu dikonfirmasi admin.
          </p>
        </div>
        <div className="mt-4 rounded-2xl border border-[var(--border)] p-4 text-sm leading-relaxed">
          <p className="font-extrabold">Cara membayar</p>
          <PaymentMethods paymentInfo={done.paymentInfo} />
        </div>
        {done.waAdmin && (
          <a
            href={waLink(
              done.waAdmin,
              `Halo admin, saya ${name} sudah memesan ${done.packageTitle} (${rupiah(done.price)}) dengan kode ${done.code}. Berikut bukti pembayarannya.`,
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#16a34a] font-extrabold text-white"
          >
            <MessageCircle size={19} /> Kirim Bukti via WhatsApp
          </a>
        )}
        <button
          type="button"
          disabled={check.isPending}
          onClick={() => check.mutate(done.code)}
          className="mt-3 w-full rounded-full border-2 border-[var(--border)] py-3 font-extrabold disabled:opacity-60"
        >
          {check.isPending ? "Memeriksa…" : "Cek Status Konfirmasi"}
        </button>
        {statusMsg && (
          <p className="mt-3 text-sm font-semibold">{statusMsg}</p>
        )}
      </ModalShell>
    );
  }

  return (
    <ModalShell title={`Beli ${props.pkg.title}`} onClose={props.onClose}>
      <p className="mt-2 text-sm text-[var(--dim)]">{props.pkg.description}</p>
      <div className="mt-3 flex items-baseline gap-2">
        {props.pkg.comparePrice > props.pkg.price && (
          <span className="tnum font-semibold text-[var(--dim)] line-through">
            {rupiah(props.pkg.comparePrice)}
          </span>
        )}
        <span className="tnum text-2xl font-extrabold">
          {rupiah(props.pkg.price)}
        </span>
      </div>
      <label htmlFor="order-name" className="mt-5 block text-sm font-bold">
        Nama lengkap
      </label>
      <input
        {...FIELDS.createOrder.name}
        id="order-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Contoh: Budi Santoso"
        className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-3 font-semibold outline-none focus:border-[var(--amber)]"
      />
      <label htmlFor="order-wa" className="mt-4 block text-sm font-bold">
        Nomor WhatsApp aktif
      </label>
      <input
        {...FIELDS.createOrder.whatsapp}
        id="order-wa"
        inputMode="tel"
        value={whatsapp}
        onChange={(e) => setWhatsapp(e.target.value)}
        placeholder="Contoh: 081234567890"
        className="tnum mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-3 font-semibold outline-none focus:border-[var(--amber)]"
      />
      {error && <p className="mt-2 text-sm font-semibold text-[var(--red)]">{error}</p>}
      <button
        type="button"
        disabled={order.isPending}
        onClick={() => {
          if (!name.trim()) return setError("Isi nama lengkap dulu ya.");
          if (whatsapp.replace(/\D/g, "").length < 9)
            return setError("Nomor WhatsApp sepertinya belum lengkap.");
          setError("");
          order.mutate();
        }}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--amber)] py-3.5 font-extrabold text-white disabled:opacity-60"
      >
        <Wallet size={19} />
        {order.isPending ? "Membuat pesanan…" : "Buat Pesanan"}
      </button>
      <details className="mt-4 rounded-2xl border border-[var(--border)] p-4 text-sm leading-relaxed">
        <summary className="cursor-pointer font-extrabold">
          Lihat cara pembayaran (QRIS, bank, e-wallet)
        </summary>
        <PaymentMethods paymentInfo={props.paymentInfo} />
      </details>
      <p className="mt-3 text-center text-xs leading-relaxed text-[var(--dim)]">
        Setelah pesanan dibuat kamu langsung menerima kode akses (token) dan
        petunjuk pembayaran. Token aktif membuka paket &amp; menu Belajar
        setelah admin mengonfirmasi pembayaranmu.
      </p>
    </ModalShell>
  );
}

// ------------------------------------------------------------------ Exam
function ExamView(props: {
  session: Session;
  onChange: (s: Session) => void;
  onFinish: (res: Result) => void;
}) {
  const { session } = props;
  const [index, setIndex] = useState(0);
  const [showNav, setShowNav] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [remaining, setRemaining] = useState(
    Math.max(0, Math.round((session.deadline - Date.now()) / 1000)),
  );
  const [error, setError] = useState("");
  const submittedRef = useRef(false);

  const submit = useMutation({
    mutationFn: () =>
      api.submitAttempt({
        attemptId: session.attemptId,
        answers: session.answers,
      }),
    onSuccess: (res) => props.onFinish(res),
    onError: (e) => {
      submittedRef.current = false;
      setError(`Gagal mengirim jawaban: ${e.message}. Coba kirim lagi.`);
      setConfirming(true);
    },
  });

  const doSubmit = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    submit.mutate();
  };

  useEffect(() => {
    const tick = () => {
      const left = Math.max(0, Math.round((session.deadline - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0) doSubmit();
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.deadline]);

  const total = session.questions.length;
  const answered = session.answers.filter((a) => a !== null).length;
  const flagged = session.flags.filter(Boolean).length;
  const q = session.questions[index];
  if (!q) return null;

  const choose = (opt: number) => {
    const answers = [...session.answers];
    answers[index] = answers[index] === opt ? null : opt;
    props.onChange({ ...session, answers });
  };
  const toggleFlag = () => {
    const flags = [...session.flags];
    flags[index] = !flags[index];
    props.onChange({ ...session, flags });
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)] pt-safe">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-extrabold">
              {session.packageTitle}
            </p>
            <p className="text-xs font-semibold text-[var(--dim)]">
              Terjawab {answered} dari {total} soal
            </p>
          </div>
          <div
            aria-label={`Sisa waktu ${fmtClock(remaining)}`}
            className={`tnum inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-base font-extrabold ${
              remaining <= 300
                ? "animate-pulse bg-[var(--red-soft)] text-[var(--red)]"
                : "bg-[#1d6ff2] text-white"
            }`}
          >
            <Timer size={17} /> {fmtClock(remaining)}
          </div>
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className="min-h-11 shrink-0 rounded-full bg-[var(--amber)] px-4 font-extrabold text-white"
          >
            Selesai
          </button>
        </div>
        <div className="h-1.5 bg-[var(--surface-2)]">
          <div
            className="h-full bg-[var(--amber)] transition-all"
            style={{ width: `${(answered / total) * 100}%` }}
          />
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl px-4 pb-32 pt-5">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3 py-1.5 text-xs font-extrabold">
            {subtestIcon(q.subtest)} {q.subtest}
          </span>
          <span className="tnum text-sm font-bold text-[var(--dim)]">
            Soal {index + 1} dari {total}
          </span>
        </div>

        {q.passage && (
          <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4 text-[15px] leading-relaxed">
            <p className="mb-1.5 text-xs font-extrabold uppercase tracking-wide text-[var(--dim)]">
              Bacaan
            </p>
            {q.passage}
          </div>
        )}

        <h2 className="mt-4 text-lg font-bold leading-relaxed">{q.stem}</h2>

        <div className="mt-4 space-y-2.5" role="radiogroup" aria-label="Pilihan jawaban">
          {q.options.map((opt, i) => {
            const selected = session.answers[index] === i;
            return (
              <button
                key={i}
                type="button"
                role="radio"
                aria-checked={selected}
                aria-label={`Pilihan ${LETTERS[i]}: ${opt}`}
                onClick={() => choose(i)}
                className={`flex w-full items-start gap-3 rounded-2xl border-2 p-4 text-left font-semibold transition ${
                  selected
                    ? "border-[var(--amber)] bg-[var(--amber-soft)]"
                    : "border-[var(--border)] bg-[var(--surface)]"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-extrabold ${
                    selected
                      ? "bg-[var(--amber)] text-white"
                      : "bg-[var(--surface-2)] text-[var(--dim)]"
                  }`}
                >
                  {LETTERS[i]}
                </span>
                <span className="pt-1 leading-relaxed">{opt}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={session.flags[index] ?? false}
          onClick={toggleFlag}
          className={`mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-bold ${
            session.flags[index]
              ? "bg-[var(--amber)] text-white"
              : "bg-[var(--surface-2)] text-[var(--dim)]"
          }`}
        >
          <Flag size={16} />
          {session.flags[index] ? "Ditandai ragu-ragu" : "Tandai ragu-ragu"}
        </button>

        {showNav && (
          <div className="mt-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4">
            <p className="mb-3 text-sm font-extrabold">Navigasi soal</p>
            <div className="grid grid-cols-6 gap-2 sm:grid-cols-9">
              {session.questions.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Ke soal ${i + 1}${session.answers[i] !== null ? ", sudah dijawab" : ""}${session.flags[i] ? ", ragu-ragu" : ""}`}
                  onClick={() => {
                    setIndex(i);
                    setShowNav(false);
                    window.scrollTo({ top: 0 });
                  }}
                  className={`tnum relative flex h-11 items-center justify-center rounded-xl font-extrabold ${
                    i === index
                      ? "bg-[#1d6ff2] text-white"
                      : session.answers[i] !== null
                        ? "bg-[var(--green-soft)] text-[var(--green)]"
                        : "bg-[var(--surface-2)] text-[var(--dim)]"
                  }`}
                >
                  {i + 1}
                  {session.flags[i] && (
                    <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[var(--amber)]" />
                  )}
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-[var(--dim)]">
              Hijau = sudah dijawab · titik kuning = ragu-ragu
            </p>
          </div>
        )}
      </main>

      <div className="pb-safe fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-3xl items-center gap-2 px-4 py-3">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
            aria-label="Soal sebelumnya"
            className="inline-flex min-h-12 items-center gap-1 rounded-full bg-[var(--surface-2)] px-4 font-extrabold disabled:opacity-40"
          >
            <ChevronLeft size={18} /> Kembali
          </button>
          <button
            type="button"
            onClick={() => setShowNav((v) => !v)}
            aria-expanded={showNav}
            className="tnum min-h-12 flex-1 whitespace-nowrap rounded-full border-2 border-[var(--border)] px-2 text-sm font-extrabold"
          >
            {answered}/{total} terjawab
          </button>
          {index < total - 1 ? (
            <button
              type="button"
              onClick={() => {
                setIndex(index + 1);
                window.scrollTo({ top: 0 });
              }}
              aria-label="Soal berikutnya"
              className="inline-flex min-h-12 items-center gap-1 rounded-full bg-[#1d6ff2] px-4 font-extrabold text-white"
            >
              Lanjut <ChevronRight size={18} />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="inline-flex min-h-12 items-center gap-1 rounded-full bg-[var(--amber)] px-4 font-extrabold text-white"
            >
              Selesai <Check size={18} />
            </button>
          )}
        </div>
      </div>

      {confirming && (
        <ModalShell title="Kirim jawaban?" onClose={() => setConfirming(false)}>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-2xl bg-[var(--green-soft)] p-3">
              <p className="tnum text-2xl font-extrabold text-[var(--green)]">{answered}</p>
              <p className="text-xs font-bold">Terjawab</p>
            </div>
            <div className="rounded-2xl bg-[var(--red-soft)] p-3">
              <p className="tnum text-2xl font-extrabold text-[var(--red)]">
                {total - answered}
              </p>
              <p className="text-xs font-bold">Kosong</p>
            </div>
            <div className="rounded-2xl bg-[var(--amber-soft)] p-3">
              <p className="tnum text-2xl font-extrabold">{flagged}</p>
              <p className="text-xs font-bold">Ragu-ragu</p>
            </div>
          </div>
          {total - answered > 0 && (
            <p className="mt-3 text-sm font-semibold text-[var(--red)]">
              Masih ada {total - answered} soal kosong. Soal kosong bernilai 0.
            </p>
          )}
          {error && (
            <p className="mt-3 text-sm font-semibold text-[var(--red)]">{error}</p>
          )}
          <button
            type="button"
            disabled={submit.isPending}
            onClick={doSubmit}
            className="mt-5 w-full rounded-full bg-[#1d6ff2] py-3.5 font-extrabold text-white disabled:opacity-60"
          >
            {submit.isPending ? "Mengirim & menghitung skor…" : "Ya, Kirim Jawaban"}
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className="mt-2 w-full rounded-full border-2 border-[var(--border)] py-3 font-extrabold"
          >
            Kembali Mengerjakan
          </button>
        </ModalShell>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Result
function ResultView(props: {
  result: Result;
  myName: string;
  onHome: () => void;
  onRanking: () => void;
  onRetry: () => void;
  onGoBelajar: (pageId: string) => void;
}) {
  const { result } = props;
  const [filter, setFilter] = useState<"all" | "correct" | "wrong" | "blank">(
    "all",
  );
  const ranking = useQuery({
    queryKey: ["ranking", result.packageSlug],
    queryFn: () => api.getRanking({ packageSlug: result.packageSlug }),
  });
  const myRank = ranking.data?.entries.find(
    (e) => e.name.trim().toLowerCase() === result.name.trim().toLowerCase(),
  );
  const isCpns = result.track === "cpns";
  const pct = result.maxScore ? Math.round((result.score / result.maxScore) * 100) : 0;
  const belowTargets = result.subscores.filter(
    (s) => s.targetPct !== null && s.maxScore > 0 && s.score / s.maxScore < s.targetPct,
  );
  const review = result.review
    .map((r, i) => ({ ...r, no: i + 1 }))
    .filter((r) => {
      if (filter === "correct") return r.userAnswer === r.correctAnswer;
      if (filter === "wrong")
        return r.userAnswer !== null && r.userAnswer !== r.correctAnswer;
      if (filter === "blank") return r.userAnswer === null;
      return true;
    });

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      <main className="mx-auto w-full max-w-3xl px-4 pb-16 pt-4">
        <section className="overflow-hidden rounded-3xl bg-[#1d6ff2] text-white">
          <div className="px-5 py-6 text-center sm:px-7">
            <p className="text-sm font-bold text-blue-200">
              Hasil {result.name}
            </p>
            {isCpns ? (
              <>
                <p className="tnum mt-2 text-6xl font-extrabold">
                  {result.score}
                  <span className="text-2xl font-bold text-blue-300">
                    /{result.maxScore}
                  </span>
                </p>
                <p className="mt-1 text-sm font-semibold text-blue-100">
                  Skor SKD latihan · {pct}% dari nilai maksimal
                </p>
              </>
            ) : (
              <>
                <p className="tnum mt-2 text-6xl font-extrabold">
                  {snbtEstimate(result.score, result.maxScore)}
                </p>
                <p className="mt-1 text-sm font-semibold text-blue-100">
                  Estimasi skor SNBT (skala 200–1000) · benar {result.score} dari{" "}
                  {result.maxScore} soal
                </p>
              </>
            )}
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs font-bold">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5">
                <CheckCircle2 size={14} /> Benar {result.correct}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5">
                <XCircle size={14} /> Salah {result.wrong}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5">
                <Circle size={14} /> Kosong {result.blank}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1.5">
                <Clock size={14} /> {fmtDuration(result.durationUsedSec)}
              </span>
              {myRank && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#1d6ff2] px-3 py-1.5 text-white">
                  <Trophy size={14} /> Peringkat #{myRank.rank} dari{" "}
                  {ranking.data?.totalParticipants} peserta
                </span>
              )}
            </div>
            {isCpns && (
              <p
                className={`mx-auto mt-4 max-w-md rounded-2xl px-4 py-3 text-sm font-bold ${
                  belowTargets.length === 0
                    ? "bg-green-500/20 text-green-200"
                    : "bg-[#1d6ff2]/20 text-amber-200"
                }`}
              >
                {belowTargets.length === 0
                  ? "Semua subtes melewati indikator passing grade. Pertahankan!"
                  : `Masih di bawah indikator passing grade: ${belowTargets
                      .map((s) => s.name)
                      .join(", ")}. Fokus latihan di subtes itu ya.`}
              </p>
            )}
          </div>
        </section>

        {/* Subscores */}
        <section className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-5">
          <h2 className="font-extrabold">Skor per subtes</h2>
          <div className="mt-4 space-y-4">
            {result.subscores.map((s) => {
              const ratio = s.maxScore ? s.score / s.maxScore : 0;
              const pass = s.targetPct === null || ratio >= s.targetPct;
              return (
                <div key={s.name}>
                  <div className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="inline-flex items-center gap-1.5 font-extrabold">
                      {subtestIcon(s.name)} {s.name}
                    </span>
                    <span className="tnum font-bold">
                      {s.score}
                      <span className="text-[var(--dim)]">/{s.maxScore}</span>
                      <span className="ml-2 font-semibold text-[var(--dim)]">
                        benar {s.correct}/{s.total}
                      </span>
                    </span>
                  </div>
                  <div className="relative mt-1.5 h-3 overflow-visible rounded-full bg-[var(--surface-2)]">
                    <div
                      className={`h-full rounded-full ${pass ? "bg-[var(--green)]" : "bg-[var(--amber)]"}`}
                      style={{ width: `${Math.round(ratio * 100)}%` }}
                    />
                    {s.targetPct !== null && (
                      <span
                        aria-hidden
                        className="absolute -top-0.5 h-4 w-0.5 bg-[var(--red)]"
                        style={{ left: `${Math.round(s.targetPct * 100)}%` }}
                      />
                    )}
                  </div>
                  {s.targetPct !== null && (
                    <p className="mt-1 text-xs font-semibold text-[var(--dim)]">
                      Garis merah = indikator passing grade (
                      {Math.ceil(s.targetPct * s.maxScore)} dari {s.maxScore})
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {(SUBTEST_BELAJAR[s.name] ?? []).map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => props.onGoBelajar(b.id)}
                        aria-label={`Pelajari ${b.label} untuk memperbaiki skor ${s.name}`}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--amber-soft)] px-3.5 text-xs font-extrabold"
                      >
                        <BookOpen size={14} /> {b.label} + video
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={props.onHome}
            className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-[var(--surface-2)] px-2 text-sm font-extrabold"
          >
            <Home size={16} /> Beranda
          </button>
          <button
            type="button"
            onClick={props.onRanking}
            className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-[var(--amber)] px-2 text-sm font-extrabold text-white"
          >
            <Trophy size={16} /> Ranking
          </button>
          <button
            type="button"
            onClick={props.onRetry}
            className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-full bg-[#1d6ff2] px-2 text-sm font-extrabold text-white"
          >
            <RotateCcw size={16} /> Ulangi
          </button>
        </div>

        {/* Pembahasan */}
        <section className="mt-6">
          <h2 className="flex items-center gap-2 text-lg font-extrabold">
            <BookOpenCheck size={20} className="text-[var(--amber)]" />
            Pembahasan soal
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {(
              [
                ["all", `Semua (${result.review.length})`],
                ["correct", `Benar (${result.correct})`],
                ["wrong", `Salah (${result.wrong})`],
                ["blank", `Kosong (${result.blank})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
                className={`min-h-10 rounded-full px-4 text-sm font-extrabold ${
                  filter === key
                    ? "bg-[#1d6ff2] text-white"
                    : "bg-[var(--surface-2)] text-[var(--dim)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {review.length === 0 && (
            <p className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4 text-sm text-[var(--dim)]">
              Tidak ada soal pada kategori ini.
            </p>
          )}
          <div className="mt-4 space-y-4">
            {review.map((r) => {
              const isCorrect = r.userAnswer === r.correctAnswer;
              return (
                <article
                  key={r.no}
                  className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="tnum text-sm font-extrabold">
                      Soal {r.no} · {r.subtest}
                    </span>
                    {r.userAnswer === null ? (
                      <span className="rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-xs font-extrabold text-[var(--dim)]">
                        KOSONG
                      </span>
                    ) : isCorrect ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--green-soft)] px-2.5 py-1 text-xs font-extrabold text-[var(--green)]">
                        <Check size={13} /> BENAR
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--red-soft)] px-2.5 py-1 text-xs font-extrabold text-[var(--red)]">
                        <X size={13} /> SALAH
                      </span>
                    )}
                  </div>
                  {r.passage && (
                    <p className="mt-3 rounded-xl bg-[var(--surface-2)] p-3 text-sm leading-relaxed text-[var(--dim)]">
                      {r.passage}
                    </p>
                  )}
                  <p className="mt-3 font-bold leading-relaxed">{r.stem}</p>
                  <ul className="mt-3 space-y-1.5">
                    {r.options.map((opt, i) => {
                      const isKey = i === r.correctAnswer;
                      const isMine = i === r.userAnswer;
                      return (
                        <li
                          key={i}
                          className={`flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                            isKey
                              ? "bg-[var(--green-soft)]"
                              : isMine
                                ? "bg-[var(--red-soft)]"
                                : "bg-[var(--surface-2)]"
                          }`}
                        >
                          <span className="font-extrabold">{LETTERS[i]}.</span>
                          <span className="flex-1 leading-relaxed">{opt}</span>
                          {r.weights && (
                            <span className="tnum shrink-0 rounded-full bg-[var(--surface)] px-2 py-0.5 text-xs font-extrabold">
                              bobot {r.weights[i]}
                            </span>
                          )}
                          {isKey && (
                            <CheckCircle2
                              size={17}
                              className="mt-0.5 shrink-0 text-[var(--green)]"
                            />
                          )}
                          {isMine && !isKey && (
                            <span className="shrink-0 text-xs font-extrabold text-[var(--red)]">
                              jawabanmu
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-3 rounded-xl border-l-4 border-[var(--amber)] bg-[var(--amber-soft)] p-3 text-sm leading-relaxed">
                    <span className="font-extrabold">Pembahasan: </span>
                    {r.explanation}
                  </div>
                  {!isCorrect && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {(SUBTEST_BELAJAR[r.subtest] ?? []).map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => props.onGoBelajar(b.id)}
                          aria-label={`Pelajari materi terkait soal ${r.no}: ${b.label}`}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 text-xs font-extrabold"
                        >
                          <BookOpen size={14} /> Pelajari materi terkait: {b.label}
                        </button>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

// --------------------------------------------------------------- Ranking
function RankingView(props: {
  slug: string;
  setSlug: (s: string) => void;
  myName: string;
  packages: Pkg[];
}) {
  const examPkgs = props.packages.filter((p) => p.track !== "bundle");
  const ranking = useQuery({
    queryKey: ["ranking", props.slug],
    queryFn: () => api.getRanking({ packageSlug: props.slug }),
  });
  const entries = ranking.data?.entries ?? [];
  return (
    <div className="pt-5">
      <h1 className="flex items-center gap-2 text-2xl font-extrabold">
        <Trophy size={26} className="text-[var(--amber)]" /> Papan Peringkat
      </h1>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Skor terbaik tiap peserta. Jika skor sama, yang lebih cepat selesai
        berada di atas.
      </p>
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Pilih paket ranking">
        {examPkgs.map((p) => (
          <button
            key={p.slug}
            type="button"
            role="tab"
            aria-selected={props.slug === p.slug}
            onClick={() => props.setSlug(p.slug)}
            className={`min-h-11 rounded-full px-4 text-sm font-extrabold ${
              props.slug === p.slug
                ? "bg-[#1d6ff2] text-white"
                : "bg-[var(--surface-2)] text-[var(--dim)]"
            }`}
          >
            {p.title.replace("Tryout ", "")}
          </button>
        ))}
      </div>

      {ranking.isPending ? (
        <p className="py-12 text-center text-[var(--dim)]">Memuat ranking…</p>
      ) : entries.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-6 text-center">
          <Crown size={36} className="mx-auto text-[var(--amber)]" />
          <p className="mt-2 font-extrabold">Papan peringkat masih kosong</p>
          <p className="mt-1 text-sm text-[var(--dim)]">
            Selesaikan tryout paket ini dan jadilah nama pertama di puncak.
          </p>
        </div>
      ) : (
        <ol className="mt-5 space-y-2">
          {entries.map((e) => {
            const mine =
              props.myName &&
              e.name.trim().toLowerCase() === props.myName.trim().toLowerCase();
            return (
              <li
                key={e.rank}
                className={`flex items-center gap-3 rounded-2xl border p-3.5 ${
                  mine
                    ? "border-[var(--amber)] bg-[var(--amber-soft)]"
                    : "border-[var(--border)] bg-[var(--surface)]"
                }`}
              >
                <span
                  className={`tnum flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-extrabold ${
                    e.rank === 1
                      ? "bg-[#1d6ff2] text-white"
                      : e.rank === 2
                        ? "bg-slate-300 text-slate-800"
                        : e.rank === 3
                          ? "bg-amber-700 text-white"
                          : "bg-[var(--surface-2)] text-[var(--dim)]"
                  }`}
                >
                  {e.rank}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-extrabold">
                    {e.name}
                    {mine && (
                      <span className="ml-2 rounded-full bg-[var(--amber)] px-2 py-0.5 text-xs font-extrabold text-white">
                        Kamu
                      </span>
                    )}
                  </p>
                  <p className="text-xs font-semibold text-[var(--dim)]">
                    Selesai dalam {fmtDuration(e.durationUsedSec)}
                  </p>
                </div>
                <span className="tnum text-lg font-extrabold">
                  {e.score}
                  <span className="text-sm font-semibold text-[var(--dim)]">
                    /{e.maxScore}
                  </span>
                </span>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}

// --------------------------------------------------------------- History
function HistoryView(props: {
  history: HistoryEntry[];
  onOpen: (res: Result) => void;
  onGoHome: () => void;
}) {
  const [error, setError] = useState("");
  const open = useMutation({
    mutationFn: (attemptId: number) => api.getResult({ attemptId }),
    onSuccess: (res) => props.onOpen(res),
    onError: (e) => setError(e.message),
  });
  return (
    <div className="pt-5">
      <h1 className="flex items-center gap-2 text-2xl font-extrabold">
        <History size={26} className="text-[var(--amber)]" /> Riwayat Tryoutku
      </h1>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Hasil tryout yang pernah kamu kerjakan di perangkat ini. Ketuk untuk
        melihat pembahasan lagi.
      </p>
      {error && (
        <p className="mt-3 text-sm font-semibold text-[var(--red)]">{error}</p>
      )}
      {props.history.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-6 text-center">
          <BookOpenCheck size={36} className="mx-auto text-[var(--amber)]" />
          <p className="mt-2 font-extrabold">Belum ada riwayat</p>
          <p className="mt-1 text-sm text-[var(--dim)]">
            Kerjakan tryout pertamamu, hasilnya akan tersimpan di sini.
          </p>
          <button
            type="button"
            onClick={props.onGoHome}
            className="mt-4 rounded-full bg-[#1d6ff2] px-5 py-2.5 font-extrabold text-white"
          >
            Lihat Paket Tryout
          </button>
        </div>
      ) : (
        <div className="mt-5 space-y-2.5">
          {props.history.map((h) => (
            <button
              key={h.attemptId}
              type="button"
              disabled={open.isPending}
              onClick={() => open.mutate(h.attemptId)}
              aria-label={`Lihat hasil ${h.packageTitle} skor ${h.score}`}
              className="flex w-full items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4 text-left disabled:opacity-60"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)]">
                {h.track === "cpns" ? <Landmark size={20} /> : <GraduationCap size={20} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-extrabold">
                  {h.packageTitle}
                </span>
                <span className="block text-xs font-semibold text-[var(--dim)]">
                  {new Date(h.submittedAt).toLocaleString("id-ID", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              </span>
              <span className="tnum text-lg font-extrabold">
                {h.track === "snbt"
                  ? snbtEstimate(h.score, h.maxScore)
                  : h.score}
                {h.track === "cpns" && (
                  <span className="text-sm font-semibold text-[var(--dim)]">
                    /{h.maxScore}
                  </span>
                )}
              </span>
              <ChevronRight size={18} className="shrink-0 text-[var(--dim)]" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Belajar
type BelajarData = ApiResponse<typeof api, "getBelajar">;
type BelajarPage = BelajarData["pages"][number];

function BelajarView(props: {
  codes: string[];
  packages: Pkg[];
  initialPageId: string | null;
  onOrder: (p: Pkg) => void;
  onAddCode: (code: string) => void;
  onStart: (p: Pkg) => void;
}) {
  const [pageId, setPageId] = useState<string | null>(props.initialPageId);
  useEffect(() => {
    setPageId(props.initialPageId);
  }, [props.initialPageId]);
  const belajar = useQuery({
    queryKey: ["belajar", props.codes.join(",")],
    queryFn: () => api.getBelajar({ codes: props.codes }),
  });
  const page = belajar.data?.pages.find((p) => p.id === pageId) ?? null;

  if (belajar.isPending)
    return <p className="py-16 text-center text-[var(--dim)]">Memuat menu Belajar…</p>;
  if (belajar.error || !belajar.data)
    return (
      <div className="py-16 text-center">
        <p className="text-[var(--dim)]">Gagal memuat menu Belajar.</p>
        <button
          type="button"
          onClick={() => belajar.refetch()}
          className="mt-4 rounded-full bg-[var(--accent)] px-5 py-2 font-bold text-[var(--on-accent)]"
        >
          Coba Lagi
        </button>
      </div>
    );

  const data = belajar.data;
  if (page) {
    return (
      <BelajarDetail
        page={page}
        member={data.member}
        packages={props.packages}
        onOrder={props.onOrder}
        onAddCode={props.onAddCode}
        onStart={props.onStart}
        onBack={() => {
          setPageId(null);
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  const groups: { label: string; pages: BelajarPage[] }[] = [
    { label: "Belajar CPNS · SKD", pages: data.pages.filter((p) => p.track === "cpns") },
    { label: "Belajar SNBT · UTBK", pages: data.pages.filter((p) => p.track === "snbt") },
    { label: "Sumber Resmi", pages: data.pages.filter((p) => p.track === "umum") },
  ];
  return (
    <div className="pt-5">
      <h1 className="flex items-center gap-2 text-2xl font-extrabold">
        <BookOpen size={26} className="text-[var(--amber)]" /> Menu Belajar
      </h1>
      <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
        Materi mendalam per subtes sesuai kisi-kisi resmi, tersinkron dengan
        soal tryout-nya, lengkap dengan checklist topik dan{" "}
        {data.pages.reduce((n, p) => n + p.videoCount, 0)} video pembelajaran.
        {data.member
          ? " Akses membermu aktif — semua materi dan video terbuka."
          : " Daftar topik bisa dilihat semua orang; materi lengkap dan video untuk member paket premium/bundle."}
      </p>
      {!data.member && (
        <BelajarLockCard
          packages={props.packages}
          onOrder={props.onOrder}
          onAddCode={props.onAddCode}
        />
      )}
      {groups.map((group) => (
        <section key={group.label} className="mt-6">
          <h2 className="text-sm font-extrabold uppercase tracking-wide text-[var(--dim)]">
            {group.label}
          </h2>
          <div className="mt-3 space-y-2.5">
            {group.pages.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPageId(p.id);
                  window.scrollTo({ top: 0 });
                }}
                aria-label={`Buka materi ${p.title}`}
                className="flex w-full items-center gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4 text-left"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)]">
                  {subtestIcon(p.title.split(" ")[0] ?? "")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold leading-snug">{p.title}</span>
                  <span className="mt-0.5 block text-xs font-semibold text-[var(--dim)]">
                    {p.info.map((i) => i.value).slice(0, 2).join(" · ")} ·{" "}
                    {p.topics.length} topik
                    {p.videoCount > 0
                      ? ` · ${p.videoCount} video${data.member || p.id === "sumber-resmi" ? "" : " (member)"}`
                      : ""}
                  </span>
                </span>
                {!data.member && p.id !== "sumber-resmi" ? (
                  <Lock size={18} className="shrink-0 text-[var(--dim)]" />
                ) : (
                  <ChevronRight size={18} className="shrink-0 text-[var(--dim)]" />
                )}
              </button>
            ))}
          </div>
        </section>
      ))}
      <p className="mt-6 text-xs leading-relaxed text-[var(--dim)]">
        Kisi-kisi CPNS mengacu KepmenPANRB No. 674 Tahun 2026 (SKD 110 soal,
        100 menit); kisi-kisi SNBT mengacu framework resmi SNPMB (7 subtes, 160
        soal, 195 menit). Video pembelajaran berasal dari channel YouTube
        masing-masing pembuatnya.
      </p>
    </div>
  );
}

function BelajarLockCard(props: {
  packages: Pkg[];
  onOrder: (p: Pkg) => void;
  onAddCode: (code: string) => void;
}) {
  const [codeInput, setCodeInput] = useState("");
  const [msg, setMsg] = useState("");
  const check = useMutation({
    mutationFn: (code: string) => api.checkAccess({ code }),
    onSuccess: (res, code) => {
      if (!res.found) setMsg("Kode tidak ditemukan. Periksa lagi kodenya.");
      else if (res.status === "pending")
        setMsg("Pesananmu masih menunggu konfirmasi admin. Kode tersimpan; materi terbuka otomatis setelah dikonfirmasi.");
      else if (res.status === "rejected")
        setMsg("Pesanan dengan kode ini ditolak. Hubungi admin ya.");
      else setMsg("Berhasil! Materi dan video Belajar sudah terbuka.");
      if (res.found) props.onAddCode(code);
    },
    onError: (e) => setMsg(e.message),
  });
  const buyable = props.packages.filter((p) => !p.isFree);
  return (
    <section className="mt-4 rounded-3xl border border-blue-300 bg-[var(--amber-soft)] p-5">
      <h2 className="flex items-center gap-2 font-extrabold">
        <Lock size={18} /> Materi lengkap &amp; video untuk member
      </h2>
      <p className="mt-1 text-sm leading-relaxed">
        Ambil paket premium atau bundle untuk membuka semua materi, checklist
        kemajuan belajar, dan video pembelajaran di semua subtes.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {buyable.map((pkg) => (
          <button
            key={pkg.slug}
            type="button"
            onClick={() => props.onOrder(pkg)}
            aria-label={`Beli ${pkg.title} untuk membuka menu Belajar`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#1d6ff2] px-4 text-sm font-extrabold text-white"
          >
            <Wallet size={16} /> {pkg.title.replace("Tryout ", "")} · {rupiah(pkg.price)}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm font-bold">Sudah punya kode akses (token)?</p>
      <p className="mt-0.5 text-xs leading-relaxed">
        Token kamu terima setelah membuat pesanan, dan aktif setelah admin
        mengonfirmasi pembayaran.
      </p>
      <div className="mt-2 flex gap-2">
        <input
          {...FIELDS.checkAccess.code}
          aria-label="Kode akses untuk menu Belajar"
          value={codeInput}
          onChange={(e) => setCodeInput(e.target.value.toUpperCase())}
          placeholder="TL-XXXXXX"
          className="tnum min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 font-bold uppercase outline-none focus:border-[var(--amber)]"
        />
        <button
          type="button"
          disabled={!codeInput.trim() || check.isPending}
          onClick={() => check.mutate(codeInput.trim())}
          className="shrink-0 rounded-xl bg-[var(--amber)] px-4 font-extrabold text-white disabled:opacity-50"
        >
          {check.isPending ? "Memeriksa…" : "Buka Akses"}
        </button>
      </div>
      {msg && <p className="mt-2 text-sm font-semibold">{msg}</p>}
    </section>
  );
}

function BelajarDetail(props: {
  page: BelajarPage;
  member: boolean;
  packages: Pkg[];
  onOrder: (p: Pkg) => void;
  onAddCode: (code: string) => void;
  onStart: (p: Pkg) => void;
  onBack: () => void;
}) {
  const { page } = props;
  const open = props.member || page.id === "sumber-resmi";
  const [progress, setProgress] = useState<Record<string, number[]>>(() =>
    load("tl_belajar_progress", {}),
  );
  const done = progress[page.id] ?? [];
  const toggleTopic = (idx: number) => {
    const next = done.includes(idx)
      ? done.filter((i) => i !== idx)
      : [...done, idx];
    const all = { ...progress, [page.id]: next };
    setProgress(all);
    save("tl_belajar_progress", all);
  };
  return (
    <div className="pt-5">
      <button
        type="button"
        onClick={props.onBack}
        className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[var(--surface-2)] px-4 text-sm font-extrabold"
      >
        <ChevronLeft size={17} /> Semua Materi
      </button>
      <p className="mt-4 text-sm font-bold text-[var(--amber)]">{page.subtitle}</p>
      <h1 className="mt-1 text-2xl font-extrabold leading-tight">{page.title}</h1>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {page.info.map((i) => (
          <div
            key={i.label}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-3.5"
          >
            <p className="font-extrabold leading-tight">{i.value}</p>
            <p className="mt-0.5 text-xs font-semibold text-[var(--dim)]">{i.label}</p>
          </div>
        ))}
      </div>

      {open && page.intro && (
        <section className="mt-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-5">
          <h2 className="font-extrabold">Materi pembekalan</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{page.intro}</p>
          {page.tips.length > 0 && (
            <>
              <h3 className="mt-4 font-extrabold">Strategi mengerjakan</h3>
              <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
                {page.tips.map((tip) => (
                  <li key={tip} className="flex gap-2">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--green)]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      {page.syncNote && (
        <section className="mt-5 rounded-3xl bg-[#1d6ff2] p-5 text-white">
          <h2 className="flex items-center gap-2 font-extrabold">
            <Target size={18} className="text-[#bcd8ff]" /> Sinkron dengan soal tryout
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-blue-100">{page.syncNote}</p>
          {page.related.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {page.related.map((rel) => {
                const pkg = props.packages.find((x) => x.slug === rel.slug);
                if (!pkg) return null;
                return (
                  <button
                    key={rel.slug}
                    type="button"
                    onClick={() => props.onStart(pkg)}
                    aria-label={`Kerjakan ${pkg.title}: ${rel.questionCount} soal ${rel.subtest}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#1d6ff2] px-4 text-sm font-extrabold text-white"
                  >
                    <Play size={15} /> {pkg.title.replace("Tryout ", "")} · {rel.questionCount} soal {rel.subtest}
                  </button>
                );
              })}
            </div>
          )}
        </section>
      )}

      {open && page.sections.length > 0 && (
        <section className="mt-5 space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-extrabold">
            <BookOpenCheck size={20} className="text-[var(--amber)]" /> Materi mendalam
          </h2>
          {page.sections.map((sec) => (
            <article
              key={sec.heading}
              className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-5"
            >
              <h3 className="font-extrabold leading-snug">{sec.heading}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{sec.body}</p>
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed">
                {sec.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--green)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 rounded-xl bg-[var(--amber-soft)] px-3.5 py-2.5 text-sm font-semibold leading-relaxed">
                Di soal tryout: {sec.sync}
              </p>
            </article>
          ))}
        </section>
      )}

      <section className="mt-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-extrabold">Topik sesuai kisi-kisi</h2>
          {open && (
            <span className="tnum text-sm font-extrabold text-[var(--dim)]">
              {done.length}/{page.topics.length} selesai
            </span>
          )}
        </div>
        {open && (
          <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[var(--surface-2)]">
            <div
              className="h-full bg-[var(--green)] transition-all"
              style={{
                width: `${page.topics.length ? Math.round((done.length / page.topics.length) * 100) : 0}%`,
              }}
            />
          </div>
        )}
        <ul className="mt-3 space-y-1">
          {page.topics.map((topic, idx) =>
            open ? (
              <li key={topic}>
                <label className="flex min-h-11 cursor-pointer items-start gap-2.5 rounded-xl px-2 py-2 text-sm font-semibold hover:bg-[var(--surface-2)]">
                  <input
                    type="checkbox"
                    checked={done.includes(idx)}
                    onChange={() => toggleTopic(idx)}
                    aria-label={`Tandai selesai: ${topic}`}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-[#16a34a]"
                  />
                  <span className={done.includes(idx) ? "text-[var(--dim)] line-through" : ""}>
                    {topic}
                  </span>
                </label>
              </li>
            ) : (
              <li key={topic} className="flex items-start gap-2.5 px-2 py-2 text-sm font-semibold">
                <Circle size={16} className="mt-0.5 shrink-0 text-[var(--dim)]" />
                <span>{topic}</span>
              </li>
            ),
          )}
        </ul>
        {!open && (
          <p className="mt-2 text-xs font-semibold text-[var(--dim)]">
            Checklist kemajuan belajar aktif untuk member.
          </p>
        )}
      </section>

      {open && page.videos.length > 0 && (
        <section className="mt-5">
          <h2 className="flex items-center gap-2 text-lg font-extrabold">
            <Play size={20} className="text-[var(--amber)]" /> Video pembelajaran ({page.videos.length})
          </h2>
          <div className="mt-3 space-y-4">
            {page.videos.map((video) => (
              <article
                key={video.embedId}
                className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft"
              >
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.embedId}`}
                    title={video.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-extrabold leading-snug">{video.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--dim)]">
                    {video.channel}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed">{video.topic}</p>
                  {video.note && (
                    <p className="mt-1.5 text-xs font-semibold text-[var(--dim)]">
                      Catatan: {video.note}
                    </p>
                  )}
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-4 text-sm font-extrabold"
                  >
                    <ExternalLink size={15} /> Buka di YouTube
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {open && page.links.length > 0 && (
        <section className="mt-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-5">
          <h2 className="font-extrabold">
            {page.id === "sumber-resmi" ? "Tautan sumber resmi & latihan gratis" : "Latihan & sumber gratis"}
          </h2>
          <ul className="mt-3 space-y-2">
            {page.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center gap-2 rounded-xl bg-[var(--surface-2)] px-3.5 py-2.5 text-sm font-bold"
                >
                  <ExternalLink size={15} className="shrink-0 text-[var(--amber)]" />
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {!open && (
        <BelajarLockCard
          packages={props.packages}
          onOrder={props.onOrder}
          onAddCode={props.onAddCode}
        />
      )}
    </div>
  );
}

// ------------------------------------------------------- Admin preview soal
function AdminPreview(props: { data: AdminData; password: string }) {
  const examPkgs = props.data.packages.filter((p) => p.track !== "bundle");
  const [slug, setSlug] = useState("cpns-premium");
  const [subtest, setSubtest] = useState("all");
  const [search, setSearch] = useState("");
  const [limit, setLimit] = useState(25);
  const preview = useQuery({
    queryKey: ["admin-preview", slug, props.password],
    queryFn: () =>
      api.adminPreviewQuestions({ password: props.password, packageSlug: slug }),
  });
  const questions = preview.data?.questions ?? [];
  const subtests = [...new Set(questions.map((q) => q.subtest))];
  const filtered = questions
    .map((q, i) => ({ ...q, no: i + 1 }))
    .filter((q) => subtest === "all" || q.subtest === subtest)
    .filter(
      (q) =>
        !search.trim() ||
        q.stem.toLowerCase().includes(search.trim().toLowerCase()) ||
        (q.passage ?? "").toLowerCase().includes(search.trim().toLowerCase()),
    );
  return (
    <div>
      <p className="text-sm leading-relaxed text-[var(--dim)]">
        Buka semua soal tiap paket — gratis maupun premium — beserta kunci dan
        pembahasannya, tanpa perlu membeli. Paywall untuk pelanggan tetap
        berlaku.
      </p>
      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Pilih paket preview soal">
        {examPkgs.map((p) => (
          <button
            key={p.slug}
            type="button"
            role="tab"
            aria-selected={slug === p.slug}
            onClick={() => {
              setSlug(p.slug);
              setSubtest("all");
              setLimit(25);
            }}
            className={`min-h-11 rounded-full px-4 text-sm font-extrabold ${
              slug === p.slug
                ? "bg-[#1d6ff2] text-white"
                : "bg-[var(--surface-2)] text-[var(--dim)]"
            }`}
          >
            {p.title.replace("Tryout ", "")} ({p.questionCount})
          </button>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter subtes preview">
          {["all", ...subtests].map((s) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={subtest === s}
              onClick={() => {
                setSubtest(s);
                setLimit(25);
              }}
              className={`min-h-10 rounded-full px-3.5 text-sm font-extrabold ${
                subtest === s
                  ? "bg-[var(--amber)] text-white"
                  : "bg-[var(--surface-2)] text-[var(--dim)]"
              }`}
            >
              {s === "all" ? "Semua subtes" : s}
            </button>
          ))}
        </div>
        <input
          aria-label="Cari soal preview"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setLimit(25);
          }}
          placeholder="Cari kata dalam soal…"
          className="min-w-44 flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold outline-none focus:border-[var(--amber)]"
        />
      </div>

      {preview.isPending ? (
        <p className="py-12 text-center text-[var(--dim)]">Memuat soal…</p>
      ) : preview.error ? (
        <p className="mt-4 text-sm font-semibold text-[var(--red)]">
          {preview.error.message}
        </p>
      ) : (
        <>
          <p className="tnum mt-4 text-sm font-bold text-[var(--dim)]">
            Menampilkan {Math.min(limit, filtered.length)} dari {filtered.length} soal
            {filtered.length !== questions.length ? ` (total paket ${questions.length})` : ""}
          </p>
          <div className="mt-3 space-y-3">
            {filtered.slice(0, limit).map((q) => (
              <details
                key={q.no}
                className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4"
              >
                <summary className="cursor-pointer font-bold leading-relaxed">
                  <span className="tnum">Soal {q.no} · {q.subtest} — </span>
                  {q.stem}
                </summary>
                {q.passage && (
                  <p className="mt-3 rounded-xl bg-[var(--surface-2)] p-3 text-sm leading-relaxed text-[var(--dim)]">
                    {q.passage}
                  </p>
                )}
                <ul className="mt-3 space-y-1.5">
                  {q.options.map((opt, i) => (
                    <li
                      key={i}
                      className={`flex items-start gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                        i === q.answer ? "bg-[var(--green-soft)]" : "bg-[var(--surface-2)]"
                      }`}
                    >
                      <span className="font-extrabold">{LETTERS[i]}.</span>
                      <span className="flex-1 leading-relaxed">{opt}</span>
                      {q.weights && (
                        <span className="tnum shrink-0 rounded-full bg-[var(--surface)] px-2 py-0.5 text-xs font-extrabold">
                          bobot {q.weights[i]}
                        </span>
                      )}
                      {i === q.answer && (
                        <span className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-[var(--green)]">
                          <CheckCircle2 size={15} /> KUNCI
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 rounded-xl bg-[var(--amber-soft)] p-3 text-sm leading-relaxed">
                  <span className="font-extrabold">Pembahasan: </span>
                  {q.explanation}
                </div>
              </details>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4 text-sm text-[var(--dim)]">
              Tidak ada soal yang cocok dengan filter/pencarian ini.
            </p>
          )}
          {limit < filtered.length && (
            <button
              type="button"
              onClick={() => setLimit((v) => v + 25)}
              className="mt-4 w-full rounded-full bg-[#1d6ff2] py-3 font-extrabold text-white"
            >
              Tampilkan 25 soal berikutnya ({filtered.length - limit} tersisa)
            </button>
          )}
        </>
      )}
    </div>
  );
}

// ----------------------------------------------------------------- Admin
function AdminView() {
  const queryClient = useQueryClient();
  const [password, setPassword] = useState(
    () => sessionStorage.getItem("tl_admin_pw") ?? "",
  );
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [section, setSection] = useState<
    "orders" | "packages" | "preview" | "settings" | "attempts"
  >("orders");

  const status = useQuery({
    queryKey: ["admin-status"],
    queryFn: () => api.adminStatus({}),
  });
  const [confirmInput, setConfirmInput] = useState("");

  const login = useMutation({
    mutationFn: (pw: string) => api.adminLogin({ password: pw }),
    onSuccess: (_res, pw) => {
      sessionStorage.setItem("tl_admin_pw", pw);
      setPassword(pw);
      setError("");
    },
    onError: (e) => setError(e.message),
  });

  const setup = useMutation({
    mutationFn: (pw: string) => api.adminSetup({ password: pw }),
    onSuccess: (_res, pw) => {
      sessionStorage.setItem("tl_admin_pw", pw);
      setPassword(pw);
      setError("");
      queryClient.invalidateQueries({ queryKey: ["admin-status"] });
    },
    onError: (e) => setError(e.message),
  });

  const admin = useQuery({
    queryKey: ["admin", password],
    enabled: password.length > 0,
    queryFn: () => api.adminGet({ password }),
  });

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ["admin"] });
    queryClient.invalidateQueries({ queryKey: ["home"] });
    queryClient.invalidateQueries({ queryKey: ["ranking"] });
    queryClient.invalidateQueries({ queryKey: ["access"] });
  };

  if (!password) {
    const needsSetup = status.data && !status.data.configured;
    return (
      <div className="mx-auto max-w-sm pt-10">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-6">
          <ShieldCheck size={36} className="text-[var(--amber)]" />
          <h1 className="mt-3 text-xl font-extrabold">Panel Admin</h1>
          {status.isPending ? (
            <p className="mt-2 text-sm text-[var(--dim)]">Memeriksa panel admin…</p>
          ) : needsSetup ? (
            <>
              <p className="mt-1 text-sm text-[var(--dim)]">
                Ini pertama kalinya panel admin dibuka. Buat kata sandi admin
                pilihanmu sendiri sekarang — kata sandi ini yang dipakai untuk
                mengatur harga, mengonfirmasi pesanan, dan melihat peserta.
                Jangan bagikan ke siapa pun.
              </p>
              <label htmlFor="admin-setup-password" className="mt-5 block text-sm font-bold">
                Buat kata sandi admin (minimal 6 karakter)
              </label>
              <input
                {...FIELDS.adminSetup.password}
                id="admin-setup-password"
                type="password"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-3 font-semibold outline-none focus:border-[var(--amber)]"
              />
              <label htmlFor="admin-setup-confirm" className="mt-4 block text-sm font-bold">
                Ulangi kata sandi
              </label>
              <input
                {...FIELDS.adminSetup.password}
                id="admin-setup-confirm"
                type="password"
                value={confirmInput}
                onChange={(e) => setConfirmInput(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-3 font-semibold outline-none focus:border-[var(--amber)]"
              />
              {error && (
                <p className="mt-2 text-sm font-semibold text-[var(--red)]">{error}</p>
              )}
              <button
                type="button"
                disabled={input.length < 6 || setup.isPending}
                onClick={() => {
                  if (input !== confirmInput) {
                    setError("Kata sandi yang diulang tidak sama.");
                    return;
                  }
                  setError("");
                  setup.mutate(input);
                }}
                className="mt-4 w-full rounded-full bg-[#1d6ff2] py-3 font-extrabold text-white disabled:opacity-50"
              >
                {setup.isPending ? "Menyimpan…" : "Buat Kata Sandi & Masuk"}
              </button>
            </>
          ) : (
            <>
              <p className="mt-1 text-sm text-[var(--dim)]">
                Khusus pengelola. Masukkan kata sandi admin untuk mengatur harga
                paket, mengonfirmasi pesanan, dan melihat peserta.
              </p>
              <label htmlFor="admin-password" className="mt-5 block text-sm font-bold">
                Kata sandi admin
              </label>
              <input
                {...FIELDS.adminLogin.password}
                id="admin-password"
                type="password"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && input) login.mutate(input);
                }}
                className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-3 font-semibold outline-none focus:border-[var(--amber)]"
              />
              {error && (
                <p className="mt-2 text-sm font-semibold text-[var(--red)]">{error}</p>
              )}
              <button
                type="button"
                disabled={!input || login.isPending}
                onClick={() => login.mutate(input)}
                className="mt-4 w-full rounded-full bg-[#1d6ff2] py-3 font-extrabold text-white disabled:opacity-50"
              >
                {login.isPending ? "Memeriksa…" : "Masuk Panel Admin"}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  if (admin.isPending)
    return <p className="py-16 text-center text-[var(--dim)]">Memuat panel admin…</p>;
  if (admin.error || !admin.data) {
    return (
      <div className="py-16 text-center">
        <p className="font-semibold text-[var(--red)]">
          {admin.error?.message ?? "Gagal memuat panel admin."}
        </p>
        <button
          type="button"
          onClick={() => {
            sessionStorage.removeItem("tl_admin_pw");
            setPassword("");
          }}
          className="mt-4 rounded-full bg-[var(--surface-2)] px-5 py-2.5 font-extrabold"
        >
          Masuk Ulang
        </button>
      </div>
    );
  }

  const data: AdminData = admin.data;
  return (
    <div className="pt-5">
      <div className="flex items-center justify-between gap-3">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold">
          <Settings size={25} className="text-[var(--amber)]" /> Panel Admin
        </h1>
        <button
          type="button"
          onClick={() => {
            sessionStorage.removeItem("tl_admin_pw");
            setPassword("");
          }}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-4 text-sm font-extrabold"
        >
          <LogOut size={16} /> Keluar
        </button>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {[
          ["Pendapatan terkonfirmasi", rupiah(data.stats.revenue)],
          ["Pesanan menunggu", String(data.stats.ordersPending)],
          ["Pesanan terkonfirmasi", String(data.stats.ordersConfirmed)],
          ["Peserta / tryout selesai", `${data.stats.totalParticipants} / ${data.stats.totalAttempts}`],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-3.5"
          >
            <p className="tnum text-lg font-extrabold leading-tight">{value}</p>
            <p className="mt-0.5 text-xs font-semibold text-[var(--dim)]">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Bagian panel admin">
        {(
          [
            ["orders", `Pesanan (${data.orders.length})`],
            ["packages", "Paket & Harga"],
            ["preview", "Preview Soal"],
            ["settings", "Pengaturan"],
            ["attempts", "Hasil Peserta"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={section === key}
            onClick={() => setSection(key)}
            className={`min-h-11 rounded-full px-4 text-sm font-extrabold ${
              section === key
                ? "bg-[#1d6ff2] text-white"
                : "bg-[var(--surface-2)] text-[var(--dim)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-5">
        {section === "orders" && (
          <AdminOrders data={data} password={password} refresh={refresh} />
        )}
        {section === "packages" && (
          <AdminPackages data={data} password={password} refresh={refresh} />
        )}
        {section === "preview" && (
          <AdminPreview data={data} password={password} />
        )}
        {section === "settings" && (
          <AdminSettings data={data} password={password} refresh={refresh} />
        )}
        {section === "attempts" && (
          <AdminAttempts data={data} password={password} refresh={refresh} />
        )}
      </div>
    </div>
  );
}

function AdminOrders(props: {
  data: AdminData;
  password: string;
  refresh: () => void;
}) {
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const act = useMutation({
    mutationFn: (args: { orderId: number; action: "confirm" | "reject" | "delete" }) =>
      api.adminOrderAction({ password: props.password, ...args }),
    onSuccess: () => {
      setError("");
      setConfirmDelete(null);
      props.refresh();
    },
    onError: (e) => setError(e.message),
  });
  if (props.data.orders.length === 0)
    return (
      <p className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-6 text-center text-sm text-[var(--dim)]">
        Belum ada pesanan masuk. Pesanan paket berbayar akan tampil di sini
        untuk kamu konfirmasi.
      </p>
    );
  return (
    <div className="space-y-3">
      {error && <p className="text-sm font-semibold text-[var(--red)]">{error}</p>}
      {props.data.orders.map((o) => (
        <article
          key={o.id}
          className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="font-extrabold">{o.packageTitle}</p>
              <p className="text-sm text-[var(--dim)]">
                {o.name} · kode{" "}
                <span className="tnum font-extrabold text-[var(--text)]">{o.code}</span>
              </p>
              <p className="text-xs font-semibold text-[var(--dim)]">
                {new Date(o.createdAt).toLocaleString("id-ID", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
            </div>
            <div className="text-right">
              <p className="tnum font-extrabold">{rupiah(o.price)}</p>
              <span
                className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                  o.status === "confirmed"
                    ? "bg-[var(--green-soft)] text-[var(--green)]"
                    : o.status === "rejected"
                      ? "bg-[var(--red-soft)] text-[var(--red)]"
                      : "bg-[var(--amber-soft)]"
                }`}
              >
                {o.status === "confirmed"
                  ? "Terkonfirmasi"
                  : o.status === "rejected"
                    ? "Ditolak"
                    : "Menunggu"}
              </span>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={waLink(
                o.whatsapp,
                `Halo ${o.name}, pesanan ${o.packageTitle} dengan kode ${o.code} kami terima.`,
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-4 text-sm font-extrabold"
            >
              <MessageCircle size={16} /> {o.whatsapp}
            </a>
            {o.status !== "confirmed" && (
              <button
                type="button"
                disabled={act.isPending}
                onClick={() => act.mutate({ orderId: o.id, action: "confirm" })}
                aria-label={`Konfirmasi pesanan ${o.code}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--green)] px-4 text-sm font-extrabold text-white disabled:opacity-60"
              >
                <Check size={16} /> Konfirmasi &amp; Buka Akses
              </button>
            )}
            {o.status === "pending" && (
              <button
                type="button"
                disabled={act.isPending}
                onClick={() => act.mutate({ orderId: o.id, action: "reject" })}
                aria-label={`Tolak pesanan ${o.code}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--red-soft)] px-4 text-sm font-extrabold text-[var(--red)] disabled:opacity-60"
              >
                <X size={16} /> Tolak
              </button>
            )}
            {confirmDelete === o.id ? (
              <button
                type="button"
                disabled={act.isPending}
                onClick={() => act.mutate({ orderId: o.id, action: "delete" })}
                aria-label={`Ya, hapus pesanan ${o.code}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--red)] px-4 text-sm font-extrabold text-white disabled:opacity-60"
              >
                <Trash2 size={16} /> Ya, hapus permanen
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmDelete(o.id)}
                aria-label={`Hapus pesanan ${o.code}`}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-4 text-sm font-extrabold text-[var(--dim)]"
              >
                <Trash2 size={16} /> Hapus
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

function AdminPackages(props: {
  data: AdminData;
  password: string;
  refresh: () => void;
}) {
  return (
    <div className="space-y-3">
      <p className="text-sm text-[var(--dim)]">
        Ubah harga jual dan harga coret tiap paket, lalu simpan. Harga baru
        langsung tampil ke peserta.
      </p>
      {props.data.packages.map((pkg) => (
        <AdminPackageForm
          key={pkg.slug}
          pkg={pkg}
          password={props.password}
          refresh={props.refresh}
        />
      ))}
    </div>
  );
}

function AdminPackageForm(props: {
  pkg: Pkg;
  password: string;
  refresh: () => void;
}) {
  const [title, setTitle] = useState(props.pkg.title);
  const [description, setDescription] = useState(props.pkg.description);
  const [price, setPrice] = useState(String(props.pkg.price));
  const [comparePrice, setComparePrice] = useState(String(props.pkg.comparePrice));
  const [active, setActive] = useState(props.pkg.active);
  const [msg, setMsg] = useState("");
  const savePkg = useMutation({
    mutationFn: () =>
      api.adminUpdatePackage({
        password: props.password,
        slug: props.pkg.slug,
        title: title.trim(),
        description: description.trim(),
        price: Number(price) || 0,
        comparePrice: Number(comparePrice) || 0,
        active,
      }),
    onSuccess: () => {
      setMsg("Tersimpan.");
      props.refresh();
    },
    onError: (e) => setMsg(e.message),
  });
  const inputCls =
    "mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-semibold outline-none focus:border-[var(--amber)]";
  return (
    <article className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4">
      <p className="text-xs font-extrabold uppercase tracking-wide text-[var(--dim)]">
        {props.pkg.slug} · {props.pkg.questionCount} soal
        {props.pkg.durationMin > 0 ? ` · ${props.pkg.durationMin} menit` : ""}
      </p>
      <label className="mt-3 block text-sm font-bold">
        Nama paket
        <input
          {...FIELDS.adminUpdatePackage.title}
          aria-label={`Nama paket ${props.pkg.slug}`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={inputCls}
        />
      </label>
      <label className="mt-3 block text-sm font-bold">
        Deskripsi
        <textarea
          {...FIELDS.adminUpdatePackage.description}
          aria-label={`Deskripsi paket ${props.pkg.slug}`}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={2}
          className={inputCls}
        />
      </label>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <label className="block text-sm font-bold">
          Harga jual (Rp)
          <input
            {...FIELDS.adminUpdatePackage.price}
            aria-label={`Harga jual ${props.pkg.slug}`}
            inputMode="numeric"
            disabled={props.pkg.isFree}
            value={props.pkg.isFree ? "0" : price}
            onChange={(e) => setPrice(e.target.value.replace(/\D/g, ""))}
            className={`${inputCls} tnum disabled:opacity-50`}
          />
        </label>
        <label className="block text-sm font-bold">
          Harga coret (Rp)
          <input
            {...FIELDS.adminUpdatePackage.comparePrice}
            aria-label={`Harga coret ${props.pkg.slug}`}
            inputMode="numeric"
            value={comparePrice}
            onChange={(e) => setComparePrice(e.target.value.replace(/\D/g, ""))}
            className={`${inputCls} tnum`}
          />
        </label>
      </div>
      <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-bold">
        <input
          type="checkbox"
          checked={active}
          onChange={(e) => setActive(e.target.checked)}
          className="h-5 w-5 accent-[#f59e0b]"
        />
        Paket aktif (tampil ke peserta)
      </label>
      <div className="mt-2 flex items-center gap-3">
        <button
          type="button"
          disabled={savePkg.isPending}
          onClick={() => savePkg.mutate()}
          aria-label={`Simpan paket ${props.pkg.slug}`}
          className="min-h-11 rounded-full bg-[#1d6ff2] px-5 font-extrabold text-white disabled:opacity-60"
        >
          {savePkg.isPending ? "Menyimpan…" : "Simpan"}
        </button>
        {msg && <span className="text-sm font-semibold">{msg}</span>}
      </div>
    </article>
  );
}

function AdminSettings(props: {
  data: AdminData;
  password: string;
  refresh: () => void;
}) {
  const [paymentInfo, setPaymentInfo] = useState(props.data.settings.paymentInfo);
  const [waAdmin, setWaAdmin] = useState(props.data.settings.waAdmin);
  const [announcement, setAnnouncement] = useState(props.data.settings.announcement);
  const [newPassword, setNewPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [pwMsg, setPwMsg] = useState("");
  const saveSettings = useMutation({
    mutationFn: () =>
      api.adminUpdateSettings({
        password: props.password,
        paymentInfo: paymentInfo.trim(),
        waAdmin: waAdmin.trim(),
        announcement: announcement.trim(),
      }),
    onSuccess: () => {
      setMsg("Pengaturan tersimpan.");
      props.refresh();
    },
    onError: (e) => setMsg(e.message),
  });
  const changePw = useMutation({
    mutationFn: () =>
      api.adminChangePassword({
        password: props.password,
        newPassword,
      }),
    onSuccess: () => {
      sessionStorage.setItem("tl_admin_pw", newPassword);
      setNewPassword("");
      setPwMsg("Kata sandi berhasil diganti.");
    },
    onError: (e) => setPwMsg(e.message),
  });
  const inputCls =
    "mt-1 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-semibold outline-none focus:border-[var(--amber)]";
  return (
    <div className="space-y-3">
      <article className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4">
        <h3 className="font-extrabold">Pembayaran &amp; kontak</h3>
        <label className="mt-3 block text-sm font-bold">
          Info pembayaran (tampil ke pembeli)
          <textarea
            {...FIELDS.adminUpdateSettings.paymentInfo}
            aria-label="Info pembayaran"
            value={paymentInfo}
            onChange={(e) => setPaymentInfo(e.target.value)}
            rows={10}
            placeholder="Contoh: Transfer BCA 1234567890 a.n. … / QRIS / DANA 08…"
            className={inputCls}
          />
        </label>
        <label className="mt-3 block text-sm font-bold">
          Nomor WhatsApp admin
          <input
            {...FIELDS.adminUpdateSettings.waAdmin}
            aria-label="Nomor WhatsApp admin"
            inputMode="tel"
            value={waAdmin}
            onChange={(e) => setWaAdmin(e.target.value)}
            placeholder="Contoh: 081234567890"
            className={`${inputCls} tnum`}
          />
        </label>
        <label className="mt-3 block text-sm font-bold">
          Pengumuman di beranda (kosongkan jika tidak ada)
          <input
            {...FIELDS.adminUpdateSettings.announcement}
            aria-label="Pengumuman beranda"
            value={announcement}
            onChange={(e) => setAnnouncement(e.target.value)}
            placeholder="Contoh: Promo bundle minggu ini!"
            className={inputCls}
          />
        </label>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            disabled={saveSettings.isPending}
            onClick={() => saveSettings.mutate()}
            className="min-h-11 rounded-full bg-[#1d6ff2] px-5 font-extrabold text-white disabled:opacity-60"
          >
            {saveSettings.isPending ? "Menyimpan…" : "Simpan Pengaturan"}
          </button>
          {msg && <span className="text-sm font-semibold">{msg}</span>}
        </div>
      </article>

      <article className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4">
        <h3 className="font-extrabold">Ganti kata sandi admin</h3>
        <label className="mt-3 block text-sm font-bold">
          Kata sandi baru (minimal 6 karakter)
          <input
            {...FIELDS.adminChangePassword.newPassword}
            aria-label="Kata sandi admin baru"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className={inputCls}
          />
        </label>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="button"
            disabled={newPassword.length < 6 || changePw.isPending}
            onClick={() => changePw.mutate()}
            className="min-h-11 rounded-full bg-[var(--amber)] px-5 font-extrabold text-white disabled:opacity-50"
          >
            {changePw.isPending ? "Mengganti…" : "Ganti Kata Sandi"}
          </button>
          {pwMsg && <span className="text-sm font-semibold">{pwMsg}</span>}
        </div>
      </article>
    </div>
  );
}

function AdminAttempts(props: {
  data: AdminData;
  password: string;
  refresh: () => void;
}) {
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);
  const del = useMutation({
    mutationFn: (attemptId: number) =>
      api.adminDeleteAttempt({ password: props.password, attemptId }),
    onSuccess: () => {
      setConfirmDelete(null);
      props.refresh();
    },
    onError: (e) => setError(e.message),
  });
  if (props.data.attempts.length === 0)
    return (
      <p className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-6 text-center text-sm text-[var(--dim)]">
        Belum ada peserta yang menyelesaikan tryout.
      </p>
    );
  return (
    <div className="space-y-2.5">
      {error && <p className="text-sm font-semibold text-[var(--red)]">{error}</p>}
      {props.data.attempts.map((a) => (
        <div
          key={a.id}
          className="flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-3.5"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate font-extrabold">{a.name}</p>
            <p className="text-xs font-semibold text-[var(--dim)]">
              {a.packageSlug} · {fmtDuration(a.durationUsedSec)}
              {a.submittedAt
                ? ` · ${new Date(a.submittedAt).toLocaleString("id-ID", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}`
                : ""}
            </p>
          </div>
          <span className="tnum font-extrabold">
            {a.score}
            <span className="text-sm font-semibold text-[var(--dim)]">/{a.maxScore}</span>
          </span>
          {confirmDelete === a.id ? (
            <button
              type="button"
              disabled={del.isPending}
              onClick={() => del.mutate(a.id)}
              aria-label={`Ya, hapus hasil ${a.name}`}
              className="min-h-11 shrink-0 rounded-full bg-[var(--red)] px-3.5 text-sm font-extrabold text-white disabled:opacity-60"
            >
              Ya, hapus
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(a.id)}
              aria-label={`Hapus hasil ${a.name}`}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface-2)] text-[var(--dim)]"
            >
              <Trash2 size={17} />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
