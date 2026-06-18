"use client";
import Image from "next/image";
import { IMG } from "../lib/site";

// Each plate uses a unique image; captions read as editorial credits.
export default function Gallery() {
  return (
    <section id="gallery" className="px-5 py-16 md:px-9 md:py-24">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-9 flex items-end justify-between border-b border-rule pb-4 md:mb-12">
          <div>
            <p className="eyebrow reveal">Plates</p>
            <h2 className="reveal mt-3 font-display text-[clamp(2rem,5.4vw,3.6rem)] font-medium leading-none tracking-[-0.01em] text-ink">
              From the aisles
            </h2>
          </div>
          <span className="reveal hidden font-display text-[13px] italic text-ink-3 md:inline">
            Photographed in stock
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:grid-rows-2">
          {/* Tall lead plate */}
          <figure className="reveal plate row-span-2 aspect-[3/4] sm:aspect-auto">
            <Image
              src={IMG.liners}
              alt="A spread of colored eyeliners from the cosmetics aisle"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
            <Cap>Color, by the row</Cap>
          </figure>

          <figure className="reveal plate aspect-[4/3]" data-delay="80">
            <Image
              src={IMG.gloss}
              alt="A single lip gloss photographed against white"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
            <Cap>One shade, found</Cap>
          </figure>

          <figure className="reveal plate aspect-[4/3]" data-delay="120">
            <Image
              src={IMG.brushes}
              alt="Makeup brushes arranged in a flat-lay"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover"
            />
            <Cap>Tools of the trade</Cap>
          </figure>

          <figure className="reveal plate aspect-[8/3] sm:col-span-2" data-delay="160">
            <Image
              src={IMG.flatlay}
              alt="A wide flat-lay of cosmetics and brushes"
              fill
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover object-center"
            />
            <Cap>The cosmetics counter, in full</Cap>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Cap({ children }: { children: React.ReactNode }) {
  return (
    <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/50 to-transparent px-4 pb-3 pt-9 text-[11px] uppercase tracking-[0.16em] text-paper">
      {children}
    </figcaption>
  );
}
