import type { PublicationEntry } from "@data/en/publications";

interface ScholarPaperMetadata {
  citations?: number;
  authors?: string | readonly (string | { name?: string })[];
  venue?: string;
  year?: number | string;
  date?: string;
  dateSort?: string;
  url?: string;
  paperUrl?: string;
  arxivUrl?: string;
  abstract?: string;
  title?: string;
  status?: string;
  tags?: string | readonly string[];
  keywords?: string | readonly string[];
  bibtex?: string;
}

type ScholarPaper = number | ScholarPaperMetadata;

export interface ScholarData {
  papers?: Record<string, ScholarPaper>;
  totalCitations?: number;
  hIndex?: number;
  i10Index?: number;
  updatedAt?: string | null;
}

export interface PublicationMetrics {
  total: number;
  hIndex: number;
  i10Index: number;
}

export function normalizeTitle(title: string): string {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(title: string): string {
  const slug = title
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
  if (slug) return slug;

  return Array.from(title)
    .reduce(
      (hash, character) => (hash * 31 + (character.codePointAt(0) ?? 0)) >>> 0,
      0,
    )
    .toString(36);
}

function finiteNumber(value: unknown): number | undefined {
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : undefined;
}

function asString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function asStringArray(value: unknown): string[] {
  if (typeof value === "string") return value ? [value] : [];
  if (!Array.isArray(value)) return [];

  return value.flatMap((item) => {
    if (typeof item === "string" && item.trim()) return [item.trim()];
    if (item && typeof item === "object" && "name" in item) {
      const name = asString(item.name);
      if (name) return [name];
    }
    return [];
  });
}

function hasScholarMetadata(paper: unknown): paper is ScholarPaperMetadata {
  return (
    typeof paper === "object" &&
    paper !== null &&
    Object.entries(paper).some(
      ([key, value]) =>
        key !== "citations" &&
        value !== undefined &&
        value !== null &&
        value !== "",
    )
  );
}

function convertScholarPaper(
  title: string,
  data: ScholarPaperMetadata,
): PublicationEntry {
  const authors = asStringArray(data.authors);
  const date = asString(data.dateSort) ?? asString(data.date);
  const yearValue = data.year ?? date?.slice(0, 4);
  const year = Number(yearValue);
  const dateSort =
    date ?? (Number.isFinite(year) && year > 0 ? `${year}-01` : "0000-00");
  const venue = asString(data.venue) ?? "Google Scholar";

  return {
    id: `scholar-${slugify(title)}`,
    title: asString(data.title) ?? title,
    authors: authors.map((name) => ({
      name,
      ...(/owen|murphy|李晓党/i.test(name) ? { self: true } : {}),
    })),
    venue,
    year: Number.isFinite(year) && year > 0 ? year : 0,
    dateSort,
    citations: finiteNumber(data.citations) ?? 0,
    summary: asString(data.abstract) ?? "",
    status: asString(data.status) ?? "Published",
    categories: [],
    tags: asStringArray(data.tags ?? data.keywords),
    ...(asString(data.bibtex) ? { bibtex: asString(data.bibtex) } : {}),
    ...(asString(data.arxivUrl) ? { arxivUrl: asString(data.arxivUrl) } : {}),
    ...(asString(data.paperUrl ?? data.url)
      ? { paperUrl: asString(data.paperUrl ?? data.url) }
      : {}),
  };
}

function getFallbackMetrics(
  papers: readonly PublicationEntry[],
): PublicationMetrics {
  const citationCounts = papers
    .map((paper) => paper.citations)
    .sort((a, b) => b - a);

  return {
    total: citationCounts.reduce((sum, citations) => sum + citations, 0),
    hIndex: citationCounts.reduce(
      (hIndex, citations, index) =>
        citations >= index + 1 ? index + 1 : hIndex,
      0,
    ),
    i10Index: citationCounts.filter((citations) => citations >= 10).length,
  };
}

export function mergePublications(
  manualPapers: readonly PublicationEntry[],
  scholarData: ScholarData,
  _lang: "en" | "zh",
): {
  papers: PublicationEntry[];
  metrics: PublicationMetrics;
  syncDate: string;
} {
  const scholarByTitle = new Map(
    Object.entries(scholarData.papers ?? {}).map(([title, paper]) => [
      normalizeTitle(title),
      paper,
    ]),
  );
  const matchedTitles = new Set<string>();

  const papers = manualPapers.map((paper) => {
    const normalizedTitle = normalizeTitle(paper.title);
    const scholarPaper = scholarByTitle.get(normalizedTitle);
    matchedTitles.add(normalizedTitle);

    const citations =
      finiteNumber(
        typeof scholarPaper === "number"
          ? scholarPaper
          : scholarPaper?.citations,
      ) ?? paper.citations;
    const metadata = hasScholarMetadata(scholarPaper)
      ? scholarPaper
      : undefined;
    const paperUrl =
      !paper.paperUrl && metadata
        ? (asString(metadata.paperUrl) ?? asString(metadata.url))
        : undefined;
    const arxivUrl =
      !paper.arxivUrl && metadata ? asString(metadata.arxivUrl) : undefined;

    return {
      ...paper,
      citations,
      ...(paperUrl ? { paperUrl } : {}),
      ...(arxivUrl ? { arxivUrl } : {}),
    };
  });

  for (const [title, scholarPaper] of Object.entries(
    scholarData.papers ?? {},
  )) {
    const normalizedTitle = normalizeTitle(title);
    if (
      matchedTitles.has(normalizedTitle) ||
      !hasScholarMetadata(scholarPaper)
    ) {
      continue;
    }
    papers.push(convertScholarPaper(title, scholarPaper));
  }

  papers.sort(
    (a, b) => b.citations - a.citations || b.dateSort.localeCompare(a.dateSort),
  );

  const fallbackMetrics = getFallbackMetrics(papers);
  const metrics = {
    total: finiteNumber(scholarData.totalCitations) ?? fallbackMetrics.total,
    hIndex: finiteNumber(scholarData.hIndex) ?? fallbackMetrics.hIndex,
    i10Index: finiteNumber(scholarData.i10Index) ?? fallbackMetrics.i10Index,
  };

  return {
    papers,
    metrics,
    syncDate:
      typeof scholarData.updatedAt === "string"
        ? (scholarData.updatedAt.match(/^\d{4}-\d{2}-\d{2}/)?.[0] ?? "")
        : "",
  };
}
