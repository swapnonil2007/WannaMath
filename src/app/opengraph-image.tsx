import { getAllResolvedChapters, getAllVolumes } from "@/registry/index";
import { getAllFormulaSheets } from "@/lib/formulas";
import {
  OG_IMAGE_SIZE,
  renderWannaMathOgCard,
} from "@/lib/seo/ogCardRenderer";

export const dynamic = "force-static";

export const alt =
  "Wanna Math — Math ain't scary (not anymore) | Interactive Math & Statistics Visualizations";

export const size = OG_IMAGE_SIZE;

export const contentType = "image/png";

export default function OpenGraphImage() {
  const volumes = getAllVolumes();
  const chapters = getAllResolvedChapters();
  const totalLabs = chapters.reduce((acc, c) => acc + c.chapter.labs.length, 0);
  const totalSheets = getAllFormulaSheets().length;

  return renderWannaMathOgCard({
    eyebrow: "wannamath.app",
    title: "Interactive Math & Statistics Visualizations",
    subtitle:
      "Synchronized 2D plots, 3D WebGL geometry, statistical simulators, and verified TeX derivations — 100% free and interactive.",
    accentHex: "#8D9FCE",
    chips: [
      { label: `${volumes.length} Volumes`, color: "#8D9FCE" },
      { label: `${chapters.length} Chapters`, color: "#96B898" },
      { label: `${totalLabs} Interactive Labs`, color: "#029091" },
      { label: `${totalSheets} Formula Sheets`, color: "#D35323" },
    ],
  });
}
