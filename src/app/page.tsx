import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  Compass,
  Database,
  FileText,
  Globe2,
  Network,
  Radio,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";
import { CATEGORIES } from "@/lib/categories";
import { LOCATIONS } from "@/lib/locations";
import { INVESTIGATIONS } from "@/lib/investigations";
import { ARTICLES } from "@/lib/articles";
import { GRAPH_ENTITIES } from "@/lib/graph";
import { dict, normalizeLocale } from "@/lib/i18n";
import { pick } from "@/lib/types";
import { cookies } from "next/headers";

export default async function HomePage() {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;
  const nav = dict(locale).nav;
  const cat = dict(locale).categories;

  const activeCases = INVESTIGATIONS.filter((item) => item.status === "active").length;
  const latest = [...ARTICLES]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 3);

  const stats = [
    { label: t.markers, value: LOCATIONS.length, icon: Globe2 },
    { label: t.activeCases, value: activeCases, icon: FileText },
    { label: t.entities, value: GRAPH_ENTITIES.length, icon: Network },
    { label: t.documents, value: ARTICLES.length, icon: Database },
  ];

  const modules = [
    { href: "/atlas", label: nav.atlas, detail: t.exploreMap, icon: Compass, index: "01" },
    { href: "/investigations", label: nav.investigations, detail: t.casesLead, icon: ScanSearch, index: "02" },
    { href: "/archive", label: nav.archive, detail: t.archiveLead, icon: Database, index: "03" },
    { href: "/graph", label: nav.graph, detail: t.graphLead, icon: Network, index: "04" },
  ];

  return (
    <div className="overflow-hidden">
      <section className="relative isolate border-b border-white/[0.07]">
        <div className="grid-bg absolute inset-0 -z-20" aria-hidden />
        <div className="noise-bg pointer-events-none absolute inset-0 -z-10 opacity-30" aria-hidden />
        <div className="absolute -right-48 -top-64 -z-10 h-[38rem] w-[38rem] rounded-full border border-sky-300/[0.08] [box-shadow:0_0_140px_hsl(205_70%_45%_/_0.08)]" aria-hidden />
        <div className="absolute -right-24 -top-40 -z-10 h-[26rem] w-[26rem] rounded-full border border-primary/15" aria-hidden />

        <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,0.8fr)] lg:items-center lg:gap-16 lg:py-24">
          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-primary" />
              <p className="atlas-kicker text-primary/90">DARK ATLAS / {dict(locale).brandTagline}</p>
            </div>
            <h1 className="mt-7 max-w-4xl font-display text-[clamp(3.5rem,10vw,7.8rem)] font-semibold uppercase leading-[0.86] tracking-[-0.055em] text-foreground">
              DARK
              <span className="block bg-gradient-to-r from-primary via-rose-300 to-sky-300 bg-clip-text text-transparent">
                ATLAS
              </span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
              {t.heroLead}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/atlas"
                className="group inline-flex min-h-12 items-center gap-3 rounded-sm border border-primary/60 bg-primary px-5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground shadow-[0_10px_36px_hsl(350_70%_35%_/_0.2)] transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                {t.heroCta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/investigations"
                className="inline-flex min-h-12 items-center gap-3 rounded-sm border border-white/10 bg-white/[0.035] px-5 text-xs font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-sky-300/30 hover:bg-white/[0.07]"
              >
                {t.heroCtaSecondary}
                <ArrowDownRight className="h-4 w-4 text-sky-300" />
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" /> {t.statusPublished}</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-sky-300" /> {t.sources}</span>
              <span className="inline-flex items-center gap-2"><Radio className="h-3.5 w-3.5 text-primary" /> {t.aiModules}</span>
            </div>
          </div>

          <aside className="relative mx-auto w-full max-w-md lg:ml-auto">
            <div className="atlas-glass corner-frame relative overflow-hidden rounded-sm border border-white/10 p-5 sm:p-6">
              <div className="absolute inset-x-0 top-0 h-px atlas-hairline" />
              <div className="flex items-center justify-between">
                <span className="atlas-kicker text-primary">FIELD INTELLIGENCE</span>
                <span className="atlas-kicker">DA / 001</span>
              </div>
              <div className="relative mx-auto my-7 flex aspect-square max-w-[17rem] items-center justify-center">
                <div className="absolute inset-2 rounded-full border border-sky-200/10" />
                <div className="absolute inset-7 rounded-full border border-dashed border-primary/30" />
                <div className="absolute inset-[4.25rem] rounded-full border border-sky-200/15" />
                <div className="absolute h-44 w-44 rounded-full bg-sky-400/[0.08] blur-3xl" />
                <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-sky-200/20 bg-gradient-to-br from-sky-200/[0.09] via-slate-900/70 to-primary/10 shadow-[0_0_70px_hsl(205_70%_45%_/_0.12)]">
                  <Compass className="h-16 w-16 text-sky-100/80" strokeWidth={0.8} />
                </div>
                <span className="absolute left-5 top-14 h-2 w-2 rounded-full bg-primary shadow-[0_0_14px_hsl(350_80%_60%)]" />
                <span className="absolute bottom-10 right-7 h-1.5 w-1.5 rounded-full bg-sky-200 shadow-[0_0_12px_#7dd3fc]" />
                <span className="absolute right-2 top-20 h-1 w-1 rounded-full bg-primary" />
                <span className="absolute bottom-3 left-10 atlas-kicker">51° N / 59° E</span>
              </div>
              <div className="atlas-hairline h-px opacity-70" />
              <div className="mt-5 grid grid-cols-2 gap-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="atlas-panel rounded-sm p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="atlas-kicker text-[8px]">{stat.label}</span>
                      <stat.icon className="h-3.5 w-3.5 text-sky-200/65" />
                    </div>
                    <div className="mt-2 font-display text-2xl font-semibold tabular-nums text-foreground">{stat.value.toLocaleString(locale)}</div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-[10px] leading-relaxed text-muted-foreground">
                {t.overview} · {t.graphLead}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="atlas-kicker text-primary">EXPLORE THE SYSTEM</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-wide sm:text-3xl">{t.sections}</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">{t.heroLead}</p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((module) => (
            <Link
              key={module.href}
              href={module.href}
              className="group atlas-panel relative min-h-48 overflow-hidden rounded-sm p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-white/[0.045]"
            >
              <span className="absolute right-4 top-4 font-mono text-[10px] tracking-[0.2em] text-muted-foreground/60">{module.index}</span>
              <module.icon className="h-6 w-6 text-sky-200/75 transition-colors group-hover:text-primary" strokeWidth={1.4} />
              <h3 className="mt-8 font-display text-lg font-medium tracking-wide">{module.label}</h3>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{module.detail}</p>
              <ArrowRight className="absolute bottom-5 right-5 h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.018]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-18">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="atlas-kicker text-primary">INDEX / 08</p>
              <h2 className="mt-3 font-display text-2xl font-semibold tracking-wide">{t.categories}</h2>
            </div>
            <Link href="/atlas" className="hidden items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground sm:inline-flex">
              {t.exploreMap}<ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-7 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`/atlas?cat=${category.id}`}
                className="group flex min-h-20 items-center gap-4 rounded-sm border border-white/[0.055] bg-black/20 px-4 py-3 transition-colors hover:border-white/15 hover:bg-white/[0.035]"
              >
                <span className="font-mono text-[10px] tracking-[0.16em]" style={{ color: category.color }}>{category.code}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{pick(category.name, locale)}</span>
                  <span className="mt-1 block line-clamp-1 text-[11px] text-muted-foreground">{pick(category.description, locale)}</span>
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50 transition-all group-hover:translate-x-1 group-hover:text-primary" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="atlas-kicker text-primary">LATEST RECORDS</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-wide">{t.latestMaterials}</h2>
          </div>
          <Link href="/archive" className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground">
            {t.readMore}<ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          {latest.map((article, index) => (
            <Link
              key={article.id}
              href={`/archive/${article.slug}`}
              className="group relative overflow-hidden rounded-sm border border-white/[0.07] bg-gradient-to-br from-white/[0.045] to-transparent p-5 transition-all hover:-translate-y-1 hover:border-primary/35"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="atlas-kicker" style={{ color: CATEGORIES.find((category) => category.id === article.category)?.color }}>
                  {cat[article.category]}
                </span>
                <span className="font-mono text-[9px] text-muted-foreground">0{index + 1} / {article.readMinutes} {t.minutes}</span>
              </div>
              <h3 className="mt-6 font-display text-lg font-medium leading-snug tracking-wide transition-colors group-hover:text-primary/90">
                {pick(article.title, locale)}
              </h3>
              <p className="mt-3 line-clamp-3 text-xs leading-6 text-muted-foreground">{pick(article.excerpt, locale)}</p>
              <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-4">
                <span className="atlas-kicker">{article.date}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
