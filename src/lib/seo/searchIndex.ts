import { getAllResolvedChapters } from "@/registry/index";
import { getAllFormulaSheets } from "@/lib/formulas";
import { GLOSSARY_TERMS } from "@/lib/seo/glossaryData";
import { getChapterSeo, getFormulaSheetSeo } from "@/lib/seo/topicSeoRegistry";
import { stripMathDelimiters } from "@/lib/mathText";

export interface SearchIndexItem {
  id: string;
  kind: "chapter" | "formula" | "glossary";
  title: string;
  subtitle: string;
  badge: string;
  href: string;
  accentHex: string;
  keywords: string[];
}

export function buildSearchIndex(): SearchIndexItem[] {
  const chapters = getAllResolvedChapters();
  const sheets = getAllFormulaSheets();
  const byId = new Map(chapters.map((c) => [c.chapter.id, c]));

  const chapterItems: SearchIndexItem[] = chapters.map((resolved) => {
    const { volume, module: mod, chapter, route } = resolved;
    const seo = getChapterSeo(resolved);
    const cleanTitle = stripMathDelimiters(chapter.title);
    const cleanSub = stripMathDelimiters(chapter.subtitle);
    const labNames = chapter.labs.map((l) => stripMathDelimiters(l.title));

    return {
      id: `ch-${chapter.id}`,
      kind: "chapter",
      title: cleanTitle,
      subtitle: cleanSub,
      badge: `Ch. ${chapter.id} · ${volume.shortTitle ?? volume.title}`,
      href: route,
      accentHex: chapter.accentHex ?? mod.accentHex ?? volume.accentHex,
      keywords: Array.from(
        new Set([
          chapter.id,
          seo.seoTitle,
          ...(seo.searchAliases ?? []),
          ...seo.keywords,
          ...labNames,
          stripMathDelimiters(mod.title),
          volume.title,
        ])
      ),
    };
  });

  const formulaItems: SearchIndexItem[] = sheets.map((sheet) => {
    const seo = getFormulaSheetSeo(sheet);
    return {
      id: `fm-${sheet.slug}`,
      kind: "formula",
      title: sheet.title,
      subtitle: stripMathDelimiters(sheet.subtitle),
      badge: `Formula Sheet · ${sheet.volumeLabel}`,
      href: `/formulas/${sheet.slug}`,
      accentHex: sheet.accentHex,
      keywords: Array.from(
        new Set([
          sheet.shortTitle,
          seo.seoTitle,
          ...seo.keywords,
          ...sheet.sections.map((s) => stripMathDelimiters(s.title)),
        ])
      ),
    };
  });

  const glossaryItems: SearchIndexItem[] = GLOSSARY_TERMS.map((entry) => {
    const resolved = byId.get(entry.chapterId);
    return {
      id: `gl-${entry.slug}`,
      kind: "glossary",
      title: entry.term,
      subtitle: entry.visualDefinition,
      badge: `Glossary · ${entry.category}`,
      href: `/glossary#${entry.slug}`,
      accentHex:
        resolved?.chapter.accentHex ?? resolved?.volume.accentHex ?? "#8D9FCE",
      keywords: [entry.term, entry.category, entry.slug.replace(/-/g, " ")],
    };
  });

  return [...chapterItems, ...formulaItems, ...glossaryItems];
}
