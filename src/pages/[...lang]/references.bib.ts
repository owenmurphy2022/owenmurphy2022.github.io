import type { APIRoute } from "astro";
import { getContent } from "@data";
import { getLocaleStaticPaths } from "@i18n/config";
import scholarData from "@data/scholar.json";
import { mergePublications } from "@lib/publications/merge";

export const prerender = true;

export function getStaticPaths() {
  return getLocaleStaticPaths();
}

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang === "zh" ? "zh" : "en";
  const content = getContent(lang);
  const { papers } = mergePublications(
    [
      ...content.publications.published,
      ...content.publications.underReview,
      ...content.publications.manuscripts,
      ...content.publications.inProgress,
      ...content.publications.talks,
    ],
    scholarData,
    lang,
  );

  const bibtexEntries = papers
    .filter((p) => p.bibtex)
    .map((p) => p.bibtex)
    .join("\n\n");

  return new Response(bibtexEntries, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
