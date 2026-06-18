import Image from "next/image";
import { SITE, IMG } from "../lib/site";

export default function Hero() {
  return (
    <section id="top" className="relative px-5 pt-24 pb-12 md:px-9 md:pt-28 lg:pb-16">
      <div className="mx-auto max-w-[1320px]">
        {/* Issue line — the masthead dateline */}
        <div className="hero-in flex items-center justify-between border-b border-rule pb-3">
          <span className="eyebrow">Orange, New Jersey · Est. on Main St</span>
          <span className="hidden font-display text-[13px] italic text-ink-3 sm:inline">
            The Beauty Counter, Vol. I
          </span>
        </div>

        {/* Masthead: copy + cover plate side by side from md up */}
        <div className="grid grid-cols-1 items-center gap-8 pt-7 md:grid-cols-12 md:gap-10 md:pt-9 lg:pt-10">
          <div className="md:col-span-7 lg:col-span-7">
            <h1
              className="hero-in font-display text-[clamp(2.7rem,8vw,6.6rem)] font-medium leading-[0.95] tracking-[-0.02em] text-ink"
              style={{ animationDelay: "60ms" }}
            >
              Sensational
              <br />
              <span className="italic text-gold-2">Beauty</span>{" "}
              <span className="font-normal italic text-ink-2">Supply</span>
            </h1>

            <p
              className="hero-in dropcap mt-7 max-w-[42ch] text-[15px] leading-[1.7] text-ink-2 md:text-[16px]"
              style={{ animationDelay: "150ms" }}
            >
              Wigs and bundles, braiding hair, cosmetics, skincare and nail
              color, kept stocked and styled like a page worth keeping. The
              neighborhood counter on Main Street, open seven days a week.
            </p>

            <div
              className="hero-in mt-8 flex flex-wrap items-center gap-3"
              style={{ animationDelay: "230ms" }}
            >
              <a
                href="#index"
                className="inline-flex items-center gap-3 bg-ink px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-paper transition-colors hover:bg-gold-2"
              >
                Browse the index
                <span aria-hidden>↓</span>
              </a>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 border border-ink/25 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink transition-colors hover:border-gold hover:text-gold-2"
              >
                {SITE.phone}
              </a>
            </div>

            {/* Rating line */}
            <div
              className="hero-in mt-9 flex items-center gap-4"
              style={{ animationDelay: "300ms" }}
            >
              <span className="font-display text-[34px] leading-none text-gold-2">
                {SITE.rating}
              </span>
              <div className="flex flex-col">
                <span className="text-gold" aria-hidden>
                  ★★★★★
                </span>
                <span className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-ink-3">
                  {SITE.reviews} Google reviews
                </span>
              </div>
            </div>
          </div>

          {/* Cover plate */}
          <div className="hero-in md:col-span-5" style={{ animationDelay: "180ms" }}>
            <figure className="plate aspect-[4/5] w-full">
              <Image
                src={IMG.hero}
                alt="A length of glossy, freshly styled hair, the kind found and matched at the Sensational counter"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-[center_20%]"
              />
              <figcaption className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-gradient-to-t from-ink/55 to-transparent px-4 pb-3 pt-10 text-[11px] uppercase tracking-[0.18em] text-paper">
                <span>Plate I</span>
                <span className="italic normal-case tracking-normal">
                  Hair, matched at the counter
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
