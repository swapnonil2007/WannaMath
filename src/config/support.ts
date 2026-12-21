export interface SupportTier {
  id: string;
  name: string;
  amount: string;
  cadence: string;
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

export interface SupportConfig {
  githubSponsorsUrl: string;
  githubRepoUrl: string;
  githubIssuesUrl: string;
  siteUrl: string;
  /**
   * Optional India UPI / Cards link (e.g., a Razorpay Payment Page URL).
   * Setting a non-empty string automatically enables a second payment panel
   * beside GitHub Sponsors on /donate with zero UI rewrites.
   */
  razorpayUrl: string;
  tiers: SupportTier[];
  patrons: SupportPatron[];
}

export const SUPPORT_CONFIG: SupportConfig = {
  githubSponsorsUrl: "https://github.com/sponsors/swapnonil2007",
  githubRepoUrl: "https://github.com/swapnonil2007/WannaMath",
  githubIssuesUrl: "https://github.com/swapnonil2007/WannaMath/issues",
  siteUrl: "https://wannamath.app",
  razorpayUrl: "",
  tiers: [
    {
      id: "notebook-margin",
      name: "Notebook Margin",
      amount: "$3",
      cadence: "One-time or Monthly",
      description: "Covers a week of domain and hosting upkeep.",
      accentVar: "var(--math-ink-x)",
    },
    {
      id: "chai-derivations",
      name: "Chai & Derivations",
      amount: "$10",
      cadence: "One-time or Monthly",
      description: "Fuels maintenance across 135 interactive 2D/3D labs.",
      accentVar: "var(--math-ink-y)",
    },
    {
      id: "new-lab-patron",
      name: "New Lab Patron",
      amount: "$25",
      cadence: "One-time or Monthly",
      description: "Helps fund a brand-new simulation or verified formula sheet.",
      accentVar: "var(--math-ink-z)",
    },
    {
      id: "custom-amount",
      name: "Custom Amount",
      amount: "Any",
      cadence: "One-time or Monthly",
      description: "Chip in whatever feels right on GitHub Sponsors.",
      accentVar: "var(--math-ink-grid)",
    },
  ],
  patrons: [],
};

export function hasRazorpaySupport(): boolean {
  return SUPPORT_CONFIG.razorpayUrl.trim().length > 0;
}
