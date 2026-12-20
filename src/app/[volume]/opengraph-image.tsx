import { getAllVolumes, getVolumeBySlug } from "@/registry/index";
import {
  OG_IMAGE_SIZE,
  renderWannaMathOgCard,
} from "@/lib/seo/ogCardRenderer";
import { getVolumeSeo } from "@/lib/seo/topicSeoRegistry";

export const dynamic = "force-static";
export const size = OG_IMAGE_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllVolumes().map((vol) => ({
    volume: vol.slug,
  }));
}

export default async function VolumeOpenGraphImage({
  params,
}: {
  params: Promise<{ volume: string }>;
}) {
  const { volume: volumeSlug } = await params;
  const volume = getVolumeBySlug(volumeSlug);

  if (!volume) {
    return renderWannaMathOgCard({
      eyebrow: "Wanna Math",
      title: "Interactive Math Visualizations",
      subtitle: "Explore free 2D and 3D math and statistics playgrounds.",
      chips: [{ label: "wannamath.app", color: "#8D9FCE" }],
    });
  }

  const seo = getVolumeSeo(volume);
  const totalChapters = volume.modules.reduce(
    (sum, m) => sum + m.chapters.length,
    0
  );
  const totalLabs = volume.modules.reduce(
    (sum, m) => sum + m.chapters.reduce((c, ch) => c + ch.labs.length, 0),
    0
  );

  return renderWannaMathOgCard({
    eyebrow: `VOLUME ${volume.volumeNumber}`,
    title: volume.title,
    subtitle: seo.seoDescription,
    accentHex: volume.accentHex,
    chips: [
      { label: `${volume.modules.length} Modules`, color: volume.accentHex },
      { label: `${totalChapters} Chapters`, color: "#96B898" },
      { label: `${totalLabs} Interactive Labs`, color: "#029091" },
      { label: "Free Interactive Guide", color: "#FBEAA4" },
    ],
  });
}
