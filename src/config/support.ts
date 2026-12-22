export interface SupportPillar {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  accentVar: string;
}

export interface SupportPatron {
  name: string;
  handle?: string;
  url?: string;
  note?: string;
  date?: string;
}

export const SUGGESTION_CATEGORIES = [
  "New Lab Idea",
  "Typo or Bug",
  "Formula Sheet",
  "General",
] as const;

export type SuggestionCategory = (typeof SUGGESTION_CATEGORIES)[number];

export interface SupportConfig {
  githubSponsorsUrl: string;
  githubRepoUrl: string;
  githubIssuesUrl: string;
  siteUrl: string;
  /**
   * Google Apps Script Web App endpoint that appends reader suggestions
   * directly into the Wanna Math Google Sheet.
   */
  suggestionsEndpointUrl: string;
  razorpayPresetsInr: readonly number[];
  razorpayDefaultInr: number;
  razorpayMinInr: number;
  razorpayMaxInr: number;
  razorpayCreateOrderPath: string;
  razorpayVerifyPaymentPath: string;
  pillars: SupportPillar[];
  patrons: SupportPatron[];
}

export const SUPPORT_CONFIG: SupportConfig = {
  githubSponsorsUrl: "https://github.com/sponsors/swapnonil2007",
  githubRepoUrl: "https://github.com/swapnonil2007/WannaMath",
  githubIssuesUrl: "https://github.com/swapnonil2007/WannaMath/issues",
  siteUrl: "https://wannamath.app",
  suggestionsEndpointUrl:
    "https://script.google.com/macros/s/AKfycbwMRl3jt35JFwXngZ7kfvbDr1Mrnbntm8pwSO4HXu_Bwu78-cEBLGiy3SDrYIovep1k/exec",
  razorpayPresetsInr: [50, 100, 250, 500],
  razorpayDefaultInr: 100,
  razorpayMinInr: 10,
  razorpayMaxInr: 500000,
  razorpayCreateOrderPath: "/api/create-order",
  razorpayVerifyPaymentPath: "/api/verify-payment",
  pillars: [
    {
      id: "domain-upkeep",
      index: "01",
      eyebrow: "INFRASTRUCTURE",
      title: "Domain & Fast Delivery",
      description:
        "Helps keep wannamath.app online, fast worldwide, and completely free of ads or trackers.",
      accentVar: "var(--math-ink-x)",
    },
    {
      id: "coffee-derivations",
      index: "02",
      eyebrow: "MAINTENANCE",
      title: "Coffee & Derivations",
      description:
        "Fuels late-night debugging, math checks, and upkeep across 135 interactive 2D/3D labs.",
      accentVar: "var(--math-ink-y)",
    },
    {
      id: "new-labs-sheets",
      index: "03",
      eyebrow: "EXPANSION",
      title: "New Labs & Sheets",
      description:
        "Supports writing fresh visual simulations, step-by-step proofs, and verified formula sheets.",
      accentVar: "var(--math-ink-z)",
    },
    {
      id: "open-access",
      index: "04",
      eyebrow: "OPEN SOURCE",
      title: "Open Access Forever",
      description:
        "Keeps every volume MIT-licensed and open to any student with a browser—any amount helps.",
      accentVar: "var(--math-ink-grid)",
    },
  ],
  patrons: [],
};
