"use client";
import Image from "next/image";
import { SITE, IMG } from "../lib/site";

const STATS = [
  { k: SITE.rating, l: "Star rating" },
  { k: SITE.reviews, l: "Google reviews" },
  { k: "7", l: "Days a week" },
  { k: "6", l: "Aisles in stock" },
];

export default function Counter() {
  return (
    <section id="counter" className="bg-paper-2 px-5 py-16 md:px-9 md:py-24">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Feature plate */}
        <div className="reveal lg:col-span-5">
          <figure className="plate aspect-[4/5] w-full">
            <Image
              src={IMG.lipstick}
              alt="A lipstick and compact from the cosmetics counter, photographed close"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/55 to-transparent px-4 pb-3 pt-10 text-[11px] uppercase tracking-[0.18em] text-paper">
              At the counter
            </figcaption>
          </figure>
        </div>

        {/* Editorial copy column with a vertical rule */}
        <div className="lg:col-span-7 lg:pl-14">
          <p className="eyebrow reveal">The house style</p>
          <h2 className="reveal mt-4 max-w-[18ch] font-display text-[clamp(2rem,5.4vw,3.6rem)] font-medium leading-[1.02] tracking-[-0.01em] text-ink">
            Stocked deep, kept honest, matched in person.
          </h2>

          <div className="reveal mt-7 grid grid-cols-1 gap-x-12 gap-y-5 sm:grid-cols-2" data-delay="80">
            <p className="dropcap text-[14px] leading-[1.7] text-ink-2">
              A good beauty supply is judged on two things, whether the shade you
              need is actually on the shelf, and whether someone behind the
              counter knows which one it is. Sensational is built on both.
            </p>
            <p className="text-[14px] leading-[1.7] text-ink-2 sm:border-l sm:border-rule sm:pl-12">
              Regulars come back because the wall stays full and the advice is
              real. Walk in with a photo, a shade match or a half-finished idea
              and leave with the right product, not the closest guess.
            </p>
          </div>

          {/* Stats row */}
          <div className="reveal mt-10 grid grid-cols-4 gap-3 border-t border-rule pt-7" data-delay="140">
            {STATS.map((s) => (
              <div key={s.l}>
                <div className="font-display text-[28px] leading-none text-gold-2 md:text-[36px]">
                  {s.k}
                </div>
                <div className="mt-2 text-[10px] uppercase leading-tight tracking-[0.16em] text-ink-3">
                  {s.l}
                </div>
              </div>
            ))}
          </div>

          <a
            href="#visit"
            className="reveal mt-9 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink underline-offset-8 transition hover:text-gold-2 hover:underline"
            data-delay="180"
          >
            Find us on Main Street
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
