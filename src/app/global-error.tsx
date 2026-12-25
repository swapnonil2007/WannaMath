"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const isChunk =
    error.name === "ChunkLoadError" ||
    /Loading chunk|Failed to fetch dynamically imported module|Importing a module script failed/i.test(
      error.message
    );

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          backgroundColor: "#1E1F22",
          color: "#FFFBE4",
          fontFamily: "system-ui, -apple-system, sans-serif",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <main
          role="alert"
          style={{
            width: "100%",
            maxWidth: "600px",
            backgroundColor: "#25272C",
            border: "1px solid #383B43",
            padding: "32px",
          }}
        >
          <span
            style={{
              display: "inline-block",
              padding: "4px 10px",
              border: "1px solid #D35323",
              backgroundColor: "#1E1F22",
              color: "#EF7547",
              fontFamily: "ui-monospace, SFMono-Regular, monospace",
              fontSize: "11px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            {isChunk ? "Outdated Assets" : "Application Error"}
          </span>

          <h1
            style={{
              fontFamily: "Georgia, Cambria, serif",
              fontSize: "28px",
              fontWeight: 600,
              lineHeight: 1.2,
              margin: "0 0 12px 0",
              color: "#FFFBE4",
            }}
          >
            {isChunk
              ? "Please reload to load the latest version"
              : "Something went wrong while loading Wanna Math"}
          </h1>

          <p
            style={{
              fontFamily: "Georgia, Cambria, serif",
              fontSize: "15px",
              lineHeight: 1.6,
              color: "#C9C5B5",
              margin: "0 0 24px 0",
            }}
          >
            {isChunk
              ? "A new deployment may have replaced cached files while this page was open. Reloading fetches the updated scripts."
              : "An unexpected browser error interrupted rendering. Reloading the page or returning home should get you back on track."}
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                minHeight: "40px",
                padding: "10px 18px",
                border: "1px solid #555963",
                backgroundColor: "#8D9FCE",
                color: "#1E1F22",
                fontFamily: "ui-monospace, SFMono-Regular, monospace",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Reload Page
            </button>

            <button
              type="button"
              onClick={reset}
              style={{
                minHeight: "40px",
                padding: "10px 18px",
                border: "1px solid #555963",
                backgroundColor: "#1E1F22",
                color: "#FFFBE4",
                fontFamily: "ui-monospace, SFMono-Regular, monospace",
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              Try Again
            </button>

            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              style={{
                minHeight: "40px",
                padding: "10px 18px",
                border: "1px solid #383B43",
                backgroundColor: "#1E1F22",
                color: "#C9C5B5",
                fontFamily: "ui-monospace, SFMono-Regular, monospace",
                fontSize: "12px",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Back to Home
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
