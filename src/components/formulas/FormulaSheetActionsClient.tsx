"use client";

import { useEffect } from "react";
import { Printer } from "lucide-react";

const COPY_RESET_MS = 2000;
const buttonTimers = new WeakMap<HTMLElement, number>();
let lastAnnouncement = "";

function legacyCopyText(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = document.createElement("textarea");
  field.value = text;
  field.setAttribute("readonly", "");
  field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus?.({ preventScroll: true });
  }
}

function reportCopyResult(button: HTMLElement, ok: boolean): void {
  const tip = button.nextElementSibling;
  const prevTimer = buttonTimers.get(button);
  if (prevTimer !== undefined) {
    window.clearTimeout(prevTimer);
  }
  button.removeAttribute("data-copied");
  button.removeAttribute("data-failed");

  let message = ok ? "Copied LaTeX" : "Copy failed";
  if (message === lastAnnouncement) {
    message += "\u00A0";
  }
  lastAnnouncement = message;

  if (tip) {
    tip.textContent = "";
  }
  void button.offsetWidth;
  button.setAttribute(ok ? "data-copied" : "data-failed", "");

  if (tip) {
    requestAnimationFrame(() => {
      tip.textContent = message;
    });
  }

  const timer = window.setTimeout(() => {
    button.removeAttribute("data-copied");
    button.removeAttribute("data-failed");
    if (tip) {
      tip.textContent = "";
    }
    buttonTimers.delete(button);
  }, COPY_RESET_MS);
  buttonTimers.set(button, timer);
}

async function handleCopyLatex(button: HTMLElement, target: Element): Promise<void> {
  const raw =
    target.getAttribute("value") ??
    (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
      ? target.value
      : target.textContent ?? "");
  const text = raw.trim();
  if (!text) return;

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else if (!legacyCopyText(text)) {
      throw new Error("Clipboard unavailable");
    }
    reportCopyResult(button, true);
  } catch {
    if (legacyCopyText(text)) {
      reportCopyResult(button, true);
    } else {
      reportCopyResult(button, false);
    }
  }
}

/**
 * Single page-level delegator for declarative Copy LaTeX buttons.
 * Uses native Invoker Commands (`command="--copy-latex"`) when supported,
 * with a clean click-delegation fallback when `CommandEvent` is unavailable.
 */
export function FormulaLatexCopyController() {
  useEffect(() => {
    const supportsCommandEvent = "CommandEvent" in window;

    if (supportsCommandEvent) {
      const onCommand = (event: Event) => {
        const cmdEvent = event as Event & {
          command?: string;
          source?: Element | null;
        };
        if (
          cmdEvent.command === "--copy-latex" &&
          cmdEvent.source instanceof HTMLElement &&
          cmdEvent.target instanceof Element
        ) {
          void handleCopyLatex(cmdEvent.source, cmdEvent.target);
        }
      };
      document.addEventListener("command", onCommand, true);
      return () => {
        document.removeEventListener("command", onCommand, true);
      };
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented) return;
      const el = event.target as Element | null;
      const button = el?.closest('button[command="--copy-latex"]');
      if (!(button instanceof HTMLElement)) return;
      const targetId = button.getAttribute("commandfor");
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (target) {
        void handleCopyLatex(button, target);
      }
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}

interface FormulaPrintButtonProps {
  sheetTitle: string;
}

export function FormulaPrintButton({ sheetTitle }: FormulaPrintButtonProps) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      aria-label={`Print or save ${sheetTitle} formula sheet as PDF`}
      className="print-hide inline-flex items-center gap-2 px-3.5 py-2 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-xs font-tabular-mono font-medium text-[var(--text-primary)] transition-colors cursor-pointer shrink-0"
    >
      <Printer
        className="w-3.5 h-3.5 shrink-0 text-[var(--math-ink-x)]"
        aria-hidden="true"
      />
      <span>Print / Save PDF</span>
    </button>
  );
}
