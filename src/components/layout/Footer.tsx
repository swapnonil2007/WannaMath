import React from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import { ExternalLink } from "lucide-react";
import { SEMANTIC_MATH_PALETTE } from "@/registry/curriculum";
import { getTextbookVolumes } from "@/registry/index";
import {
  CREATOR,
  REPO_ISSUES_URL,
  REPO_URL,
} from "@/lib/seo/siteConfig";

const RESOURCE_LINKS = [
  { href: "/formulas", label: "Formula Sheets" },
  { href: "/roadmap", label: "All Topics" },
  { href: "/visualizations", label: "Visualizations" },
  { href: "/glossary", label: "Glossary" },
  { href: "/how-to-use", label: "How to Use" },
  { href: "/about", label: "About" },
] as const;

const PROJECT_EXTERNAL_LINKS = [
  { href: REPO_URL, label: "GitHub Repo" },
  { href: REPO_ISSUES_URL, label: "Report a Bug / Typo" },
  { href: "https://katex.org/", label: "KaTeX" },
  { href: "https://threejs.org/", label: "Three.js" },
] as const;

export function Footer() {
  const volumes = getTextbookVolumes();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-panel)] mt-16">
      <div className="grid grid-cols-8 h-1 w-full" aria-hidden="true">
        {SEMANTIC_MATH_PALETTE.map((swatch) => (
          <div
            key={swatch.token}
            style={{ backgroundColor: swatch.hex }}
            title={`${swatch.name} (${swatch.hex}): ${swatch.meaning}`}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Col 1: Volumes */}
          <nav aria-label="Textbook volumes" className="lg:col-span-6 space-y-3">
            <h2 className="text-xs font-sans font-semibold text-[var(--text-primary)]">
              Volumes
            </h2>
            <ul className="space-y-1.5 text-sm">
              {volumes.map((v) => (
                <li key={v.id}>
                  <SafeLink
                    href={`/${v.slug}`}
                    className="py-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-baseline gap-2 transition-colors"
                  >
                    <span className="font-tabular-mono text-xs text-[var(--text-muted)] w-14 whitespace-nowrap shrink-0">
                      Vol. {v.volumeNumber}
                    </span>
                    <span>{v.title}</span>
                  </SafeLink>
                </li>
              ))}
              <li>
                <SafeLink
                  href="/statistics"
                  className="py-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-baseline gap-2 transition-colors"
                >
                  <span className="font-tabular-mono text-xs text-[var(--text-muted)] w-14 whitespace-nowrap shrink-0">
                    Vol. S
                  </span>
                  <span>Statistics &amp; Inference</span>
                </SafeLink>
              </li>
            </ul>
          </nav>

          {/* Col 2: Resources */}
          <nav aria-label="Resources" className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-sans font-semibold text-[var(--text-primary)]">
              Resources
            </h2>
            <ul className="space-y-1.5 text-sm">
              {RESOURCE_LINKS.map((item) => (
                <li key={item.href}>
                  <SafeLink
                    href={item.href}
                    className="py-0.5 inline-flex items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  >
                    {item.label}
                  </SafeLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Col 3: Project */}
          <nav aria-label="Project links" className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-sans font-semibold text-[var(--text-primary)]">
              Project
            </h2>
            <ul className="space-y-1.5 text-sm">
              {PROJECT_EXTERNAL_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>{item.label}</span>
                    <ExternalLink
                      className="w-3 h-3 text-[var(--text-muted)] shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
              <li>
                <SafeLink
                  href="/donate"
                  className="py-0.5 inline-flex items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  Support / Suggestions
                </SafeLink>
              </li>
            </ul>
          </nav>
        </div>

        <div className="pt-6 border-t border-[var(--border-subtle)] text-xs font-sans text-[var(--text-muted)]">
          <p>
            Wanna Math · Open-source engineering math notes by{" "}
            <a
              href={CREATOR.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-4"
            >
              {CREATOR.name}
            </a>{" "}
            ({CREATOR.affiliation})
          </p>
        </div>
      </div>
    </footer>
  );
}
