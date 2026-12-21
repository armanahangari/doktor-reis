import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Stage, applyStoredChrome } from "@/components/chrome";
import { COPY, type Lang } from "@/lib/game/content";
import { clearRun, loadSettings, saveSettings, type Settings } from "@/lib/game/storage";

export const Route = createFileRoute("/settings")({ component: SettingsPage });

function SettingsPage() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [note, setNote] = useState("");

  useEffect(() => {
    const s = applyStoredChrome();
    // Force Persian only
    if (s.lang !== "fa") {
      const forced = { ...s, lang: "fa" as Lang };
      saveSettings(forced);
      setSettings(forced);
    } else {
      setSettings(s);
    }
  }, []);

  if (!settings) {
    return (
      <Stage nav>
        <div />
      </Stage>
    );
  }

  const lang: Lang = "fa";
  const t = COPY[lang];

  function update(patch: Partial<Settings>) {
    const next = { ...settings!, ...patch, lang: "fa" as Lang };
    setSettings(next);
    saveSettings(next);
  }

  return (
    <Stage nav>
      <header className="px-5 pt-6">
        <h1 className="text-3xl font-extrabold">{t.settings}</h1>
      </header>
      <div className="mx-5 mt-6 space-y-3">
        <Row label={t.sound} on={settings.sound} onToggle={() => update({ sound: !settings.sound })} />
        <Row label={t.vibrate} on={settings.vibrate} onToggle={() => update({ vibrate: !settings.vibrate })} />
        <Row label={t.visual} on={settings.visual} onToggle={() => update({ visual: !settings.visual })} />
        <Row label={t.dark} on={settings.theme === "dark"} onToggle={() => update({ theme: settings.theme === "dark" ? "light" : "dark" })} />
        <button
          type="button"
          onClick={() => {
            clearRun();
            setNote(t.cleared);
          }}
          className="flex h-14 w-full items-center justify-center rounded-2xl bg-red text-base font-extrabold text-white"
        >
          {t.clear}
        </button>
        {note ? <p className="text-center text-sm font-bold text-mute">{note}</p> : null}
      </div>
    </Stage>
  );
}

function Row({ label, on, onToggle }: { label: string; on: boolean; onToggle: () => void }) {
  return (
    <div className="flex items-center justify-between rounded-card bg-surface px-4 py-4 shadow-card">
      <span className="font-extrabold">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={onToggle}
        className={`relative h-8 w-14 rounded-full ${on ? "bg-green" : "bg-line"}`}
      >
        <span
          className={`absolute top-1 size-6 rounded-full bg-white shadow-card transition-all ${on ? "start-7" : "start-1"}`}
        />
      </button>
    </div>
  );
}
