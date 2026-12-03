"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="de-AT">
      <body style={{ margin: 0, background: "#f7f6f3", color: "#14181e", fontFamily: "Georgia, serif" }}>
        <main style={{ maxWidth: 560, margin: "0 auto", padding: "7rem 1.25rem" }}>
          <h1 style={{ fontSize: "2.6rem", fontWeight: 400 }}>Etwas ist schiefgelaufen.</h1>
          <p>Something went wrong. / Nešto nije u redu.</p>
          <button type="button" onClick={() => reset()} style={{ marginTop: "1.5rem" }}>
            Erneut versuchen
          </button>
        </main>
      </body>
    </html>
  );
}
