"use client";

import { useState } from "react";
import { ExternalLink, Search, ShieldAlert } from "lucide-react";
import { useLocale } from "@/lib/locale-context";

type Source = {
  id: string;
  title: string;
  year: number | null;
  authors: string[];
  publisher: string | null;
  doi: string | null;
  url: string;
  provider: "OpenAlex" | "Crossref";
};

const labels = {
  ru: { title: "Поиск научных источников", lead: "Поиск по открытым библиографическим каталогам OpenAlex и Crossref. Это поиск метаданных, а не проверка достоверности публикации.", placeholder: "Например: Tunguska airburst modelling", search: "Найти источники", loading: "Поиск…", noResults: "Источники не найдены. Попробуйте изменить запрос.", error: "Поиск временно недоступен. Попробуйте позже.", external: "Запрос отправляется во внешние каталоги. Не вводите имена частных лиц, номера дел, адреса или сведения из личного расследования.", signIn: "Для поиска нужно войти в аккаунт." },
  en: { title: "Scholarly source discovery", lead: "Search open bibliographic catalogues OpenAlex and Crossref. This discovers metadata; it does not verify a publication's claims.", placeholder: "For example: Tunguska airburst modelling", search: "Find sources", loading: "Searching…", noResults: "No sources found. Try another query.", error: "Search is temporarily unavailable. Try again later.", external: "Queries are sent to external catalogues. Do not enter private names, case numbers, addresses or details from a personal investigation.", signIn: "Sign in to search." },
  kk: { title: "Ғылыми дереккөздерді іздеу", lead: "OpenAlex және Crossref ашық библиографиялық каталогтарынан іздеу. Бұл метадеректерді табады, бірақ жарияланым тұжырымдарын тексермейді.", placeholder: "Мысалы: Tunguska airburst modelling", search: "Дереккөздерді табу", loading: "Іздеу…", noResults: "Дереккөз табылмады. Сұрауды өзгертіңіз.", error: "Іздеу уақытша қолжетімсіз.", external: "Сұрау сыртқы каталогтарға жіберіледі. Жеке адамдардың атын, іс нөмірін, мекенжайды немесе жеке тергеу деректерін енгізбеңіз.", signIn: "Іздеу үшін аккаунтқа кіріңіз." },
} as const;

export function SourceDiscovery() {
  const { locale } = useLocale();
  const t = labels[locale] ?? labels.ru;
  const [query, setQuery] = useState("");
  const [sources, setSources] = useState<Source[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "auth" | "empty" | "done">("idle");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (query.trim().length < 3) return;
    setStatus("loading");
    setSources([]);
    try {
      const response = await fetch("/api/research/discover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      if (response.status === 401) {
        setStatus("error");
        return;
      }
      if (!response.ok) throw new Error("search-failed");
      const data = await response.json() as { sources?: Source[] };
      const found = data.sources ?? [];
      setSources(found);
      setStatus(found.length ? "done" : "empty");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="mt-8 border border-border/70 bg-card/[0.12] p-5 sm:p-6">
      <p className="atlas-kicker text-primary">OPEN KNOWLEDGE / SOURCE DISCOVERY</p>
      <h2 className="mt-2 font-display text-xl font-medium">{t.title}</h2>
      <p className="mt-2 max-w-3xl text-xs leading-6 text-muted-foreground">{t.lead}</p>
      <div className="mt-4 flex gap-2 border border-amber-500/20 bg-amber-500/[0.04] p-3">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300/80" />
        <p className="text-[11px] leading-5 text-muted-foreground">{t.external}</p>
      </div>
      <form onSubmit={submit} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input value={query} onChange={(event) => setQuery(event.target.value)} minLength={3} maxLength={180} placeholder={t.placeholder} className="h-11 min-w-0 flex-1 border border-border bg-background/70 px-3 text-sm outline-none focus:border-primary/50" />
        <button type="submit" disabled={status === "loading" || query.trim().length < 3} className="flex h-11 items-center justify-center gap-2 border border-primary/40 bg-primary/10 px-5 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground hover:bg-primary/20 disabled:opacity-50"><Search className="h-3.5 w-3.5" />{status === "loading" ? t.loading : t.search}</button>
      </form>
      {status === "error" && <p className="mt-4 text-xs text-destructive">{t.error}</p>}\n      {status === "auth" && <p className="mt-4 text-xs text-muted-foreground">{t.signIn}</p>}
      {status === "empty" && <p className="mt-4 text-xs text-muted-foreground">{t.noResults}</p>}
      {sources.length > 0 && <div className="mt-5 space-y-2">{sources.map((source) => <article key={source.id} className="border border-border/60 bg-background/40 p-4"><div className="flex flex-wrap items-center justify-between gap-2"><span className="font-mono text-[8px] uppercase tracking-[0.16em] text-primary">{source.provider} · {source.year ?? "Year unknown"}</span><a href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground">Open source <ExternalLink className="h-3 w-3" /></a></div><h3 className="mt-2 text-sm font-medium leading-snug">{source.title}</h3>{source.authors.length > 0 && <p className="mt-1 text-[10px] text-muted-foreground">{source.authors.join(", ")}</p>}{source.publisher && <p className="mt-1 text-[10px] text-muted-foreground/70">{source.publisher}</p>}</article>)}</div>}
    </section>
  );
}
