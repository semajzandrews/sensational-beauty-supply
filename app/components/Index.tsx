"use client";
import Image from "next/image";
import { IMG } from "../lib/site";

type Entry = {
  no: string;
  title: string;
  blurb: string;
  items: string;
  img: string;
  alt: string;
};

const ENTRIES: Entry[] = [
  {
    no: "01",
    title: "Hair & Wigs",
    blurb:
      "Lace-front and full-cap wigs, human-hair bundles and closures, in lengths and textures matched to you at the counter.",
    items: "Wigs · Bundles · Closures · Ponytails",
    img: IMG.curls,
    alt: "Freshly styled curls, the kind matched from the wig and bundle wall",
  },
  {
    no: "02",
    title: "Braiding & Extensions",
    blurb:
      "Pre-stretched and bulk braiding hair, crochet, locs and the edge control to finish a clean install.",
    items: "Braiding hair · Crochet · Edge control",
    img: IMG.tools,
    alt: "Hair tools and styling products laid out on the counter",
  },
  {
    no: "03",
    title: "Cosmetics",
    blurb:
      "Foundation in a real range of shades, eyeshadow, liner, lip color and lashes from the names regulars come back for.",
    items: "Foundation · Eye · Lip · Lashes",
    img: IMG.flatlay,
    alt: "A flat-lay of foundation, compacts and brushes from the cosmetics aisle",
  },
  {
    no: "04",
    title: "Skin & Care",
    blurb:
      "Cleansers, oils, butters and treatments for face and body, the everyday upkeep kept in steady stock.",
    items: "Cleanse · Oils · Butters · Treatments",
    img: IMG.skincare,
    alt: "A shelf of skincare bottles and treatments",
  },
  {
    no: "05",
    title: "Nail Color",
    blurb:
      "Polish, gels, press-ons and the kit to do them, in a color wall wide enough to find the exact one.",
    items: "Polish · Gel · Press-ons · Kits",
    img: IMG.nails,
    alt: "A fan of nail color tips in soft neutral shades",
  },
  {
    no: "06",
    title: "Tools & Brushes",
    blurb:
      "Brushes, combs, dryers, bonnets and the accessories that keep a routine running between visits.",
    items: "Brushes · Combs · Dryers · Bonnets",
    img: IMG.brushes,
    alt: "A flat-lay of makeup brushes from the tools aisle",
  },
];

export default function Index() {
  return (
    <section id="index" className="px-5 py-16 md:px-9 md:py-24">
      <div className="mx-auto max-w-[1320px]">
        {/* Section masthead */}
        <div className="mb-10 md:mb-14">
          <div className="flex items-end justify-between">
            <p className="eyebrow reveal">Contents</p>
            <span className="reveal hidden font-display text-[13px] italic text-ink-3 sm:inline">
              Six aisles, one counter
            </span>
          </div>
          <h2 className="reveal mt-4 font-display text-[clamp(2.2rem,6vw,4.5rem)] font-medium leading-[0.98] tracking-[-0.01em] text-ink">
            The Beauty Index
          </h2>
          <div className="rule-draw gold-rule mt-6" data-delay="120" />
        </div>

        {/* The index — numbered editorial rows in magazine columns */}
        <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2">
          {ENTRIES.map((e, i) => (
            <article
              key={e.no}
              className="reveal group relative border-t border-rule py-7 md:py-8"
              data-delay={(i % 2) * 90 + ""}
            >
              <div className="flex gap-5 md:gap-7">
                {/* Folio number */}
                <div className="shrink-0">
                  <span className="folio block text-[34px] leading-none text-gold-2 md:text-[44px]">
                    {e.no}
                  </span>
                </div>

                {/* Copy column */}
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-[26px] font-medium leading-tight text-ink md:text-[30px]">
                    {e.title}
                  </h3>
                  <p className="mt-2 max-w-[42ch] text-[14px] leading-[1.65] text-ink-2">
                    {e.blurb}
                  </p>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-ink-3">
                    {e.items}
                  </p>
                </div>

                {/* Thumb plate */}
                <div className="hidden shrink-0 sm:block">
                  <div className="plate h-[88px] w-[88px] md:h-[104px] md:w-[104px]">
                    <Image
                      src={e.img}
                      alt={e.alt}
                      fill
                      sizes="104px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="ink-rule mt-0" />
      </div>
    </section>
  );
}
