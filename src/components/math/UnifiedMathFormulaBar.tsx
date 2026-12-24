"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { AlertCircle, Check, HelpCircle, Sparkles } from "lucide-react";
import { KaTeXMath } from "@/components/math/KaTeXMath";
import { getAdaptiveAccentInk } from "@/lib/accentInk";
import { compileMathExpression } from "@/lib/mathParser";

export interface MathFormulaField {
  id: string;
  label: string;
  shortLabel?: string;
  value: string;
  onChange: (newValidExpression: string) => void;
  allowedVars: string[];
  prefixLatex?: string;
  placeholder?: string;
  accentHex?: string;
  quickTokens?: { label: string; insert: string }[];
}

export interface UnifiedMathFormulaBarProps {
  fields: MathFormulaField[];
  assembledLatex?: string;
  assembledLabel?: string;
  initialActiveId?: string;
  headerActionSlot?: React.ReactNode;
  compact?: boolean;
}

function getSmartQuickTokens(allowedVars: string[]): { label: string; insert: string }[] {
  const tokens: { label: string; insert: string }[] = [];
  for (const v of allowedVars.slice(0, 3)) {
    const supLabel =
      v === "x"
        ? "x²"
        : v === "y"
        ? "y²"
        : v === "z"
        ? "z²"
        : v === "t"
        ? "t²"
        : v === "r"
        ? "r²"
        : v === "u"
        ? "u²"
        : v === "v"
        ? "v²"
        : v === "rho"
        ? "ρ"
        : v === "theta"
        ? "θ"
        : v === "phi"
        ? "φ"
        : v;
    const insertVal =
      v === "theta" || v === "phi" || v === "rho" ? v : `${v}^2`;
    tokens.push({ label: supLabel, insert: insertVal });
  }
  tokens.push(
    { label: "√()", insert: "sqrt()" },
    { label: "sin()", insert: "sin()" },
    { label: "cos()", insert: "cos()" },
    { label: "exp()", insert: "exp()" },
    { label: "π", insert: "pi" }
  );
  return tokens;
}

/**
 * Unified Single-Box Multi-Field Math Formula Bar.
 * Replaces 2–9 stacked input widgets with one row of field selector tabs,
 * one typing box, one compact symbol strip, and the live assembled KaTeX
 * equation side-by-side in ~120px height.
 */
export function UnifiedMathFormulaBar({
  fields,
  assembledLatex,
  assembledLabel = "Assembled Equation",
  initialActiveId,
  headerActionSlot,
  compact = false,
}: UnifiedMathFormulaBarProps) {
  const baseId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastPropsRef = useRef<Record<string, string>>({});

  const [activeId, setActiveId] = useState<string>(
    initialActiveId ?? fields[0]?.id ?? ""
  );
  const [drafts, setDrafts] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((f) => [f.id, f.value]))
  );
  const [touchedInvalid, setTouchedInvalid] = useState<Record<string, boolean>>({});
  const [showHelp, setShowHelp] = useState<boolean>(false);

  // Sync active tab when dynamic field lists change (e.g., Type I <-> Type II or Coordinate system switch)
  const fieldSignature = fields.map((f) => `${f.id}:${f.value}`).join("\u0001");
  useEffect(() => {
    setActiveId((prev) =>
      fields.some((f) => f.id === prev) ? prev : (initialActiveId ?? fields[0]?.id ?? "")
    );

    setDrafts((prevDrafts) => {
      let changed = false;
      const next = { ...prevDrafts };
      for (const f of fields) {
        const prevProp = lastPropsRef.current[f.id];
        if (prevProp !== f.value || !(f.id in next)) {
          next[f.id] = f.value;
          changed = true;
        }
        lastPropsRef.current[f.id] = f.value;
      }
      return changed ? next : prevDrafts;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fieldSignature, initialActiveId]);

  const activeField =
    fields.find((f) => f.id === activeId) ?? fields[0];

  const activeDraft = activeField
    ? drafts[activeField.id] ?? activeField.value
    : "";

  const compiledActive = useMemo(() => {
    if (!activeField) {
      return { raw: "", tex: "", valid: true, evaluate: () => 0 };
    }
    return compileMathExpression(activeDraft, activeField.allowedVars);
  }, [activeDraft, activeField]);

  const showError = Boolean(
    activeField && touchedInvalid[activeField.id] && !compiledActive.valid
  );

  if (!activeField) return null;

  const inputId = `${baseId}-input`;
  const helpId = `${baseId}-help`;
  const errorId = `${baseId}-error`;
  const accentHex = activeField.accentHex ?? "#8D9FCE";
  const accentInk = getAdaptiveAccentInk(accentHex);

  const tokensToDisplay =
    activeField.quickTokens ?? getSmartQuickTokens(activeField.allowedVars);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextText = e.target.value;
    const fId = activeField.id;
    setDrafts((prev) => ({ ...prev, [fId]: nextText }));

    const check = compileMathExpression(nextText, activeField.allowedVars);
    if (check.valid) {
      setTouchedInvalid((prev) => ({ ...prev, [fId]: false }));
      lastPropsRef.current[fId] = nextText;
      activeField.onChange(nextText);
    }
  };

  const handleCommit = () => {
    const fId = activeField.id;
    if (compiledActive.valid) {
      setTouchedInvalid((prev) => ({ ...prev, [fId]: false }));
      lastPropsRef.current[fId] = activeDraft;
      activeField.onChange(activeDraft);
    } else {
      setTouchedInvalid((prev) => ({ ...prev, [fId]: true }));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleCommit();
    }
  };

  const handleInsertToken = (tokenStr: string) => {
    const fId = activeField.id;
    const el = inputRef.current;
    if (!el) {
      const next = activeDraft + tokenStr;
      setDrafts((prev) => ({ ...prev, [fId]: next }));
      const check = compileMathExpression(next, activeField.allowedVars);
      if (check.valid) {
        lastPropsRef.current[fId] = next;
        activeField.onChange(next);
      }
      return;
    }

    const start = el.selectionStart ?? activeDraft.length;
    const end = el.selectionEnd ?? activeDraft.length;
    const next =
      activeDraft.slice(0, start) + tokenStr + activeDraft.slice(end);
    setDrafts((prev) => ({ ...prev, [fId]: next }));

    const check = compileMathExpression(next, activeField.allowedVars);
    if (check.valid) {
      setTouchedInvalid((prev) => ({ ...prev, [fId]: false }));
      lastPropsRef.current[fId] = next;
      activeField.onChange(next);
    }

    requestAnimationFrame(() => {
      el.focus();
      const cursorOffset = tokenStr.endsWith("()")
        ? start + tokenStr.length - 1
        : start + tokenStr.length;
      el.setSelectionRange(cursorOffset, cursorOffset);
    });
  };

  return (
    <div
      className={`border border-[var(--border-subtle)] bg-[var(--bg-canvas)] ${
        compact ? "p-2.5 space-y-2" : "p-3 space-y-2.5"
      }`}
    >
      {/* Row 1: Field Selector Tabs + Optional Header Slot */}
      <div className="flex flex-wrap items-center justify-between gap-2 min-w-0">
        <div
          role="group"
          aria-label="Select which part of the formula to edit"
          className="flex flex-wrap items-center gap-1.5 max-w-full min-w-0"
        >
          {fields.map((field) => {
            const isActive = field.id === activeField.id;
            const fieldDraft = drafts[field.id] ?? field.value;
            const hasErr =
              touchedInvalid[field.id] &&
              !compileMathExpression(fieldDraft, field.allowedVars).valid;
            const fAccent = field.accentHex ?? "#8D9FCE";
            const compactVal =
              fieldDraft.length > 14
                ? `${fieldDraft.slice(0, 12)}…`
                : fieldDraft;

            return (
              <button
                key={field.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveId(field.id);
                  requestAnimationFrame(() => inputRef.current?.focus());
                }}
                className={`px-2 py-1 text-xs font-sans border transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? "border-[var(--border-strong)] bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
                style={
                  isActive
                    ? { boxShadow: `inset 0 -2px 0 ${fAccent}` }
                    : undefined
                }
              >
                <span
                  className="w-2 h-2 shrink-0 inline-block"
                  style={{
                    backgroundColor: hasErr ? "#B95869" : fAccent,
                  }}
                  aria-hidden="true"
                />
                <span>{field.shortLabel ?? field.label}</span>
                {fields.length > 1 && (
                  <code className="text-[10px] font-tabular-mono text-[var(--text-muted)] border-l border-[var(--border-subtle)] pl-1.5 hidden sm:inline">
                    {compactVal}
                  </code>
                )}
              </button>
            );
          })}
        </div>

        {headerActionSlot && (
          <div className="flex flex-wrap items-center gap-1.5">
            {headerActionSlot}
          </div>
        )}
      </div>

      {/* Row 2: Left = Single Input + Slim Symbol Strip, Right = Assembled Live KaTeX */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-stretch min-w-0">
        <div
          className={`${
            assembledLatex ? "lg:col-span-7" : "lg:col-span-12"
          } min-w-0 space-y-1.5`}
        >
          {/* Active Label + Syntax Help Toggle */}
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor={inputId}
              className="text-xs font-sans font-medium text-[var(--text-primary)] flex items-center gap-1.5"
            >
              <Sparkles
                className="w-3 h-3 shrink-0"
                style={{ color: accentInk }}
                aria-hidden="true"
              />
              <span>Editing: {activeField.label}</span>
            </label>

            <button
              type="button"
              onClick={() => setShowHelp((v) => !v)}
              aria-expanded={showHelp}
              aria-controls={helpId}
              className="inline-flex items-center gap-1 text-[11px] font-tabular-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <HelpCircle className="w-3 h-3" aria-hidden="true" />
              <span>{showHelp ? "Hide syntax" : "Syntax help"}</span>
            </button>
          </div>

          {showHelp && (
            <p
              id={helpId}
              className="px-2.5 py-1.5 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-[11px] font-sans text-[var(--text-secondary)]"
            >
              Allowed variables:{" "}
              <code className="font-tabular-mono text-[var(--text-primary)]">
                {activeField.allowedVars.length > 0
                  ? activeField.allowedVars.join(", ")
                  : "numbers / pi / e only"}
              </code>{" "}
              • Operations:{" "}
              <code className="font-tabular-mono">
                + - * / ^ sqrt() sin() cos() exp() ln() abs()
              </code>
            </p>
          )}

          {/* Single Typing Box */}
          <div className="flex items-stretch gap-1.5">
            {activeField.prefixLatex && (
              <div className="px-2.5 py-1 border border-[var(--border-subtle)] bg-[var(--bg-panel)] text-xs flex items-center shrink-0 text-[var(--text-secondary)]">
                <KaTeXMath math={activeField.prefixLatex} />
              </div>
            )}

            <input
              ref={inputRef}
              id={inputId}
              type="text"
              value={activeDraft}
              onChange={handleInputChange}
              onBlur={handleCommit}
              onKeyDown={handleKeyDown}
              placeholder={activeField.placeholder}
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-invalid={showError ? "true" : "false"}
              aria-describedby={
                showError && showHelp
                  ? `${helpId} ${errorId}`
                  : showError
                  ? errorId
                  : showHelp
                  ? helpId
                  : undefined
              }
              className={`flex-1 min-w-0 w-full px-2.5 py-1 text-sm font-tabular-mono bg-[var(--bg-panel)] text-[var(--text-primary)] border focus:outline-none transition-colors ${
                showError
                  ? "border-[var(--math-ink-upper)]"
                  : "border-[var(--border-strong)] focus:border-[var(--math-ink-x)]"
              }`}
            />

            <button
              type="button"
              onClick={handleCommit}
              className="px-2.5 py-1 border border-[var(--border-strong)] bg-[var(--bg-panel-elevated)] hover:bg-[var(--bg-panel)] text-xs font-tabular-mono font-medium text-[var(--text-primary)] flex items-center gap-1 shrink-0 cursor-pointer"
              title="Apply formula"
            >
              <Check
                className="w-3.5 h-3.5"
                style={{
                  color: compiledActive.valid
                    ? "var(--math-ink-y)"
                    : "var(--math-ink-upper)",
                }}
                aria-hidden="true"
              />
              <span>Plot</span>
            </button>
          </div>

          {/* Slim Quick Symbol Strip */}
          <div
            role="group"
            aria-label="Quick insert math symbols"
            className="flex flex-wrap items-center gap-1"
          >
            {tokensToDisplay.map((tok) => (
              <button
                key={tok.label}
                type="button"
                onClick={() => handleInsertToken(tok.insert)}
                className="px-2 py-0.5 text-[11px] font-tabular-mono border border-[var(--border-subtle)] bg-[var(--bg-panel)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
              >
                {tok.label}
              </button>
            ))}
          </div>

          {showError && (
            <div
              id={errorId}
              className="flex items-start gap-1.5 text-xs text-[var(--math-ink-lower)] font-tabular-mono pt-0.5"
            >
              <AlertCircle
                className="w-3.5 h-3.5 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{compiledActive.error}</span>
            </div>
          )}
        </div>

        {/* Assembled Live KaTeX Preview beside the single typing box */}
        {assembledLatex && (
          <div className="lg:col-span-5 min-w-0 border border-[var(--border-subtle)] bg-[var(--bg-panel)] px-3 py-2 flex flex-col justify-center gap-1 overflow-x-auto">
            <span className="text-[10px] font-tabular-mono uppercase tracking-wider text-[var(--text-muted)]">
              {assembledLabel}
            </span>
            <div className="text-sm text-[var(--text-primary)] min-w-0">
              <KaTeXMath math={assembledLatex} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
