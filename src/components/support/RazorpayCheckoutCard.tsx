"use client";

import React, { useId, useRef, useState } from "react";
import { AlertCircle, Check, IndianRupee } from "lucide-react";
import { SUPPORT_CONFIG } from "@/config/support";

interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayFailedEvent {
  error?: {
    code?: string;
    description?: string;
    reason?: string;
  };
}

interface RazorpayCheckoutOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  theme?: {
    color?: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
  handler: (response: RazorpaySuccessResponse) => void | Promise<void>;
}

interface RazorpayInstance {
  open: () => void;
  on: (
    event: "payment.failed",
    handler: (response: RazorpayFailedEvent) => void
  ) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayCheckoutOptions) => RazorpayInstance;
  }
}

type CheckoutPhase =
  | "idle"
  | "creating"
  | "checkout"
  | "verifying"
  | "success"
  | "cancelled"
  | "error";

const RAZORPAY_SCRIPT_SRC = "https://checkout.razorpay.com/v1/checkout.js";
let scriptPromise: Promise<void> | null = null;

function loadRazorpayCheckoutScript(): Promise<void> {
  if (typeof window === "undefined") {
    return Promise.reject(
      new Error("Razorpay Checkout can only open in the browser.")
    );
  }
  if (window.Razorpay) {
    return Promise.resolve();
  }
  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${RAZORPAY_SCRIPT_SRC}"]`
    );

    const onLoad = () => {
      if (window.Razorpay) {
        resolve();
      } else {
        scriptPromise = null;
        reject(new Error("Razorpay Checkout failed to initialize."));
      }
    };

    const onError = () => {
      scriptPromise = null;
      reject(
        new Error(
          "Could not load Razorpay Checkout. Check your connection or ad blocker and try again."
        )
      );
    };

    if (existing) {
      existing.addEventListener("load", onLoad, { once: true });
      existing.addEventListener("error", onError, { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = RAZORPAY_SCRIPT_SRC;
    script.async = true;
    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener("error", onError, { once: true });
    document.body.appendChild(script);
  });

  return scriptPromise;
}

function parseAndValidateInr(raw: string): {
  rupees: number | null;
  error: string | null;
} {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) {
    return {
      rupees: null,
      error: `Enter a whole amount between ₹${SUPPORT_CONFIG.razorpayMinInr} and ₹5,00,000.`,
    };
  }
  const value = Number.parseInt(trimmed, 10);
  if (
    !Number.isSafeInteger(value) ||
    value < SUPPORT_CONFIG.razorpayMinInr ||
    value > SUPPORT_CONFIG.razorpayMaxInr
  ) {
    return {
      rupees: null,
      error: `Enter a whole amount between ₹${SUPPORT_CONFIG.razorpayMinInr} and ₹5,00,000.`,
    };
  }
  return { rupees: value, error: null };
}

export function RazorpayCheckoutCard() {
  const headingId = useId();
  const amountId = useId();
  const amountHintId = useId();
  const amountErrorId = useId();
  const statusId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [amountInput, setAmountInput] = useState(
    String(SUPPORT_CONFIG.razorpayDefaultInr)
  );
  const [touched, setTouched] = useState(false);
  const [amountError, setAmountError] = useState<string | null>(null);
  const [phase, setPhase] = useState<CheckoutPhase>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [verifiedPaymentId, setVerifiedPaymentId] = useState<string | null>(
    null
  );

  const isBusy =
    phase === "creating" || phase === "checkout" || phase === "verifying";

  const parsedPreview = parseAndValidateInr(amountInput);
  const displayAmount = parsedPreview.rupees;

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/[^\d]/g, "");
    setAmountInput(digitsOnly);
    setTouched(true);
    if (amountError && parseAndValidateInr(digitsOnly).error === null) {
      setAmountError(null);
    }
    if (phase === "cancelled" || phase === "error" || phase === "success") {
      setPhase("idle");
      setStatusMessage("");
      setVerifiedPaymentId(null);
    }
  };

  const handleAmountBlur = () => {
    if (!touched) return;
    setAmountError(parseAndValidateInr(amountInput).error);
  };

  const handlePresetClick = (preset: number) => {
    setAmountInput(String(preset));
    setTouched(true);
    setAmountError(null);
    if (phase === "cancelled" || phase === "error" || phase === "success") {
      setPhase("idle");
      setStatusMessage("");
      setVerifiedPaymentId(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { rupees, error } = parseAndValidateInr(amountInput);
    setTouched(true);
    setAmountError(error);

    if (error || rupees === null) {
      inputRef.current?.focus();
      return;
    }

    const amountPaise = rupees * 100;
    setPhase("creating");
    setStatusMessage("");
    setVerifiedPaymentId(null);

    try {
      const [, orderResponse] = await Promise.all([
        loadRazorpayCheckoutScript(),
        fetch(SUPPORT_CONFIG.razorpayCreateOrderPath, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: amountPaise,
            currency: "INR",
          }),
        }),
      ]);

      const orderData = (await orderResponse.json().catch(() => null)) as {
        order_id?: string;
        amount?: number;
        currency?: string;
        key_id?: string;
        error?: string;
      } | null;

      if (!orderResponse.ok || !orderData?.order_id) {
        throw new Error(
          orderData?.error ||
            "Unable to create a Razorpay order right now. Please try again."
        );
      }

      const publicKey =
        orderData.key_id || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "";
      if (!publicKey) {
        throw new Error("Razorpay public key is unavailable.");
      }

      if (!window.Razorpay) {
        throw new Error("Razorpay Checkout failed to initialize.");
      }

      let settled = false;

      const rzp = new window.Razorpay({
        key: publicKey,
        amount: orderData.amount ?? amountPaise,
        currency: orderData.currency ?? "INR",
        name: "Wanna Math",
        description: "Voluntary Reader Support",
        order_id: orderData.order_id,
        theme: { color: "#029091" },
        modal: {
          ondismiss: () => {
            if (settled) return;
            setPhase("cancelled");
            setStatusMessage("Checkout closed — no payment was charged.");
          },
        },
        handler: async (response: RazorpaySuccessResponse) => {
          settled = true;
          setPhase("verifying");
          setStatusMessage("Verifying payment signature…");

          try {
            const verifyResponse = await fetch(
              SUPPORT_CONFIG.razorpayVerifyPaymentPath,
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              }
            );

            const verifyData = (await verifyResponse
              .json()
              .catch(() => null)) as {
              verified?: boolean;
              payment_id?: string;
              error?: string;
            } | null;

            if (verifyResponse.ok && verifyData?.verified === true) {
              setPhase("success");
              setVerifiedPaymentId(
                verifyData.payment_id ?? response.razorpay_payment_id
              );
              setStatusMessage(
                "Thank you for supporting Wanna Math! Your contribution was verified."
              );
            } else {
              setPhase("error");
              setStatusMessage(
                verifyData?.error ||
                  "We could not verify the payment signature. Please check your receipt or reach out before retrying."
              );
            }
          } catch {
            setPhase("error");
            setStatusMessage(
              "Network error while verifying payment signature. Please check your receipt before retrying."
            );
          }
        },
      });

      rzp.on("payment.failed", (event: RazorpayFailedEvent) => {
        settled = true;
        setPhase("error");
        setStatusMessage(
          event.error?.description ||
            "Payment failed. No amount was confirmed."
        );
      });

      setPhase("checkout");
      rzp.open();
    } catch (err) {
      setPhase("error");
      setStatusMessage(
        err instanceof Error
          ? err.message
          : "Could not start Razorpay checkout right now. Please try again."
      );
    }
  };

  const buttonLabel =
    phase === "creating"
      ? "Opening Checkout…"
      : phase === "checkout"
        ? "Waiting for Checkout…"
        : phase === "verifying"
          ? "Verifying Payment…"
          : displayAmount !== null
            ? `Support ₹${displayAmount} via Razorpay`
            : "Support via Razorpay";

  return (
    <article
      aria-labelledby={headingId}
      className="border border-[var(--border-strong)] border-l-4 border-l-[var(--math-ink-x)] bg-[var(--bg-panel)] p-6 sm:p-8 flex flex-col justify-between gap-6"
    >
      <div className="space-y-3">
        <span className="font-tabular-mono text-[11px] uppercase tracking-wider text-[var(--math-ink-z)] inline-block px-2.5 py-1 border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
          INDIA · UPI, CARDS &amp; NETBANKING VIA RAZORPAY
        </span>
        <h2
          id={headingId}
          className="font-math-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]"
        >
          Support from India (INR)
        </h2>
        <p className="font-sans text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
          Prefer UPI (GPay, PhonePe, Paytm), Indian cards, or net banking in
          INR? Choose an amount below to open Razorpay&apos;s secure checkout.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div
          role="group"
          aria-label="Quick INR amounts"
          className="flex flex-wrap gap-2"
        >
          {SUPPORT_CONFIG.razorpayPresetsInr.map((preset) => {
            const active = amountInput.trim() === String(preset);
            return (
              <button
                key={preset}
                type="button"
                aria-pressed={active}
                disabled={isBusy}
                onClick={() => handlePresetClick(preset)}
                className={`min-h-[40px] px-3 py-1.5 border font-tabular-mono text-xs transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait ${
                  active
                    ? "border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)] font-semibold"
                    : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/70 hover:border-[var(--border-strong)] text-[var(--text-secondary)]"
                }`}
              >
                ₹{preset}
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={amountId}
            className="block font-tabular-mono text-xs uppercase tracking-wider text-[var(--text-primary)] font-medium"
          >
            Custom Amount (INR)
          </label>
          <p
            id={amountHintId}
            className="font-sans text-xs text-[var(--text-muted)]"
          >
            Minimum ₹{SUPPORT_CONFIG.razorpayMinInr} · Whole rupees only
          </p>
          <div
            className={`flex items-center border bg-[var(--bg-canvas)] transition-colors ${
              amountError
                ? "border-[var(--math-ink-upper)]"
                : "border-[var(--border-strong)]"
            }`}
          >
            <span
              className="pl-3 pr-1 text-[var(--text-muted)] inline-flex items-center shrink-0"
              aria-hidden="true"
            >
              <IndianRupee className="w-4 h-4" />
            </span>
            <input
              ref={inputRef}
              id={amountId}
              name="amount_inr"
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              value={amountInput}
              onChange={handleAmountChange}
              onBlur={handleAmountBlur}
              disabled={isBusy}
              required
              enterKeyHint="done"
              aria-invalid={amountError ? "true" : "false"}
              aria-describedby={
                amountError
                  ? `${amountHintId} ${amountErrorId}`
                  : amountHintId
              }
              placeholder="100"
              className="w-full min-h-[48px] px-2 py-2.5 bg-transparent text-base font-tabular-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none disabled:opacity-60"
            />
          </div>
          {amountError && (
            <p
              id={amountErrorId}
              className="font-sans text-xs text-[var(--math-ink-upper)] flex items-center gap-1.5 pt-0.5"
            >
              <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Error: {amountError}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isBusy}
          className="min-h-[44px] w-full sm:w-auto px-6 py-3 border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-panel-elevated)] text-[var(--text-primary)] font-tabular-mono text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
        >
          <span>{buttonLabel}</span>
          {!isBusy && <span aria-hidden="true">→</span>}
        </button>

        <div id={statusId} role="status" aria-live="polite">
          {phase === "success" && (
            <div className="border border-[var(--math-ink-y)] bg-[var(--bg-canvas)] px-4 py-3 flex items-start gap-2.5 text-sm font-sans text-[var(--math-ink-y)]">
              <Check className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <p>{statusMessage}</p>
                {verifiedPaymentId && (
                  <p className="font-tabular-mono text-xs text-[var(--text-secondary)]">
                    Payment ID: {verifiedPaymentId}
                  </p>
                )}
              </div>
            </div>
          )}

          {phase === "cancelled" && (
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-xs font-sans text-[var(--text-secondary)]">
              {statusMessage}
            </div>
          )}

          {phase === "verifying" && (
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3 text-xs font-tabular-mono text-[var(--text-secondary)]">
              {statusMessage}
            </div>
          )}

          {phase === "error" && (
            <div className="border border-[var(--math-ink-upper)] bg-[var(--bg-canvas)] px-4 py-3 flex items-start gap-2.5 text-sm font-sans text-[var(--math-ink-upper)]">
              <AlertCircle
                className="w-4 h-4 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{statusMessage}</span>
            </div>
          )}
        </div>
      </form>
    </article>
  );
}
