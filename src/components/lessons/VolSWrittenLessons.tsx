import React from "react";
import Link from "next/link";
import { KaTeXMath } from "@/components/math/KaTeXMath";

export function HistogramsDensityKdeLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            First-Principles Derivation • Ch. S.1.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Density Normalization, Optimal Bin Rules &amp; Kernel Smoothing Bias–Variance
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#descriptive-eda-center-spread"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Descriptive Formulas →
        </Link>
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
            3. KDE BANDWIDTH BIAS–VARIANCE TRADEOFF
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\hat{f}_h(x) = \frac{1}{nh}\sum_{i=1}^{n}\frac{1}{\sqrt{2\pi}}e^{-\frac{1}{2}\left(\frac{x-x_i}{h}\right)^2}"
              block
            />
          </div>
          <p>
            Tiny bandwidth <KaTeXMath math="h \to 0" /> fits jagged spikes over each point (high
            variance), whereas oversized <KaTeXMath math="h" /> washes out bimodal valleys (high
            smoothing bias). Silverman&apos;s rule <KaTeXMath math="h \approx 1.06\,\hat{\sigma}n^{-1/5}" />{" "}
            balances both.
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
            3. RIGHT SKEW &amp; WEIGHTED AVERAGES
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\text{Right Skew: } \text{Mode} < \text{Median} < \bar{x}, \qquad \bar{x}_{\text{w}} = \frac{\sum w_i x_i}{\sum w_i}"
              block
            />
          </div>
          <p>
            A long upper tail in income or latency data pulls <KaTeXMath math="\bar{x}" /> above the
            typical observation. Trimmed means discard the outer <KaTeXMath math="5\%\text{–}10\%" />{" "}
            tails to bridge median robustness and mean efficiency.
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
            2. JENSEN&apos;S INEQUALITY &amp; COMPUTATIONAL FORM
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\mathbb{E}[s] = \mathbb{E}[\sqrt{s^2}] < \sqrt{\mathbb{E}[s^2]} = \sigma \quad (\text{strict concavity})"
              block
            />
          </div>
          <p>
            Subtle theorem: although <KaTeXMath math="s^2" /> is exactly unbiased for{" "}
            <KaTeXMath math="\sigma^2" />, its square root <KaTeXMath math="s" /> slightly
            underestimates <KaTeXMath math="\sigma" /> in small samples by Jensen&apos;s inequality for
            concave <KaTeXMath math="\sqrt{\cdot}" />.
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
            On a clean Gaussian sample, Tukey fences mark roughly the outer <KaTeXMath math="0.7\%" />{" "}
            tail without letting an existing wild outlier inflate <KaTeXMath math="s" /> and hide
            itself (&ldquo;masking&rdquo;).
          </p>
        </div>
      </div>
    </section>
  );
}

export function KolmogorovVennIndependenceLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-y)] block">
            Set Logic &amp; Measure Theory • Ch. S.2.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Kolmogorov Axioms, Inclusion–Exclusion &amp; Why Disjoint ≠ Independent
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#probability-axioms-bayes"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-y)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-y)] transition-colors shrink-0"
        >
          Open Probability Axioms →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            1. FROM THREE AXIOMS TO ALL SET LAWS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="A \cup B = A \sqcup (B \setminus A) \implies P(A \cup B) = P(A) + P(B) - P(A \cap B)"
              block
            />
          </div>
          <p>
            Writing <KaTeXMath math="B = (B\setminus A) \sqcup (A\cap B)" /> as disjoint pieces lets
            Kolmogorov&apos;s additivity axiom derive Inclusion–Exclusion, complement law{" "}
            <KaTeXMath math="P(A^c)=1-P(A)" />, and monotonicity <KaTeXMath math="A\subseteq B \implies P(A)\le P(B)" />.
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
            Mutually exclusive events cannot overlap, whereas independent events require{" "}
            <em>proportional overlap</em> <KaTeXMath math="P(A\cap B) = P(A)P(B) > 0" />. Knowing{" "}
            <KaTeXMath math="B" /> occurred drives <KaTeXMath math="P(A\mid B)" /> straight to zero!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            3. SERIES VS. PARALLEL RELIABILITY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P_{\text{series}} = \prod_{i=1}^{m} r_i, \qquad P_{\text{parallel}} = 1 - \prod_{i=1}^{m}(1 - r_i)"
              block
            />
          </div>
          <p>
            By De Morgan&apos;s law, a parallel system fails only if <em>every</em> redundant unit
            fails independently—explaining why two <KaTeXMath math="95\%" /> sensors in parallel achieve{" "}
            <KaTeXMath math="1 - (0.05)^2 = 99.75\%" /> reliability.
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
            Evidence Updating • Ch. S.2.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Conditioning Geometry, Worked 1% Base-Rate Calculation &amp; Posterior Odds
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
            1. RENORMALIZING TO THE EVIDENCE WORLD
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P(E) = P(E\mid H)P(H) + P(E\mid H^c)P(H^c)"
              block
            />
          </div>
          <p>
            Partitioning <KaTeXMath math="E = (E\cap H)\sqcup (E\cap H^c)" /> expresses the marginal
            evidence denominator as a weighted average over hypotheses—forming a genuine conditional
            probability measure on the reduced space <KaTeXMath math="E" />.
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
            Out of <KaTeXMath math="1,000" /> people, roughly <KaTeXMath math="9.5" /> are true
            positives while <KaTeXMath math="49.5" /> are false positives from the healthy{" "}
            <KaTeXMath math="99\%" /> majority! Natural frequency counts cure base-rate neglect
            instantly.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. BAYES FACTOR &amp; SEQUENTIAL TESTING
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{P(H\mid E_1, E_2)}{P(H^c\mid E_1, E_2)} = \underbrace{\frac{P(E_2\mid H)}{P(E_2\mid H^c)}}_{\text{BF}_2}\cdot \underbrace{\frac{P(E_1\mid H)}{P(E_1\mid H^c)}}_{\text{BF}_1}\cdot \frac{P(H)}{P(H^c)}"
              block
            />
          </div>
          <p>
            Assuming conditional independence of two confirmatory tests multiplies odds by{" "}
            <KaTeXMath math="19 \times 19 = 361" />—raising a <KaTeXMath math="16.1\%" /> suspect
            result after one positive test cleanly to <KaTeXMath math="78.5\%" /> after a second!
          </p>
        </div>
      </div>
    </section>
  );
}

export function DiscreteBinomialPoissonLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Discrete Probability Laws • Ch. S.2.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Indicator Sums, Geometric Memorylessness &amp; Proof of the Poisson Limit
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#discrete-distributions-table"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open Discrete Table →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. INDICATOR DECOMPOSITION FOR BINOMIAL
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="X = \sum_{i=1}^{n} I_i \implies \mathbb{E}[X] = np, \quad \operatorname{Var}(X) = np(1-p)"
              block
            />
          </div>
          <p>
            Instead of grinding through combinatorial sums, splitting Binomial <KaTeXMath math="X" />{" "}
            into <KaTeXMath math="n" /> independent Bernoulli indicators immediately yields both mean{" "}
            <KaTeXMath math="np" /> and variance <KaTeXMath math="n\operatorname{Var}(I_i) = np(1-p)" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. GEOMETRIC MEMORYLESS PROPERTY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P(X > m + k \mid X > m) = \frac{(1-p)^{m+k}}{(1-p)^m} = (1-p)^k = P(X > k)"
              block
            />
          </div>
          <p>
            If a coin has landed tails <KaTeXMath math="m" /> times in a row, the remaining waiting time
            restarts completely fresh—curing the gambler&apos;s fallacy that heads is &ldquo;due.&rdquo;
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. STEP-BY-STEP POISSON LIMIT (np = λ)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{n!}{k!(n-k)!}\left(\frac{\lambda}{n}\right)^k\!\left(1-\frac{\lambda}{n}\right)^{n-k} \xrightarrow{n\to\infty} \frac{\lambda^k}{k!}e^{-\lambda}"
              block
            />
          </div>
          <p>
            Since <KaTeXMath math="\frac{n(n-1)\cdots(n-k+1)}{n^k} \to 1" /> and{" "}
            <KaTeXMath math="(1-\lambda/n)^n \to e^{-\lambda}" />, rare-event counts over large trial
            batches depend only on the average rate <KaTeXMath math="\lambda = np" />.
          </p>
        </div>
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
            Continuous Gaussian Geometry • Ch. S.3.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Gaussian Inflection Geometry, Standardization &amp; Reading Q-Q Diagnostic Signatures
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#normal-clt-sampling"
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
            <KaTeXMath math="e^{-z^2/2}" /> confines <KaTeXMath math="99.73\%" /> inside <KaTeXMath math="\pm 3\sigma" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. AFFINE LINEARITY OF Z-SCORES
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P(a \le X \le b) = \Phi\!\left(\frac{b-\mu}{\sigma}\right) - \Phi\!\left(\frac{a-\mu}{\sigma}\right)"
              block
            />
          </div>
          <p>
            Changing measurement units (<KaTeXMath math="Y = mX + c" />) cancels cleanly inside{" "}
            <KaTeXMath math="(Y-\mu_Y)/\sigma_Y = Z" /> when <KaTeXMath math="m > 0" />, putting every
            Normal curve onto one dimensionless <KaTeXMath math="\Phi(z)" /> lookup ruler.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. DECODING Q-Q PLOT BENDS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="z_i^{\text{th}} = \Phi^{-1}\!\left(\frac{i - 0.5}{n}\right) \;\text{ vs. }\; x_{(i)}"
              block
            />
          </div>
          <p>
            A U-shaped curve curving upward at both ends diagnoses <strong>right skewness</strong>{" "}
            (upper order statistics outpace Gaussian tails); an S-shape dipping low on the left and
            shooting high on the right diagnoses <strong>heavy/fat tails</strong>.
          </p>
        </div>
      </div>
    </section>
  );
}

export function LlnCentralLimitTheoremLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Asymptotic Convergence • Ch. S.3.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Chebyshev Proof of LLN, Characteristic-Function CLT &amp; Infinite-Variance Failure
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#normal-clt-sampling"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-z)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-z)] transition-colors shrink-0"
        >
          Open CLT Formulas →
        </Link>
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
            <KaTeXMath math="n" />, forcing the probability of missing <KaTeXMath math="\mu" /> by any
            margin <KaTeXMath math="\varepsilon &gt; 0" /> to zero regardless of parent shape!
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
            3. QUADRUPLING RULE &amp; CAUCHY TRAP
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\operatorname{SE}_{4n} = \frac{\sigma}{\sqrt{4n}} = \frac{1}{2}\operatorname{SE}_n, \qquad \bar{X}_n^{\text{Cauchy}} \stackrel{d}{=} X_1"
              block
            />
          </div>
          <p>
            To halve sampling error, you must collect <KaTeXMath math="4\times" /> the data. And if{" "}
            <KaTeXMath math="\mathbb{E}[|X|]=\infty" /> (Cauchy tails), averaging fails to concentrate
            at all: the average of 1,000 Cauchy draws is just as wild as one draw!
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
            Exact Small-Sample Laws • Ch. S.3.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Cochran Orthogonal Partition, Student&apos;s t Heavy Tails &amp; Fisher&apos;s F
          </h2>
        </div>
        <Link
          href="/formulas/statistics-descriptive-probability#normal-clt-sampling"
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
              math="\bar{X} \perp s^2 \text{ (for Gaussian draws)}, \qquad \frac{(n-1)s^2}{\sigma^2} \sim \chi^2_{n-1}"
              block
            />
          </div>
          <p>
            Projecting <KaTeXMath math="\mathbf{X} \in \mathbb{R}^n" /> onto the line{" "}
            <KaTeXMath math="\operatorname{span}(\mathbf{1})" /> leaves an <KaTeXMath math="(n-1)" />
            -dimensional orthogonal residual vector <KaTeXMath math="\mathbf{X} - \bar{X}\mathbf{1}" />{" "}
            that is statistically independent of <KaTeXMath math="\bar{X}" />!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. WHY STUDENT&apos;S t HAS WIDER TAILS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="t_{n-1} = \frac{(\bar{X}-\mu)/(\sigma/\sqrt{n})}{\sqrt{\chi^2_{n-1}/(n-1)}} \xrightarrow{n\to\infty} \mathcal{N}(0,1)"
              block
            />
          </div>
          <p>
            Random draws where <KaTeXMath math="s" /> happens to underestimate <KaTeXMath math="\sigma" />{" "}
            inflate <KaTeXMath math="|t|" />, creating polynomial tails (<KaTeXMath math="(1+t^2/\nu)^{-(\nu+1)/2}" />)
            that collapse back to <KaTeXMath math="e^{-t^2/2}" /> as <KaTeXMath math="\nu \to \infty" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. F-RATIO &amp; F₁,ν = tν² IDENTITY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="F_{d_1,d_2} = \frac{\chi^2_{d_1}/d_1}{\chi^2_{d_2}/d_2}, \qquad F_{1,\nu} \stackrel{d}{=} t_\nu^2"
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

export function MleBiasVarianceLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-x)] block">
            Estimation Theory • Ch. S.4.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Worked Bernoulli &amp; Gaussian MLEs, Cramér–Rao Bound &amp; MSE Decomposition
          </h2>
        </div>
        <Link
          href="/formulas/statistics-inference-anova#mle-bias-variance"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open MLE Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. WORKED BERNOULLI &amp; NORMAL MLE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto space-y-1">
            <KaTeXMath math="\ell(p) = k\ln p + (n-k)\ln(1-p) \implies \hat{p}_{\text{MLE}} = \frac{k}{n}" block />
            <KaTeXMath math="\hat{\mu}_{\text{MLE}} = \bar{x}, \qquad \hat{\sigma}^2_{\text{MLE}} = \frac{1}{n}\sum (x_i - \bar{x})^2" block />
          </div>
          <p>
            Notice MLE maximizes sample fit using <KaTeXMath math="1/n" /> for variance (not{" "}
            <KaTeXMath math="1/(n-1)" />), illustrating that likelihood optimality does not
            automatically guarantee finite-sample unbiasedness!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            2. PROOF: MSE = BIAS² + VARIANCE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\mathbb{E}\bigl[(\hat{\theta}-\theta)^2\bigr] = \mathbb{E}\bigl[(\hat{\theta}-\mathbb{E}\hat{\theta}) + (\mathbb{E}\hat{\theta}-\theta)\bigr]^2 = \operatorname{Var}(\hat{\theta}) + \operatorname{Bias}^2"
              block
            />
          </div>
          <p>
            The cross-term <KaTeXMath math="2(\mathbb{E}\hat{\theta}-\theta)\mathbb{E}[\hat{\theta}-\mathbb{E}\hat{\theta}]" />{" "}
            vanishes identically! Regularized or shrinkage estimators accept tiny bias to slash high
            variance and beat unbiased rules on total MSE.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. FISHER CURVATURE &amp; ASYMPTOTIC EFFICIENCY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\sqrt{n}(\hat{\theta}_{\text{MLE}} - \theta_0) \xrightarrow{d} \mathcal{N}\!\left(0,\; \frac{1}{I_1(\theta_0)}\right)"
              block
            />
          </div>
          <p>
            A sharper downward curvature <KaTeXMath math="-\ell''(\hat{\theta})" /> at the peak
            yields larger Fisher information and tighter uncertainty, achieving the Cramér–Rao variance
            floor asymptotically.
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
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-cage)] block">
            Interval Estimation • Ch. S.4.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Pivotal Quantity Inversion, Coverage Logic &amp; Sample-Size Planning
          </h2>
        </div>
        <Link
          href="/formulas/statistics-inference-anova#confidence-intervals-power"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-cage)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-cage)] transition-colors shrink-0"
        >
          Open CI Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-cage)] block">
            1. PIVOTAL QUANTITY INVERSION PROOF
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="P\!\left(\left|\frac{\bar{X}-\mu}{s/\sqrt{n}}\right| \le t_{\alpha/2,\,n-1}\right) = 1-\alpha \iff P\!\left(\bar{X}-\text{ME} \le \mu \le \bar{X}+\text{ME}\right) = 1-\alpha"
              block
            />
          </div>
          <p>
            Before drawing data, both endpoints <KaTeXMath math="\bar{X} \pm \text{ME}" /> are
            random variables bracketing fixed <KaTeXMath math="\mu" /> with probability{" "}
            <KaTeXMath math="1 - \alpha" />. Once numbers are plugged in, the interval either hits or
            misses—there is no <KaTeXMath math="95\%" /> randomness left in <KaTeXMath math="\mu" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. PRECISION–CONFIDENCE TRADEOFF
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\text{Width} = 2\,t_{\alpha/2,\,n-1}\frac{s}{\sqrt{n}}"
              block
            />
          </div>
          <p>
            Raising confidence from <KaTeXMath math="95\%" /> to <KaTeXMath math="99\%" /> pushes{" "}
            <KaTeXMath math="z^*" /> from <KaTeXMath math="1.96" /> to <KaTeXMath math="2.576" />{" "}
            (<KaTeXMath math="31\%" /> wider interval); only increasing sample size <KaTeXMath math="n" />{" "}
            boosts accuracy without sacrificing confidence.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            3. SAMPLE-SIZE PLANNING FORMULA
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="n \ge \left(\frac{z_{\alpha/2}\,\sigma}{E}\right)^2, \qquad n_{\text{prop}} \ge \frac{z_{\alpha/2}^2\,p(1-p)}{E^2} \le \frac{z_{\alpha/2}^2}{4E^2}"
              block
            />
          </div>
          <p>
            In pre-study polling, setting conservative worst-case variance <KaTeXMath math="p(1-p)=1/4" />{" "}
            for <KaTeXMath math="E = 0.03" /> at <KaTeXMath math="95\%" /> yields{" "}
            <KaTeXMath math="n \approx (1.96)^2/(4\cdot 0.03^2) \approx 1,068" /> respondents!
          </p>
        </div>
      </div>
    </section>
  );
}

export function HypothesisTestingPowerLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-upper)] block">
            Neyman–Pearson Decision Theory • Ch. S.4.3
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            p-Value Conditioning, Non-Centrality Power Curves &amp; Significance vs. Effect Size
          </h2>
        </div>
        <Link
          href="/formulas/statistics-inference-anova#confidence-intervals-power"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-upper)] transition-colors shrink-0"
        >
          Open Hypothesis Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-upper)] block">
            1. PROSECUTOR&apos;S FALLACY VS. p-VALUE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="p = P(\text{Data}_{\ge \text{obs}} \mid H_0) \neq P(H_0 \mid \text{Data})"
              block
            />
          </div>
          <p>
            Equating <KaTeXMath math="p = 0.03" /> with a <KaTeXMath math="3\%" /> null probability
            ignores the prior base rate of <KaTeXMath math="H_0" />. Equivalently, rejecting{" "}
            <KaTeXMath math="H_0" /> at level <KaTeXMath math="\alpha" /> matches checking whether{" "}
            <KaTeXMath math="\mu_0" /> lies outside the <KaTeXMath math="(1-\alpha)" /> CI!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-y)] block">
            2. POWER DEPENDS ON Δ√n / σ
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\text{Power} = 1 - \beta \approx \Phi\!\left(\frac{|\mu_1 - \mu_0|\sqrt{n}}{\sigma} - z_{\alpha/2}\right)"
              block
            />
          </div>
          <p>
            Underpowered studies (<KaTeXMath math="\text{Power} \approx 20\%" />) not only miss true
            effects—statistically significant &ldquo;wins&rdquo; in noisy, underpowered tests severely
            exaggerate effect sizes (&ldquo;winner&apos;s curse&rdquo;).
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            3. STATISTICAL VS. PRACTICAL SIGNIFICANCE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="Z_{\text{obs}} = \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} \xrightarrow{n \to 10^6} \pm\infty \text{ for any } \delta \neq 0"
              block
            />
          </div>
          <p>
            With millions of observations, a tiny <KaTeXMath math="0.01\%" /> change produces{" "}
            <KaTeXMath math="p &lt; 10^{-8}" /> even if practically worthless—always report the
            confidence interval and effect size alongside <KaTeXMath math="p" />.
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
            Comparative Experiments • Ch. S.5.1
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Variance Cancellation in Paired Tests, Welch–Satterthwaite df &amp; Cohen&apos;s d
          </h2>
        </div>
        <Link
          href="/formulas/statistics-inference-anova#two-sample-chi-square"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-x)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-x)] transition-colors shrink-0"
        >
          Open Two-Sample Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            1. WHY PAIRING SLASHES NOISE VARIANCE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\operatorname{Var}(Y - X) = \sigma_X^2 + \sigma_Y^2 - 2\rho\,\sigma_X\sigma_Y"
              block
            />
          </div>
          <p>
            When subjects have baseline correlation <KaTeXMath math="\rho = 0.85" />, paired
            difference variance drops by <KaTeXMath math="85\%" /> compared to an independent
            two-sample design—canceling subject-to-subject noise inside{" "}
            <KaTeXMath math="d_i = y_i - x_i" />.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            2. WELCH&apos;S UNPOOLED ADVANTAGE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\min(n_1-1,\, n_2-1) \le \nu_{\text{Welch}} \le n_1 + n_2 - 2"
              block
            />
          </div>
          <p>
            Student&apos;s equal-variance pooled <KaTeXMath math="t" /> severely over-rejects when a
            smaller sample happens to carry larger variance. Welch&apos;s Satterthwaite approximation
            never pools <KaTeXMath math="s_1, s_2" /> and safely adjusts degrees of freedom downward.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            3. SCALE-FREE COHEN&apos;S d EFFECT SIZE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="d = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}}}"
              block
            />
          </div>
          <p>
            Benchmarks around <KaTeXMath math="0.2" /> (small), <KaTeXMath math="0.5" /> (medium), and{" "}
            <KaTeXMath math="0.8" /> (large) quantify separation in standard-deviation units independent
            of <KaTeXMath math="\sqrt{n}" /> inflation.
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
            Categorical Inference &amp; Confounding • Ch. S.5.2
          </span>
          <h2 className="text-xl font-math-serif font-semibold text-[var(--text-primary)]">
            Expected Independence Derivation, Constraint Degrees of Freedom &amp; Simpson&apos;s Reversal
          </h2>
        </div>
        <Link
          href="/formulas/statistics-inference-anova#two-sample-chi-square"
          className="px-3 py-1.5 border border-[var(--border-subtle)] hover:border-[var(--math-ink-lower)] bg-[var(--bg-canvas)] text-xs font-tabular-mono text-[var(--math-ink-lower)] transition-colors shrink-0"
        >
          Open Chi-Square Formulas →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-math-serif text-[var(--text-secondary)] leading-relaxed">
        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-lower)] block">
            1. WHY E_ij = R_i C_j / N &amp; df = (r−1)(c−1)
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="E_{ij} = N \cdot \hat{P}(\text{Row } i)\hat{P}(\text{Col } j) = N\frac{R_i}{N}\frac{C_j}{N} = \frac{R_i C_j}{N}"
              block
            />
          </div>
          <p>
            Once marginal row totals <KaTeXMath math="R_i" /> and column totals{" "}
            <KaTeXMath math="C_j" /> are fixed from the table, filling an{" "}
            <KaTeXMath math="(r-1)\times(c-1)" /> upper-left block determines all remaining border cells
            uniquely!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-z)] block">
            2. TWO-BY-TWO EQUIVALENCE TO Z²
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\chi^2_{1} = \sum_{i=1}^{2}\sum_{j=1}^{2}\frac{(O_{ij}-E_{ij})^2}{E_{ij}} = \left(\frac{\hat{p}_1 - \hat{p}_2}{\sqrt{\hat{p}(1-\hat{p})(1/n_1 + 1/n_2)}}\right)^2"
              block
            />
          </div>
          <p>
            For any <KaTeXMath math="2\times 2" /> contingency table, Pearson&apos;s{" "}
            <KaTeXMath math="\chi^2" /> with <KaTeXMath math="\text{df}=1" /> matches the squared
            two-proportion <KaTeXMath math="Z" />-statistic identically—with expected counts{" "}
            <KaTeXMath math="E_{ij} \ge 5" /> guarding continuity.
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
            to severe cases (low survival), its pooled average looks worse even while beating Treatment
            B inside every stratum.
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
            Multi-Group Variance Analysis • Ch. S.5.3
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
            2. WHY E[MSB] ISOLATES TREATMENT SIGNAL
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\mathbb{E}[\text{MSW}] = \sigma^2, \qquad \mathbb{E}[\text{MSB}] = \sigma^2 + \frac{1}{k-1}\sum_{i=1}^{k} n_i(\mu_i - \bar{\mu})^2"
              block
            />
          </div>
          <p>
            Because both mean squares estimate <KaTeXMath math="\sigma^2" /> when all group means
            match (<KaTeXMath math="\mu_1=\dots=\mu_k" />), the ratio <KaTeXMath math="F = \text{MSB}/\text{MSW}" />{" "}
            hovers near <KaTeXMath math="1" /> under <KaTeXMath math="H_0" /> and spikes only when means
            diverge.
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
            <KaTeXMath math="\alpha=0.05" /> inflates false alarms to <KaTeXMath math="40.1\%" />! Use
            the omnibus <KaTeXMath math="F" />-test first, then Bonferroni or Tukey HSD for pairwise
            differences.
          </p>
        </div>
      </div>
    </section>
  );
}

export function CorrelationOlsAnscombeLesson() {
  return (
    <section className="border border-[var(--border-subtle)] bg-[var(--bg-panel)] p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div>
          <span className="text-xs font-tabular-mono uppercase tracking-wider text-[var(--math-ink-z)] block">
            Linear Modeling • Ch. S.6.1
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
            1. MINIMIZING SQUARED RESIDUALS
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\frac{\partial \text{SSE}}{\partial b_0}=0 \implies b_0 = \bar{y}-b_1\bar{x}; \qquad \frac{\partial \text{SSE}}{\partial b_1}=0 \implies b_1 = r\frac{s_y}{s_x}"
              block
            />
          </div>
          <p>
            Equating both partial derivatives forces the OLS line through centroid{" "}
            <KaTeXMath math="(\bar{x}, \bar{y})" /> with standardized slope <KaTeXMath math="z_y = r\,z_x" />.
            Notice <KaTeXMath math="|r| &lt; 1" /> automatically produces <strong>regression to the mean</strong>!
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-x)] block">
            2. ORTHOGONALITY &amp; R² = r² GEOMETRY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\sum_{i=1}^{n} e_i = 0, \qquad \sum_{i=1}^{n} x_i e_i = 0 \implies \text{SST} = \text{SSR} + \text{SSE}"
              block
            />
          </div>
          <p>
            Residuals <KaTeXMath math="e_i = y_i - \hat{y}_i" /> sit strictly orthogonal to{" "}
            <KaTeXMath math="x_i" />, splitting outcome variance into explained{" "}
            <KaTeXMath math="R^2 = \text{SSR}/\text{SST}" /> and unexplained noise—though residual
            plots remain mandatory (Anscombe&apos;s warning).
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
            irreducible variance <KaTeXMath math="\sigma^2" /> (<KaTeXMath math="+1" /> under the radical).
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
            High-Dimensional Regression • Ch. S.6.2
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
            Fitted values <KaTeXMath math="\hat{\mathbf{y}} = H\mathbf{y}" /> are the literal
            orthogonal shadow of <KaTeXMath math="\mathbf{y}" /> onto the column plane{" "}
            <KaTeXMath math="\operatorname{Col}(X)" />, with trace <KaTeXMath math="\operatorname{tr}(H)=p+1" />{" "}
            measuring effective model degrees of freedom.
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
            If predictor <KaTeXMath math="x_2 \approx x_1" /> (<KaTeXMath math="R_j^2 = 0.98 \implies \text{VIF}=50" />),
            tiny eigenvalue <KaTeXMath math="\lambda_{\min}(X^T X)" /> stretches the loss valley into
            a narrow trench where <KaTeXMath math="\hat{\beta}_1" /> and <KaTeXMath math="\hat{\beta}_2" />{" "}
            explode in opposite signs.
          </p>
        </div>

        <div className="p-4 border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-2">
          <span className="font-tabular-mono font-semibold text-[var(--math-ink-sweep)] block">
            3. RIDGE CIRCLE VS. LASSO DIAMOND SPARSITY
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="\hat{\boldsymbol{\beta}}_{\text{Ridge}} = (X^T X + \lambda I)^{-1}X^T\mathbf{y} \quad \text{vs.} \quad \|\boldsymbol{\beta}\|_1 \le t"
              block
            />
          </div>
          <p>
            Adding <KaTeXMath math="\lambda I" /> lifts every tiny eigenvalue cleanly away from zero.
            In <KaTeXMath math="(\beta_1,\beta_2)" /> space, tilted RSS ellipses tangent to an{" "}
            <KaTeXMath math="L_2" /> disk hit non-zero weights, whereas <KaTeXMath math="L_1" /> diamond
            corners snap coordinates onto exact zeros!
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
            Modern Bayesian &amp; Computational Inference • Ch. S.6.3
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
            requires no intractable denominator integration—prior hyperparameters act literally like{" "}
            <KaTeXMath math="\alpha_0 - 1" /> heads and <KaTeXMath math="\beta_0 - 1" /> tails of
            pseudo-data!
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
            3. EFRON&apos;S PLUG-IN BOOTSTRAP PRINCIPLE
          </span>
          <div className="p-2 border border-[var(--border-subtle)] bg-[var(--bg-panel)] overflow-x-auto">
            <KaTeXMath
              math="F \approx \hat{F}_n \implies \{X_1^*,\dots,X_n^*\} \stackrel{\text{i.i.d.}}{\sim} \hat{F}_n \implies \hat{\theta}^*_b = T(X^{*(b)})"
              block
            />
          </div>
          <p>
            By resampling <KaTeXMath math="n" /> observations <em>with replacement</em>{" "}
            <KaTeXMath math="B=1,000+" /> times, the empirical CDF <KaTeXMath math="\hat{F}_n" />{" "}
            simulates drawing from the true population—measuring uncertainty for skewed medians,
            trimmed means, and ratios without closed-form formulas.
          </p>
        </div>
      </div>
    </section>
  );
}
