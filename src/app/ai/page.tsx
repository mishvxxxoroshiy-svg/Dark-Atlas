import type { Metadata } from "next";
import { cookies } from "next/headers";
import { dict, normalizeLocale } from "@/lib/i18n";
import { AiPanel } from "./ai-panel";
import { SourceDiscovery } from "./source-discovery";

export const metadata: Metadata = {
  title: "AI",
};

export default async function AiPage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const d = dict(locale);
  const t = d.ui;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <p className="atlas-kicker text-primary">RESEARCH INTERFACE / INDEPENDENT ENGINE</p><h1 className="mt-3 font-display text-4xl font-semibold tracking-wide sm:text-5xl">{d.nav.ai}</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t.aiOfflineNote}</p>

      <AiPanel
        locale={locale}
        labels={{
          askAi: t.askAi,
          askPlaceholder: t.askPlaceholder,
          aiOfflineNote: t.aiOfflineNote,
          aiProvider: t.aiProvider,
          aiNoKeys: t.aiNoKeys,
          aiError: t.aiError,
          aiBadQuestion: t.aiBadQuestion,
          aiConfigured: t.aiConfigured,
          aiNotConfigured: t.aiNotConfigured,
          loading: t.loading,
        }}
      />

      <SourceDiscovery />

      <section className="atlas-panel mt-10 rounded-sm p-5 sm:p-6">
        <h2 className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          {t.aiModules}
        </h2>
        <p className="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground/80">
          {t.aiDisclaimer}
        </p>
      </section>
    </div>
  );
}
