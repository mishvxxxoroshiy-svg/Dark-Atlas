import type { Metadata } from "next";
import { AtlasMap } from "@/components/atlas/atlas-map";
import { dict, normalizeLocale } from "@/lib/i18n";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Атлас",
};

export default async function AtlasPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const m = dict(locale).map;

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 lg:py-10">
      <div className="corner-frame mb-6 flex flex-wrap items-end justify-between gap-3 border border-white/[0.07] bg-gradient-to-r from-white/[0.035] to-transparent p-5 sm:p-6">
        <div>
          <div><p className="atlas-kicker text-primary">FIELD / GEOGRAPHIC INTELLIGENCE</p><h1 className="mt-2 font-display text-3xl font-semibold tracking-wide sm:text-4xl">{m.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{m.subtitle}</p></div>
        </div>
        <div className="hidden font-mono text-[9px] uppercase tracking-[0.25em] text-muted-foreground/60 sm:block">
          DARK ATLAS · GEO
        </div>
      </div>
      <AtlasMap initialCategory={cat} />
    </div>
  );
}
