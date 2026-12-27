/**
 * Utilities for cleaning inline LaTeX delimiters (`$...$`, `$$...$$`) into
 * readable Unicode plain text for `<title>`, `<meta>`, JSON-LD, and `llms.txt`.
 */

const LATEX_COMMAND_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\\varepsilon/g, "ε"],
  [/\\epsilon/g, "ε"],
  [/\\alpha/g, "α"],
  [/\\beta/g, "β"],
  [/\\gamma/g, "γ"],
  [/\\Gamma/g, "Γ"],
  [/\\delta/g, "δ"],
  [/\\Delta/g, "Δ"],
  [/\\theta/g, "θ"],
  [/\\Theta/g, "Θ"],
  [/\\lambda/g, "λ"],
  [/\\Lambda/g, "Λ"],
  [/\\kappa/g, "κ"],
  [/\\zeta/g, "ζ"],
  [/\\mu/g, "μ"],
  [/\\nu/g, "ν"],
  [/\\pi/g, "π"],
  [/\\rho/g, "ρ"],
  [/\\sigma/g, "σ"],
  [/\\Sigma/g, "Σ"],
  [/\\tau/g, "τ"],
  [/\\varphi/g, "φ"],
  [/\\Phi/g, "Φ"],
  [/\\phi/g, "φ"],
  [/\\chi/g, "χ"],
  [/\\psi/g, "ψ"],
  [/\\omega/g, "ω"],
  [/\\Omega/g, "Ω"],
  [/\\infty/g, "∞"],
  [/\\nabla/g, "∇"],
  [/\\partial/g, "∂"],
  [/\\oiint/g, "∯"],
  [/\\iiint/g, "∭"],
  [/\\iint/g, "∬"],
  [/\\oint/g, "∮"],
  [/\\int/g, "∫"],
  [/\\sum/g, "Σ"],
  [/\\prod/g, "Π"],
  [/\\neq/g, "≠"],
  [/\\le(?![a-zA-Z])/g, "≤"],
  [/\\ge(?![a-zA-Z])/g, "≥"],
  [/\\approx/g, "≈"],
  [/\\equiv/g, "≡"],
  [/\\sim(?![a-zA-Z])/g, "~"],
  [/\\xrightarrow\{([^}]*)\}/g, "→"],
  [/\\leftrightarrow/g, "↔"],
  [/\\mapsto/g, "↦"],
  [/\\to(?![a-zA-Z])/g, "→"],
  [/\\rightarrow/g, "→"],
  [/\\implies/g, "⇒"],
  [/\\iff/g, "⇔"],
  [/\\cdots/g, "…"],
  [/\\dots/g, "…"],
  [/\\circ(?![a-zA-Z])/g, "∘"],
  [/\\times/g, "×"],
  [/\\cdot/g, "·"],
  [/\\pm/g, "±"],
  [/\\mp/g, "∓"],
  [/\\in(?![a-zA-Z])/g, "∈"],
  [/\\notin/g, "∉"],
  [/\\subset/g, "⊂"],
  [/\\cup/g, "∪"],
  [/\\cap/g, "∩"],
  [/\\langle/g, "⟨"],
  [/\\rangle/g, "⟩"],
  [/\\perp/g, "⊥"],
  [/\\mid(?![a-zA-Z])/g, "|"],
  [/\\\|/g, "‖"],
  [/\\%/g, "%"],
  [/\\text\{([^}]*)\}/g, "$1"],
  [/\\operatorname\{([^}]*)\}/g, "$1"],
  [/\\mathrm\{([^}]*)\}/g, "$1"],
  [/\\mathbf\{([^}]*)\}/g, "$1"],
  [/\\boldsymbol\{([^}]*)\}/g, "$1"],
  [/\\mathcal\{([^}]*)\}/g, "$1"],
  [/\\mathbb\{([^}]*)\}/g, "$1"],
  [/\\hat\{([^}]*)\}/g, "$1\u0302"],
  [/\\bar\{([^}]*)\}/g, "$1\u0304"],
  [/\\overline\{([^}]*)\}/g, "$1\u0304"],
  [/\\dot\{([^}]*)\}/g, "$1\u0307"],
  [/\\ddot\{([^}]*)\}/g, "$1\u0308"],
  [/\\vec\{([^}]*)\}/g, "$1"],
  [/\\sqrt\{([^}]*)\}/g, "√($1)"],
  [/\\tfrac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)"],
  [/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)"],
  [/\\binom\{([^}]*)\}\{([^}]*)\}/g, "C($1,$2)"],
  [/\\(sin|cos|tan|sec|csc|cot|arcsin|arccos|arctan|sinh|cosh|tanh|ln|log|exp|lim|det|dim|min|max|inf|sup)(?![a-zA-Z])/g, "$1"],
  [/\\(?:quad|qquad|left|right|big|Big|bigg|Bigg)\b/g, " "],
  [/\\[,;!]/g, " "],
];

const SUPERSCRIPT_CHAR_MAP: Record<string, string> = {
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
  "+": "⁺",
  "-": "⁻",
  "=": "⁼",
  "(": "⁽",
  ")": "⁾",
  n: "ⁿ",
  T: "ᵀ",
};

const SUBSCRIPT_CHAR_MAP: Record<string, string> = {
  "0": "₀",
  "1": "₁",
  "2": "₂",
  "3": "₃",
  "4": "₄",
  "5": "₅",
  "6": "₆",
  "7": "₇",
  "8": "₈",
  "9": "₉",
  "+": "₊",
  "-": "₋",
  "=": "₌",
  "(": "₍",
  ")": "₎",
  n: "ₙ",
  i: "ᵢ",
  j: "ⱼ",
  k: "ₖ",
  x: "ₓ",
  X: "ₓ",
};

function toMappedScript(raw: string, map: Record<string, string>): string | null {
  const cleaned = raw.replace(/\s+/g, "");
  if (!cleaned) return null;
  let out = "";
  for (const ch of cleaned) {
    const mapped = map[ch];
    if (!mapped) return null;
    out += mapped;
  }
  return out;
}

export function stripMathDelimiters(text: string): string {
  if (!text || (!text.includes("$") && !text.includes("\\"))) {
    return text;
  }

  let out = text.replace(/\\\$/g, "__ESCAPED_DOLLAR__");
  out = out.replace(/\$\$([\s\S]*?)\$\$|\$([^$]*?)\$/g, (_full, block, inline) => {
    let expr: string = block ?? inline ?? "";
    expr = expr.replace(/\\\{/g, "__LBRACE__").replace(/\\\}/g, "__RBRACE__");
    for (const [pattern, replacement] of LATEX_COMMAND_REPLACEMENTS) {
      expr = expr.replace(pattern, replacement);
    }
    expr = expr.replace(/\^\{([^{}]+)\}|\^([0-9nT])(?![0-9a-zA-Z])/g, (full, braced, single) => {
      const converted = toMappedScript(braced ?? single, SUPERSCRIPT_CHAR_MAP);
      return converted ?? full;
    });
    expr = expr.replace(/_\{([^{}]+)\}|_([0-9nijkxX])(?![0-9a-zA-Z])/g, (full, braced, single) => {
      const converted = toMappedScript(braced ?? single, SUBSCRIPT_CHAR_MAP);
      return converted ?? full;
    });
    expr = expr.replace(/[{}]/g, "");
    expr = expr.replace(/__LBRACE__/g, "{").replace(/__RBRACE__/g, "}");
    return expr.replace(/\s+/g, " ").trim();
  });

  return out.replace(/__ESCAPED_DOLLAR__/g, "$").replace(/\s+/g, " ").trim();
}
