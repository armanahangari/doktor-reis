import { createFileRoute, Link } from "@tanstack/react-router";
import { Info, Play, Settings, Trophy } from "lucide-react";
import { useEffect, useState } from "react";
import { Stage, applyStoredChrome } from "@/components/chrome";
import { COPY, type Lang } from "@/lib/game/content";
import { loadBest, loadRun, scoreOf } from "@/lib/game/storage";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [lang] = useState<Lang>("fa");
  const [hasRun, setHasRun] = useState(false);
  const [best, setBest] = useState(0);
  const [turn, setTurn] = useState(0);
  const [loading, setLoading] = useState(() => {
    if (typeof window === "undefined") return true;
    return !sessionStorage.getItem("md-loaded");
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    applyStoredChrome();
    const run = loadRun();
    setHasRun(Boolean(run));
    setTurn(run?.turn ?? 0);
    setBest(loadBest());

    if (!loading) return;

    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 18 + 8;
      if (p >= 100) {
        p = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          sessionStorage.setItem("md-loaded", "1");
          setLoading(false);
        }, 350);
      } else {
        setProgress(Math.min(99, Math.floor(p)));
      }
    }, 160);
    return () => clearInterval(interval);
  }, [loading]);

  const t = COPY[lang];
  const progressBar = Math.min(100, (turn / 40) * 100);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas">
        <img
          src="/logo-full.png"
          alt="دکتر رئیس"
          className="mb-5 h-20 w-auto max-w-[280px] object-contain"
        />
        <h1 className="mb-8 text-2xl font-extrabold tracking-tight">{t.app}</h1>
        <div className="h-2.5 w-48 overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-violet transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-3 text-sm font-bold text-mute">{progress}٪</p>
      </div>
    );
  }

  return (
    <Stage nav>
      <header className="flex items-center justify-between px-5 pt-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">{t.app}</h1>
          <p className="mt-1 text-xs font-bold tracking-widest text-mute uppercase">{t.ready}</p>
        </div>
        <img
          src="/logo-full.png"
          alt="دکتر رئیس"
          className="h-16 w-auto max-w-[220px] object-contain"
        />
      </header>

      <section className="mx-5 mt-6 overflow-hidden rounded-card bg-violet p-5 text-white shadow-card">
        <p className="text-sm font-semibold text-white/80">{t.dailyHint}</p>
        <h2 className="mt-1 text-2xl font-extrabold">{t.daily}</h2>
        <Link
          to="/play"
          search={{ fresh: true }}
          className="mt-5 inline-flex h-12 items-center rounded-full bg-white px-7 text-base font-extrabold text-violet"
        >
          {t.play}
        </Link>
      </section>

      {hasRun && (
        <>
          <h2 className="mx-5 mt-7 mb-3 text-lg font-extrabold">{t.resumeTitle}</h2>
          <Link
            to="/play"
            search={{ fresh: false }}
            className="mx-5 flex items-center gap-3 rounded-card bg-surface p-4 shadow-card"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-blue text-white">
              <Play className="size-5" fill="currentColor" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-extrabold">{t.resumeBody}</span>
              <span className="mt-2 block h-2 overflow-hidden rounded-full bg-line">
                <span className="block h-full rounded-full bg-green" style={{ width: `${progressBar}%` }} />
              </span>
            </span>
            <span className="text-sm font-extrabold text-score">{scoreOf(turn)}</span>
          </Link>
        </>
      )}

      <h2 className="mx-5 mt-7 mb-3 text-lg font-extrabold">{t.sections}</h2>

      <div className="mx-5 flex flex-col gap-3">
        <Tile to="/play" search={{ fresh: true }} tone="bg-green" icon={<Play className="size-6" />} label={t.start} />
        <Tile to="/record" tone="bg-blue" icon={<Trophy className="size-6" />} label={t.record} />
        <Tile to="/settings" tone="bg-gold" icon={<Settings className="size-6" />} label={t.settings} ink />
        <Tile to="/about" tone="bg-red" icon={<Info className="size-6" />} label={t.about} />
      </div>

      <p className="mx-5 mt-8 mb-6 text-center text-xs leading-6 text-mute">
        {t.credit}
        <br />
        {t.copy}
      </p>
    </Stage>
  );
}

function Tile({
  to,
  search,
  tone,
  icon,
  label,
  ink = false,
}: {
  to: string;
  search?: { fresh: boolean };
  tone: string;
  icon: React.ReactNode;
  label: string;
  ink?: boolean;
}) {
  return (
    <Link
      to={to}
      search={search}
      className={`flex h-16 items-center gap-4 rounded-card px-5 shadow-card ${tone} ${ink ? "text-ink" : "text-white"}`}
    >
      <span className="grid size-10 place-items-center rounded-xl bg-white/20">
        {icon}
      </span>
      <span className="text-base font-extrabold">{label}</span>
    </Link>
  );
}
