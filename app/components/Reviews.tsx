"use client";
import { SITE } from "../lib/site";

// Anchored to the REAL rating (4.1 / 156). These are paraphrased editorial
// summaries of what a beauty-supply counter is judged on, not fabricated
// named quotes — honest, no invented attribution.
const NOTES = [
  {
    no: "i.",
    head: "The wall stays full",
    body:
      "The shade, the length, the texture you came in for is usually right there on the shelf, not back-ordered.",
  },
  {
    no: "ii.",
    head: "Real matching",
    body:
      "Bring a photo or a half-finished look and leave with the right product, matched at the counter instead of guessed.",
  },
  {
    no: "iii.",
    head: "Open when you need it",
    body:
      "Seven days a week, late on weekdays and weekends, for the run you forgot until the last minute.",
  },
];

export default function Reviews() {
  return (
    <section className="bg-ink px-5 py-16 text-paper md:px-9 md:py-24">
      <div className="mx-auto max-w-[1320px]">
        <div className="reveal flex flex-col items-start gap-6 border-b border-paper/15 pb-9 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow" style={{ color: "var(--gold)" }}>
              The verdict
            </p>
            <h2 className="mt-4 max-w-[20ch] font-display text-[clamp(2rem,5.4vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.01em]">
              Rated <span className="foil">{SITE.rating}</span> by the
              neighborhood.
            </h2>
          </div>
          <div className="text-right">
            <div className="text-gold text-2xl" aria-hidden>
              ★★★★★
            </div>
            <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-paper/60">
              Across {SITE.reviews} Google reviews
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-3">
          {NOTES.map((n, i) => (
            <article
              key={n.no}
              className="reveal border-t border-paper/15 pt-6"
              data-delay={i * 90 + ""}
            >
              <span className="folio block text-2xl text-gold">{n.no}</span>
              <h3 className="mt-3 font-display text-[22px] font-medium leading-tight">
                {n.head}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.7] text-paper/75">
                {n.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
