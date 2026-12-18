import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { BRAND_DISPLAY_NAME, BRAND_TAGLINE } from "@/lib/seo/siteConfig";

const katexMainBold = readFileSync(
  path.join(process.cwd(), "node_modules/katex/dist/fonts/KaTeX_Main-Bold.ttf")
);

const katexSansRegular = readFileSync(
  path.join(
    process.cwd(),
    "node_modules/katex/dist/fonts/KaTeX_SansSerif-Regular.ttf"
  )
);

export const BUTTERFLY_SWATCHES = [
  "#8D9FCE",
  "#FBEAA4",
  "#B95869",
  "#96B898",
  "#D35323",
  "#D5658B",
  "#029091",
  "#AAA36D",
];

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export function toOgSafeText(input: string, maxLength?: number): string {
  const replaced = input
    .replace(/\u0304/g, "")
    .replace(/\u0302/g, "")
    .replace(/²/g, "^2")
    .replace(/³/g, "^3")
    .replace(/⁻¹/g, "^-1")
    .replace(/ⁿ/g, "^n")
    .replace(/ᵀ/g, "^T")
    .replace(/₀/g, "0")
    .replace(/₁/g, "1")
    .replace(/₂/g, "2")
    .replace(/₃/g, "3")
    .replace(/ₙ/g, "n")
    .replace(/₋/g, "-")
    .replace(/ℝ/g, "R")
    .replace(/ℂ/g, "C")
    .replace(/∇/g, "del ")
    .replace(/∬|∭|∮|∯|∫/g, "")
    .replace(/⊥/g, "perp")
    .replace(/‖/g, "||")
    .replace(/→|⇒/g, "->")
    .replace(/⇔/g, "<->")
    .replace(/χ/g, "chi")
    .replace(/μ/g, "mu")
    .replace(/σ/g, "sigma")
    .replace(/ρ/g, "rho")
    .replace(/φ/g, "phi")
    .replace(/θ/g, "theta")
    .replace(/λ/g, "lambda")
    .replace(/ε/g, "epsilon")
    .replace(/δ/g, "delta")
    .replace(/ω/g, "omega")
    .replace(/π/g, "pi")
    .replace(/α/g, "alpha")
    .replace(/β/g, "beta")
    .replace(/Γ/g, "Gamma")
    .replace(/Σ/g, "Sigma")
    .replace(/û/g, "u")
    .replace(/[^\x20-\x7E—–•·±×÷≤≥≠≈°'""…]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (!maxLength || replaced.length <= maxLength) {
    return replaced;
  }
  return `${replaced.slice(0, maxLength - 3).trimEnd()}...`;
}

export interface OgCardSpec {
  eyebrow: string;
  title: string;
  subtitle: string;
  accentHex?: string;
  chips: Array<{ label: string; color: string }>;
}

export function renderWannaMathOgCard({
  eyebrow,
  title,
  subtitle,
  accentHex = "#8D9FCE",
  chips,
}: OgCardSpec) {
  const safeEyebrow = toOgSafeText(eyebrow, 72);
  const safeTitle = toOgSafeText(title, 78);
  const safeSubtitle = toOgSafeText(subtitle, 155);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#1E1F22",
          color: "#FFFBE4",
          padding: 48,
          fontFamily: "KaTeX Sans",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            backgroundColor: "#25272C",
            border: "2px solid #6C707C",
          }}
        >
          {/* Top 8-Swatch Palette Strip */}
          <div style={{ display: "flex", width: "100%", height: 10 }}>
            {BUTTERFLY_SWATCHES.map((hex) => (
              <div
                key={hex}
                style={{
                  display: "flex",
                  flex: 1,
                  height: 10,
                  backgroundColor: hex,
                }}
              />
            ))}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              flex: 1,
              padding: "40px 52px",
            }}
          >
            {/* Brand Lockup + Section Eyebrow */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#1E1F22",
                    border: "2px solid #6C707C",
                  }}
                >
                  <svg
                    width={44}
                    height={44}
                    viewBox="0 0 64 64"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M32 13C30 9 26 10 25 18L21 46C20 54 16 55 14 51"
                      stroke={accentHex}
                      strokeWidth="4.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M50 13C48 9 44 10 43 18L39 46C38 54 34 55 32 51"
                      stroke={accentHex}
                      strokeWidth="4.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <div
                    style={{
                      display: "flex",
                      fontFamily: "KaTeX Serif",
                      fontSize: 36,
                      fontWeight: 700,
                      lineHeight: 1.05,
                      color: "#FFFBE4",
                    }}
                  >
                    {BRAND_DISPLAY_NAME}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      fontFamily: "KaTeX Sans",
                      fontSize: 18,
                      color: "#CCC8B8",
                    }}
                  >
                    {BRAND_TAGLINE}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "8px 16px",
                  backgroundColor: "#1E1F22",
                  border: `1px solid ${accentHex}`,
                  fontFamily: "KaTeX Sans",
                  fontSize: 16,
                  color: accentHex,
                }}
              >
                {safeEyebrow}
              </div>
            </div>

            {/* Headline & Subtitle */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div
                style={{
                  display: "flex",
                  fontFamily: "KaTeX Serif",
                  fontSize: safeTitle.length > 48 ? 38 : 44,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: "#FFFBE4",
                }}
              >
                {safeTitle}
              </div>
              <div
                style={{
                  display: "flex",
                  fontFamily: "KaTeX Sans",
                  fontSize: 21,
                  lineHeight: 1.38,
                  color: "#CCC8B8",
                }}
              >
                {safeSubtitle}
              </div>
            </div>

            {/* Coverage Chips */}
            <div style={{ display: "flex", gap: 14 }}>
              {chips.slice(0, 4).map((chip) => (
                <div
                  key={chip.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "9px 16px",
                    backgroundColor: "#1E1F22",
                    border: "1px solid #383B43",
                    fontFamily: "KaTeX Sans",
                    fontSize: 17,
                    color: "#FFFBE4",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      width: 10,
                      height: 10,
                      backgroundColor: chip.color,
                    }}
                  />
                  <div style={{ display: "flex" }}>
                    {toOgSafeText(chip.label, 32)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
      fonts: [
        {
          name: "KaTeX Serif",
          data: katexMainBold,
          style: "normal",
          weight: 700,
        },
        {
          name: "KaTeX Sans",
          data: katexSansRegular,
          style: "normal",
          weight: 400,
        },
      ],
    }
  );
}
