import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Stage, applyStoredChrome } from "@/components/chrome";
import { COPY, CRISES, PILLARS, SCENARIOS, type Lang, type Pillar, type Scenario } from "@/lib/game/content";
import {
  blip,
  clearRun,
  defaultMeters,
  loadBest,
  loadRun,
  loadSettings,
  saveBest,
  saveScoreEntry,
  saveRun,
  scoreOf,
  type Meters,
  type Run,
} from "@/lib/game/storage";

type Search = { fresh?: boolean };

export const Route = createFileRoute("/play")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    fresh: search.fresh === true || search.fresh === "true",
  }),
  component: Play,
});

type Phase =
  | { kind: "card"; scenario: Scenario; crisis: boolean }
  | { kind: "over"; reason: string; score: number };

function Play() {
  const fresh = Route.useSearch().fresh;
  const [lang, setLang] = useState<Lang>("fa");
  const [meters, setMeters] = useState<Meters>(defaultMeters);
  const [turn, setTurn] = useState(0);
  const [phase, setPhase] = useState<Phase | null>(null);
  const [visual, setVisual] = useState(true);
  const [best, setBest] = useState(0);
  const [bag, setBag] = useState<{ used: number[]; index: number; crisis: number | null }>({
    used: [],
    index: 0,
    crisis: null,
  });

  useEffect(() => {
    const settings = applyStoredChrome();
    setLang(settings.lang);
    setVisual(settings.visual);
    setBest(loadBest());
    const saved = fresh ? null : loadRun();
    if (saved) {
      setMeters(saved.meters);
      setTurn(saved.turn);
      setBag({ used: saved.used, index: saved.index, crisis: saved.crisis });
      const scenario = saved.crisis != null ? CRISES[saved.crisis] : SCENARIOS[saved.index];
      setPhase({ kind: "card", scenario: scenario ?? nextScenario(saved.used).scenario, crisis: saved.crisis != null });
      return;
    }
    const first = nextScenario([]);
    const run: Run = { meters: defaultMeters(), turn: 0, used: first.used, index: first.index, crisis: null };
    saveRun(run);
    setMeters(run.meters);
    setTurn(0);
    setBag({ used: first.used, index: first.index, crisis: null });
    setPhase({ kind: "card", scenario: first.scenario, crisis: false });
  }, [fresh]);

  function restart() {
    const first = nextScenario([]);
    const meters0 = defaultMeters();
    saveRun({ meters: meters0, turn: 0, used: first.used, index: first.index, crisis: null });
    setMeters(meters0);
    setTurn(0);
    setBag({ used: first.used, index: first.index, crisis: null });
    setPhase({ kind: "card", scenario: first.scenario, crisis: false });
  }

  function choose(option: 0 | 1) {
    if (!phase || phase.kind !== "card") return;
    const settings = loadSettings();
    if (settings.sound) blip();
    if (settings.vibrate && navigator.vibrate) navigator.vibrate(18);

    const delta = phase.scenario.impact[option];
    const nextMeters = { ...meters };
    (Object.keys(delta) as Pillar[]).forEach((key) => {
      nextMeters[key] = Math.max(0, Math.min(100, Math.round(nextMeters[key] + delta[key])));
    });
    const nextTurn = turn + 1;
    setMeters(nextMeters);
    setTurn(nextTurn);

    const dead = (Object.keys(nextMeters) as Pillar[]).find((key) => nextMeters[key] <= 0);
    if (dead) {
      const score = scoreOf(nextTurn);
      saveScoreEntry(score, nextMeters);
      setBest(Math.max(loadBest(), score));
      clearRun();
      const reason = COPY[settings.lang].reasons[dead];
      setPhase({ kind: "over", reason, score });
      return;
    }

    const rollCrisis = phase.crisis === false && nextTurn > 2 && Math.random() < 0.18;
    if (rollCrisis) {
      const crisisIndex = Math.floor(Math.random() * CRISES.length);
      const run: Run = { meters: nextMeters, turn: nextTurn, used: bag.used, index: bag.index, crisis: crisisIndex };
      saveRun(run);
      setBag({ ...bag, crisis: crisisIndex });
      setPhase({ kind: "card", scenario: CRISES[crisisIndex], crisis: true });
      return;
    }

    const picked = nextScenario(bag.used);
    const run: Run = { meters: nextMeters, turn: nextTurn, used: picked.used, index: picked.index, crisis: null };
    saveRun(run);
    setBag({ used: picked.used, index: picked.index, crisis: null });
    setPhase({ kind: "card", scenario: picked.scenario, crisis: false });
  }

  const t = COPY[lang];

  return (
    <Stage>
      <header className="flex items-center justify-between px-5 pt-5">
        <Link to="/" className="grid size-11 place-items-center rounded-full bg-surface shadow-card" aria-label={t.menu}>
          <span className="text-xl leading-none font-bold">‹</span>
        </Link>
        <div className="text-center">
          <p className="text-[11px] font-bold tracking-widest text-mute uppercase">{t.score}</p>
          <p className="text-3xl leading-none font-extrabold text-score">{scoreOf(turn)}</p>
        </div>
        <span className="grid size-11 place-items-center rounded-full bg-surface text-xs font-extrabold text-mute shadow-card">
          {lang === "fa" ? toFa(turn + 1) : turn + 1}
        </span>
      </header>

      <div className="mx-5 mt-4 rounded-card bg-surface p-4 shadow-card">
        <div className="space-y-2.5">
          {PILLARS.map((pillar) => {
            const value = meters[pillar.key];
            const alert = visual && (value < 20 || value > 80);
            return (
              <div key={pillar.key} className={alert ? "meter-alert" : undefined}>
                <div className="mb-1 flex items-center justify-between text-xs font-bold">
                  <span>{lang === "fa" ? pillar.fa : pillar.en}</span>
                  <span className={value < 20 ? "text-red" : value > 80 ? "text-green" : "text-mute"}>
                    {lang === "fa" ? toFa(value) : value}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-line">
                  <div className={`h-full rounded-full ${pillar.bar}`} style={{ width: `${value}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pt-6 pb-8">
        {phase?.kind === "over" ? (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <p className="text-sm font-bold tracking-widest text-red uppercase">{t.over}</p>
            <p className="mt-4 max-w-xs text-base leading-7 font-semibold text-ink/75">{phase.reason}</p>
            <p className="mt-3 text-sm font-semibold text-mute">
              {t.best}: {best}
            </p>
            <button
              type="button"
              onClick={restart}
              className="mt-8 inline-flex h-14 items-center rounded-2xl bg-green px-8 text-base font-extrabold text-white"
            >
              {t.again}
            </button>
          </div>
        ) : phase ? (
          <>
            {phase.kind === "card" && phase.crisis ? (
              <p className="mb-3 self-center rounded-full bg-gold px-4 py-1 text-xs font-extrabold text-ink">{t.crisis}</p>
            ) : null}
            <p className="text-center text-sm font-extrabold text-violet">
              {phase.kind === "card" ? phase.scenario.role[lang] : ""}
            </p>
            <h1 className="mt-2 text-center text-[1.55rem] leading-snug font-extrabold text-ink">
              {phase.kind === "card" ? phase.scenario[lang].title : ""}
            </h1>
            <p className="mt-2 text-center text-[15px] leading-7 font-semibold text-ink/75">
              {phase.kind === "card" ? phase.scenario[lang].body : ""}
            </p>
            <div className="mt-6 space-y-3">
              {phase.kind === "card"
                ? phase.scenario[lang].choices.map((choice, index) => (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => choose(index as 0 | 1)}
                      className={`flex h-16 w-full items-center gap-3 rounded-2xl px-3 text-white shadow-card ${
                        index === 0 ? "bg-green" : "bg-red"
                      }`}
                    >
                      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/25 text-sm font-extrabold">
                        {index === 0 ? "A" : "B"}
                      </span>
                      <span className="flex-1 text-center text-[15px] leading-6 font-bold">{choice}</span>
                      <span className="size-9 shrink-0" />
                    </button>
                  ))
                : null}
            </div>
          </>
        ) : null}
      </div>
    </Stage>
  );
}

function nextScenario(used: number[]) {
  let pool = SCENARIOS.map((_, index) => index).filter((index) => !used.includes(index));
  let nextUsed = used;
  if (pool.length === 0) {
    pool = SCENARIOS.map((_, index) => index);
    nextUsed = [];
  }
  const index = pool[Math.floor(Math.random() * pool.length)] ?? 0;
  return { scenario: SCENARIOS[index], index, used: [...nextUsed, index] };
}

function toFa(n: number) {
  return String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}
