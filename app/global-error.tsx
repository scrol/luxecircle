"use client"

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "2rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>LuxeCircle — Something went wrong</h1>
        <p style={{ color: "#666", marginBottom: "1.5rem" }}>Please refresh or try again later.</p>
        <button onClick={reset} style={{ padding: "0.5rem 1rem", cursor: "pointer", borderRadius: "0.375rem", border: "1px solid #ccc" }}>
          Try again
        </button>
      </body>
    </html>
  )
}
