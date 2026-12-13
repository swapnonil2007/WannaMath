/**
 * Shared descriptive, sampling, and inferential math utilities for
 * Volume S (Interactive Statistics). Pure TypeScript, zero runtime deps.
 */

export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function sampleNormal(
  rng: () => number,
  mean = 0,
  stdDev = 1
): number {
  const u1 = Math.max(1e-12, rng());
  const u2 = rng();
  const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return mean + stdDev * z0;
}

export function sampleMean(xs: readonly number[]): number {
  if (xs.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < xs.length; i++) {
    sum += xs[i];
  }
  return sum / xs.length;
}

export function quantileSorted(sorted: readonly number[], q: number): number {
  if (sorted.length === 0) return 0;
  if (sorted.length === 1) return sorted[0];
  const clamped = Math.max(0, Math.min(1, q));
  const pos = clamped * (sorted.length - 1);
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  const frac = pos - lo;
  return sorted[lo] * (1 - frac) + sorted[hi] * frac;
}

export function sampleMedian(xs: readonly number[]): number {
  if (xs.length === 0) return 0;
  const sorted = [...xs].sort((a, b) => a - b);
  return quantileSorted(sorted, 0.5);
}

export function trimmedMean(xs: readonly number[], proportion = 0.1): number {
  if (xs.length === 0) return 0;
  const sorted = [...xs].sort((a, b) => a - b);
  const trimCount = Math.min(
    Math.floor((sorted.length - 1) / 2),
    Math.floor(sorted.length * Math.max(0, Math.min(0.45, proportion)))
  );
  const sliced = sorted.slice(trimCount, sorted.length - trimCount);
  return sampleMean(sliced);
}

export function sampleVariance(xs: readonly number[], ddof: 0 | 1 = 1): number {
  if (xs.length === 0) return 0;
  const denom = xs.length - ddof;
  if (denom <= 0) return 0;
  const mean = sampleMean(xs);
  let sumSq = 0;
  for (let i = 0; i < xs.length; i++) {
    const d = xs[i] - mean;
    sumSq += d * d;
  }
  return sumSq / denom;
}

export function sampleStdDev(xs: readonly number[], ddof: 0 | 1 = 1): number {
  return Math.sqrt(Math.max(0, sampleVariance(xs, ddof)));
}

export function sampleSkewness(xs: readonly number[]): number {
  if (xs.length < 3) return 0;
  const mean = sampleMean(xs);
  const sd = sampleStdDev(xs, 1);
  if (sd < 1e-12) return 0;
  const n = xs.length;
  let m3 = 0;
  for (let i = 0; i < n; i++) {
    m3 += ((xs[i] - mean) / sd) ** 3;
  }
  return (n / ((n - 1) * (n - 2))) * m3;
}

export function sampleExcessKurtosis(xs: readonly number[]): number {
  if (xs.length < 4) return 0;
  const mean = sampleMean(xs);
  const sd = sampleStdDev(xs, 1);
  if (sd < 1e-12) return 0;
  const n = xs.length;
  let m4 = 0;
  for (let i = 0; i < n; i++) {
    m4 += ((xs[i] - mean) / sd) ** 4;
  }
  const term1 = (n * (n + 1)) / ((n - 1) * (n - 2) * (n - 3));
  const term2 = (3 * (n - 1) * (n - 1)) / ((n - 2) * (n - 3));
  return term1 * m4 - term2;
}

export interface FiveNumberSummary {
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  iqr: number;
  lowerFence: number;
  upperFence: number;
  lowerWhisker: number;
  upperWhisker: number;
  outliers: number[];
  insidePoints: number[];
}

export function computeFiveNumberSummary(
  xs: readonly number[]
): FiveNumberSummary {
  if (xs.length === 0) {
    return {
      min: 0,
      q1: 0,
      median: 0,
      q3: 0,
      max: 0,
      iqr: 0,
      lowerFence: 0,
      upperFence: 0,
      lowerWhisker: 0,
      upperWhisker: 0,
      outliers: [],
      insidePoints: [],
    };
  }
  const sorted = [...xs].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[sorted.length - 1];
  const q1 = quantileSorted(sorted, 0.25);
  const median = quantileSorted(sorted, 0.5);
  const q3 = quantileSorted(sorted, 0.75);
  const iqr = Math.max(0, q3 - q1);
  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;
  const insidePoints = sorted.filter(
    (x) => x >= lowerFence && x <= upperFence
  );
  const outliers = sorted.filter((x) => x < lowerFence || x > upperFence);
  const lowerWhisker = insidePoints.length > 0 ? insidePoints[0] : min;
  const upperWhisker =
    insidePoints.length > 0 ? insidePoints[insidePoints.length - 1] : max;

  return {
    min,
    q1,
    median,
    q3,
    max,
    iqr,
    lowerFence,
    upperFence,
    lowerWhisker,
    upperWhisker,
    outliers,
    insidePoints,
  };
}

export function silvermanBandwidth(xs: readonly number[]): number {
  if (xs.length < 2) return 0.5;
  const sorted = [...xs].sort((a, b) => a - b);
  const iqr = quantileSorted(sorted, 0.75) - quantileSorted(sorted, 0.25);
  const sd = sampleStdDev(xs, 1);
  const scale = iqr > 1e-6 ? Math.min(sd, iqr / 1.34) : sd;
  const bw = 0.9 * Math.max(scale, 0.15) * xs.length ** -0.2;
  return Math.max(0.15, bw);
}

export function gaussianKernelDensity(
  xs: readonly number[],
  gridX: readonly number[],
  bandwidth: number
): number[] {
  if (xs.length === 0) return gridX.map(() => 0);
  const h = Math.max(0.05, bandwidth);
  const invNorm = 1 / (xs.length * h * Math.sqrt(2 * Math.PI));
  return gridX.map((gx) => {
    let sum = 0;
    for (let i = 0; i < xs.length; i++) {
      const z = (gx - xs[i]) / h;
      sum += Math.exp(-0.5 * z * z);
    }
    return sum * invNorm;
  });
}

export function estimateModeFromKde(
  xs: readonly number[],
  minVal: number,
  maxVal: number,
  bandwidth?: number
): number {
  if (xs.length === 0) return 0;
  const bw = bandwidth ?? silvermanBandwidth(xs);
  const steps = 160;
  const gridX = Array.from(
    { length: steps + 1 },
    (_, i) => minVal + (i / steps) * (maxVal - minVal)
  );
  const dens = gaussianKernelDensity(xs, gridX, bw);
  let bestIdx = 0;
  for (let i = 1; i < dens.length; i++) {
    if (dens[i] > dens[bestIdx]) bestIdx = i;
  }
  return gridX[bestIdx];
}

export interface HistogramBin {
  x0: number;
  x1: number;
  mid: number;
  count: number;
  relativeFreq: number;
  density: number;
  cumulativeFraction: number;
}

export function buildHistogramBins(
  xs: readonly number[],
  numBins: number,
  minVal: number,
  maxVal: number
): { bins: HistogramBin[]; binWidth: number } {
  const n = xs.length;
  const safeBins = Math.max(1, Math.round(numBins));
  const span = Math.max(1e-6, maxVal - minVal);
  const binWidth = span / safeBins;
  const counts = new Array<number>(safeBins).fill(0);

  for (let i = 0; i < n; i++) {
    const val = xs[i];
    if (val < minVal || val > maxVal) continue;
    let idx = Math.floor((val - minVal) / binWidth);
    if (idx >= safeBins) idx = safeBins - 1;
    if (idx < 0) idx = 0;
    counts[idx]++;
  }

  let running = 0;
  const bins: HistogramBin[] = counts.map((count, i) => {
    running += count;
    const x0 = minVal + i * binWidth;
    const x1 = x0 + binWidth;
    const relativeFreq = n > 0 ? count / n : 0;
    const density = n > 0 ? count / (n * binWidth) : 0;
    const cumulativeFraction = n > 0 ? running / n : 0;
    return {
      x0,
      x1,
      mid: 0.5 * (x0 + x1),
      count,
      relativeFreq,
      density,
      cumulativeFraction,
    };
  });

  return { bins, binWidth };
}

export function computeL1Loss(xs: readonly number[], center: number): number {
  let total = 0;
  for (let i = 0; i < xs.length; i++) {
    total += Math.abs(xs[i] - center);
  }
  return total;
}

export function computeL2Loss(xs: readonly number[], center: number): number {
  let total = 0;
  for (let i = 0; i < xs.length; i++) {
    const d = xs[i] - center;
    total += d * d;
  }
  return total;
}

/**
 * Exact log-factorial for non-negative integers via direct log-sum (fast and
 * exact up to any interactive n used in statistics labs without overflow).
 */
export function logFactorial(n: number): number {
  const k = Math.max(0, Math.floor(n));
  let acc = 0;
  for (let i = 2; i <= k; i++) {
    acc += Math.log(i);
  }
  return acc;
}

export function binomialCoeff(n: number, k: number): number {
  const nn = Math.floor(n);
  const kk = Math.floor(k);
  if (kk < 0 || kk > nn) return 0;
  if (kk === 0 || kk === nn) return 1;
  return Math.round(
    Math.exp(logFactorial(nn) - logFactorial(kk) - logFactorial(nn - kk))
  );
}

export function bernoulliPmf(k: number, p: number): number {
  const prob = Math.max(0, Math.min(1, p));
  if (k === 1) return prob;
  if (k === 0) return 1 - prob;
  return 0;
}

export function binomialPmf(k: number, n: number, p: number): number {
  const nn = Math.max(1, Math.floor(n));
  const kk = Math.floor(k);
  if (kk < 0 || kk > nn) return 0;
  const prob = Math.max(0, Math.min(1, p));
  if (prob === 0) return kk === 0 ? 1 : 0;
  if (prob === 1) return kk === nn ? 1 : 0;
  const logP =
    logFactorial(nn) -
    logFactorial(kk) -
    logFactorial(nn - kk) +
    kk * Math.log(prob) +
    (nn - kk) * Math.log(1 - prob);
  return Math.exp(logP);
}

/**
 * Geometric distribution: number of trials k >= 1 until the first success.
 * (Contrast with negativeBinomialPmf(k, r, p) which counts failures k >= 0 before the r-th success.)
 */
export function geometricPmf(k: number, p: number): number {
  const kk = Math.floor(k);
  if (kk < 1) return 0;
  const prob = Math.max(1e-6, Math.min(1, p));
  if (prob === 1) return kk === 1 ? 1 : 0;
  return Math.pow(1 - prob, kk - 1) * prob;
}

export function poissonPmf(k: number, lambda: number): number {
  const kk = Math.floor(k);
  if (kk < 0) return 0;
  const lam = Math.max(0, lambda);
  if (lam === 0) return kk === 0 ? 1 : 0;
  const logP = kk * Math.log(lam) - lam - logFactorial(kk);
  return Math.exp(logP);
}

/**
 * Discrete Uniform distribution on integers {a, a+1, ..., b}.
 */
export function discreteUniformPmf(k: number, a: number, b: number): number {
  const lo = Math.floor(Math.min(a, b));
  const hi = Math.floor(Math.max(a, b));
  const kk = Math.floor(k);
  if (kk < lo || kk > hi) return 0;
  return 1 / (hi - lo + 1);
}

/**
 * Negative Binomial distribution: number of failures k >= 0 before the r-th success.
 * Uses logGamma so both integer and positive non-integer r work without factorial overflow.
 * (Contrast with geometricPmf(k, p), which uses trials k >= 1 until the 1st success.)
 */
export function negativeBinomialPmf(
  k: number,
  r: number,
  p: number
): number {
  const kk = Math.floor(k);
  if (kk < 0 || !Number.isFinite(kk)) return 0;
  const rr = Math.max(1e-6, r);
  const prob = Math.max(0, Math.min(1, p));
  if (prob === 0) return 0;
  if (prob === 1) return kk === 0 ? 1 : 0;
  const logP =
    logGamma(kk + rr) -
    logGamma(kk + 1) -
    logGamma(rr) +
    rr * Math.log(prob) +
    kk * Math.log(1 - prob);
  return Math.exp(logP);
}

/**
 * Hypergeometric distribution: k successes in n draws without replacement
 * from population size N containing K successes.
 * Support: max(0, n + K - N) <= k <= min(n, K).
 */
export function hypergeometricPmf(
  k: number,
  N: number,
  K: number,
  n: number
): number {
  const popN = Math.max(1, Math.floor(N));
  const succK = Math.max(0, Math.min(popN, Math.floor(K)));
  const drawN = Math.max(0, Math.min(popN, Math.floor(n)));
  const kk = Math.floor(k);
  const kMin = Math.max(0, drawN + succK - popN);
  const kMax = Math.min(drawN, succK);
  if (kk < kMin || kk > kMax) return 0;
  const logChoose = (total: number, choose: number) =>
    logFactorial(total) - logFactorial(choose) - logFactorial(total - choose);
  const logP =
    logChoose(succK, kk) +
    logChoose(popN - succK, drawN - kk) -
    logChoose(popN, drawN);
  return Math.exp(logP);
}

/**
 * Exact Hypergeometric variance with N <= 1 guard (returns 0 when N <= 1).
 */
export function hypergeometricVariance(
  N: number,
  K: number,
  n: number
): number {
  const popN = Math.max(1, Math.floor(N));
  if (popN <= 1) return 0;
  const succK = Math.max(0, Math.min(popN, Math.floor(K)));
  const drawN = Math.max(0, Math.min(popN, Math.floor(n)));
  const p = succK / popN;
  const fpc = (popN - drawN) / (popN - 1);
  return drawN * p * (1 - p) * fpc;
}

/**
 * Exact intersection area of two circles of radii r1, r2 with center distance d.
 */
export function circleIntersectionArea(
  r1: number,
  r2: number,
  d: number
): number {
  if (r1 <= 0 || r2 <= 0) return 0;
  if (d >= r1 + r2) return 0;
  if (d <= Math.abs(r1 - r2)) {
    const rMin = Math.min(r1, r2);
    return Math.PI * rMin * rMin;
  }
  const d2 = d * d;
  const r1Sq = r1 * r1;
  const r2Sq = r2 * r2;
  const alpha = Math.max(
    -1,
    Math.min(1, (d2 + r1Sq - r2Sq) / (2 * d * r1))
  );
  const beta = Math.max(
    -1,
    Math.min(1, (d2 + r2Sq - r1Sq) / (2 * d * r2))
  );
  const part1 = r1Sq * Math.acos(alpha);
  const part2 = r2Sq * Math.acos(beta);
  const part3 =
    0.5 *
    Math.sqrt(
      Math.max(0, (-d + r1 + r2) * (d + r1 - r2) * (d - r1 + r2) * (d + r1 + r2))
    );
  return part1 + part2 - part3;
}

/**
 * Solve center separation distance d such that two circles of radii r1, r2
 * achieve target intersection area.
 */
export function solveCircleSeparationForArea(
  r1: number,
  r2: number,
  targetArea: number
): number {
  const minR = Math.min(r1, r2);
  const maxOverlap = Math.PI * minR * minR;
  if (targetArea <= 1e-9) return r1 + r2 + 0.04;
  if (targetArea >= maxOverlap - 1e-9) return Math.abs(r1 - r2);

  let lo = Math.abs(r1 - r2);
  let hi = r1 + r2;
  for (let i = 0; i < 42; i++) {
    const mid = 0.5 * (lo + hi);
    const area = circleIntersectionArea(r1, r2, mid);
    if (area > targetArea) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return 0.5 * (lo + hi);
}

// ============================================================================
// Continuous Distributions (Normal, Student's t, Chi-Square, Fisher's F)
// ============================================================================

const LANCZOS_COEFFS = [
  0.99999999999980993,
  676.5203681218851,
  -1259.1392167224028,
  771.32342877765313,
  -176.61502916214059,
  12.507343278686905,
  -0.13857109526572012,
  9.9843695780195716e-6,
  1.5056327351493116e-7,
];

export function logGamma(z: number): number {
  if (z < 0.5) {
    return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * z)) - logGamma(1 - z);
  }
  const shifted = z - 1;
  let x = LANCZOS_COEFFS[0];
  for (let i = 1; i < LANCZOS_COEFFS.length; i++) {
    x += LANCZOS_COEFFS[i] / (shifted + i);
  }
  const t = shifted + 7.5;
  return (
    0.5 * Math.log(2 * Math.PI) +
    (shifted + 0.5) * Math.log(t) -
    t +
    Math.log(x)
  );
}

export function erfApprox(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) *
      t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

export function normalPdf(x: number, mean = 0, stdDev = 1): number {
  const s = Math.max(1e-6, stdDev);
  const z = (x - mean) / s;
  return Math.exp(-0.5 * z * z) / (s * Math.sqrt(2 * Math.PI));
}

export function normalCdf(x: number, mean = 0, stdDev = 1): number {
  const s = Math.max(1e-6, stdDev);
  return 0.5 * (1 + erfApprox((x - mean) / (s * Math.SQRT2)));
}

/**
 * Peter Acklam's inverse standard normal CDF approximation (error < 1.15e-9).
 */
export function normalInvCdf(p: number): number {
  const prob = Math.max(1e-12, Math.min(1 - 1e-12, p));
  const a = [
    -3.969683028665376e1,
    2.209460984245205e2,
    -2.759285104469687e2,
    1.38357751867269e2,
    -3.066479806614716e1,
    2.506628277459239,
  ];
  const b = [
    -5.447609879822406e1,
    1.615858368580409e2,
    -1.556989798598866e2,
    6.680131188771972e1,
    -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3,
    -3.223964580411365e-1,
    -2.400758277161838,
    -2.549732539343734,
    4.374664141464968,
    2.938163982698783,
  ];
  const d = [
    7.784695709041462e-3,
    3.224671290700398e-1,
    2.445134137142996,
    3.754408661907416,
  ];
  const pLow = 0.02425;
  const pHigh = 1 - pLow;

  if (prob < pLow) {
    const q = Math.sqrt(-2 * Math.log(prob));
    return (
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  if (prob > pHigh) {
    const q = Math.sqrt(-2 * Math.log(1 - prob));
    return -(
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1)
    );
  }
  const q = prob - 0.5;
  const r = q * q;
  return (
    ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
    (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1)
  );
}

export function studentTPdf(t: number, nu: number): number {
  const df = Math.max(1, nu);
  const logCoeff =
    logGamma((df + 1) / 2) - logGamma(df / 2) - 0.5 * Math.log(df * Math.PI);
  const logKernel = -((df + 1) / 2) * Math.log(1 + (t * t) / df);
  return Math.exp(logCoeff + logKernel);
}

export function chiSquarePdf(x: number, k: number): number {
  const df = Math.max(1, k);
  if (x <= 0) return df === 2 ? 0.5 : 0;
  const half = df / 2;
  const logP =
    (half - 1) * Math.log(x) - x / 2 - half * Math.LN2 - logGamma(half);
  return Math.exp(logP);
}

export function fisherFPdf(x: number, d1: number, d2: number): number {
  const n1 = Math.max(1, d1);
  const n2 = Math.max(1, d2);
  if (x <= 0) return n1 === 2 ? 1 : 0;
  const h1 = n1 / 2;
  const h2 = n2 / 2;
  const logBeta = logGamma(h1) + logGamma(h2) - logGamma(h1 + h2);
  const logP =
    h1 * Math.log(n1 / n2) +
    (h1 - 1) * Math.log(x) -
    (h1 + h2) * Math.log(1 + (n1 / n2) * x) -
    logBeta;
  return Math.exp(logP);
}

function betacf(a: number, b: number, x: number): number {
  const MAXIT = 200;
  const EPS = 3e-12;
  const FPMIN = 1e-30;
  const qab = a + b;
  const qap = a + 1;
  const qam = a - 1;
  let c = 1;
  let d = 1 - (qab * x) / qap;
  if (Math.abs(d) < FPMIN) d = FPMIN;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= MAXIT; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((qam + m2) * (a + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    h *= d * c;
    aa = (-(a + m) * (qab + m) * x) / ((a + m2) * (qap + m2));
    d = 1 + aa * d;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = 1 + aa / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < EPS) break;
  }
  return h;
}

/**
 * Exact regularized incomplete beta function I_x(a, b).
 */
export function regularizedIncompleteBeta(
  x: number,
  a: number,
  b: number
): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(
    logGamma(a + b) -
      logGamma(a) -
      logGamma(b) +
      a * Math.log(x) +
      b * Math.log(1 - x)
  );
  if (x < (a + 1) / (a + b + 2)) {
    return (bt * betacf(a, b, x)) / a;
  }
  return 1 - (bt * betacf(b, a, 1 - x)) / b;
}

export function studentTCdf(t: number, nu: number): number {
  const df = Math.max(1, nu);
  const x = df / (df + t * t);
  const ib = 0.5 * regularizedIncompleteBeta(x, df / 2, 0.5);
  return t >= 0 ? 1 - ib : ib;
}

export function studentTInvCdf(p: number, nu: number): number {
  const prob = Math.max(1e-7, Math.min(1 - 1e-7, p));
  if (Math.abs(prob - 0.5) < 1e-12) return 0;
  const sign = prob < 0.5 ? -1 : 1;
  const target = prob < 0.5 ? 1 - prob : prob;
  let lo = 0;
  let hi = 40;
  while (studentTCdf(hi, nu) < target && hi < 1e4) {
    hi *= 2;
  }
  for (let i = 0; i < 48; i++) {
    const mid = 0.5 * (lo + hi);
    if (studentTCdf(mid, nu) < target) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return sign * 0.5 * (lo + hi);
}

/**
 * Upper-tail p-value P(F_{d1, d2} >= f) using regularized incomplete beta.
 */
export function fisherFPValue(f: number, d1: number, d2: number): number {
  if (f <= 0) return 1;
  const x = d2 / (d2 + d1 * f);
  return Math.max(0, Math.min(1, regularizedIncompleteBeta(x, d2 / 2, d1 / 2)));
}

/**
 * Upper-tail regularized incomplete gamma Q(a, x) -> P(Chi2_k >= chi2).
 */
export function regularizedGammaQ(a: number, x: number): number {
  if (x <= 0) return 1;
  const gln = logGamma(a);
  if (x < a + 1) {
    let ap = a;
    let sum = 1 / a;
    let del = sum;
    for (let n = 1; n <= 200; n++) {
      ap += 1;
      del *= x / ap;
      sum += del;
      if (Math.abs(del) < Math.abs(sum) * 3e-12) break;
    }
    const pVal = sum * Math.exp(-x + a * Math.log(x) - gln);
    return Math.max(0, Math.min(1, 1 - pVal));
  }
  const FPMIN = 1e-30;
  let b = x + 1 - a;
  let c = 1 / FPMIN;
  let d = 1 / b;
  let h = d;
  for (let i = 1; i <= 200; i++) {
    const an = -i * (i - a);
    b += 2;
    d = an * d + b;
    if (Math.abs(d) < FPMIN) d = FPMIN;
    c = b + an / c;
    if (Math.abs(c) < FPMIN) c = FPMIN;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 3e-12) break;
  }
  return Math.max(0, Math.min(1, Math.exp(-x + a * Math.log(x) - gln) * h));
}

export function chiSquarePValue(chi2: number, df: number): number {
  if (chi2 <= 0) return 1;
  return regularizedGammaQ(Math.max(0.5, df / 2), chi2 / 2);
}

/**
 * Beta(alpha, beta) probability density on (0, 1).
 */
export function betaPdf(x: number, alpha: number, beta: number): number {
  const a = Math.max(0.05, alpha);
  const b = Math.max(0.05, beta);
  if (x <= 0 || x >= 1) {
    if (x === 0 && a === 1) return b;
    if (x === 1 && b === 1) return a;
    return 0;
  }
  const logBeta = logGamma(a) + logGamma(b) - logGamma(a + b);
  return Math.exp((a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) - logBeta);
}

/**
 * Inverse CDF (quantile) of Beta(alpha, beta) on (0, 1) via bisection.
 */
export function betaInvCdf(p: number, alpha: number, beta: number): number {
  const prob = Math.max(1e-7, Math.min(1 - 1e-7, p));
  const a = Math.max(0.05, alpha);
  const b = Math.max(0.05, beta);
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 48; i++) {
    const mid = 0.5 * (lo + hi);
    if (regularizedIncompleteBeta(mid, a, b) < prob) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return 0.5 * (lo + hi);
}

// ============================================================================
// Additional Continuous Laws, Reliability & Exact Quantile Inversions
// ============================================================================

/**
 * Gamma(alpha, beta) PDF in shape-rate parameterization (alpha > 0, rate beta > 0).
 */
export function gammaPdf(x: number, alpha: number, beta: number): number {
  const a = Math.max(1e-6, alpha);
  const b = Math.max(1e-6, beta);
  if (x < 0) return 0;
  if (x === 0) return a === 1 ? b : 0;
  const logP =
    a * Math.log(b) - logGamma(a) + (a - 1) * Math.log(x) - b * x;
  return Math.exp(logP);
}

/**
 * Gamma(alpha, beta) CDF in shape-rate parameterization (alpha > 0, rate beta > 0).
 */
export function gammaCdf(x: number, alpha: number, beta: number): number {
  if (x <= 0) return 0;
  const a = Math.max(1e-6, alpha);
  const b = Math.max(1e-6, beta);
  return Math.max(0, Math.min(1, 1 - regularizedGammaQ(a, b * x)));
}

/**
 * Weibull(k, lambda) PDF with shape k > 0 and scale lambda > 0.
 * Handles x <= 0 safely when k < 1.
 */
export function weibullPdf(x: number, k: number, lambda: number): number {
  const shape = Math.max(1e-6, k);
  const scale = Math.max(1e-6, lambda);
  if (x < 0) return 0;
  if (x === 0) return shape === 1 ? 1 / scale : 0;
  const u = x / scale;
  return (shape / scale) * Math.pow(u, shape - 1) * Math.exp(-Math.pow(u, shape));
}

/**
 * Weibull(k, lambda) CDF with shape k > 0 and scale lambda > 0.
 */
export function weibullCdf(x: number, k: number, lambda: number): number {
  const shape = Math.max(1e-6, k);
  const scale = Math.max(1e-6, lambda);
  if (x <= 0) return 0;
  return 1 - Math.exp(-Math.pow(x / scale, shape));
}

/**
 * Pareto(alpha, xm) PDF on [xm, infinity) with tail index alpha > 0 and scale xm > 0.
 */
export function paretoPdf(x: number, alpha: number, xm: number): number {
  const a = Math.max(1e-6, alpha);
  const scale = Math.max(1e-6, xm);
  if (x < scale) return 0;
  return Math.exp(Math.log(a) + a * Math.log(scale) - (a + 1) * Math.log(x));
}

/**
 * Pareto(alpha, xm) CDF on [xm, infinity).
 */
export function paretoCdf(x: number, alpha: number, xm: number): number {
  const a = Math.max(1e-6, alpha);
  const scale = Math.max(1e-6, xm);
  if (x < scale) return 0;
  return 1 - Math.pow(scale / x, a);
}

/**
 * Cauchy(x0, gamma) PDF with location x0 and scale gamma > 0.
 */
export function cauchyPdf(x: number, x0 = 0, gamma = 1): number {
  const g = Math.max(1e-6, gamma);
  const z = (x - x0) / g;
  return 1 / (Math.PI * g * (1 + z * z));
}

/**
 * Cauchy(x0, gamma) CDF.
 */
export function cauchyCdf(x: number, x0 = 0, gamma = 1): number {
  const g = Math.max(1e-6, gamma);
  return 0.5 + Math.atan((x - x0) / g) / Math.PI;
}

/**
 * Cauchy(x0, gamma) inverse CDF (quantile function).
 */
export function cauchyInvCdf(p: number, x0 = 0, gamma = 1): number {
  const prob = Math.max(1e-7, Math.min(1 - 1e-7, p));
  const g = Math.max(1e-6, gamma);
  return x0 + g * Math.tan(Math.PI * (prob - 0.5));
}

/**
 * Chi-Square(df) CDF = P(Chi2_df <= x).
 */
export function chiSquareCdf(x: number, df: number): number {
  if (x <= 0) return 0;
  return 1 - chiSquarePValue(x, df);
}

/**
 * Chi-Square(df) inverse CDF via dynamic upper-bound expansion and 48-step bisection.
 */
export function chiSquareInvCdf(p: number, df: number): number {
  const prob = Math.max(1e-7, Math.min(1 - 1e-7, p));
  const k = Math.max(1, df);
  let lo = 0;
  let hi = Math.max(20, k + 10 * Math.sqrt(2 * k));
  while (chiSquareCdf(hi, k) < prob && hi < 1e6) {
    hi *= 2;
  }
  for (let i = 0; i < 48; i++) {
    const mid = 0.5 * (lo + hi);
    if (chiSquareCdf(mid, k) < prob) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return 0.5 * (lo + hi);
}

/**
 * Fisher's F(d1, d2) CDF = P(F_{d1, d2} <= x).
 */
export function fisherFCdf(x: number, d1: number, d2: number): number {
  if (x <= 0) return 0;
  return 1 - fisherFPValue(x, d1, d2);
}

/**
 * Fisher's F(d1, d2) inverse CDF via dynamic upper-bound expansion and 54-step bisection.
 */
export function fisherFInvCdf(p: number, d1: number, d2: number): number {
  const prob = Math.max(1e-7, Math.min(1 - 1e-7, p));
  const n1 = Math.max(1, d1);
  const n2 = Math.max(1, d2);
  let lo = 0;
  let hi = 40;
  while (fisherFCdf(hi, n1, n2) < prob && hi < 1e8) {
    hi *= 2;
  }
  for (let i = 0; i < 54; i++) {
    const mid = 0.5 * (lo + hi);
    if (fisherFCdf(mid, n1, n2) < prob) {
      lo = mid;
    } else {
      hi = mid;
    }
  }
  return 0.5 * (lo + hi);
}

/**
 * Sample Gamma(alpha, beta) (shape alpha > 0, rate beta > 0) using
 * Marsaglia-Tsang (2000) for alpha >= 1 and Ahrens-Dieter U^(1/alpha) scaling for alpha < 1.
 */
export function sampleGammaMarsaglia(
  rng: () => number,
  alpha: number,
  beta = 1
): number {
  const a = Math.max(1e-6, alpha);
  const b = Math.max(1e-6, beta);
  if (a < 1) {
    const u = Math.max(1e-12, rng());
    return (sampleGammaMarsaglia(rng, a + 1, 1) * Math.pow(u, 1 / a)) / b;
  }
  const d = a - 1 / 3;
  const c = 1 / Math.sqrt(9 * d);
  for (let iter = 0; iter < 1000; iter++) {
    let x = 0;
    let v = 0;
    do {
      x = sampleNormal(rng, 0, 1);
      v = 1 + c * x;
    } while (v <= 0);
    v = v * v * v;
    const u = Math.max(1e-12, rng());
    const x2 = x * x;
    if (u < 1 - 0.0331 * x2 * x2) {
      return (d * v) / b;
    }
    if (Math.log(u) < 0.5 * x2 + d * (1 - v + Math.log(v))) {
      return (d * v) / b;
    }
  }
  return a / b;
}
