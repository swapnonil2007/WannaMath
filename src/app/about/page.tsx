import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { SafeLink } from "@/components/navigation/SafeLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildAboutJsonLd } from "@/lib/seo/structuredData";
import {
  CREATOR,
  REPO_ISSUES_URL,
  REPO_URL,
  buildPageMetadata,
} from "@/lib/seo/siteConfig";

export const metadata: Metadata = buildPageMetadata({
  title: "About Wanna Math",
  description:
    "Why Wanna Math was built at IIT Kharagpur, how the interactive simulations and derivations are implemented, current status, and where to report errors.",
  path: "/about",
  keywords: [
    "about wanna math",
    "Swapnonil Nath IIT Kharagpur",
    "open source math visualization textbook",
  ],
});

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12 space-y-10">
      <JsonLd data={buildAboutJsonLd()} />

      <div className="space-y-4">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-sans text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-2.5"
        >
          <SafeLink href="/" className="hover:text-[var(--text-primary)]">
            wanna math
          </SafeLink>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="text-[var(--text-primary)] font-medium">About</span>
        </nav>

        <header className="space-y-2 pt-2">
          <h1 className="font-math-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tracking-tight">
            About Wanna Math
          </h1>
          <p className="font-math-serif text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            An open-source collection of interactive engineering math and
            statistics notes written by {CREATOR.name}, a B.Tech student in
            Ocean Engineering and Naval Architecture at {CREATOR.affiliation}.
          </p>
        </header>
      </div>

      {/* 1. Why I built this */}
      <section
        aria-labelledby="why-built-heading"
        className="border-t border-[var(--border-subtle)] pt-8 space-y-5"
      >
        <h2
          id="why-built-heading"
          className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]"
        >
          1. Why I built this
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-8 space-y-4 font-math-serif text-base text-[var(--text-secondary)] leading-relaxed">
            <p>
              The idea started two nights before a mid-sem math exam when a
              classmate asked me for photos of my notes. While sending those
              pages over, it seemed obvious that students everywhere end up
              jumping across half a dozen sites just to check one formula or
              recall the geometry behind a theorem.
            </p>
            <p>
              For multivariable calculus, linear algebra, differential
              equations, and probability, reading static diagrams rarely made
              things click on its own. Tools like Desmos help for 2D curves and
              videos like 3Blue1Brown explain intuition clearly, but there are
              still not many open, browser-based references that put a concise
              derivation, a clean formula sheet, and an interactive plot on the
              same page.
            </p>
            <p>
              I built Wanna Math to fill that gap for myself and anyone taking
              similar courses. Along the way, several friends helped test labs,
              spot bugs, and keep the project moving.
            </p>
          </div>

          <figure className="md:col-span-4 w-full max-w-[210px] border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-2 space-y-2">
            <Image
              src="/images/swapnonil-nath.jpg"
              alt="Swapnonil Nath"
              width={338}
              height={448}
              sizes="210px"
              priority
              className="w-full h-auto aspect-[338/448] object-cover object-top block"
            />
            <figcaption className="text-xs font-sans text-[var(--text-muted)] px-1">
              {CREATOR.name}, {CREATOR.affiliation}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 2. How it's built */}
      <section
        aria-labelledby="how-built-heading"
        className="border-t border-[var(--border-subtle)] pt-8 space-y-4"
      >
        <h2
          id="how-built-heading"
          className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]"
        >
          2. How it is built
        </h2>

        <div className="font-math-serif text-base text-[var(--text-secondary)] leading-relaxed space-y-4">
          <p>
            The site is built as a static export in Next.js (TypeScript and
            Tailwind CSS) and hosted on Cloudflare Workers Static Assets. There
            are no user accounts, no database required to read chapters, and no
            analytics bloat blocking page loads.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[var(--text-primary)] font-medium">
                Typesetting:
              </strong>{" "}
              KaTeX renders all inline and display equations with theme-aware
              color tokens matched to the diagrams.
            </li>
            <li>
              <strong className="text-[var(--text-primary)] font-medium">
                Expression parsing:
              </strong>{" "}
              Custom function inputs run locally in your browser using a
              tree-shaken numeric subset of Math.js.
            </li>
            <li>
              <strong className="text-[var(--text-primary)] font-medium">
                2D and 3D graphics:
              </strong>{" "}
              Plots use custom SVG and HTML5 Canvas primitives, while 3D
              surfaces use Three.js WebGL with demand-driven rendering so idle
              tabs do not burn CPU or GPU.
            </li>
            <li>
              <strong className="text-[var(--text-primary)] font-medium">
                Source code:
              </strong>{" "}
              The repository is MIT-licensed and open on GitHub if you want to
              read the implementation, inspect numerical code, or run it
              locally.
            </li>
          </ul>
        </div>
      </section>

      {/* 3. Current status & known rough edges */}
      <section
        aria-labelledby="status-heading"
        className="border-t border-[var(--border-subtle)] pt-8 space-y-4"
      >
        <h2
          id="status-heading"
          className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]"
        >
          3. Current status and known rough edges
        </h2>

        <div className="font-math-serif text-base text-[var(--text-secondary)] leading-relaxed space-y-4">
          <p>
            All seven volumes (six core engineering math volumes plus the
            statistics volume) are published and navigable. Some areas have gone
            through more revision passes than others:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[var(--text-primary)] font-medium">
                Most polished right now:
              </strong>{" "}
              Double and Triple Integrals, Jacobians, Eigenvalues and SVD,
              Fourier Series, and the Central Limit Theorem labs.
            </li>
            <li>
              <strong className="text-[var(--text-primary)] font-medium">
                Still being tightened:
              </strong>{" "}
              Across more than 100 chapters, a few derivations, boundary
              conditions, mobile plot labels, and edge-case inputs still need
              cleanup passes as readers point them out.
            </li>
            <li>
              <strong className="text-[var(--text-primary)] font-medium">
                Numerical limits:
              </strong>{" "}
              Browser-side quadrature and root-finding use finite precision, so
              steep singularities or very high oscillation rates can occasionally
              show approximation artifacts.
            </li>
          </ul>
        </div>
      </section>

      {/* 4. Found a mistake? */}
      <section
        aria-labelledby="feedback-heading"
        className="border-t border-[var(--border-subtle)] pt-8 space-y-4"
      >
        <h2
          id="feedback-heading"
          className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]"
        >
          4. Found a mistake?
        </h2>

        <p className="font-math-serif text-base text-[var(--text-secondary)] leading-relaxed">
          If you are a student, TA, or instructor and you catch a sign error,
          missing domain condition, unclear step, or broken slider, please flag
          it. Even a one-line issue pointing to the chapter URL helps make the
          notes more accurate for everyone else.
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-sans pt-1">
          <a
            href={REPO_ISSUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[var(--math-ink-x)] hover:underline underline-offset-4"
          >
            Open an issue on GitHub
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            Browse the repository
          </a>
          <SafeLink
            href="/donate#suggestions"
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            Send a note via the suggestion form
          </SafeLink>
          <SafeLink
            href="/roadmap"
            className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4"
          >
            View all topics
          </SafeLink>
        </div>
      </section>
    </div>
  );
}
