"use client";

// Last-resort fallback if the root layout itself fails. It replaces the whole document,
// so it can't rely on the app's fonts or global styles.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          display: "flex",
          minHeight: "100vh",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 12,
          textAlign: "center",
        }}
      >
        <h1 style={{ margin: 0 }}>Something went wrong</h1>
        <p style={{ margin: 0, color: "#737373" }}>Please try again.</p>
        <button
          onClick={reset}
          style={{
            background: "#e76f51",
            color: "white",
            border: 0,
            borderRadius: 12,
            padding: "10px 20px",
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
