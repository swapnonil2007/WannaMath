import React from "react";
import type { Metadata } from "next";
import { SafeLink } from "@/components/navigation/SafeLink";
import Image from "next/image";
import {
  ChevronRight,
  ExternalLink,
  GitBranch,
  Globe,
  Map,
  Compass,
  Clock,
  Users,
} from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildAboutJsonLd } from "@/lib/seo/structuredData";
import { buildPageMetadata } from "@/lib/seo/siteConfig";
import { Doodle } from "@/components/doodles/Doodle";

export const metadata: Metadata = buildPageMetadata({
  title: "About Wanna Math — Open-Source Math Visualizations",
  description:
    "About Wanna Math — a free open-source interactive textbook with 116 chapters, 135 2D/3D labs & 22 formula sheets created by Swapnonil Nath (IIT Kharagpur).",
  path: "/about",
  keywords: [
    "about wanna math",
    "Swapnonil Nath IIT Kharagpur",
    "open source math visualization textbook",
  ],
});

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 space-y-10">
      <JsonLd data={buildAboutJsonLd()} />
      <div className="space-y-4">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-tabular-mono text-[var(--text-muted)] border-b border-[var(--border-subtle)] pb-2.5"
        >
        <SafeLink href="/" className="hover:text-[var(--text-primary)]">
          wanna math
        </SafeLink>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="text-[var(--text-primary)] font-medium">About</span>
      </nav>

      {/* Hero / Project Mission */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <span className="px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-panel)] text-xs font-tabular-mono text-[var(--math-ink-grid)] inline-block">
              OPEN-SOURCE PROJECT • VOLUMES I–VI
            </span>
            <h1 className="font-math-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)]">
              About wanna math
            </h1>
            <p className="font-math-serif text-lg text-[var(--text-secondary)] leading-relaxed">
              <strong>wanna math</strong> is an open-source, interactive
              engineering mathematics textbook organized across six core volumes —
              spanning 85 chapters and 104 synchronized 2D/3D laboratories (plus
              22 verified formula reference sheets and a 31-chapter Statistics
              Volume) from single-variable calculus through multivariable vector
              calculus, linear algebra, differential equations, complex transforms,
              and numerical methods.
            </p>
          </div>
          <Doodle
            id="hello"
            maxWidth={220}
            maxHeight={160}
            whisperAlign="right"
            className="hidden sm:inline-flex sm:max-w-[135px] md:max-w-[175px] lg:max-w-none"
          />
        </div>

        {/* Mission & Open Source Goal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-tabular-mono text-[var(--math-ink-x)]">
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>01. INTUITIVE GEOMETRY</span>
            </div>
            <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
              Easier Mathematical Intuition
            </h2>
            <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
              Instead of treating theorems as static equations on paper, each
              chapter pairs formal symbolic notation with interactive visual
              experiments so learners can see directly why formulas work.
            </p>
          </article>

          <article className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-tabular-mono text-[var(--math-ink-y)]">
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>02. PRACTICAL EFFICIENCY</span>
            </div>
            <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
              Saving Time for Engineers
            </h2>
            <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
              Built to save study and reference time for everyone — especially
              engineering students and practitioners who want quick visual
              verification alongside clean derivations.
            </p>
          </article>

          <article className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-tabular-mono text-[var(--math-ink-z)]">
              <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>03. OPEN COLLABORATION</span>
            </div>
            <h2 className="font-math-serif text-xl font-semibold text-[var(--text-primary)]">
              Open Source by Intent
            </h2>
            <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
              The project is intentionally open source so students, educators,
              and developers can inspect the math, suggest improvements, or
              contribute new interactive labs and explanations.
            </p>
          </article>
        </div>

        {/* Open Source Contribute Bar */}
        <div className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 max-w-2xl">
            <Doodle
              id="hand-offering-biscuit"
              maxWidth={96}
              maxHeight={96}
              whisperAlign="left"
              className="hidden md:inline-flex"
            />
            <div className="space-y-1">
              <h2 className="font-math-serif text-lg font-semibold text-[var(--text-primary)]">
                Explore the Syllabus or Contribute on GitHub
              </h2>
              <p className="font-math-serif text-sm text-[var(--text-secondary)]">
                Every chapter, visualization primitive, and syllabus registry
                manifest is open for inspection, bug fixes, and pull requests.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/swapnonil2007/WannaMath"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[38px] px-4 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono font-medium text-[var(--text-primary)] flex items-center gap-2 transition-colors"
            >
              <GitBranch className="w-3.5 h-3.5 text-[var(--math-ink-z)]" aria-hidden="true" />
              <span>GitHub Repository</span>
              <ExternalLink className="w-3 h-3 text-[var(--text-muted)]" aria-hidden="true" />
            </a>
            <SafeLink
              href="/roadmap"
              className="min-h-[38px] px-4 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono font-medium text-[var(--text-primary)] flex items-center gap-2 transition-colors"
            >
              <Map className="w-3.5 h-3.5 text-[var(--math-ink-grid)]" aria-hidden="true" />
              <span>Browse All Topics</span>
            </SafeLink>
          </div>
        </div>
      </section>
      </div>

      {/* Creator & Developer Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-4 border-b border-[var(--border-subtle)] pb-3">
          <Doodle
            id="sailing-ship"
            maxWidth={108}
            maxHeight={86}
            whisper="I'm Captain Davy Jones btw, and I sail the seas of math! (yay!)"
            whisperAlign="left"
            className="hidden sm:inline-flex"
          />
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
              Creator &amp; Developer
            </span>
            <h2 className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mt-1">
              About the Creator
            </h2>
          </div>
        </div>

        <div className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Portrait Frame */}
            <div className="md:col-span-4 lg:col-span-3 flex justify-start">
              <figure className="w-full max-w-[230px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-2 space-y-2">
                <Image
                  src="/images/swapnonil-nath.jpg"
                  alt="Swapnonil Nath"
                  width={338}
                  height={448}
                  sizes="(max-width: 768px) 230px, 230px"
                  priority
                  className="w-full h-auto aspect-[338/448] object-cover object-top block"
                />
                <figcaption className="text-[11px] font-tabular-mono text-[var(--text-muted)] px-1 pb-0.5">
                  Swapnonil Nath • IIT Kharagpur
                </figcaption>
              </figure>
            </div>

            {/* Minimalistic Factual Bio */}
            <div className="md:col-span-8 lg:col-span-9 space-y-5">
              <div className="space-y-1">
                <h3 className="font-math-serif text-2xl font-semibold text-[var(--text-primary)]">
                  Swapnonil Nath
                </h3>
                <p className="text-xs font-tabular-mono text-[var(--text-secondary)]">
                  1st-Year UG • B.Tech in Ocean Engineering and Naval Architecture, IIT Kharagpur
                </p>
              </div>

              <div className="space-y-3 font-math-serif text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                <p>
                  I am a first-year undergraduate pursuing a B.Tech in{" "}
                  <strong className="text-[var(--text-primary)] font-medium">
                    Ocean Engineering and Naval Architecture
                  </strong>{" "}
                  at{" "}
                  <strong className="text-[var(--text-primary)] font-medium">
                    IIT Kharagpur
                  </strong>
                  . I started building <strong>wanna math</strong> to connect
                  standard engineering coursework with direct visual intuition
                  and keep a straightforward, open resource useful for students
                  and engineers.
                </p>
                <p>
                  Outside coursework and open-source math tools, I am a
                  co-founder at{" "}
                  <a
                    href="https://spotmybusiness.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--text-primary)] underline underline-offset-4 hover:text-[var(--math-ink-x)]"
                  >
                    Spot My Business
                  </a>
                  , an internet marketing agency focused on local SEO, web
                  development, and search visibility for businesses.
                </p>
              </div>

              {/* Clean Minimal Links */}
              <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-wrap gap-3">
                <a
                  href="https://github.com/swapnonil2007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] px-3.5 py-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono text-[var(--text-primary)] flex items-center gap-2 transition-colors"
                >
                  <GitBranch className="w-3.5 h-3.5 text-[var(--math-ink-x)]" aria-hidden="true" />
                  <span>GitHub (@swapnonil2007)</span>
                  <ExternalLink className="w-3 h-3 text-[var(--text-muted)]" aria-hidden="true" />
                </a>

                <a
                  href="https://www.linkedin.com/in/swapnonil-nath-gmb-expert/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] px-3.5 py-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono text-[var(--text-primary)] flex items-center gap-2 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-[var(--math-ink-y)]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href="https://spotmybusiness.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[36px] px-3.5 py-1.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono text-[var(--text-primary)] flex items-center gap-2 transition-colors"
                >
                  <Globe className="w-3.5 h-3.5 text-[var(--math-ink-grid)]" aria-hidden="true" />
                  <span>spotmybusiness.in</span>
                  <ExternalLink className="w-3 h-3 text-[var(--text-muted)]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Origin Chronicle / Backstory Section */}
      <section aria-labelledby="backstory-heading" className="space-y-4">
        <div className="flex items-center gap-4 border-b border-[var(--border-subtle)] pb-3">
          <Doodle
            id="ideaaaa"
            maxWidth={78}
            maxHeight={80}
            whisper="A midnight spark, two nights before mid-sems!"
            whisperAlign="left"
            className="hidden sm:inline-flex"
          />
          <div>
            <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
              Origin Chronicle • The Backstory
            </span>
            <h2
              id="backstory-heading"
              className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] mt-1"
            >
              Charts Drawn at Midnight
            </h2>
          </div>
        </div>

        <div className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-9 space-y-5 min-w-0">
            <div className="font-math-serif text-base text-[var(--text-secondary)] leading-relaxed max-w-3xl space-y-4">
              <p>
                The idea of wanna math came so randomly, two nights before my
                mid-sem math exam, when one of my friends in mischief, Ankita,
                asked me for notes. While taking the photographs, it hit me that
                this is a very common scenario around the world two nights before
                an exam—so what if there were a universal note? Universal,
                all-in-one formula sheets so you don&apos;t have to wander across
                different websites.
              </p>
              <p>
                That idea evolved into mathematical visualization during my
                late-night overthinking. As an engineering student, I understand
                that to properly grasp any mathematical concept, you have to be
                able to see clearly what is happening behind the scenes - the
                equations, the matrices - when you close your eyes. If you love
                sleeping in class like me, then that visualization part becomes a
                bit tougher. Desmos helps here to some extent. There are great
                YouTube channels too - my favorite is 3Blue1Brown; Grant explains
                math how it is supposed to be explained. Still, the scarcity of
                different interactive chapters and details across the internet is
                huge. And with that realization, I became determined to fill that
                gap.
              </p>
              <p>
                Well, I started. And I must acknowledge the help and emotional
                support I got from my friends: Srijan and Sagnik, my mates from
                the Mesozoic period; Koushani (you debugged better than me);
                Rajanyya (for your poster templates); Ankita (if you had not asked for
                those notes, this idea might never have crossed my mind);
                Devanurag, for all the hype; and finally Nandini (my pet dog),
                because you are the cutest.
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-4 max-w-3xl">
              <p className="font-math-serif text-base font-medium text-[var(--text-primary)]">
                Thank you all. Love you all. Love you Wanna Math.
              </p>
              <Doodle
                id="dog"
                maxWidth={76}
                maxHeight={54}
                whisper="Woof! — Nandini"
                whisperAlign="right"
              />
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-3 justify-center items-center">
            <Doodle
              id="llama"
              maxWidth={210}
              maxHeight={235}
              whisperAlign="right"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
