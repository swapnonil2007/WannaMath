# Statistics Volume — Interactive Statistics & Probability: Foundations to Inference (`statistics`)

> **Status:** `published` (**`11` Modules `S.1`–`S.11` • `31/31` Chapters Published • `31` Interactive Labs • `5` Formula Reference Sheets**) — Full MA20104 Reorganization & Expansion Complete!
> **Canonical Route Base:** `/statistics/[module]/[chapter]`
> **Navbar Placement:** Dedicated **`Statistics`** drawer (`StatisticsSidebar.tsx`) placed beside the untouched **`Engineering Math`** (`6-Volume TOC`) drawer in `src/components/layout/Navbar.tsx`.
> **Cross-Links:** Bidirectional `relatedChapters` links connect `S.3.1`, `S.4.2`, `S.4.3`, `S.5.1` $\leftrightarrow$ `6.1.1` and `S.6.1`, `S.6.2`, `S.6.3` $\leftrightarrow$ `6.1.2` in Volume VI.

## Module & Chapter Build Index (11 Modules • 31 Chapters • 31 Interactive Labs)

1. **Module S.1 (`exploratory-data-analysis`) — Exploratory Data Analysis & Descriptive Statistics** *(Preserved EDA Foundation)*
   - `S.1.1`: Data Types, Histograms, Binning & Empirical Distributions (`data-types-histograms-eda` → `HistogramBinningShapeLab`) *(Published)*
   - `S.1.2`: Measures of Center: Mean, Median, Mode & Outlier Leverage (`central-tendency-mean-median-mode` → `MeanMedianSeesawLab`) *(Published)*
   - `S.1.3`: Spread, Variance ($n - 1$ Bessel's Correction), Boxplots & Skewness (`dispersion-variance-iqr-boxplots` → `SpreadBoxplotBesselLab`) *(Published)*

2. **Module S.2 (`probability-axioms-bayes`) — Probability Foundations, Conditioning & Bayes' Theorem** *(MA20104 Unit 1)*
   - `S.2.1`: Classical, Relative Frequency & Axiomatic Probability, Set Algebra & Independence (`probability-definitions-axioms-independence` → `VennProbabilityAreaLab`) *(Published)*
   - `S.2.2`: Conditional Probability, Multiplication Rule, Law of Total Probability & Bayes' Theorem (`conditional-multiplication-total-probability-bayes` → `BayesMosaicTreeLab`) *(Published)*

3. **Module S.3 (`random-variables-moments`) — Random Variables, Moments, MGFs & Inequalities** *(MA20104 Unit 2)*
   - `S.3.1`: Discrete, Continuous & Mixed Random Variables: PMF, PDF & CDF Jumps (`discrete-continuous-mixed-random-variables` → `RandomVariablesCdfLab`) *(Published; linked to `6.1.1`)*
   - `S.3.2`: Expectation, Moments, MGFs ($M_X(t)$), Quantiles & Chebyshev's Inequality (`expectation-moments-mgf-chebyshev` → `MomentsMgfChebyshevLab`) *(Published)*

4. **Module S.4 (`special-distributions-reliability`) — Special Distributions & System Reliability** *(MA20104 Unit 3)*
   - `S.4.1`: Special Discrete Laws: Uniform, Binomial, Geometric, Negative Binomial, Hypergeometric & Poisson (`special-discrete-distributions` → `GaltonBoardDiscreteLab`) *(Published)*
   - `S.4.2`: Special Continuous Laws: Uniform, Exponential, Gamma, Weibull, Pareto, Beta & Cauchy (`special-continuous-distributions` → `SpecialContinuousDistributionsLab`) *(Published; linked to `6.1.1`)*
   - `S.4.3`: The Normal Distribution, $Z$-Scores, 68–95–99.7 Rule & Q-Q Diagnostics (`normal-distribution-z-scores-qq-plots` → `NormalZScoreQQPlotLab`) *(Published; linked to `6.1.1`)*
   - `S.4.4`: Reliability Engineering: Survival, Hazard Rate, Series, Parallel & $k$-out-of-$n$ Systems (`system-reliability-series-parallel` → `SystemReliabilityLab`) *(Published)*

5. **Module S.5 (`functions-of-random-variables`) — Functions of a Random Variable** *(MA20104 Unit 4)*
   - `S.5.1`: Distribution of $Y = g(X)$: CDF Method, Monotone & Many-to-One Branch Transformations (`distribution-of-function-cdf-jacobian` → `FunctionOfRandomVariableLab`) *(Published; linked to `6.1.1`)*
   - `S.5.2`: The Probability Integral Transform & Generalized Inverse-CDF Simulation (`probability-integral-transform-simulation` → `ProbabilityIntegralTransformLab`) *(Published)*

6. **Module S.6 (`joint-distributions`) — Joint Distributions, Covariance & Bivariate Normal** *(MA20104 Unit 5)*
   - `S.6.1`: Joint PMF Tables, Non-Rectangular Joint PDFs & Marginal/Conditional Laws (`joint-pmf-pdf-nonrectangular-marginals` → `JointPMFPDFSupportLab`) *(Published; linked to `6.1.2`)*
   - `S.6.2`: Product Moments, Correlation, Total Expectation & Independence vs. Zero Covariance (`product-moments-correlation-independence` → `JointMomentsCovarianceLab`) *(Published; linked to `6.1.2`)*
   - `S.6.3`: The Bivariate Normal Distribution, Conditional Regression & Mahalanobis Ellipses (`bivariate-normal-distribution` → `BivariateNormalExplorerLab`) *(Published; linked to `6.1.2`)*

7. **Module S.7 (`transformations-sums-rvs`) — Transformations & Sums of Random Variables** *(MA20104 Unit 6)*
   - `S.7.1`: 2D Random-Vector Jacobian Transformations $(U, V) = g(X, Y)$ (`bivariate-jacobian-transformations` → `BivariateJacobianTransformLab`) *(Published)*
   - `S.7.2`: Distributions of Sums of Random Variables: Convolution & MGF Methods (`sums-of-random-variables-convolution-mgf` → `SumConvolutionMGFLab`) *(Published)*

8. **Module S.8 (`sampling-distributions-clt`) — Sampling Distributions & The Central Limit Theorem** *(MA20104 Unit 7)*
   - `S.8.1`: The Law of Large Numbers (LLN) & The Central Limit Theorem (CLT) (`law-of-large-numbers-central-limit-theorem` → `CentralLimitTheoremAnimatorLab`) *(Published)*
   - `S.8.2`: Normal Sampling Laws: $\bar{X} \perp S^2$, $(n-1)S^2/\sigma^2 \sim \chi^2_{n-1}$, Student's $t$, $\chi^2$ & Fisher's $F$ (`normal-sampling-distributions-t-chi2-f` → `SamplingDistributionsTChi2FLab`) *(Published)*

9. **Module S.9 (`estimation-confidence-intervals`) — Point Estimation & Confidence Intervals** *(MA20104 Unit 8)*
   - `S.9.1`: Point Estimation: Unbiasedness, Consistency, Method of Moments (MoM) vs. MLE & MSE (`point-estimation-unbiasedness-mom-mle` → `MaximumLikelihoodBiasVarianceLab`) *(Published)*
   - `S.9.2`: 1-Sample & 2-Sample Normal Confidence Intervals: Means ($\mu$, $\mu_1-\mu_2$) & Variances ($\sigma^2$, $\sigma_1^2/\sigma_2^2$) (`normal-confidence-intervals-means-variances` → `ConfidenceIntervalCoverageLab`) *(Published)*
   - `S.9.3`: 1-Sample & 2-Sample Confidence Intervals for Proportions (Wald vs. Wilson Score) (`proportion-confidence-intervals` → `ProportionConfidenceIntervalLab`) *(Published)*

10. **Module S.10 (`hypothesis-testing-anova`) — Hypothesis Testing, Categorical Tests & ANOVA** *(MA20104 Unit 9 + ANOVA)*
    - `S.10.1`: Hypothesis Testing, Critical Regions, Type I/II Errors, Power & Neyman–Pearson Lemma (`hypothesis-testing-power-neyman-pearson` → `HypothesisPowerOverlapLab`) *(Published)*
    - `S.10.2`: 1-Sample & 2-Sample Normal Mean Tests: $Z$, Student's $t$, Paired $t$ & Welch's $t$ (`normal-mean-tests-one-two-sample` → `TwoSamplePairedWelchLab`) *(Published)*
    - `S.10.3`: 1- & 2-Sample Variance Tests ($\chi^2$, $F$) & Proportion $Z$-Tests (`variance-and-proportion-hypothesis-tests` → `VarianceAndProportionTestsLab`) *(Published)*
    - `S.10.4`: Chi-Square Goodness-of-Fit, Contingency Tables & Simpson's Paradox (`chi-square-goodness-of-fit-contingency-simpson` → `ChiSquareContingencySimpsonLab`) *(Published)*
    - `S.10.5`: One-Way ANOVA: Between vs. Within Variance & Multiple Comparisons (`one-way-anova-f-test-variance-decomposition` → `AnovaBetweenWithinLab`) *(Published)*

11. **Module S.11 (`regression-bayesian-modeling`) — Regression, Regularization & Bayesian Modeling** *(Preserved Extension)*
    - `S.11.1`: Correlation ($r$), OLS Linear Regression, $R^2$ & Anscombe's Quartet (`correlation-ols-linear-regression` → `OLSRegressionAnscombeLab`) *(Published)*
    - `S.11.2`: Multiple Linear Regression (3D), Diagnostics & Ridge/Lasso Shrinkage (`multiple-regression-diagnostics-regularization` → `MultipleRegression3DRegularizationLab`) *(Published)*
    - `S.11.3`: Bayesian Conjugate Updating (Prior $\to$ Posterior) & Bootstrap Resampling (`bayesian-updating-bootstrap-mcmc` → `BayesianUpdatingAndBootstrapLab`) *(Published)*

## Volume S Formula Reference Sheets (5 Verified Sheets)
- `/formulas/statistics-descriptive-probability` (`S.1`–`S.3`)
- `/formulas/statistics-distributions-transforms` (`S.4`–`S.7`)
- `/formulas/statistics-sampling-estimation` (`S.8`–`S.9`)
- `/formulas/statistics-inference-anova` (`S.10`)
- `/formulas/statistics-regression-bayesian` (`S.11`)

> Historical 6-phase launch blueprint preserved in [`STATISTICS_PLAN.md`](./STATISTICS_PLAN.md).
