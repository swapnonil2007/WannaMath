import React from "react";
import Link from "next/link";
import { KaTeXMath } from "@/components/math/KaTeXMath";

/* ═══════════════════════════════════════════════════════════════════════════
 * MODULE S.1 — Exploratory Data Analysis & Descriptive Statistics
 * ═══════════════════════════════════════════════════════════════════════════ */

export function HistogramsDensityKdeLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            First-Principles Derivation • Ch. S.1.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Data Types, Density Normalization, Optimal Bin Rules &amp; KDE Bias–Variance
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#descriptive-eda-center-spread"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Descriptive Formulas →
        </Link>
      </div>

      <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
        Staring at 35 unsorted commute times (<code>14, 41, 12, 39, 16, 43, ...</code>) hides
        whether everyone lives 25 minutes away or half the class bikes 14 minutes while the rest ride
        a 41-minute bus. Sorting values into touching intervals exposes bimodal regimes, skewness,
        and outliers before fitting any model.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-math-serif text-[var(--text-secondary)]">
        <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. NOMINAL (LABELS)
          </span>
          <p>
            Unordered categories (blood types <code>A, B, O</code>, bus routes). Use bar charts,
            never histograms.
          </p>
        </div>
        <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. ORDINAL (RANKED)
          </span>
          <p>
            Ordered labels with unequal gaps (star ratings <code>1★–5★</code>, sizes{" "}
            <code>S, M, L</code>).
          </p>
        </div>
        <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. DISCRETE (COUNTS)
          </span>
          <p>
            Countable whole steps with gaps (defects, coin heads <code>0, 1, 2, ...</code>).
          </p>
        </div>
        <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            4. CONTINUOUS (MEASURED)
          </span>
          <p>
            Smooth values along a ruler (height, voltage, latency <code>12.47 ms</code>). Histograms
            and density curves shine here.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. WHY AREA-1 DENSITY BEATS RAW COUNTS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\text{Density}_j = \frac{n_j}{n\,\Delta x_j} \implies \sum_{j=1}^{k} (\text{Density}_j \cdot \Delta x_j) = 1"
              block
            />
          </div>
          <p>
            Doubling a bin&apos;s width <KaTeXMath math="\Delta x_j" /> doubles how many points fall
            inside it purely from geometry. Dividing by <KaTeXMath math="n\,\Delta x_j" /> makes bar
            area—not height—represent proportion, aligning directly with continuous PDFs.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. FREEDMAN–DIACONIS BIN WIDTH RULE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\Delta x_{\text{FD}} = 2\,\frac{\text{IQR}}{n^{1/3}}, \qquad k_{\text{Sturges}} \approx 1 + \log_2 n"
              block
            />
          </div>
          <p>
            Freedman–Diaconis uses the interquartile range so extreme outliers cannot stretch bin
            width artificially, shrinking bins gently at rate <KaTeXMath math="n^{-1/3}" /> as sample
            size grows.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. KDE BANDWIDTH &amp; WORKED CHECK
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\hat{f}_h(x) = \frac{1}{nh}\sum_{i=1}^{n}\frac{1}{\sqrt{2\pi}}e^{-\frac{1}{2}\left(\frac{x-x_i}{h}\right)^2}"
              block
            />
          </div>
          <p>
            Tiny bandwidth <KaTeXMath math="h \to 0" /> fits jagged spikes (high variance), while
            oversized <KaTeXMath math="h" /> washes out valleys (bias).{" "}
            <strong>Micro-example:</strong> <KaTeXMath math="n = 10" /> scores with{" "}
            <KaTeXMath math="n_j = 3" /> in <code>[60, 70)</code> (<KaTeXMath math="\Delta x=10" />)
            gives <KaTeXMath math="\text{Density} = 3/(10\cdot 10) = 0.03" />, area{" "}
            <KaTeXMath math="0.03 \times 10 = 30\%" />.
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-math-serif text-[var(--text-secondary)]">
        <div className="space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            TRAP 1 • CHERRY-PICKING BIN WIDTHS
          </span>
          <p>
            Setting <strong>k = 3</strong> on bimodal data merges two peaks into one flat plateau;
            setting <strong>k = 24</strong> creates jagged empty gaps. Always inspect multiple bin
            widths or overlay a KDE + rug plot.
          </p>
        </div>
        <div className="space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            TRAP 2 • BAR CHARTS VS. HISTOGRAMS
          </span>
          <p>
            Bar charts plot discrete categories with gaps between bars (often reorderable).
            Histograms plot continuous intervals touching edge-to-edge with zero gaps unless a bin
            genuinely holds zero data.
          </p>
        </div>
      </div>
    </section>
  );
}

export function MeanMedianLossOptimalityLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Optimization &amp; Robustness • Ch. S.1.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            L₂ Calculus Proof for the Mean, L₁ Subgradient for the Median &amp; Breakdown Point
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#descriptive-eda-center-spread"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Center Formulas →
        </Link>
      </div>

      <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
        Picture 11 students in a café averaging $5,500 in savings. If one billionaire walks in,
        nobody else&apos;s account changed—yet the arithmetic mean leaps into the millions while the
        median person in the middle barely shifts. On the seesaw, the Mean acts as a{" "}
        <em>center-of-mass fulcrum</em> where distance multiplies torque.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. DERIVATIVE PROOF: MEAN MINIMIZES L₂
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{d}{dc}\sum_{i=1}^{n}(x_i - c)^2 = -2\sum_{i=1}^{n}(x_i - c) = 0 \implies c = \bar{x}"
              block
            />
          </div>
          <p>
            Equating the first derivative of squared error to zero recovers the torque-balance law{" "}
            <KaTeXMath math="\sum (x_i - \bar{x}) = 0" />. Because pulling one point <KaTeXMath math="10\times" />{" "}
            farther away multiplies its squared penalty by <KaTeXMath math="100\times" />, outliers exert
            huge leverage.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. SIGN COUNTING: MEDIAN MINIMIZES L₁
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{d}{dc}\sum_{i=1}^{n}|x_i - c| = \sum_{x_i < c} 1 - \sum_{x_i > c} 1 = 0"
              block
            />
          </div>
          <p>
            Every observation above <KaTeXMath math="c" /> pulls with unit force <KaTeXMath math="+1" />{" "}
            regardless of distance! Equilibrium holds wherever half the counts sit on each side, giving
            the median a <KaTeXMath math="50\%" /> breakdown point vs. <KaTeXMath math="0\%" /> for{" "}
            <KaTeXMath math="\bar{x}" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. RIGHT SKEW &amp; WORKED CHECK
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\text{Right Skew: } \text{Mode} < \text{Median} < \bar{x}, \qquad \bar{x}_{\text{w}} = \frac{\sum w_i x_i}{\sum w_i}"
              block
            />
          </div>
          <p>
            <strong>Micro-example:</strong> For <code>2, 4, 5, 5, 24</code>,{" "}
            <KaTeXMath math="\bar{x} = 40/5 = 8" />, while <KaTeXMath math="\text{Med} = 5" /> and{" "}
            <KaTeXMath math="\text{Mode} = 5" />—one outlier pushed the mean above 4 of the 5 numbers!
            Trimmed means discard the outer <KaTeXMath math="5\%\text{–}10\%" /> tails.
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-math-serif text-[var(--text-secondary)]">
        <div className="space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            SKEWNESS COMPASS • MEAN VS. MEDIAN
          </span>
          <p>
            Right-skewed distributions pull <KaTeXMath math="\text{Mean} > \text{Median}" />;
            left-skewed distributions pull <KaTeXMath math="\text{Mean} < \text{Median}" />;
            symmetric unimodal laws keep <KaTeXMath math="\text{Mean} \approx \text{Median}" />.
          </p>
        </div>
        <div className="space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            THE BIMODAL TRAP • &ldquo;AVERAGE&rdquo; IN AN EMPTY VALLEY
          </span>
          <p>
            In a two-peak split, both Mean and Median can land right in the empty gap where not a
            single observation sits! Always inspect the distribution shape before reporting any single
            center.
          </p>
        </div>
      </div>
    </section>
  );
}

export function VarianceBesselBoxplotLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Dispersion &amp; Degrees of Freedom • Ch. S.1.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Proof of Bessel&apos;s (n − 1) Correction, Jensen&apos;s Caveat &amp; Robust Spread
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#descriptive-eda-center-spread"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open Spread Formulas →
        </Link>
      </div>

      <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
        Never wade across a river whose <em>average</em> depth is 3 feet—it might be 1 foot at the
        banks and 12 feet in the channel. Center locates the middle, whereas dispersion measures how
        far points wander around it. Because <KaTeXMath math="\sum (x_i - \bar{x}) = 0" /> always
        cancels signed deviations, variance averages squared geometric areas.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            1. ALGEBRAIC PROOF OF BESSEL&apos;S n − 1
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\sum_{i=1}^{n}(X_i - \bar{X})^2 = \sum_{i=1}^{n}(X_i - \mu)^2 - n(\bar{X} - \mu)^2"
              block
            />
          </div>
          <p>
            Taking expectations gives{" "}
            <KaTeXMath math="\mathbb{E}[\sum(X_i-\bar{X})^2] = n\sigma^2 - n(\sigma^2/n) = (n-1)\sigma^2" />.
            One degree of freedom is spent pinning <KaTeXMath math="\bar{X}" />, leaving{" "}
            <KaTeXMath math="n - 1" /> independent deviation directions.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. JENSEN&apos;S INEQUALITY &amp; WORKED CHECK
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\mathbb{E}[s] = \mathbb{E}[\sqrt{s^2}] < \sqrt{\mathbb{E}[s^2]} = \sigma \quad (\text{strict concavity})"
              block
            />
          </div>
          <p>
            Although <KaTeXMath math="s^2" /> is unbiased for <KaTeXMath math="\sigma^2" />, its root{" "}
            <KaTeXMath math="s" /> slightly underestimates <KaTeXMath math="\sigma" /> in small samples
            by Jensen&apos;s inequality. <strong>Worked check:</strong> for <code>2, 4, 6</code> (
            <KaTeXMath math="\bar{x}=4" />),{" "}
            <KaTeXMath math="s^2 = \frac{(-2)^2+0^2+2^2}{3-1} = 4 \implies s = 2" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. WHY TUKEY BOXPLOTS PICK ±1.5 IQR
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\text{For } \mathcal{N}(\mu,\sigma^2):\; \text{IQR} \approx 1.349\sigma \implies 1.5\,\text{IQR} + Q_3 \approx \mu + 2.70\sigma"
              block
            />
          </div>
          <p>
            On a clean Gaussian sample, Tukey fences flag roughly the outer <KaTeXMath math="0.7\%" />{" "}
            tail without letting an existing wild outlier inflate <KaTeXMath math="s" /> and hide
            itself (&ldquo;masking&rdquo;).
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-math-serif text-[var(--text-secondary)]">
        <div className="space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            ROBUST PAIRINGS • MATCH CENTER TO SPREAD
          </span>
          <p>
            Pair <strong>Mean + SD</strong> for symmetric, outlier-free measurements. Pair{" "}
            <strong>Median + IQR</strong> for skewed incomes, latencies, or data with outliers
            beyond the <KaTeXMath math="1.5\times\text{IQR}" /> Tukey fences.
          </p>
        </div>
        <div className="space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            EXCESS KURTOSIS (<KaTeXMath math="\gamma_2" />) WARNING
          </span>
          <p>
            While skewness (<KaTeXMath math="\gamma_1" />) tracks asymmetry, excess kurtosis{" "}
            <KaTeXMath math="\gamma_2 = \mu_4/\sigma^4 - 3" /> measures tail heaviness relative to
            Normal (<KaTeXMath math="0" />). Large <KaTeXMath math="\gamma_2 \gg 0" /> warns of rare
            black-swan extremes!
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * MODULE S.2 — Probability Foundations, Conditioning & Bayes' Theorem
 * ═══════════════════════════════════════════════════════════════════════════ */

export function KolmogorovVennIndependenceLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Three Definitions &amp; Set Logic • Ch. S.2.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Classical, Relative Frequency &amp; Kolmogorov Axioms + Why Disjoint ≠ Independent
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#probability-axioms-bayes"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open Probability Axioms →
        </Link>
      </div>

      <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
        Probability wears three faces that unite inside Kolmogorov&apos;s framework: equally likely
        symmetry (<KaTeXMath math="P_{\text{class}}(A) = |A|/|\Omega|" />), long-run empirical
        stabilization (<KaTeXMath math="P_{\text{freq}}(A) = \lim_{N\to\infty} n_A/N" />), and
        normalized painted area on a unit tabletop <KaTeXMath math="\Omega" /> of total area{" "}
        <code>1.000</code>.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            1. THREE AXIOMS TO INCLUSION–EXCLUSION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="A \cup B = A \sqcup (B \setminus A) \implies P(A \cup B) = P(A) + P(B) - P(A \cap B)"
              block
            />
          </div>
          <p>
            From <KaTeXMath math="P(A)\ge 0" />, <KaTeXMath math="P(\Omega)=1" />, and countable
            disjoint additivity follow <KaTeXMath math="P(A^c)=1-P(A)" />, De Morgan&apos;s flip{" "}
            <KaTeXMath math="(A\cup B)^c = A^c\cap B^c" />, and subtracting double-counted{" "}
            <KaTeXMath math="A\cap B" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            2. DISJOINTNESS VS. INDEPENDENCE PROOF
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="A \cap B = \emptyset,\; P(A), P(B) > 0 \implies P(A \mid B) = 0 \neq P(A)"
              block
            />
          </div>
          <p>
            Mutually exclusive events cannot co-occur, whereas independent events require{" "}
            <em>proportional overlap</em> <KaTeXMath math="P(A\cap B) = P(A)P(B) > 0" />. Knowing{" "}
            <KaTeXMath math="B" /> occurred drives <KaTeXMath math="P(A\mid B)" /> straight to zero!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            3. WORKED DIE &amp; RELIABILITY CHECK
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P(A\cup B)=\frac{3}{6}+\frac{2}{6}-\frac{1}{6}=\frac{2}{3}, \qquad P(A)P(B)=\frac{1}{2}\cdot\frac{1}{3}=\frac{1}{6}"
              block
            />
          </div>
          <p>
            Roll a fair die with <KaTeXMath math="A=\{2,4,6\}" /> and <KaTeXMath math="B=\{5,6\}" />:
            Even and <KaTeXMath math=">4" /> are independent! For independent sensors,{" "}
            <KaTeXMath math="P_{\text{series}} = \prod r_i" /> and{" "}
            <KaTeXMath math="P_{\text{parallel}} = 1 - \prod(1 - r_i)" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ConditionalBayesBaseRateLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Conditioning &amp; Evidence Updating • Ch. S.2.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Multiplication Rule, Multi-Partition Total Probability &amp; Bayes&apos; Theorem
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#probability-axioms-bayes"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Bayes Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            1. MULTIPLICATION &amp; TOTAL PROBABILITY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P(H_i \cap E) = P(H_i)P(E\mid H_i), \qquad P(E) = \sum_{i=1}^{k} P(H_i)P(E\mid H_i)"
              block
            />
          </div>
          <p>
            Conditioning <KaTeXMath math="P(H_j\mid E) = P(H_j\cap E)/P(E)" /> throws away all
            non-<KaTeXMath math="E" /> outcomes. Summing joint tree branches across a partition{" "}
            <KaTeXMath math="\{H_1,\dots,H_k\}" /> builds the total probability denominator{" "}
            <KaTeXMath math="P(E)" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. WORKED 1%-PREVALENCE TEST CALCULATION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P(H \mid +) = \frac{0.95 \times 0.01}{0.95 \times 0.01 + 0.05 \times 0.99} = \frac{0.0095}{0.0590} \approx 16.1\%"
              block
            />
          </div>
          <p>
            Out of <KaTeXMath math="1,000" /> people, <KaTeXMath math="9.5" /> are true positives
            while <KaTeXMath math="49.5" /> are false positives from the healthy{" "}
            <KaTeXMath math="99\%" /> majority! Natural frequencies cure base-rate neglect immediately.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. BAYES FACTOR &amp; PROSECUTOR&apos;S FALLACY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{P(H\mid E_1, E_2)}{P(H^c\mid E_1, E_2)} = \underbrace{\frac{P(E_2\mid H)}{P(E_2\mid H^c)}}_{\text{BF}_2}\cdot \underbrace{\frac{P(E_1\mid H)}{P(E_1\mid H^c)}}_{\text{BF}_1}\cdot \frac{P(H)}{P(H^c)}"
              block
            />
          </div>
          <p>
            <strong>Trap:</strong> Confusing <KaTeXMath math="P(E\mid H^c)" /> (&ldquo;chance of DNA
            match if innocent&rdquo;) with <KaTeXMath math="P(H^c\mid E)" /> (&ldquo;chance innocent
            given match&rdquo;) is the Prosecutor&apos;s Fallacy. With two independent tests, odds
            multiply by <KaTeXMath math="19\times 19=361" /> (<KaTeXMath math="16.1\% \to 78.5\%" />).
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * MODULE S.3 — Random Variables, Moments, MGFs & Inequalities
 * ═══════════════════════════════════════════════════════════════════════════ */

export function DiscreteContinuousMixedRvLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Measure-Unified Distributions • Ch. S.3.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Discrete, Continuous &amp; Mixed Random Variables: Right-Continuous CDFs &amp; Jumps
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#random-variables-cdf"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open RV &amp; CDF Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. WHY CDF IS ALWAYS RIGHT-CONTINUOUS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="F_X(x) = P(X \le x), \qquad P(X = x_0) = F_X(x_0) - F_X(x_0^-)"
              block
            />
          </div>
          <p>
            Including the boundary via <KaTeXMath math="\le" /> ensures{" "}
            <KaTeXMath math="\lim_{x\to x_0^+} F_X(x) = F_X(x_0)" />. Any vertical jump of height{" "}
            <KaTeXMath math="p_0 > 0" /> represents a discrete atom <KaTeXMath math="P(X=x_0)=p_0" />,
            whereas at continuous points <KaTeXMath math="F_X(x_0) = F_X(x_0^-)" /> so{" "}
            <KaTeXMath math="P(X=x_0)=0" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. MIXED RV DECOMPOSITION &amp; WORKED CHECK
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="F_{\text{mix}}(x) = 0.4\,\mathbf{1}_{[0,\infty)}(x) + 0.6\bigl(1 - e^{-x}\bigr)\mathbf{1}_{(0,\infty)}(x)"
              block
            />
          </div>
          <p>
            Consider insurance claims where <KaTeXMath math="40\%" /> of drivers file{" "}
            <KaTeXMath math="X = 0" /> and <KaTeXMath math="60\%" /> file an{" "}
            <KaTeXMath math="\operatorname{Exp}(1)" /> positive loss. Here{" "}
            <KaTeXMath math="F_X(0) = 0.4" /> while <KaTeXMath math="F_X(0^-) = 0" />, so{" "}
            <KaTeXMath math="P(X=0)=0.4" /> and <KaTeXMath math="P(X > 1) = 0.6\,e^{-1} \approx 0.221" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. TRAP: OPEN VS. CLOSED INTERVALS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P(a < X \le b) = F_X(b) - F_X(a), \qquad P(a \le X \le b) = F_X(b) - F_X(a^-)"
              block
            />
          </div>
          <p>
            Beginners routinely subtract <KaTeXMath math="F_X(b) - F_X(a)" /> for closed intervals{" "}
            <KaTeXMath math="[a, b]" />! On discrete or mixed jumps at <KaTeXMath math="a" />,{" "}
            <KaTeXMath math="F_X(b) - F_X(a)" /> drops the point mass <KaTeXMath math="P(X = a)" />;
            always use the left-hand limit <KaTeXMath math="F_X(a^-)" /> when <KaTeXMath math="a" /> is
            included.
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-3 text-xs font-math-serif text-[var(--text-secondary)]">
        <span>
          <strong className="font-tabular-mono uppercase text-[var(--math-ink-grid)] mr-2">
            Volume VI Cross-Link:
          </strong>
          Compare pure continuous PDFs, FTC differentiation <KaTeXMath math="F'_X = f_X" />, and
          continuous integration bounds in Volume VI.
        </span>
        <Link
          href="/probability-numerical-methods/probability-distributions/continuous-pdfs-cdfs"
          className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-grid)] bg-[var(--bg-panel)] font-tabular-mono text-[var(--math-ink-grid)] transition-colors"
        >
          Open Ch. 6.1.1 Continuous PDFs &amp; CDFs →
        </Link>
      </div>
    </section>
  );
}

export function ExpectationMomentsMgfChebyshevLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Moments, Transforms &amp; Bounds • Ch. S.3.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Expectation, Higher Moments, MGFs (<KaTeXMath math="M_X(t)" />), Quantiles &amp; Chebyshev&apos;s Inequality
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#moments-mgf-chebyshev"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Moments &amp; MGF Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. MGF TAYLOR SERIES &amp; WORKED EXP(λ)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="M_X(t) = \int_0^\infty e^{tx}\lambda e^{-\lambda x}\,dx = \frac{\lambda}{\lambda - t} \quad (t < \lambda)"
              block
            />
          </div>
          <p>
            Expanding <KaTeXMath math="\frac{1}{1 - t/\lambda} = 1 + \frac{t}{\lambda} + \frac{t^2}{\lambda^2} + \cdots" />{" "}
            and matching <KaTeXMath math="\mathbb{E}[X^r]t^r/r!" /> instantly gives{" "}
            <KaTeXMath math="\mathbb{E}[X]=1/\lambda" />,{" "}
            <KaTeXMath math="\mathbb{E}[X^2]=2/\lambda^2" />, and{" "}
            <KaTeXMath math="\operatorname{Var}(X)=1/\lambda^2" />—provided <KaTeXMath math="t < \lambda" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. MARKOV → CHEBYSHEV PROOF
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P(|X - \mu| \ge k\sigma) = P\!\left((X-\mu)^2 \ge k^2\sigma^2\right) \le \frac{\mathbb{E}[(X-\mu)^2]}{k^2\sigma^2} = \frac{1}{k^2}"
              block
            />
          </div>
          <p>
            Applying Markov&apos;s inequality to the non-negative variable{" "}
            <KaTeXMath math="Y = (X-\mu)^2" /> yields a distribution-free guarantee: at least{" "}
            <KaTeXMath math="75\%" /> (<KaTeXMath math="k=2" />) and <KaTeXMath math="88.9\%" /> (
            <KaTeXMath math="k=3" />) of mass lies within <KaTeXMath math="\mu \pm k\sigma" /> for{" "}
            <em>any</em> finite-variance distribution.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. TRAP: CAUCHY&apos;S MISSING MOMENTS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\int_{-\infty}^{\infty} \frac{|x|}{\pi(1+x^2)}\,dx = \infty \implies \mathbb{E}[X]\text{ undefined},\; M_X(t) = \infty\;(t\neq 0)"
              block
            />
          </div>
          <p>
            Even though Cauchy is perfectly symmetric around <KaTeXMath math="0" />, its principal
            value cancels <KaTeXMath math="+\infty - \infty" /> illegally: Lebesgue expectation requires{" "}
            <KaTeXMath math="\mathbb{E}[|X|] < \infty" />! Its median and quantiles still exist
            cleanly (<KaTeXMath math="q_{0.5}=0, q_{0.75}=1" />).
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * MODULE S.4 — Special Distributions & System Reliability
 * ═══════════════════════════════════════════════════════════════════════════ */

export function DiscreteBinomialPoissonLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Special Discrete Families • Ch. S.4.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Uniform, Binomial, Geometric (<KaTeXMath math="k \ge 1" />), Negative Binomial (<KaTeXMath math="k \ge 0" />), Hypergeometric &amp; Poisson
          </h2>
        </div>
        <Link
          href="/formulas/statistics-distributions-transforms#special-discrete-distributions"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Discrete Table →
        </Link>
      </div>

      <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
        All six classical discrete distributions grow out of simple counting experiments: equally
        likely integers (Discrete Uniform), fixed-<KaTeXMath math="n" /> independent trials (Binomial),
        waiting until 1st or <KaTeXMath math="r" />-th success (Geometric / Negative Binomial),
        finite-population draws without replacement (Hypergeometric), and rare-event Poisson
        arrivals.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. BINOMIAL INDICATORS &amp; WAITING LAWS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P_{\text{Geo}}(k) = (1-p)^{k-1}p\;(k\ge 1), \qquad P_{\text{NB}}(k) = \binom{k+r-1}{k}p^r(1-p)^k\;(k\ge 0)"
              block
            />
          </div>
          <p>
            Geometric(<KaTeXMath math="p" />) counts total trials <KaTeXMath math="k \ge 1" /> to
            the first hit (memoryless: <KaTeXMath math="P(X>m+k\mid X>m)=P(X>k)" />), whereas
            Negative Binomial(<KaTeXMath math="r,p" />) counts failures <KaTeXMath math="k \ge 0" />{" "}
            before the <KaTeXMath math="r" />-th success, matching a sum of <KaTeXMath math="r" />{" "}
            independent shifted Geometrics.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. HYPERGEOMETRIC FINITE CORRECTION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\operatorname{Var}_{\text{Hyp}}(X) = n\frac{K}{N}\left(1-\frac{K}{N}\right)\underbrace{\frac{N-n}{N-1}}_{\text{FPC}}"
              block
            />
          </div>
          <p>
            Drawing <KaTeXMath math="n" /> chips without replacement from <KaTeXMath math="N" />{" "}
            containing <KaTeXMath math="K" /> defects introduces negative correlation between draws,
            shrinking variance by the finite-population correction <KaTeXMath math="(N-n)/(N-1)" />.
            As <KaTeXMath math="N\to\infty" /> with <KaTeXMath math="K/N = p" />, FPC{" "}
            <KaTeXMath math="\to 1" /> and Hypergeometric merges into Binomial!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. POISSON RARE-EVENT LIMIT &amp; EXAMPLE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\binom{n}{k}\left(\frac{\lambda}{n}\right)^k\!\left(1-\frac{\lambda}{n}\right)^{n-k} \xrightarrow{n\to\infty} \frac{\lambda^k e^{-\lambda}}{k!}"
              block
            />
          </div>
          <p>
            <strong>Worked check:</strong> An API sees <KaTeXMath math="\lambda = 2" /> timeouts/hr:{" "}
            <KaTeXMath math="P(X=0) = e^{-2} \approx 0.135" />,{" "}
            <KaTeXMath math="P(X=1) = 2e^{-2} \approx 0.271" />. <strong>Step-CDF trap:</strong>{" "}
            solid dots mark <KaTeXMath math="F(k)" /> while hollow dots sit at{" "}
            <KaTeXMath math="F(k-1)" />; jump height equals <KaTeXMath math="P(X=k)" />.
          </p>
        </div>
      </div>
    </section>
  );
}

export function SpecialContinuousDistributionsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Continuous Parametric Families • Ch. S.4.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Uniform, Exponential, Gamma, Weibull, Pareto, Beta &amp; Cauchy Tail Stability
          </h2>
        </div>
        <Link
          href="/formulas/statistics-distributions-transforms#special-continuous-distributions"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open Continuous Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            1. EXPONENTIAL, GAMMA &amp; WEIBULL LIFETIMES
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="h_{\text{Wei}}(x) = \frac{k}{\lambda}\left(\frac{x}{\lambda}\right)^{k-1}, \qquad \operatorname{Gamma}(\alpha, \beta)\text{ mean } = \frac{\alpha}{\beta}"
              block
            />
          </div>
          <p>
            Exponential(<KaTeXMath math="\lambda" />) is the unique continuous memoryless law (
            <KaTeXMath math="h(x)=\lambda" />). Gamma(<KaTeXMath math="n,\lambda" />) sums{" "}
            <KaTeXMath math="n" /> independent Exponential waits, while Weibull tunes shape{" "}
            <KaTeXMath math="k" /> across infant mortality (<KaTeXMath math="k&lt;1" />), random
            shocks (<KaTeXMath math="k=1" />), and wear-out (<KaTeXMath math="k&gt;1" />).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. BETA ON (0,1) &amp; PARETO POWER-LAW TAILS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\mathbb{E}[X_{\text{Par}}^r] = \frac{\alpha x_m^r}{\alpha - r} \quad (\text{finite iff } r < \alpha)"
              block
            />
          </div>
          <p>
            <KaTeXMath math="\operatorname{Beta}(\alpha,\beta)" /> molds probabilities on{" "}
            <KaTeXMath math="(0,1)" /> into U-shapes (<KaTeXMath math="\alpha,\beta&lt;1" />),
            uniform (<KaTeXMath math="1,1" />), or tight bells. Meanwhile Pareto decays polynomially
            rather than exponentially: its variance blows up for <KaTeXMath math="\alpha \le 2" />{" "}
            and even its mean vanishes for <KaTeXMath math="\alpha \le 1" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. WORKED CAUCHY LLN FAILURE TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="X_i \stackrel{\text{i.i.d.}}{\sim} \operatorname{Cauchy}(0, 1) \implies \bar{X}_n = \frac{1}{n}\sum_{i=1}^n X_i \sim \operatorname{Cauchy}(0, 1)"
              block
            />
          </div>
          <p>
            Averaging <KaTeXMath math="n = 500" /> Cauchy observations does <em>not</em> shrink
            variance! One monster jump of magnitude <KaTeXMath math="\sim n" /> offsets dividing by{" "}
            <KaTeXMath math="n" />, keeping <KaTeXMath math="\bar{X}_n" /> forever bouncing—use
            sample <strong>medians</strong> for Cauchy location estimation!
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-3 text-xs font-math-serif text-[var(--text-secondary)]">
        <span>
          <strong className="font-tabular-mono uppercase text-[var(--math-ink-grid)] mr-2">
            Volume VI Cross-Link:
          </strong>
          Inspect interactive PDF–CDF integrals and Weibull hazard curves in Volume VI.
        </span>
        <Link
          href="/probability-numerical-methods/probability-distributions/continuous-pdfs-cdfs"
          className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-grid)] bg-[var(--bg-panel)] font-tabular-mono text-[var(--math-ink-grid)] transition-colors"
        >
          Open Ch. 6.1.1 Continuous PDFs &amp; CDFs →
        </Link>
      </div>
    </section>
  );
}

export function NormalZScoreQqPlotLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Continuous Gaussian Geometry • Ch. S.4.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Gaussian Inflection Geometry, Standardization &amp; Reading Q-Q Diagnostic Signatures
          </h2>
        </div>
        <Link
          href="/formulas/statistics-distributions-transforms#special-continuous-distributions"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Normal Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. INFLECTION POINTS AT μ ± σ
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\phi''(z) = (z^2 - 1)\phi(z) = 0 \implies z = \pm 1 \quad (x = \mu \pm \sigma)"
              block
            />
          </div>
          <p>
            One standard deviation marks the exact geometric inflection shoulder where the Gaussian
            bell switches from downward cap curvature to upward tail flare—and super-exponential decay{" "}
            <KaTeXMath math="e^{-z^2/2}" /> confines <KaTeXMath math="99.73\%" /> inside{" "}
            <KaTeXMath math="\pm 3\sigma" /> (<KaTeXMath math="68.27\%" /> at <KaTeXMath math="\pm 1\sigma" />,{" "}
            <KaTeXMath math="95.45\%" /> at <KaTeXMath math="\pm 2\sigma" />).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. AFFINE Z-SCORE &amp; WORKED PACK EXAMPLE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P(a \le X \le b) = \Phi\!\left(\frac{b-\mu}{\sigma}\right) - \Phi\!\left(\frac{a-\mu}{\sigma}\right)"
              block
            />
          </div>
          <p>
            <strong>Worked check:</strong> Coffee packs average <KaTeXMath math="\mu = 250\text{ g}" />{" "}
            (<KaTeXMath math="\sigma = 4\text{ g}" />). A <code>242 g</code> pack has{" "}
            <KaTeXMath math="Z = (242-250)/4 = -2.0 \implies P(X\le 242) = \Phi(-2.0) \approx 2.28\%" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. DECODING Q-Q PLOT BENDS (TRAP)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="z_i^{\text{th}} = \Phi^{-1}\!\left(\frac{i - 0.5}{n}\right) \;\text{ vs. }\; x_{(i)}"
              block
            />
          </div>
          <p>
            The 68–95–99.7 rule holds ONLY for Gaussian shapes! On a Normal Q-Q plot, a{" "}
            <strong>U-shaped curve</strong> warns of right skewness (upper order statistics outpace
            Gaussian tails), while an <strong>S-shape</strong> (low left, high right) diagnoses
            heavy/fat outlier tails.
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-3 text-xs font-math-serif text-[var(--text-secondary)]">
        <span>
          <strong className="font-tabular-mono uppercase text-[var(--math-ink-grid)] mr-2">
            Volume VI Cross-Link:
          </strong>
          Inspect Normal area shading <KaTeXMath math="\int_a^b f_X(x)\,dx" /> directly in Volume VI.
        </span>
        <Link
          href="/probability-numerical-methods/probability-distributions/continuous-pdfs-cdfs"
          className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-grid)] bg-[var(--bg-panel)] font-tabular-mono text-[var(--math-ink-grid)] transition-colors"
        >
          Open Ch. 6.1.1 Continuous PDFs &amp; CDFs →
        </Link>
      </div>
    </section>
  );
}

export function SystemReliabilitySeriesParallelLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
            Reliability Engineering • Ch. S.4.4
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Survival, Hazard Rate, Series/Parallel Topologies &amp; <KaTeXMath math="k" />-out-of-<KaTeXMath math="n" /> MTTF
          </h2>
        </div>
        <Link
          href="/formulas/statistics-distributions-transforms#system-reliability"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-upper)] transition-colors shrink-0"
        >
          Open Reliability Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            1. SURVIVAL–HAZARD INTEGRAL &amp; MTTF
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="R(t) = e^{-\int_0^t h(u)\,du}, \qquad \text{MTTF} = \int_0^\infty t f(t)\,dt = \int_0^\infty R(t)\,dt"
              block
            />
          </div>
          <p>
            Integration by parts proves <KaTeXMath math="\mathbb{E}[T] = \int_0^\infty R(t)\,dt" />{" "}
            whenever <KaTeXMath math="T \ge 0" />—letting engineers compute system MTTF straight
            from survival blocks without differentiating <KaTeXMath math="R_{\text{sys}}(t)" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. SERIES, PARALLEL &amp; k-OUT-OF-n VOTING
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="R_{\text{series}} = \prod R_i, \quad R_{\text{par}} = 1 - \prod(1-R_i), \quad R_{k/n} = \sum_{j=k}^n \binom{n}{j}R^j(1-R)^{n-j}"
              block
            />
          </div>
          <p>
            In series, hazard rates sum (<KaTeXMath math="h_{\text{series}} = \sum h_i" />): 10
            identical <KaTeXMath math="\operatorname{Exp}(\lambda)" /> links cut MTTF to{" "}
            <KaTeXMath math="1/(10\lambda)" />. By contrast, 2-of-3 voting protects against both
            single-unit failures and stuck-on errors.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. WORKED PARALLEL MTTF TRAP (1.5/λ)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\text{MTTF}_{\text{par},2} = \int_0^\infty \bigl(2e^{-\lambda t} - e^{-2\lambda t}\bigr)\,dt = \frac{2}{\lambda} - \frac{1}{2\lambda} = \frac{1.5}{\lambda}"
              block
            />
          </div>
          <p>
            <strong>Trap:</strong> Adding a hot-standby parallel backup does <em>not</em> double
            MTTF from <KaTeXMath math="1/\lambda" /> to <KaTeXMath math="2/\lambda" />—both units
            age simultaneously while active, yielding harmonic growth{" "}
            <KaTeXMath math="(1 + \frac{1}{2} + \dots + \frac{1}{m})/\lambda" />!
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * MODULE S.5 — Functions of a Random Variable
 * ═══════════════════════════════════════════════════════════════════════════ */

export function FunctionOfRandomVariableLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Change of Variables 1D • Ch. S.5.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Distribution of <KaTeXMath math="Y = g(X)" />: CDF Method &amp; Multi-Branch Jacobian Sums
          </h2>
        </div>
        <Link
          href="/formulas/statistics-distributions-transforms#functions-of-random-variable"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Transform Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            1. ALWAYS START WITH THE CDF METHOD
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="F_Y(y) = P\bigl(g(X) \le y\bigr) = P\bigl(X \in g^{-1}((-\infty, y])\bigr)"
              block
            />
          </div>
          <p>
            Unlike plug-in derivative shortcuts, writing the inequality <KaTeXMath math="g(X) \le y" />{" "}
            first automatically flips direction for decreasing maps (<KaTeXMath math="g' < 0" />),
            collects all folding preimage pieces, and catches flat plateaus where discrete spikes form.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. WORKED CHI-SQUARE FROM Y = X²
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f_Y(y) = \frac{f_X(\sqrt{y}) + f_X(-\sqrt{y})}{2\sqrt{y}} = \frac{e^{-y/2}}{\sqrt{2\pi y}} \quad (y > 0)"
              block
            />
          </div>
          <p>
            For <KaTeXMath math="X \sim \mathcal{N}(0,1)" /> and <KaTeXMath math="Y = X^2" />, each{" "}
            <KaTeXMath math="y > 0" /> has two roots <KaTeXMath math="\pm\sqrt{y}" /> with{" "}
            <KaTeXMath math="|g'(\pm\sqrt{y})| = 2\sqrt{y}" />. Summing both branches yields the
            exact <KaTeXMath math="\chi^2_1" /> density with an integrable vertical spike as{" "}
            <KaTeXMath math="y \to 0^+" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. TRAP: VANISHING DERIVATIVE g&apos;(x) = 0
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f_Y(y) = \sum_{x_i:\, g(x_i)=y} \frac{f_X(x_i)}{|g'(x_i)|} \xrightarrow{g'(x_i)\to 0} \infty"
              block
            />
          </div>
          <p>
            Whenever <KaTeXMath math="g" /> bends horizontally (<KaTeXMath math="y = \sin X" /> at{" "}
            <KaTeXMath math="\pm 1" /> or <KaTeXMath math="Y = X^2" /> at <KaTeXMath math="0" />),
            wide <KaTeXMath math="dx" /> strips compress into narrow <KaTeXMath math="dy" /> strips,
            creating integrable arcsine/square-root singularities—and flat constant segments create
            discrete point masses!
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-3 text-xs font-math-serif text-[var(--text-secondary)]">
        <span>
          <strong className="font-tabular-mono uppercase text-[var(--math-ink-grid)] mr-2">
            Volume VI Cross-Link:
          </strong>
          Compare strictly monotone 1D Jacobian transformations in Volume VI.
        </span>
        <Link
          href="/probability-numerical-methods/probability-distributions/continuous-pdfs-cdfs"
          className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-grid)] bg-[var(--bg-panel)] font-tabular-mono text-[var(--math-ink-grid)] transition-colors"
        >
          Open Ch. 6.1.1 Continuous PDFs &amp; CDFs →
        </Link>
      </div>
    </section>
  );
}

export function ProbabilityIntegralTransformLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Universal Simulation Engine • Ch. S.5.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Proof of the Probability Integral Transform &amp; Generalized Inverse-CDF Sampling
          </h2>
        </div>
        <Link
          href="/formulas/statistics-distributions-transforms#functions-of-random-variable"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open PIT Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            1. TWO-LINE PROOF OF FORWARD PIT
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P\bigl(F_X(X) \le u\bigr) = P\bigl(X \le F_X^{-1}(u)\bigr) = F_X\bigl(F_X^{-1}(u)\bigr) = u"
              block
            />
          </div>
          <p>
            For any continuous strictly increasing CDF <KaTeXMath math="F_X" />, the random variable{" "}
            <KaTeXMath math="U = F_X(X)" /> has CDF <KaTeXMath math="F_U(u) = u" /> on{" "}
            <KaTeXMath math="(0,1)" />—exact <KaTeXMath math="\mathcal{U}(0,1)" />! That is also why
            continuous <KaTeXMath math="p" />-values are uniformly distributed under{" "}
            <KaTeXMath math="H_0" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. WORKED INVERSE-CDF EXPONENTIAL SAMPLER
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="F_X(x) = 1 - e^{-\lambda x} = u \implies X = -\frac{1}{\lambda}\ln(1 - U) \stackrel{d}{=} -\frac{1}{\lambda}\ln U"
              block
            />
          </div>
          <p>
            Drawing uniform <KaTeXMath math="U \sim \mathcal{U}(0,1)" /> and reflecting off{" "}
            <KaTeXMath math="F_X^{-1}(U)" /> generates exact <KaTeXMath math="\operatorname{Exp}(\lambda)" />{" "}
            or <KaTeXMath math="\operatorname{Pareto}(\alpha, x_m) = x_m(1-U)^{-1/\alpha}" /> draws
            in one line of code!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. TRAP: DISCRETE STEP-CDF INFIMUM
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="F_X^{-1}(u) = \inf\bigl\{x \in \mathbb{R} : F_X(x) \ge u\bigr\}"
              block
            />
          </div>
          <p>
            If <KaTeXMath math="X" /> is discrete (like Binomial), <KaTeXMath math="F_X" /> has
            jumps and flat steps, so <KaTeXMath math="F_X(X)" /> is <em>not</em> uniform! Yet the
            generalized infimum <KaTeXMath math="F_X^{-1}(U)" /> still samples discrete{" "}
            <KaTeXMath math="X" /> identically because{" "}
            <KaTeXMath math="F_X^{-1}(u) \le x \iff u \le F_X(x)" /> holds everywhere.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * MODULE S.6 — Joint Distributions, Covariance & Bivariate Normal
 * ═══════════════════════════════════════════════════════════════════════════ */

export function JointPmfPdfNonrectangularLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-grid)] block">
            Bivariate Probability Laws • Ch. S.6.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Joint PMF Tables, Non-Rectangular Joint PDFs &amp; Marginal/Conditional Slicing
          </h2>
        </div>
        <Link
          href="/formulas/statistics-distributions-transforms#joint-distributions-bivariate-normal"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-grid)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-grid)] transition-colors shrink-0"
        >
          Open Joint Law Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-grid)] block">
            1. MARGINALIZATION &amp; CONDITIONAL SLICES
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f_X(x) = \int_{y_1(x)}^{y_2(x)} f_{X,Y}(x,y)\,dy, \qquad f_{Y|X}(y \mid x_0) = \frac{f_{X,Y}(x_0, y)}{f_X(x_0)}"
              block
            />
          </div>
          <p>
            For discrete tables, marginals are row/column sums <KaTeXMath math="p_X(x)=\sum_y p(x,y)" />.
            For continuous domains, always track how the active limits{" "}
            <KaTeXMath math="y_1(x) \le y \le y_2(x)" /> depend on <KaTeXMath math="x" /> before
            integrating!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. WORKED TRIANGULAR SUPPORT PROOF
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f_{X,Y}(x,y) = 2\;\text{ on } 0 < x < y < 1 \implies f_X(x) = 2(1-x),\; f_Y(y) = 2y"
              block
            />
          </div>
          <p>
            Even though <KaTeXMath math="f_{X,Y}(x,y) = 2" /> is flat constant with no{" "}
            <KaTeXMath math="xy" /> product term, <KaTeXMath math="f_X(x)f_Y(y) = 4(1-x)y \neq 2" />!
            Knowing <KaTeXMath math="X = x_0" /> pins <KaTeXMath math="Y \mid x_0 \sim \mathcal{U}(x_0, 1)" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. TRAP: NON-RECTANGULAR SUPPORT = DEPENDENCE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="X \perp Y \iff f_{X,Y}(x,y) = g(x)h(y)\mathbf{1}_{A\times B}(x,y) \;\forall (x,y) \in \mathbb{R}^2"
              block
            />
          </div>
          <p>
            Algebraically factoring <KaTeXMath math="g(x)h(y)" /> without checking the indicator{" "}
            <KaTeXMath math="\mathbf{1}_D(x,y)" /> is a classic exam trap! Disks (
            <KaTeXMath math="x^2+y^2\le 1" />), triangles, and parabolic wedges are{" "}
            <em>never</em> Cartesian products <KaTeXMath math="A \times B" />, forcing dependence.
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-3 text-xs font-math-serif text-[var(--text-secondary)]">
        <span>
          <strong className="font-tabular-mono uppercase text-[var(--math-ink-y)] mr-2">
            Volume VI Cross-Link:
          </strong>
          Orbit 3D joint density bells and coordinate-wall marginal shadows in Volume VI.
        </span>
        <Link
          href="/probability-numerical-methods/probability-distributions/joint-bivariate-distributions"
          className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-panel)] font-tabular-mono text-[var(--math-ink-y)] transition-colors"
        >
          Open Ch. 6.1.2 Joint Bivariate 3D Lab →
        </Link>
      </div>
    </section>
  );
}

export function ProductMomentsCovarianceIndependenceLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Dependence &amp; Conditioning • Ch. S.6.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Product Moments, Zero-Covariance Dependence Traps &amp; Laws of Total Expectation/Variance
          </h2>
        </div>
        <Link
          href="/formulas/statistics-distributions-transforms#joint-distributions-bivariate-normal"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Covariance Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. COVARIANCE &amp; CAUCHY–SCHWARZ BOUND
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\bigl|\operatorname{Cov}(X,Y)\bigr| \le \sqrt{\operatorname{Var}(X)\operatorname{Var}(Y)} \iff -1 \le \rho \le 1"
              block
            />
          </div>
          <p>
            Covariance <KaTeXMath math="\mathbb{E}[XY]-\mathbb{E}[X]\mathbb{E}[Y]" /> measures only{" "}
            <em>linear</em> co-movement; normalizing by <KaTeXMath math="\sigma_X\sigma_Y" /> caps{" "}
            <KaTeXMath math="|\rho| \le 1" />, hitting <KaTeXMath math="\pm 1" /> solely when{" "}
            <KaTeXMath math="Y = aX + b" /> almost surely.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            2. TRAP: COV(X,Y) = 0 DOES NOT IMPLY INDEP.
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="X \sim \mathcal{N}(0, 1),\; Y = X^2 \implies \operatorname{Cov}(X, Y) = \mathbb{E}[X^3] - 0\cdot 1 = 0"
              block
            />
          </div>
          <p>
            On <KaTeXMath math="Y = X^2" /> or the unit circle <KaTeXMath math="(\cos\Theta, \sin\Theta)" />,
            positive-slope right arms cancel negative-slope left arms identically, producing{" "}
            <KaTeXMath math="\rho = 0" /> even though <KaTeXMath math="X" /> determines{" "}
            <KaTeXMath math="Y" /> 100%!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. ADAM &amp; EVE LAWS (TOTAL E &amp; VAR)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\operatorname{Var}(Y) = \underbrace{\mathbb{E}\bigl[\operatorname{Var}(Y\mid X)\bigr]}_{\text{within-slice noise}} + \underbrace{\operatorname{Var}\bigl(\mathbb{E}[Y\mid X]\bigr)}_{\text{explained curve variance}}"
              block
            />
          </div>
          <p>
            Iterated expectation <KaTeXMath math="\mathbb{E}[Y]=\mathbb{E}[\mathbb{E}[Y\mid X]]" />{" "}
            averages slice means, while Eve&apos;s Law splits total variance into unexplained noise
            around the regression curve <KaTeXMath math="\mathbb{E}[Y\mid X]" /> plus variation of
            that curve itself!
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-3 text-xs font-math-serif text-[var(--text-secondary)]">
        <span>
          <strong className="font-tabular-mono uppercase text-[var(--math-ink-y)] mr-2">
            Volume VI Cross-Link:
          </strong>
          Inspect 3D correlation tilt and conditional variance shrinkage in Volume VI.
        </span>
        <Link
          href="/probability-numerical-methods/probability-distributions/joint-bivariate-distributions"
          className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-panel)] font-tabular-mono text-[var(--math-ink-y)] transition-colors"
        >
          Open Ch. 6.1.2 Joint Bivariate 3D Lab →
        </Link>
      </div>
    </section>
  );
}

export function BivariateNormalExplorerLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Joint Gaussian Geometry • Ch. S.6.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Bivariate Normal Factorization, Conditional Regression &amp; Mahalanobis Ellipses
          </h2>
        </div>
        <Link
          href="/formulas/statistics-distributions-transforms#joint-distributions-bivariate-normal"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Bivariate Normal Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. WHY ρ = 0 IMPLIES INDEPENDENCE HERE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f_{X,Y} = \frac{e^{-Q(x,y)/2}}{2\pi\sigma_X\sigma_Y\sqrt{1-\rho^2}} \xrightarrow{\rho=0} f_X(x)\,f_Y(y)"
              block
            />
          </div>
          <p>
            Unlike general densities, setting <KaTeXMath math="\rho = 0" /> in the Bivariate Normal
            erases both the <KaTeXMath math="\sqrt{1-\rho^2}" /> factor and the{" "}
            <KaTeXMath math="-2\rho z_x z_y" /> cross-term, factoring{" "}
            <KaTeXMath math="f_{X,Y}" /> identically on all of <KaTeXMath math="\mathbb{R}^2" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. CONDITIONAL REGRESSION &amp; SHRINKAGE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="Y \mid (X=x_0) \sim \mathcal{N}\!\left(\mu_Y + \rho\frac{\sigma_Y}{\sigma_X}(x_0-\mu_X),\; \sigma_Y^2(1-\rho^2)\right)"
              block
            />
          </div>
          <p>
            Completing the square inside <KaTeXMath math="Q(x_0, y)" /> reveals a linear conditional
            mean slope <KaTeXMath math="\rho\sigma_Y/\sigma_X" /> and constant{" "}
            <strong>homoscedastic</strong> conditional variance <KaTeXMath math="\sigma_Y^2(1-\rho^2)" />{" "}
            that shrinks regardless of which <KaTeXMath math="x_0" /> you observed!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. MAHALANOBIS χ²₂ ELLIPSES &amp; TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="Q(X,Y) = (\mathbf{x}-\boldsymbol{\mu})^T\Sigma^{-1}(\mathbf{x}-\boldsymbol{\mu}) \sim \chi^2_2 \quad (95\% \iff Q \le 5.991)"
              block
            />
          </div>
          <p>
            <strong>Trap:</strong> Notice a <KaTeXMath math="95\%" /> 2D probability ellipse uses{" "}
            <KaTeXMath math="\chi^2_{2,\,0.05} \approx 5.991" /> (radius{" "}
            <KaTeXMath math="\sqrt{5.991} \approx 2.45\sigma" />), NOT <KaTeXMath math="1.96\sigma" />!
            Also, two variables can each be Normal marginally without being <em>jointly</em> Bivariate
            Normal.
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-3 text-xs font-math-serif text-[var(--text-secondary)]">
        <span>
          <strong className="font-tabular-mono uppercase text-[var(--math-ink-y)] mr-2">
            Volume VI Cross-Link:
          </strong>
          Orbit the full 3D Bivariate Gaussian bell surface and eigenvector ellipses in Volume VI.
        </span>
        <Link
          href="/probability-numerical-methods/probability-distributions/joint-bivariate-distributions"
          className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-panel)] font-tabular-mono text-[var(--math-ink-y)] transition-colors"
        >
          Open Ch. 6.1.2 Joint Bivariate 3D Lab →
        </Link>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * MODULE S.7 — Transformations & Sums of Random Variables
 * ═══════════════════════════════════════════════════════════════════════════ */

export function BivariateJacobianTransformsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Multivariate Change of Variables • Ch. S.7.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            2D Random-Vector Jacobians, Gamma–Beta Independence &amp; Box–Muller Polar Maps
          </h2>
        </div>
        <Link
          href="/formulas/statistics-distributions-transforms#transformations-sums-convolution"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open 2D Jacobian Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. AREA CONSERVATION &amp; ABSOLUTE |J|
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="f_{U,V}(u,v) = f_{X,Y}\bigl(x(u,v),y(u,v)\bigr)\,\left|\det\frac{\partial(x,y)}{\partial(u,v)}\right|"
              block
            />
          </div>
          <p>
            A tiny rectangle <KaTeXMath math="du\,dv" /> pulls back to a sheared parallelogram of
            area <KaTeXMath math="|J|\,du\,dv" />. Always take the <strong>absolute value</strong>{" "}
            of <KaTeXMath math="\det J" /> (orientation flips can make <KaTeXMath math="\det J &lt; 0" />,
            yet probability density must stay <KaTeXMath math="\ge 0" />).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. WORKED GAMMA–BETA RATIO PROOF
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="x = uv,\; y = u(1-v) \implies |J| = u \implies f_{U,V}(u,v) = \underbrace{\lambda^2 u e^{-\lambda u}}_{\text{Gamma}(2,\lambda)} \cdot \underbrace{1}_{\mathcal{U}(0,1)}"
              block
            />
          </div>
          <p>
            For independent <KaTeXMath math="X, Y \sim \operatorname{Exp}(\lambda)" />, setting{" "}
            <KaTeXMath math="U = X + Y" /> and <KaTeXMath math="V = X/(X+Y)" /> yields{" "}
            <KaTeXMath math="u &gt; 0" /> and <KaTeXMath math="0 &lt; v &lt; 1" /> (a rectangle!),
            proving total lifetime <KaTeXMath math="U" /> and fraction <KaTeXMath math="V" /> are
            statistically independent!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. BOX–MULLER &amp; SUPPORT BOUNDARY TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="X = \sqrt{-2\ln U_1}\cos(2\pi U_2), \quad Y = \sqrt{-2\ln U_1}\sin(2\pi U_2) \stackrel{\text{i.i.d.}}{\sim} \mathcal{N}(0,1)"
              block
            />
          </div>
          <p>
            Polar radius <KaTeXMath math="R^2 \sim \operatorname{Exp}(1/2)" /> and angle{" "}
            <KaTeXMath math="\Theta \sim \mathcal{U}(0,2\pi)" /> invert cleanly via{" "}
            <KaTeXMath math="dx\,dy = r\,dr\,d\theta" />. <strong>Trap:</strong> never forget to
            map original inequalities (<KaTeXMath math="x&gt;0, y&gt;0" />) into <KaTeXMath math="(u,v)" />{" "}
            bounds (e.g., <KaTeXMath math="U=X+Y, V=X-Y \implies |v| &lt; u" />).
          </p>
        </div>
      </div>
    </section>
  );
}

export function SumsConvolutionMgfLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Sums &amp; Reproductive Laws • Ch. S.7.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Flip-and-Slide Convolution Integrals &amp; MGF Multiplication Proofs
          </h2>
        </div>
        <Link
          href="/formulas/statistics-distributions-transforms#transformations-sums-convolution"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open Convolution &amp; MGF Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            1. DERIVATION FROM |J| = 1 TO CONVOLUTION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="S = X + Y,\; V = X \implies f_S(s) = \int_{-\infty}^{\infty} f_X(x)\,f_Y(s - x)\,dx"
              block
            />
          </div>
          <p>
            Setting <KaTeXMath math="x = v, y = s - v" /> has Jacobian <KaTeXMath math="|J| = 1" />.
            Under independence, <KaTeXMath math="f_{X,Y}(x, s-x) = f_X(x)f_Y(s-x)" />; integrating
            out <KaTeXMath math="x" /> flips <KaTeXMath math="f_Y" /> and slides it by{" "}
            <KaTeXMath math="s" /> across <KaTeXMath math="f_X" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. WORKED TRIANGULAR TENT (U + U)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="X,Y \stackrel{\text{i.i.d.}}{\sim} \mathcal{U}(0,1) \implies f_{X+Y}(s) = \int_{\max(0, s-1)}^{\min(1, s)} 1\,dx = \begin{cases} s & 0\le s\le 1 \\ 2 - s & 1 < s \le 2 \end{cases}"
              block
            />
          </div>
          <p>
            Two flat rectangles convolve into a symmetric triangular Irwin–Hall tent peaking at{" "}
            <KaTeXMath math="s = 1" />. Notice why bounds <KaTeXMath math="0\le x\le 1" /> and{" "}
            <KaTeXMath math="0\le s - x \le 1" /> split cleanly at <KaTeXMath math="s = 1" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. MGF PRODUCT &amp; PARAMETER-MATCH TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="M_{X+Y}(t) = \mathbb{E}[e^{tX}e^{tY}] = M_X(t)\,M_Y(t)"
              block
            />
          </div>
          <p>
            Multiplying MGFs proves <KaTeXMath math="\text{Pois}(\lambda_1)+\text{Pois}(\lambda_2)=\text{Pois}(\lambda_1+\lambda_2)" />{" "}
            and <KaTeXMath math="\mathcal{N}+\mathcal{N}=\mathcal{N}" /> instantly.{" "}
            <strong>Trap:</strong> <KaTeXMath math="\text{Bin}(n_1,p_1)+\text{Bin}(n_2,p_2)" /> is{" "}
            <em>not</em> Binomial if <KaTeXMath math="p_1 \neq p_2" />, and Gamma sums require the
            same rate <KaTeXMath math="\beta_1 = \beta_2" />!
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * MODULE S.8 — Sampling Distributions & The Central Limit Theorem
 * ═══════════════════════════════════════════════════════════════════════════ */

export function LlnCentralLimitTheoremLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Asymptotic Convergence • Ch. S.8.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Chebyshev Proof of LLN, Characteristic-Function CLT &amp; Infinite-Variance Failure
          </h2>
        </div>
        <Link
          href="/formulas/statistics-sampling-estimation#lln-clt-asymptotics"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open CLT Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-math-serif text-[var(--text-secondary)]">
        <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. POPULATION DISTRIBUTION
          </span>
          <p>
            Shape of ALL individual observations (<KaTeXMath math="X" />). Can be flat, skewed, or
            U-shaped—increasing <KaTeXMath math="n" /> never alters its parent shape.
          </p>
        </div>
        <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. ONE SAMPLE OF SIZE n
          </span>
          <p>
            The <KaTeXMath math="n" /> draws collected in a single survey, giving one observed sample
            mean <KaTeXMath math="\bar{x}" />.
          </p>
        </div>
        <div className="p-3.5 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-1">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. SAMPLING DISTRIBUTION OF X̄
          </span>
          <p>
            The histogram of MANY sample means <KaTeXMath math="\bar{X}" /> across repeated draws.{" "}
            <strong>This</strong> turns Normal with spread <KaTeXMath math="\sigma/\sqrt{n}" />!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. WHY LLN HOLDS VIA CHEBYSHEV
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P\bigl(|\bar{X}_n - \mu| \ge \varepsilon\bigr) \le \frac{\operatorname{Var}(\bar{X}_n)}{\varepsilon^2} = \frac{\sigma^2}{n\,\varepsilon^2} \xrightarrow{n\to\infty} 0"
              block
            />
          </div>
          <p>
            Averaging <KaTeXMath math="n" /> independent draws divides total variance by{" "}
            <KaTeXMath math="n" />, forcing the probability of missing <KaTeXMath math="\mu" /> by
            any margin <KaTeXMath math="\varepsilon &gt; 0" /> to zero regardless of parent shape!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. WHY GAUSSIAN EMERGES UNIVERSALLY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\varphi_{Z_n}(t) = \left(1 - \frac{t^2}{2n} + o\!\left(\frac{1}{n}\right)\right)^n \xrightarrow{n\to\infty} e^{-t^2/2}"
              block
            />
          </div>
          <p>
            In Fourier frequency space, rescaling sums by <KaTeXMath math="\sqrt{n}" /> kills
            skewness (<KaTeXMath math="n^{-1/2}" />) and kurtosis (<KaTeXMath math="n^{-1}" />),
            leaving only the quadratic variance term that exponentiates to <KaTeXMath math="e^{-t^2/2}" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. WORKED QUADRUPLING &amp; CAUCHY TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\operatorname{SE}(4) = \frac{10}{\sqrt{4}} = 5, \qquad \operatorname{SE}(100) = \frac{10}{\sqrt{100}} = 1"
              block
            />
          </div>
          <p>
            With <KaTeXMath math="\sigma=10" />, you need <KaTeXMath math="4\times" /> more data to
            halve SE. <strong>Trap:</strong> CLT never turns individual raw data Normal, and when{" "}
            <KaTeXMath math="\mathbb{E}[|X|]=\infty" /> (Cauchy), <KaTeXMath math="\bar{X}_n" />{" "}
            stays Cauchy!
          </p>
        </div>
      </div>
    </section>
  );
}

export function ExactSamplingTChi2FLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Exact Small-Sample Laws • Ch. S.8.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Cochran&apos;s Theorem (<KaTeXMath math="\bar{X} \perp S^2" />), Student&apos;s <KaTeXMath math="t" />, <KaTeXMath math="\chi^2" /> &amp; Fisher&apos;s <KaTeXMath math="F" />
          </h2>
        </div>
        <Link
          href="/formulas/statistics-sampling-estimation#normal-sampling-distributions"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open Sampling Laws →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. COCHRAN&apos;S ORTHOGONALITY THEOREM
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\bar{X} \perp S^2 \text{ (Gaussian i.i.d.)}, \qquad \frac{(n-1)S^2}{\sigma^2} \sim \chi^2_{n-1}"
              block
            />
          </div>
          <p>
            Projecting <KaTeXMath math="\mathbf{X} \in \mathbb{R}^n" /> onto{" "}
            <KaTeXMath math="\operatorname{span}(\mathbf{1})" /> leaves an <KaTeXMath math="(n-1)" />
            -dimensional orthogonal residual vector <KaTeXMath math="\mathbf{X} - \bar{X}\mathbf{1}" />{" "}
            statistically independent of <KaTeXMath math="\bar{X}" />—a property that breaks
            immediately for skewed Exponential samples!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. WHY STUDENT&apos;S t HAS FAT TAILS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="t_{n-1} = \frac{(\bar{X}-\mu)/(\sigma/\sqrt{n})}{\sqrt{\chi^2_{n-1}/(n-1)}} \xrightarrow{n\to\infty} \mathcal{N}(0,1)"
              block
            />
          </div>
          <p>
            Gosset noticed at <KaTeXMath math="n = 3" /> (<KaTeXMath math="\nu = 2" />) that drawing{" "}
            <code>10.1, 10.1, 10.2</code> when <KaTeXMath math="\mu = 8" /> gives tiny{" "}
            <KaTeXMath math="s \approx 0.058" /> and <KaTeXMath math="t \approx +64" />! Noisy
            denominator <KaTeXMath math="S" /> stretches tails polynomially until{" "}
            <KaTeXMath math="\nu \to \infty" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. F-RATIO &amp; F₁,ν = tν² IDENTITY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="F_{d_1,d_2} = \frac{\chi^2_{d_1}/d_1}{\chi^2_{d_2}/d_2} = \frac{S_1^2/\sigma_1^2}{S_2^2/\sigma_2^2}, \qquad F_{1,\nu} \stackrel{d}{=} t_\nu^2"
              block
            />
          </div>
          <p>
            Comparing two independent variance estimates follows Fisher&apos;s <KaTeXMath math="F" />.
            Notice squaring a two-group <KaTeXMath math="t_\nu" /> statistic matches a{" "}
            <KaTeXMath math="k=2" /> ANOVA <KaTeXMath math="F_{1,\nu}" /> test identically!
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * MODULE S.9 — Point Estimation & Confidence Intervals
 * ═══════════════════════════════════════════════════════════════════════════ */

export function MleBiasVarianceLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Estimation Theory • Ch. S.9.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Unbiasedness, Consistency, Method of Moments vs. MLE &amp; Bias–Variance MSE
          </h2>
        </div>
        <Link
          href="/formulas/statistics-sampling-estimation#point-estimation-mom-mle"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Estimation Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. WORKED BERNOULLI &amp; UNIFORM(0, θ)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath
              math="\ell(p) = 8\ln p + 4\ln(1-p) \implies \hat{p}_{\text{MLE}} = \frac{8}{12}"
              block
            />
            <KaTeXMath
              math="\mathcal{U}(0,\theta):\; \hat{\theta}_{\text{MoM}} = 2\bar{X} \;\text{vs.}\; \hat{\theta}_{\text{MLE}} = X_{(n)}"
              block
            />
          </div>
          <p>
            For <KaTeXMath math="\mathcal{U}(0,\theta)" />, MoM <KaTeXMath math="2\bar{X}" /> is
            unbiased with variance <KaTeXMath math="\theta^2/(3n)" />, whereas MLE{" "}
            <KaTeXMath math="X_{(n)}" /> has slight bias <KaTeXMath math="-\theta/(n+1)" /> yet{" "}
            <KaTeXMath math="O(1/n^2)" /> MSE—beating MoM dramatically as <KaTeXMath math="n" />{" "}
            grows!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. CONSISTENCY &amp; MSE = BIAS² + VARIANCE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\mathbb{E}\bigl[(\hat{\theta}-\theta)^2\bigr] = \operatorname{Var}(\hat{\theta}) + \operatorname{Bias}(\hat{\theta})^2 \xrightarrow{n\to\infty} 0"
              block
            />
          </div>
          <p>
            Consistency (<KaTeXMath math="\hat{\theta}_n \xrightarrow{p} \theta" />) follows whenever
            both Bias and Variance shrink to zero. Notice Gaussian MLE{" "}
            <KaTeXMath math="\hat{\sigma}^2_{\text{MLE}} = \frac{1}{n}\sum(x_i-\bar{x})^2" /> is
            consistent even though biased by <KaTeXMath math="(n-1)/n" /> at finite <KaTeXMath math="n" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. FISHER CURVATURE &amp; CRAMÉR–RAO FLOOR
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\sqrt{n}(\hat{\theta}_{\text{MLE}} - \theta_0) \xrightarrow{d} \mathcal{N}\!\left(0,\; \frac{1}{I_1(\theta_0)}\right)"
              block
            />
          </div>
          <p>
            A sharper downward curvature <KaTeXMath math="-\ell''(\hat{\theta})" /> at the peak
            yields larger Fisher information and tighter uncertainty, achieving the Cramér–Rao
            variance floor asymptotically.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ConfidenceIntervalCoverageLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-diff)] block">
            Interval Estimation • Ch. S.9.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            1- &amp; 2-Sample Normal Mean Intervals, Asymmetric <KaTeXMath math="\chi^2" />/<KaTeXMath math="F" /> Variance CIs &amp; Coverage Logic
          </h2>
        </div>
        <Link
          href="/formulas/statistics-sampling-estimation#confidence-intervals-normal-proportions"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-diff)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-diff)] transition-colors shrink-0"
        >
          Open CI Formulas →
        </Link>
      </div>

      <p className="font-math-serif text-sm text-[var(--text-secondary)] leading-relaxed">
        Think of tossing 100 circular hoops (<KaTeXMath math="[\bar{x}_i-\text{ME},\; \bar{x}_i+\text{ME}]" />)
        at a tent stake hammered at fixed <KaTeXMath math="\mu = 50" />. Once one interval lands,
        it either traps <KaTeXMath math="\mu" /> or misses it—&ldquo;95% confidence&rdquo;
        guarantees that <strong>95 out of 100</strong> randomly tossed intervals capture the fixed
        parameter.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-diff)] block">
            1. 1- &amp; 2-SAMPLE NORMAL MEAN CIs
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\bar{x} \pm t_{\alpha/2,\,n-1}\frac{s}{\sqrt{n}}, \qquad (\bar{x}_1-\bar{x}_2) \pm t_{\alpha/2,\,\nu}\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}"
              block
            />
          </div>
          <p>
            <strong>Worked check:</strong> With <KaTeXMath math="n=16, \bar{x}=52, s=8" />,{" "}
            <KaTeXMath math="t_{0.025,15}=2.131" /> gives <KaTeXMath math="52 \pm 4.26 = [47.74, 56.26]" />.
            For two groups, use known-<KaTeXMath math="\sigma" /> <KaTeXMath math="Z" /> if variances
            are known, or Welch/pooled <KaTeXMath math="t" /> when estimated.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. ASYMMETRIC χ² &amp; F VARIANCE CIs
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\left[\frac{(n-1)s^2}{\chi^2_{\alpha/2,\,n-1}},\; \frac{(n-1)s^2}{\chi^2_{1-\alpha/2,\,n-1}}\right], \quad \left[\frac{s_1^2/s_2^2}{F_{\alpha/2}},\; \frac{s_1^2/s_2^2}{F_{1-\alpha/2}}\right]"
              block
            />
          </div>
          <p>
            <strong>Key trap:</strong> Because <KaTeXMath math="\sigma^2" /> sits in the denominator
            of <KaTeXMath math="(n-1)S^2/\sigma^2" />, inverting inequalities places the{" "}
            <strong>larger</strong> upper tail <KaTeXMath math="\chi^2_{\alpha/2}" /> in the{" "}
            <strong>lower</strong> bound denominator! Variance intervals are asymmetric around{" "}
            <KaTeXMath math="s^2" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            3. NAIVE SMALL-n Z TRAP &amp; SAMPLE SIZE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="n \ge \left(\frac{z_{\alpha/2}\,\sigma}{E}\right)^2, \qquad \text{ME}(4n) = \frac{1}{2}\text{ME}(n)"
              block
            />
          </div>
          <p>
            Plugging <KaTeXMath math="1.96" /> instead of <KaTeXMath math="t_{\alpha/2, n-1}" /> at{" "}
            <KaTeXMath math="n = 4" /> ignores uncertainty in <KaTeXMath math="s" /> and drops
            coverage below <KaTeXMath math="90\%" />. Halving margin of error <KaTeXMath math="E" />{" "}
            always requires <KaTeXMath math="4\times" /> the data!
          </p>
        </div>
      </div>

      <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] flex flex-wrap items-center justify-between gap-3 text-xs font-math-serif text-[var(--text-secondary)]">
        <span>
          <strong className="font-tabular-mono uppercase text-[var(--math-ink-grid)] mr-2">
            Volume VI Cross-Link:
          </strong>
          Review Normal quantiles and tail areas <KaTeXMath math="F_X(b) - F_X(a)" /> in Volume VI.
        </span>
        <Link
          href="/probability-numerical-methods/probability-distributions/continuous-pdfs-cdfs"
          className="px-2.5 py-1 border border-[var(--border-subtle)] hover:border-[var(--math-ink-grid)] bg-[var(--bg-panel)] font-tabular-mono text-[var(--math-ink-grid)] transition-colors"
        >
          Open Ch. 6.1.1 Continuous PDFs &amp; CDFs →
        </Link>
      </div>
    </section>
  );
}

export function ProportionConfidenceIntervalLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Binomial &amp; Two-Proportion Intervals • Ch. S.9.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Wald Coverage Collapse vs. Wilson Score &amp; Newcombe–Wilson Proportion Intervals
          </h2>
        </div>
        <Link
          href="/formulas/statistics-sampling-estimation#confidence-intervals-normal-proportions"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open Proportion CI Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            1. WHY WALD COLLAPSES NEAR p = 0 OR 1
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\text{Wald}: \; \hat{p} \pm z_{\alpha/2}\sqrt{\frac{\hat{p}(1-\hat{p})}{n}} \xrightarrow{x=0} [0, 0]"
              block
            />
          </div>
          <p>
            At <KaTeXMath math="n = 20, p = 0.05" />, roughly <KaTeXMath math="36\%" /> of samples
            observe <KaTeXMath math="x = 0" /> successes! Wald plugs <KaTeXMath math="\hat{p}=0" />{" "}
            into the standard error, collapsing the interval to a point <KaTeXMath math="[0, 0]" />{" "}
            that misses true <KaTeXMath math="p = 0.05" /> every time.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. INVERTING THE SCORE TEST (WILSON)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{|\hat{p} - p|}{\sqrt{p(1-p)/n}} \le z \implies [l, u] = \frac{\hat{p} + \frac{z^2}{2n} \pm z\sqrt{\frac{\hat{p}(1-\hat{p})}{n} + \frac{z^2}{4n^2}}}{1 + \frac{z^2}{n}}"
              block
            />
          </div>
          <p>
            Solving the quadratic directly in <KaTeXMath math="p" /> keeps true <KaTeXMath math="p" />{" "}
            inside the denominator, guarantees <KaTeXMath math="[l, u] \subseteq [0, 1]" />, and at{" "}
            <KaTeXMath math="x=0, n=20, z=1.96" /> gives{" "}
            <KaTeXMath math="[0,\; \frac{3.8416}{23.8416}] = [0, 0.161]" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            3. TWO-SAMPLE NEWCOMBE–WILSON
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\left[(\hat{p}_1-\hat{p}_2)-\sqrt{(\hat{p}_1-l_1)^2+(u_2-\hat{p}_2)^2},\; (\hat{p}_1-\hat{p}_2)+\sqrt{(u_1-\hat{p}_1)^2+(\hat{p}_2-l_2)^2}\right]"
              block
            />
          </div>
          <p>
            Combining the two individual 1-sample Wilson asymmetric half-widths in quadrature extends
            honest boundary coverage to A/B conversion differences <KaTeXMath math="p_1 - p_2" />{" "}
            without overshooting <KaTeXMath math="[-1, 1]" />.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * MODULE S.10 — Hypothesis Testing, Categorical Tests & ANOVA
 * ═══════════════════════════════════════════════════════════════════════════ */

export function HypothesisTestingPowerLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
            Neyman–Pearson Decision Theory • Ch. S.10.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Critical vs. Acceptance Regions, Type I/II Errors, Power &amp; Neyman–Pearson Lemma
          </h2>
        </div>
        <Link
          href="/formulas/statistics-inference-anova#hypothesis-power-neyman-pearson"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-upper)] transition-colors shrink-0"
        >
          Open Hypothesis Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            1. CRITICAL REGION &amp; PROSECUTOR&apos;S FALLACY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\alpha = P(X \in C \mid H_0), \qquad p = P(\text{Data}_{\ge \text{obs}} \mid H_0) \neq P(H_0 \mid \text{Data})"
              block
            />
          </div>
          <p>
            Every test partitions sample space into a Rejection (Critical) Region{" "}
            <KaTeXMath math="C" /> of size <KaTeXMath math="\alpha" /> and Acceptance Region{" "}
            <KaTeXMath math="C^c" />. Equating <KaTeXMath math="p=0.03" /> with a <KaTeXMath math="3\%" />{" "}
            chance that <KaTeXMath math="H_0" /> is true ignores the prior base rate!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. NEYMAN–PEARSON FUNDAMENTAL LEMMA
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="C^* = \left\{x : \frac{f(x \mid H_1)}{f(x \mid H_0)} \ge k\right\} \implies \text{Power}(C^*) \ge \text{Power}(C)"
              block
            />
          </div>
          <p>
            For simple <KaTeXMath math="H_0" /> vs. <KaTeXMath math="H_1" />, placing outcomes with
            the highest likelihood ratio <KaTeXMath math="\Lambda(x)" /> into <KaTeXMath math="C^*" />{" "}
            achieves strictly maximum Power <KaTeXMath math="1 - \beta" /> among all tests of the
            same Type I size <KaTeXMath math="\alpha" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            3. WORKED POWER CHECK &amp; LARGE-n TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="Z_{\text{pow}} = \frac{3.92 - 4}{2} = -0.04 \implies \text{Power} \approx 51.6\%"
              block
            />
          </div>
          <p>
            With <KaTeXMath math="\sigma=10, n=25" /> (<KaTeXMath math="\text{SE}=2" />),{" "}
            <KaTeXMath math="\alpha=0.05" /> cutoff <KaTeXMath math="3.92" /> catches{" "}
            <KaTeXMath math="\delta=4" /> only half the time! Conversely, at{" "}
            <KaTeXMath math="n=10^6" />, trivial <KaTeXMath math="0.01\%" /> shifts give{" "}
            <KaTeXMath math="p&lt;10^{-8}" />—always pair <KaTeXMath math="p" /> with CIs and
            effect size.
          </p>
        </div>
      </div>
    </section>
  );
}

export function PairedWelchTwoSampleLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Normal Mean Hypothesis Tests • Ch. S.10.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            1-Sample <KaTeXMath math="Z/t" />, Paired Noise Cancellation, Welch&apos;s <KaTeXMath math="t" /> &amp; Cohen&apos;s <KaTeXMath math="d" />
          </h2>
        </div>
        <Link
          href="/formulas/statistics-inference-anova#normal-mean-variance-proportion-tests"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Mean Test Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. 1-SAMPLE Z/t &amp; PAIRED CANCELLATION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="t_{\text{paired}} = \frac{\bar{d}}{s_d/\sqrt{n}}, \qquad \operatorname{Var}(Y - X) = \sigma_X^2 + \sigma_Y^2 - 2\rho\,\sigma_X\sigma_Y"
              block
            />
          </div>
          <p>
            Single-sample tests switch from <KaTeXMath math="Z" /> to <KaTeXMath math="t_{n-1}" />{" "}
            whenever <KaTeXMath math="\sigma" /> is estimated. In before/after studies with{" "}
            <KaTeXMath math="\rho = 0.85" />, pairing subtracts subject baselines inside{" "}
            <KaTeXMath math="d_i = y_i - x_i" />, slashing noise variance by <KaTeXMath math="85\%" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            2. WELCH&apos;S UNPOOLED ADVANTAGE (TRAP)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="t_{\text{Welch}} = \frac{\bar{X}_1 - \bar{X}_2}{\sqrt{s_1^2/n_1 + s_2^2/n_2}}, \qquad \min(n_i-1) \le \nu_{\text{Welch}} \le n_1 + n_2 - 2"
              block
            />
          </div>
          <p>
            <strong>Trap:</strong> Pooling variances when <KaTeXMath math="n_1=8, s_1=2" /> and{" "}
            <KaTeXMath math="n_2=40, s_2=9" /> lets the large sample distort uncertainty and inflate
            false alarms. Welch&apos;s Satterthwaite <KaTeXMath math="\nu" /> safely protects Type I
            error without assuming <KaTeXMath math="\sigma_1 = \sigma_2" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. WORKED COHEN&apos;S d EFFECT SIZE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="d = \frac{54 - 50}{5} = 0.80 \;\text{(Large effect!)}"
              block
            />
          </div>
          <p>
            Unlike <KaTeXMath math="p" />-values, Cohen&apos;s <KaTeXMath math="d = (\bar{x}_1-\bar{x}_2)/s_p" />{" "}
            measures group separation in SD units (<KaTeXMath math="0.2" /> small,{" "}
            <KaTeXMath math="0.5" /> medium, <KaTeXMath math="0.8" /> large) independent of{" "}
            <KaTeXMath math="\sqrt{n}" /> inflation!
          </p>
        </div>
      </div>
    </section>
  );
}

export function VarianceProportionTestsLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            Spread &amp; Rate Hypothesis Tests • Ch. S.10.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Variance Tests (<KaTeXMath math="\chi^2" />, <KaTeXMath math="F" />) &amp; 1-/2-Sample Pooled Proportion <KaTeXMath math="Z" />-Tests
          </h2>
        </div>
        <Link
          href="/formulas/statistics-inference-anova#normal-mean-variance-proportion-tests"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open Variance &amp; Proportion Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            1. 1- &amp; 2-SAMPLE VARIANCE TESTS (χ², F)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\chi^2_0 = \frac{(n-1)s^2}{\sigma_0^2} \sim \chi^2_{n-1}, \qquad F_0 = \frac{s_1^2}{s_2^2} \sim F_{n_1-1,\,n_2-1}"
              block
            />
          </div>
          <p>
            Testing <KaTeXMath math="H_0: \sigma^2 = \sigma_0^2" /> or{" "}
            <KaTeXMath math="H_0: \sigma_1^2 = \sigma_2^2" /> uses asymmetric right-skewed{" "}
            <KaTeXMath math="\chi^2" /> and <KaTeXMath math="F" /> curves. For two-tailed{" "}
            <KaTeXMath math="p" />-values, double the smaller tail:{" "}
            <KaTeXMath math="p = \min(1,\; 2\min(P(T\le t_{\text{obs}}), P(T\ge t_{\text{obs}})))" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. NULL p₀ VS. POOLED p̂ IN PROPORTION Z-TESTS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="Z_1 = \frac{\hat{p} - p_0}{\sqrt{p_0(1-p_0)/n}}, \qquad Z_2 = \frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}_{\text{pool}}(1-\hat{p}_{\text{pool}})(\frac{1}{n_1}+\frac{1}{n_2})}}"
              block
            />
          </div>
          <p>
            Unlike confidence intervals (which estimate SE using <KaTeXMath math="\hat{p}" />),
            hypothesis tests evaluate SE <em>under <KaTeXMath math="H_0" /></em>: 1-sample uses null{" "}
            <KaTeXMath math="p_0(1-p_0)" />, while 2-sample pools{" "}
            <KaTeXMath math="\hat{p}_{\text{pool}} = (x_1+x_2)/(n_1+n_2)" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. TRAP: NON-NORMALITY SENSITIVITY OF χ² / F
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\operatorname{Var}(S^2) = \frac{\sigma^4}{n}\left(\gamma_2 + \frac{2n}{n-1}\right) \quad (\gamma_2 = 0 \text{ only if Normal})"
              block
            />
          </div>
          <p>
            While mean <KaTeXMath math="t" />-tests enjoy CLT protection at moderate <KaTeXMath math="n" />,{" "}
            <KaTeXMath math="\chi^2" /> and <KaTeXMath math="F" /> variance tests depend heavily on
            excess kurtosis <KaTeXMath math="\gamma_2" />! On heavy-tailed data, switch to
            Levene&apos;s or Brown–Forsythe tests.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ChiSquareSimpsonsParadoxLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-lower)] block">
            Categorical Inference &amp; Confounding • Ch. S.10.4
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Goodness-of-Fit (<KaTeXMath math="k - 1 - m" />), Contingency Independence &amp; Simpson&apos;s Paradox
          </h2>
        </div>
        <Link
          href="/formulas/statistics-inference-anova#chi-square-gof-contingency"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Chi-Square Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            1. GOF (k − 1 − m) &amp; SPARSE-BIN POOLING
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\chi^2 = \sum_{i=1}^{k}\frac{(O_i - E_i)^2}{E_i} \sim \chi^2_{k - 1 - m}, \qquad E_{ij} = \frac{R_i C_j}{N}"
              block
            />
          </div>
          <p>
            Fitting <KaTeXMath math="m" /> unknown parameters (e.g., <KaTeXMath math="m=1" /> for
            Poisson <KaTeXMath math="\hat{\lambda}=\bar{x}" />) removes <KaTeXMath math="m" />{" "}
            degrees of freedom. Always feed <strong>raw counts</strong> (never percentages!) and pool
            tail categories whenever any expected count <KaTeXMath math="E_i &lt; 5" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. WORKED COIN &amp; 2×2 Z² EQUIVALENCE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\chi^2 = \frac{(60-50)^2}{50} + \frac{(40-50)^2}{50} = 4.00, \qquad \chi^2_1 \equiv Z_{\text{pool}}^2"
              block
            />
          </div>
          <p>
            At <KaTeXMath math="\text{df}=1" />, <KaTeXMath math="\chi^2=4.00 &gt; 3.84" /> gives{" "}
            <KaTeXMath math="p \approx 0.0455" />. For any <KaTeXMath math="2\times 2" /> table,
            Pearson&apos;s <KaTeXMath math="\chi^2_1" /> equals the squared two-proportion{" "}
            <KaTeXMath math="Z" />-statistic identically!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. ALGEBRA OF SIMPSON&apos;S PARADOX
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{a_1}{b_1} > \frac{c_1}{d_1} \;\text{ and }\; \frac{a_2}{b_2} > \frac{c_2}{d_2} \;\not\!\!\implies \frac{a_1+a_2}{b_1+b_2} > \frac{c_1+c_2}{d_1+d_2}"
              block
            />
          </div>
          <p>
            Weighted averages depend on subgroup denominators! When Treatment A gets assigned mostly
            to severe cases (low survival), its pooled average looks worse even while beating
            Treatment B inside every stratum.
          </p>
        </div>
      </div>
    </section>
  );
}

export function OneWayAnovaDecompositionLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Multi-Group Variance Analysis • Ch. S.10.5
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Orthogonal Proof of SST = SSB + SSW, Expectation of MSB/MSW &amp; Family-Wise Control
          </h2>
        </div>
        <Link
          href="/formulas/statistics-inference-anova#one-way-anova-f-test"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open ANOVA Table →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            1. CROSS-TERM CANCELLATION PROOF
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="(y_{ij}-\bar{y}) = (\bar{y}_i-\bar{y}) + (y_{ij}-\bar{y}_i), \qquad \sum_{j=1}^{n_i}(y_{ij}-\bar{y}_i)=0"
              block
            />
          </div>
          <p>
            Squaring and summing eliminates every cross-product identically because residuals within
            each group sum to zero, decomposing total scatter cleanly into{" "}
            <KaTeXMath math="\text{SST} = \text{SSB} + \text{SSW}" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. WHY E[MSB] ISOLATES SIGNAL &amp; WORKED CHECK
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\mathbb{E}[\text{MSW}] = \sigma^2, \qquad \mathbb{E}[\text{MSB}] = \sigma^2 + \frac{1}{k-1}\sum_{i=1}^{k} n_i(\mu_i - \bar{\mu})^2"
              block
            />
          </div>
          <p>
            <strong>Worked check:</strong> <KaTeXMath math="k=3, N=30" /> with{" "}
            <KaTeXMath math="\text{SSB}=180, \text{SSW}=540" /> yields{" "}
            <KaTeXMath math="F = (180/2)/(540/27) = 90/20 = 4.50" /> (<KaTeXMath math="p\approx 0.020" />)
            and <KaTeXMath math="\eta^2 = 180/720 = 25\%" /> variance explained!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            3. MULTIPLE TESTING &amp; POST-HOC GUARD
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P(\ge 1 \text{ False Positive}) = 1 - (1 - \alpha)^{\binom{k}{2}}"
              block
            />
          </div>
          <p>
            Running all <KaTeXMath math="\binom{5}{2}=10" /> pairwise <KaTeXMath math="t" />-tests at{" "}
            <KaTeXMath math="\alpha=0.05" /> inflates false alarms to <KaTeXMath math="40.1\%" />!
            Remember ANOVA only flags &ldquo;at least one mean differs&rdquo;—follow up with Tukey
            HSD or Bonferroni (<KaTeXMath math="\alpha/m" />).
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
 * MODULE S.11 — Regression, Regularization & Bayesian Modeling
 * ═══════════════════════════════════════════════════════════════════════════ */

export function CorrelationOlsAnscombeLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Linear Modeling • Ch. S.11.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Calculus Derivation of OLS Slope, Regression to the Mean &amp; Prediction Intervals
          </h2>
        </div>
        <Link
          href="/formulas/statistics-regression-bayesian#correlation-ols-simple"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open OLS Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            1. MINIMIZING SQUARED RESIDUALS &amp; EXAMPLE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{\partial \text{SSE}}{\partial b_0}=0 \implies b_0 = \bar{y}-b_1\bar{x}; \qquad \frac{\partial \text{SSE}}{\partial b_1}=0 \implies b_1 = r\frac{s_y}{s_x}"
              block
            />
          </div>
          <p>
            <strong>Worked check:</strong> <KaTeXMath math="r=0.60, s_x=4, s_y=10" /> around{" "}
            <KaTeXMath math="(10,50)" /> gives <KaTeXMath math="b_1 = 0.60(10/4)=1.50" /> and{" "}
            <KaTeXMath math="\hat{y}(14)=56" />. Since <KaTeXMath math="|r| &lt; 1" />,{" "}
            <KaTeXMath math="z_y = r z_x" /> creates <strong>regression to the mean</strong>.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. ORTHOGONALITY, R² = r² &amp; ANSCOMBE TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\sum_{i=1}^{n} e_i = 0, \qquad \sum_{i=1}^{n} x_i e_i = 0 \implies \text{SST} = \text{SSR} + \text{SSE}"
              block
            />
          </div>
          <p>
            Residuals <KaTeXMath math="e_i = y_i - \hat{y}_i" /> sit orthogonal to{" "}
            <KaTeXMath math="x_i" />, yielding <KaTeXMath math="R^2 = r^2" />.{" "}
            <strong>Trap:</strong> High <KaTeXMath math="r" /> never proves causality, and one
            high-leverage corner outlier can flip a line—always plot residuals (Anscombe&apos;s
            Quartet)!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. CONFIDENCE BAND VS. PREDICTION BAND
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\operatorname{Var}(y_{\text{new}} - \hat{y}_0) = \sigma^2 + \sigma^2\left(\frac{1}{n}+\frac{(x_0-\bar{x})^2}{S_{xx}}\right)"
              block
            />
          </div>
          <p>
            Uncertainty about the average line shrinks toward zero as <KaTeXMath math="n \to \infty" />,
            whereas a single future point <KaTeXMath math="y_{\text{new}}" /> always retains its own
            irreducible variance <KaTeXMath math="\sigma^2" /> (<KaTeXMath math="+1" /> under the
            radical).
          </p>
        </div>
      </div>
    </section>
  );
}

export function MultipleRegressionRidgeLassoLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-sweep)] block">
            High-Dimensional Regression • Ch. S.11.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Projection Normal Equations, Collinearity VIF &amp; Geometry of Ridge vs. Lasso
          </h2>
        </div>
        <Link
          href="/formulas/statistics-regression-bayesian#multiple-regression-regularization"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-sweep)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-sweep)] transition-colors shrink-0"
        >
          Open Ridge/Lasso Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. NORMAL EQUATIONS &amp; HAT PROJECTION
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="X^T(\mathbf{y} - X\hat{\boldsymbol{\beta}}) = \mathbf{0} \implies \hat{\boldsymbol{\beta}} = (X^T X)^{-1}X^T\mathbf{y}"
              block
            />
          </div>
          <p>
            Fitted values <KaTeXMath math="\hat{\mathbf{y}} = H\mathbf{y}" /> are the orthogonal
            shadow of <KaTeXMath math="\mathbf{y}" /> onto <KaTeXMath math="\operatorname{Col}(X)" />,
            with <KaTeXMath math="\operatorname{tr}(H)=p+1" /> effective degrees of freedom. Use
            adjusted <KaTeXMath math="R^2_{\text{adj}}" /> and held-out CV since raw train{" "}
            <KaTeXMath math="R^2" /> rises even on pure noise!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            2. WHY COLLINEARITY BLOWS UP β̂
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\operatorname{Var}(\hat{\beta}_j) = \frac{\sigma^2}{\text{SST}_j}\,\underbrace{\frac{1}{1 - R_j^2}}_{\text{VIF}_j}"
              block
            />
          </div>
          <p>
            If <KaTeXMath math="x_2 \approx x_1" /> (<KaTeXMath math="R_j^2 = 0.98 \implies \text{VIF}=50" />),
            tiny eigenvalue <KaTeXMath math="\lambda_{\min}(X^T X)" /> stretches the loss valley into
            a narrow trench where <KaTeXMath math="\hat{\beta}_1" /> and <KaTeXMath math="\hat{\beta}_2" />{" "}
            explode in opposite signs.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. RIDGE CIRCLE VS. LASSO DIAMOND &amp; TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\hat{\boldsymbol{\beta}}_{\text{Ridge}} = (X^T X + \lambda I)^{-1}X^T\mathbf{y} \quad \text{vs.} \quad \|\boldsymbol{\beta}\|_1 \le t"
              block
            />
          </div>
          <p>
            Tilted RSS ellipses tangent to an <KaTeXMath math="L_2" /> circle shrink weights evenly
            (equivalent to a zero-centered Gaussian prior!), whereas <KaTeXMath math="L_1" /> diamond
            corners snap coordinates onto exact zeros. <strong>Trap:</strong> always standardize
            predictors to Z-scores before penalizing!
          </p>
        </div>
      </div>
    </section>
  );
}

export function BayesianConjugateBootstrapLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Modern Bayesian &amp; Computational Inference • Ch. S.11.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Proof of Beta–Binomial Conjugacy, Posterior Shrinkage &amp; Bootstrap Mechanics
          </h2>
        </div>
        <Link
          href="/formulas/statistics-regression-bayesian#bayesian-conjugate-bootstrap"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open Bayes &amp; Bootstrap Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            1. BETA–BINOMIAL CONJUGACY PROOF
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="p(\theta \mid k, n) \propto \bigl[\theta^k(1-\theta)^{n-k}\bigr]\bigl[\theta^{\alpha_0-1}(1-\theta)^{\beta_0-1}\bigr] = \theta^{\alpha_0+k-1}(1-\theta)^{\beta_0+n-k-1}"
              block
            />
          </div>
          <p>
            Matching polynomial exponents means updating prior <KaTeXMath math="(\alpha_0,\beta_0)" />{" "}
            requires no intractable denominator integration—<KaTeXMath math="\operatorname{Beta}(4,4)" />{" "}
            acts like 4 heads + 4 tails of prior pseudo-data! A{" "}
            <strong>95% Credible Interval</strong> literally satisfies{" "}
            <KaTeXMath math="P(L\le\theta\le U \mid D)=0.95" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. PRIOR-TO-DATA CONVEX BLEND
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{\alpha_0 + k}{\alpha_0 + \beta_0 + n} = w\,\frac{\alpha_0}{\alpha_0+\beta_0} + (1-w)\frac{k}{n}, \quad w = \frac{\alpha_0+\beta_0}{\alpha_0+\beta_0+n}"
              block
            />
          </div>
          <p>
            Small datasets gently pull wild MLE ratios toward the prior mean, preventing{" "}
            <KaTeXMath math="100\%" /> overconfidence on 2-for-2 trials; as <KaTeXMath math="n \to \infty" />,{" "}
            <KaTeXMath math="w \to 0" /> and the posterior converges directly onto the MLE.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. EFRON&apos;S BOOTSTRAP &amp; DATA TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="F \approx \hat{F}_n \implies \{X_1^*,\dots,X_n^*\} \stackrel{\text{i.i.d.}}{\sim} \hat{F}_n \implies \bigl[\hat{\theta}^*_{(0.025)},\;\hat{\theta}^*_{(0.975)}\bigr]"
              block
            />
          </div>
          <p>
            Resampling <KaTeXMath math="n" /> values <em>with replacement</em> <KaTeXMath math="1,000+" />{" "}
            times estimates uncertainty for skewed medians and ratios cleanly.{" "}
            <strong>Trap:</strong> bootstrapping never invents missing information—a biased{" "}
            <KaTeXMath math="n=4" /> sample yields a biased bootstrap!
          </p>
        </div>
      </div>
    </section>
  );
}
