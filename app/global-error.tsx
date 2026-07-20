"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body style={{
        backgroundColor: "#FAFAFA",
        color: "#1E293B",
        fontFamily: "-apple-system, sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        margin: 0,
        padding: "20px"
      }}>
        <div style={{
          backgroundColor: "#FFFFFF",
          border: "1px solid #E2E8F0",
          borderRadius: "24px",
          padding: "32px",
          maxWidth: "380px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 4px 20px rgba(0,0,0,0.02)"
        }}>
          <h2 style={{ fontSize: "18px", fontWeight: 800, margin: "0 0 10px" }}>
            Critical Failure
          </h2>
          <p style={{ fontSize: "12px", color: "#64748B", margin: "0 0 20px", lineHeight: 1.6 }}>
            A critical layout crash has occurred. Click the button below to retry loading the main application.
          </p>
          <button
            onClick={() => reset()}
            style={{
              width: "100%",
              padding: "12px",
              backgroundColor: "#F97316",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "12px",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer"
            }}
          >
            Reload Application
          </button>
        </div>
      </body>
    </html>
  );
}
