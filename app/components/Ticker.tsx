const WORDS = [
  "Lace-front wigs",
  "Human-hair bundles",
  "Braiding hair",
  "Edge control",
  "Cosmetics",
  "Foundation shades",
  "Lashes",
  "Skincare",
  "Nail color",
  "Brushes & tools",
  "Hair care",
  "Accessories",
];

export default function Ticker() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="ticker overflow-hidden border-y border-rule bg-paper-2 py-4">
      <div className="ticker-track">
        {row.map((w, i) => (
          <span
            key={i}
            className="mx-6 inline-flex items-center gap-6 font-display text-[15px] tracking-tight text-ink-2"
          >
            {w}
            <span className="text-gold" aria-hidden>
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
