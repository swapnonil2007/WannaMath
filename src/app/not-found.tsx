import React from "react";
import { SafeLink } from "@/components/navigation/SafeLink";
import { ArrowLeft, BarChart3, FileText, Map } from "lucide-react";
import { Doodle } from "@/components/doodles/Doodle";
import { KaTeXMath } from "@/components/math/KaTeXMath";

export default function NotFound() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-8">
      <section className="border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 sm:p-10 text-center space-y-6">
        <div className="flex justify-center">
          <Doodle
            id="ufo-stop"
            maxWidth={230}
            maxHeight={148}
            whisper="Coordinate out of domain!"
          />
        </div>

        <div className="space-y-3">
          <span className="px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-xs font-tabular-mono font-semibold text-[var(--math-ink-sweep)] inline-block">
            404 • LIMIT DOES NOT EXIST
          </span>

          <h1 className="font-math-serif text-3xl sm:text-4xl font-semibold text-[var(--text-primary)] tracking-tight">
            This Page Spilled Outside the Domain
          </h1>

          <p className="font-math-serif text-base text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed">
            The route you followed does not map to any chapter, volume, or
            formula sheet in <strong>wanna math</strong>.
          </p>
        </div>

        <div className="max-w-md mx-auto p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-x-auto">
          <KaTeXMath
            math="\lim_{x \to \text{url}} \text{page}(x) = \text{DNE}"
            block
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <SafeLink
            href="/"
            className="px-4 py-2.5 border border-[var(--border-strong)] bg-[#8D9FCE] text-[#1E1F22] font-sans font-semibold text-xs inline-flex items-center gap-2 hover:opacity-95 transition-opacity"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </SafeLink>

          <SafeLink
            href="/roadmap"
            className="px-4 py-2.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-tabular-mono text-xs inline-flex items-center gap-2 transition-colors"
          >
            <Map className="w-3.5 h-3.5 text-[var(--math-ink-z)]" aria-hidden="true" />
            <span>All 116 Topics</span>
          </SafeLink>

          <SafeLink
            href="/formulas"
            className="px-4 py-2.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-tabular-mono text-xs inline-flex items-center gap-2 transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--math-ink-x)]" aria-hidden="true" />
            <span>Formula Sheets</span>
          </SafeLink>

          <SafeLink
            href="/statistics"
            className="px-4 py-2.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-tabular-mono text-xs inline-flex items-center gap-2 transition-colors"
          >
            <BarChart3 className="w-3.5 h-3.5 text-[var(--math-ink-lower)]" aria-hidden="true" />
            <span>Statistics Volume</span>
          </SafeLink>
        </div>

        <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-center gap-3 text-xs font-math-serif italic text-[var(--text-muted)]">
          <Doodle
            id="spilled-coffee"
            maxWidth={96}
            maxHeight={58}
            whisper="Oops — page spilled out of domain!"
          />
          <span>Grab a fresh cup and pick any volume from the top bar.</span>
        </div>
      </section>
    </div>
  );
}
