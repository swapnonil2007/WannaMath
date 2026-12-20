import { getAllResolvedChapters, getChapterBySlugs } from "@/registry/index";
import {
  OG_IMAGE_SIZE,
  renderWannaMathOgCard,
} from "@/lib/seo/ogCardRenderer";
import { getChapterSeo } from "@/lib/seo/topicSeoRegistry";
import { stripMathDelimiters } from "@/lib/mathText";

export const dynamic = "force-static";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllResolvedChapters().map((item) => ({
    volume: item.volume.slug,
    module: item.module.slug,
    chapter: item.chapter.slug,
  }));
}

export default async function ChapterOpenGraphImage({
  params,
}: {
  params: Promise<{ volume: string; module: string; chapter: string }>;
}) {
  const { volume, module: modSlug, chapter: chapterSlug } = await params;
  const resolved = getChapterBySlugs(volume, modSlug, chapterSlug);

  if (!resolved) {
    return renderWannaMathOgCard({
      eyebrow: "Wanna Math",
      title: "Interactive Math Visualization",
      subtitle: "Explore synchronized 2D/3D math and statistics playgrounds.",
      chips: [{ label: "wannamath.app", color: "#8D9FCE" }],
    });
  }

  const { volume: vol, module: mod, chapter } = resolved;
  const seo = getChapterSeo(resolved);
  const accentHex = chapter.accentHex ?? mod.accentHex ?? vol.accentHex;

  return renderWannaMathOgCard({
    eyebrow: `VOL. ${vol.volumeNumber} · CH. ${chapter.id}`,
    title: seo.seoTitle,
    subtitle: stripMathDelimiters(chapter.subtitle),
    accentHex,
    chips: [
      { label: vol.shortTitle ?? vol.title, color: accentHex },
      { label: chapter.dimensionBadge ?? "2D + 3D", color: "#029091" },
      {
        label:
          chapter.labs.length > 0
            ? `${chapter.labs.length} Interactive ${chapter.labs.length === 1 ? "Lab" : "Labs"}`
            : "Theorem Overview",
        color: "#D35323",
      },
      { label: "Free · No Login", color: "#96B898" },
    ],
  });
}
