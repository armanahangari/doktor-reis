import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Stage, applyStoredChrome } from "@/components/chrome";
import { COPY, type Lang } from "@/lib/game/content";

export const Route = createFileRoute("/about")({ component: AboutPage });

function AboutPage() {
  const [lang] = useState<Lang>("fa");

  useEffect(() => {
    applyStoredChrome();
  }, []);

  const t = COPY[lang] as typeof COPY.fa & { about4?: string };

  return (
    <Stage nav>
      <header className="px-5 pt-6">
        <h1 className="text-3xl font-extrabold">{t.about}</h1>
      </header>
      <article className="mx-5 mt-6 rounded-card bg-surface p-6 shadow-card">
        <h2 className="text-xl font-extrabold">{t.aboutTitle}</h2>
        <p className="mt-4 text-[15px] leading-8 font-semibold text-ink/80">{t.about1}</p>
        <p className="mt-3 text-[15px] leading-8 font-semibold text-ink/80">{t.about2}</p>
        <p className="mt-3 text-[15px] leading-8 font-semibold text-ink/80">{t.about3}</p>
        {t.about4 ? (
          <p className="mt-4 rounded-xl bg-canvas px-4 py-3 text-[14px] leading-7 font-semibold text-ink/70">
            {t.about4}
          </p>
        ) : null}
      </article>
      <p className="mx-5 mt-6 text-center">
        <a href="/privacy.html" className="text-sm font-bold text-violet underline">
          سیاست حریم خصوصی
        </a>
      </p>
      <p className="mx-5 mt-4 text-center text-xs leading-6 text-mute">
        {t.credit}
        <br />
        {t.copy}
      </p>
    </Stage>
  );
}
