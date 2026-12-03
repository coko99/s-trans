export function Logo({ tone = "dark", since = "Seit 2007" }: { tone?: "dark" | "light"; since?: string }) {
  const color = tone === "light" ? "#f7f5f1" : "#08111c";

  return (
    <span className="inline-flex items-center gap-3">
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
        <rect x="0.6" y="0.6" width="34.8" height="34.8" fill="none" stroke={color} strokeWidth="1" />
        <path d="M7 26c7-1.2 8-8 13-10.5S28 12 30 11" fill="none" stroke={color} strokeWidth="1.4" />
        <path d="M7 29.2c6.5-1 7.5-6.5 12-8.5" fill="none" stroke="#9a7842" strokeWidth="1.3" />
        <circle cx="29.2" cy="11" r="1.5" fill="#9a7842" />
      </svg>
      <span className="leading-none">
        <span className="block text-[0.92rem] font-semibold tracking-[0.11em]" style={{ color }}>
          S-TRANSPORT
        </span>
        <span className="mt-1 block text-[0.62rem] tracking-[0.22em] uppercase" style={{ color, opacity: 0.62 }}>
          {since}
        </span>
      </span>
    </span>
  );
}
