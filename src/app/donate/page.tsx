import React from "react";
import type { Metadata } from "next";
import { SafeLink } from "@/components/navigation/SafeLink";
import {
  AlertCircle,
  ChevronRight,
  ExternalLink,
  Heart,
  Star,
} from "lucide-react";
import { SUPPORT_CONFIG, hasRazorpaySupport } from "@/config/support";
import { getAllVolumes } from "@/registry/index";
import { getAllFormulaSheets } from "@/lib/formulas";
import { ShareSiteButton } from "@/components/support/ShareSiteButton";
import { Doodle } from "@/components/doodles/Doodle";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildDonateJsonLd } from "@/lib/seo/structuredData";
import { buildPageMetadata } from "@/lib/seo/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "Support Wanna Math",
  absoluteTitle: "Support Wanna Math — Keep the Graph Paper Free",
  description:
    "Support Wanna Math via GitHub Sponsors—keep 7 volumes, 116 chapters, 135 interactive 2D/3D labs, and 22 formula sheets 100% free, ad-free, and open source.",
  path: "/donate",
  keywords: [
    "support wanna math",
    "donate wanna math",
    "github sponsors swapnonil2007",
    "open access math textbook",
  ],
});

export default function DonatePage() {
  const allVolumes = getAllVolumes();
  const formulaSheets = getAllFormulaSheets();

  const volumesCount = allVolumes.length;
  const chaptersCount = allVolumes.reduce(
    (sum, vol) =>
      sum + vol.modules.reduce((mSum, m) => mSum + m.chapters.length, 0),
    0
  );
  const labsCount = allVolumes.reduce(
    (sum, vol) =>
      sum +
      vol.modules.reduce(
        (mSum, m) =>
          mSum + m.chapters.reduce((cSum, ch) => cSum + ch.labs.length, 0),
        0
      ),
    0
  );
  const formulaSheetsCount = formulaSheets.length;
  const showRazorpay = hasRazorpaySupport();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 space-y-12">
      <JsonLd data={buildDonateJsonLd()} />

      <div className="space-y-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-tabular-mono text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-2.5"
        >
          <SafeLink href="/" className="hover:text-[var(--text-primary)]">
            wanna math
          </SafeLink>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="text-[var(--text-primary)] font-medium">
            Support
          </span>
        </nav>

        {/* 1. Editorial Hero */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-3.5">
            <span className="font-tabular-mono text-xs uppercase tracking-wider text-[var(--math-ink-z)] block">
              OPEN-ACCESS PATRONAGE · ZERO ADS · ZERO PAYWALLS
            </span>
            <h1 className="font-math-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] tracking-tight leading-[1.08]">
              Keep the Graph Paper Free.
            </h1>
            <p className="font-sans text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
              Wanna Math is an independent, MIT-licensed interactive textbook
              built and maintained by Swapnonil Nath—{volumesCount} complete
              volumes, {chaptersCount} chapters, {labsCount} live 2D/3D labs,
              and {formulaSheetsCount} verified formula sheets, free for anyone
              with a browser. If a slider or derivation just helped something
              click, consider supporting the project.
            </p>
          </div>
          <Doodle
            id="another-coffee-mug"
            maxWidth={132}
            maxHeight={150}
            whisperAlign="right"
            className="hidden sm:inline-flex"
          />
        </header>
      </div>

      {/* 2. Primary Support Panel (GitHub Sponsors + Conditional Razorpay Slot) */}
      <section aria-labelledby="primary-support-heading">
        <div
          className={
            showRazorpay ? "grid grid-cols-1 lg:grid-cols-2 gap-6" : ""
          }
        >
          <article
            className={`border border-[var(--border-strong)] border-l-4 border-l-[var(--math-ink-z)] bg-[var(--bg-panel)] p-6 sm:p-8 ${
              showRazorpay
                ? "flex flex-col justify-between gap-6"
                : "flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            }`}
          >
            <div className="space-y-3 max-w-2xl">
              <span className="font-tabular-mono text-[11px] uppercase tracking-wider text-[var(--math-ink-x)] inline-block px-2.5 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                0% PLATFORM FEE ON PERSONAL SPONSORSHIPS · ONE-TIME OR MONTHLY
              </span>
              <h2
                id="primary-support-heading"
                className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]"
              >
                Sponsor via GitHub Sponsors
              </h2>
              <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                GitHub charges 0% platform fees on personal sponsorships, so
                100% of every one-time or monthly contribution goes directly
                toward hosting, domain renewal, and building new interactive
                labs and verified formula sheets—keeping Wanna Math permanently
                free, fast, and ad-free.
              </p>
            </div>

            <div className="shrink-0">
              <a
                href={SUPPORT_CONFIG.githubSponsorsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-6 py-3 border border-[var(--border-strong)] bg-[#8D9FCE] text-[#1E1F22] hover:opacity-95 font-tabular-mono text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-opacity whitespace-nowrap"
              >
                <Heart className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Sponsor on GitHub</span>
                <span aria-hidden="true">→</span>
                <ExternalLink
                  className="w-3.5 h-3.5 shrink-0 opacity-75"
                  aria-hidden="true"
                />
              </a>
            </div>
          </article>

          {showRazorpay && (
            <article className="border border-[var(--border-strong)] border-l-4 border-l-[var(--math-ink-x)] bg-[var(--bg-panel)] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <span className="font-tabular-mono text-[11px] uppercase tracking-wider text-[var(--math-ink-z)] inline-block px-2.5 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                  INDIA · UPI &amp; CARDS VIA RAZORPAY
                </span>
                <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                  Support from India
                </h2>
                <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                  Prefer UPI, debit cards, or net banking in INR? Contribute
                  directly through Razorpay to keep Wanna Math free and ad-free
                  for students everywhere.
                </p>
              </div>

              <div className="shrink-0">
                <a
                  href={SUPPORT_CONFIG.razorpayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-6 py-3 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-tabular-mono text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <span>Contribute via Razorpay</span>
                  <span aria-hidden="true">→</span>
                  <ExternalLink
                    className="w-3.5 h-3.5 shrink-0 text-[var(--text-muted)]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* 3. Concrete Cost Anchors ("What Your Support Fuels") */}
      <section aria-labelledby="cost-anchors-heading" className="space-y-4">
        <div className="space-y-1">
          <span className="font-tabular-mono text-xs uppercase tracking-wider text-[var(--math-ink-y)] block">
            SUGGESTED TIERS · COST ANCHORS
          </span>
          <h2
            id="cost-anchors-heading"
            className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]"
          >
            What Your Support Fuels
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[var(--border-strong)]">
          {SUPPORT_CONFIG.tiers.map((tier) => (
            <a
              key={tier.id}
              href={SUPPORT_CONFIG.githubSponsorsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group border-r border-b border-[var(--border-strong)] bg-[var(--bg-panel)] hover:bg-[var(--bg-panel-elevated)] p-5 flex flex-col justify-between gap-5 transition-colors"
            >
              <div className="space-y-2.5">
                <span className="font-tabular-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] block">
                  {tier.cadence}
                </span>
                <p
                  className="font-tabular-mono text-3xl font-semibold"
                  style={{ color: tier.accentVar }}
                >
                  {tier.amount}
                </p>
                <h3 className="font-math-serif text-xl font-semibold text-[var(--text-primary)] group-hover:underline underline-offset-4">
                  {tier.name}
                </h3>
                <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed">
                  {tier.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-tabular-mono text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors">
                <span>Sponsor on GitHub</span>
                <span aria-hidden="true">→</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 4. Patrons Colophon */}
      <section aria-labelledby="patrons-colophon-heading" className="space-y-4">
        <div className="space-y-1">
          <span className="font-tabular-mono text-xs uppercase tracking-wider text-[var(--math-ink-grid)] block">
            TEXTBOOK COLOPHON
          </span>
          <h2
            id="patrons-colophon-heading"
            className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]"
          >
            Supported by Readers
          </h2>
        </div>

        {SUPPORT_CONFIG.patrons.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--border-subtle)]">
            {SUPPORT_CONFIG.patrons.map((patron, idx) => (
              <div
                key={`${patron.name}-${patron.handle ?? idx}`}
                className="border-r border-b border-[var(--border-subtle)] bg-[var(--bg-panel)] p-4 space-y-1.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  {patron.url ? (
                    <a
                      href={patron.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-math-serif text-base font-semibold text-[var(--text-primary)] hover:underline underline-offset-4 inline-flex items-center gap-1"
                    >
                      <span>{patron.name}</span>
                      <ExternalLink
                        className="w-3 h-3 text-[var(--text-muted)] shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <span className="font-math-serif text-base font-semibold text-[var(--text-primary)]">
                      {patron.name}
                    </span>
                  )}
                  {patron.date && (
                    <span className="font-tabular-mono text-[11px] text-[var(--text-muted)] shrink-0">
                      {patron.date}
                    </span>
                  )}
                </div>
                {patron.handle && (
                  <p className="font-tabular-mono text-xs text-[var(--math-ink-x)]">
                    {patron.handle}
                  </p>
                )}
                {patron.note && (
                  <p className="font-sans text-xs text-[var(--text-secondary)] leading-relaxed">
                    {patron.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-[var(--border-subtle)] border-l-2 border-l-[var(--math-ink-grid)] bg-[var(--bg-panel)] p-6">
            <p className="font-math-serif text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              The patronage ledger just opened. Sponsors who opt in can have
              their name or GitHub handle acknowledged here in the textbook
              colophon.
            </p>
          </div>
        )}
      </section>

      {/* 5. Zero-Cost Ways to Help */}
      <section aria-labelledby="zero-cost-help-heading">
        <div className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 sm:p-6 space-y-4">
          <div className="space-y-1.5">
            <h2
              id="zero-cost-help-heading"
              className="font-math-serif text-xl font-semibold text-[var(--text-primary)]"
            >
              On a student budget? You can still help.
            </h2>
            <p className="font-sans text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              Sharing a visualization with a classmate or reporting a bug helps
              keep Wanna Math sharper for everyone.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SUPPORT_CONFIG.githubRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[38px] px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] font-tabular-mono text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-2 transition-colors"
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

            <ShareSiteButton url={SUPPORT_CONFIG.siteUrl} />

            <a
              href={SUPPORT_CONFIG.githubIssuesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[38px] px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] font-tabular-mono text-xs font-medium text-[var(--text-primary)] inline-flex items-center gap-2 transition-colors"
            >
              <AlertCircle
                className="w-3.5 h-3.5 text-[var(--math-ink-sweep)] shrink-0"
                aria-hidden="true"
              />
              <span>Report a Typo or Bug</span>
              <ExternalLink
                className="w-3 h-3 text-[var(--text-muted)] shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
