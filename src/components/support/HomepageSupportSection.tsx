import React from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import { ExternalLink, Star } from "lucide-react";
import { SUPPORT_CONFIG } from "@/config/support";

interface HomepageSupportSectionProps {
  mathVolumesCount: number;
  statsVolumesCount?: number;
  chaptersCount: number;
  labsCount: number;
  formulaSheetsCount: number;
}

export function HomepageSupportSection({
  mathVolumesCount,
  statsVolumesCount = 1,
  chaptersCount,
  labsCount,
  formulaSheetsCount,
}: HomepageSupportSectionProps) {
  return (
    <section
      aria-labelledby="homepage-support-heading"
      className="below-fold-section border border-[var(--border-strong)] bg-[var(--bg-panel)] border-t-2 border-t-[var(--math-ink-z)] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
    >
      <div className="space-y-2.5 max-w-2xl min-w-0">
        <span className="font-tabular-mono text-xs uppercase tracking-wider text-[var(--math-ink-z)] block">
          OPEN-SOURCE &amp; INDEPENDENT · MIT LICENSED
        </span>
        <h2
          id="homepage-support-heading"
          className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]"
        >
          Free forever. Powered by readers like you.
        </h2>
        <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          {mathVolumesCount} Math volumes, {statsVolumesCount} Statistics volume,{" "}
          {chaptersCount} chapters, {labsCount} interactive labs, and{" "}
          {formulaSheetsCount} formula sheets—no ads, no sign-ups, no paywalls.
          If a visual lab just saved your semester, consider supporting the
          project.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 max-w-full">
        <SafeLink
          href="/donate"
          className="min-h-[42px] max-w-full px-5 py-2.5 border border-[var(--border-strong)] bg-[#8D9FCE] text-[#1E1F22] hover:opacity-95 font-tabular-mono text-xs font-semibold inline-flex items-center gap-2 transition-opacity"
        >
          <span>Support Wanna Math</span>
          <span aria-hidden="true">→</span>
        </SafeLink>

        <a
          href={SUPPORT_CONFIG.githubRepoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[42px] max-w-full px-4 py-2.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-tabular-mono text-xs font-medium inline-flex items-center gap-2 transition-colors"
        >
          <Star
            className="w-3.5 h-3.5 text-[var(--math-ink-diff)] shrink-0"
            aria-hidden="true"
          />
          <span>Star on GitHub</span>
          <ExternalLink
            className="w-3 h-3 text-[var(--text-muted)] shrink-0"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
