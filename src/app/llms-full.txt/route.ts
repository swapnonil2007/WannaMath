import { getAllResolvedChapters, getAllVolumes } from "@/registry/index";
import { getAllFormulaSheets } from "@/lib/formulas";
import {
  BRAND_DISPLAY_NAME,
  BRAND_TAGLINE,
  CONTENT_LAST_MODIFIED,
  CREATOR,
  REPO_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/lib/seo/siteConfig";
import { getChapterSeo } from "@/lib/seo/topicSeoRegistry";
import { stripMathDelimiters } from "@/lib/mathText";

export const dynamic = "force-static";

export function GET() {
  const volumes = getAllVolumes();
  const formulaSheets = getAllFormulaSheets();
  const resolvedChapters = getAllResolvedChapters();
  const totalModules = volumes.reduce((acc, v) => acc + v.modules.length, 0);
  const totalChapters = resolvedChapters.length;
  const totalLabs = resolvedChapters.reduce(
    (acc, item) => acc + item.chapter.labs.length,
    0
  );

  const lines: string[] = [
    `# ${SITE_NAME} (${BRAND_DISPLAY_NAME}) — Complete Textbook & Formula Catalog`,
    "",
    `> ${BRAND_TAGLINE}. ${SITE_DESCRIPTION}`,
    "",
    `- **Canonical URL:** ${SITE_URL}`,
    `- **Updated:** ${CONTENT_LAST_MODIFIED}`,
    `- **Summary Index:** ${absoluteUrl("/llms.txt")}`,
    `- **Visualizations Hub:** ${absoluteUrl("/visualizations")}`,
    `- **Visual Glossary:** ${absoluteUrl("/glossary")}`,
    `- **Formula Sheets Index:** ${absoluteUrl("/formulas")}`,
    `- **All Topics:** ${absoluteUrl("/roadmap")}`,
    `- **Coverage:** ${volumes.length} Volumes, ${totalModules} Modules, ${totalChapters} Chapters, ${totalLabs} Interactive Labs, ${formulaSheets.length} Formula Sheets`,
    `- **Author:** ${CREATOR.name} (${CREATOR.affiliation}) — ${CREATOR.githubUrl}`,
    `- **Repository:** ${REPO_URL}`,
    "",
  ];

  for (const vol of volumes) {
    lines.push("---");
    lines.push("");
    lines.push(
      `## Volume ${vol.volumeNumber}: ${vol.title} (${absoluteUrl(`/${vol.slug}`)})`
    );
    lines.push(
      `- **Volume Markdown Feed:** ${absoluteUrl(`/llms/${vol.slug}.txt`)}`
    );
    lines.push("");
    lines.push(vol.description);
    if (vol.engineeringApplications.length > 0) {
      lines.push(
        `- **Engineering Applications:** ${vol.engineeringApplications.join(", ")}`
      );
    }
    lines.push("");

    for (const mod of vol.modules) {
      lines.push(
        `### Module ${mod.numberLabel}: ${stripMathDelimiters(mod.title)} (${absoluteUrl(`/${vol.slug}/${mod.slug}`)})`
      );
      lines.push("");
      lines.push(stripMathDelimiters(mod.description));
      lines.push("");

      for (const ch of mod.chapters) {
        const route = `/${vol.slug}/${mod.slug}/${ch.slug}`;
        const chapterUrl = absoluteUrl(route);
        const seo = getChapterSeo({ volume: vol, module: mod, chapter: ch, route });

        lines.push(`#### ${ch.id} — ${stripMathDelimiters(ch.title)}`);
        lines.push(`- **URL:** ${chapterUrl}`);
        lines.push(
          `- **Status:** ${ch.status} | **Estimated Time:** ${ch.estimatedMinutes} min${ch.dimensionBadge ? ` | **Mode:** ${ch.dimensionBadge}` : ""}`
        );
        lines.push(`- **Summary:** ${stripMathDelimiters(ch.subtitle)}`);
        if (seo.searchAliases?.length || seo.keywords.length > 0) {
          const queries = Array.from(
            new Set([...(seo.searchAliases ?? []), ...seo.keywords])
          );
          lines.push(`- **Search Topics:** ${queries.join(", ")}`);
        }
        if (ch.engineeringContext) {
          lines.push(`- **Engineering Context:** ${ch.engineeringContext}`);
        }
        if (ch.prerequisites.length > 0) {
          lines.push(`- **Prerequisites:** ${ch.prerequisites.join(", ")}`);
        }
        if (ch.heroIntro) {
          lines.push(
            `- **Question to Ask:** ${stripMathDelimiters(ch.heroIntro.questionToAsk)}`
          );
          lines.push(
            `- **Intuitive Explanation:** ${stripMathDelimiters(ch.heroIntro.briefExplanation.join(" "))}`
          );
        }
        if (ch.keyEquationsLatex.length > 0) {
          lines.push(
            `- **Key Equations (LaTeX):** ${ch.keyEquationsLatex.map((eq) => `\`${eq}\``).join(" | ")}`
          );
        }
        if (ch.pedagogicalRhythm) {
          lines.push(
            `- **Guiding Question:** ${stripMathDelimiters(ch.pedagogicalRhythm.question)}`
          );
          lines.push(
            `- **Formalization Formula:** \`${ch.pedagogicalRhythm.symbolicFormalizationLatex}\``
          );
          lines.push(
            `- **Edge Cases & Next Bridge:** ${stripMathDelimiters(ch.pedagogicalRhythm.edgeCasesAndBridge)}`
          );
        }
        if (ch.labs.length > 0) {
          lines.push("- **Interactive Laboratories:**");
          for (const lab of ch.labs) {
            lines.push(
              `  - **${stripMathDelimiters(lab.title)}**${lab.dimensionBadge ? ` [${lab.dimensionBadge}]` : ""} (${chapterUrl}#${lab.slug}): ${stripMathDelimiters(lab.summary)}${lab.formulaLatex ? ` (Formula: \`${lab.formulaLatex}\`)` : ""}`
            );
          }
        }
        lines.push("");
      }
    }
  }

  lines.push("---");
  lines.push("");
  lines.push(
    `## Verified Formula Reference Sheets (${formulaSheets.length} Sheets — ${absoluteUrl("/formulas")})`
  );
  lines.push("");
  for (const sheet of formulaSheets) {
    const sheetUrl = absoluteUrl(`/formulas/${sheet.slug}`);
    lines.push(`### ${sheet.title} (${sheetUrl})`);
    lines.push(`- **Volume:** ${sheet.volumeLabel} (${sheet.badge})`);
    lines.push(`- **Summary:** ${stripMathDelimiters(sheet.subtitle)}`);
    if (sheet.previewLatex) {
      lines.push(`- **Signature Equation (LaTeX):** \`${sheet.previewLatex}\``);
    }
    lines.push(
      `- **Sections:** ${sheet.sections.map((sec) => `[${stripMathDelimiters(sec.title)}](${sheetUrl}#${sec.id})`).join(" | ")}`
    );
    if (sheet.accuracyNotes?.length) {
      lines.push(
        `- **Rigor Notes:** ${sheet.accuracyNotes.map((n) => stripMathDelimiters(n)).join(" ")}`
      );
    }
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
