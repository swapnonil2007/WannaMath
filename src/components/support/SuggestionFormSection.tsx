"use client";

import React, { useId, useRef, useState } from "react";
import { AlertCircle, Check, ExternalLink, Send } from "lucide-react";
import {
  SUGGESTION_CATEGORIES,
  SUPPORT_CONFIG,
  type SuggestionCategory,
} from "@/config/support";

type SubmitState = "idle" | "success" | "error";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateSuggestion(val: string): string | null {
  if (val.trim().length < 3) {
    return "Please write a brief suggestion (at least 3 characters).";
  }
  return null;
}

function validateEmail(val: string): string | null {
  const trimmed = val.trim();
  if (trimmed === "") {
    return null;
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return "Enter a valid email address like you@example.com, or leave it blank.";
  }
  return null;
}

export function SuggestionFormSection({ sourcePage }: { sourcePage: string }) {
  const headingId = useId();
  const suggestionId = useId();
  const suggestionHintId = useId();
  const suggestionErrorId = useId();
  const nameId = useId();
  const emailId = useId();
  const emailErrorId = useId();
  const contactId = useId();
  const honeypotId = useId();
  const statusId = useId();

  const suggestionRef = useRef<HTMLTextAreaElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);

  const [category, setCategory] = useState<SuggestionCategory>("General");
  const [suggestion, setSuggestion] = useState("");
  const [suggestionTouched, setSuggestionTouched] = useState(false);
  const [suggestionError, setSuggestionError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSuggestionChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const next = e.target.value;
    setSuggestion(next);
    setSuggestionTouched(true);
    if (suggestionError && validateSuggestion(next) === null) {
      setSuggestionError(null);
    }
    if (submitState !== "idle") {
      setSubmitState("idle");
      setStatusMessage("");
    }
  };

  const handleSuggestionBlur = () => {
    if (!suggestionTouched) return;
    setSuggestionError(validateSuggestion(suggestion));
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setEmail(next);
    setEmailTouched(true);
    if (emailError && validateEmail(next) === null) {
      setEmailError(null);
    }
  };

  const handleEmailBlur = () => {
    if (!emailTouched) return;
    setEmailError(validateEmail(email));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextSuggestionErr = validateSuggestion(suggestion);
    const nextEmailErr = validateEmail(email);

    setSuggestionTouched(true);
    setEmailTouched(true);
    setSuggestionError(nextSuggestionErr);
    setEmailError(nextEmailErr);

    if (nextSuggestionErr) {
      suggestionRef.current?.focus();
      return;
    }
    if (nextEmailErr) {
      emailRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    setSubmitState("idle");
    setStatusMessage("");

    try {
      const response = await fetch(SUPPORT_CONFIG.suggestionsEndpointUrl, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        redirect: "follow",
        body: JSON.stringify({
          page: sourcePage,
          category,
          suggestion: suggestion.trim(),
          name: name.trim(),
          email: email.trim(),
          contact: contact.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || (data && data.ok === false)) {
        throw new Error(
          data?.error ||
            "Could not send your suggestion right now. Please try again or open a GitHub issue."
        );
      }

      setCategory("General");
      setSuggestion("");
      setSuggestionTouched(false);
      setSuggestionError(null);
      setName("");
      setEmail("");
      setEmailTouched(false);
      setEmailError(null);
      setContact("");
      setWebsite("");

      setSubmitState("success");
      setStatusMessage(
        "Suggestion received — thank you! Your note has been added to the textbook notebook."
      );
    } catch (err) {
      setSubmitState("error");
      setStatusMessage(
        err instanceof Error
          ? err.message
          : "Could not send your suggestion right now. Please try again or open a GitHub issue."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="suggestions"
      aria-labelledby={headingId}
      className="below-fold-section scroll-mt-20 border border-[var(--border-strong)] bg-[var(--bg-panel)] p-6 sm:p-8 space-y-6"
    >
      <div className="border-b border-[var(--border-subtle)] pb-4 space-y-2">
        <span className="font-tabular-mono text-xs uppercase tracking-wider text-[var(--math-ink-x)] block">
          READER FEEDBACK · OPEN NOTEBOOK
        </span>
        <h2
          id={headingId}
          className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]"
        >
          Send a Suggestion
        </h2>
        <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
          Spot a typo, want a new interactive lab, or have an idea to make a
          derivation clearer? Drop a note below. Sharing your name, email, or
          handle is completely optional.
        </p>
      </div>

      <form
        aria-labelledby={headingId}
        method="POST"
        action={SUPPORT_CONFIG.suggestionsEndpointUrl}
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        {/* Silent honeypot field hidden from sighted users and assistive tech */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor={honeypotId}>Leave this field empty</label>
          <input
            id={honeypotId}
            type="text"
            name="website"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <fieldset className="space-y-2.5">
          <legend className="font-tabular-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            Topic Category
          </legend>
          <div className="flex flex-wrap gap-2">
            {SUGGESTION_CATEGORIES.map((option) => {
              const selected = category === option;
              return (
                <label
                  key={option}
                  className={`min-h-[44px] px-3.5 py-2 border inline-flex items-center gap-2 font-tabular-mono text-xs cursor-pointer transition-colors ${
                    selected
                      ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                      : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 hover:border-[var(--border-strong)] text-[var(--text-secondary)]"
                  }`}
                >
                  <input
                    type="radio"
                    name="category"
                    value={option}
                    checked={selected}
                    onChange={() => setCategory(option)}
                    className="accent-[var(--accent-color)] w-4 h-4 shrink-0 cursor-pointer"
                  />
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="space-y-1.5">
          <label
            htmlFor={suggestionId}
            className="block font-tabular-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-medium"
          >
            Your Suggestion{" "}
            <span className="text-[var(--math-ink-upper)] font-normal">
              (required)
            </span>
          </label>
          <p
            id={suggestionHintId}
            className="font-sans text-xs text-[var(--text-muted)]"
          >
            Mention the chapter, formula sheet, or topic if you are reporting a
            typo or suggesting a new visualization.
          </p>
          <textarea
            ref={suggestionRef}
            id={suggestionId}
            name="suggestion"
            value={suggestion}
            onChange={handleSuggestionChange}
            onBlur={handleSuggestionBlur}
            required
            minLength={3}
            maxLength={2000}
            rows={4}
            aria-invalid={suggestionError ? "true" : "false"}
            aria-describedby={
              suggestionError
                ? `${suggestionHintId} ${suggestionErrorId}`
                : suggestionHintId
            }
            placeholder="Write your idea, correction, or lab request here…"
            className={`w-full p-3 border bg-[var(--bg-canvas)] text-base font-sans text-[var(--text-primary)] placeholder:text-[var(--text-muted)] resize-y min-h-[112px] transition-colors ${
              suggestionError
                ? "border-[var(--math-ink-upper)]"
                : "border-[var(--border-strong)]"
            }`}
          />
          {suggestionError && (
            <p
              id={suggestionErrorId}
              className="font-sans text-xs text-[var(--math-ink-upper)] flex items-center gap-1.5 pt-0.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Error: {suggestionError}</span>
            </p>
          )}
        </div>

        <fieldset className="space-y-3 pt-1">
          <legend className="font-tabular-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
            Optional Details to Connect (All Optional)
          </legend>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor={nameId}
                className="block font-tabular-mono text-xs text-[var(--text-secondary)]"
              >
                Name (optional)
              </label>
              <input
                id={nameId}
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                maxLength={120}
                enterKeyHint="next"
                aria-invalid="false"
                placeholder="Your name"
                className="w-full min-h-[48px] px-3 py-2.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-base font-sans text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor={emailId}
                className="block font-tabular-mono text-xs text-[var(--text-secondary)]"
              >
                Email (optional)
              </label>
              <input
                ref={emailRef}
                id={emailId}
                type="email"
                name="email"
                value={email}
                onChange={handleEmailChange}
                onBlur={handleEmailBlur}
                autoComplete="email"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={160}
                enterKeyHint="next"
                aria-invalid={emailError ? "true" : "false"}
                aria-describedby={emailError ? emailErrorId : undefined}
                placeholder="you@example.com"
                className={`w-full min-h-[48px] px-3 py-2.5 border bg-[var(--bg-canvas)] text-base font-sans text-[var(--text-primary)] placeholder:text-[var(--text-muted)] ${
                  emailError
                    ? "border-[var(--math-ink-upper)]"
                    : "border-[var(--border-strong)]"
                }`}
              />
              {emailError && (
                <p
                  id={emailErrorId}
                  className="font-sans text-xs text-[var(--math-ink-upper)] flex items-center gap-1.5 pt-0.5"
                >
                  <AlertCircle
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Error: {emailError}</span>
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor={contactId}
                className="block font-tabular-mono text-xs text-[var(--text-secondary)]"
              >
                Social / GitHub Handle (optional)
              </label>
              <input
                id={contactId}
                type="text"
                name="contact"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                maxLength={160}
                enterKeyHint="done"
                aria-invalid="false"
                placeholder="@handle or LinkedIn URL"
                className="w-full min-h-[48px] px-3 py-2.5 border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-base font-sans text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="min-h-[46px] px-6 py-3 border border-[var(--border-strong)] bg-[#8D9FCE] text-[#1E1F22] hover:opacity-95 disabled:opacity-60 font-tabular-mono text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-opacity cursor-pointer disabled:cursor-wait"
          >
            <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isSubmitting ? "Sending…" : "Send Suggestion"}</span>
            {!isSubmitting && <span aria-hidden="true">→</span>}
          </button>

          <span className="font-tabular-mono text-[11px] text-[var(--text-muted)]">
            {suggestion.length}/2000 · Stored privately in the project sheet
          </span>
        </div>

        <div id={statusId} role="status" aria-live="polite">
          {submitState === "success" && (
            <div className="border border-[var(--math-ink-y)] bg-[var(--bg-canvas)] px-4 py-3 flex items-start gap-2.5 text-sm font-sans text-[var(--math-ink-y)]">
              <Check className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{statusMessage}</span>
            </div>
          )}
          {submitState === "error" && (
            <div className="border border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] px-4 py-3 space-y-2 text-sm font-sans text-[var(--math-ink-upper)]">
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="w-4 h-4 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{statusMessage}</span>
              </div>
              <a
                href={SUPPORT_CONFIG.githubIssuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-tabular-mono text-xs underline underline-offset-4 inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--math-ink-x)]"
              >
                <span>Open a GitHub Issue instead</span>
                <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </form>
    </section>
  );
}
