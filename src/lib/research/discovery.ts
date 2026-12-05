export interface DiscoveredSource {
  id: string;
  title: string;
  year: number | null;
  authors: string[];
  publisher: string | null;
  doi: string | null;
  url: string;
  provider: "OpenAlex" | "Crossref";
  kind: "scholarly_work";
}

function safeText(value: unknown, max = 500): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function authorsFromOpenAlex(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 6).map((item) => {
    if (!item || typeof item !== "object") return "";
    const author = (item as { author?: { display_name?: unknown } }).author;
    return safeText(author?.display_name, 120);
  }).filter(Boolean);
}

function authorsFromCrossref(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 6).map((item) => {
    if (!item || typeof item !== "object") return "";
    const author = item as { given?: unknown; family?: unknown };
    return [safeText(author.given, 80), safeText(author.family, 80)].filter(Boolean).join(" ");
  }).filter(Boolean);
}

async function fetchJson(url: string): Promise<unknown> {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(12_000),
    cache: "no-store",
  });
  if (!response.ok) throw new Error(`source-provider-${response.status}`);
  return response.json();
}

/**
 * Public scholarly discovery only. This function does not receive private case
 * records, documents, names or evidence. Callers must pass a general research
 * topic and explain that provider queries leave DARK ATLAS.
 */
export async function discoverPublicSources(query: string): Promise<DiscoveredSource[]> {
  const normalized = query.trim().replace(/\s+/g, " ");
  if (normalized.length < 3 || normalized.length > 180) return [];

  const encoded = encodeURIComponent(normalized);
  const [openAlexResult, crossrefResult] = await Promise.allSettled([
    fetchJson(`https://api.openalex.org/works?search=${encoded}&per-page=6&select=id,doi,title,publication_year,authorships,primary_location`),
    fetchJson(`https://api.crossref.org/works?query.bibliographic=${encoded}&rows=6&select=DOI,title,published-print,author,container-title,URL`),
  ]);

  const results: DiscoveredSource[] = [];
  if (openAlexResult.status === "fulfilled") {
    const data = openAlexResult.value as { results?: unknown[] };
    for (const raw of (data.results ?? []).slice(0, 6)) {
      if (!raw || typeof raw !== "object") continue;
      const item = raw as {
        id?: unknown; doi?: unknown; title?: unknown; publication_year?: unknown;
        authorships?: unknown; primary_location?: { landing_page_url?: unknown; source?: { display_name?: unknown } };
      };
      const title = safeText(item.title);
      const url = safeText(item.doi) || safeText(item.primary_location?.landing_page_url) || safeText(item.id);
      if (!title || !url) continue;
      const doi = safeText(item.doi).replace(/^https?:\/\/doi\.org\//, "");
      results.push({
        id: `openalex:${safeText(item.id, 180)}`,
        title,
        year: typeof item.publication_year === "number" ? item.publication_year : null,
        authors: authorsFromOpenAlex(item.authorships),
        publisher: safeText(item.primary_location?.source?.display_name, 180) || null,
        doi: doi || null,
        url: doi ? `https://doi.org/${doi}` : url,
        provider: "OpenAlex",
        kind: "scholarly_work",
      });
    }
  }

  if (crossrefResult.status === "fulfilled") {
    const data = crossrefResult.value as { message?: { items?: unknown[] } };
    for (const raw of (data.message?.items ?? []).slice(0, 6)) {
      if (!raw || typeof raw !== "object") continue;
      const item = raw as {
        DOI?: unknown; title?: unknown; author?: unknown; URL?: unknown;
        "published-print"?: { "date-parts"?: number[][] }; "container-title"?: unknown;
      };
      const title = Array.isArray(item.title) ? safeText(item.title[0]) : "";
      const doi = safeText(item.DOI);
      const year = item["published-print"]?.["date-parts"]?.[0]?.[0];
      const url = doi ? `https://doi.org/${doi}` : safeText(item.URL);
      if (!title || !url) continue;
      results.push({
        id: `crossref:${doi || url}`,
        title,
        year: typeof year === "number" ? year : null,
        authors: authorsFromCrossref(item.author),
        publisher: Array.isArray(item["container-title"]) ? safeText(item["container-title"][0], 180) || null : null,
        doi: doi || null,
        url,
        provider: "Crossref",
        kind: "scholarly_work",
      });
    }
  }

  const seen = new Set<string>();
  return results.filter((item) => {
    const key = (item.doi || item.title).toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  }).slice(0, 10);
}
