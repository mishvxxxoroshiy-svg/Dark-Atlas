import Link from "next/link";
import {
  ArrowDownRight, ArrowRight, Compass, Database, FileText, Globe2,
  Network, Radio, ScanSearch, ShieldCheck, Waves, Orbit, Fingerprint,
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
  const latest = [...ARTICLES].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);
  const stats = [
    { label: t.markers, value: LOCATIONS.length, icon: Globe2 },
    { label: t.activeCases, value: activeCases, icon: FileText },
    { label: t.entities, value: GRAPH_ENTITIES.length, icon: Network },
    { label: t.documents, value: ARTICLES.length, icon: Database },
  ];
  const modules = [
    { href: "/atlas", label: nav.atlas, detail: t.exploreMap, icon: Compass, index: "01", code: "FIELD MAP" },
    { href: "/investigations", label: nav.investigations, detail: t.casesLead, icon: ScanSearch, index: "02", code: "CASE FILES" },
    { href: "/archive", label: nav.archive, detail: t.archiveLead, icon: Database, index: "03", code: "DOCUMENTS" },
    { href: "/graph", label: nav.graph, detail: t.graphLead, icon: Network, index: "04", code: "CONNECTIONS" },
  ];

  return (
    <div className="overflow-hidden">
      <section className="relative isolate border-b border-white/[0.07]">
        <div className="atlas-hero-grid absolute inset-0 -z-20" aria-hidden />
        <div className="noise-bg pointer-events-none absolute inset-0 -z-10 opacity-25" aria-hidden />
        <div className="pointer-events-none absolute -right-44 -top-44 -z-10 h-[42rem] w-[42rem] rounded-full atlas-orbit" aria-hidden />
        <div className="pointer-events-none absolute right-[-7rem] top-[-7rem] -z-10 h-[29rem] w-[29rem] rounded-full border border-primary/15" aria-hidden />
        <div className="mx-auto grid max-w-[88rem] gap-12 px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:py-24">
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-primary" />
              <p className="atlas-kicker text-primary/90">AN OPEN INDEX OF THE UNEXPLAINED</p>
            </div>
            <h1 className="mt-7 max-w-4xl font-display text-[clamp(3.8rem,10vw,8.8rem)] font-semibold uppercase leading-[0.79] tracking-[-0.065em] text-foreground">
              DARK
              <span className="block bg-gradient-to-r from-[#f1eee6] via-[#9fc8d5] to-[#e45b6a] bg-clip-text pb-2 text-transparent">ATLAS<span className="text-primary">.</span></span>
            </h1>
            <p className="mt-9 max-w-[38rem] text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">{t.heroLead}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/atlas" className="group inline-flex min-h-12 items-center gap-3 rounded-sm border border-primary/65 bg-primary px-5 text-[11px] font-semibold uppercase tracking-[0.17em] text-primary-foreground shadow-[0_12px_38px_hsl(352_66%_35%_/_0.22)] transition-all hover:-translate-y-0.5 hover:bg-primary/90">
                {t.heroCta}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/investigations" className="inline-flex min-h-12 items-center gap-3 rounded-sm border border-white/10 bg-white/[0.035] px-5 text-[11px] font-semibold uppercase tracking-[0.17em] text-foreground transition-colors hover:border-sky-200/30 hover:bg-white/[0.07]">
                {t.heroCtaSecondary}<ArrowDownRight className="h-4 w-4 text-sky-200" />
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-[9px] font-mono uppercase tracking-[0.19em] text-muted-foreground">
              <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />{t.statusPublished}</span>
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-sky-200" />{t.sources}</span>
              <span className="inline-flex items-center gap-2"><Radio className="h-3.5 w-3.5 text-primary" />{t.aiModules}</span>
            </div>
          </div>

          <aside className="relative mx-auto w-full max-w-[34rem] lg:ml-auto">
            <div className="atlas-surface corner-frame relative overflow-hidden rounded-sm p-5 sm:p-7">
              <div className="absolute inset-x-0 top-0 h-px atlas-rule" />
              <div className="flex items-center justify-between">
                <span className="atlas-kicker text-sky-200">ATLAS / LIVE INDEX</span>
                <span className="atlas-kicker">VOL. 001 — 2026</span>
              </div>
              <div className="relative mx-auto my-5 flex aspect-[1.12] max-w-[25rem] items-center justify-center overflow-hidden">
                <div className="absolute inset-[5%] rounded-full border border-sky-100/10" />
                <div className="absolute inset-[13%] rounded-full border border-dashed border-primary/25" />
                <div className="absolute inset-[23%] rounded-full border border-sky-100/15" />
                <div className="absolute inset-[34%] rounded-full border border-sky-100/10" />
                <div className="absolute h-56 w-56 rounded-full bg-sky-300/[0.08] blur-3xl" />
                <div className="absolute inset-x-[16%] top-1/2 h-px bg-gradient-to-r from-transparent via-sky-100/25 to-transparent" />
                <div className="absolute inset-y-[12%] left-1/2 w-px bg-gradient-to-b from-transparent via-sky-100/20 to-transparent" />
                <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-sky-100/25 bg-[radial-gradient(circle_at_35%_30%,rgba(154,204,220,.18),rgba(12,19,28,.94)_68%)] shadow-[0_0_80px_hsl(199_65%_55%_/_0.13)]">
                  <Orbit className="h-[4.5rem] w-[4.5rem] text-sky-100/75" strokeWidth={0.75} />
                  <span className="absolute -right-1 top-5 h-2 w-2 rounded-full bg-primary shadow-[0_0_15px_hsl(352_80%_65%)]" />
                </div>
                <span className="absolute left-[10%] top-[24%] font-mono text-[8px] tracking-[0.2em] text-sky-100/50">N 51°</span>
                <span className="absolute bottom-[18%] right-[8%] font-mono text-[8px] tracking-[0.2em] text-sky-100/50">E 059°</span>
                <span className="absolute bottom-[8%] left-[9%] atlas-kicker">SIGNAL / 001</span>
                <span className="absolute right-[8%] top-[13%] flex items-center gap-2 atlas-kicker"><Waves className="h-3 w-3 text-primary" /> TRACE ACTIVE</span>
              </div>
              <div className="atlas-rule h-px opacity-70" />
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-sm border border-white/[0.07] bg-black/20 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="atlas-kicker text-[7px] leading-3">{stat.label}</span>
                      <stat.icon className="h-3 w-3 text-sky-100/55" />
                    </div>
                    <div className="atlas-number mt-2 font-display text-2xl font-semibold text-foreground">{stat.value.toLocaleString(locale)}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between gap-3 text-[9px] font-mono uppercase tracking-[0.15em] text-muted-foreground">
                <span className="inline-flex items-center gap-2"><Fingerprint className="h-3.5 w-3.5 text-primary" />{t.overview}</span>
                <span>FACTS / HYPOTHESES / SOURCES</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-[88rem] px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div><p className="atlas-kicker text-primary">NAVIGATE THE UNKNOWN</p><h2 className="mt-3 font-display text-2xl font-semibold tracking-wide sm:text-3xl">{t.sections}</h2></div>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">{t.heroLead}</p>
        </div>
        <div className="mt-9 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {modules.map((module) => (
            <Link key={module.href} href={module.href} className="atlas-editorial-card group relative min-h-[15rem] overflow-hidden rounded-sm p-5 sm:p-6">
              <div className="flex items-center justify-between"><span className="atlas-kicker text-sky-100/55">{module.code}</span><span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground/60">{module.index}</span></div>
              <module.icon className="mt-9 h-7 w-7 text-sky-100/70 transition-colors group-hover:text-primary" strokeWidth={1.25} />
              <h3 className="mt-7 font-display text-xl font-medium tracking-wide">{module.label}</h3>
              <p className="mt-2 max-w-[18rem] text-xs leading-relaxed text-muted-foreground">{module.detail}</p>
              <ArrowRight className="absolute bottom-6 right-6 h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
              <span className="pointer-events-none absolute -bottom-12 -right-5 font-display text-[9rem] font-bold leading-none text-white/[0.018]">{module.index}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.018]">
        <div className="mx-auto max-w-[88rem] px-4 py-16 sm:px-6 lg:py-20">
          <div className="flex items-center justify-between gap-4">
            <div><p className="atlas-kicker text-primary">CLASSIFICATION / 08</p><h2 className="mt-3 font-display text-2xl font-semibold tracking-wide">{t.categories}</h2></div>
            <Link href="/atlas" className="hidden items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground sm:inline-flex">{t.exploreMap}<ArrowRight className="h-3.5 w-3.5" /></Link>
          </div>
          <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category) => (
              <Link key={category.id} href={`/atlas?cat=${category.id}`} className="group flex min-h-20 items-center gap-4 rounded-sm border border-white/[0.055] bg-black/20 px-4 py-3 transition-colors hover:border-sky-200/25 hover:bg-white/[0.035]">
                <span className="font-mono text-[10px] tracking-[0.16em]" style={{ color: category.color }}>{category.code}</span>
                <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{pick(category.name, locale)}</span><span className="mt-1 block line-clamp-1 text-[11px] text-muted-foreground">{pick(category.description, locale)}</span></span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50 transition-all group-hover:translate-x-1 group-hover:text-sky-100" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[88rem] px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex items-end justify-between gap-4"><div><p className="atlas-kicker text-primary">LATEST RECORDS</p><h2 className="mt-3 font-display text-2xl font-semibold tracking-wide">{t.latestMaterials}</h2></div><Link href="/archive" className="inline-flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground">{t.readMore}<ArrowRight className="h-3.5 w-3.5" /></Link></div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {latest.map((article, index) => (
            <Link key={article.id} href={`/archive/${article.slug}`} className="atlas-editorial-card group relative overflow-hidden rounded-sm p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3"><span className="atlas-kicker" style={{ color: CATEGORIES.find((category) => category.id === article.category)?.color }}>{cat[article.category]}</span><span className="font-mono text-[9px] text-muted-foreground">0{index + 1} / {article.readMinutes} {t.minutes}</span></div>
              <h3 className="mt-7 font-display text-lg font-medium leading-snug tracking-wide transition-colors group-hover:text-sky-100">{pick(article.title, locale)}</h3>
              <p className="mt-3 line-clamp-3 text-xs leading-6 text-muted-foreground">{pick(article.excerpt, locale)}</p>
              <div className="mt-7 flex items-center justify-between border-t border-white/[0.07] pt-4"><span className="atlas-kicker">{article.date}</span><ArrowRight className="h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-[linear-gradient(110deg,hsl(220_20%_9%_/_0.72),hsl(220_20%_6%_/_0.35))]">
        <div className="mx-auto max-w-[88rem] px-4 py-14 sm:px-6 lg:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="atlas-kicker text-primary">BEYOND THE MAP / PLATFORM SYSTEMS</p>
              <h2 className="mt-3 max-w-xl font-display text-2xl font-semibold tracking-wide sm:text-3xl">
                {locale === "en" ? "A research environment, not a collection of pages." : locale === "kk" ? "Беттер жиынтығы емес, зерттеу ортасы." : "Не набор страниц, а единая исследовательская среда."}
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
              {locale === "en"
                ? "Explore source records, compare competing explanations and discuss open questions. VANTA remains a separate character; the research engine remains accountable to evidence."
                : locale === "kk"
                  ? "Дереккөздерді зерттеңіз, түрлі түсіндірмелерді салыстырыңыз және ашық сұрақтарды талқылаңыз. VANTA — жеке тұлға, ал зерттеу жүйесі дәлелдерге сүйенеді."
                  : "Изучайте первоисточники, сопоставляйте версии и обсуждайте открытые вопросы. VANTA остаётся отдельной личностью, а исследовательский движок отвечает за работу с доказательствами."}
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Link href="/sources" className="group atlas-panel rounded-sm p-5 transition-colors hover:border-sky-200/30 hover:bg-white/[0.045]">
              <span className="atlas-kicker text-sky-100/65">05 / PROVENANCE</span>
              <h3 className="mt-4 font-display text-lg tracking-wide">{nav.sources}</h3>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">{t.sources} · {t.openOriginal}</p>
              <ArrowRight className="mt-5 h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
            <Link href="/forum" className="group atlas-panel rounded-sm p-5 transition-colors hover:border-sky-200/30 hover:bg-white/[0.045]">
              <span className="atlas-kicker text-sky-100/65">06 / COMMUNITY</span>
              <h3 className="mt-4 font-display text-lg tracking-wide">{nav.community}</h3>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">{t.forumLead}</p>
              <ArrowRight className="mt-5 h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
            <Link href="/ai" className="group atlas-panel rounded-sm p-5 transition-colors hover:border-sky-200/30 hover:bg-white/[0.045]">
              <span className="atlas-kicker text-sky-100/65">07 / RESEARCH ENGINE</span>
              <h3 className="mt-4 font-display text-lg tracking-wide">{nav.ai}</h3>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">{t.aiDisclaimer}</p>
              <ArrowRight className="mt-5 h-4 w-4 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
            <Link href="/vanta" className="group relative overflow-hidden rounded-sm border border-primary/25 bg-[radial-gradient(ellipse_at_90%_10%,hsl(352_55%_35%_/_0.2),transparent_55%),linear-gradient(145deg,hsl(220_20%_12%_/_0.9),hsl(222_24%_6%_/_0.96))] p-5 transition-colors hover:border-primary/50">
              <span className="atlas-kicker text-primary/90">08 / CHARACTER SPACE</span>
              <h3 className="mt-4 font-display text-lg tracking-[0.12em]">VANTA</h3>
              <p className="mt-2 text-xs leading-6 text-muted-foreground">
                {locale === "en" ? "An independent character with her own memory boundaries and shared core." : locale === "kk" ? "Өз жадының шекаралары мен ортақ өзегі бар тәуелсіз тұлға." : "Самостоятельная личность со своими границами памяти и единым ядром."}
              </p>
              <ArrowRight className="mt-5 h-4 w-4 text-primary transition-all group-hover:translate-x-1" />
              <span className="pointer-events-none absolute -bottom-10 -right-2 font-display text-8xl text-white/[0.025]">V</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
