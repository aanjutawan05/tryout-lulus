import { useEffect, useMemo, useRef, useState } from "react";
import {
useMutation,
useQuery,
useQueryClient,
} from "@tanstack/react-query";
import { SafeAreaTopScrim, fileToBase64 } from "@hatch/space-sdk/client";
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
ChevronDown,
ChevronLeft,
ChevronRight,
Circle,
Clock,
Copy,
Crown,
Download,
ExternalLink,
FileText,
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
Camera,
KeyRound,
Pencil,
Phone,
UserRound,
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
type Participant = ApiResponse<typeof api, "getParticipant">["participant"];
type Tab = "home" | "belajar" | "skb" | "formasi" | "ranking" | "history" | "snbt" | "peserta" | "admin";

type Session = ExamStart & {
  name: string;
  accessCode: string;
  answers: (number | null)[];
  flags: boolean[];
  deadline: number;
  /** Kapan peserta menekan "Simpan & Keluar" (timer tetap berjalan). */
  savedAt?: number;
};

type HistoryEntry = {
  attemptId: number;
  resultToken?: string;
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

/** Simpan PDF base64 dari server sebagai berkas unduhan di perangkat peserta. */
function savePdfDownload(filename: string, dataBase64: string) {
  const binary = atob(dataBase64);
  const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
  const url = URL.createObjectURL(
    new Blob([bytes], { type: "application/pdf" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function DownloadResultButton(props: {
  attemptId: number;
  participantToken: string;
  resultToken?: string;
  label?: string;
  ariaLabel: string;
  className?: string;
}) {
  const [error, setError] = useState("");
  const download = useMutation({
    mutationFn: () =>
      api.downloadResultPdf({
        attemptId: props.attemptId,
        participantToken: props.participantToken,
        resultToken: props.resultToken ?? "",
      }),
    onSuccess: (res) => {
      setError("");
      savePdfDownload(res.filename, res.dataBase64);
    },
    onError: (e) => setError(e.message),
  });
  return (
    <span className="flex w-full flex-col items-stretch gap-1">
      <button
        type="button"
        disabled={download.isPending}
        onClick={() => download.mutate()}
        aria-label={props.ariaLabel}
        className={
          props.className ??
          "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[#1d6ff2] px-4 text-sm font-extrabold text-white disabled:opacity-60"
        }
      >
        <Download size={16} />
        {download.isPending ? "Menyiapkan PDF…" : (props.label ?? "Unduh Hasil")}
      </button>
      {error && (
        <span className="max-w-xs text-xs font-semibold leading-relaxed text-[var(--red)]">
          {error}
        </span>
      )}
    </span>
  );
}

function subtestIcon(name: string) {
  if (name === "TWK") return <Landmark size={14} />;
  if (name === "TIU" || name === "Penalaran Umum") return <Brain size={14} />;
  if (name === "TKP") return <Users size={14} />;
  if (name === "Kuantitatif") return <Calculator size={14} />;
  return <Languages size={14} />;
}

function Avatar(props: { name: string; photoUrl?: string | null; size?: number }) {
  const size = props.size ?? 40;
  const initials =
    props.name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase() ?? "").join("") || "TL";
  if (props.photoUrl) {
    return (
      <img
        src={props.photoUrl}
        alt={`Foto ${props.name}`}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-full bg-[#1d6ff2] font-extrabold text-white"
      style={{ width: size, height: size, fontSize: Math.max(11, Math.round(size * 0.36)) }}
    >
      {initials}
    </span>
  );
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
  const [tab, setTab] = useState<Tab>(
    () => (location.hash === "#admin" ? "admin" : "home"),
  );
  const [belajarTrack, setBelajarTrack] = useState<"cpns" | "snbt">("cpns");
  const [name, setName] = useState(() => load<string>("tl_name", ""));
  const [codes, setCodes] = useState<string[]>(() => load("tl_codes", []));
  const [history, setHistory] = useState<HistoryEntry[]>(() =>
    load("tl_history", []),
  );
  // Tryout yang sedang berjalan/tersimpan. TIDAK otomatis dibuka saat
  // aplikasi dimuat atau berpindah menu: peserta melanjutkan sendiri dari
  // kartu "Lanjutkan Tryout" di Dashboard/menu Peserta. Timer terus
  // berjalan selama ditinggal, seperti CAT asli.
  const [savedSession, setSavedSession] = useState<Session | null>(() =>
    load<Session | null>("tl_session", null),
  );
  const [inExam, setInExam] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [resultToken, setResultToken] = useState("");
  const [startPkg, setStartPkg] = useState<Pkg | null>(null);
  const [orderPkg, setOrderPkg] = useState<Pkg | null>(null);
  const [rankingSlug, setRankingSlug] = useState("cpns-gratis");
  const [belajarPageId, setBelajarPageId] = useState<string | null>(null);
  const [skbPageId, setSkbPageId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [participantToken, setParticipantToken] = useState(() =>
    load<string>("tl_participant_token", ""),
  );

  useEffect(() => {
    const onHash = () => {
      if (location.hash === "#admin") setTab("admin");
      else setTab((prev) => (prev === "admin" ? "home" : prev));
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const home = useQuery({ queryKey: ["home"], queryFn: () => api.getHome({}) });
  const participantQuery = useQuery({
    queryKey: ["participant", participantToken],
    enabled: participantToken.length > 0,
    queryFn: () => api.getParticipant({ token: participantToken }),
    retry: false,
  });
  const participant = participantQuery.data?.participant ?? null;
  useEffect(() => {
    if (participantQuery.error && participantToken) {
      setParticipantToken("");
      save("tl_participant_token", "");
    }
  }, [participantQuery.error, participantToken]);
  useEffect(() => {
    if (!participant) return;
    setName(participant.name);
    save("tl_name", participant.name);
    setHistory((prev) => {
      const prevById = new Map(prev.map((h) => [h.attemptId, h]));
      const serverEntries: HistoryEntry[] = participant.attempts.map((a) => ({
        attemptId: a.attemptId,
        resultToken: prevById.get(a.attemptId)?.resultToken,
        packageSlug: a.packageSlug,
        packageTitle: a.packageTitle,
        score: a.score,
        maxScore: a.maxScore,
        track: a.track,
        submittedAt: a.submittedAt ?? new Date().toISOString(),
        subscores: a.subscores,
      }));
      const serverIds = new Set(serverEntries.map((a) => a.attemptId));
      const next = [...serverEntries, ...prev.filter((h) => !serverIds.has(h.attemptId))].sort(
        (a, b) => b.submittedAt.localeCompare(a.submittedAt),
      );
      save("tl_history", next);
      return next;
    });
  }, [participant?.id, participant?.name, participant?.attempts.length]);
  const setToken = (token: string) => {
    setParticipantToken(token);
    save("tl_participant_token", token);
    queryClient.invalidateQueries({ queryKey: ["participant"] });
    queryClient.invalidateQueries({ queryKey: ["belajar"] });
    queryClient.invalidateQueries({ queryKey: ["home"] });
  };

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
    for (const slug of participant?.unlocks ?? []) set.add(slug);
    return set;
  }, [access.data, participant?.unlocks.join(",")]);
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

  const resumeSaved = () => {
    setInExam(true);
    window.scrollTo({ top: 0 });
  };
  const discardSaved = () => {
    setSavedSession(null);
    setInExam(false);
    save("tl_session", null);
  };

  const finishResult = (res: Result, packageTitle: string, token: string) => {
    setSavedSession(null);
    setInExam(false);
    save("tl_session", null);
    setResult(res);
    setResultToken(token);
    setHistory((prev) => {
      const entry: HistoryEntry = {
        attemptId: res.attemptId,
        resultToken: token,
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
    queryClient.invalidateQueries({ queryKey: ["participant"] });
    window.scrollTo({ top: 0 });
  };

  if (tab === "admin") {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <SafeAreaTopScrim backgroundColor="var(--bg)" />
        <main className="mx-auto w-full max-w-5xl px-4 pb-16">
          <AdminView
            onBack={() => {
              window.history.replaceState(null, "", location.pathname);
              setTab("home");
              window.scrollTo({ top: 0 });
            }}
          />
        </main>
      </div>
    );
  }

  if (inExam && savedSession) {
    return (
      <ExamView
        session={savedSession}
        onChange={(s) => {
          setSavedSession(s);
          save("tl_session", s);
        }}
        onSaveExit={() => {
          const s = { ...savedSession, savedAt: Date.now() };
          setSavedSession(s);
          save("tl_session", s);
          setInExam(false);
          setTab("home");
          window.scrollTo({ top: 0 });
        }}
        onFinish={(res) =>
          finishResult(res, savedSession.packageTitle, savedSession.resultToken ?? "")
        }
      />
    );
  }

  if (result) {
    return (
      <ResultView
        result={result}
        participantToken={participantToken}
        resultToken={resultToken}
        myName={participant?.name ?? name}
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
          if (pageId.startsWith("skb-")) {
            setSkbPageId(pageId);
            setTab("skb");
          } else {
            setBelajarTrack(result.track === "snbt" ? "snbt" : "cpns");
            setBelajarPageId(pageId);
            setTab("belajar");
          }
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

  const goTab = (key: Tab) => {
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
  const pendingCount =
    (access.data ?? []).filter((a) => a.status === "pending").length +
    (participant?.accessStatus === "pending" ? 1 : 0);
  const notifCount = pendingCount + (home.data?.announcement ? 1 : 0);
  const displayName = participant?.name ?? (name.trim() || "Pejuang Lulus");
  const goBelajar = (track: "cpns" | "snbt") => {
    setBelajarTrack(track);
    setBelajarPageId(null);
    goTab("belajar");
  };
  const sideItems: { label: string; icon: typeof Home; active: boolean; onClick: () => void }[] = [
    { label: "Dashboard CPNS", icon: LayoutDashboard, active: tab === "home", onClick: () => goTab("home") },
    { label: "Belajar CPNS", icon: BookOpen, active: tab === "belajar" && belajarTrack === "cpns", onClick: () => goBelajar("cpns") },
    { label: "SKB per Jabatan", icon: ClipboardList, active: tab === "skb", onClick: () => { setSkbPageId(null); goTab("skb"); } },
    { label: "Formasi CPNS", icon: Briefcase, active: tab === "formasi", onClick: () => goTab("formasi") },
    { label: "Ranking CPNS", icon: Trophy, active: tab === "ranking", onClick: () => { setRankingSlug("cpns-gratis"); goTab("ranking"); } },
    { label: "Riwayat Tryout", icon: History, active: tab === "history", onClick: () => goTab("history") },
    { label: "Akses Semua", icon: Wallet, active: false, onClick: goPaket },
    { label: "SNBT", icon: GraduationCap, active: tab === "snbt" || (tab === "belajar" && belajarTrack === "snbt"), onClick: () => goTab("snbt") },
    { label: "Peserta", icon: UserRound, active: tab === "peserta", onClick: () => goTab("peserta") },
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
              Fokus CPNS, belajar sampai lulus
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
        </nav>
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--amber-soft)] p-4">
          <p className="flex items-center gap-2 font-extrabold"><Bot size={19} className="text-[#1d6ff2]" /> Asisten Belajar</p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]">
            Materi, video, dan pembahasan yang tersinkron dengan soal tryout-mu.
          </p>
          <button
            type="button"
            onClick={() => goBelajar("cpns")}
            className="mt-3 min-h-10 rounded-full bg-[#1d6ff2] px-4 text-sm font-extrabold text-white"
          >
            Buka Belajar CPNS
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
                aria-label="Bantuan peserta"
                onClick={() => goTab("peserta")}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--dim)] hover:bg-[var(--surface-2)]"
              >
                <MessageCircle size={21} />
              </button>
            )}
            <button
              type="button"
              aria-label="Buka menu Peserta"
              onClick={() => goTab("peserta")}
              className="flex shrink-0 items-center gap-2.5 rounded-full text-left"
            >
              <Avatar name={displayName} photoUrl={participant?.photoUrl} size={40} />
              <span className="hidden sm:block">
                <span className="block max-w-[140px] truncate text-sm font-extrabold leading-tight">{displayName}</span>
                <span className="block text-xs font-semibold text-[var(--dim)]">
                  {participant
                    ? participant.accessStatus === "active"
                      ? "Akses Semua aktif"
                      : participant.accessStatus === "pending"
                        ? "Menunggu konfirmasi"
                        : "Peserta"
                    : "Daftar / Masuk"}
                </span>
              </span>
            </button>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-4 pb-28 lg:pb-10">
        {tab === "home" && (
          <HomeView
            home={home}
            unlocked={unlocked}
            accessData={access.data ?? []}
            userName={displayName}
            history={history}
            codes={codes}
            participant={participant}
            participantToken={participantToken}
            searchQuery={searchQuery}
            onStart={setStartPkg}
            onOrder={setOrderPkg}
            onAddCode={addCode}
            onNavigate={goTab}
            onSeeRanking={(slug) => {
              setRankingSlug(slug);
              setTab("ranking");
            }}
            onGoBelajar={() => goBelajar("cpns")}
            savedSession={savedSession}
            onResumeSaved={resumeSaved}
            onDiscardSaved={discardSaved}
          />
        )}
        {tab === "belajar" && (
          <div className="mx-auto w-full max-w-3xl">
          <BelajarView
            track={belajarTrack}
            codes={codes}
            participantToken={participantToken}
            unlocked={unlocked}
            packages={home.data?.packages ?? []}
            initialPageId={belajarPageId}
            onOrder={setOrderPkg}
            onAddCode={addCode}
            onStart={setStartPkg}
          />
          </div>
        )}
        {tab === "skb" && (
          <div className="mx-auto w-full max-w-3xl">
            <SkbView
              packages={home.data?.packages ?? []}
              unlocked={unlocked}
              codes={codes}
              participantToken={participantToken}
              initialPageId={skbPageId}
              onStart={setStartPkg}
              onOrder={setOrderPkg}
              onAddCode={addCode}
              onGoFormasi={() => goTab("formasi")}
              onSeeRanking={(slug) => {
                setRankingSlug(slug);
                setTab("ranking");
                window.scrollTo({ top: 0 });
              }}
            />
          </div>
        )}
        {tab === "formasi" && (
          <FormasiView
            onGoTryout={goPaket}
            onGoSkb={() => {
              setSkbPageId(null);
              goTab("skb");
            }}
          />
        )}
        {tab === "ranking" && (
          <div className="mx-auto w-full max-w-3xl">
          <RankingView
            slug={rankingSlug}
            setSlug={setRankingSlug}
            myName={participant?.name ?? name}
            packages={home.data?.packages ?? []}
          />
          </div>
        )}
        {tab === "history" && (
          <div className="mx-auto w-full max-w-3xl">
          <HistoryView
            history={history}
            participantToken={participantToken}
            onOpen={(res, token) => {
              setResult(res);
              setResultToken(token);
            }}
            onGoHome={() => setTab("home")}
          />
          </div>
        )}
        {tab === "snbt" && (
          <div className="mx-auto w-full max-w-3xl">
            <SnbtView
              packages={home.data?.packages ?? []}
              unlocked={unlocked}
              participant={participant}
              onStart={setStartPkg}
              onOrder={setOrderPkg}
              onGoBelajar={() => goBelajar("snbt")}
              onSeeRanking={(slug) => {
                setRankingSlug(slug);
                setTab("ranking");
                window.scrollTo({ top: 0 });
              }}
            />
          </div>
        )}
        {tab === "peserta" && (
          <div className="mx-auto w-full max-w-3xl">
            <ParticipantView
              participant={participant}
              token={participantToken}
              packages={home.data?.packages ?? []}
              waAdmin={home.data?.waAdmin ?? ""}
              onToken={setToken}
              onOrder={setOrderPkg}
              onNavigate={(nextTab) => {
                if (nextTab === "belajar") goBelajar("cpns");
                else if (nextTab === "ranking") {
                  setRankingSlug("cpns-gratis");
                  goTab("ranking");
                } else goTab(nextTab);
              }}
              onOpenResult={(res) => {
                setResult(res);
                setResultToken("");
              }}
              savedSession={savedSession}
              onResumeSaved={resumeSaved}
              onDiscardSaved={discardSaved}
            />
          </div>
        )}
        </main>
      </div>

      {startPkg && (
        <StartModal
          pkg={startPkg}
          name={participant?.name ?? name}
          participantToken={participantToken}
          accessCode={codeFor(startPkg.slug)}
          savedTitle={savedSession?.packageTitle}
          onClose={() => setStartPkg(null)}
          onStarted={(s) => {
            setName(s.name);
            save("tl_name", s.name);
            setStartPkg(null);
            setSavedSession(s);
            save("tl_session", s);
            setInExam(true);
            window.scrollTo({ top: 0 });
          }}
        />
      )}
      {orderPkg && home.data && (
        <OrderModal
          pkg={orderPkg}
          name={participant?.name ?? name}
          whatsapp={participant?.whatsapp ?? ""}
          participantToken={participantToken}
          paymentInfo={home.data.paymentInfo}
          waAdmin={home.data.waAdmin}
          onClose={() => setOrderPkg(null)}
          onCode={addCode}
          onParticipantToken={setToken}
        />
      )}

      <nav
        aria-label="Navigasi utama"
        className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--surface)] lg:hidden"
      >
        <div className="mx-auto grid max-w-3xl grid-cols-7">
          {(
            [
              ["home", "Dashboard", "Dashboard", LayoutDashboard],
              ["belajar", "Belajar CPNS", "Belajar", BookOpen],
              ["skb", "SKB per Jabatan", "SKB", ClipboardList],
              ["formasi", "Formasi", "Formasi", Briefcase],
              ["ranking", "Ranking", "Ranking", Trophy],
              ["snbt", "SNBT", "SNBT", GraduationCap],
              ["peserta", "Peserta", "Peserta", UserRound],
            ] as const
          ).map(([key, label, shortLabel, Icon]) => (
            <button
              key={key}
              type="button"
              aria-label={label}
              aria-current={tab === key ? "page" : undefined}
              onClick={() =>
                key === "belajar"
                  ? goBelajar("cpns")
                  : key === "skb"
                    ? (setSkbPageId(null), goTab("skb"))
                    : goTab(key)
              }
              className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-[10px] font-semibold ${
                tab === key ? "text-[#1d6ff2]" : "text-[var(--dim)]"
              }`}
            >
              <Icon size={20} />
              {shortLabel}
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

/** Kartu tryout tersimpan ("Simpan & Keluar"): lanjutkan atau hapus. */
function SavedAttemptCard(props: {
  session: Session;
  onResume: () => void;
  onDiscard: () => void;
}) {
  const { session } = props;
  const [confirmDiscard, setConfirmDiscard] = useState(false);
  const [remaining, setRemaining] = useState(
    Math.max(0, Math.round((session.deadline - Date.now()) / 1000)),
  );
  useEffect(() => {
    const tick = () =>
      setRemaining(Math.max(0, Math.round((session.deadline - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [session.deadline]);
  const answered = session.answers.filter((a) => a !== null).length;
  const total = session.questions.length;
  const expired = remaining <= 0;
  return (
    <section
      aria-label="Lanjutkan Tryout"
      className="mt-4 rounded-3xl border-2 border-[#1d6ff2] bg-[var(--surface)] p-5 shadow-soft"
    >
      <h2 className="flex items-center gap-2 font-extrabold">
        <Play size={19} className="text-[#1d6ff2]" /> Lanjutkan Tryout
      </h2>
      <p className="mt-1.5 font-bold">{session.packageTitle}</p>
      <p className="tnum mt-0.5 text-sm font-semibold text-[var(--dim)]">
        Terjawab {answered} dari {total} soal ·{" "}
        {expired ? (
          <span className="text-[var(--red)]">waktu sudah habis</span>
        ) : (
          <>sisa waktu {fmtClock(remaining)}</>
        )}
      </p>
      <p className="mt-1 text-xs font-semibold leading-relaxed text-[var(--dim)]">
        {expired
          ? "Lanjutkan untuk mengirim jawaban yang sudah tersimpan dan melihat hasil serta pembahasannya."
          : "Jawabanmu tersimpan. Timer terus berjalan selama tryout ditinggal, seperti CAT asli — lanjutkan sebelum waktunya habis."}
      </p>
      {confirmDiscard ? (
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <span className="text-sm font-bold text-[var(--red)]">
            Hapus tryout tersimpan ini? Jawaban yang belum dikirim hilang.
          </span>
          <button
            type="button"
            onClick={props.onDiscard}
            aria-label={`Ya, hapus tryout tersimpan ${session.packageTitle}`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--red)] px-4 text-sm font-extrabold text-white"
          >
            <Trash2 size={15} /> Ya, Hapus
          </button>
          <button
            type="button"
            onClick={() => setConfirmDiscard(false)}
            className="inline-flex min-h-11 items-center rounded-full border-2 border-[var(--border)] px-4 text-sm font-extrabold"
          >
            Batal
          </button>
        </div>
      ) : (
        <div className="mt-3.5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={props.onResume}
            aria-label={`Lanjutkan tryout ${session.packageTitle}`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#1d6ff2] px-5 text-sm font-extrabold text-white"
          >
            <Play size={16} /> Lanjutkan Tryout
          </button>
          <button
            type="button"
            onClick={() => setConfirmDiscard(true)}
            aria-label={`Hapus tryout tersimpan ${session.packageTitle}`}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 border-[var(--border)] px-4 text-sm font-extrabold text-[var(--dim)]"
          >
            <Trash2 size={15} /> Hapus
          </button>
        </div>
      )}
    </section>
  );
}

// ------------------------------------------------------------------ Home
function HomeView(props: {
  home: ReturnType<typeof useQuery<HomeData>>;
  unlocked: Set<string>;
  accessData: { code: string; status: string; packageTitle: string }[];
  userName: string;
  history: HistoryEntry[];
  codes: string[];
  participant: Participant | null;
  participantToken: string;
  searchQuery: string;
  onNavigate: (tab: Tab) => void;
  onStart: (p: Pkg) => void;
  onOrder: (p: Pkg) => void;
  onAddCode: (code: string) => void;
  onSeeRanking: (slug: string) => void;
  onGoBelajar: () => void;
  savedSession: Session | null;
  onResumeSaved: () => void;
  onDiscardSaved: () => void;
}) {
  const { home } = props;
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
    queryKey: ["belajar", props.codes.join(","), props.participantToken],
    queryFn: () =>
      api.getBelajar({ codes: props.codes, participantToken: props.participantToken }),
  });
  const myName = props.participant?.name ?? load<string>("tl_name", "");
  const rankSlugs = [...new Set(props.history.filter((h) => h.track === "cpns").map((h) => h.packageSlug))];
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
  const trackPkgs = data.packages.filter((p) => p.track === "cpns");
  const accessPkg = data.packages.find((p) => p.slug === "akses-semua");
  const pending = props.accessData.filter((a) => a.status === "pending");
  const progress = load<Record<string, number[]>>("tl_belajar_progress", {});
  const cpnsPages = (belajar.data?.pages ?? []).filter((pg) => pg.track === "cpns");
  const totalTopics = cpnsPages.reduce((n, pg) => n + pg.topics.length, 0);
  const doneTopics = cpnsPages.reduce((n, pg) => n + (progress[pg.id]?.length ?? 0), 0);
  const belajarPct = totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0;
  // Riwayat diurutkan dari yang paling baru. Statistik Dashboard tetap
  // khusus CPNS (hist/last), tetapi "skor terakhir" dan Pengingat memakai
  // tryout paling baru dari semua jalur (termasuk SKB) supaya nama paketnya
  // tidak tertukar dengan tryout CPNS yang lebih lama.
  const sortedHistory = [...props.history].sort((a, b) =>
    b.submittedAt.localeCompare(a.submittedAt),
  );
  const hist = sortedHistory.filter((h) => h.track === "cpns");
  const pctOf = (h: HistoryEntry) => (h.maxScore ? Math.round((h.score / h.maxScore) * 100) : 0);
  const avgPct = hist.length ? Math.round(hist.reduce((n, h) => n + pctOf(h), 0) / hist.length) : 0;
  const bestPct = hist.length ? Math.max(...hist.map(pctOf)) : 0;
  const last = hist[0];
  const lastOverall = sortedHistory[0];
  const hour = new Date().getHours();
  const greeting = hour < 11 ? "Selamat pagi" : hour < 15 ? "Selamat siang" : hour < 19 ? "Selamat sore" : "Selamat malam";
  const query = props.searchQuery.trim().toLowerCase();
  const shownPkgs = query
    ? data.packages.filter(
        (pkg) =>
          (pkg.track === "cpns" || pkg.track === "skb") &&
          `${pkg.title} ${pkg.description} ${pkg.subtests.join(" ")}`.toLowerCase().includes(query),
      )
    : trackPkgs;
  const markedDays = new Set(hist.map((h) => h.submittedAt.slice(0, 10)));
  const weakest = last?.subscores?.length
    ? [...last.subscores].sort((a, b) => a.score / Math.max(1, a.maxScore) - b.score / Math.max(1, b.maxScore))[0]
    : undefined;

  return (
    <div className="grid items-start gap-5 pt-5 xl:grid-cols-[minmax(0,1fr)_330px]">
    <div className="min-w-0">
      <h1 className="text-xl font-extrabold">Dashboard CPNS</h1>
      {props.savedSession && (
        <SavedAttemptCard
          session={props.savedSession}
          onResume={props.onResumeSaved}
          onDiscard={props.onDiscardSaved}
        />
      )}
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
              Fokus SKD CPNS: TWK, TIU, dan TKP seperti ujian aslinya, sampai lulus.
            </p>
            <p className="mt-2 text-sm leading-relaxed">
              {sortedHistory.length > 0
                ? <>Kamu sudah mengikuti <b>{sortedHistory.length} tryout</b>{lastOverall ? <> · skor terakhir <b>{lastOverall.score}/{lastOverall.maxScore}</b> ({lastOverall.packageTitle})</> : null}.</>
                : <>Mulai dari tryout CPNS gratis, lalu perdalam lewat menu Belajar CPNS yang tersinkron dengan soalnya.</>}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => document.getElementById("paket-tryout")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#1d6ff2] px-5 text-sm font-extrabold text-white shadow-soft"
              >
                Mulai Tryout <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => props.onNavigate("skb")}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--surface)] px-5 text-sm font-extrabold text-[#1d6ff2] shadow-soft"
              >
                <ClipboardList size={16} /> SKB per Jabatan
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
            <p className="flex items-center gap-2 font-extrabold"><BookOpen size={18} className="text-[#1d6ff2]" /> Materi &amp; Video CPNS</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--dim)]">Materi mendalam + video TWK, TIU, TKP, tersinkron dengan soal tryout CPNS.</p>
            <button type="button" onClick={props.onGoBelajar} className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full border border-blue-200 px-4 text-sm font-extrabold text-[#1d6ff2]">
              Buka Belajar CPNS <ChevronRight size={15} />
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
          { label: "Tryout CPNS Diikuti", value: String(hist.length), sub: hist.length ? `Terakhir CPNS: ${last?.packageTitle ?? "-"}` : "Belum ada, mulai yang gratis", icon: ClipboardList, spark: hist.slice(0, 8).reverse().map(pctOf), color: "#1d6ff2" },
          { label: "Skor Rata-rata", value: hist.length ? `${avgPct}%` : "-", sub: "Dari semua tryout CPNS selesai", icon: BarChart3, spark: hist.slice(0, 8).reverse().map(pctOf), color: "#16a34a" },
          { label: "Peringkat Terbaik", value: bestRank ? `#${bestRank}` : "-", sub: hist.length ? `Skor terbaik ${bestPct}% · ${data.stats.totalParticipants} peserta` : "Selesaikan tryout untuk masuk ranking", icon: Trophy, spark: hist.slice(0, 8).reverse().map((h) => h.score), color: "#7c5cf0" },
          { label: "Materi Selesai", value: `${doneTopics}/${totalTopics || "-"}`, sub: totalTopics ? `${belajarPct}% topik Belajar CPNS tuntas` : "Memuat topik Belajar CPNS…", icon: BookOpen, spark: [0, doneTopics], color: "#f59e0b" },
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
            { label: "Tryout CPNS", icon: Landmark, onClick: () => document.getElementById("paket-tryout")?.scrollIntoView({ behavior: "smooth" }) },
            { label: "Belajar CPNS", icon: BookOpen, onClick: props.onGoBelajar },
            { label: "Ranking CPNS", icon: Trophy, onClick: () => props.onNavigate("ranking") },
            { label: "Menu Peserta", icon: UserRound, onClick: () => props.onNavigate("peserta") },
            { label: "Formasi CPNS", icon: Briefcase, onClick: () => props.onNavigate("formasi") },
            { label: "Akses Semua", icon: Crown, onClick: () => document.getElementById("paket-tryout")?.scrollIntoView({ behavior: "smooth" }) },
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
              <p className="mt-1 text-xs font-semibold text-[var(--dim)]">Dari tryout CPNS terakhir: {last.packageTitle}</p>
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
                <p className="mt-3 text-sm font-semibold">Fokus berikutnya: <b>{weakest.name}</b> — pelajari materinya di menu Belajar CPNS.</p>
              )}
            </>
          ) : (
            <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
              Belum ada data performa. Selesaikan satu tryout, grafik skor per subtesmu muncul di sini.
            </p>
          )}
        </div>
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft">
          <h2 className="flex items-center gap-2 font-extrabold"><BookOpen size={18} className="text-[#1d6ff2]" /> Progres Belajar CPNS</h2>
          <div className="mt-4 flex items-center gap-4">
            <Donut pct={belajarPct} label="Progres topik Belajar CPNS selesai" />
            <ul className="min-w-0 flex-1 space-y-1.5 text-sm font-semibold">
              <li className="flex justify-between gap-2"><span className="text-[var(--dim)]">Topik selesai</span><span className="tnum font-extrabold">{doneTopics}</span></li>
              <li className="flex justify-between gap-2"><span className="text-[var(--dim)]">Total topik</span><span className="tnum font-extrabold">{totalTopics || "-"}</span></li>
              <li className="flex justify-between gap-2"><span className="text-[var(--dim)]">Halaman materi</span><span className="tnum font-extrabold">{cpnsPages.length || "-"}</span></li>
              <li className="flex justify-between gap-2"><span className="text-[var(--dim)]">Video pembelajaran</span><span className="tnum font-extrabold">{cpnsPages.reduce((n, pg) => n + pg.videoCount, 0) || "-"}</span></li>
            </ul>
          </div>
          <button type="button" onClick={props.onGoBelajar} className="mt-4 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#1d6ff2] px-4 text-sm font-extrabold text-white">
            Lanjut Belajar CPNS <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <h2 className="mt-6 flex items-center gap-2 text-lg font-extrabold">
        <Landmark size={20} className="text-[#1d6ff2]" /> Tryout CPNS · SKD
      </h2>
      <p className="mt-1 text-sm text-[var(--dim)]">
        SKD terdiri dari TWK, TIU, dan TKP. Nilai TWK/TIU: benar 5, salah 0. TKP berbobot 1–5 tiap pilihan.
      </p>

      {/* Packages */}
      <section id="paket-tryout" aria-label="Paket tryout" className="mt-4 scroll-mt-24 space-y-4">
        {shownPkgs.length === 0 && (
          <p className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 text-sm font-semibold text-[var(--dim)] shadow-soft">Tidak ada tryout CPNS yang cocok dengan pencarian “{props.searchQuery}”.</p>
        )}
        {shownPkgs.map((pkg) => (
          <PackageCard
            key={pkg.slug}
            pkg={pkg}
            accessPrice={accessPkg?.price ?? 50000}
            unlocked={pkg.isFree || props.unlocked.has(pkg.slug)}
            onStart={() => props.onStart(pkg)}
            onOrder={() => accessPkg && props.onOrder(accessPkg)}
          />
        ))}
        {accessPkg && (!query || "akses semua cpns belajar".includes(query)) && (
          <PackageCard
            pkg={accessPkg}
            descriptionOverride="Sekali bayar untuk semua: 5 paket Tryout CPNS Lengkap, menu Belajar CPNS (materi + video), dan paket lengkap SKB per jabatan beserta materinya."
            displayQuestionCount={
              550 +
              data.packages
                .filter((p) => p.track === "skb" && !p.isFree)
                .reduce((n, p) => n + p.questionCount, 0)
            }
            displaySubtests={["TWK", "TIU", "TKP", "SKB per Jabatan"]}
            accessPrice={accessPkg.price}
            unlocked={
              props.unlocked.has("cpns-premium") &&
              props.unlocked.has("snbt-premium")
            }
            onStart={() => {
              const target = data.packages.find(
                (p) => p.slug === "cpns-premium",
              );
              if (target) props.onStart(target);
            }}
            onOrder={() => props.onOrder(accessPkg)}
          />
        )}
      </section>

      <button
        type="button"
        onClick={props.onGoBelajar}
        aria-label="Buka menu Belajar CPNS: materi dan video pembelajaran"
        className="mt-4 flex w-full items-center gap-3 rounded-3xl bg-[#1d6ff2] p-5 text-left text-white"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1d6ff2] text-white">
          <BookOpen size={24} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold">Menu Belajar CPNS: materi + video pembelajaran</span>
          <span className="mt-0.5 block text-sm text-blue-100">
            Materi mendalam + video TWK, TIU, dan TKP, tersinkron dengan soal tryout CPNS-nya.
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
          Kode akses (token) kamu terima setelah membuat pesanan Akses Semua,
          dan aktif setelah admin mengonfirmasi pembayaran. Peserta yang sudah
          daftar juga bisa masuk lewat menu Peserta dengan nama dan nomor
          WhatsApp yang sama.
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
        slug="cpns-gratis"
        title="Ranking CPNS Gratis"
        onSeeAll={() => props.onSeeRanking("cpns-gratis")}
      />

      {/* How it works */}
      <section className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          [Play, "1. Pilih tryout", "Mulai dari yang gratis, atau buka Akses Semua sekali bayar untuk semuanya."],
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
          soal resmi BKN dan tidak berafiliasi dengan BKN.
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
              ? { title: `Perdalam materi ${weakest.name}`, sub: "Subtes terlemah di tryout CPNS terakhirmu", onClick: props.onGoBelajar }
              : { title: "Baca materi satu subtes CPNS", sub: "Mulai dari menu Belajar CPNS", onClick: props.onGoBelajar },
            { title: hist.length ? "Ulangi tryout & naikkan skor" : "Kerjakan tryout gratis pertama", sub: "Jalur CPNS · SKD", onClick: () => document.getElementById("paket-tryout")?.scrollIntoView({ behavior: "smooth" }) },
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
          {lastOverall && (
            <li className="rounded-2xl bg-[var(--surface-2)] px-3.5 py-3">
              Tryout terakhir: {lastOverall.packageTitle} · skor {lastOverall.score}/{lastOverall.maxScore}.
            </li>
          )}
          {!data.announcement && pending.length === 0 && !lastOverall && (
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
  descriptionOverride?: string;
  displayQuestionCount?: number;
  displaySubtests?: string[];
  accessPrice: number;
  unlocked: boolean;
  onStart: () => void;
  onOrder: () => void;
}) {
  const { pkg } = props;
  const isAccess = pkg.slug === "akses-semua";
  return (
    <article
      className={`rounded-3xl border p-5 ${
        isAccess
          ? "border-blue-300 bg-[var(--amber-soft)]"
          : "border-[var(--border)] bg-[var(--surface)]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold leading-snug">{pkg.title}</h3>
          <p className="mt-1 text-sm text-[var(--dim)]">{props.descriptionOverride ?? pkg.description}</p>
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
            <Lock size={13} /> AKSES SEMUA
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {(props.displaySubtests ?? pkg.subtests).map((sub) => (
          <span
            key={sub}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-xs font-bold"
          >
            {subtestIcon(sub)} {sub}
          </span>
        ))}
        {isAccess && (
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface)] px-2.5 py-1 text-xs font-bold">
            <BookOpen size={14} /> Materi + video Belajar
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <div className="text-sm font-semibold text-[var(--dim)]">
          <span className="inline-flex items-center gap-1">
            <ListChecks size={16} /> {props.displayQuestionCount ?? pkg.questionCount} soal
          </span>
          {pkg.durationMin > 0 && (
            <span className="ml-3 inline-flex items-center gap-1">
              <Clock size={16} /> {pkg.durationMin} menit
            </span>
          )}
          {isAccess && !props.unlocked && (
            <div className="mt-1">
              <span className="tnum text-xl font-extrabold text-[var(--text)]">
                {rupiah(pkg.price)}
              </span>
              <span className="ml-2 font-bold">sekali bayar, akses semua</span>
            </div>
          )}
          {!pkg.isFree && !isAccess && !props.unlocked && (
            <div className="mt-1 font-bold">
              Termasuk Akses Semua {rupiah(props.accessPrice)} sekali bayar
            </div>
          )}
        </div>
        {props.unlocked ? (
          <button
            type="button"
            onClick={props.onStart}
            aria-label={isAccess ? "Mulai tryout lengkap" : `Mulai ${pkg.title}`}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1d6ff2] px-5 font-extrabold text-white"
          >
            <Play size={18} /> Mulai Tryout
          </button>
        ) : (
          <button
            type="button"
            onClick={props.onOrder}
            aria-label={`Buka Akses Semua ${rupiah(props.accessPrice)} sekali bayar`}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--amber)] px-5 font-extrabold text-white"
          >
            <Wallet size={18} /> Buka Semua · {rupiah(props.accessPrice)}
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
              <Avatar name={e.name} photoUrl={e.photoUrl} size={32} />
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
  participantToken: string;
  accessCode: string;
  savedTitle?: string;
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
        participantToken: props.participantToken,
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
        <li>• Bisa berhenti di tengah lewat tombol Simpan &amp; Keluar, lalu lanjutkan dari Dashboard (timer terus berjalan).</li>
        <li>• Jawaban terkirim otomatis saat waktu habis.</li>
        <li>• Skor, ranking, dan pembahasan langsung keluar setelah selesai.</li>
      </ul>
      {props.savedTitle && (
        <p className="mt-3 rounded-2xl bg-[var(--red-soft)] px-4 py-3 text-sm font-semibold leading-relaxed text-[var(--red)]">
          Kamu masih punya tryout tersimpan: {props.savedTitle}. Memulai
          tryout baru akan menggantinya dan jawaban tersimpan itu hilang.
          Lanjutkan dulu dari kartu “Lanjutkan Tryout” di Dashboard bila
          masih ingin menyelesaikannya.
        </p>
      )}
      <label htmlFor="start-name" className="mt-5 block text-sm font-bold">
        Nama peserta (tampil di ranking)
      </label>
      <input
        {...FIELDS.startAttempt.name}
        id="start-name"
        value={name}
        disabled={props.participantToken.length > 0}
        onChange={(e) => setName(e.target.value)}
        placeholder="Contoh: Budi Santoso"
        className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-3 font-semibold outline-none focus:border-[var(--amber)] disabled:opacity-70"
      />
      {props.participantToken && (
        <p className="mt-1.5 text-xs font-semibold text-[var(--dim)]">
          Nama dan foto mengikuti akun peserta. Ubah di menu Peserta.
        </p>
      )}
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
        Transfer sesuai nominal Akses Semua ke salah satu tujuan di bawah, atau scan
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
  whatsapp: string;
  participantToken: string;
  paymentInfo: string;
  waAdmin: string;
  onClose: () => void;
  onCode: (code: string) => void;
  onParticipantToken: (token: string) => void;
}) {
  const [name, setName] = useState(props.name);
  const [whatsapp, setWhatsapp] = useState(props.whatsapp);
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
        participantToken: props.participantToken,
      }),
    onSuccess: (res) => {
      setDone(res);
      props.onCode(res.code);
      if (res.participantToken) props.onParticipantToken(res.participantToken);
    },
    onError: (e) => setError(e.message),
  });
  const check = useMutation({
    mutationFn: (code: string) => api.checkAccess({ code }),
    onSuccess: (res) => {
      if (res.status === "confirmed")
        setStatusMsg("Sudah dikonfirmasi! Akses Semua kamu aktif, tutup jendela ini dan mulai tryout.");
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
            Simpan token ini. Akses Semua aktif di akun peserta kamu setelah
            pembayaran dikonfirmasi admin.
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
    <ModalShell title="Akses Semua — Sekali Bayar" onClose={props.onClose}>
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
        <span className="text-sm font-bold text-[var(--dim)]">sekali bayar, akses semua</span>
      </div>
      {!props.participantToken && (
        <p className="mt-3 rounded-2xl bg-[var(--amber-soft)] px-4 py-3 text-sm font-semibold leading-relaxed">
          Nama dan nomor WhatsApp di bawah sekaligus mendaftarkan akun peserta kamu.
        </p>
      )}
      <label htmlFor="order-name" className="mt-5 block text-sm font-bold">
        Nama lengkap
      </label>
      <input
        {...FIELDS.createOrder.name}
        id="order-name"
        value={name}
        disabled={props.participantToken.length > 0}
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
        disabled={props.participantToken.length > 0}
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
        petunjuk pembayaran. Cukup sekali bayar — Akses Semua aktif di akun
        peserta setelah admin mengonfirmasi pembayaranmu.
      </p>
    </ModalShell>
  );
}

// ------------------------------------------------------------------ Exam
function ExamView(props: {
  session: Session;
  onChange: (s: Session) => void;
  onSaveExit: () => void;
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
        resultToken: session.resultToken ?? "",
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
        <div className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3">
          <div className="min-w-[150px] flex-1">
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
            onClick={props.onSaveExit}
            aria-label="Simpan progres dan keluar dari tryout"
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border-2 border-[var(--border)] bg-[var(--surface)] px-4 text-sm font-extrabold"
          >
            <LogOut size={16} /> Simpan &amp; Keluar
          </button>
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
            onClick={props.onSaveExit}
            aria-label="Simpan progres dan keluar, lanjutkan nanti"
            className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full border-2 border-[#1d6ff2] py-3 font-extrabold text-[#1d6ff2]"
          >
            <LogOut size={16} /> Simpan &amp; Keluar (lanjutkan nanti)
          </button>
          <p className="mt-1.5 text-center text-xs font-semibold text-[var(--dim)]">
            Jawaban tersimpan dan bisa dilanjutkan dari Dashboard. Timer terus
            berjalan selama ditinggal, seperti CAT asli.
          </p>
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
  participantToken: string;
  resultToken: string;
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
  const isSkb = result.track === "skb";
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
            {isCpns || isSkb ? (
              <>
                <p className="tnum mt-2 text-6xl font-extrabold">
                  {result.score}
                  <span className="text-2xl font-bold text-blue-300">
                    /{result.maxScore}
                  </span>
                </p>
                <p className="mt-1 text-sm font-semibold text-blue-100">
                  Skor {isSkb ? "SKB" : "SKD"} latihan · {pct}% dari nilai maksimal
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
                    {isSkb && (
                      <button
                        type="button"
                        onClick={() =>
                          props.onGoBelajar(
                            result.packageSlug.replace(/-gratis$/, ""),
                          )
                        }
                        aria-label="Pelajari materi SKB jabatan ini"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--amber-soft)] px-3.5 text-xs font-extrabold"
                      >
                        <BookOpen size={14} /> Materi SKB jabatan ini
                      </button>
                    )}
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

        <div className="mt-4">
          <DownloadResultButton
            attemptId={result.attemptId}
            participantToken={props.participantToken}
            resultToken={props.resultToken}
            label="Unduh Hasil (PDF)"
            ariaLabel={`Unduh hasil ${result.packageTitle} sebagai PDF berisi skor, jawaban, kunci, dan pembahasan`}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1d6ff2] px-4 font-extrabold text-white disabled:opacity-60"
          />
          <p className="mt-2 text-center text-xs font-semibold text-[var(--dim)]">
            PDF berisi skor per subtes, jawabanmu, kunci jawaban, dan
            pembahasan semua soal — simpan sebagai bahan belajar di rumah.
          </p>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById("rincian-jawaban")
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            aria-label={`Lihat rincian jawaban per soal, ${result.review.length} soal lengkap dengan jawabanmu, kunci jawaban, dan pembahasan`}
            className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border-2 border-[#1d6ff2] px-4 font-extrabold text-[#1d6ff2]"
          >
            <ListChecks size={18} /> Lihat Rincian Jawaban per Soal (
            {result.review.length} soal)
          </button>
        </div>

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

        {/* Rincian jawaban per soal */}
        <section id="rincian-jawaban" className="mt-6 scroll-mt-4">
          <h2 className="flex items-center gap-2 text-lg font-extrabold">
            <BookOpenCheck size={20} className="text-[var(--amber)]" />
            Rincian Jawaban per Soal
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            Setiap soal menampilkan jawabanmu, kunci jawaban, skor yang kamu
            dapat dari soal itu, dan pembahasannya — sama lengkapnya dengan
            PDF unduhan hasil. Gunakan filter di bawah untuk fokus ke soal
            yang salah atau kosong.
          </p>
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
              const maxPerQuestion = isCpns || isSkb ? 5 : 1;
              const gained =
                r.userAnswer === null
                  ? 0
                  : r.weights
                    ? (r.weights[r.userAnswer] ?? 0)
                    : isCorrect
                      ? maxPerQuestion
                      : 0;
              const keyLabel = r.weights
                ? "Jawaban berbobot tertinggi"
                : "Kunci jawaban";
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
                        KOSONG · +0 poin
                      </span>
                    ) : r.weights ? (
                      <span
                        className={`tnum inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold ${
                          gained >= 4
                            ? "bg-[var(--green-soft)] text-[var(--green)]"
                            : "bg-[var(--red-soft)] text-[var(--red)]"
                        }`}
                      >
                        BOBOT {gained}/5 · +{gained} poin
                      </span>
                    ) : isCorrect ? (
                      <span className="tnum inline-flex items-center gap-1 rounded-full bg-[var(--green-soft)] px-2.5 py-1 text-xs font-extrabold text-[var(--green)]">
                        <Check size={13} /> BENAR · +{gained} poin
                      </span>
                    ) : (
                      <span className="tnum inline-flex items-center gap-1 rounded-full bg-[var(--red-soft)] px-2.5 py-1 text-xs font-extrabold text-[var(--red)]">
                        <X size={13} /> SALAH · +0 poin
                      </span>
                    )}
                  </div>
                  {r.passage && (
                    <p className="mt-3 rounded-xl bg-[var(--surface-2)] p-3 text-sm leading-relaxed text-[var(--dim)]">
                      {r.passage}
                    </p>
                  )}
                  <p className="mt-3 font-bold leading-relaxed">{r.stem}</p>
                  <dl className="mt-3 grid gap-2 rounded-2xl bg-[var(--surface-2)] p-3.5 text-sm sm:grid-cols-3">
                    <div>
                      <dt className="text-xs font-extrabold uppercase tracking-wide text-[var(--dim)]">
                        Jawabanmu
                      </dt>
                      <dd className="mt-0.5 font-bold leading-relaxed">
                        {r.userAnswer === null
                          ? "Tidak dijawab (kosong)"
                          : `${LETTERS[r.userAnswer]}. ${r.options[r.userAnswer] ?? ""}`}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-extrabold uppercase tracking-wide text-[var(--dim)]">
                        {keyLabel}
                      </dt>
                      <dd className="mt-0.5 font-bold leading-relaxed">
                        {LETTERS[r.correctAnswer]}.{" "}
                        {r.options[r.correctAnswer] ?? ""}
                        {r.weights
                          ? ` (bobot ${r.weights[r.correctAnswer] ?? 5})`
                          : ""}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-extrabold uppercase tracking-wide text-[var(--dim)]">
                        Skor soal ini
                      </dt>
                      <dd className="tnum mt-0.5 font-bold leading-relaxed">
                        +{gained} dari {maxPerQuestion} poin
                      </dd>
                    </div>
                  </dl>
                  <ul className="mt-3 space-y-1.5" aria-label={`Semua pilihan jawaban soal ${r.no}`}>
                    {r.options.map((opt, i) => {
                      const isKey = i === r.correctAnswer;
                      const isMine = i === r.userAnswer;
                      return (
                        <li
                          key={i}
                          className={`flex flex-wrap items-start gap-x-2.5 gap-y-1 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                            isKey
                              ? "bg-[var(--green-soft)]"
                              : isMine
                                ? "bg-[var(--red-soft)]"
                                : "bg-[var(--surface-2)]"
                          }`}
                        >
                          <span className="font-extrabold">{LETTERS[i]}.</span>
                          <span className="min-w-0 flex-1 leading-relaxed">{opt}</span>
                          {r.weights && (
                            <span className="tnum shrink-0 rounded-full bg-[var(--surface)] px-2 py-0.5 text-xs font-extrabold">
                              bobot {r.weights[i]}
                            </span>
                          )}
                          {isKey && (
                            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-[var(--green)]">
                              <CheckCircle2 size={15} />
                              {r.weights ? "bobot tertinggi" : "kunci jawaban"}
                            </span>
                          )}
                          {isMine && (
                            <span
                              className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-extrabold ${
                                isKey
                                  ? "bg-[var(--green-soft)] text-[var(--green)]"
                                  : "bg-[var(--red-soft)] text-[var(--red)]"
                              }`}
                            >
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
                  {(SUBTEST_BELAJAR[r.subtest] ?? []).length > 0 && (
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
  const rankingTrack = props.slug.startsWith("snbt")
    ? "snbt"
    : props.slug.startsWith("skb")
      ? "skb"
      : "cpns";
  const examPkgs = props.packages.filter((p) => p.track === rankingTrack);
  const ranking = useQuery({
    queryKey: ["ranking", props.slug],
    queryFn: () => api.getRanking({ packageSlug: props.slug }),
  });
  const entries = ranking.data?.entries ?? [];
  return (
    <div className="pt-5">
      <h1 className="flex items-center gap-2 text-2xl font-extrabold">
        <Trophy size={26} className="text-[var(--amber)]" /> Ranking{" "}
        {rankingTrack === "cpns" ? "CPNS" : rankingTrack === "skb" ? "SKB" : "SNBT"}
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
                <Avatar name={e.name} photoUrl={e.photoUrl} size={40} />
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
  participantToken: string;
  onOpen: (res: Result, resultToken: string) => void;
  onGoHome: () => void;
}) {
  const [error, setError] = useState("");
  const open = useMutation({
    mutationFn: (h: HistoryEntry) =>
      api.getResult({
        attemptId: h.attemptId,
        participantToken: props.participantToken,
        resultToken: h.resultToken ?? "",
      }),
    onSuccess: (res, h) => props.onOpen(res, h.resultToken ?? ""),
    onError: (e) => setError(e.message),
  });
  return (
    <div className="pt-5">
      <h1 className="flex items-center gap-2 text-2xl font-extrabold">
        <History size={26} className="text-[var(--amber)]" /> Riwayat Tryoutku
      </h1>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Hasil tryout yang pernah kamu kerjakan. Ketuk untuk melihat
        pembahasan lagi, atau unduh PDF-nya sebagai bahan belajar di rumah.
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
            <div
              key={h.attemptId}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-4"
            >
              <button
                type="button"
                disabled={open.isPending}
                onClick={() => open.mutate(h)}
                aria-label={`Lihat hasil ${h.packageTitle} skor ${h.score}`}
                className="flex w-full items-center gap-3 text-left disabled:opacity-60"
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
                  {(h.track === "cpns" || h.track === "skb") && (
                    <span className="text-sm font-semibold text-[var(--dim)]">
                      /{h.maxScore}
                    </span>
                  )}
                </span>
                <ChevronRight size={18} className="shrink-0 text-[var(--dim)]" />
              </button>
              <div className="mt-3">
                <DownloadResultButton
                  attemptId={h.attemptId}
                  participantToken={props.participantToken}
                  resultToken={h.resultToken}
                  label="Unduh Hasil (PDF)"
                  ariaLabel={`Unduh hasil ${h.packageTitle} sebagai PDF`}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[var(--surface-2)] px-4 text-sm font-extrabold text-[#1d6ff2] disabled:opacity-60"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Belajar
type BelajarData = ApiResponse<typeof api, "getBelajar">;
type BelajarPage = BelajarData["pages"][number];

function MateriPdfCard(props: {
  materiPdf: BelajarData["materiPdf"];
  codes: string[];
  participantToken: string;
}) {
  const [error, setError] = useState("");
  const download = useMutation({
    mutationFn: () =>
      api.downloadMateriPdf({
        codes: props.codes,
        participantToken: props.participantToken,
      }),
    onSuccess: (res) => {
      setError("");
      savePdfDownload(res.filename, res.dataBase64);
    },
    onError: (e) => setError(e.message),
  });
  return (
    <section className="mt-4 rounded-3xl border border-blue-300 bg-[var(--amber-soft)] p-5">
      <h2 className="flex items-center gap-2 font-extrabold">
        <FileText size={19} className="text-[#1d6ff2]" /> {props.materiPdf.title}
      </h2>
      <p className="mt-1 text-sm leading-relaxed">{props.materiPdf.description}</p>
      {props.materiPdf.available ? (
        <button
          type="button"
          disabled={download.isPending}
          onClick={() => download.mutate()}
          aria-label="Unduh Materi Lengkap PDF 30 halaman"
          className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#1d6ff2] px-4 text-sm font-extrabold text-white disabled:opacity-60"
        >
          <Download size={16} />
          {download.isPending ? "Menyiapkan PDF…" : "Unduh Materi Lengkap (PDF)"}
        </button>
      ) : (
        <p className="mt-3 flex items-start gap-2 text-sm font-semibold leading-relaxed">
          <Lock size={16} className="mt-0.5 shrink-0 text-[var(--amber)]" />
          <span>
            PDF materi lengkap khusus peserta Akses Semua, sama seperti materi
            mendalam dan video pembelajaran.
          </span>
        </p>
      )}
      {error && (
        <p className="mt-2 text-sm font-semibold text-[var(--red)]">{error}</p>
      )}
    </section>
  );
}

function BelajarView(props: {
  track: "cpns" | "snbt";
  codes: string[];
  participantToken: string;
  unlocked: Set<string>;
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
    queryKey: ["belajar", props.codes.join(","), props.participantToken],
    queryFn: () =>
      api.getBelajar({ codes: props.codes, participantToken: props.participantToken }),
  });
  const page =
    belajar.data?.pages.find(
      (p) => p.id === pageId && (p.track === props.track || p.track === "umum"),
    ) ?? null;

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
        materiPdf={data.materiPdf}
        codes={props.codes}
        participantToken={props.participantToken}
        unlocked={props.unlocked}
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

  const trackLabel = props.track === "cpns" ? "CPNS" : "SNBT";
  const trackPages = data.pages.filter((p) => p.track === props.track);
  const groups: { label: string; pages: BelajarPage[] }[] = [
    {
      label: props.track === "cpns" ? "Belajar CPNS · SKD" : "Belajar SNBT · UTBK",
      pages: trackPages,
    },
    ...(props.track === "cpns"
      ? [{ label: "Sumber Resmi", pages: data.pages.filter((p) => p.track === "umum") }]
      : []),
  ];
  return (
    <div className="pt-5">
      <h1 className="flex items-center gap-2 text-2xl font-extrabold">
        <BookOpen size={26} className="text-[var(--amber)]" /> Belajar {trackLabel}
      </h1>
      <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
        Materi mendalam per subtes sesuai kisi-kisi resmi, tersinkron dengan
        soal tryout-nya, lengkap dengan checklist topik dan{" "}
        {trackPages.reduce((n, p) => n + p.videoCount, 0)} video pembelajaran.
        {data.member
          ? ` Akses Semua kamu aktif — materi dan video ${trackLabel} terbuka.`
          : " Daftar topik bisa dilihat semua orang; materi lengkap dan video terbuka dengan Akses Semua sekali bayar."}
      </p>
      <MateriPdfCard
        materiPdf={data.materiPdf}
        codes={props.codes}
        participantToken={props.participantToken}
      />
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
                  {p.id === "strategi-lolos" ? (
                    <Target size={20} className="text-[#1d6ff2]" />
                  ) : p.id === "sumber-resmi" ? (
                    <ExternalLink size={20} className="text-[#1d6ff2]" />
                  ) : (
                    subtestIcon(p.title.split(" ")[0] ?? "")
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-extrabold leading-snug">{p.title}</span>
                  <span className="mt-0.5 block text-xs font-semibold text-[var(--dim)]">
                    {p.info.map((i) => i.value).slice(0, 2).join(" · ")} ·{" "}
                    {p.topics.length} topik
                    {p.sectionCount > 0
                      ? ` · ${p.sectionCount} bagian materi`
                      : ""}
                    {p.exampleCount > 0
                      ? ` · ${p.exampleCount} contoh soal`
                      : ""}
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
        {props.track === "cpns"
          ? "Kisi-kisi CPNS mengacu KepmenPANRB No. 674 Tahun 2026 (SKD 110 soal, 100 menit)."
          : "Kisi-kisi SNBT mengacu framework resmi SNPMB (7 subtes, 160 soal, 195 menit)."}{" "}
        Video YouTube berasal dari channel masing-masing pembuatnya; video
        AI/animasi adalah buatan Tryout Lulus khusus peserta Akses Semua.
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
  const accessPkg = props.packages.find((p) => p.slug === "akses-semua");
  return (
    <section className="mt-4 rounded-3xl border border-blue-300 bg-[var(--amber-soft)] p-5">
      <h2 className="flex items-center gap-2 font-extrabold">
        <Lock size={18} /> Materi lengkap &amp; video Akses Semua
      </h2>
      <p className="mt-1 text-sm leading-relaxed">
        Cukup sekali bayar Akses Semua untuk membuka semua materi, checklist
        kemajuan belajar, dan video pembelajaran.
      </p>
      {accessPkg && (
        <button
          type="button"
          onClick={() => props.onOrder(accessPkg)}
          aria-label={`Buka Akses Semua ${rupiah(accessPkg.price)} sekali bayar untuk membuka menu Belajar`}
          className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#1d6ff2] px-4 text-sm font-extrabold text-white"
        >
          <Wallet size={16} /> Akses Semua · {rupiah(accessPkg.price)} sekali bayar
        </button>
      )}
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

/**
 * Klip video AI/animasi tidak lagi aset publik: berkasnya diambil dari
 * server (aksi getAiVideoClip) yang memeriksa keanggotaan Akses Semua,
 * lalu diputar dari blob URL di perangkat peserta. Klip yang sudah
 * diambil disimpan di memori selama halaman terbuka.
 */
const aiClipUrlCache = new Map<string, Promise<string>>();

function loadAiClipUrl(
  key: string,
  codes: string[],
  participantToken: string,
): Promise<string> {
  const cached = aiClipUrlCache.get(key);
  if (cached) return cached;
  const promise = api
    .getAiVideoClip({ key, codes, participantToken })
    .then((res) => {
      const binary = atob(res.dataBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i += 1) {
        bytes[i] = binary.charCodeAt(i);
      }
      return URL.createObjectURL(new Blob([bytes], { type: res.mimeType }));
    })
    .catch((e: unknown) => {
      aiClipUrlCache.delete(key);
      throw e;
    });
  aiClipUrlCache.set(key, promise);
  return promise;
}

function AiVideoSection(props: {
  aiVideo: NonNullable<BelajarPage["aiVideo"]>;
  codes: string[];
  participantToken: string;
}) {
  const { aiVideo } = props;
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const [loaded, setLoaded] = useState<{ key: string; url: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const clip = aiVideo.clips[active];

  const playClip = (idx: number) => {
    const target = aiVideo.clips[idx];
    if (!target) return;
    setActive(idx);
    setStarted(true);
    setError("");
    setLoading(true);
    loadAiClipUrl(target.key, props.codes, props.participantToken)
      .then((url) => {
        setLoaded({ key: target.key, url });
        setLoading(false);
      })
      .catch((e: unknown) => {
        setLoading(false);
        setError(
          e instanceof Error
            ? e.message
            : "Video gagal dimuat. Periksa koneksimu lalu coba lagi.",
        );
      });
  };

  return (
    <section className="mt-5">
      <h2 className="flex items-center gap-2 text-lg font-extrabold">
        <Sparkles size={20} className="text-[var(--amber)]" /> {aiVideo.sectionTitle}
      </h2>
      <article className="mt-3 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft">
        <div className="p-4 pb-3">
          <h3 className="font-extrabold leading-snug">{aiVideo.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
            {aiVideo.description}
          </p>
        </div>
        {aiVideo.clips.length === 0 ? (
          <p className="mx-4 mb-4 flex items-start gap-2 rounded-xl bg-[var(--amber-soft)] px-3.5 py-3 text-sm font-semibold leading-relaxed">
            <Lock size={16} className="mt-0.5 shrink-0 text-[var(--amber)]" />
            <span>
              Video ini khusus peserta Akses Semua. Aktifkan akses di bawah
              untuk memutar Klip 1–6.
            </span>
          </p>
        ) : (
          <>
            <div className="mx-auto w-full max-w-[340px] px-4">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-black">
                {loaded && clip && loaded.key === clip.key ? (
                  <video
                    key={clip.key}
                    src={loaded.url}
                    controls
                    playsInline
                    autoPlay={started}
                    aria-label={`${aiVideo.title} — ${clip.label}`}
                    onPlay={() => setStarted(true)}
                    onEnded={() => {
                      if (active < aiVideo.clips.length - 1) {
                        playClip(active + 1);
                      } else {
                        setStarted(false);
                      }
                    }}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <button
                    type="button"
                    disabled={loading}
                    onClick={() => playClip(active)}
                    aria-label={`Putar ${clip?.label ?? "Klip 1"} ${aiVideo.title}`}
                    className="flex h-full w-full flex-col items-center justify-center gap-3 px-6 text-center text-white disabled:opacity-80"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent)]">
                      <Play size={30} />
                    </span>
                    <span className="text-sm font-extrabold">
                      {loading
                        ? "Memuat video…"
                        : `Putar ${clip?.label ?? "Klip 1"}`}
                    </span>
                    {!loading && (
                      <span className="text-xs font-semibold text-white/70">
                        Video dimuat dari server khusus peserta Akses Semua
                      </span>
                    )}
                  </button>
                )}
                {loading && loaded && (
                  <p className="absolute inset-x-0 bottom-0 bg-black/70 px-3 py-2 text-center text-xs font-extrabold text-white">
                    Memuat {clip?.label}…
                  </p>
                )}
              </div>
            </div>
            {error && (
              <p className="mx-4 mt-3 rounded-xl bg-[var(--red-soft)] px-3.5 py-3 text-sm font-semibold leading-relaxed text-[var(--red)]">
                {error}{" "}
                <button
                  type="button"
                  onClick={() => playClip(active)}
                  className="font-extrabold underline"
                >
                  Coba lagi
                </button>
              </p>
            )}
            <div
              className="flex flex-wrap justify-center gap-2 p-4"
              role="group"
              aria-label={`Pilih klip ${aiVideo.title}`}
            >
              {aiVideo.clips.map((c, idx) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => playClip(idx)}
                  aria-label={`Putar ${c.label} ${aiVideo.title}`}
                  aria-pressed={idx === active}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-extrabold ${
                    idx === active
                      ? "bg-[var(--accent)] text-[var(--on-accent)]"
                      : "bg-[var(--surface-2)]"
                  }`}
                >
                  <Play size={14} /> {c.label}
                </button>
              ))}
            </div>
            <p className="px-4 pb-4 text-center text-xs font-semibold text-[var(--dim)]">
              {clip ? `${clip.label} dari ${aiVideo.clips.length}` : ""} · klip
              berikutnya diputar otomatis
            </p>
          </>
        )}
      </article>
    </section>
  );
}

/** Contoh soal materi: peserta menjawab dulu, pembahasan muncul setelahnya. */
function ContohSoalBelajar(props: {
  example: BelajarPage["sections"][number]["examples"][number];
  index: number;
}) {
  const { example } = props;
  const [picked, setPicked] = useState<number | null>(null);
  const answered = picked !== null;
  const isCorrect = picked === example.answerIndex;
  return (
    <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface-2)] p-4">
      <p className="flex items-center gap-2 text-sm font-extrabold">
        <Pencil size={15} className="shrink-0 text-[#1d6ff2]" />
        Contoh soal {props.index + 1} — coba jawab dulu
      </p>
      <p className="mt-2 text-sm font-bold leading-relaxed">{example.question}</p>
      <div className="mt-3 space-y-1.5" role="group" aria-label={`Pilihan jawaban contoh soal ${props.index + 1}`}>
        {example.options.map((opt, i) => {
          const isKey = i === example.answerIndex;
          const isMine = i === picked;
          return (
            <button
              key={i}
              type="button"
              disabled={answered}
              onClick={() => setPicked(i)}
              aria-pressed={isMine}
              aria-label={`Jawab ${LETTERS[i]}: ${opt}`}
              className={`flex min-h-11 w-full items-start gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold ${
                answered && isKey
                  ? "bg-[var(--green-soft)]"
                  : answered && isMine
                    ? "bg-[var(--red-soft)]"
                    : "bg-[var(--surface)]"
              } ${answered ? "" : "hover:outline hover:outline-2 hover:outline-[#1d6ff2]"}`}
            >
              <span className="font-extrabold">{LETTERS[i]}.</span>
              <span className="flex-1 leading-relaxed">{opt}</span>
              {answered && isKey && (
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-[var(--green)]">
                  <CheckCircle2 size={15} /> kunci jawaban
                </span>
              )}
              {answered && isMine && !isKey && (
                <span className="shrink-0 text-xs font-extrabold text-[var(--red)]">
                  jawabanmu
                </span>
              )}
            </button>
          );
        })}
      </div>
      {answered ? (
        <div className="mt-3 rounded-xl bg-[var(--amber-soft)] px-3.5 py-3 text-sm leading-relaxed">
          <p className="font-extrabold">
            {isCorrect ? "Benar! " : `Belum tepat — kunci jawabannya ${LETTERS[example.answerIndex]}. `}
            Pembahasan langkah demi langkah:
          </p>
          <p className="mt-1">{example.explanation}</p>
          <button
            type="button"
            onClick={() => setPicked(null)}
            aria-label={`Coba lagi contoh soal ${props.index + 1}`}
            className="mt-3 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--surface)] px-3.5 text-xs font-extrabold"
          >
            <RotateCcw size={13} /> Coba lagi
          </button>
        </div>
      ) : (
        <p className="mt-2 text-xs font-semibold text-[var(--dim)]">
          Ketuk jawabanmu untuk melihat kunci dan pembahasannya.
        </p>
      )}
    </div>
  );
}

function BelajarDetail(props: {
  page: BelajarPage;
  member: boolean;
  materiPdf: BelajarData["materiPdf"];
  codes: string[];
  participantToken: string;
  unlocked: Set<string>;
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

      <MateriPdfCard
        materiPdf={props.materiPdf}
        codes={props.codes}
        participantToken={props.participantToken}
      />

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
                    onClick={() => {
                      if (!pkg.isFree && !props.unlocked.has(pkg.slug)) {
                        const accessPkg = props.packages.find((x) => x.slug === "akses-semua");
                        if (accessPkg) props.onOrder(accessPkg);
                        return;
                      }
                      props.onStart(pkg);
                    }}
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
            <span className="tnum text-sm font-bold text-[var(--dim)]">
              {page.sectionCount} bagian
              {page.exampleCount > 0 ? ` · ${page.exampleCount} contoh soal` : ""}
            </span>
          </h2>
          {page.sections.map((sec, secIdx) => (
            <article
              key={sec.heading}
              className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-5"
            >
              <p className="tnum text-xs font-extrabold uppercase tracking-wide text-[var(--dim)]">
                Bagian {secIdx + 1} dari {page.sections.length}
              </p>
              <h3 className="mt-1 font-extrabold leading-snug">{sec.heading}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">{sec.body}</p>
              <ul className="mt-3 space-y-1.5 text-sm leading-relaxed">
                {sec.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--green)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {sec.traps.length > 0 && (
                <div className="mt-4 rounded-2xl bg-[var(--red-soft)] p-4">
                  <h4 className="flex items-center gap-2 text-sm font-extrabold">
                    <Flag size={15} className="shrink-0 text-[var(--red)]" /> Jebakan umum
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed">
                    {sec.traps.map((trap) => (
                      <li key={trap} className="flex gap-2">
                        <XCircle size={15} className="mt-0.5 shrink-0 text-[var(--red)]" />
                        <span>{trap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {sec.examples.map((example, exIdx) => (
                <ContohSoalBelajar
                  key={example.question}
                  example={example}
                  index={exIdx}
                />
              ))}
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
            Checklist kemajuan belajar aktif untuk peserta Akses Semua.
          </p>
        )}
      </section>

      {page.aiVideo && (
        <AiVideoSection
          key={page.id}
          aiVideo={page.aiVideo}
          codes={props.codes}
          participantToken={props.participantToken}
        />
      )}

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

      {!open && page.sectionCount > 0 && (
        <section className="mt-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-5">
          <h2 className="flex items-center gap-2 font-extrabold">
            <BookOpenCheck size={19} className="text-[var(--amber)]" /> Materi mendalam
            khusus Akses Semua
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--dim)]">
            Halaman ini berisi {page.sectionCount} bagian materi mendalam
            {page.exampleCount > 0
              ? `, ${page.exampleCount} contoh soal dengan pembahasan langkah demi langkah, jebakan umum,`
              : ""}{" "}
            dan strategi mengerjakan. Aktifkan Akses Semua untuk membukanya.
          </p>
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

// ------------------------------------------------------------------- SNBT

// ---------------------------------------------------------------- SKB
const SKB_JOBS: {
  pageId: string;
  bidang: string;
  jabatan: string;
  formasi: string;
  metode: string;
  freeSlug: string;
  fullSlug: string;
  note?: string;
}[] = [
  {
    pageId: "skb-polhut",
    bidang: "Kehutanan",
    jabatan: "Polisi Kehutanan Ahli Pertama",
    formasi: "60.000 formasi (SLTA 21.000 · D-III 18.000 · S-1 21.000)",
    metode: "Materi pokok B/5457/2024 no. 393: pengendalian kebakaran hutan, sosialisasi, tindak pidana kehutanan, peraturan, yustisi, dan perlindungan hutan.",
    freeSlug: "skb-polhut-gratis",
    fullSlug: "skb-polhut",
  },
  {
    pageId: "skb-polhut-pemula",
    bidang: "Kehutanan",
    jabatan: "Polisi Kehutanan Pemula",
    formasi: "Bagian dari 60.000 formasi Polisi Kehutanan (SLTA 21.000 · D-III 18.000 · S-1 21.000)",
    metode: "Materi pokok B/5457/2024 no. 394: UU 20/2023 ASN, UU 41/1999 Kehutanan, UU 5/1990 Konservasi, UU 18/2013, Permenhut P.75/Menhut-II/2014, PP 23/2021, Perkapolri 9/2021.",
    freeSlug: "skb-polhut-pemula-gratis",
    fullSlug: "skb-polhut-pemula",
  },
  {
    pageId: "skb-polhut-terampil",
    bidang: "Kehutanan",
    jabatan: "Polisi Kehutanan Terampil",
    formasi: "Bagian dari 60.000 formasi Polisi Kehutanan (SLTA 21.000 · D-III 18.000 · S-1 21.000)",
    metode: "Materi pokok B/5457/2024 no. 395: wawasan kehutanan, operasi fungsional pengamanan hutan dan peredaran hasil hutan, kesamaptaan, penanganan kebakaran hutan, penjagaan, patroli, keterampilan teknis.",
    freeSlug: "skb-polhut-terampil-gratis",
    fullSlug: "skb-polhut-terampil",
  },
  {
    pageId: "skb-manggala-agni",
    bidang: "Kehutanan",
    jabatan: "Manggala Agni Terampil",
    formasi: "5.465 formasi Manggala Agni",
    metode: "Materi pokok B/5457/2024 no. 144: regulasi dan wawasan pengendalian kebakaran hutan dan lahan, pendampingan pencegahan, deteksi dini, groundcheck hotspot, pemadaman darat dan udara, evakuasi, inventarisasi bekas karhutla.",
    freeSlug: "skb-manggala-agni-gratis",
    fullSlug: "skb-manggala-agni",
  },
  {
    pageId: "skb-peh",
    bidang: "Kehutanan",
    jabatan: "Pengendali Ekosistem Hutan (PEH) Ahli Pertama",
    formasi: "1.136 formasi Pengendali Ekosistem Hutan",
    metode: "Materi pokok B/5457/2024 no. 316: konservasi sumber daya hutan dan ekosistem, tata hutan dan rencana pengelolaan, perlindungan lingkungan hidup, pengendalian perubahan iklim, kawasan suaka dan pelestarian alam.",
    freeSlug: "skb-peh-gratis",
    fullSlug: "skb-peh",
  },
  {
    pageId: "skb-penyuluh-kehutanan",
    bidang: "Kehutanan",
    jabatan: "Penyuluh Kehutanan Ahli Pertama",
    formasi: "1.147 formasi Penyuluh Kehutanan",
    metode: "Materi pokok B/5457/2024 no. 362: perencanaan penyuluhan, penyebarluasan informasi, pendampingan pemberdayaan sasaran, pengembangan sistem penyuluhan, pemantauan evaluasi dan pelaporan.",
    freeSlug: "skb-penyuluh-kehutanan-gratis",
    fullSlug: "skb-penyuluh-kehutanan",
  },
  {
    pageId: "skb-perawat",
    bidang: "Kesehatan",
    jabatan: "Perawat Ahli Pertama",
    formasi: "352 kursi rincian (Kemenimipas 173 · Kemenkes 85 · Polri 43 · Kejaksaan 40 · Kemenhut 5 · MA 5 · BIN 1) — angka rincian, ada selisih dengan headline sumber lain",
    metode: "Kemenkes CAT 100% (tenaga kesehatan) · Kemenimipas CAT 70% + tes kesehatan 20% menggugurkan + wawancara 10% · Kejaksaan CAT 50% + praktik kerja 40% + wawancara 10%.",
    freeSlug: "skb-perawat-gratis",
    fullSlug: "skb-perawat",
  },
  {
    pageId: "skb-apoteker",
    bidang: "Kesehatan",
    jabatan: "Apoteker Ahli Pertama",
    formasi: "201 kursi di 7 instansi (Kemenimipas 130 · Polri 35 · Kejaksaan 26 · Kemenhut 3 · Kemenkes 3 · Kementan 3 · Kemenkop 1) · syarat Profesi Apoteker + STR aktif, usia 18–35",
    metode: "Materi pokok B/5457/2024: regulasi kefarmasian, standar pelayanan RS/Puskesmas, pengelolaan, farmasi klinik, farmasi khusus, farmakoekonomi.",
    freeSlug: "skb-apoteker-gratis",
    fullSlug: "skb-apoteker",
    note: "Jumlah soal SKB farmasi (80 atau 100) belum terverifikasi resmi. Paket ini dibangun 100 soal; jumlahnya akan disesuaikan bila sudah terkonfirmasi resmi (dapat diubah admin).",
  },
  {
    pageId: "skb-dokter",
    bidang: "Kesehatan",
    jabatan: "Dokter Ahli Pertama",
    formasi: "Dokter umum 4.325 formasi di Kemenkes",
    metode: "Kemenkes tenaga medis: CAT BKN 65% + portofolio 25% + wawancara 10%. Materi pokok B/5457/2024 no. 70: SKDI, UU 17/2023, keselamatan pasien, panduan praktik klinis FKTP, TB, triple eliminasi, rekam medis, rahasia kedokteran.",
    freeSlug: "skb-dokter-gratis",
    fullSlug: "skb-dokter",
  },
  {
    pageId: "skb-dokter-gigi",
    bidang: "Kesehatan",
    jabatan: "Dokter Gigi Ahli Pertama",
    formasi: "Ada selisih angka antar sumber: rincian KartASN 4.349, fungsional.id 4.332, laporan formasi 4.161 di Kemenkes — bukan satu angka final",
    metode: "Kemenkes tenaga medis: CAT BKN 65% + portofolio 25% + wawancara 10%. Materi pokok B/5457/2024: UU Kesehatan dan JKN, SDGs, SKN Perpres 72/2012, Permenkes 19/2024 Puskesmas (menggantikan 43/2019), GERMAS, penyakit gigi dan mulut.",
    freeSlug: "skb-dokter-gigi-gratis",
    fullSlug: "skb-dokter-gigi",
    note: "Angka formasi Dokter Gigi berbeda antar sumber (4.349 vs 4.332 vs 4.161 Kemenkes). Cek daftar formasi resmi SSCASN untuk angka terbaru.",
  },
  {
    pageId: "skb-perawat-terampil",
    bidang: "Kesehatan",
    jabatan: "Perawat Terampil",
    formasi: "Perawat keseluruhan 352 kursi rincian (Kemenimipas 173 · Kemenkes 85 · Polri 43 · Kejaksaan 40 · Kemenhut 5 · MA 5 · BIN 1) — ada selisih dengan headline 390 kursi di sumber yang sama",
    metode: "Kemenkes CAT 100% (tenaga kesehatan) · Kemenimipas CAT 70% + tes kesehatan 20% menggugurkan + wawancara 10% · Kejaksaan CAT 50% + praktik kerja 40% + wawancara 10%.",
    freeSlug: "skb-perawat-terampil-gratis",
    fullSlug: "skb-perawat-terampil",
    note: "Angka formasi Perawat berbeda antar bagian sumber yang sama (rincian 352 vs headline 390). Cek daftar formasi resmi SSCASN untuk angka terbaru.",
  },
  {
    pageId: "skb-bidan",
    bidang: "Kesehatan",
    jabatan: "Bidan Terampil",
    formasi: "35 kursi rincian (Kemenimipas 30 · Kemenhut 2 · Kemenkes 2 · Polri 1) — ada selisih dengan headline 38 kursi di sumber yang sama",
    metode: "Kemenkes CAT 100% (tenaga kesehatan). Materi pokok B/5457/2024: etik legal keselamatan pasien, asuhan dasar kebidanan, kesehatan ibu, anak, reproduksi dan KB, KIE konseling, pengelolaan pelayanan kebidanan.",
    freeSlug: "skb-bidan-gratis",
    fullSlug: "skb-bidan",
    note: "Angka formasi Bidan berbeda antar bagian sumber yang sama (rincian 35 vs headline 38). Cek daftar formasi resmi SSCASN untuk angka terbaru.",
  },
  {
    pageId: "skb-radiografer",
    bidang: "Kesehatan",
    jabatan: "Radiografer Ahli Pertama",
    formasi: "1.329 formasi (sumber lain menyebut 1.331–1.333, selisih kecil)",
    metode: "Kemenkes CAT 100% (tenaga kesehatan). Materi pokok B/5457/2024: standar kompetensi dan kode etik, SKKNI 237/2020, proteksi radiasi, QA QC, pemeriksaan radiografi dan CT scan.",
    freeSlug: "skb-radiografer-gratis",
    fullSlug: "skb-radiografer",
  },
  {
    pageId: "skb-asisten-apoteker",
    bidang: "Kesehatan",
    jabatan: "Asisten Apoteker Terampil",
    formasi: "72 kursi di 6 instansi (Kemenimipas 42 · Kejaksaan 22 · Kemenhut 3 · Kemenkes 2 · Kemendikdasmen 2 · Kemlu 1) · syarat D-III Farmasi + STR aktif",
    metode: "Materi pokok B/5457/2024 no. 40: produksi sediaan farmasi CPOB/CPKB, rencana praktik kefarmasian, pelayanan farmasi klinik, informasi obat dan alkes, pengelolaan sediaan farmasi, alkes, dan BMHP.",
    freeSlug: "skb-asisten-apoteker-gratis",
    fullSlug: "skb-asisten-apoteker",
    note: "Jumlah soal SKB farmasi (80 atau 100) belum terverifikasi resmi. Paket ini dibangun 100 soal; jumlahnya akan disesuaikan bila sudah terkonfirmasi resmi (dapat diubah admin).",
  },
  {
    pageId: "skb-pranata-lab",
    bidang: "Kesehatan",
    jabatan: "Pranata Laboratorium Kesehatan Ahli Pertama",
    formasi: "Bagian dari 13.362 formasi tenaga kesehatan — rincian per jabatan lihat daftar formasi SSCASN",
    metode: "Kemenkes CAT 100% (tenaga kesehatan). Materi pokok B/5457/2024 no. 407: spesimen, IQC dan quality management laboratorium, darah lengkap dan hemostasis, urinalisis dan kimia darah, imunologi, mikroskopik, sito-histoteknologi, diagnostik molekuler.",
    freeSlug: "skb-pranata-lab-gratis",
    fullSlug: "skb-pranata-lab",
  },
  {
    pageId: "skb-penata-anestesi",
    bidang: "Kesehatan",
    jabatan: "Penata Anestesi Ahli Pertama",
    formasi: "Bagian dari 13.362 formasi tenaga kesehatan — rincian per jabatan lihat daftar formasi SSCASN",
    metode: "Kemenkes CAT 100% (tenaga kesehatan). Materi pokok B/5457/2024 no. 201: etik legal keselamatan pasien, komunikasi efektif, biomedik anestesiologi instrumentasi, asuhan pra-intra-pasca anestesi, obat gas mesin peralatan, kegawatdaruratan dan bencana.",
    freeSlug: "skb-penata-anestesi-gratis",
    fullSlug: "skb-penata-anestesi",
  },
  {
    pageId: "skb-teknisi-elektromedis",
    bidang: "Kesehatan",
    jabatan: "Teknisi Elektromedis Ahli Pertama",
    formasi: "Bagian dari 13.362 formasi tenaga kesehatan — rincian per jabatan lihat daftar formasi SSCASN",
    metode: "Kemenkes CAT 100% (tenaga kesehatan). Materi pokok B/5457/2024 no. 434: regulasi pengelolaan alat elektromedik, kalibrasi dan pemeliharaan alat kesehatan, perbaikan, pengujian/kalibrasi, pengkajian teknis, instalasi alat dan alat ukur standar.",
    freeSlug: "skb-teknisi-elektromedis-gratis",
    fullSlug: "skb-teknisi-elektromedis",
  },
  {
    pageId: "skb-dosen",
    bidang: "Pendidikan",
    jabatan: "Dosen Asisten Ahli",
    formasi: "Kemendiktisaintek 6.565 · Kemenag 5.132",
    metode: "Kemendiktisaintek CAT 80% + wawancara daring 10% + microteaching 10% (menggugurkan, passing grade 12,5) · Kemenag CAT 50% + praktik & sikap kerja moderasi beragama 40% + wawancara moderasi beragama 10%.",
    freeSlug: "skb-dosen-gratis",
    fullSlug: "skb-dosen",
  },
  {
    pageId: "skb-guru",
    bidang: "Pendidikan",
    jabatan: "Guru Ahli Pertama",
    formasi: "3.621 formasi (Kemendikdasmen 3.187, wajib sertifikat pendidik · SMA Unggul Garuda Baru 434)",
    metode: "Metode SKB Kemendikdasmen menurut sumber sekunder: CAT BKN + praktik mengajar + tes kemampuan bahasa Inggris. Materi pokok B/5457/2024 no. 92: teori belajar Ausubel/Gagne/Piaget, Taksonomi Bloom, diferensiasi, asesmen kelas, kode etik guru.",
    freeSlug: "skb-guru-gratis",
    fullSlug: "skb-guru",
    note: "Metode SKB Guru Kemendikdasmen (CAT + praktik mengajar + tes bahasa Inggris) bersumber sekunder — cek pengumuman resmi Kemendikdasmen untuk kepastiannya.",
  },
  {
    pageId: "skb-jaksa",
    bidang: "Hukum",
    jabatan: "Jaksa Ahli Pertama",
    formasi: "600 formasi di Kejaksaan",
    metode: "Metode SKB Kejaksaan menurut sumber sekunder yang mengutip pengumuman Kejaksaan: CAT 50% + praktik kerja 40% (simulasi analisis berkas perkara) + wawancara 10%; tes kesehatan menggugurkan. Materi pokok B/5457/2024 no. 103: pidana, acara pidana, pidana khusus, litigasi, perdata, TUN, HKI, agraria.",
    freeSlug: "skb-jaksa-gratis",
    fullSlug: "skb-jaksa",
    note: "Metode dan syarat Jaksa (usia maks 24 tahun, belum menikah, IPK min 3,00, tinggi badan, sertifikat bahasa Inggris) bersumber sekunder — cek pengumuman resmi Kejaksaan untuk kepastiannya.",
  },
  {
    pageId: "skb-analis-hukum",
    bidang: "Hukum",
    jabatan: "Analis Hukum Ahli Pertama",
    formasi: "Bagian dari 19.016 formasi bidang Hukum, HAM, peradilan & pemasyarakatan — rincian per jabatan lihat daftar formasi SSCASN",
    metode: "Materi pokok B/5457/2024 no. 7: analisis dan evaluasi peraturan, penyelesaian permasalahan hukum, dokumen perjanjian, informasi hukum, pelayanan hukum dan perizinan, advokasi litigasi dan nonlitigasi.",
    freeSlug: "skb-analis-hukum-gratis",
    fullSlug: "skb-analis-hukum",
  },
  {
    pageId: "skb-pemeriksa-keimigrasian",
    bidang: "Hukum",
    jabatan: "Pemeriksa Keimigrasian Pemula",
    formasi: "869 formasi (SLTA) di Kemenimipas",
    metode: "Metode SKB Kemenimipas menurut sumber sekunder yang mengutip pengumuman Kemenimipas: CAT substansi jabatan 50% + kesamaptaan 30% (menggugurkan) + kesehatan 10% (menggugurkan) + wawancara 10%. Materi pokok B/5457/2024 no. 197: peraturan keimigrasian, intelijen, izin tinggal, lalu lintas, pengawasan-penindakan, SIMKIM.",
    freeSlug: "skb-pemeriksa-keimigrasian-gratis",
    fullSlug: "skb-pemeriksa-keimigrasian",
    note: "Metode SKB Kemenimipas bersumber sekunder — cek pengumuman resmi Kemenimipas untuk kepastiannya.",
  },  {
    pageId: "skb-auditor",
    bidang: "Keuangan",
    jabatan: "Auditor Ahli Pertama",
    formasi: "1.749 formasi di 12 instansi (BPKP 1.500 dari total BPKP 2.007)",
    metode: "Metode SKB BPKP menurut sumber sekunder yang mengutip pengumuman BPKP: CAT BKN 50% + psikotes 40% (menggugurkan, skor minimum 61) + wawancara 10%. Materi pokok B/5457/2024 no. 60: standar audit, kode etik, assurance/consulting, audit universe, governance-risk-control, fraud, KKA.",
    freeSlug: "skb-auditor-gratis",
    fullSlug: "skb-auditor",
    note: "Metode SKB BPKP bersumber sekunder — cek pengumuman resmi BPKP untuk kepastiannya.",
  },
  {
    pageId: "skb-analis-anggaran",
    bidang: "Keuangan",
    jabatan: "Analis Anggaran Ahli Pertama",
    formasi: "Bagian dari 2.867 formasi penerimaan & pengawasan keuangan — rincian per jabatan lihat daftar formasi SSCASN",
    metode: "Materi pokok B/5457/2024 no. 5: UU 17/2003 Keuangan Negara, Nota Keuangan dan UU APBN, UU 1/2022 HKPD, UU 9/2018 PNBP, PP 6/2023 penyusunan rencana kerja dan anggaran.",
    freeSlug: "skb-analis-anggaran-gratis",
    fullSlug: "skb-analis-anggaran",
  },
  {
    pageId: "skb-pemeriksa-bpk",
    bidang: "Keuangan",
    jabatan: "Pemeriksa Ahli Pertama (BPK)",
    formasi: "BPK total 952 formasi",
    metode: "Metode SKB BPK menurut sumber sekunder: CAT kemampuan umum dan khusus, psikologi lanjutan, tes psikiatri, wawancara pengguna. Materi pokok B/5457/2024 no. 194: proses bisnis pemerintah, SPI, pengelolaan keuangan negara/daerah, SPKN, advokasi, pelaporan, auditing data.",
    freeSlug: "skb-pemeriksa-bpk-gratis",
    fullSlug: "skb-pemeriksa-bpk",
    note: "Metode SKB BPK bersumber sekunder dan belum terverifikasi dari pengumuman BPK langsung — cek pengumuman resmi BPK untuk kepastiannya.",
  },
  {
    pageId: "skb-analis-keuangan",
    bidang: "Keuangan",
    jabatan: "Analis Keuangan Pusat dan Daerah Ahli Pertama",
    formasi: "Bagian dari 2.867 formasi penerimaan & pengawasan keuangan — rincian per jabatan lihat daftar formasi SSCASN",
    metode: "Materi pokok B/5457/2024 no. 15: pengantar akuntansi pemerintah, statistik, dan ilmu ekonomi; pengelolaan keuangan negara/daerah, desentralisasi fiskal, hukum administrasi keuangan negara.",
    freeSlug: "skb-analis-keuangan-gratis",
    fullSlug: "skb-analis-keuangan",
  },
  {
    pageId: "skb-pranata-keuangan-apbn",
    bidang: "Keuangan",
    jabatan: "Pranata Keuangan APBN Terampil",
    formasi: "Bagian dari 2.867 formasi penerimaan & pengawasan keuangan — rincian per jabatan lihat daftar formasi SSCASN",
    metode: "Materi pokok B/5457/2024 no. 402: keuangan negara, perbendaharaan, pemeriksaan keuangan negara; penyelesaian pembayaran APBN, analisis kinerja pelaksanaan anggaran, penatausahaan, akuntansi K/L, kontrak pengadaan.",
    freeSlug: "skb-pranata-keuangan-apbn-gratis",
    fullSlug: "skb-pranata-keuangan-apbn",
  },
  {
    pageId: "skb-statistisi",
    bidang: "Statistik",
    jabatan: "Statistisi Ahli Pertama",
    formasi: "7.002 formasi di BPS (BPS total 7.285)",
    metode: "Metode SKB BPS menurut laporan formasi: hanya CAT. Materi pokok B/5457/2024 no. 428: statistik dasar; persiapan, pengumpulan, pengolahan, analisis, dan diseminasi kegiatan statistik.",
    freeSlug: "skb-statistisi-gratis",
    fullSlug: "skb-statistisi",
  },
  {
    pageId: "skb-asisten-statistisi",
    bidang: "Statistik",
    jabatan: "Asisten Statistisi Terampil",
    formasi: "Bagian dari 7.285 formasi statistik & data pembangunan — rincian per jabatan lihat daftar formasi SSCASN",
    metode: "Materi pokok B/5457/2024 enam topik yang sama dengan Statistisi: statistik dasar, persiapan, pengumpulan, pengolahan, analisis, dan diseminasi kegiatan statistik.",
    freeSlug: "skb-asisten-statistisi-gratis",
    fullSlug: "skb-asisten-statistisi",
    note: "Detail materi Asisten Statistisi bersumber sekunder yang mengutip B/5457/2024 dan belum diekstrak baris per baris dalam riset — akan dicocokkan ulang bila surat materi pokok 2026 terbit.",
  },
  {
    pageId: "skb-surveyor-pemetaan",
    bidang: "Statistik",
    jabatan: "Surveyor Pemetaan Ahli Pertama",
    formasi: "Bagian dari 7.285 formasi statistik & data pembangunan — rincian per jabatan lihat daftar formasi SSCASN",
    metode: "Materi pokok B/5457/2024 no. 429: pemahaman dasar informasi geospasial; survei terestris dan hidrografi, fotogrametri/foto udara, penyajian data, penginderaan jauh, pemanfaatan informasi geospasial.",
    freeSlug: "skb-surveyor-pemetaan-gratis",
    fullSlug: "skb-surveyor-pemetaan",
  },
  {
    pageId: "skb-analis-kebijakan",
    bidang: "Administrasi",
    jabatan: "Analis Kebijakan Ahli Pertama",
    formasi: "Tersebar lintas instansi — rincian per instansi lihat daftar formasi SSCASN",
    metode: "Materi pokok B/5457/2024 no. 11: Kemampuan Analisis (konsep & studi kebijakan publik, manajemen kebijakan, metodologi riset, analisis kebijakan, dokumentasi saran) dan Kemampuan Politis (publikasi saran, komunikasi & konsultasi, pemetaan stakeholder & advokasi).",
    freeSlug: "skb-analis-kebijakan-gratis",
    fullSlug: "skb-analis-kebijakan",
  },
  {
    pageId: "skb-arsiparis",
    bidang: "Administrasi",
    jabatan: "Arsiparis Ahli Pertama",
    formasi: "Tersebar lintas instansi — rincian per instansi lihat daftar formasi SSCASN",
    metode: "Materi pokok B/5457/2024 no. 36: sejarah, konsep dan teori kearsipan; UU dan PP kearsipan; UU ASN; UU Keterbukaan Informasi Publik; arsip dinamis dan statis, penyusutan, pemusnahan dan penyerahan statis, preservasi, layanan, SOP, penilaian kinerja, SIKN.",
    freeSlug: "skb-arsiparis-gratis",
    fullSlug: "skb-arsiparis",
  },
  {
    pageId: "skb-pranata-humas",
    bidang: "Administrasi",
    jabatan: "Pranata Humas Ahli Pertama",
    formasi: "Tersebar lintas instansi — rincian per instansi lihat daftar formasi SSCASN",
    metode: "Materi pokok B/5457/2024 no. 400: ruang lingkup humas dan etika kehumasan; manajemen isu dan komunikasi, karakteristik media, media baru, komunikasi massa, publisitas, penulisan kehumasan, kegiatan humas, komunikasi organisasi dan interpersonal, teori dan model komunikasi, metode penelitian, audit komunikasi.",
    freeSlug: "skb-pranata-humas-gratis",
    fullSlug: "skb-pranata-humas",
  },
  {
    pageId: "skb-administrator-kesehatan",
    bidang: "Administrasi",
    jabatan: "Administrator Kesehatan Ahli Pertama",
    formasi: "Tersebar lintas instansi — rincian per instansi lihat daftar formasi SSCASN",
    metode: "Materi pokok B/5457/2024 no. 2: peraturan kepegawaian dan jabatan fungsional, peraturan dan kebijakan bidang kesehatan, tata kelola kesehatan, struktur Kemenkes, jabatan fungsional Adminkes; administrasi program pembangunan kesehatan, perizinan fasyankes dan pemberi jasa kesehatan, akreditasi, sertifikasi tenaga kesehatan dan produk kesehatan.",
    freeSlug: "skb-administrator-kesehatan-gratis",
    fullSlug: "skb-administrator-kesehatan",
  },
  {
    pageId: "skb-pranata-komputer",
    bidang: "Teknis & IT",
    jabatan: "Pranata Komputer Ahli Pertama",
    formasi: "Tersebar lintas instansi — rincian per instansi lihat daftar formasi SSCASN",
    metode: "Metode SKB Kejaksaan menurut sumber sekunder: CAT 50% + praktik kerja 40% (simulasi penanganan permasalahan komputer, jaringan & pengolahan data) + wawancara 10%; tes kesehatan menggugurkan. Materi pokok B/5457/2024 no. 404: IT enterprise, manajemen layanan TI, pengelolaan data, manajemen risiko TI, infrastruktur TI, sistem informasi dan multimedia.",
    freeSlug: "skb-pranata-komputer-gratis",
    fullSlug: "skb-pranata-komputer",
    note: "Metode SKB Kejaksaan bersumber sekunder — cek pengumuman resmi instansi tujuan untuk kepastiannya.",
  },
  {
    pageId: "skb-sandiman",
    bidang: "Teknis & IT",
    jabatan: "Sandiman Ahli Pertama",
    formasi: "260 formasi di Kejaksaan",
    metode: "Metode SKB Kejaksaan menurut sumber sekunder yang mengutip pengumuman Kejaksaan: CAT 50% + praktik kerja 40% (simulasi penanganan insiden keamanan informasi) + wawancara 10%. Materi pokok B/5457/2024 no. 423: konsep dasar TIK, sistem komputer, jaringan komputer, sistem informasi, kriptografi, budaya Kaminfo, penanggulangan dan pemulihan insiden, penerapan serta standar dan regulasi Kaminfo.",
    freeSlug: "skb-sandiman-gratis",
    fullSlug: "skb-sandiman",
    note: "Metode SKB Kejaksaan bersumber sekunder — cek pengumuman resmi Kejaksaan untuk kepastiannya.",
  },
  {
    pageId: "skb-forensik-digital",
    bidang: "Teknis & IT",
    jabatan: "Pemeriksa Forensik Digital Ahli Pertama",
    formasi: "Tersebar lintas instansi — rincian per instansi lihat daftar formasi SSCASN",
    metode: "Materi pokok B/5457/2024 no. 196: prinsip dasar forensik digital, pengumpulan dan pelestarian bukti digital, analisis data, enkripsi, alat forensik, etika, hukum dan regulasi; khusus: pemulihan data, forensik jaringan, sistem operasi, perangkat bergerak, cloud, malware, media sosial, email, IoT, blockchain, dan AI.",
    freeSlug: "skb-forensik-digital-gratis",
    fullSlug: "skb-forensik-digital",
  },
  {
    pageId: "skb-manggala-informatika",
    bidang: "Teknis & IT",
    jabatan: "Manggala Informatika Ahli Pertama",
    formasi: "Tersebar lintas instansi — rincian per instansi lihat daftar formasi SSCASN",
    metode: "Materi pokok B/5457/2024 no. 145: konsep dasar TIK, sistem komputer, jaringan komputer, sistem informasi, kriptografi, budaya Kaminfo, manajemen risiko, serta standar dan regulasi Kaminfo.",
    freeSlug: "skb-manggala-informatika-gratis",
    fullSlug: "skb-manggala-informatika",
  },
  {
    pageId: "skb-diplomat",
    bidang: "Diplomasi",
    jabatan: "Diplomat Ahli Pertama",
    formasi: "120 formasi di Kementerian Luar Negeri (dari total Kemlu 285)",
    metode: "Metode SKB Kemlu menurut sumber sekunder yang mengutip pengumuman Kemlu: CAT substansi jabatan 50% + tes kemampuan bahasa asing 40% + tes esai & wawancara substansi 10%. Materi pokok B/5457/2024 no. 68: perumusan kebijakan hubungan luar negeri, advokasi, negosiasi, kerja sama multilateral dan ASEAN, perlindungan WNI, kekonsuleran, keprotokolan, perjanjian internasional, diplomasi publik.",
    freeSlug: "skb-diplomat-gratis",
    fullSlug: "skb-diplomat",
    note: "Metode SKB Kemlu dan syarat bahasa Inggris (TOEFL PBT/ITP 550, iBT 80, CBT 214, TOEIC 690, atau IELTS 6.5) bersumber sekunder — cek pengumuman resmi Kemlu untuk kepastiannya.",
  },
  {
    pageId: "skb-pranata-informasi-diplomatik",
    bidang: "Diplomasi",
    jabatan: "Pranata Informasi Diplomatik Ahli Pertama",
    formasi: "40 formasi di Kementerian Luar Negeri",
    metode: "Metode SKB Kemlu menurut sumber sekunder yang mengutip pengumuman Kemlu: CAT substansi jabatan 50% + tes kemampuan bahasa asing 40% + tes esai & wawancara substansi 10%. Materi pokok B/5457/2024: komunikasi data dan jaringan, teknologi pusat data, rekayasa perangkat lunak, algoritma pemrograman, arsitektur data, keamanan informasi, tata kelola TI, knowledge management, information retrieval, big data dan AI, komunikasi dan media digital.",
    freeSlug: "skb-pranata-informasi-diplomatik-gratis",
    fullSlug: "skb-pranata-informasi-diplomatik",
    note: "Metode SKB Kemlu bersumber sekunder — cek pengumuman resmi Kemlu untuk kepastiannya.",
  },  {
    pageId: "skb-analis-akuakultur",
    bidang: "Pangan & Kelautan",
    jabatan: "Analis Akuakultur Ahli Pertama",
    formasi: "Bagian dari 2.132 formasi Kementerian Kelautan dan Perikanan (KKP)",
    metode: "Materi pokok B/5457/2024 no. 4: pedoman pembudidayaan ikan; sarana/prasarana dan kawasan budidaya; pembenihan air tawar, payau, dan laut; data produksi dan sertifikasi; data pakan; perlindungan pelaku utama; pengelolaan usaha budidaya. Metode SKB KKP di luar format umum CAT BKN (100 soal, 90 menit, KepmenPANRB 674/2026) belum terverifikasi dari pengumuman resmi — cek pengumuman instansi tujuan.",
    freeSlug: "skb-analis-akuakultur-gratis",
    fullSlug: "skb-analis-akuakultur",
  },
  {
    pageId: "skb-teknisi-akuakultur",
    bidang: "Pangan & Kelautan",
    jabatan: "Teknisi Akuakultur Terampil",
    formasi: "Bagian dari 2.132 formasi Kementerian Kelautan dan Perikanan (KKP)",
    metode: "Materi pokok B/5457/2024 no. 433: pedoman pembudidayaan ikan; sarana, prasarana, dan kawasan budidaya; perbenihan dan pembinaan unit pembenihan; bahan baku pakan dan pakan; sertifikasi budidaya; rehabilitasi lingkungan budidaya. Metode SKB KKP di luar format umum CAT BKN (100 soal, 90 menit, KepmenPANRB 674/2026) belum terverifikasi dari pengumuman resmi — cek pengumuman instansi tujuan.",
    freeSlug: "skb-teknisi-akuakultur-gratis",
    fullSlug: "skb-teknisi-akuakultur",
  },
  {
    pageId: "skb-teknisi-kesehatan-ikan",
    bidang: "Pangan & Kelautan",
    jabatan: "Teknisi Kesehatan Ikan Terampil",
    formasi: "Bagian dari 2.132 formasi Kementerian Kelautan dan Perikanan (KKP)",
    metode: "Materi pokok B/5457/2024 no. 438: kebijakan pengelolaan kesehatan ikan dan lingkungan budidaya; jenis penyakit ikan; monitoring/surveilan; biosecurity; penanganan penyakit; pengujian laboratorium; uji residu; monitoring lingkungan. Metode SKB KKP di luar format umum CAT BKN (100 soal, 90 menit, KepmenPANRB 674/2026) belum terverifikasi dari pengumuman resmi — cek pengumuman instansi tujuan.",
    freeSlug: "skb-teknisi-kesehatan-ikan-gratis",
    fullSlug: "skb-teknisi-kesehatan-ikan",
  },
  {
    pageId: "skb-pengendali-hama-penyakit-ikan",
    bidang: "Pangan & Kelautan",
    jabatan: "Pengendali Hama dan Penyakit Ikan Ahli Pertama",
    formasi: "Bagian dari 2.132 formasi Kementerian Kelautan dan Perikanan (KKP)",
    metode: "Materi pokok B/5457/2024 no. 321: UU 31/2004 Perikanan, UU 21/2019 Karantina, PP 60/2007 Konservasi SDI, WOAH, PermenPANRB 46/2022, Kepmen KP 1/2021; SPS Agreement, PP 85/2021 PNBP, Permen/Kepmen KP terkait, pemantauan penyakit karantina, pemetaan ikan invasif, laboratorium, dan pengambilan sampel. Metode SKB KKP di luar format umum CAT BKN (100 soal, 90 menit, KepmenPANRB 674/2026) belum terverifikasi dari pengumuman resmi — cek pengumuman instansi tujuan.",
    freeSlug: "skb-pengendali-hama-penyakit-ikan-gratis",
    fullSlug: "skb-pengendali-hama-penyakit-ikan",
  },
  {
    pageId: "skb-penyuluh-pertanian",
    bidang: "Pangan & Kelautan",
    jabatan: "Penyuluh Pertanian Ahli Pertama",
    formasi: "Bagian dari 2.364 formasi Kementerian Pertanian (Kementan)",
    metode: "Materi pokok B/5457/2024 no. 369: regulasi penyuluhan pertanian; ilmu pertanian, evaluasi, budidaya, panen/pascapanen, pengolahan, pemasaran; akses informasi/teknologi, kelembagaan keuangan, alsintan, sarana produksi; potensi wilayah, programa, rencana kerja; materi/metode/media/evaluasi penyuluhan; kelembagaan petani, ekonomi petani, dan penyuluhan. Metode SKB Kementan di luar format umum CAT BKN (100 soal, 90 menit, KepmenPANRB 674/2026) belum terverifikasi dari pengumuman resmi — cek pengumuman instansi tujuan.",
    freeSlug: "skb-penyuluh-pertanian-gratis",
    fullSlug: "skb-penyuluh-pertanian",
  },
  {
    pageId: "skb-medik-veteriner",
    bidang: "Pangan & Kelautan",
    jabatan: "Medik Veteriner Ahli Pertama",
    formasi: "Bagian dari 2.364 formasi Kementerian Pertanian (Kementan)",
    metode: "Materi pokok B/5457/2024 no. 157: UU/PP Keswan, Kesmavet, dan Kesrawan (UU 18/2009 jo. UU 41/2014); pengendalian dan penanggulangan penyakit hewan dan zoonosis; identifikasi status reproduksi serta penanganan reproduksi dan kebidanan hewan. Metode SKB Kementan di luar format umum CAT BKN (100 soal, 90 menit, KepmenPANRB 674/2026) belum terverifikasi dari pengumuman resmi — cek pengumuman instansi tujuan.",
    freeSlug: "skb-medik-veteriner-gratis",
    fullSlug: "skb-medik-veteriner",
  },
  {
    pageId: "skb-pengendali-opt",
    bidang: "Pangan & Kelautan",
    jabatan: "Pengendali Organisme Pengganggu Tumbuhan (OPT) Ahli Pertama",
    formasi: "Bagian dari 2.364 formasi Kementerian Pertanian (Kementan)",
    metode: "Materi pokok B/5457/2024 no. 324: regulasi OPT/DPI, budidaya tanaman, pengetahuan umum OPT/DPI, pengendalian OPT/penanganan DPI; pengenalan OPT dan DPI, musuh alami, pengendalian OPT termasuk PHT, koleksi OPT, pengamatan, peramalan, dan analisis OPT. Metode SKB Kementan di luar format umum CAT BKN (100 soal, 90 menit, KepmenPANRB 674/2026) belum terverifikasi dari pengumuman resmi — cek pengumuman instansi tujuan.",
    freeSlug: "skb-pengendali-opt-gratis",
    fullSlug: "skb-pengendali-opt",
  },
  {
    pageId: "skb-pengawas-koperasi",
    bidang: "Koperasi",
    jabatan: "Pengawas Koperasi Ahli Pertama",
    formasi: "586 formasi di Kementerian Koperasi (dari total Kemenkop 986)",
    metode: "Materi pokok B/5457/2024 no. 279: kebijakan pengawasan koperasi dan manajemen perkoperasian; pemeriksaan koperasi, penilaian kesehatan koperasi, penyusunan laporan hasil pemeriksaan, dan pemantauan tindak lanjut hasil pemeriksaan. Regulasi pendukung UU 25/1992, PP 7/2021, dan Permenkop UKM 9/2020 tentang Pengawasan Koperasi.",
    freeSlug: "skb-pengawas-koperasi-gratis",
    fullSlug: "skb-pengawas-koperasi",
    note: "Metode SKB CAT 100% baru terverifikasi untuk jabatan farmasi di Kemenkop — apakah berlaku untuk semua jabatan Kemenkop termasuk Pengawas Koperasi belum terverifikasi. Cek pengumuman resmi Kemenkop.",
  },
  {
    pageId: "skb-penyuluh-kb",
    bidang: "Generasi Unggul",
    jabatan: "Penyuluh Keluarga Berencana Ahli Pertama",
    formasi: "Bagian dari 1.049 formasi Kemendukbangga/BKKBN",
    metode: "Materi pokok B/5457/2024 no. 365: pengendalian penduduk, alat dan metode kontrasepsi, pembangunan keluarga, konsep dasar keluarga, advokasi/KIE/komunikasi interpersonal; tumbuh kembang anak dan BKB, generasi remaja dan BKR, BKL, kemandirian ekonomi keluarga, PIK Remaja, pendataan keluarga, pencatatan dan pelaporan keluarga, pembinaan IMP, dan penyuluh KB.",
    freeSlug: "skb-penyuluh-kb-gratis",
    fullSlug: "skb-penyuluh-kb",
  },
];

/**
 * Singkatan/alias pencarian SKB per jabatan (kunci: pageId). Nama jabatan
 * resmi tidak selalu memuat singkatan yang dipakai peserta — misalnya
 * "Penyuluh Keluarga Berencana Ahli Pertama" dicari sebagai "Penyuluh KB".
 * Singkatan yang sudah ada di nama jabatan (PEH, OPT, BPK, APBN) ikut
 * tercocokkan lewat pencocokan per kata di bawah.
 */
const SKB_SEARCH_ALIASES: Record<string, string> = {
  "skb-penyuluh-kb": "kb bkkbn kemendukbangga bangga kencana",
  "skb-polhut": "polhut",
  "skb-polhut-pemula": "polhut",
  "skb-polhut-terampil": "polhut",
  "skb-manggala-agni": "karhutla",
  "skb-pranata-lab": "labkes pranata lab",
  "skb-administrator-kesehatan": "adminkes",
  "skb-pranata-komputer": "prakom",
  "skb-auditor": "bpkp",
  "skb-statistisi": "bps",
  "skb-asisten-statistisi": "bps",
  "skb-diplomat": "kemlu",
  "skb-pranata-informasi-diplomatik": "kemlu",
};

/**
 * Pencocokan pencarian SKB per kata: setiap kata kunci harus muncul di
 * nama jabatan, bidang, atau aliasnya. Dengan begitu "Penyuluh KB"
 * menemukan Penyuluh Keluarga Berencana, sedangkan "Penyuluh" saja
 * tetap menyaring ketiga jabatan Penyuluh.
 */
function skbJobMatches(
  job: (typeof SKB_JOBS)[number],
  queryTokens: string[],
): boolean {
  const words =
    `${job.jabatan} ${job.bidang} ${SKB_SEARCH_ALIASES[job.pageId] ?? ""}`
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(Boolean);
  // Singkatan pendek (KB, PEH, OPT, BPK) harus persis satu kata supaya
  // "BPK" tidak ikut menarik Auditor (BPKP); kata yang lebih panjang
  // boleh berupa awalan kata, misalnya "penyu" untuk "Penyuluh".
  return queryTokens.every((token) =>
    words.some(
      (word) =>
        word === token ||
        (token.length >= 4 && word.startsWith(token)) ||
        (token.length >= 5 && word.includes(token)),
    ),
  );
}

function SkbView(props: {
  packages: Pkg[];
  unlocked: Set<string>;
  codes: string[];
  participantToken: string;
  initialPageId: string | null;
  onStart: (p: Pkg) => void;
  onOrder: (p: Pkg) => void;
  onAddCode: (code: string) => void;
  onGoFormasi: () => void;
  onSeeRanking: (slug: string) => void;
}) {
  const [pageId, setPageId] = useState<string | null>(props.initialPageId);
  const [query, setQuery] = useState("");
  const [openBidang, setOpenBidang] = useState<Set<string>>(new Set());
  useEffect(() => {
    setPageId(props.initialPageId);
  }, [props.initialPageId]);
  const belajar = useQuery({
    queryKey: ["belajar", props.codes.join(","), props.participantToken],
    queryFn: () =>
      api.getBelajar({ codes: props.codes, participantToken: props.participantToken }),
  });
  const accessPkg = props.packages.find((p) => p.slug === "akses-semua");
  const accessPrice = accessPkg?.price ?? 50000;
  const skbPages = (belajar.data?.pages ?? []).filter((pg) => pg.track === "skb");
  const page = skbPages.find((pg) => pg.id === pageId) ?? null;

  const q = query.trim().toLowerCase();
  const queryTokens = q.split(/[^a-z0-9]+/).filter(Boolean);
  const groups: { bidang: string; jobs: typeof SKB_JOBS }[] = [];
  for (const job of SKB_JOBS) {
    if (queryTokens.length > 0 && !skbJobMatches(job, queryTokens)) continue;
    const g = groups.find((x) => x.bidang === job.bidang);
    if (g) g.jobs.push(job);
    else groups.push({ bidang: job.bidang, jobs: [job] });
  }
  const toggleBidang = (bidang: string) =>
    setOpenBidang((prev) => {
      const next = new Set(prev);
      if (next.has(bidang)) next.delete(bidang);
      else next.add(bidang);
      return next;
    });

  if (page && belajar.data) {
    return (
      <BelajarDetail
        page={page}
        member={belajar.data.member}
        materiPdf={belajar.data.materiPdf}
        codes={props.codes}
        participantToken={props.participantToken}
        unlocked={props.unlocked}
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

  return (
    <div className="pt-5">
      <h1 className="flex items-center gap-2 text-2xl font-extrabold">
        <ClipboardList size={26} className="text-[var(--amber)]" /> SKB per Jabatan
      </h1>
      <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
        Tryout dan materi Seleksi Kompetensi Bidang sesuai jabatan yang kamu
        lamar. Pilih bidangnya untuk melihat jabatan-jabatannya, atau cari
        langsung nama jabatannya. Paket lengkap termasuk dalam Akses Semua
        sekali bayar; paket gratis 24 soal terbuka untuk semua.
      </p>

      <section className="mt-4 rounded-3xl bg-[#1d6ff2] p-5 text-white">
        <h2 className="flex items-center gap-2 font-extrabold">
          <Target size={18} className="text-[#bcd8ff]" /> Format SKB CPNS 2026
        </h2>
        <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-blue-100">
          <li>Nilai akhir: <b className="text-white">SKD 40% + SKB 60%</b>.</li>
          <li>Peserta SKB maksimal <b className="text-white">3× jumlah formasi</b> per jabatan.</li>
          <li>SKB CAT <b className="text-white">90 menit</b>, benar 5, salah/kosong 0 (100 soal, maks 500).</li>
          <li>SKB CAT <b className="text-white">30 Maret–6 April 2027</b> · SKB non-CAT <b className="text-white">3–12 April 2027</b>.</li>
        </ul>
        <button
          type="button"
          onClick={props.onGoFormasi}
          className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-extrabold text-[#1d6ff2] transition active:scale-95"
        >
          <Briefcase size={15} /> Lihat Formasi CPNS 2026
        </button>
      </section>

      <p className="mt-3 rounded-2xl bg-[var(--amber-soft)] px-4 py-3 text-xs font-semibold leading-relaxed">
        Materi pokok: Surat MenPANRB B/5457/M.SM.01.00/2024. Surat materi
        pokok SKB 2026 belum terbit per 8 Desember 2026 — akan dicocokkan
        ulang bila sudah terbit.
      </p>

      <div className="relative mt-4">
        <Search
          size={18}
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--dim)]"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari jabatan SKB, misalnya Dokter atau Jaksa…"
          aria-label="Cari jabatan SKB"
          className="min-h-12 w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-3 pl-11 pr-11 text-sm font-semibold outline-none transition focus:border-[var(--accent)]"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Hapus pencarian jabatan SKB"
            className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--surface-2)] transition active:scale-90"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {belajar.isPending ? (
        <p className="py-10 text-center text-[var(--dim)]">Memuat materi SKB…</p>
      ) : belajar.error || !belajar.data ? (
        <div className="py-10 text-center">
          <p className="text-[var(--dim)]">Gagal memuat materi SKB.</p>
          <button
            type="button"
            onClick={() => belajar.refetch()}
            className="mt-4 rounded-full bg-[var(--accent)] px-5 py-2 font-bold text-[var(--on-accent)] transition active:scale-95"
          >
            Coba Lagi
          </button>
        </div>
      ) : (
        <>
          {!belajar.data.member && (
            <BelajarLockCard
              packages={props.packages}
              onOrder={props.onOrder}
              onAddCode={props.onAddCode}
            />
          )}
          {groups.length === 0 ? (
            <div className="mt-6 rounded-3xl bg-[var(--surface)] p-6 text-center shadow-soft">
              <Search size={28} className="mx-auto text-[var(--dim)]" />
              <p className="mt-2 font-extrabold">
                Tidak ditemukan — coba kata lain
              </p>
              <p className="mt-1 text-sm text-[var(--dim)]">
                Tidak ada jabatan SKB yang cocok dengan “{query.trim()}”.
                Coba kata yang lebih pendek, misalnya “Dokter”, “Jaksa”, atau
                “Diplomat”.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-4 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-extrabold text-[var(--on-accent)] transition active:scale-95"
              >
                Tampilkan Semua Bidang
              </button>
            </div>
          ) : (
            groups.map((group) => {
              const open = q !== "" || openBidang.has(group.bidang);
              return (
                <section
                  key={group.bidang}
                  className="mt-4 overflow-hidden rounded-3xl bg-[var(--surface)] shadow-soft"
                >
                  <button
                    type="button"
                    onClick={() => toggleBidang(group.bidang)}
                    aria-expanded={open}
                    aria-label={`${open ? "Tutup" : "Buka"} bidang ${group.bidang}`}
                    className="flex min-h-14 w-full items-center gap-3 px-5 py-4 text-left transition active:bg-[var(--surface-2)]"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-extrabold leading-snug">
                        {group.bidang}
                      </span>
                      <span className="block text-xs font-semibold text-[var(--dim)]">
                        {group.jobs.length} jabatan · paket gratis + lengkap
                      </span>
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--amber-soft)] transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                    >
                      <ChevronDown size={18} />
                    </span>
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-in-out"
                    style={{
                      gridTemplateRows: open ? "1fr" : "0fr",
                      opacity: open ? 1 : 0,
                    }}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                        {group.jobs.map((job) => {
                          const freePkg = props.packages.find(
                            (p) => p.slug === job.freeSlug,
                          );
                          const fullPkg = props.packages.find(
                            (p) => p.slug === job.fullSlug,
                          );
                          const materi = skbPages.find(
                            (pg) => pg.id === job.pageId,
                          );
                          return (
                            <article key={job.pageId} className="px-5 py-5">
                              <h2 className="text-xl font-extrabold leading-snug">
                                {job.jabatan}
                              </h2>
                              <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
                                <b className="text-[var(--text)]">Formasi:</b>{" "}
                                {job.formasi}
                              </p>
                              <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
                                {job.metode}
                              </p>
                              {job.note && (
                                <p className="mt-2 rounded-2xl bg-[var(--amber-soft)] px-3.5 py-2.5 text-xs font-semibold leading-relaxed">
                                  {job.note}
                                </p>
                              )}
                              <div className="mt-3 flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPageId(job.pageId);
                                    window.scrollTo({ top: 0 });
                                  }}
                                  aria-label={`Buka materi SKB ${job.jabatan}`}
                                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--amber-soft)] px-4 text-sm font-extrabold transition active:scale-95"
                                >
                                  <BookOpen size={15} /> Materi SKB
                                  {materi
                                    ? ` · ${materi.topics.length} topik`
                                    : ""}
                                  {!belajar.data.member && <Lock size={14} />}
                                </button>
                                {fullPkg && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      props.onSeeRanking(job.fullSlug)
                                    }
                                    aria-label={`Lihat ranking ${job.jabatan}`}
                                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-4 text-sm font-extrabold transition active:scale-95"
                                  >
                                    <Trophy size={15} /> Ranking
                                  </button>
                                )}
                              </div>
                              <div className="mt-3 space-y-3">
                                {freePkg && (
                                  <PackageCard
                                    pkg={freePkg}
                                    accessPrice={accessPrice}
                                    unlocked
                                    onStart={() => props.onStart(freePkg)}
                                    onOrder={() =>
                                      accessPkg && props.onOrder(accessPkg)
                                    }
                                  />
                                )}
                                {fullPkg && (
                                  <PackageCard
                                    pkg={fullPkg}
                                    accessPrice={accessPrice}
                                    unlocked={props.unlocked.has(fullPkg.slug)}
                                    onStart={() => props.onStart(fullPkg)}
                                    onOrder={() =>
                                      accessPkg && props.onOrder(accessPkg)
                                    }
                                  />
                                )}
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </section>
              );
            })
          )}
          <p className="mt-7 text-xs leading-relaxed text-[var(--dim)]">
            Soal tryout SKB di Tryout Lulus adalah soal orisinal yang mengikuti
            materi pokok resmi, bukan salinan soal resmi. Bidang dan jabatan
            lain menyusul pada batch berikutnya.
          </p>
        </>
      )}
    </div>
  );
}

function SnbtView(props: {
  packages: Pkg[];
  unlocked: Set<string>;
  participant: Participant | null;
  onStart: (p: Pkg) => void;
  onOrder: (p: Pkg) => void;
  onGoBelajar: () => void;
  onSeeRanking: (slug: string) => void;
}) {
  const snbtPkgs = props.packages.filter((p) => p.track === "snbt");
  const accessPkg = props.packages.find((p) => p.slug === "akses-semua");
  const accessActive =
    props.unlocked.has("cpns-premium") && props.unlocked.has("snbt-premium");
  return (
    <div className="pt-5">
      <h1 className="flex items-center gap-2 text-2xl font-extrabold">
        <GraduationCap size={27} className="text-[var(--amber)]" /> SNBT · UTBK
      </h1>
      <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
        Halaman khusus SNBT, terpisah dari fokus CPNS. Latihan Penalaran Umum,
        Kuantitatif, dan Literasi (Bahasa Indonesia &amp; Inggris), dengan
        estimasi skor skala 200–1000.
      </p>
      <section className="mt-4 space-y-4" aria-label="Tryout SNBT">
        {snbtPkgs.map((pkg) => (
          <PackageCard
            key={pkg.slug}
            pkg={pkg}
            accessPrice={accessPkg?.price ?? 50000}
            unlocked={pkg.isFree || props.unlocked.has(pkg.slug)}
            onStart={() => props.onStart(pkg)}
            onOrder={() => accessPkg && props.onOrder(accessPkg)}
          />
        ))}
        {accessPkg && (
          <PackageCard
            pkg={accessPkg}
            descriptionOverride="Sekali bayar untuk semua SNBT: Tryout SNBT Lengkap dan menu Belajar SNBT (materi + video Penalaran Umum, Kuantitatif, dan Literasi)."
            displayQuestionCount={120}
            displaySubtests={["Penalaran Umum", "Kuantitatif", "Literasi"]}
            accessPrice={accessPkg.price}
            unlocked={accessActive}
            onStart={() => {
              const target = props.packages.find((p) => p.slug === "snbt-premium");
              if (target) props.onStart(target);
            }}
            onOrder={() => props.onOrder(accessPkg)}
          />
        )}
      </section>
      <button
        type="button"
        onClick={props.onGoBelajar}
        aria-label="Buka menu Belajar SNBT: materi dan video pembelajaran"
        className="mt-4 flex w-full items-center gap-3 rounded-3xl bg-[#1d6ff2] p-5 text-left text-white"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15 text-white">
          <BookOpen size={24} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-extrabold">Belajar SNBT: materi + video</span>
          <span className="mt-0.5 block text-sm text-blue-100">
            Materi Penalaran Umum, Kuantitatif, dan Literasi yang tersinkron
            dengan soal tryout SNBT.
          </span>
        </span>
        <ArrowRight size={20} className="shrink-0" />
      </button>
      <RankingPreview
        slug="snbt-gratis"
        title="Ranking SNBT Gratis"
        onSeeAll={() => props.onSeeRanking("snbt-gratis")}
      />
      <p className="mt-6 text-center text-xs leading-relaxed text-[var(--dim)]">
        Soal latihan orisinal untuk persiapan, bukan soal resmi SNPMB dan tidak
        berafiliasi dengan SNPMB. Skor SNBT adalah estimasi latihan.
      </p>
    </div>
  );
}

// ---------------------------------------------------------------- Peserta
function accessStatusLabel(participant: Participant): string {
  if (participant.accessStatus === "active") return "Akses Semua aktif";
  if (participant.accessStatus === "pending") return "Menunggu konfirmasi admin";
  return "Belum membuka Akses Semua";
}

async function photoToBase64(file: File): Promise<{ dataBase64: string; mimeType: string }> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) {
    const raw = await fileToBase64(file);
    return { dataBase64: raw.dataBase64, mimeType: raw.mimeType };
  }
  const maxSide = 512;
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Foto tidak terbaca. Coba foto lain.");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.85),
  );
  if (!blob) throw new Error("Foto tidak terbaca. Coba foto lain.");
  const encoded = await fileToBase64(blob);
  return { dataBase64: encoded.dataBase64, mimeType: "image/jpeg" };
}

function ParticipantView(props: {
  participant: Participant | null;
  token: string;
  packages: Pkg[];
  waAdmin: string;
  onToken: (token: string) => void;
  onOrder: (p: Pkg) => void;
  onNavigate: (tab: Tab) => void;
  onOpenResult: (res: Result) => void;
  savedSession: Session | null;
  onResumeSaved: () => void;
  onDiscardSaved: () => void;
}) {
  const queryClient = useQueryClient();
  const accessPkg = props.packages.find((p) => p.slug === "akses-semua");
  const refreshParticipant = () => {
    queryClient.invalidateQueries({ queryKey: ["participant"] });
    queryClient.invalidateQueries({ queryKey: ["belajar"] });
    queryClient.invalidateQueries({ queryKey: ["home"] });
    queryClient.invalidateQueries({ queryKey: ["ranking"] });
  };

  if (!props.participant) {
    return (
      <div>
        {props.savedSession && (
          <SavedAttemptCard
            session={props.savedSession}
            onResume={props.onResumeSaved}
            onDiscard={props.onDiscardSaved}
          />
        )}
        <ParticipantAuth
          accessPrice={accessPkg?.price ?? 50000}
          onToken={(token) => {
            props.onToken(token);
            refreshParticipant();
          }}
        />
      </div>
    );
  }

  const participant = props.participant;
  const attempts = participant.attempts;
  const pctOf = (a: Participant["attempts"][number]) =>
    a.maxScore ? Math.round((a.score / a.maxScore) * 100) : 0;
  const avgPct = attempts.length
    ? Math.round(attempts.reduce((n, a) => n + pctOf(a), 0) / attempts.length)
    : 0;
  const bestPct = attempts.length ? Math.max(...attempts.map(pctOf)) : 0;
  const cpnsAttempts = attempts.filter((a) => a.track === "cpns").length;

  return (
    <div className="pt-5">
      <h1 className="flex items-center gap-2 text-2xl font-extrabold">
        <UserRound size={26} className="text-[var(--amber)]" /> Menu Peserta
      </h1>

      {props.savedSession && (
        <SavedAttemptCard
          session={props.savedSession}
          onResume={props.onResumeSaved}
          onDiscard={props.onDiscardSaved}
        />
      )}

      <ParticipantProfile
        participant={participant}
        token={props.token}
        onChanged={refreshParticipant}
      />

      <section className="mt-4 rounded-3xl border border-blue-300 bg-[var(--amber-soft)] p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 font-extrabold">
              <Crown size={19} className="text-[#1d6ff2]" /> Akses Semua
            </h2>
            <p className="mt-1 text-sm font-semibold">{accessStatusLabel(participant)}</p>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-extrabold ${
              participant.accessStatus === "active"
                ? "bg-[var(--green-soft)] text-[var(--green)]"
                : "bg-[var(--surface)] text-[var(--dim)]"
            }`}
          >
            {participant.accessStatus === "active"
              ? "AKTIF"
              : participant.accessStatus === "pending"
                ? "MENUNGGU"
                : "BELUM AKTIF"}
          </span>
        </div>
        <ul className="mt-3 space-y-1.5 text-sm font-semibold">
          {[
            "5 paket Tryout CPNS Lengkap — total 550 soal (110 soal per paket)",
            "Menu Belajar CPNS: materi + video TWK, TIU, TKP",
            "SKB per jabatan: paket lengkap + materi untuk 49 jabatan (Kehutanan, Kesehatan, Pendidikan, Hukum, Keuangan, Statistik, Administrasi, Teknis & IT, Diplomasi)",
            "Pembahasan lengkap, skor, dan ranking",
            "SNBT di tab terpisah dengan akses yang sama",
          ].map((item) => (
            <li key={item} className="flex gap-2">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--green)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {participant.accessStatus !== "active" && accessPkg && (
          <button
            type="button"
            onClick={() => props.onOrder(accessPkg)}
            aria-label={`Buka Akses Semua ${rupiah(accessPkg.price)} sekali bayar`}
            className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1d6ff2] px-5 font-extrabold text-white"
          >
            <Wallet size={18} /> Buka Semua · {rupiah(accessPkg.price)} sekali bayar
          </button>
        )}
        {participant.accessStatus === "pending" && (
          <p className="mt-3 text-sm leading-relaxed">
            Pembayaranmu sedang menunggu konfirmasi admin. Setelah dikonfirmasi,
            Akses Semua aktif otomatis di akun ini.
          </p>
        )}
      </section>

      <section aria-label="Statistik peserta" className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Tryout selesai", String(attempts.length)],
          ["Tryout CPNS", String(cpnsAttempts)],
          ["Skor rata-rata", attempts.length ? `${avgPct}%` : "-"],
          ["Skor terbaik", attempts.length ? `${bestPct}%` : "-"],
        ].map(([label, value]) => (
          <div key={label} className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-soft">
            <p className="tnum text-2xl font-extrabold">{value}</p>
            <p className="mt-0.5 text-xs font-bold text-[var(--dim)]">{label}</p>
          </div>
        ))}
      </section>

      <section aria-label="Menu cepat peserta" className="mt-5">
        <h2 className="font-extrabold">Menu Cepat</h2>
        <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-6">
          {[
            { label: "Tryout CPNS", icon: Landmark, tab: "home" as Tab },
            { label: "Belajar CPNS", icon: BookOpen, tab: "belajar" as Tab },
            { label: "SKB per Jabatan", icon: ClipboardList, tab: "skb" as Tab },
            { label: "Formasi CPNS", icon: Briefcase, tab: "formasi" as Tab },
            { label: "Ranking CPNS", icon: Trophy, tab: "ranking" as Tab },
            { label: "Riwayat", icon: History, tab: "history" as Tab },
            { label: "SNBT", icon: GraduationCap, tab: "snbt" as Tab },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              aria-label={item.label}
              onClick={() => props.onNavigate(item.tab)}
              className="flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-2 text-center text-xs font-extrabold shadow-soft"
            >
              <item.icon size={22} className="text-[#1d6ff2]" /> {item.label}
            </button>
          ))}
        </div>
      </section>

      <ParticipantOrders participant={participant} waAdmin={props.waAdmin} />
      <ParticipantAttempts participant={participant} token={props.token} onOpenResult={props.onOpenResult} />

      <section className="mt-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft">
        <h2 className="font-extrabold">Bantuan</h2>
        <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
          Ada kendala pembayaran, akses, atau akun? Hubungi admin lewat WhatsApp.
        </p>
        {props.waAdmin ? (
          <a
            href={waLink(
              props.waAdmin,
              `Halo admin Tryout Lulus, saya ${participant.name} (${participant.whatsapp}) mau bertanya.`,
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#16a34a] px-4 font-extrabold text-white"
          >
            <MessageCircle size={17} /> Chat WhatsApp Admin
          </a>
        ) : (
          <p className="mt-2 text-sm font-semibold">Nomor WhatsApp admin belum diatur.</p>
        )}
        <ParticipantLogout token={props.token} onToken={props.onToken} />
      </section>
    </div>
  );
}

function ParticipantAuth(props: {
  accessPrice: number;
  onToken: (token: string) => void;
}) {
  const [name, setName] = useState(() => load<string>("tl_name", ""));
  const [whatsapp, setWhatsapp] = useState("");
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const register = useMutation({
    mutationFn: () =>
      api.registerParticipant({ name: name.trim(), whatsapp: whatsapp.trim() }),
    onSuccess: (res) => {
      save("tl_name", res.participant.name);
      setMsg(
        res.created
          ? "Pendaftaran berhasil. Selamat datang di Tryout Lulus!"
          : "Berhasil masuk. Selamat belajar lagi!",
      );
      props.onToken(res.token);
    },
    onError: (e) => setError(e.message),
  });
  return (
    <div className="pt-5">
      <h1 className="flex items-center gap-2 text-2xl font-extrabold">
        <UserRound size={26} className="text-[var(--amber)]" /> Menu Peserta
      </h1>
      <p className="mt-1 text-sm leading-relaxed text-[var(--dim)]">
        Daftar atau masuk cukup dengan nama dan nomor WhatsApp. Akun peserta
        menyimpan foto, status Akses Semua, riwayat tryout, dan kode aksesmu.
      </p>
      <section className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft">
        <h2 className="font-extrabold">Daftar / Masuk Peserta</h2>
        <label htmlFor="participant-name" className="mt-4 block text-sm font-bold">
          Nama lengkap
        </label>
        <input
          {...FIELDS.registerParticipant.name}
          id="participant-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Contoh: Budi Santoso"
          className="mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-3 font-semibold outline-none focus:border-[var(--amber)]"
        />
        <label htmlFor="participant-wa" className="mt-4 block text-sm font-bold">
          Nomor WhatsApp aktif
        </label>
        <input
          {...FIELDS.registerParticipant.whatsapp}
          id="participant-wa"
          inputMode="tel"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
          placeholder="Contoh: 081234567890"
          className="tnum mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-3 font-semibold outline-none focus:border-[var(--amber)]"
        />
        {error && <p className="mt-2 text-sm font-semibold text-[var(--red)]">{error}</p>}
        {msg && <p className="mt-2 text-sm font-semibold text-[var(--green)]">{msg}</p>}
        <button
          type="button"
          disabled={register.isPending}
          onClick={() => {
            if (!name.trim()) return setError("Isi nama lengkap dulu ya.");
            if (whatsapp.replace(/\D/g, "").length < 9)
              return setError("Nomor WhatsApp sepertinya belum lengkap.");
            setError("");
            register.mutate();
          }}
          className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1d6ff2] font-extrabold text-white disabled:opacity-60"
        >
          <UserRound size={18} />
          {register.isPending ? "Memproses…" : "Daftar / Masuk"}
        </button>
        <p className="mt-3 text-center text-xs leading-relaxed text-[var(--dim)]">
          Nomor baru otomatis terdaftar. Nomor yang sudah terdaftar langsung
          masuk dengan nama yang sama.
        </p>
      </section>
      <section className="mt-4 rounded-3xl border border-blue-300 bg-[var(--amber-soft)] p-5">
        <h2 className="flex items-center gap-2 font-extrabold">
          <Crown size={19} className="text-[#1d6ff2]" /> Akses Semua {rupiah(props.accessPrice)} sekali bayar
        </h2>
        <ul className="mt-3 space-y-1.5 text-sm font-semibold">
          {[
            "5 paket Tryout CPNS Lengkap — total 550 soal",
            "Menu Belajar CPNS: materi + video TWK, TIU, TKP",
            "SKB per jabatan: paket lengkap + materi",
            "Foto profil, riwayat, statistik, dan ranking peserta",
          ].map((item) => (
            <li key={item} className="flex gap-2">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[var(--green)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function ParticipantProfile(props: {
  participant: Participant;
  token: string;
  onChanged: () => void;
}) {
  const { participant } = props;
  const [name, setName] = useState(participant.name);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);
  useEffect(() => setName(participant.name), [participant.name]);

  const rename = useMutation({
    mutationFn: () =>
      api.updateParticipantName({ token: props.token, name: name.trim() }),
    onSuccess: () => {
      setMsg("Nama berhasil diubah.");
      setError("");
      props.onChanged();
    },
    onError: (e) => setError(e.message),
  });
  const uploadPhoto = useMutation({
    mutationFn: async (file: File) => {
      const encoded = await photoToBase64(file);
      return api.updateParticipantPhoto({ token: props.token, ...encoded });
    },
    onSuccess: () => {
      setMsg("Foto profil berhasil diubah.");
      setError("");
      props.onChanged();
    },
    onError: (e) => setError(e.message),
  });
  const removePhoto = useMutation({
    mutationFn: () => api.removeParticipantPhoto({ token: props.token }),
    onSuccess: () => {
      setMsg("Foto profil dihapus.");
      setError("");
      props.onChanged();
    },
    onError: (e) => setError(e.message),
  });

  return (
    <section className="mt-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft">
      <div className="flex items-center gap-4">
        <div className="relative shrink-0">
          <Avatar name={participant.name} photoUrl={participant.photoUrl} size={84} />
          <button
            type="button"
            aria-label="Ubah foto profil"
            disabled={uploadPhoto.isPending}
            onClick={() => fileRef.current?.click()}
            className="absolute -bottom-1 -right-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#1d6ff2] text-white shadow disabled:opacity-60"
          >
            <Camera size={17} />
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Pilih foto profil baru"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (file) uploadPhoto.mutate(file);
            }}
          />
        </div>
        <div className="min-w-0">
          <p className="truncate text-lg font-extrabold">{participant.name}</p>
          <p className="tnum mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-[var(--dim)]">
            <Phone size={14} /> {participant.whatsapp}
          </p>
          <p className="mt-1 text-xs font-semibold text-[var(--dim)]">
            Peserta sejak{" "}
            {new Date(participant.createdAt).toLocaleDateString("id-ID", {
              dateStyle: "medium",
            })}
          </p>
          <span className="mt-2 inline-block rounded-full bg-[var(--amber-soft)] px-3 py-1 text-xs font-extrabold">
            {accessStatusLabel(participant)}
          </span>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={uploadPhoto.isPending}
          onClick={() => fileRef.current?.click()}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-4 text-sm font-extrabold disabled:opacity-60"
        >
          <Camera size={16} /> {uploadPhoto.isPending ? "Mengunggah…" : "Ubah Foto"}
        </button>
        {participant.photoUrl && (
          <button
            type="button"
            disabled={removePhoto.isPending}
            onClick={() => removePhoto.mutate()}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--red-soft)] px-4 text-sm font-extrabold text-[var(--red)] disabled:opacity-60"
          >
            <Trash2 size={16} /> Hapus Foto
          </button>
        )}
      </div>
      <label htmlFor="participant-edit-name" className="mt-5 block text-sm font-bold">
        Nama peserta
      </label>
      <div className="mt-1.5 flex gap-2">
        <input
          {...FIELDS.updateParticipantName.name}
          id="participant-edit-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-3 font-semibold outline-none focus:border-[var(--amber)]"
        />
        <button
          type="button"
          disabled={rename.isPending || !name.trim() || name.trim() === participant.name}
          onClick={() => rename.mutate()}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#1d6ff2] px-4 font-extrabold text-white disabled:opacity-50"
        >
          <Pencil size={15} /> Simpan
        </button>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-[var(--dim)]">
        Nomor WhatsApp adalah identitas akun dan tidak diubah dari sini. Hubungi
        admin bila nomor kamu berganti.
      </p>
      {error && <p className="mt-2 text-sm font-semibold text-[var(--red)]">{error}</p>}
      {msg && <p className="mt-2 text-sm font-semibold text-[var(--green)]">{msg}</p>}
    </section>
  );
}

function ParticipantOrders(props: { participant: Participant; waAdmin: string }) {
  const orders = props.participant.orders;
  return (
    <section className="mt-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft">
      <h2 className="flex items-center gap-2 font-extrabold">
        <KeyRound size={18} className="text-[#1d6ff2]" /> Pesanan &amp; Kode Akses Saya
      </h2>
      {orders.length === 0 ? (
        <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
          Belum ada pesanan. Kode akses Akses Semua kamu akan tampil di sini
          setelah membuat pesanan.
        </p>
      ) : (
        <ul className="mt-3 space-y-2.5">
          {orders.map((order) => (
            <li key={order.code} className="rounded-2xl bg-[var(--surface-2)] p-3.5">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-extrabold">{order.packageTitle}</p>
                  <p className="tnum text-sm font-bold">Kode: {order.code}</p>
                  <p className="text-xs font-semibold text-[var(--dim)]">
                    {new Date(order.createdAt).toLocaleString("id-ID", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="tnum font-extrabold">{rupiah(order.price)}</p>
                  <span
                    className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                      order.status === "confirmed"
                        ? "bg-[var(--green-soft)] text-[var(--green)]"
                        : order.status === "rejected"
                          ? "bg-[var(--red-soft)] text-[var(--red)]"
                          : "bg-[var(--amber-soft)]"
                    }`}
                  >
                    {order.status === "confirmed"
                      ? "Terkonfirmasi"
                      : order.status === "rejected"
                        ? "Ditolak"
                        : "Menunggu konfirmasi"}
                  </span>
                </div>
              </div>
              {order.status === "pending" && props.waAdmin && (
                <a
                  href={waLink(
                    props.waAdmin,
                    `Halo admin, saya ${props.participant.name} sudah memesan ${order.packageTitle} (${rupiah(order.price)}) dengan kode ${order.code}. Berikut bukti pembayarannya.`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#16a34a] px-4 text-sm font-extrabold text-white"
                >
                  <MessageCircle size={16} /> Kirim Bukti via WhatsApp
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function ParticipantAttempts(props: {
  participant: Participant;
  token: string;
  onOpenResult: (res: Result) => void;
}) {
  const [error, setError] = useState("");
  const open = useMutation({
    mutationFn: (attemptId: number) =>
      api.getResult({ attemptId, participantToken: props.token }),
    onSuccess: (res) => props.onOpenResult(res),
    onError: (e) => setError(e.message),
  });
  const attempts = props.participant.attempts;
  return (
    <section className="mt-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-soft">
      <h2 className="flex items-center gap-2 font-extrabold">
        <History size={18} className="text-[#1d6ff2]" /> Riwayat Tryout Saya
      </h2>
      <p className="mt-1 text-sm text-[var(--dim)]">
        Unduh PDF hasil tryoutmu sebagai bahan belajar di rumah.
      </p>
      {error && <p className="mt-2 text-sm font-semibold text-[var(--red)]">{error}</p>}
      {attempts.length === 0 ? (
        <p className="mt-2 text-sm leading-relaxed text-[var(--dim)]">
          Belum ada hasil tryout di akun ini. Kerjakan tryout CPNS gratis untuk
          mulai mengukur kemampuanmu.
        </p>
      ) : (
        <div className="mt-3 space-y-2.5">
          {attempts.slice(0, 10).map((attempt) => (
            <div
              key={attempt.attemptId}
              className="rounded-2xl bg-[var(--surface-2)] p-3.5"
            >
              <button
                type="button"
                disabled={open.isPending}
                onClick={() => open.mutate(attempt.attemptId)}
                aria-label={`Lihat hasil ${attempt.packageTitle} skor ${attempt.score}`}
                className="flex w-full items-center gap-3 text-left disabled:opacity-60"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)]">
                  {attempt.track === "cpns" ? <Landmark size={20} /> : <GraduationCap size={20} />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-extrabold">{attempt.packageTitle}</span>
                  <span className="block text-xs font-semibold text-[var(--dim)]">
                    {attempt.submittedAt
                      ? new Date(attempt.submittedAt).toLocaleString("id-ID", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })
                      : ""}
                  </span>
                </span>
                <span className="tnum font-extrabold">
                  {attempt.track === "snbt"
                    ? snbtEstimate(attempt.score, attempt.maxScore)
                    : attempt.score}
                  {(attempt.track === "cpns" || attempt.track === "skb") && (
                    <span className="text-sm font-semibold text-[var(--dim)]">/{attempt.maxScore}</span>
                  )}
                </span>
                <ChevronRight size={18} className="shrink-0 text-[var(--dim)]" />
              </button>
              <div className="mt-3">
                <DownloadResultButton
                  attemptId={attempt.attemptId}
                  participantToken={props.token}
                  label="Unduh Hasil (PDF)"
                  ariaLabel={`Unduh hasil ${attempt.packageTitle} sebagai PDF`}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-[var(--surface)] px-4 text-sm font-extrabold text-[#1d6ff2] disabled:opacity-60"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function ParticipantLogout(props: {
  token: string;
  onToken: (token: string) => void;
}) {
  const logout = useMutation({
    mutationFn: () => api.logoutParticipant({ token: props.token }),
    onSuccess: () => props.onToken(""),
    onError: () => props.onToken(""),
  });
  return (
    <button
      type="button"
      disabled={logout.isPending}
      onClick={() => logout.mutate()}
      className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-4 text-sm font-extrabold disabled:opacity-60"
    >
      <LogOut size={16} /> {logout.isPending ? "Keluar…" : "Keluar Akun"}
    </button>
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
        Buka semua soal tiap paket — gratis maupun lengkap — beserta kunci dan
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
function AdminView(props: { onBack: () => void }) {
  const queryClient = useQueryClient();
  const [password, setPassword] = useState(
    () => sessionStorage.getItem("tl_admin_pw") ?? "",
  );
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [section, setSection] = useState<
    "orders" | "participants" | "packages" | "preview" | "settings" | "attempts"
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
    queryClient.invalidateQueries({ queryKey: ["participant"] });
    queryClient.invalidateQueries({ queryKey: ["access"] });
  };

  if (!password) {
    const needsSetup = status.data && !status.data.configured;
    return (
      <div className="mx-auto max-w-sm pt-10">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-6">
          <button
            type="button"
            onClick={props.onBack}
            className="mb-4 inline-flex min-h-11 items-center gap-1 rounded-full bg-[var(--surface-2)] px-4 text-sm font-extrabold"
          >
            <ChevronLeft size={16} /> Situs Peserta
          </button>
          <ShieldCheck size={36} className="text-[var(--amber)]" />
          <h1 className="mt-3 text-xl font-extrabold">Panel Admin</h1>
          {status.isPending ? (
            <p className="mt-2 text-sm text-[var(--dim)]">Memeriksa panel admin…</p>
          ) : needsSetup ? (
            <>
              <p className="mt-1 text-sm text-[var(--dim)]">
                Ini pertama kalinya panel admin dibuka. Buat kata sandi admin
                pilihanmu sendiri sekarang — kata sandi ini yang dipakai untuk
                mengatur Akses Semua, mengonfirmasi pesanan, dan melihat peserta.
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
                Khusus pengelola. Masukkan kata sandi admin untuk mengatur
                Akses Semua, mengonfirmasi pesanan, dan melihat peserta.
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
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={props.onBack}
            aria-label="Kembali ke situs peserta"
            className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[var(--surface-2)] px-3.5 text-sm font-extrabold"
          >
            <ChevronLeft size={16} /> Situs Peserta
          </button>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold">
            <Settings size={25} className="text-[var(--amber)]" /> Panel Admin
          </h1>
        </div>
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

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {[
          ["Pendapatan terkonfirmasi", rupiah(data.stats.revenue)],
          ["Pesanan menunggu", String(data.stats.ordersPending)],
          ["Pesanan terkonfirmasi", String(data.stats.ordersConfirmed)],
          ["Peserta terdaftar", String(data.stats.registeredParticipants)],
          ["Tryout selesai", String(data.stats.totalAttempts)],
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
            ["participants", `Peserta (${data.participants.length})`],
            ["packages", "Akses Semua"],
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
        {section === "participants" && <AdminParticipants data={data} />}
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

function AdminParticipants(props: { data: AdminData }) {
  if (props.data.participants.length === 0)
    return (
      <p className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-soft p-6 text-center text-sm text-[var(--dim)]">
        Belum ada peserta terdaftar. Peserta yang daftar dengan nama dan nomor
        WhatsApp akan tampil di sini.
      </p>
    );
  return (
    <div className="space-y-2.5">
      {props.data.participants.map((participant) => (
        <article
          key={participant.id}
          className="flex items-center gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-soft"
        >
          <Avatar name={participant.name} photoUrl={participant.photoUrl} size={48} />
          <div className="min-w-0 flex-1">
            <p className="truncate font-extrabold">{participant.name}</p>
            <p className="tnum text-sm font-semibold text-[var(--dim)]">{participant.whatsapp}</p>
            <p className="text-xs font-semibold text-[var(--dim)]">
              Daftar {new Date(participant.createdAt).toLocaleDateString("id-ID", { dateStyle: "medium" })}
              {" · "}{participant.attemptCount} tryout selesai
            </p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                participant.accessStatus === "active"
                  ? "bg-[var(--green-soft)] text-[var(--green)]"
                  : participant.accessStatus === "pending"
                    ? "bg-[var(--amber-soft)]"
                    : "bg-[var(--surface-2)] text-[var(--dim)]"
              }`}
            >
              {participant.accessStatus === "active"
                ? "Akses aktif"
                : participant.accessStatus === "pending"
                  ? "Menunggu"
                  : "Belum akses"}
            </span>
            <a
              href={waLink(participant.whatsapp, `Halo ${participant.name}, dari admin Tryout Lulus.`)}
              target="_blank"
              rel="noreferrer"
              aria-label={`Chat WhatsApp ${participant.name}`}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 text-sm font-extrabold"
            >
              <MessageCircle size={15} /> WhatsApp
            </a>
          </div>
        </article>
      ))}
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
      <p className="text-sm leading-relaxed text-[var(--dim)]">
        Cukup satu pembayaran Akses Semua untuk membuka semuanya. Ubah harga
        di sini bila perlu; harga baru langsung tampil ke peserta.
      </p>
      {props.data.packages
        .filter((pkg) => pkg.slug === "akses-semua")
        .map((pkg) => (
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
  const [skbApotekerSoal, setSkbApotekerSoal] = useState<"80" | "100">(
    props.data.settings.skbApotekerSoal === "80" ? "80" : "100",
  );
  const [skbAsistenApotekerSoal, setSkbAsistenApotekerSoal] = useState<
    "80" | "100"
  >(props.data.settings.skbAsistenApotekerSoal === "80" ? "80" : "100");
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
        skbApotekerSoal,
        skbAsistenApotekerSoal,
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
            placeholder="Contoh: Akses Semua sekali bayar!"
            className={inputCls}
          />
        </label>
        <label className="mt-3 block text-sm font-bold">
          Jumlah soal SKB Apoteker (belum terverifikasi resmi 80/100)
          <select
            aria-label="Jumlah soal SKB Apoteker"
            value={skbApotekerSoal}
            onChange={(e) => setSkbApotekerSoal(e.target.value === "80" ? "80" : "100")}
            className={inputCls}
          >
            <option value="100">100 soal (maks 500)</option>
            <option value="80">80 soal (maks 400)</option>
          </select>
        </label>
        <label className="mt-3 block text-sm font-bold">
          Jumlah soal SKB Asisten Apoteker (belum terverifikasi resmi 80/100)
          <select
            aria-label="Jumlah soal SKB Asisten Apoteker"
            value={skbAsistenApotekerSoal}
            onChange={(e) =>
              setSkbAsistenApotekerSoal(e.target.value === "80" ? "80" : "100")
            }
            className={inputCls}
          >
            <option value="100">100 soal (maks 500)</option>
            <option value="80">80 soal (maks 400)</option>
          </select>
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
