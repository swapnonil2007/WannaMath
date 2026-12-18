import { getAllVolumes, getVolumeBySlug } from "@/registry/index";
import { getAllFormulaSheets } from "@/lib/formulas";
import {
  BRAND_DISPLAY_NAME,
  CONTENT_LAST_MODIFIED,
  SITE_NAME,
  absoluteUrl,
} from "@/lib/seo/siteConfig";
import { getChapterSeo } from "@/lib/seo/topicSeoRegistry";
import { stripMathDelimiters } from "@/lib/mathText";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [
    ...getAllVolumes().map((vol) => ({ slug: `${vol.slug}.txt` })),
    { slug: "formulas.txt" },
  ];
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const cleanSlug = slug.replace(/\.txt$/i, "");

  if (cleanSlug === "formulas") {
    const sheets = getAllFormulaSheets();
    const lines: string[] = [
      `# ${SITE_NAME} (${BRAND_DISPLAY_NAME}) — Formula Reference Sheets (${sheets.length} Guides)`,
      "",
      `- **Formula Index:** ${absoluteUrl("/formulas")}`,
      `- **Main LLMs Index:** ${absoluteUrl("/llms.txt")}`,
      `- **Updated:** ${CONTENT_LAST_MODIFIED}`,
      "",
    ];

    for (const sheet of sheets) {
      const sheetUrl = absoluteUrl(`/formulas/${sheet.slug}`);
      lines.push(`## ${sheet.title}`);
      lines.push(`- **URL:** ${sheetUrl}`);
      lines.push(`- **Volume:** ${sheet.volumeLabel} (${sheet.badge})`);
      lines.push(`- **Summary:** ${stripMathDelimiters(sheet.subtitle)}`);
      if (sheet.previewLatex) {
        lines.push(`- **Key Formula (LaTeX):** \`${sheet.previewLatex}\``);
      }
      lines.push(
        `- **Companion Lab:** ${absoluteUrl(sheet.backChapterRoute)} (${sheet.backChapterLabel})`
      );
      lines.push("- **Sections:**");
      for (const sec of sheet.sections) {
        lines.push(
          `  - [${stripMathDelimiters(sec.title)}](${sheetUrl}#${sec.id})${sec.intro ? `: ${stripMathDelimiters(sec.intro)}` : ""}`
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

  const vol = getVolumeBySlug(cleanSlug);
  if (!vol) {
    return new Response("Not Found", { status: 404 });
  }

  const totalChapters = vol.modules.reduce(
    (sum, m) => sum + m.chapters.length,
    0
  );
  const totalLabs = vol.modules.reduce(
    (sum, m) => sum + m.chapters.reduce((c, ch) => c + ch.labs.length, 0),
    0
  );

  const lines: string[] = [
    `# ${SITE_NAME} — Volume ${vol.volumeNumber}: ${vol.title}`,
    "",
    `> ${vol.description}`,
    "",
    `- **Volume URL:** ${absoluteUrl(`/${vol.slug}`)}`,
    `- **Main LLMs Index:** ${absoluteUrl("/llms.txt")}`,
    `- **Updated:** ${CONTENT_LAST_MODIFIED}`,
    `- **Scope:** ${vol.modules.length} Modules, ${totalChapters} Chapters, ${totalLabs} Interactive Labs`,
    ...(vol.engineeringApplications.length > 0
      ? [`- **Applications:** ${vol.engineeringApplications.join(", ")}`]
      : []),
    "",
  ];

  for (const mod of vol.modules) {
    lines.push(
      `## Module ${mod.numberLabel}: ${stripMathDelimiters(mod.title)} (${absoluteUrl(`/${vol.slug}/${mod.slug}`)})`
    );
    lines.push("");
    lines.push(stripMathDelimiters(mod.description));
    lines.push("");

    for (const ch of mod.chapters) {
      const route = `/${vol.slug}/${mod.slug}/${ch.slug}`;
      const chapterUrl = absoluteUrl(route);
      const seo = getChapterSeo({ volume: vol, module: mod, chapter: ch, route });

      lines.push(`### ${ch.id} — ${stripMathDelimiters(ch.title)}`);
      lines.push(`- **URL:** ${chapterUrl}`);
      lines.push(`- **Summary:** ${stripMathDelimiters(ch.subtitle)}`);
      if (seo.searchAliases?.length || seo.keywords.length > 0) {
        const queries = Array.from(
          new Set([...(seo.searchAliases ?? []), ...seo.keywords])
        );
        lines.push(`- **Search Queries:** ${queries.join(", ")}`);
      }
      if (ch.heroIntro) {
        lines.push(
          `- **Question to Ask:** ${stripMathDelimiters(ch.heroIntro.questionToAsk)}`
        );
        lines.push(
          `- **In Simple Words & Math:** ${stripMathDelimiters(ch.heroIntro.briefExplanation.join(" "))}`
        );
      }
      if (ch.keyEquationsLatex.length > 0) {
        lines.push(
          `- **Key Equations (LaTeX):** ${ch.keyEquationsLatex.map((eq) => `\`${eq}\``).join(" | ")}`
        );
      }
      if (ch.labs.length > 0) {
        lines.push("- **Interactive Labs:**");
        for (const lab of ch.labs) {
          lines.push(
            `  - **${stripMathDelimiters(lab.title)}**${lab.dimensionBadge ? ` [${lab.dimensionBadge}]` : ""} (${chapterUrl}#${lab.slug}): ${stripMathDelimiters(lab.summary)}`
          );
        }
      }
      lines.push("");
    }
  }

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
