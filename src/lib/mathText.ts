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
  [/\\mu/g, "μ"],
  [/\\nu/g, "ν"],
  [/\\pi/g, "π"],
  [/\\rho/g, "ρ"],
  [/\\sigma/g, "σ"],
  [/\\Sigma/g, "Σ"],
  [/\\tau/g, "τ"],
  [/\\varphi/g, "φ"],
  [/\\phi/g, "φ"],
  [/\\chi/g, "χ"],
  [/\\psi/g, "ψ"],
  [/\\omega/g, "ω"],
  [/\\Omega/g, "Ω"],
  [/\\infty/g, "∞"],
  [/\\nabla/g, "∇"],
  [/\\partial/g, "∂"],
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
  [/\\to(?![a-zA-Z])/g, "→"],
  [/\\rightarrow/g, "→"],
  [/\\implies/g, "⇒"],
  [/\\iff/g, "⇔"],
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
  [/\\|(?:\s*)/g, "‖"],
  [/\\text\{([^}]*)\}/g, "$1"],
  [/\\operatorname\{([^}]*)\}/g, "$1"],
  [/\\mathbf\{([^}]*)\}/g, "$1"],
  [/\\boldsymbol\{([^}]*)\}/g, "$1"],
  [/\\mathcal\{([^}]*)\}/g, "$1"],
  [/\\mathbb\{([^}]*)\}/g, "$1"],
  [/\\hat\{([^}]*)\}/g, "$1̂"],
  [/\\bar\{([^}]*)\}/g, "$1̄"],
  [/\\vec\{([^}]*)\}/g, "$1"],
  [/\\sqrt\{([^}]*)\}/g, "√($1)"],
  [/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)"],
  [/\\binom\{([^}]*)\}\{([^}]*)\}/g, "C($1,$2)"],
  [/\\(?:,|;|!|quad|qquad|left|right)\b/g, " "],
];

export function stripMathDelimiters(text: string): string {
  if (!text || (!text.includes("$") && !text.includes("\\"))) {
    return text;
  }

  let out = text.replace(/\\\$/g, "__ESCAPED_DOLLAR__");
  out = out.replace(/\$\$([\s\S]*?)\$\$|\$([^$]*?)\$/g, (_full, block, inline) => {
    let expr: string = block ?? inline ?? "";
    for (const [pattern, replacement] of LATEX_COMMAND_REPLACEMENTS) {
      expr = expr.replace(pattern, replacement);
    }
    expr = expr.replace(/[{}]/g, "");
    return expr.replace(/\s+/g, " ").trim();
  });

  return out.replace(/__ESCAPED_DOLLAR__/g, "$").replace(/\s+/g, " ").trim();
}
