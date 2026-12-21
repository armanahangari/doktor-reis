import type { Lang, Pillar } from "./content";

export type Meters = Record<Pillar, number>;

export type Run = {
  meters: Meters;
  turn: number;
  used: number[];
  index: number;
  crisis: number | null;
};

export type Settings = {
  sound: boolean;
  vibrate: boolean;
  visual: boolean;
  theme: "light" | "dark";
  lang: Lang;
};

export type ScoreEntry = {
  score: number;
  meters: Meters;
  date: string;
};

const RUN = "md-run";
const BEST = "md-best";
const LEADERBOARD = "md-leaderboard";
const SET = "md-settings";

export const defaultMeters = (): Meters => ({
  budget: 50,
  clinical: 50,
  compliance: 50,
  satisfaction: 50,
});

export const defaultSettings = (): Settings => ({
  sound: true,
  vibrate: true,
  visual: true,
  theme: "light",
  lang: "fa",
});

function read<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function loadRun(): Run | null {
  const run = read<Run>(RUN);
  if (!run || !run.meters) return null;
  return run;
}

export function saveRun(run: Run) {
  localStorage.setItem(RUN, JSON.stringify(run));
}

export function clearRun() {
  localStorage.removeItem(RUN);
}

export function loadBest(): number {
  const n = read<number>(BEST);
  return typeof n === "number" ? n : 0;
}

export function saveBest(score: number) {
  const prev = loadBest();
  if (score > prev) localStorage.setItem(BEST, JSON.stringify(score));
}

export function loadLeaderboard(): ScoreEntry[] {
  const list = read<ScoreEntry[]>(LEADERBOARD);
  if (!Array.isArray(list)) return [];
  return list.slice(0, 3);
}

export function saveScoreEntry(score: number, meters: Meters) {
  const entry: ScoreEntry = {
    score,
    meters: { ...meters },
    date: new Date().toISOString(),
  };
  const list = loadLeaderboard();
  list.push(entry);
  list.sort((a, b) => b.score - a.score);
  const top = list.slice(0, 3);
  localStorage.setItem(LEADERBOARD, JSON.stringify(top));
  if (score > loadBest()) {
    localStorage.setItem(BEST, JSON.stringify(score));
  }
}

export function loadSettings(): Settings {
  return { ...defaultSettings(), ...(read<Partial<Settings>>(SET) ?? {}) };
}

export function saveSettings(settings: Settings) {
  localStorage.setItem(SET, JSON.stringify(settings));
  localStorage.setItem("md-theme", settings.theme);
  localStorage.setItem("md-lang", settings.lang);
  document.documentElement.dataset.theme = settings.theme === "dark" ? "dark" : "";
  document.documentElement.lang = settings.lang;
  document.documentElement.dir = settings.lang === "fa" ? "rtl" : "ltr";
}

/** Score is simply the number of turns/questions survived */
export function scoreOf(turn: number) {
  return turn;
}

export function blip() {
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = 660;
  gain.gain.value = 0.04;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
  osc.stop(ctx.currentTime + 0.13);
}
