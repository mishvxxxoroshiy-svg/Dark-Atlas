import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/lib/articles";
import { CATEGORIES, CONFIDENCE_STYLE, getCategory } from "@/lib/categories";
import { dict, normalizeLocale } from "@/lib/i18n";
import { pick, type CategoryId } from "@/lib/types";
import { cookies } from "next/headers";

export const metadata: Metadata = {
  title: "Архив",
};

export default async function ArchivePage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const cookieStore = await cookies();
  const locale = normalizeLocale(cookieStore.get("da-locale")?.value);
  const t = dict(locale).ui;

  const params = await searchParams;
  const selectedCategory = CATEGORIES.some((category) => category.id === params.category)
    ? (params.category as CategoryId)
    : null;
  const sorted = [...ARTICLES]
    .filter((article) => !selectedCategory || article.category === selectedCategory)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <p className="atlas-kicker text-primary">DOCUMENTS / REFERENCE ARCHIVE</p><h1 className="mt-3 font-display text-4xl font-semibold tracking-wide sm:text-5xl">{dict(locale).nav.archive}</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{t.archiveLead}</p>

      <section className="mt-7" aria-label={t.categories}>
        <div className="mb-3 flex items-center justify-between gap-3">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{t.categories}</h2>
          <Link href="/archive" className={`font-mono text-[9px] uppercase tracking-[0.16em] ${!selectedCategory ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}>
            {t.all} · {ARTICLES.length}
          </Link>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const count = ARTICLES.filter((article) => article.category === category.id).length;
            const active = selectedCategory === category.id;
            return (
              <Link key={category.id} href={`/archive?category=${category.id}`} className={`border p-3 transition-colors ${active ? "border-primary/50 bg-primary/[0.08]" : "border-border/60 bg-card/20 hover:border-primary/30"}`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[8px] tracking-[0.16em]" style={{ color: category.color }}>{category.code}</span>
                  <span className="font-mono text-[9px] text-muted-foreground">{count.toString().padStart(2, "0")}</span>
                </div>
                <p className="mt-2 text-xs font-medium">{pick(category.name, locale)}</p>
                <p className="mt-1 line-clamp-2 text-[10px] leading-4 text-muted-foreground">{pick(category.description, locale)}</p>
              </Link>
            );
          })}
        </div>
      </section>
      {selectedCategory && <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-primary">{pick(getCategory(selectedCategory).name, locale)} / {sorted.length} materials</p>}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {sorted.map((a) => {
          const cat = getCategory(a.category);
          const conf = CONFIDENCE_STYLE[a.confidence];
          return (
            <article
              key={a.id}
              className="corner-frame group relative overflow-hidden rounded-sm border border-white/[0.075] bg-gradient-to-br from-white/[0.045] to-transparent p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:bg-white/[0.035]"
            >
              {a.coverImage && (
                <div className="relative -mx-5 -mt-5 mb-5 aspect-[16/9] overflow-hidden border-b border-white/[0.08] sm:-mx-6 sm:-mt-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.coverImage.src} alt={pick(a.coverImage.alt, locale)} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080b10]/70 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 font-mono text-[8px] uppercase tracking-[0.2em] text-white/75">FIELD IMAGE / ILLUSTRATION</span>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-[0.2em]">
                <span style={{ color: cat.color }}>{pick(cat.name, locale)}</span>
                <span className="text-muted-foreground/50">·</span>
                <span className="text-muted-foreground">{a.date}</span>
                <span className="text-muted-foreground/50">·</span>
                <span className="text-muted-foreground">
                  {a.readMinutes} {t.minutes}
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-medium leading-snug tracking-wide">
                <Link href={`/archive/${a.slug}`} className="hover:text-primary/90">
                  {pick(a.title, locale)}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {pick(a.excerpt, locale)}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border/50 pt-3">
                <span
                  className={`border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] ${conf.className}`}
                >
                  {pick(conf.label, locale)}
                </span>
                {a.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-border/60 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
                <Link
                  href={`/archive/${a.slug}`}
                  className="ml-auto font-mono text-[10px] uppercase tracking-[0.2em] text-primary/90 hover:text-primary"
                >
                  {t.readMore} →
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-10 border-t border-border/50 pt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/60">
        {t.countArticles}: {sorted.length} · {t.categories}: {CATEGORIES.length}
      </div>
    </div>
  );
}
