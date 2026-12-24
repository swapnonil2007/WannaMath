import React from "react";
import type { Metadata } from "next";
import { SafeLink } from "@/components/navigation/SafeLink";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Layers,
} from "lucide-react";
import { getAllVolumes, getModuleBySlugs } from "@/registry/index";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { MathRichText } from "@/components/math/MathRichText";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildModuleJsonLd } from "@/lib/seo/structuredData";
import { buildPageMetadata } from "@/lib/seo/siteConfig";
import { getModuleSeo } from "@/lib/seo/topicSeoRegistry";
import { getAdaptiveAccentInk } from "@/lib/accentInk";
import { stripMathDelimiters } from "@/lib/mathText";
import { DoodleGazeRow } from "@/components/doodles/Doodle";
import { getModuleDoodle } from "@/lib/doodles/placements";

export function generateStaticParams() {
  const params: { volume: string; module: string }[] = [];
  for (const vol of getAllVolumes()) {
    for (const mod of vol.modules) {
      params.push({ volume: vol.slug, module: mod.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ volume: string; module: string }>;
}): Promise<Metadata> {
  const { volume: volumeSlug, module: moduleSlug } = await params;
  const resolved = getModuleBySlugs(volumeSlug, moduleSlug);
  if (!resolved) {
    return {
      title: "Module Not Found",
      robots: { index: false, follow: false },
    };
  }
  const { volume, module: mod } = resolved;
  const seo = getModuleSeo(volume, mod);
  return buildPageMetadata({
    title: seo.seoTitle,
    description: seo.seoDescription,
    path: `/${volume.slug}/${mod.slug}`,
    keywords: seo.keywords,
    llmsAlternatePath: `/llms/${volume.slug}.txt`,
  });
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ volume: string; module: string }>;
}) {
  const { volume: volumeSlug, module: moduleSlug } = await params;
  const resolved = getModuleBySlugs(volumeSlug, moduleSlug);

  if (!resolved) {
    notFound();
  }

  const { volume, module: mod } = resolved;
  const modAccent = getAdaptiveAccentInk(mod.accentHex ?? volume.accentHex);
  const moduleDoodle = getModuleDoodle(volume.slug, mod.slug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 space-y-9">
      <JsonLd data={buildModuleJsonLd(volume, mod)} />
      <div className="space-y-4">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-tabular-mono text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-2.5"
        >
        <SafeLink href="/" className="hover:text-[var(--text-primary)]">
          wanna math
        </SafeLink>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <SafeLink
          href={`/${volume.slug}`}
          className="hover:text-[var(--text-primary)]"
        >
          Volume {volume.volumeNumber}: {volume.title}
        </SafeLink>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="text-[var(--text-primary)] font-medium">
          Module {mod.numberLabel}: {mod.title}
        </span>
      </nav>

      {/* Module Header */}
      <section>
        <DoodleGazeRow
          doodleId={moduleDoodle.id}
          maxWidth={205}
          maxHeight={188}
          whisper={moduleDoodle.whisper}
          contentClassName="space-y-3 max-w-4xl min-w-0 flex-1"
          doodleClassName="hidden sm:inline-flex sm:max-w-[130px] md:max-w-[170px] lg:max-w-none"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-panel)] text-xs font-tabular-mono font-semibold"
              style={{ color: modAccent }}
            >
              VOLUME {volume.volumeNumber} • MODULE {mod.numberLabel}
            </span>
          </div>

          <h1 className="font-math-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] tracking-tight leading-tight">
            <MathRichText text={mod.title} />
          </h1>

          <p className="font-math-serif text-lg text-[var(--text-secondary)] leading-relaxed">
            <MathRichText text={mod.description} />
          </p>
        </DoodleGazeRow>
      </section>
      </div>

      {/* Chapters List (Top-Level + Optional Sub-Parent Groups) */}
      {(() => {
        const directChapters = mod.chapters.filter((ch) => !ch.subParent);
        const subGroups: {
          slug: string;
          title: string;
          badge?: string;
          chapters: typeof mod.chapters;
        }[] = [];

        for (const ch of mod.chapters) {
          if (!ch.subParent) continue;
          let grp = subGroups.find((g) => g.slug === ch.subParent!.slug);
          if (!grp) {
            grp = {
              slug: ch.subParent.slug,
              title: ch.subParent.title,
              badge: ch.subParent.badge,
              chapters: [],
            };
            subGroups.push(grp);
          }
          grp.chapters.push(ch);
        }

        const renderChapterCard = (chapter: (typeof mod.chapters)[number]) => {
          const chRoute = `/${volume.slug}/${mod.slug}/${chapter.slug}`;
          const chAccent = chapter.accentHex
            ? getAdaptiveAccentInk(chapter.accentHex)
            : modAccent;

          return (
            <article
              key={chapter.id}
              className="min-w-0 border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="px-2 py-0.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs font-tabular-mono font-semibold"
                    style={{ color: chAccent }}
                  >
                    CHAPTER {chapter.id} • {chapter.dimensionBadge ?? "2D + 3D"}
                  </span>

                  <span className="text-xs font-tabular-mono text-[var(--text-muted)]">
                    {chapter.labs.length > 0
                      ? `${chapter.labs.length} ${chapter.labs.length === 1 ? "Lab" : "Labs"}`
                      : "Overview"}
                  </span>
                </div>

                <h2 className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]">
                  <SafeLink
                    href={chRoute}
                    className="hover:underline underline-offset-4"
                  >
                    <MathRichText text={chapter.title} />
                  </SafeLink>
                </h2>

                <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
                  <MathRichText text={chapter.subtitle} />
                </p>

                {chapter.keyEquationsLatex[0] && (
                  <div className="p-3 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto">
                    <KaTeXMath math={chapter.keyEquationsLatex[0]} block />
                  </div>
                )}

                {chapter.labs.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Interactive Laboratories:</span>
                    </span>
                    <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                      {chapter.labs.map((lab, idx) => (
                        <li key={lab.id} className="flex items-start gap-2">
                          <span
                            className="font-tabular-mono"
                            style={{ color: chAccent }}
                          >
                            {chapter.id}.{idx + 1}
                          </span>
                          <span>
                            <MathRichText text={lab.title} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                <span className="min-w-0 text-xs font-tabular-mono text-[var(--text-muted)]">
                  ~{chapter.estimatedMinutes} min • Prereqs:{" "}
                  {chapter.prerequisites.length > 0
                    ? chapter.prerequisites.join(", ")
                    : "None"}
                </span>

                <SafeLink
                  href={chRoute}
                  className="px-3.5 py-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono font-medium text-[var(--text-primary)] inline-flex items-center gap-1.5 shrink-0 max-w-full"
                >
                  <span>
                    {chapter.labs.length > 0
                      ? "Open Chapter Labs"
                      : "Open Overview"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </SafeLink>
              </div>
            </article>
          );
        };

        return (
          <div className="space-y-10">
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {directChapters.map(renderChapterCard)}
            </section>

            {subGroups.map((group) => (
              <section
                key={group.slug}
                aria-label={`${group.title} Section`}
                className="border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                  <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                    <span className="px-2 py-0.5 text-[11px] font-tabular-mono uppercase tracking-wider border border-[var(--math-ink-sweep)] text-[var(--math-ink-sweep)] bg-[var(--bg-panel)]">
                      {group.badge ?? "SUB-PARENT SECTION"}
                    </span>
                    <h2 className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]">
                      {group.title}
                    </h2>
                  </div>
                  <span className="text-xs font-tabular-mono text-[var(--text-muted)]">
                    {group.chapters.length} Chapters inside {mod.title}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {group.chapters.map(renderChapterCard)}
                </div>
              </section>
            ))}
          </div>
        );
      })()}

      {/* Back to Volume Link */}
      <div className="pt-4 border-t border-[var(--border-subtle)]">
        <SafeLink
          href={`/${volume.slug}`}
          className="inline-flex items-center gap-2 text-xs font-tabular-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            Back to Volume {volume.volumeNumber}: {volume.title}
          </span>
        </SafeLink>
      </div>
    </div>
  );
}
