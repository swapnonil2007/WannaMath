import { VolumeMetadata } from "./types";

export const VOL_STATISTICS: VolumeMetadata = {
  id: "vol-stat",
  volumeNumber: "S",
  slug: "statistics",
  title: "Interactive Statistics & Probability: Foundations to Inference",
  shortTitle: "Statistics",
  accentToken: "--math-var-x",
  accentHex: "#8D9FCE",
  description:
    "A complete first-principles journey through probability and statistics: from exploratory data analysis, Kolmogorov axioms, Bayes' theorem, and mixed random variables through special discrete/continuous laws, reliability, transformations, joint and bivariate normal distributions, sampling distributions, estimation, hypothesis testing, ANOVA, regression, and Bayesian updating.",
  engineeringApplications: [
    "Exploratory Data Analysis (EDA), Quality Control & Anomaly Detection",
    "Reliability Engineering, Hazard Modeling & Sensor Noise Transformations",
    "A/B Testing, Neyman–Pearson Power, Confidence Intervals & ANOVA",
    "Regression, Regularization, Bayesian Belief Updating & Bootstrap Uncertainty",
  ],
  modules: [
    {
      id: "mod-s-1",
      slug: "exploratory-data-analysis",
      numberLabel: "S.1",
      title: "Exploratory Data Analysis & Descriptive Statistics",
      description:
        "See the story hidden in raw numbers: classifying data types, choosing honest histogram bins, balancing center against outliers, and measuring spread with IQR and Bessel-corrected variance.",
      accentHex: "#8D9FCE",
      chapters: [
        {
          id: "S.1.1",
          slug: "data-types-histograms-eda",
          title: "Data Types, Histograms, Binning & Empirical Distributions",
          subtitle:
            "Turn a messy list of raw measurements into a clear visual shape—and see how bin width and density scaling shape what your eyes notice.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: [],
          dimensionBadge: "2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "When you collect $n$ raw measurements, how do histogram bin width $\\Delta x$ and kernel smoothing reveal true clusters without inventing noisy spikes?",
            briefExplanation: [
              "Dividing each bin count $n_j$ by $n\\,\\Delta x$ converts histograms from arbitrary tallies into unit-area Probability Density Estimates ($\\sum \\text{Density}_j\\,\\Delta x = 1$), enabling honest comparison across unequal bin widths.",
              "Kernel Density Estimation (KDE) replaces hard bin edges with smooth Gaussian bumps of bandwidth $h$, letting you spot skewness, outliers, and multimodal regimes before choosing any parametric model.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open EDA, Center & Spread Formulas",
              href: "/formulas/statistics-descriptive-probability#descriptive-eda-center-spread",
            },
          ],
          engineeringContext:
            "Manufacturing tolerance histograms, web-latency distribution profiling, and identifying multimodal regimes before fitting any model.",
          pedagogicalRhythm: {
            question:
              "If someone hands you 100 raw test scores or response times, why does staring at a table fail—and how can changing a histogram's bin width either reveal a hidden second peak or create fake spikes?",
            labInteraction:
              "Switch among Symmetric, Skewed, Bimodal, and Outlier datasets (or click to add your own points), scrub bin count k and KDE bandwidth h, and toggle Frequency vs. Density scaling.",
            symbolicFormalizationLatex:
              "\\text{Density}_j = \\frac{n_j}{n \\cdot \\Delta x}, \\qquad \\sum_{j=1}^{k} \\text{Density}_j \\cdot \\Delta x = 1",
            edgeCasesAndBridge:
              "Very wide bins hide bimodal peaks, while ultra-narrow bins turn noise into jagged teeth. Once you can see a distribution's shape, Chapter S.1.2 asks: which single number best marks its center?",
          },
          keyEquationsLatex: [
            "\\text{Density}_j = \\frac{\\text{Count}_j}{n \\cdot \\Delta x}, \\qquad \\sum_{j=1}^{k} (\\text{Density}_j \\cdot \\Delta x) = 1",
            "\\hat{f}_h(x) = \\frac{1}{n h} \\sum_{i=1}^{n} K\\!\\left(\\frac{x - x_i}{h}\\right)",
          ],
          labs: [
            {
              id: "lab-s-1-1a",
              slug: "histogram-binning-kde-explorer",
              title: "Interactive Histogram Binning, Density & KDE Shape Explorer",
              componentKey: "HistogramBinningShapeLab",
              summary:
                "Add or inspect sample observations, scrub bin count k ∈ [3, 24] and KDE bandwidth h, and compare count histograms, area-1 density histograms, and cumulative ogives.",
              formulaLatex: "\\text{Area}_j = \\text{Density}_j \\cdot \\Delta x = \\frac{n_j}{n}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.1.2",
          slug: "central-tendency-mean-median-mode",
          title: "Measures of Center: Mean, Median, Mode & Outlier Leverage",
          subtitle:
            "See the arithmetic mean as a physical balance fulcrum on a seesaw—and discover why a single extreme outlier drags the mean while leaving the median unmoved.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["S.1.1"],
          dimensionBadge: "2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "Why does a single extreme outlier drag the arithmetic mean $\\bar{x}$ sharply down a tail while leaving the sample median completely unmoved?",
            briefExplanation: [
              "The mean balances linear torque $\\sum (x_i - \\bar{x}) = 0$ by minimizing squared $L_2$ error $\\sum (x_i - c)^2$, giving faraway outliers quadratic leverage over every point near the middle.",
              "By contrast, the median minimizes absolute $L_1$ distance $\\sum |x_i - c|$: its subgradient counts only how many observations sit left vs. right, giving it a $50\\%$ breakdown resistance.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open EDA, Center & Spread Formulas",
              href: "/formulas/statistics-descriptive-probability#descriptive-eda-center-spread",
            },
          ],
          engineeringContext:
            "Why household income, housing prices, and server latency SLAs rely on medians and trimmed means instead of raw arithmetic averages.",
          pedagogicalRhythm: {
            question:
              "If a billionaire walks into a coffee shop of 20 students, everyone's 'average' net worth jumps into the millions—yet nobody got richer. Why is the mean so vulnerable, while the median stays calm?",
            labInteraction:
              "Click on the seesaw beam to drop weights, drag the Persimmon outlier across [0, 25], and watch the Mean fulcrum, Median marker, and squared-vs-absolute error curves respond live.",
            symbolicFormalizationLatex:
              "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i = \\arg\\min_{c} \\sum_{i=1}^{n}(x_i - c)^2, \\qquad \\text{Med} = \\arg\\min_{c} \\sum_{i=1}^{n}|x_i - c|",
            edgeCasesAndBridge:
              "In right-skewed data, the tail pulls Mean > Median > Mode. Yet two neighborhoods can share the exact same Mean and Median while having wildly different spreads—leading directly to Chapter S.1.3.",
          },
          keyEquationsLatex: [
            "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i \\quad\\Longleftrightarrow\\quad \\sum_{i=1}^{n}(x_i - \\bar{x}) = 0",
            "L_2(c) = \\sum_{i=1}^{n}(x_i - c)^2 \\;\\text{(Mean)}, \\qquad L_1(c) = \\sum_{i=1}^{n}|x_i - c| \\;\\text{(Median)}",
          ],
          labs: [
            {
              id: "lab-s-1-2a",
              slug: "mean-median-seesaw-balance",
              title: "Center-of-Mass Seesaw & L1/L2 Loss Minimizer Lab",
              componentKey: "MeanMedianSeesawLab",
              summary:
                "Drop weights onto a physical balance beam, drag an outlier to watch lever-arm torque shift the mean, and compare L2 squared error vs. L1 absolute error.",
              formulaLatex: "\\sum_{i=1}^{n} (x_i - \\bar{x}) = 0",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.1.3",
          slug: "dispersion-variance-iqr-boxplots",
          title: "Spread, Variance ($n - 1$ Bessel's Correction), Boxplots & Skewness",
          subtitle:
            "Measure consistency and risk with deviation squares, interquartile boxplots, and a live sampling simulator proving why sample variance divides by n − 1.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.1.1", "S.1.2"],
          dimensionBadge: "2D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "Why do signed deviations $\\sum (x_i - \\bar{x})$ always sum to zero—and why must sample variance divide by $n - 1$ instead of $n$ to avoid underestimating $\\sigma^2$?",
            briefExplanation: [
              "Because $\\bar{x}$ minimizes $\\sum (x_i - c)^2$ inside its own sample, deviations around $\\bar{x}$ are systematically smaller than around the true population mean $\\mu$ by $\\operatorname{Var}(\\bar{X}) = \\sigma^2/n$.",
              "Dividing by $n - 1$ degrees of freedom restores $\\mathbb{E}[s^2] = \\sigma^2$ without bias, while quartiles $Q_1, Q_3$ and $1.5\\,\\text{IQR}$ fences provide robust spread diagnostics.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open EDA, Center & Spread Formulas",
              href: "/formulas/statistics-descriptive-probability#descriptive-eda-center-spread",
            },
          ],
          engineeringContext:
            "Six-Sigma process capability, sensor noise standard deviation, financial return volatility, and automated IQR outlier flagging.",
          pedagogicalRhythm: {
            question:
              "Why can't we just average the signed distances (xᵢ − x̄) to measure spread—and why do textbooks insist on dividing sample variance by n − 1 instead of n?",
            labInteraction:
              "Inspect literal geometric squares of side |xᵢ − x̄| above an aligned Tukey boxplot, then run the Bessel Bias Simulator to compare average n-divisor vs. (n−1)-divisor estimates across repeated small samples.",
            symbolicFormalizationLatex:
              "s^2 = \\frac{1}{n - 1}\\sum_{i=1}^{n}(x_i - \\bar{x})^2, \\qquad \\text{IQR} = Q_3 - Q_1",
            edgeCasesAndBridge:
              "Sample mean x̄ hugs its own sample slightly closer than the true population μ, shrinking ∑(xᵢ − x̄)² by (n−1)/n on average. With descriptive summaries mastered, Module S.2 builds the probability laws behind random data.",
          },
          keyEquationsLatex: [
            "s^2 = \\frac{1}{n-1}\\sum_{i=1}^{n}(x_i - \\bar{x})^2, \\qquad s = \\sqrt{s^2}",
            "\\text{Outliers}: \\; x < Q_1 - 1.5\\,\\text{IQR} \\;\\lor\\; x > Q_3 + 1.5\\,\\text{IQR}",
          ],
          labs: [
            {
              id: "lab-s-1-3a",
              slug: "spread-boxplot-bessel-simulator",
              title: "Deviation Squares, Tukey Boxplot & Bessel (n − 1) Simulator",
              componentKey: "SpreadBoxplotBesselLab",
              summary:
                "Visualize variance as literal average square area alongside a 1.5×IQR boxplot, then simulate repeated samples to watch 1/(n−1) eliminate bias.",
              formulaLatex: "\\mathbb{E}\\!\\left[\\frac{1}{n-1}\\sum_{i=1}^{n}(X_i - \\bar{X})^2\\right] = \\sigma^2",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-s-2",
      slug: "probability-axioms-bayes",
      numberLabel: "S.2",
      title: "Probability Foundations, Conditioning & Bayes' Theorem",
      description:
        "Unify classical counting, relative frequency stabilization, and Kolmogorov's axioms—then master conditional probability, the multiplication rule, the Law of Total Probability, and Bayes' theorem.",
      accentHex: "#96B898",
      chapters: [
        {
          id: "S.2.1",
          slug: "probability-definitions-axioms-independence",
          title: "Classical, Relative Frequency & Axiomatic Probability, Set Algebra & Independence",
          subtitle:
            "Compare equally likely outcomes and long-run empirical frequencies inside Kolmogorov's unit-area axioms—and resolve disjoint vs. independent events.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["S.1.1"],
          dimensionBadge: "2D",
          accentHex: "#96B898",
          heroIntro: {
            questionToAsk:
              "How do classical counting, long-run relative frequency, and Kolmogorov's three axioms unify probability—and why can two nonzero events never be both disjoint and independent?",
            briefExplanation: [
              "Classical symmetry $|A|/|\\Omega|$ and relative frequency $\\lim_{N\\to\\infty} n_A/N$ both satisfy Kolmogorov's three axioms ($P(\\Omega)=1$, $P(A)\\ge 0$, countable additivity), which force Inclusion–Exclusion $P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$ automatically.",
              "If $P(A)>0$ and $P(B)>0$ are mutually exclusive ($P(A\\cap B)=0$), learning $A$ occurred guarantees $B$ failed—violating statistical independence $P(A\\cap B)=P(A)P(B)>0$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Probability Axioms & Bayes Formulas",
              href: "/formulas/statistics-descriptive-probability#probability-axioms-bayes",
            },
          ],
          engineeringContext:
            "Fault-tree reliability for redundant aircraft sensors, Monte Carlo relative-frequency convergence, and series vs. parallel failure events.",
          pedagogicalRhythm: {
            question:
              "How do classical symmetry, empirical frequency stabilization, and Kolmogorov area axioms agree—and why are disjoint positive events maximally dependent?",
            labInteraction:
              "Switch between Axiomatic Unit-Area Venn, Classical Finite Sample-Space Counting, and Relative Frequency n_A/N Convergence across 500 simulated trials.",
            symbolicFormalizationLatex:
              "P(A \\cup B) = P(A) + P(B) - P(A \\cap B), \\qquad A \\perp B \\iff P(A \\cap B) = P(A)P(B)",
            edgeCasesAndBridge:
              "Whenever P(A) > 0 and P(B) > 0, disjointness forces P(A ∩ B) = 0 ≠ P(A)P(B): knowing A happened guarantees B did NOT! Next, Chapter S.2.2 formalizes conditioning and belief updating.",
          },
          keyEquationsLatex: [
            "P(A \\cup B) = P(A) + P(B) - P(A \\cap B), \\qquad P(A^c) = 1 - P(A)",
            "P_{\\text{class}}(A) = \\frac{|A|}{|\\Omega|}, \\qquad P_{\\text{freq}}(A) = \\lim_{N\\to\\infty}\\frac{n_A}{N}",
          ],
          labs: [
            {
              id: "lab-s-2-1a",
              slug: "venn-unit-area-axioms",
              title: "Three Probability Definitions, Unit-Area Venn & Independence Lab",
              componentKey: "VennProbabilityAreaLab",
              summary:
                "Compare Axiomatic Venn area, Classical sample-point counting, and Relative Frequency convergence while testing Inclusion–Exclusion and independence.",
              formulaLatex: "P(A \\cap B) = P(A)P(B)",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.2.2",
          slug: "conditional-multiplication-total-probability-bayes",
          title: "Conditional Probability, Multiplication Rule, Law of Total Probability & Bayes' Theorem",
          subtitle:
            "Watch conditioning shrink the entire universe to the observed event—and track Multiplication Rule branches across multi-partition Total Probability and Bayes updates.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.2.1"],
          dimensionBadge: "2D",
          accentHex: "#D5658B",
          heroIntro: {
            questionToAsk:
              "How do the Multiplication Rule and Law of Total Probability partition joint paths—and why does base-rate neglect deceive intuition on rare events?",
            briefExplanation: [
              "Conditioning $P(H_i\\mid E) = P(H_i\\cap E)/P(E)$ restricts attention to outcomes where $E$ occurred, computing each joint branch via the Multiplication Rule $P(H_i\\cap E) = P(H_i)P(E\\mid H_i)$ and summing over a partition $\\{H_i\\}$ for $P(E)$.",
              "When prior prevalence $P(H)$ is small, even a tiny false-positive rate multiplied across the large complementary partition $P(H^c)$ can dominate Bayes' denominator.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Probability Axioms & Bayes Formulas",
              href: "/formulas/statistics-descriptive-probability#probability-axioms-bayes",
            },
          ],
          engineeringContext:
            "Multi-supplier defect tracing, medical diagnostics, email spam classification, sensor anomaly filtering, and forensic evidence evaluation.",
          pedagogicalRhythm: {
            question:
              "If a diagnostic test is 95% accurate on a 1%-prevalence condition—or three suppliers ship components with different defect rates—how do joint tree branches re-weight posterior blame?",
            labInteraction:
              "Toggle 2-Event Disease Testing vs. 3-Partition Factory Total Probability, inspect Multiplication Rule branch products P(Hᵢ ∩ E), and watch the 1,000-person mosaic update.",
            symbolicFormalizationLatex:
              "P(E) = \\sum_{i=1}^{k} P(H_i)P(E \\mid H_i), \\qquad P(H_j \\mid E) = \\frac{P(H_j)P(E \\mid H_j)}{P(E)}",
            edgeCasesAndBridge:
              "Base-rate neglect confuses P(E|H) with P(H|E). Next, Module S.3 turns random outcomes into numerical Random Variables with PMFs, PDFs, CDFs, and Moments.",
          },
          keyEquationsLatex: [
            "P(A \\cap B) = P(A)\\,P(B \\mid A), \\qquad P(E) = \\sum_{i} P(H_i)\\,P(E \\mid H_i)",
            "P(H_j \\mid E) = \\frac{P(E \\mid H_j)P(H_j)}{\\sum_i P(E \\mid H_i)P(H_i)}",
          ],
          labs: [
            {
              id: "lab-s-2-2a",
              slug: "bayes-frequency-mosaic-tree",
              title: "Multiplication Rule, Total Probability & Bayes' Tree Explorer",
              componentKey: "BayesMosaicTreeLab",
              summary:
                "Visualize 2-event and 3-partition conditional trees, Multiplication Rule branch weights, Total Probability denominators, and 1,000-unit frequency grids.",
              formulaLatex: "P(H_j \\mid E) = \\frac{P(H_j \\cap E)}{\\sum_i P(H_i \\cap E)}",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-s-3",
      slug: "random-variables-moments",
      numberLabel: "S.3",
      title: "Random Variables, Moments, MGFs & Inequalities",
      description:
        "Formalize discrete, continuous, and mixed random variables through right-continuous CDFs—then study expectation, higher moments, Moment Generating Functions, quantiles, and Chebyshev's inequality.",
      accentHex: "#029091",
      chapters: [
        {
          id: "S.3.1",
          slug: "discrete-continuous-mixed-random-variables",
          title: "Discrete, Continuous & Mixed Random Variables: PMF, PDF & CDF Jumps",
          subtitle:
            "Unify step-function discrete CDFs, smooth continuous integrals, and censored mixed CDFs with point-mass jumps inside one right-continuous rule.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.2.1", "1.3.2"],
          relatedChapters: ["6.1.1"],
          dimensionBadge: "2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "Why is the cumulative distribution function $F_X(x) = P(X \\le x)$ always right-continuous—and how can a single random variable combine discrete probability spikes with a continuous density?",
            briefExplanation: [
              "A random variable $X: \\Omega \\to \\mathbb{R}$ translates events into real numbers whose complete law lives in $F_X(x) = P(X \\le x)$. Jump discontinuities mark point masses $P(X = x_0) = F_X(x_0) - F_X(x_0^-)$, while smooth differentiable regions satisfy $F'_X(x) = f_X(x)$.",
              "Mixed random variables—such as zero-inflated insurance claims or censored lifetimes—carry both discrete jumps and continuous slopes, making careful distinction between $P(a \\le X \\le b) = F_X(b) - F_X(a^-)$ and $P(a < X \\le b) = F_X(b) - F_X(a)$ essential.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Random Variables & CDF Formulas",
              href: "/formulas/statistics-descriptive-probability#random-variables-cdf",
            },
          ],
          engineeringContext:
            "Zero-inflated rainfall/insurance claims, rectified sensor voltages clipped at zero, and warranty failure times with instant-failure defects.",
          pedagogicalRhythm: {
            question:
              "Why do textbooks define F(x) with ≤ instead of <, and what does a vertical jump plus a smooth ramp look like on the same CDF?",
            labInteraction:
              "Switch among Discrete, Continuous, and Mixed (point-mass + Exponential) modes, probe x₀ to inspect F(x₀) vs. F(x₀⁻), and compare P(a ≤ X ≤ b) against P(a < X ≤ b).",
            symbolicFormalizationLatex:
              "F_X(x) = P(X \\le x), \\qquad P(X = x_0) = F_X(x_0) - F_X(x_0^-), \\qquad P(a \\le X \\le b) = F_X(b) - F_X(a^-)",
            edgeCasesAndBridge:
              "At any continuous point, F(x₀) = F(x₀⁻) so P(X = x₀) = 0; at a discrete jump, open vs. closed interval endpoints change probability! Next, Chapter S.3.2 extracts moments and MGFs.",
          },
          keyEquationsLatex: [
            "P(X = x_0) = F_X(x_0) - \\lim_{x \\to x_0^-} F_X(x), \\qquad P(a < X \\le b) = F_X(b) - F_X(a)",
            "F_{\\text{mix}}(x) = p\\,F_d(x) + (1 - p)\\,F_c(x)",
          ],
          labs: [
            {
              id: "lab-s-3-1a",
              slug: "random-variables-cdf-jumps",
              title: "Discrete, Continuous & Mixed RV CDF Jump Inspector",
              componentKey: "RandomVariablesCdfLab",
              summary:
                "Probe right-continuous CDFs across Discrete, Continuous, and Mixed point-mass + Exponential laws and compare open vs. closed interval probabilities.",
              formulaLatex: "P(X = x_0) = F_X(x_0) - F_X(x_0^-)",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.3.2",
          slug: "expectation-moments-mgf-chebyshev",
          title: "Expectation, Moments, MGFs ($M_X(t)$), Quantiles & Chebyshev's Inequality",
          subtitle:
            "Generate every finite moment from derivatives of $M_X(t)$ at zero, bound unknown tails with Chebyshev's inequality, and meet Cauchy's missing moments.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["S.3.1", "S.1.3"],
          relatedChapters: ["5.4.2"],
          dimensionBadge: "2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "How does the Moment Generating Function $M_X(t) = \\mathbb{E}[e^{tX}]$ encode all raw moments inside its Taylor series—and why does Chebyshev's bound $1/k^2$ still hold when you know nothing beyond $\\mu$ and $\\sigma$?",
            briefExplanation: [
              "Differentiating $M_X(t)$ $r$ times at $t = 0$ pulls down $X^r$ inside expectation, turning messy integrals into $M_X^{(r)}(0) = \\mathbb{E}[X^r]$ whenever $M_X(t)$ is finite on an open neighborhood $(-h, h)$ around zero.",
              "Even without knowing a distribution's shape, Markov's and Chebyshev's inequalities bound tail mass purely from $\\mu$ and $\\sigma$ via $P(|X - \\mu| \\ge k\\sigma) \\le 1/k^2$—while heavy-tailed Cauchy laws remind us that integrals for $\\mathbb{E}[X]$ and $M_X(t)$ can fail to exist!",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Moments, MGF & Chebyshev Formulas",
              href: "/formulas/statistics-descriptive-probability#moments-mgf-chebyshev",
            },
          ],
          engineeringContext:
            "Chernoff/Chebyshev tail risk bounds, reliability mean-variance tracking, and identifying heavy-tailed signals where finite-variance assumptions break.",
          pedagogicalRhythm: {
            question:
              "Why can differentiating M_X(t) at t = 0 replace infinitely many moment integrals—and what breaks for Exponential(λ) at t ≥ λ or for Cauchy everywhere?",
            labInteraction:
              "Switch among Normal, Exponential, Binomial, Uniform, and Cauchy, scrub Chebyshev k ∈ [1, 4] and quantile p, and compare exact M_X(t) against its quadratic Taylor expansion.",
            symbolicFormalizationLatex:
              "M_X(t) = \\mathbb{E}[e^{tX}], \\qquad \\mathbb{E}[X^r] = M_X^{(r)}(0), \\qquad P(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2}",
            edgeCasesAndBridge:
              "Cauchy has finite quantiles (Median = 0) yet undefined μ, σ², and M_X(t) = ∞ for t ≠ 0! Next, Module S.4 surveys the classic named discrete, continuous, and reliability families.",
          },
          keyEquationsLatex: [
            "M_X(t) = \\mathbb{E}[e^{tX}] = 1 + \\mu t + \\frac{\\mathbb{E}[X^2]}{2!}t^2 + \\cdots",
            "P(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2}, \\qquad F_X(q_p) = p",
          ],
          labs: [
            {
              id: "lab-s-3-2a",
              slug: "moments-mgf-chebyshev-explorer",
              title: "Moments, MGF Taylor Curve, Quantiles & Chebyshev Tail Lab",
              componentKey: "MomentsMgfChebyshevLab",
              summary:
                "Compare exact tail probability against Chebyshev's 1/k² bound, inspect quantiles vs. mean, and explore M_X(t) curvature and domain boundaries.",
              formulaLatex: "P(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2}",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-s-4",
      slug: "special-distributions-reliability",
      numberLabel: "S.4",
      title: "Special Distributions & System Reliability",
      description:
        "Master all core discrete laws (Uniform, Binomial, Geometric, Negative Binomial, Hypergeometric, Poisson), continuous families (Uniform, Exponential, Gamma, Weibull, Pareto, Beta, Cauchy, Normal), and engineering reliability.",
      accentHex: "#D35323",
      chapters: [
        {
          id: "S.4.1",
          slug: "special-discrete-distributions",
          title: "Special Discrete Laws: Uniform, Binomial, Geometric, Negative Binomial, Hypergeometric & Poisson",
          subtitle:
            "Compare with-replacement Binomial trials, waiting times until r successes, without-replacement Hypergeometric draws, and rare-event Poisson limits.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["S.3.1"],
          dimensionBadge: "2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "How do sampling with vs. without replacement, waiting for the $r$-th success, and rare-event limits organize all six classical discrete distributions?",
            briefExplanation: [
              "Bernoulli trials generate Binomial counts on fixed $n$, Geometric trials ($k \\ge 1$) until the first success, and Negative Binomial failures ($k \\ge 0$) before the $r$-th success; finite populations without replacement shift Binomial to Hypergeometric.",
              "As population size $N$ grows huge relative to sample $n$, Hypergeometric approaches Binomial—and as $n\\to\\infty, p\\to 0$ with $np=\\lambda$, Binomial converges smoothly to Poisson($\\lambda$).",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Special Discrete Distribution Formulas",
              href: "/formulas/statistics-distributions-transforms#special-discrete-distributions",
            },
          ],
          engineeringContext:
            "Lot-acceptance quality sampling (Hypergeometric), packet-retry waiting times (Geometric/Negative Binomial), and Poisson arrival queues.",
          pedagogicalRhythm: {
            question:
              "When does without-replacement Hypergeometric match Binomial, and why does Geometric index trials k ≥ 1 while Negative Binomial counts failures k ≥ 0?",
            labInteraction:
              "Simulate Galton pegboard drops and explore all seven discrete laws (Discrete Uniform, Bernoulli, Binomial, Geometric, Negative Binomial, Hypergeometric, Poisson) with finite-population overlays.",
            symbolicFormalizationLatex:
              "P_{\\text{NB}}(k) = \\binom{k+r-1}{k}p^r(1-p)^k, \\qquad P_{\\text{Hyp}}(k) = \\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}",
            edgeCasesAndBridge:
              "Notice that when N = 1, Hypergeometric variance collapses cleanly to 0! Next, Chapter S.4.2 moves from discrete integers to continuous lifetime and heavy-tail laws.",
          },
          keyEquationsLatex: [
            "P_{\\text{Bin}}(k) = \\binom{n}{k}p^k(1-p)^{n-k} \\xrightarrow{n\\to\\infty,\\; np=\\lambda} \\frac{\\lambda^k e^{-\\lambda}}{k!}",
            "P_{\\text{NB}}(k) = \\binom{k+r-1}{k}p^r(1-p)^k, \\qquad P_{\\text{Hyp}}(k) = \\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}",
          ],
          labs: [
            {
              id: "lab-s-4-1a",
              slug: "galton-board-discrete-laws",
              title: "Galton Pegboard & Seven Special Discrete Laws Explorer",
              componentKey: "GaltonBoardDiscreteLab",
              summary:
                "Animate Galton board drops and compare theoretical PMFs and step-CDFs across Uniform, Bernoulli, Binomial, Geometric, Negative Binomial, Hypergeometric, and Poisson.",
              formulaLatex: "\\operatorname{Var}_{\\text{Hyp}}(X) = n p(1-p)\\frac{N-n}{N-1}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.4.2",
          slug: "special-continuous-distributions",
          title: "Special Continuous Laws: Uniform, Exponential, Gamma, Weibull, Pareto, Beta & Cauchy",
          subtitle:
            "Explore shape, scale, hazard rates, and sample-mean stability across seven continuous families—and watch Cauchy and Pareto break the Law of Large Numbers.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["S.3.1", "3.2.6"],
          relatedChapters: ["6.1.1", "3.2.6"],
          dimensionBadge: "2D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "How do shape parameters in Gamma, Weibull, Beta, and Pareto bend densities and hazard rates—and why does the sample mean refuse to settle for Cauchy or heavy Pareto laws?",
            briefExplanation: [
              "Exponential($\\lambda$) models constant-hazard memoryless waits, while Gamma($\\alpha, \\beta$) sums $\\alpha$ waiting stages and Weibull($k, \\lambda$) allows infant-mortality ($k < 1$) or wear-out ($k > 1$) failure rates.",
              "Power-law tails in Pareto($\\alpha, x_m$) lose finite variance when $\\alpha \\le 2$ and lose finite mean when $\\alpha \\le 1$; Cauchy($x_0, \\gamma$) has infinite absolute expectation everywhere, causing running sample averages to jump forever.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Special Continuous Distribution Formulas",
              href: "/formulas/statistics-distributions-transforms#special-continuous-distributions",
            },
          ],
          engineeringContext:
            "Fatigue life modeling (Weibull), queueing service times (Gamma/Exponential), wealth/file-size power laws (Pareto), and resonance phase noise (Cauchy).",
          pedagogicalRhythm: {
            question:
              "What happens to Weibull hazard rates as k crosses 1, and why do 500 draws from Cauchy(0, 1) keep tossing the running sample average away from zero?",
            labInteraction:
              "Switch among Uniform, Exponential, Gamma, Weibull, Pareto, Beta, and Cauchy; toggle PDF, CDF, and Hazard Rate h(x); and run the 500-draw Sample Mean Stability Test.",
            symbolicFormalizationLatex:
              "f_{\\text{Wei}}(x) = \\frac{k}{\\lambda}\\!\\left(\\frac{x}{\\lambda}\\right)^{k-1}\\!e^{-(x/\\lambda)^k}, \\qquad f_{\\text{Cauchy}}(x) = \\frac{1}{\\pi\\gamma\\,[1 + ((x-x_0)/\\gamma)^2]}",
            edgeCasesAndBridge:
              "Pareto has no finite mean for α ≤ 1 and no finite variance for 1 < α ≤ 2; Cauchy has no finite moments at all! Next, Chapter S.4.3 focuses on the Normal family and Q-Q diagnostics.",
          },
          keyEquationsLatex: [
            "f_{\\Gamma}(x) = \\frac{\\beta^\\alpha}{\\Gamma(\\alpha)} x^{\\alpha-1} e^{-\\beta x}, \\qquad f_{\\text{Par}}(x) = \\frac{\\alpha x_m^\\alpha}{x^{\\alpha+1}}",
            "f_{\\text{Beta}}(x) = \\frac{x^{\\alpha-1}(1-x)^{\\beta-1}}{B(\\alpha, \\beta)}, \\qquad h(x) = \\frac{f(x)}{1 - F(x)}",
          ],
          labs: [
            {
              id: "lab-s-4-2a",
              slug: "special-continuous-distributions-lab",
              title: "Continuous Families, Hazard Rates & Mean-Stability Tester",
              componentKey: "SpecialContinuousDistributionsLab",
              summary:
                "Inspect PDFs, CDFs, hazard rates, exact moments, and 500-draw sample-mean trajectories across Uniform, Exponential, Gamma, Weibull, Pareto, Beta, and Cauchy.",
              formulaLatex: "h(t) = \\frac{f(t)}{1 - F(t)}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.4.3",
          slug: "normal-distribution-z-scores-qq-plots",
          title: "The Normal Distribution, $Z$-Scores, 68–95–99.7 Rule & Q-Q Diagnostics",
          subtitle:
            "Turn any Normal measurement into unitless standard deviations from the mean—and learn to spot fat tails or skew on a Q-Q plot.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["S.3.2", "S.4.2"],
          relatedChapters: ["6.1.1"],
          dimensionBadge: "2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "How does standardizing $Z = (X - \\mu)/\\sigma$ map every Gaussian curve onto $\\mathcal{N}(0,1)$—and how do Q-Q plots catch skewness or heavy tails that histograms disguise?",
            briefExplanation: [
              "Shifting by location $\\mu$ and scaling by spread $\\sigma$ aligns any Normal random variable to universal 68.3%, 95.4%, and 99.7% probability bands around zero.",
              "Plotting empirical sample quantiles against theoretical standard-normal quantiles collapses truly Gaussian data onto the $y=x$ diagonal, while curves and S-bends flag skew or heavy tails immediately.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Normal Distribution & Z-Score Formulas",
              href: "/formulas/statistics-distributions-transforms#special-continuous-distributions",
            },
          ],
          engineeringContext:
            "Standardized grading, sensor calibration tolerances, process capability indices, and normality residual diagnostics.",
          pedagogicalRhythm: {
            question:
              "How can one universal Z-table answer probabilities for SAT scores, bolt diameters, and human heights—and how do Q-Q plots warn us when data isn't Normal at all?",
            labInteraction:
              "Drag [a, b] bounds on X ~ N(μ, σ²), watch them map onto Z ~ N(0, 1), and test Normal vs. Skewed vs. Heavy-Tailed samples on a live Normal Q-Q plot.",
            symbolicFormalizationLatex:
              "Z = \\frac{X - \\mu}{\\sigma} \\sim \\mathcal{N}(0, 1), \\qquad P(|X-\\mu| \\le k\\sigma) \\approx 68.3\\%,\\; 95.4\\%,\\; 99.7\\%",
            edgeCasesAndBridge:
              "Gaussian distributions dominate sums via CLT (Module S.8), whereas component lifetimes and system survival networks behave quite differently—explored next in Chapter S.4.4.",
          },
          keyEquationsLatex: [
            "Z = \\frac{X - \\mu}{\\sigma}, \\qquad f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-\\frac{1}{2}((x-\\mu)/\\sigma)^2}",
          ],
          labs: [
            {
              id: "lab-s-4-3a",
              slug: "normal-z-score-qq-diagnostics",
              title: "Standardization (X ↔ Z) & Normal Q-Q Plot Lab",
              componentKey: "NormalZScoreQQPlotLab",
              summary:
                "Explore the 68-95-99.7 rule, map raw intervals to Z-scores, and read S-curves and bends on an interactive Normal Q-Q diagnostic plot.",
              formulaLatex: "Z = \\frac{X - \\mu}{\\sigma}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.4.4",
          slug: "system-reliability-series-parallel",
          title: "Reliability Engineering: Survival, Hazard Rate, Series, Parallel & $k$-out-of-$n$ Systems",
          subtitle:
            "Compute system survival $R_{\\text{sys}}(t)$, hazard rates, and Mean Time To Failure across series chains, parallel backups, and $k$-out-of-$n$ voting arrays.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.2.1", "S.4.2"],
          dimensionBadge: "2D",
          accentHex: "#B95869",
          heroIntro: {
            questionToAsk:
              "Why does adding components in series shrink reliability exponentially while parallel or $k$-out-of-$n$ redundancy dramatically extends system MTTF?",
            briefExplanation: [
              "In a series architecture, every component must survive so $R_{\\text{series}}(t) = \\prod R_i(t)$ and failure rates add ($h_{\\text{sys}} = \\sum h_i$). In parallel redundancy, the system survives unless every branch fails: $R_{\\text{par}}(t) = 1 - \\prod (1 - R_i(t))$.",
              "Voting architectures ($k$-out-of-$n$) sit in between, requiring at least $k$ surviving units and integrating $R_{\\text{sys}}(t)$ over $[0, \\infty)$ to yield Mean Time To Failure (MTTF).",
            ],
          },
          heroActionLinks: [
            {
              label: "Open System Reliability & MTTF Formulas",
              href: "/formulas/statistics-distributions-transforms#system-reliability",
            },
          ],
          engineeringContext:
            "Avionics triple-modular redundancy (2-of-3 voting), satellite solar power arrays, server cluster uptime SLAs, and series-parallel pipelines.",
          pedagogicalRhythm: {
            question:
              "If two parallel Exponential(λ) backups double the failure resilience early on, why is parallel MTTF = 1.5/λ instead of 2/λ?",
            labInteraction:
              "Switch among Series, Parallel, k-out-of-n voting, and Series-Parallel Hybrid diagrams; toggle component failure states or Weibull parameters; and inspect R_sys(t), h_sys(t), and MTTF.",
            symbolicFormalizationLatex:
              "R_{\\text{series}}(t) = \\prod_{i=1}^m R_i(t), \\quad R_{\\text{par}}(t) = 1 - \\prod_{i=1}^m (1 - R_i(t)), \\quad \\text{MTTF} = \\int_0^\\infty R_{\\text{sys}}(t)\\,dt",
            edgeCasesAndBridge:
              "In parallel identical Exponential(λ) systems, MTTF = (1 + 1/2 + … + 1/m)/λ grows logarithmically, not linearly! Next, Module S.5 transforms single random variables via Y = g(X).",
          },
          keyEquationsLatex: [
            "R_{\\text{sys}}(t) = P(T_{\\text{sys}} > t), \\qquad h(t) = -\\frac{d}{dt}\\ln R(t), \\qquad \\text{MTTF} = \\int_0^\\infty R_{\\text{sys}}(t)\\,dt",
            "R_{k\\text{-of-}n}(t) = \\sum_{j=k}^{n} \\binom{n}{j} R(t)^j (1 - R(t))^{n-j}",
          ],
          labs: [
            {
              id: "lab-s-4-4a",
              slug: "system-reliability-block-mttf",
              title: "Reliability Block Diagram, Hazard Rate & MTTF Simulator",
              componentKey: "SystemReliabilityLab",
              summary:
                "Build Series, Parallel, k-out-of-n, and Hybrid reliability topologies with Exponential/Weibull lifetimes and compute live R(t), h(t), and numerical MTTF.",
              formulaLatex: "\\text{MTTF} = \\int_0^\\infty R_{\\text{sys}}(t)\\,dt",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-s-5",
      slug: "functions-of-random-variables",
      numberLabel: "S.5",
      title: "Functions of a Random Variable",
      description:
        "Find the exact distribution of Y = g(X) via the CDF method and multi-branch Jacobian sums—then invert the process with the Probability Integral Transform to simulate any distribution from Uniform(0, 1).",
      accentHex: "#D5658B",
      chapters: [
        {
          id: "S.5.1",
          slug: "distribution-of-function-cdf-jacobian",
          title: "Distribution of $Y = g(X)$: CDF Method, Monotone & Many-to-One Branch Transformations",
          subtitle:
            "Follow how stretching, folding, and flat plateaus in $y = g(x)$ reshape probability density—and sum across every preimage branch $g(x_i) = y$.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.3.1", "S.4.2"],
          relatedChapters: ["6.1.1"],
          dimensionBadge: "2D",
          accentHex: "#D5658B",
          heroIntro: {
            questionToAsk:
              "When you pass a random measurement $X$ through a nonlinear curve $Y = g(X)$, why does density divide by the slope $|g'(x_i)|$ and sum over every root $g(x_i) = y$?",
            briefExplanation: [
              "Probability mass inside a small target strip $[y, y+dy]$ pulls back to every preimage interval $[x_i, x_i+dx_i]$ solving $g(x_i)=y$. Because $dy \\approx |g'(x_i)|\\,dx_i$, flat regions ($g' \\approx 0$) pile up sharp density spikes while steep regions thin density out.",
              "Starting from the CDF $F_Y(y) = P(g(X) \\le y)$ handles even non-monotone folds ($Y = X^2$, $Y = |X|$, $Y = \\sin X$) and discrete mass merging cleanly without sign errors.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Function-of-RV & PIT Formulas",
              href: "/formulas/statistics-distributions-transforms#functions-of-random-variable",
            },
          ],
          engineeringContext:
            "Kinetic energy $E = \\frac{1}{2}mV^2$ from Gaussian velocities ($\\chi^2_1$), nonlinear sensor rectification, and phase-to-amplitude trigonometric distortion.",
          pedagogicalRhythm: {
            question:
              "Why does squaring a standard Normal variable create a vertical density spike as y → 0⁺, and how do two preimages ±√y contribute to f_Y(y)?",
            labInteraction:
              "Pick affine, exponential, cubic, square, |X|, sine, or discrete folding maps; scrub probe y₀ across y = g(x); and compare exact branch-summed f_Y(y) against 2,000 Monte Carlo draws.",
            symbolicFormalizationLatex:
              "f_Y(y) = \\sum_{x_i:\\, g(x_i) = y} \\frac{f_X(x_i)}{|g'(x_i)|}",
            edgeCasesAndBridge:
              "Whenever g'(x_i) = 0 (like y = 0 for X² or y = ±1 for sin X), f_Y(y) can blow up to an integrable singularity! Next, Chapter S.5.2 picks g = F_X to flatten any continuous RV into Uniform(0,1).",
          },
          keyEquationsLatex: [
            "F_Y(y) = P(g(X) \\le y), \\qquad f_Y(y) = \\sum_{i=1}^{m} \\frac{f_X(x_i)}{|g'(x_i)|}",
          ],
          labs: [
            {
              id: "lab-s-5-1a",
              slug: "function-of-rv-cdf-jacobian",
              title: "Transform Y = g(X): Preimage Branches & Density Stretcher Lab",
              componentKey: "FunctionOfRandomVariableLab",
              summary:
                "Visualize input f_X(x), transformation y = g(x) with preimage roots x_i, and exact branch-summed f_Y(y) overlaid with 2,000 simulated samples.",
              formulaLatex: "f_Y(y) = \\sum_{g(x_i)=y} \\frac{f_X(x_i)}{|g'(x_i)|}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.5.2",
          slug: "probability-integral-transform-simulation",
          title: "The Probability Integral Transform & Generalized Inverse-CDF Simulation",
          subtitle:
            "Discover why $U = F_X(X)$ is always $\\mathcal{U}(0,1)$ for continuous laws—and reflect uniform draws off $F_X^{-1}(U)$ to sample any distribution.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["S.5.1"],
          dimensionBadge: "2D",
          accentHex: "#96B898",
          heroIntro: {
            questionToAsk:
              "How can a single uniform random number generator $\\mathcal{U}(0,1)$ synthesize Exponential, Beta, Cauchy, or discrete Binomial samples on demand?",
            briefExplanation: [
              "By the Probability Integral Transform, passing a continuous random variable $X$ through its own CDF $U = F_X(X)$ cancels the density $f_X(x)$ in the denominator against $F'_X(x) = f_X(x)$, leaving exact $\\mathcal{U}(0,1)$.",
              "Reversing the arrow via the generalized inverse $F_X^{-1}(u) = \\inf\\{x : F_X(x) \\ge u\\}$ turns uniform vertical draws $U \\sim \\mathcal{U}(0,1)$ into exact samples from any continuous, discrete, or mixed law.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Function-of-RV & PIT Formulas",
              href: "/formulas/statistics-distributions-transforms#functions-of-random-variable",
            },
          ],
          engineeringContext:
            "Monte Carlo random variate generation, copula modeling, and uniform p-value calibration under null hypotheses.",
          pedagogicalRhythm: {
            question:
              "Why does U = F_X(X) flatten continuous densities into Uniform(0,1), yet produce discrete spikes when X is Binomial?",
            labInteraction:
              "Toggle Forward PIT (U = F_X(X)) vs. Inverse-CDF Generator (X = F_X⁻¹(U)), inspect horizontal reflection paths off step-CDFs vs. smooth CDFs, and compare histograms.",
            symbolicFormalizationLatex:
              "U = F_X(X) \\sim \\mathcal{U}(0,1), \\qquad F_X^{-1}(u) = \\inf\\{x \\in \\mathbb{R} : F_X(x) \\ge u\\}",
            edgeCasesAndBridge:
              "Flat plateaus and jumps in discrete CDFs force the infimum definition so every u ∈ (0,1) maps unambiguously! Next, Module S.6 moves from one random variable to joint pairs (X, Y).",
          },
          keyEquationsLatex: [
            "P(F_X(X) \\le u) = P(X \\le F_X^{-1}(u)) = u \\quad (0 < u < 1)",
            "X = F_X^{-1}(U) \\implies X \\sim F_X",
          ],
          labs: [
            {
              id: "lab-s-5-2a",
              slug: "probability-integral-transform-lab",
              title: "Forward PIT (U = F_X(X)) & Inverse-CDF Generator Lab",
              componentKey: "ProbabilityIntegralTransformLab",
              summary:
                "Animate Forward PIT flattening to Uniform(0,1) and generalized Inverse-CDF sampling across Exponential, Normal, Beta, and discrete Binomial step-CDFs.",
              formulaLatex: "X = F_X^{-1}(U), \\quad U \\sim \\mathcal{U}(0,1)",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-s-6",
      slug: "joint-distributions",
      numberLabel: "S.6",
      title: "Joint Distributions, Covariance & Bivariate Normal",
      description:
        "Analyze two random variables together: joint PMF tables, non-rectangular joint PDF supports, marginal and conditional laws, product moments, why Cov(X,Y)=0 does not imply independence, and the Bivariate Normal.",
      accentHex: "#AAA36D",
      chapters: [
        {
          id: "S.6.1",
          slug: "joint-pmf-pdf-nonrectangular-marginals",
          title: "Joint PMF Tables, Non-Rectangular Joint PDFs & Marginal/Conditional Laws",
          subtitle:
            "Project joint mass onto coordinate margins, slice conditional laws $f_{Y|X}(y \\mid x_0)$, and see why non-rectangular supports force dependence.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["S.3.1", "3.2.1"],
          relatedChapters: ["6.1.2", "3.2.1"],
          dimensionBadge: "2D",
          accentHex: "#AAA36D",
          heroIntro: {
            questionToAsk:
              "How do you integrate a joint density $f_{X,Y}(x,y)$ over triangular or circular supports—and why can a constant density $f(x,y) = c$ on a triangle still make $X$ and $Y$ dependent?",
            briefExplanation: [
              "Marginalizing sums or integrates out the other variable across the active support slice: $f_X(x) = \\int_{y_1(x)}^{y_2(x)} f_{X,Y}(x,y)\\,dy$. Independence requires both that $f_{X,Y}(x,y)$ factors as $g(x)h(y)$ and that the positive support forms a Cartesian rectangle $A \\times B$.",
              "On triangular or disk domains, knowing $X = x_0$ restricts the allowed interval of $Y$, changing the conditional law $f_{Y|X}(y\\mid x_0) = f_{X,Y}(x_0,y)/f_X(x_0)$ even when $f$ is constant.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Joint & Bivariate Normal Formulas",
              href: "/formulas/statistics-distributions-transforms#joint-distributions-bivariate-normal",
            },
          ],
          engineeringContext:
            "Order-statistic boundaries $0 < X_{(1)} < X_{(2)} < 1$, circular target error regions, and discrete contingency modeling.",
          pedagogicalRhythm: {
            question:
              "If f(x, y) = 2 on the triangle 0 < x < y < 1 has no mixed xy term, why are X and Y still strongly dependent?",
            labInteraction:
              "Inspect editable 3×3 Joint PMF tables or switch to Non-Rectangular Continuous Supports (Simplex, Disk, Parabolic Wedge) to slice conditionals and verify independence.",
            symbolicFormalizationLatex:
              "f_X(x) = \\int_{y_1(x)}^{y_2(x)} f_{X,Y}(x,y)\\,dy, \\qquad f_{Y|X}(y\\mid x_0) = \\frac{f_{X,Y}(x_0, y)}{f_X(x_0)}",
            edgeCasesAndBridge:
              "Factoring f(x,y) = g(x)h(y) fails independence whenever the indicator 1_D(x,y) is non-rectangular! Next, Chapter S.6.2 studies covariance, correlation, and nonlinear dependence.",
          },
          keyEquationsLatex: [
            "p_X(x) = \\sum_{y} p(x,y), \\qquad f_X(x) = \\int_{-\\infty}^{\\infty} f_{X,Y}(x,y)\\,dy",
            "X \\perp Y \\iff f_{X,Y}(x,y) = f_X(x)f_Y(y) \\text{ everywhere (rectangular support)}",
          ],
          labs: [
            {
              id: "lab-s-6-1a",
              slug: "joint-pmf-pdf-nonrectangular-lab",
              title: "Joint PMF Table & Non-Rectangular Support Marginals Lab",
              componentKey: "JointPMFPDFSupportLab",
              summary:
                "Edit discrete 3×3 joint PMFs or explore Triangular, Disk, and Parabolic Wedge continuous supports with live marginal projections and conditional slices.",
              formulaLatex: "f_{Y|X}(y \\mid x_0) = \\frac{f_{X,Y}(x_0, y)}{f_X(x_0)}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.6.2",
          slug: "product-moments-correlation-independence",
          title: "Product Moments, Correlation, Total Expectation & Independence vs. Zero Covariance",
          subtitle:
            "Separate linear correlation $\\rho$ from true statistical dependence—and verify the Laws of Total Expectation and Total Variance visually.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.3.2", "S.6.1"],
          relatedChapters: ["6.1.2"],
          dimensionBadge: "2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "If two variables satisfy $\\operatorname{Cov}(X, Y) = 0$, are they independent—or can $Y$ be a deterministic function of $X$ with zero correlation?",
            briefExplanation: [
              "Covariance $\\operatorname{Cov}(X,Y) = \\mathbb{E}[XY] - \\mathbb{E}[X]\\mathbb{E}[Y]$ and Pearson correlation $\\rho = \\operatorname{Cov}(X,Y)/(\\sigma_X\\sigma_Y)$ measure only linear alignment. Symmetric nonlinear relationships like $Y = X^2$ or $(X, Y) = (\\cos\\Theta, \\sin\\Theta)$ achieve exact $\\rho = 0$ despite total dependence.",
              "Conditioning decomposes both moments cleanly: the Law of Total Expectation averages conditional means $\\mathbb{E}[Y] = \\mathbb{E}[\\mathbb{E}[Y\\mid X]]$, while Total Variance splits $\\operatorname{Var}(Y)$ into unexplained within-slice noise plus explained signal variance.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Joint & Bivariate Normal Formulas",
              href: "/formulas/statistics-distributions-transforms#joint-distributions-bivariate-normal",
            },
          ],
          engineeringContext:
            "Portfolio diversification traps (tail dependence with zero correlation), hierarchical variance decomposition, and nonlinear sensor cross-coupling.",
          pedagogicalRhythm: {
            question:
              "Why does Y = X² around zero have Cov(X, Y) = 0 even though knowing X determines Y with 100% certainty?",
            labInteraction:
              "Switch among Correlated Linear Noise, Symmetric Parabola (Y = X²), Unit Circle (cos Θ, sin Θ), and Discrete Joint Tables while verifying Total Expectation and Total Variance.",
            symbolicFormalizationLatex:
              "\\operatorname{Cov}(X,Y) = \\mathbb{E}[XY] - \\mathbb{E}[X]\\mathbb{E}[Y], \\qquad \\operatorname{Var}(Y) = \\mathbb{E}[\\operatorname{Var}(Y\\mid X)] + \\operatorname{Var}(\\mathbb{E}[Y\\mid X])",
            edgeCasesAndBridge:
              "Independence always implies Cov = 0, but Cov = 0 implies independence only in special families like the Bivariate Normal—explored next in Chapter S.6.3!",
          },
          keyEquationsLatex: [
            "\\rho = \\frac{\\operatorname{Cov}(X, Y)}{\\sigma_X \\sigma_Y} \\in [-1, 1], \\qquad \\mathbb{E}[Y] = \\mathbb{E}[\\mathbb{E}[Y \\mid X]]",
            "\\operatorname{Var}(Y) = \\mathbb{E}[\\operatorname{Var}(Y \\mid X)] + \\operatorname{Var}(\\mathbb{E}[Y \\mid X])",
          ],
          labs: [
            {
              id: "lab-s-6-2a",
              slug: "joint-moments-covariance-total-var",
              title: "Product Moments, Zero-Covariance Traps & Total Variance Lab",
              componentKey: "JointMomentsCovarianceLab",
              summary:
                "Explore linear vs. nonlinear zero-covariance dependence (Y = X² and Unit Circle), conditional expectation curves, and Law of Total Variance.",
              formulaLatex: "\\rho = 0 \\not\\Rightarrow X \\perp Y",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.6.3",
          slug: "bivariate-normal-distribution",
          title: "The Bivariate Normal Distribution, Conditional Regression & Mahalanobis Ellipses",
          subtitle:
            "Tilt probability ellipses with $\\rho$, watch $\\mathbb{E}[Y \\mid x_0]$ trace a straight regression line, and see conditional variance shrink to $\\sigma_Y^2(1 - \\rho^2)$.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.4.3", "S.6.2"],
          relatedChapters: ["6.1.2", "2.3.2"],
          dimensionBadge: "2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "Why is the Bivariate Normal the rare distribution where $\\rho = 0$ guarantees full independence—and how does observing $X = x_0$ shift both the conditional mean and spread of $Y$?",
            briefExplanation: [
              "In the Bivariate Normal density, the cross-term inside the exponent vanishes identically when $\\rho = 0$, factoring $f_{X,Y}(x,y) = f_X(x)f_Y(y)$ cleanly. Level curves form Mahalanobis ellipses bounded by $\\chi^2_2$ quantiles.",
              "Conditioning on $X = x_0$ slices a Gaussian whose mean slides linearly along $\\mu_Y + \\rho(\\sigma_Y/\\sigma_X)(x_0 - \\mu_X)$ and whose variance tightens uniformly to $\\sigma_Y^2(1 - \\rho^2)$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Joint & Bivariate Normal Formulas",
              href: "/formulas/statistics-distributions-transforms#joint-distributions-bivariate-normal",
            },
          ],
          engineeringContext:
            "Kalman filter measurement updates, Mahalanobis anomaly detection, bivariate radar tracking, and linear Gaussian regression.",
          pedagogicalRhythm: {
            question:
              "How do 50%, 90%, and 95% Mahalanobis ellipses rotate as ρ changes, and why does conditional spread σ_Y√(1−ρ²) not depend on which x₀ you observed?",
            labInteraction:
              "Adjust μ_X, μ_Y, σ_X, σ_Y, ρ and slice x₀ while comparing 50/90/95% χ²₂ ellipses, the regression line, and marginal vs. conditional Gaussian curves.",
            symbolicFormalizationLatex:
              "Y \\mid (X = x_0) \\sim \\mathcal{N}\\!\\left(\\mu_Y + \\rho\\frac{\\sigma_Y}{\\sigma_X}(x_0 - \\mu_X),\\; \\sigma_Y^2(1 - \\rho^2)\\right)",
            edgeCasesAndBridge:
              "Want to orbit the full 3D bell and back-wall projections? Visit linked Chapter 6.1.2! Next, Module S.7 transforms 2D random vectors via Jacobians and convolution.",
          },
          keyEquationsLatex: [
            "Q(x,y) = \\frac{1}{1-\\rho^2}\\left[\\frac{(x-\\mu_X)^2}{\\sigma_X^2} - 2\\rho\\frac{(x-\\mu_X)(y-\\mu_Y)}{\\sigma_X\\sigma_Y} + \\frac{(y-\\mu_Y)^2}{\\sigma_Y^2}\\right]",
            "\\operatorname{Var}(Y \\mid X = x_0) = \\sigma_Y^2(1 - \\rho^2)",
          ],
          labs: [
            {
              id: "lab-s-6-3a",
              slug: "bivariate-normal-ellipses-conditional",
              title: "Bivariate Normal Mahalanobis Ellipses & Conditional Slice Lab",
              componentKey: "BivariateNormalExplorerLab",
              summary:
                "Adjust all 5 Bivariate Normal parameters (μ_X, μ_Y, σ_X, σ_Y, ρ) to inspect 50%/90%/95% χ²₂ ellipses, regression line, and conditional Gaussian slices.",
              formulaLatex: "Y \\mid X=x_0 \\sim \\mathcal{N}\\!\\left(\\mu_Y + \\rho\\tfrac{\\sigma_Y}{\\sigma_X}(x_0-\\mu_X),\\; \\sigma_Y^2(1-\\rho^2)\\right)",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-s-7",
      slug: "transformations-sums-rvs",
      numberLabel: "S.7",
      title: "Transformations & Sums of Random Variables",
      description:
        "Extend change-of-variables to 2D random vectors with the Jacobian determinant—then derive distributions of sums X + Y via convolution integrals and MGF multiplication.",
      accentHex: "#8D9FCE",
      chapters: [
        {
          id: "S.7.1",
          slug: "bivariate-jacobian-transformations",
          title: "2D Random-Vector Jacobian Transformations $(U, V) = g(X, Y)$",
          subtitle:
            "See the Jacobian determinant $|\\det \\partial(x,y)/\\partial(u,v)|$ as the exact area-stretching ratio warping $(X,Y)$ patches into $(U,V)$.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["3.2.4", "S.6.1"],
          relatedChapters: ["3.2.4", "2.2.2"],
          dimensionBadge: "Dual 2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "When transforming two random variables $(U, V) = g(X, Y)$, why must joint density multiply by the absolute Jacobian determinant $\\left|\\det \\frac{\\partial(x,y)}{\\partial(u,v)}\\right|$?",
            briefExplanation: [
              "A tiny rectangle $du\\,dv$ in the output $(U, V)$ plane maps back to a sheared parallelogram of area $|J|\\,du\\,dv$ in $(X, Y)$ space; preserving total probability $f_{U,V}\\,du\\,dv = f_{X,Y}\\,dx\\,dy$ forces exact area scaling by $|\\det \\partial(x,y)/\\partial(u,v)|$.",
              "Choosing clever coordinate pairs—such as Box–Muller polar transforms or the Gamma–Beta ratio $(X+Y, X/(X+Y))$—simultaneously simplifies supports and reveals hidden independence ($U \\perp V$).",
            ],
          },
          heroActionLinks: [
            {
              label: "Open 2D Jacobians & Convolution Formulas",
              href: "/formulas/statistics-distributions-transforms#transformations-sums-convolution",
            },
          ],
          engineeringContext:
            "Box–Muller Gaussian sampling, Gamma–Beta Bayesian independence, Cartesian-to-polar radar noise conversion, and order-statistic spacings.",
          pedagogicalRhythm: {
            question:
              "If X and Y are independent Exp(λ) lifetimes, why do their sum U = X + Y and share V = X/(X + Y) suddenly become independent Gamma and Uniform variables?",
            labInteraction:
              "Switch among Box–Muller Polar, Gamma–Beta Ratio, Sum & Difference, and Linear Shear; click cells in (X,Y) to watch the sheared patch and |J| readout in (U,V).",
            symbolicFormalizationLatex:
              "f_{U,V}(u,v) = f_{X,Y}(x(u,v),\\, y(u,v))\\,\\left|\\det\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|",
            edgeCasesAndBridge:
              "Often we care only about the sum U = X + Y without keeping V around—which leads directly to convolution and MGF multiplication in Chapter S.7.2.",
          },
          keyEquationsLatex: [
            "f_{U,V}(u,v) = f_{X,Y}(x(u,v), y(u,v))\\,\\left|\\det\\begin{bmatrix} x_u & x_v \\\\ y_u & y_v \\end{bmatrix}\\right|",
          ],
          labs: [
            {
              id: "lab-s-7-1a",
              slug: "bivariate-jacobian-transform-lab",
              title: "2D Random-Vector Jacobian & Patch Area Stretcher Lab",
              componentKey: "BivariateJacobianTransformLab",
              summary:
                "Compare (X,Y) vs. transformed (U,V) coordinate meshes, Monte Carlo clouds, infinitesimal patch area distortion |J|, and output independence.",
              formulaLatex: "f_{U,V}(u,v) = f_{X,Y}(x,y)\\,|\\det J|",
              dimensionBadge: "Dual 2D",
            },
          ],
        },
        {
          id: "S.7.2",
          slug: "sums-of-random-variables-convolution-mgf",
          title: "Distributions of Sums of Random Variables: Convolution & MGF Methods",
          subtitle:
            "Slide $f_Y(s - x)$ across $f_X(x)$ to integrate $S = X + Y$—and watch MGF multiplication $M_S(t) = M_X(t)M_Y(t)$ prove closure in two lines.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.3.2", "S.7.1"],
          relatedChapters: ["5.3.2"],
          dimensionBadge: "2D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "Why does adding two independent random variables convolve their densities—and why does multiplying Moment Generating Functions replace integrals with algebra?",
            briefExplanation: [
              "Setting $U = X + Y$ and $V = X$ has unit Jacobian $|J| = 1$; integrating out $x$ produces the flip-and-slide convolution integral $f_{X+Y}(s) = \\int f_X(x) f_Y(s - x)\\,dx$ (or discrete sum $\\sum_k P(X=k)P(Y=s-k)$).",
              "Because $e^{t(X+Y)} = e^{tX}e^{tY}$ factors under independence, $M_{X+Y}(t) = M_X(t)M_Y(t)$ proves reproductive closure instantly for Normal, Poisson, Binomial (same $p$), and Gamma (same rate $\\beta$).",
            ],
          },
          heroActionLinks: [
            {
              label: "Open 2D Jacobians & Convolution Formulas",
              href: "/formulas/statistics-distributions-transforms#transformations-sums-convolution",
            },
          ],
          engineeringContext:
            "Signal filtering, multi-stage reliability lifetimes (Erlang/Gamma), cumulative queue arrivals, and the algebraic foundation of the Central Limit Theorem.",
          pedagogicalRhythm: {
            question:
              "How do two flat Uniform(0,1) variables add into a triangular tent, and why must Binomial(n₁, p) + Binomial(n₂, p) share the same p to stay Binomial?",
            labInteraction:
              "Scrub sum value s across Normal+Normal, Poisson+Poisson, Gamma+Gamma, Binomial+Binomial, Uniform+Uniform, and Exp+Exp while comparing flip-and-slide convolution and M_X(t)·M_Y(t).",
            symbolicFormalizationLatex:
              "f_{X+Y}(s) = \\int_{-\\infty}^{\\infty} f_X(x)\\,f_Y(s - x)\\,dx, \\qquad M_{X+Y}(t) = M_X(t)\\,M_Y(t)",
            edgeCasesAndBridge:
              "Repeating this convolution n times averages out arbitrary shapes into a Gaussian bell—launching Module S.8: Sampling Distributions & the Central Limit Theorem!",
          },
          keyEquationsLatex: [
            "f_S(s) = (f_X * f_Y)(s) = \\int_{-\\infty}^{\\infty} f_X(x)f_Y(s - x)\\,dx",
            "X \\perp Y \\implies M_{X+Y}(t) = M_X(t)\\,M_Y(t)",
          ],
          labs: [
            {
              id: "lab-s-7-2a",
              slug: "sum-convolution-mgf-lab",
              title: "Flip-and-Slide Convolution & MGF Product Verifier Lab",
              componentKey: "SumConvolutionMGFLab",
              summary:
                "Scrub s to watch f_Y(s−x) convolve with f_X(x) (continuous & discrete), verify M_S(t) = M_X(t)M_Y(t), and overlay Monte Carlo sums.",
              formulaLatex: "M_{X+Y}(t) = M_X(t)\\,M_Y(t)",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-s-8",
      slug: "sampling-distributions-clt",
      numberLabel: "S.8",
      title: "Sampling Distributions & The Central Limit Theorem",
      description:
        "Bridge probability theory to statistical inference: animated LLN and Central Limit Theorem convergence, Cochran's independence of X̄ and S² under Normality, and exact Student's t, χ², and F sampling laws.",
      accentHex: "#029091",
      chapters: [
        {
          id: "S.8.1",
          slug: "law-of-large-numbers-central-limit-theorem",
          title: "The Law of Large Numbers (LLN) & The Central Limit Theorem (CLT)",
          subtitle:
            "Watch sample averages from skewed, uniform, and U-shaped populations morph into a tight Gaussian bell at speed 1/√n.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["S.3.2", "S.4.3", "S.7.2"],
          dimensionBadge: "2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "Why do sample averages $\\bar{X}_n$ from strongly skewed or U-shaped populations converge to a symmetric Normal bell whose width shrinks like $\\sigma/\\sqrt{n}$?",
            briefExplanation: [
              "While the Law of Large Numbers guarantees the running mean $\\bar{X}_n$ locks onto true mean $\\mu$, the Central Limit Theorem reveals the exact shape of fluctuations around $\\mu$: rescaled averages approach $\\mathcal{N}(0,1)$.",
              "Because $\\operatorname{Var}(\\bar{X}_n) = \\sigma^2/n$, standard error shrinks as $1/\\sqrt{n}$—meaning cutting sampling error in half requires four times as many observations.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open LLN & CLT Asymptotic Formulas",
              href: "/formulas/statistics-sampling-estimation#lln-clt-asymptotics",
            },
          ],
          engineeringContext:
            "Why Monte Carlo estimates converge, why election polling margins shrink with √n, and why sum-of-errors noise looks Gaussian.",
          pedagogicalRhythm: {
            question:
              "If individual wait times are heavily right-skewed, why do the averages of 30 wait times suddenly line up in a symmetric bell curve?",
            labInteraction:
              "Pick a non-normal parent (Exponential, Uniform, U-Shaped, Bimodal), adjust sample size n, click 'Draw 1' or 'Simulate 1,000', and track both LLN running-mean stability and the CLT bell.",
            symbolicFormalizationLatex:
              "\\bar{X}_n \\xrightarrow{p} \\mu \\;(\\text{LLN}), \\qquad \\frac{\\bar{X}_n - \\mu}{\\sigma/\\sqrt{n}} \\xrightarrow{d} \\mathcal{N}(0, 1) \\;(\\text{CLT})",
            edgeCasesAndBridge:
              "To cut Standard Error σ/√n in half, you must quadruple sample size n! Next, Chapter S.8.2 shows exact finite-sample laws for X̄ and S² when sampling from a Normal population.",
          },
          keyEquationsLatex: [
            "\\operatorname{SE}(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}}, \\qquad \\bar{X}_n \\approx \\mathcal{N}\\!\\left(\\mu,\\; \\frac{\\sigma^2}{n}\\right)",
          ],
          labs: [
            {
              id: "lab-s-8-1a",
              slug: "central-limit-theorem-animator",
              title: "LLN Running Mean & Central Limit Theorem Sampling Animator",
              componentKey: "CentralLimitTheoremAnimatorLab",
              summary:
                "Draw single or batched samples of size n from skewed and bimodal populations and watch sampling means tighten into N(μ, σ²/n).",
              formulaLatex: "\\operatorname{Var}(\\bar{X}_n) = \\frac{\\sigma^2}{n}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.8.2",
          slug: "normal-sampling-distributions-t-chi2-f",
          title: "Normal Sampling Laws: $\\bar{X} \\perp S^2$, $(n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$, Student's $t$, $\\chi^2$ & Fisher's $F$",
          subtitle:
            "See how Cochran's theorem makes $\\bar{X}$ and $S^2$ independent in Normal samples—generating exact $\\chi^2$, Student's $t$, and Fisher's $F$ sampling laws.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["S.1.3", "S.8.1"],
          dimensionBadge: "2D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "Why are sample mean $\\bar{X}$ and sample variance $S^2$ independent under Normal sampling—and how do squared normals build exact $\\chi^2$, Student's $t$, and Fisher's $F$ curves?",
            briefExplanation: [
              "In a Normal sample, orthogonal decomposition makes $\\bar{X}$ and $S^2$ statistically independent while $(n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$. Dividing $Z = (\\bar{X}-\\mu)/(\\sigma/\\sqrt{n})$ by $\\sqrt{\\chi^2_{n-1}/(n-1)}$ yields Student's $t_{n-1}$.",
              "Taking the ratio of two independent variance estimates normalized by their degrees of freedom produces Fisher's $F_{d_1,d_2}$—whereas skewed non-Normal populations break $\\bar{X} \\perp S^2$ immediately.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Normal Sampling Distribution Formulas",
              href: "/formulas/statistics-sampling-estimation#normal-sampling-distributions",
            },
          ],
          engineeringContext:
            "Small-sample calibration tests (t), variance control charts (χ²), F-ratios in ANOVA/regression, and checking Normality before applying Cochran's theorem.",
          pedagogicalRhythm: {
            question:
              "Why does knowing X̄ give zero information about S² for Normal data, yet strongly predict S² for Exponential data?",
            labInteraction:
              "Explore χ²_k, Student's t_ν, Fisher's F_{d₁,d₂}, and the new Cochran tab plotting (X̄, S²) scatter and (n−1)S²/σ² vs. χ²_{n−1} under Normal vs. Exponential sampling.",
            symbolicFormalizationLatex:
              "\\bar{X} \\perp S^2, \\quad \\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}, \\quad t_{n-1} = \\frac{\\bar{X}-\\mu}{S/\\sqrt{n}}, \\quad F_{d_1,d_2} = \\frac{\\chi^2_{d_1}/d_1}{\\chi^2_{d_2}/d_2}",
            edgeCasesAndBridge:
              "As ν → ∞, S locks onto σ and Student's t merges seamlessly into N(0,1). With exact sampling laws established, Module S.9 enters Point Estimation and Confidence Intervals.",
          },
          keyEquationsLatex: [
            "t_{n-1} = \\frac{\\bar{X} - \\mu}{S/\\sqrt{n}}, \\qquad \\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}",
            "F_{n_1-1, n_2-1} = \\frac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2}",
          ],
          labs: [
            {
              id: "lab-s-8-2a",
              slug: "sampling-distributions-t-chi2-f",
              title: "Cochran Independence, Student's t, Chi-Square & F Generator Lab",
              componentKey: "SamplingDistributionsTChi2FLab",
              summary:
                "Explore χ², t, and F sampling laws and test Cochran's X̄ ⊥ S² theorem + (n−1)S²/σ² ~ χ²_{n−1} on Normal vs. skewed Exponential samples.",
              formulaLatex: "\\bar{X} \\perp S^2 \\;(\\text{Normal}), \\qquad \\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-s-9",
      slug: "estimation-confidence-intervals",
      numberLabel: "S.9",
      title: "Point Estimation & Confidence Intervals",
      description:
        "Move from samples to unknown parameters: unbiasedness, consistency, Method of Moments vs. MLE, Bias–Variance tradeoff, and exact 1-sample and 2-sample Confidence Intervals for means, variances, and proportions.",
      accentHex: "#FBEAA4",
      chapters: [
        {
          id: "S.9.1",
          slug: "point-estimation-unbiasedness-mom-mle",
          title: "Point Estimation: Unbiasedness, Consistency, Method of Moments (MoM) vs. MLE & MSE",
          subtitle:
            "Compare Method of Moments against Maximum Likelihood Estimation, watch estimators converge consistently as $n \\to \\infty$, and balance Bias² + Variance.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.8.1"],
          dimensionBadge: "2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "When sample points $x_1, \\dots, x_n$ are fixed, how do Method of Moments and Maximum Likelihood choose $\\hat{\\theta}$—and why can a biased MLE have strictly lower MSE as $n$ grows?",
            briefExplanation: [
              "Method of Moments (MoM) equates sample moments $\\frac{1}{n}\\sum X_i^k$ to population expectations, while MLE climbs $L(\\theta) = \\prod f(x_i \\mid \\theta)$ to maximize data plausibility. Both are often consistent ($\\hat{\\theta}_n \\xrightarrow{p} \\theta$), though MLE is frequently asymptotically more efficient.",
              "Because $\\operatorname{MSE}(\\hat{\\theta}) = \\operatorname{Bias}(\\hat{\\theta})^2 + \\operatorname{Var}(\\hat{\\theta})$, Uniform$(0, \\theta)$ MLE $X_{(n)}$ shrinks MSE far below unbiased $2\\bar{X}$ even before correcting its small $-\\theta/(n+1)$ bias.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Point Estimation, MoM & MLE Formulas",
              href: "/formulas/statistics-sampling-estimation#point-estimation-mom-mle",
            },
          ],
          engineeringContext:
            "Parameter fitting in reliability life testing, logistic/neural cross-entropy loss, and Uniform upper-bound estimation.",
          pedagogicalRhythm: {
            question:
              "For Uniform(0, θ), why does MLE X_(n) underestimate θ slightly yet crush unbiased MoM 2X̄ in Mean Squared Error as n grows?",
            labInteraction:
              "Maximize log-likelihood ℓ(θ) on observed dots, inspect the Bias² + Variance = MSE dartboard, and run the MoM vs. MLE Consistency (n = 5 → 200) simulator.",
            symbolicFormalizationLatex:
              "\\hat{\\theta}_{\\text{MLE}} = \\arg\\max_{\\theta} \\sum_{i=1}^{n} \\ln f(x_i \\mid \\theta), \\qquad \\operatorname{MSE}(\\hat{\\theta}) = \\operatorname{Bias}^2 + \\operatorname{Var}",
            edgeCasesAndBridge:
              "A single point estimate hides how uncertain it is. Chapter S.9.2 wraps means and variances in calibrated 1- and 2-sample Confidence Intervals.",
          },
          keyEquationsLatex: [
            "\\ell(\\theta) = \\sum_{i=1}^{n}\\ln f(x_i \\mid \\theta), \\qquad \\operatorname{MSE}(\\hat{\\theta}) = \\operatorname{Bias}(\\hat{\\theta})^2 + \\operatorname{Var}(\\hat{\\theta})",
            "\\hat{\\theta}_{\\text{MoM}} = 2\\bar{X}, \\qquad \\hat{\\theta}_{\\text{MLE}} = X_{(n)} \\;(\\text{Uniform}(0,\\theta))",
          ],
          labs: [
            {
              id: "lab-s-9-1a",
              slug: "mle-likelihood-bias-variance",
              title: "Likelihood Climber, MoM vs. MLE Consistency & Bias–Variance Lab",
              componentKey: "MaximumLikelihoodBiasVarianceLab",
              summary:
                "Maximize log-likelihood ℓ(θ), visualize MSE = Bias² + Variance, and compare MoM vs. MLE convergence as sample size n grows from 5 to 200.",
              formulaLatex: "\\operatorname{MSE}(\\hat{\\theta}) = \\operatorname{Bias}^2 + \\operatorname{Var}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.9.2",
          slug: "normal-confidence-intervals-means-variances",
          title: "1-Sample & 2-Sample Normal Confidence Intervals: Means ($\\mu$, $\\mu_1-\\mu_2$) & Variances ($\\sigma^2$, $\\sigma_1^2/\\sigma_2^2$)",
          subtitle:
            "Simulate 100 repeated intervals for 1-sample and 2-sample means and asymmetric $\\chi^2$/$F$ variance intervals—watching intervals dance around fixed truth.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.8.2", "S.9.1"],
          dimensionBadge: "2D",
          accentHex: "#FBEAA4",
          heroIntro: {
            questionToAsk:
              "In repeated sampling, why are Normal mean intervals symmetric around $\\bar{x}$ while variance intervals for $\\sigma^2$ and $\\sigma_1^2/\\sigma_2^2$ are asymmetric around $s^2$?",
            briefExplanation: [
              "A $1-\\alpha$ confidence procedure guarantees that $(1-\\alpha)$ of randomly generated intervals trap the fixed true parameter over repeated draws. Pivoting $(\\bar{X}-\\mu)/(S/\\sqrt{n}) \\sim t_{n-1}$ gives symmetric $\\bar{x} \\pm t_{\\alpha/2}s/\\sqrt{n}$ (or pooled/Welch differences for $\\mu_1 - \\mu_2$).",
              "By contrast, inverting the right-skewed pivots $(n-1)S^2/\\sigma^2 \\sim \\chi^2_{n-1}$ and $(S_1^2/S_2^2)/(\\sigma_1^2/\\sigma_2^2) \\sim F_{n_1-1,n_2-1}$ puts the upper quantile in the lower denominator and lower quantile in the upper denominator—creating skewed variance intervals.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Normal & Variance CI Formulas",
              href: "/formulas/statistics-sampling-estimation#confidence-intervals-normal-proportions",
            },
          ],
          engineeringContext:
            "Polling error bars, manufacturing variance tolerance certification, and two-group A/B uplift uncertainty intervals.",
          pedagogicalRhythm: {
            question:
              "Why do variance CIs divide by χ²_{α/2} on the left and χ²_{1−α/2} on the right—and how do pooled vs. Welch two-sample mean CIs differ?",
            labInteraction:
              "Switch target among 1-Sample μ (Z/t), 2-Sample μ₁ − μ₂ (Pooled/Welch), 1-Sample σ² (χ²), and 2-Sample σ₁²/σ₂² (F) to run 100 simultaneous confidence intervals.",
            symbolicFormalizationLatex:
              "\\bar{x} \\pm t_{\\alpha/2,\\, n-1}\\frac{s}{\\sqrt{n}}, \\qquad \\left[\\frac{(n-1)s^2}{\\chi^2_{\\alpha/2,\\,n-1}},\\; \\frac{(n-1)s^2}{\\chi^2_{1-\\alpha/2,\\,n-1}}\\right]",
            edgeCasesAndBridge:
              "When outcomes are binary counts rather than Normal measurements, Chapter S.9.3 shows why classic Wald proportion intervals collapse near p = 0 or 1—and how Wilson Score fixes them!",
          },
          keyEquationsLatex: [
            "\\text{CI}_{\\mu} = \\bar{x} \\pm t_{\\alpha/2,\\, n-1}\\frac{s}{\\sqrt{n}}, \\qquad \\text{CI}_{\\mu_1-\\mu_2} = (\\bar{x}_1 - \\bar{x}_2) \\pm t_{\\alpha/2,\\,\\nu}\\,\\text{SE}",
            "\\text{CI}_{\\sigma^2} = \\left[\\frac{(n-1)s^2}{\\chi^2_{\\alpha/2,\\,n-1}},\\; \\frac{(n-1)s^2}{\\chi^2_{1-\\alpha/2,\\,n-1}}\\right], \\qquad \\text{CI}_{\\sigma_1^2/\\sigma_2^2} = \\left[\\frac{s_1^2/s_2^2}{F_{\\alpha/2}},\\; \\frac{s_1^2/s_2^2}{F_{1-\\alpha/2}}\\right]",
          ],
          labs: [
            {
              id: "lab-s-9-2a",
              slug: "confidence-interval-100-coverage",
              title: "100-Sample Mean & Asymmetric Variance CI Coverage Lab",
              componentKey: "ConfidenceIntervalCoverageLab",
              summary:
                "Simulate 100 simultaneous CIs for 1-sample μ, 2-sample μ₁−μ₂ (Pooled vs. Welch), 1-sample σ² (χ²), and 2-sample σ₁²/σ₂² (F).",
              formulaLatex: "P(L \\le \\theta \\le U) = 1 - \\alpha",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.9.3",
          slug: "proportion-confidence-intervals",
          title: "1-Sample & 2-Sample Confidence Intervals for Proportions (Wald vs. Wilson Score)",
          subtitle:
            "Watch standard Wald intervals collapse in coverage near extreme proportions $p = 0.05$—and see how inverting the score pivot repairs both 1- and 2-sample bounds.",
          status: "published",
          estimatedMinutes: 25,
          prerequisites: ["S.8.1", "S.9.2"],
          dimensionBadge: "2D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "Why can the textbook Wald formula $\\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\hat{p}(1-\\hat{p})/n}$ plummet far below 95% coverage when $p$ is small—and how does Wilson Score fix it?",
            briefExplanation: [
              "Wald plugs noisy $\\hat{p}$ into the standard error: whenever an unlucky small sample lands at $\\hat{p} = 0$, the interval width shrinks to zero and misses true $p > 0$ completely.",
              "Wilson Score solves $|\\hat{p} - p| \\le z_{\\alpha/2}\\sqrt{p(1-p)/n}$ directly for $p$ without replacing $p$ by $\\hat{p}$ inside the variance, keeping bounds inside $[0, 1]$ and preserving nominal coverage—extending naturally to 2-sample differences $p_1 - p_2$ via Newcombe–Wilson.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Proportion CI Formulas (Wald vs. Wilson)",
              href: "/formulas/statistics-sampling-estimation#confidence-intervals-normal-proportions",
            },
          ],
          engineeringContext:
            "Rare defect rate reporting, conversion-rate A/B confidence intervals, clinical adverse-event rates, and small-sample survey polling.",
          pedagogicalRhythm: {
            question:
              "What happens to a 95% Wald interval when n = 20 and true defect rate p = 0.05—and why does Wilson Score stay reliable without needing huge n?",
            labInteraction:
              "Toggle 1-Sample Proportion p (Wald vs. Wilson Score) and 2-Sample p₁ − p₂ (Wald vs. Newcombe–Wilson), drag p near 0.05 with n = 20, and inspect 100 simulated intervals.",
            symbolicFormalizationLatex:
              "\\text{Wilson}:\\; \\frac{\\hat{p} + \\frac{z^2}{2n} \\pm z\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n} + \\frac{z^2}{4n^2}}}{1 + \\frac{z^2}{n}}",
            edgeCasesAndBridge:
              "At x = 0 successes, Wald collapses to [0, 0] while Wilson gives [0, z²/(n + z²)]! With point and interval estimation complete, Module S.10 turns to Hypothesis Testing and ANOVA.",
          },
          keyEquationsLatex: [
            "\\text{Wald}:\\; \\hat{p} \\pm z_{\\alpha/2}\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}, \\qquad \\text{Wilson}:\\; \\frac{\\hat{p} + \\frac{z^2}{2n} \\pm z\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n} + \\frac{z^2}{4n^2}}}{1 + \\frac{z^2}{n}}",
            "\\text{Newcombe}:\\; \\left[(\\hat{p}_1 - \\hat{p}_2) - \\sqrt{(\\hat{p}_1 - l_1)^2 + (u_2 - \\hat{p}_2)^2},\\; (\\hat{p}_1 - \\hat{p}_2) + \\sqrt{(u_1 - \\hat{p}_1)^2 + (\\hat{p}_2 - l_2)^2}\\right]",
          ],
          labs: [
            {
              id: "lab-s-9-3a",
              slug: "proportion-ci-wald-wilson",
              title: "1- & 2-Sample Proportion CI: Wald Collapse vs. Wilson Score Lab",
              componentKey: "ProportionConfidenceIntervalLab",
              summary:
                "Simulate 100 proportion intervals at once to contrast Wald coverage collapse against Wilson Score (1-sample) and Newcombe–Wilson (2-sample).",
              formulaLatex: "l_{\\text{Wilson}}, u_{\\text{Wilson}} \\in [0, 1]",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-s-10",
      slug: "hypothesis-testing-anova",
      numberLabel: "S.10",
      title: "Hypothesis Testing, Categorical Tests & ANOVA",
      description:
        "Formalize null and alternative hypotheses, critical vs. acceptance regions, Type I/II errors, Power, and the Neyman–Pearson Lemma—then master Normal mean, variance, proportion, Chi-square, and ANOVA tests.",
      accentHex: "#B95869",
      chapters: [
        {
          id: "S.10.1",
          slug: "hypothesis-testing-power-neyman-pearson",
          title: "Hypothesis Testing, Critical Regions, Type I/II Errors, Power & Neyman–Pearson Lemma",
          subtitle:
            "Balance false alarms ($\\alpha$) against missed discoveries ($\\beta$) on overlapping $H_0$/$H_1$ bells—and see why the Neyman–Pearson likelihood-ratio region maximizes Power.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["S.9.2"],
          dimensionBadge: "2D",
          accentHex: "#B95869",
          heroIntro: {
            questionToAsk:
              "What does a $p$-value measure under $H_0$, how do Critical and Acceptance regions partition sample space, and why does the Neyman–Pearson Lemma guarantee maximum Power $1 - \\beta$?",
            briefExplanation: [
              "A hypothesis test splits outcomes into a Rejection (Critical) Region $C$ of size $\\alpha = P(X\\in C\\mid H_0)$ and an Acceptance Region $C^c$. A $p$-value measures $P(\\text{stat at least this extreme} \\mid H_0)$—never $P(H_0 \\mid \\text{data})$.",
              "For simple $H_0$ vs. $H_1$, the Neyman–Pearson Fundamental Lemma proves that placing observations with the highest likelihood ratio $f(x\\mid H_1)/f(x\\mid H_0) \\ge k$ into $C$ achieves strictly higher Power $1 - \\beta$ than any competing test of the same size $\\alpha$.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Hypothesis Testing & Neyman–Pearson Formulas",
              href: "/formulas/statistics-inference-anova#hypothesis-power-neyman-pearson",
            },
          ],
          engineeringContext:
            "Clinical trial sample-size calculation, radar target detection (NP likelihood ratio), quality defect alarms, and digital experiment stopping rules.",
          pedagogicalRhythm: {
            question:
              "Why does placing the α rejection region inside the extreme right tail beat a split/middle region of the exact same size α?",
            labInteraction:
              "Slide effect δ, n, and α between overlapping H₀ and H₁ curves with explicit Critical vs. Acceptance regions, then toggle Neyman–Pearson mode to compare optimal vs. suboptimal regions.",
            symbolicFormalizationLatex:
              "\\Lambda(x) = \\frac{L(\\theta_1; x)}{L(\\theta_0; x)} \\ge k, \\qquad \\text{Power} = 1 - \\beta = P(\\text{Reject } H_0 \\mid H_1)",
            edgeCasesAndBridge:
              "Statistical significance (small p) ≠ practical effect size when n is huge. Next, Chapter S.10.2 applies hypothesis tests to 1-sample and 2-sample Normal means.",
          },
          keyEquationsLatex: [
            "\\alpha = P(\\text{Reject } H_0 \\mid H_0), \\qquad \\beta = P(\\text{Fail to Reject } H_0 \\mid H_1), \\qquad \\text{Power} = 1 - \\beta",
            "\\text{NP Optimal Critical Region}: \\; \\frac{f(x \\mid H_1)}{f(x \\mid H_0)} \\ge k",
          ],
          labs: [
            {
              id: "lab-s-10-1a",
              slug: "hypothesis-p-value-power-overlap",
              title: "H₀ vs. H₁ Critical Region, Power & Neyman–Pearson Lemma Lab",
              componentKey: "HypothesisPowerOverlapLab",
              summary:
                "Inspect Critical vs. Acceptance regions, shade exact p-values and Power (1−β), and verify Neyman–Pearson likelihood-ratio optimality against suboptimal regions.",
              formulaLatex: "\\Lambda(x) = \\frac{f(x \\mid H_1)}{f(x \\mid H_0)} \\ge k",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.10.2",
          slug: "normal-mean-tests-one-two-sample",
          title: "1-Sample & 2-Sample Normal Mean Tests: $Z$, Student's $t$, Paired $t$ & Welch's $t$",
          subtitle:
            "Compare 1-sample $Z$ vs. $t$ tests, watch paired differences cancel baseline noise, and see why Welch's unpooled $t$-test outperforms fragile variance pooling.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.10.1"],
          dimensionBadge: "2D",
          accentHex: "#8D9FCE",
          heroIntro: {
            questionToAsk:
              "When testing Normal means, how do 1-sample $Z$/$t$ tests, paired differences $d_i = y_i - x_i$, and Welch's unpooled $t$-test differ in standard error and degrees of freedom?",
            briefExplanation: [
              "For a single sample against $\\mu_0$, known $\\sigma$ uses $Z$, while unknown $\\sigma$ replaces $\\sigma$ by $s$ and switches to $t_{n-1}$. Matching before-and-after units inside a paired design subtracts shared subject noise via $\\operatorname{Var}(Y-X) = \\sigma_X^2 + \\sigma_Y^2 - 2\\operatorname{Cov}(X,Y)$.",
              "For independent groups with unequal spreads and sample sizes, Welch's $t$-test avoids inflating false alarms by using unpooled $\\sqrt{s_1^2/n_1 + s_2^2/n_2}$ and Satterthwaite degrees of freedom, while Cohen's $d$ reports scale-free magnitude.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Normal Mean Test Formulas",
              href: "/formulas/statistics-inference-anova#normal-mean-variance-proportion-tests",
            },
          ],
          engineeringContext:
            "A/B web conversion experiments, before/after medical treatments, manufacturing batch drift checks, and fuel-additive engine comparisons.",
          pedagogicalRhythm: {
            question:
              "Why can a before-and-after paired test detect a tiny treatment shift that an unpaired two-group test completely misses—and when can pooled t mislead?",
            labInteraction:
              "Switch among 1-Sample Z/t, Paired Slopegraph, and Independent Welch vs. Pooled t; choose one- or two-tailed H₁; and inspect t, df, p-value, and Cohen's d.",
            symbolicFormalizationLatex:
              "t_{\\text{paired}} = \\frac{\\bar{d}}{s_d/\\sqrt{n}}, \\qquad t_{\\text{Welch}} = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}}",
            edgeCasesAndBridge:
              "Mean tests tell us about center shifts; next, Chapter S.10.3 tests claims about variances (χ² and F) and population proportions (Z).",
          },
          keyEquationsLatex: [
            "t_{n-1} = \\frac{\\bar{x} - \\mu_0}{s/\\sqrt{n}}, \\qquad t_{\\text{paired}} = \\frac{\\bar{d} - \\mu_{d,0}}{s_d/\\sqrt{n}}",
            "t_{\\text{Welch}} = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}, \\qquad d = \\frac{\\bar{x}_1 - \\bar{x}_2}{s_{\\text{pooled}}}",
          ],
          labs: [
            {
              id: "lab-s-10-2a",
              slug: "paired-vs-welch-two-sample",
              title: "1-Sample Z/t, Paired Slopegraph & Welch vs. Pooled t-Test Lab",
              componentKey: "TwoSamplePairedWelchLab",
              summary:
                "Compare 1-sample Z vs. t tests, paired difference cancellation, and independent Welch vs. equal-variance pooled t-tests with Cohen's d.",
              formulaLatex: "t_{\\text{Welch}} = \\frac{\\bar{X}_1 - \\bar{X}_2}{\\sqrt{s_1^2/n_1 + s_2^2/n_2}}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.10.3",
          slug: "variance-and-proportion-hypothesis-tests",
          title: "1- & 2-Sample Variance Tests ($\\chi^2$, $F$) & Proportion $Z$-Tests",
          subtitle:
            "Test precision specs with $\\chi^2 = (n-1)s^2/\\sigma_0^2$, compare two process variances with $F = s_1^2/s_2^2$, and run 1- and 2-sample pooled proportion $Z$-tests.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.8.2", "S.9.3", "S.10.1"],
          dimensionBadge: "2D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "Why do variance tests use asymmetric equal-tailed $\\chi^2$ and $F$ cutoffs—and why does a 2-sample proportion test pool $\\hat{p}_{\\text{pool}}$ under $H_0: p_1 = p_2$?",
            briefExplanation: [
              "Testing $H_0: \\sigma^2 = \\sigma_0^2$ pivots $(n-1)s^2/\\sigma_0^2$ onto right-skewed $\\chi^2_{n-1}$, while comparing two spreads uses $F = s_1^2/s_2^2 \\sim F_{n_1-1,n_2-1}$. Unlike symmetric $Z$/$t$ curves, two-tailed $p$-values double the smaller tail $\\min(1, 2\\min(P(T\\le t_{\\text{obs}}), P(T\\ge t_{\\text{obs}})))$.",
              "When testing $H_0: p_1 = p_2$, both samples share one null success rate estimated by $\\hat{p}_{\\text{pool}} = (x_1+x_2)/(n_1+n_2)$ inside the standard error, matching the score test.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Variance & Proportion Test Formulas",
              href: "/formulas/statistics-inference-anova#normal-mean-variance-proportion-tests",
            },
          ],
          engineeringContext:
            "Precision machining jitter audits (χ²), comparing two factory machines' consistency (F), and A/B click-through proportion hypothesis tests.",
          pedagogicalRhythm: {
            question:
              "Why do 1-sample proportion CIs use p̂(1−p̂), whereas 1-sample proportion hypothesis tests use null p₀(1−p₀) and 2-sample tests use pooled p̂_pool?",
            labInteraction:
              "Switch among 1-Sample Variance (χ²), 2-Sample Variance Ratio (F), 1-Sample Proportion Z, and 2-Sample Pooled Proportion Z with left/right/two-tailed cutoffs and live p-value.",
            symbolicFormalizationLatex:
              "\\chi^2 = \\frac{(n-1)s^2}{\\sigma_0^2}, \\qquad F = \\frac{s_1^2}{s_2^2}, \\qquad Z_{\\text{pool}} = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}_{\\text{pool}}(1-\\hat{p}_{\\text{pool}})(\\tfrac{1}{n_1}+\\tfrac{1}{n_2})}}",
            edgeCasesAndBridge:
              "Variance χ² and F tests assume underlying Normality and are sensitive to heavy tails; when counts fall across k > 2 categories, Chapter S.10.4 introduces Pearson's Chi-Square tests.",
          },
          keyEquationsLatex: [
            "\\chi^2_0 = \\frac{(n-1)s^2}{\\sigma_0^2} \\sim \\chi^2_{n-1}, \\qquad F_0 = \\frac{s_1^2}{s_2^2} \\sim F_{n_1-1,\\,n_2-1}",
            "Z_1 = \\frac{\\hat{p} - p_0}{\\sqrt{p_0(1-p_0)/n}}, \\qquad Z_2 = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p}_{\\text{pool}}(1-\\hat{p}_{\\text{pool}})\\!\\left(\\frac{1}{n_1}+\\frac{1}{n_2}\\right)}}",
          ],
          labs: [
            {
              id: "lab-s-10-3a",
              slug: "variance-and-proportion-tests-lab",
              title: "Variance (χ², F) & 1-/2-Sample Proportion Z-Test Lab",
              componentKey: "VarianceAndProportionTestsLab",
              summary:
                "Run 1- and 2-sample variance tests (χ², F) and proportion Z-tests with shaded Critical vs. Acceptance regions, asymmetric tails, and exact p-values.",
              formulaLatex: "\\chi^2 = \\frac{(n-1)s^2}{\\sigma_0^2}, \\quad F = \\frac{s_1^2}{s_2^2}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.10.4",
          slug: "chi-square-goodness-of-fit-contingency-simpson",
          title: "Chi-Square Goodness-of-Fit, Contingency Tables & Simpson's Paradox",
          subtitle:
            "Compare observed counts against expected models (with $k - 1 - m$ degrees of freedom), test $r\\times c$ independence, and watch subgroup weights flip totals in Simpson's Paradox.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.2.2", "S.10.1"],
          dimensionBadge: "2D",
          accentHex: "#D5658B",
          heroIntro: {
            questionToAsk:
              "How does Pearson's $\\chi^2 = \\sum (O - E)^2/E$ test both distributional fit and table independence—and how can pooling subgroups reverse trends in Simpson's Paradox?",
            briefExplanation: [
              "In Goodness-of-Fit across $k$ bins, estimating $m$ distribution parameters (like Poisson $\\hat{\\lambda} = \\bar{x}$) consumes degrees of freedom to yield $\\text{df} = k - 1 - m$, while sparse bins with $E_i < 5$ must be pooled so the $\\chi^2$ approximation holds.",
              "Inside $r \\times c$ contingency tables, expected counts obey $E_{ij} = R_i C_j/N$ with $\\text{df} = (r-1)(c-1)$—yet aggregated tables can still reverse subgroup comparisons whenever a confounding variable skews row weights.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Chi-Square GoF & Contingency Formulas",
              href: "/formulas/statistics-inference-anova#chi-square-gof-contingency",
            },
          ],
          engineeringContext:
            "Loaded die & Mendelian genetics checks, Poisson/Binomial model GoF audits, A/B categorical conversions, and confounding bias in observational studies.",
          pedagogicalRhythm: {
            question:
              "Why does fitting a Poisson mean λ̂ subtract an extra degree of freedom (k − 2), and how can Treatment A win inside BOTH subgroups yet lose overall?",
            labInteraction:
              "Test Chi-Square GoF presets (Fair Die, Mendelian 9:3:3:1, Poisson & Binomial fits with sparse-bin pooling alerts), Contingency Tables, and the Simpson's Paradox Reverser.",
            symbolicFormalizationLatex:
              "\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i}, \\qquad \\text{df}_{\\text{GoF}} = k - 1 - m, \\qquad \\text{df}_{r\\times c} = (r-1)(c-1)",
            edgeCasesAndBridge:
              "Observational totals without stratification hide confounding variables! Next, Chapter S.10.5 compares 3 or more continuous groups at once via One-Way ANOVA.",
          },
          keyEquationsLatex: [
            "\\chi^2 = \\sum \\frac{(O - E)^2}{E}, \\qquad \\text{df}_{\\text{GoF}} = k - 1 - m",
            "E_{ij} = \\frac{R_i C_j}{N}, \\qquad \\text{df}_{\\text{indep}} = (r-1)(c-1)",
          ],
          labs: [
            {
              id: "lab-s-10-4a",
              slug: "chi-square-simpsons-paradox",
              title: "Chi-Square GoF, Contingency & Simpson's Paradox Reverser Lab",
              componentKey: "ChiSquareContingencySimpsonLab",
              summary:
                "Inspect (O − E)²/E across Uniform, Mendelian, Poisson, and Binomial GoF fits (with E_i < 5 pooling warnings), r×c tables, and Simpson's Paradox reversals.",
              formulaLatex: "\\chi^2 = \\sum \\frac{(O - E)^2}{E}",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.10.5",
          slug: "one-way-anova-f-test-variance-decomposition",
          title: "One-Way ANOVA: Between vs. Within Variance & Multiple Comparisons",
          subtitle:
            "Test whether 3+ group means differ by comparing signal variance between groups against background noise variance within groups.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.8.2", "S.10.2"],
          dimensionBadge: "2D",
          accentHex: "#96B898",
          heroIntro: {
            questionToAsk:
              "Why does running many separate $t$-tests inflate false alarms $1 - (1-\\alpha)^m$—and how does ANOVA test equality of $k$ group means in a single $F = \\text{MSB}/\\text{MSW}$ ratio?",
            briefExplanation: [
              "Pythagorean orthogonality splits Total Sum of Squares cleanly into Between-Group signal and Within-Group noise: $\\text{SST} = \\text{SSB} + \\text{SSW}$.",
              "Dividing each sum by its degrees of freedom creates Mean Squares whose ratio $F = \\text{MSB}/\\text{MSW}$ stays near $1$ under equal means and spikes cleanly when at least one treatment differs.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open One-Way ANOVA Formulas",
              href: "/formulas/statistics-inference-anova#one-way-anova-f-test",
            },
          ],
          engineeringContext:
            "Multi-variant design optimization, agricultural yield trials, and material alloy strength comparisons.",
          pedagogicalRhythm: {
            question:
              "Why shouldn't we just run ten separate t-tests to compare 5 drugs—and why is a test of means literally named 'Analysis of Variance'?",
            labInteraction:
              "Drag group means apart (increasing MSB) and widen within-group noise (increasing MSW) to watch SST = SSB + SSW, F = MSB/MSW, and the family-wise false-positive meter.",
            symbolicFormalizationLatex:
              "\\text{SST} = \\text{SSB} + \\text{SSW}, \\qquad F = \\frac{\\text{MSB}}{\\text{MSW}} = \\frac{\\text{SSB}/(k-1)}{\\text{SSW}/(N-k)}",
            edgeCasesAndBridge:
              "ANOVA detects group differences across discrete treatments; Module S.11 models continuous predictors with Regression, Regularization, and Bayesian updating.",
          },
          keyEquationsLatex: [
            "\\sum_{i,j}(y_{ij} - \\bar{y})^2 = \\sum_i n_i(\\bar{y}_i - \\bar{y})^2 + \\sum_{i,j}(y_{ij} - \\bar{y}_i)^2",
          ],
          labs: [
            {
              id: "lab-s-10-5a",
              slug: "anova-between-within-variance",
              title: "ANOVA Between-vs-Within Variance & Multiple Testing Lab",
              componentKey: "AnovaBetweenWithinLab",
              summary:
                "Manipulate group separation and within-group jitter to decompose SST = SSB + SSW and see why multiple t-tests inflate α.",
              formulaLatex: "F = \\frac{\\text{Between-Group Variance}}{\\text{Within-Group Variance}}",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
    {
      id: "mod-s-11",
      slug: "regression-bayesian-modeling",
      numberLabel: "S.11",
      title: "Regression, Regularization & Bayesian Modeling",
      description:
        "Connect classical inference to modern data modeling: OLS squared-residual fitting, Anscombe's warning, 3D multiple regression with Ridge/Lasso geometry, Bayesian conjugate updating, and Efron's Bootstrap.",
      accentHex: "#96B898",
      chapters: [
        {
          id: "S.11.1",
          slug: "correlation-ols-linear-regression",
          title: "Correlation ($r$), OLS Linear Regression, $R^2$ & Anscombe's Quartet",
          subtitle:
            "Draw literal squared residuals to see what Least Squares minimizes—and load Anscombe's Quartet to prove why summary numbers never replace plotting.",
          status: "published",
          estimatedMinutes: 30,
          prerequisites: ["S.1.3", "S.10.5"],
          relatedChapters: ["2.2.3"],
          dimensionBadge: "2D",
          accentHex: "#029091",
          heroIntro: {
            questionToAsk:
              "How do correlation $r$ and Ordinary Least Squares slope $b_1 = r(s_y/s_x)$ capture linear trends—and why can four radically different scatterplots share identical $r$, $R^2$, and fitted lines?",
            briefExplanation: [
              "Minimizing vertical squared residuals $\\sum (y_i - b_0 - b_1 x_i)^2$ projects $\\mathbf{y}$ orthogonally onto $\\operatorname{span}(\\mathbf{1}, \\mathbf{x})$, yielding $R^2 = r^2 = 1 - \\text{SSE}/\\text{SST}$ as explained variance fraction.",
              "Anscombe's Quartet proves that $r$ and $R^2$ compress curves, leverage outliers, and clusters into the same numbers—making residual plots mandatory before trusting any fit.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Correlation & OLS Formulas",
              href: "/formulas/statistics-regression-bayesian#correlation-ols-simple",
            },
          ],
          engineeringContext:
            "Sensor calibration curves, trend forecasting, and diagnosing nonlinear patterns or high-leverage anomalies in residuals.",
          pedagogicalRhythm: {
            question:
              "What makes the OLS line the 'best' line through noisy points—and how can four wildly different scatterplots share the exact same mean, r, R², and regression equation?",
            labInteraction:
              "Click or drag scatter points with live squared-residual boxes ∑eᵢ², inspect the residual diagnostic panel, toggle 95% confidence vs. prediction bands, and cycle through Anscombe's Quartet.",
            symbolicFormalizationLatex:
              "\\hat{y} = b_0 + b_1 x, \\quad b_1 = r\\frac{s_y}{s_x}, \\quad R^2 = 1 - \\frac{\\text{SSE}}{\\text{SST}}",
            edgeCasesAndBridge:
              "One predictor is rarely enough in real engineering. Chapter S.11.2 lifts lines into 3D planes and reveals how Ridge and Lasso tame correlated predictors.",
          },
          keyEquationsLatex: [
            "b_1 = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sum (x_i - \\bar{x})^2} = r\\frac{s_y}{s_x}, \\qquad R^2 = r^2",
          ],
          labs: [
            {
              id: "lab-s-11-1a",
              slug: "ols-squares-anscombe-quartet",
              title: "OLS Squared-Residual Fit, Residual Plot & Anscombe's Quartet Lab",
              componentKey: "OLSRegressionAnscombeLab",
              summary:
                "Click/drag points with visible squared residual boxes, compare confidence vs. prediction bands, and inspect all four Anscombe datasets.",
              formulaLatex: "\\min_{b_0,b_1} \\sum_{i=1}^{n}(y_i - (b_0 + b_1 x_i))^2",
              dimensionBadge: "2D",
            },
          ],
        },
        {
          id: "S.11.2",
          slug: "multiple-regression-diagnostics-regularization",
          title: "Multiple Linear Regression (3D), Diagnostics & Ridge/Lasso Shrinkage",
          subtitle:
            "Fit a 3D regression plane to two predictors and see geometrically why Lasso's L₁ diamond snaps coefficients to zero while Ridge's L₂ circle shrinks smoothly.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["2.2.3", "S.11.1"],
          relatedChapters: ["2.2.3"],
          dimensionBadge: "2D + 3D",
          accentHex: "#D35323",
          heroIntro: {
            questionToAsk:
              "Why do collinear features destabilize normal equations $(X^T X)^{-1}X^T\\mathbf{y}$—and why do Lasso's $L_1$ diamond corners set coefficients cleanly to zero while Ridge's $L_2$ sphere shrinks them together?",
            briefExplanation: [
              "When columns of $X$ correlate tightly, $X^T X$ becomes nearly singular and stretches elliptical RSS contours diagonally—sending unregularized OLS weights swinging wildly across samples.",
              "Adding a penalty $\\lambda\\|\\boldsymbol{\\beta}\\|_2^2$ (Ridge) stabilizes inversion with circular symmetry, whereas Lasso's sharp $L_1$ constraint $|\\beta_1|+|\\beta_2| \\le t$ meets expanding loss ellipses cleanly on coordinate axes.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Multiple Regression & Ridge/Lasso Formulas",
              href: "/formulas/statistics-regression-bayesian#multiple-regression-regularization",
            },
          ],
          engineeringContext:
            "Multivariable predictive modeling, multicollinearity prevention, feature selection, and preventing overfitting via cross-validation.",
          pedagogicalRhythm: {
            question:
              "Why does adding correlated features blow up OLS weights—and why does changing β₁² + β₂² to |β₁| + |β₂| suddenly perform automatic feature selection?",
            labInteraction:
              "Orbit the 3D regression plane ŷ = β₀ + β₁x₁ + β₂x₂ with residual drop-lines while scrubbing regularization λ to watch RSS ellipses hit Ridge's circle vs. Lasso's sharp diamond corners.",
            symbolicFormalizationLatex:
              "\\hat{\\boldsymbol{\\beta}}_{\\text{OLS}} = (X^T X)^{-1} X^T \\mathbf{y}, \\qquad \\min_{\\boldsymbol{\\beta}} \\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2 + \\lambda \\|\\boldsymbol{\\beta}\\|_p^p",
            edgeCasesAndBridge:
              "Regularization shrinks noisy estimates toward stability; our final chapter S.11.3 unites Bayesian prior-to-posterior updating with computer-age Bootstrap resampling.",
          },
          keyEquationsLatex: [
            "\\hat{\\boldsymbol{\\beta}} = (X^T X)^{-1}X^T\\mathbf{y}, \\qquad \\text{Ridge } (L_2) \\text{ vs. Lasso } (L_1)",
          ],
          labs: [
            {
              id: "lab-s-11-2a",
              slug: "multiple-regression-3d-ridge-lasso",
              title: "3D Multiple Regression Plane & Ridge/Lasso Contour Lab",
              componentKey: "MultipleRegression3DRegularizationLab",
              summary:
                "Orbit a 3D OLS plane and watch elliptical RSS contours intersect L₂ circles (Ridge) vs. L₁ diamonds (Lasso) as λ grows.",
              formulaLatex: "\\|\\mathbf{y} - X\\boldsymbol{\\beta}\\|_2^2 + \\lambda\\|\\boldsymbol{\\beta}\\|_1",
              dimensionBadge: "2D + 3D",
            },
          ],
        },
        {
          id: "S.11.3",
          slug: "bayesian-updating-bootstrap-mcmc",
          title: "Bayesian Conjugate Updating (Prior $\\to$ Posterior) & Bootstrap Resampling",
          subtitle:
            "Watch prior beliefs update smoothly into posteriors as new data arrives—and compute confidence intervals on messy data via computer resampling.",
          status: "published",
          estimatedMinutes: 35,
          prerequisites: ["S.2.2", "S.9.2", "S.11.1"],
          dimensionBadge: "2D",
          accentHex: "#96B898",
          heroIntro: {
            questionToAsk:
              "How does conjugate Bayes turn prior counts plus observed successes directly into a posterior distribution—and how does Bootstrap resampling estimate uncertainty when exact formulas fail?",
            briefExplanation: [
              "Pairing a $\\operatorname{Beta}(\\alpha_0, \\beta_0)$ prior with $k$ successes in $n$ Binomial trials multiplies matching polynomial powers $p^{\\alpha_0+k-1}(1-p)^{\\beta_0+n-k-1}$, making prior hyperparameters act like pseudo-observations.",
              "When statistics like medians or skewed ratios lack closed-form standard errors, Efron's Bootstrap treats the empirical sample as a proxy population and resamples with replacement to map out credible spread.",
            ],
          },
          heroActionLinks: [
            {
              label: "Open Bayesian Conjugate & Bootstrap Formulas",
              href: "/formulas/statistics-regression-bayesian#bayesian-conjugate-bootstrap",
            },
          ],
          engineeringContext:
            "Bayesian A/B testing, adaptive robotics belief filtering, and nonparametric confidence bounds on non-Gaussian telemetry.",
          pedagogicalRhythm: {
            question:
              "How does Bayesian statistics treat parameters as evolving belief curves—and what do you do when you have a small skewed sample and zero closed-form formula for its standard error?",
            labInteraction:
              "Toggle Beta–Binomial Bayesian Updating (adjust prior α₀, β₀ and observe coin flips live) vs. Nonparametric Bootstrap (resample with replacement 1,000 times to build empirical CIs).",
            symbolicFormalizationLatex:
              "\\operatorname{Beta}(\\alpha_0, \\beta_0) \\xrightarrow{k \\text{ hits in } n} \\operatorname{Beta}(\\alpha_0 + k,\\; \\beta_0 + n - k)",
            edgeCasesAndBridge:
              "Today's posterior becomes tomorrow's prior! Together, Bayesian updating and Bootstrap resampling complete your interactive Statistics & Probability Volume journey.",
          },
          keyEquationsLatex: [
            "p(\\theta \\mid \\text{data}) \\propto p(\\text{data} \\mid \\theta)\\,p(\\theta), \\qquad \\hat{\\theta}^*_{(0.025)} \\le \\theta \\le \\hat{\\theta}^*_{(0.975)}",
          ],
          labs: [
            {
              id: "lab-s-11-3a",
              slug: "bayesian-updating-and-bootstrap",
              title: "Beta–Binomial Bayesian Updater & 1,000-Resample Bootstrap Lab",
              componentKey: "BayesianUpdatingAndBootstrapLab",
              summary:
                "Observe Prior × Likelihood → Posterior evolution alongside nonparametric Bootstrap resampling distributions and percentile intervals.",
              formulaLatex: "p(\\theta \\mid D) \\propto L(\\theta; D)\\,p(\\theta)",
              dimensionBadge: "2D",
            },
          ],
        },
      ],
    },
  ],
};
