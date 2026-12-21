import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Stage, applyStoredChrome } from "@/components/chrome";
import { COPY, PILLARS, type Lang } from "@/lib/game/content";
import { loadBest, loadLeaderboard, type ScoreEntry } from "@/lib/game/storage";

export const Route = createFileRoute("/record")({ component: RecordPage });

function RecordPage() {
  const [lang] = useState<Lang>("fa");
  const [best, setBest] = useState(0);
  const [board, setBoard] = useState<ScoreEntry[]>([]);

  useEffect(() => {
    applyStoredChrome();
    setBest(loadBest());
    setBoard(loadLeaderboard());
  }, []);

  const t = COPY[lang];

  return (
    <div className="min-h-dvh" style={{ background: "linear-gradient(180deg, #e0ebff 0%, #eef1f6 40%)" }}>
      <Stage nav>
        <header className="px-5 pt-6 text-center">
          <p className="text-xs font-bold tracking-widest text-mute uppercase">{t.best}</p>
          <p className="mt-2 text-6xl font-extrabold text-score">{best}</p>
          <p className="mt-2 text-sm font-semibold text-mute">{best ? t.survived : t.none}</p>
        </header>

        <div className="mx-5 mt-8 space-y-4">
          {board.length === 0 ? (
            <div className="rounded-card bg-white/90 px-5 py-8 text-center text-sm font-semibold text-mute shadow-card">
              هنوز رکوردی ثبت نشده
            </div>
          ) : (
            board.map((entry, i) => (
              <div
                key={i}
                className={`rounded-card bg-white p-5 shadow-card ${i === 0 ? "ring-2 ring-violet/25" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold text-mute">رتبه {i + 1}</span>
                  <span className="text-2xl font-extrabold text-score">{entry.score}</span>
                </div>
                {i === 0 && (
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    {PILLARS.map((p) => (
                      <div key={p.key} className="rounded-xl bg-[#eef1f6] px-3 py-2">
                        <p className="text-[11px] font-bold text-mute">{p.fa}</p>
                        <p className="text-lg font-extrabold">{entry.meters[p.key] ?? 0}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        <div className="mx-5 mt-8 mb-4">
          <Link
            to="/play"
            search={{ fresh: true }}
            className="flex h-16 items-center justify-center rounded-2xl bg-green text-lg font-extrabold text-white shadow-card"
          >
            {t.play}
          </Link>
        </div>
      </Stage>
    </div>
  );
}
