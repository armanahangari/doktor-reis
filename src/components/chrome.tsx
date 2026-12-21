import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Settings, Trophy } from "lucide-react";
import type { ReactNode } from "react";
import { COPY, type Lang } from "@/lib/game/content";
import { loadSettings } from "@/lib/game/storage";

export function Stage({ children, nav = false }: { children: ReactNode; nav?: boolean }) {
  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <div className={`mx-auto flex min-h-dvh w-full max-w-[430px] flex-col ${nav ? "pb-28" : ""}`}>
        {children}
      </div>
      {nav ? <Dock /> : null}
    </div>
  );
}

function Dock() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const lang: Lang = typeof document !== "undefined" && document.documentElement.lang === "en" ? "en" : "fa";
  const t = COPY[lang];
  const items = [
    { to: "/", label: t.home, icon: Home },
    { to: "/record", label: t.record, icon: Trophy },
    { to: "/settings", label: t.settings, icon: Settings },
  ] as const;

  return (
    <nav className="fixed inset-x-0 bottom-4 z-20 mx-auto flex w-[min(92%,380px)] items-center justify-around rounded-full bg-surface px-2 py-2 shadow-card">
      {items.map((item) => {
        const active = path === item.to;
        const Icon = item.icon;
        return (
          <Link
            key={item.to}
            to={item.to}
            className={`flex min-h-12 min-w-16 flex-col items-center justify-center gap-0.5 rounded-full px-4 text-[11px] font-bold ${
              active ? "bg-violet text-white" : "text-mute"
            }`}
          >
            <Icon className="size-5" strokeWidth={2.4} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Back({ to = "/" }: { to?: string }) {
  return (
    <Link
      to={to}
      className="grid size-11 place-items-center rounded-full bg-surface text-ink shadow-card"
      aria-label="back"
    >
      <span className="text-lg font-bold leading-none">‹</span>
    </Link>
  );
}

export function applyStoredChrome() {
  const settings = loadSettings();
  document.documentElement.dataset.theme = settings.theme === "dark" ? "dark" : "";
  document.documentElement.lang = settings.lang;
  document.documentElement.dir = settings.lang === "fa" ? "rtl" : "ltr";
  return settings;
}
