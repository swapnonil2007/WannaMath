import { getAllFormulaSheets, getFormulaSheetBySlug } from "@/lib/formulas";
import {
  OG_IMAGE_SIZE,
  renderWannaMathOgCard,
} from "@/lib/seo/ogCardRenderer";
import { getFormulaSheetSeo } from "@/lib/seo/topicSeoRegistry";

export const dynamic = "force-static";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllFormulaSheets().map((sheet) => ({
    slug: sheet.slug,
  }));
}

export default async function FormulaSheetOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sheet = getFormulaSheetBySlug(slug);

  if (!sheet) {
    return renderWannaMathOgCard({
      eyebrow: "Formula Reference",
      title: "Wanna Math Formula Sheets",
      subtitle: "Verified math and statistics reference sheets.",
      chips: [{ label: "wannamath.app/formulas", color: "#8D9FCE" }],
    });
  }

  const seo = getFormulaSheetSeo(sheet);

  return renderWannaMathOgCard({
    eyebrow: `FORMULA SHEET · ${sheet.volumeLabel}`,
    title: seo.seoTitle,
    subtitle: seo.seoDescription,
    accentHex: sheet.accentHex,
    chips: [
      { label: sheet.badge, color: sheet.accentHex },
      { label: `${sheet.sections.length} Sections`, color: "#96B898" },
      { label: "Domain-Checked", color: "#029091" },
      { label: "Linked to 2D/3D Labs", color: "#D35323" },
    ],
  });
}
