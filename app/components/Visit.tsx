"use client";
import { SITE } from "../lib/site";

function todayIdx() {
  // JS getDay: 0=Sun..6=Sat. Our hours array is Mon..Sun.
  const js = new Date().getDay();
  return js === 0 ? 6 : js - 1;
}

export default function Visit() {
  const ti = todayIdx();
  return (
    <section id="visit" className="px-5 py-16 md:px-9 md:py-24">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-9 border-b border-rule pb-4 md:mb-12">
          <p className="eyebrow reveal">Visit</p>
          <h2 className="reveal mt-3 font-display text-[clamp(2rem,5.4vw,3.6rem)] font-medium leading-none tracking-[-0.01em] text-ink">
            Main Street, Orange
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Details column */}
          <div className="lg:col-span-5">
            <div className="reveal">
              <p className="text-[11px] uppercase tracking-[0.22em] text-ink-3">
                Address
              </p>
              <p className="mt-2 font-display text-[26px] leading-tight text-ink">
                {SITE.address}
              </p>
              <p className="font-display text-[20px] italic text-ink-2">
                {SITE.cityLine}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={SITE.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-paper transition hover:bg-gold-2"
                >
                  Get directions
                </a>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center gap-2 border border-ink/25 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink transition hover:border-gold hover:text-gold-2"
                >
                  {SITE.phone}
                </a>
              </div>
            </div>

            {/* Hours table */}
            <div className="reveal mt-10" data-delay="80">
              <p className="text-[11px] uppercase tracking-[0.22em] text-ink-3">
                Hours
              </p>
              <ul className="mt-3 divide-y divide-rule border-y border-rule">
                {SITE.hours.map((h, i) => (
                  <li
                    key={h.d}
                    className={`flex items-center justify-between py-2.5 text-[14px] ${
                      i === ti ? "text-ink" : "text-ink-2"
                    }`}
                  >
                    <span
                      className={`uppercase tracking-[0.16em] ${
                        i === ti ? "font-semibold" : ""
                      }`}
                    >
                      {h.d}
                      {i === ti && (
                        <span className="ml-2 text-[10px] tracking-[0.16em] text-gold-2">
                          · Today
                        </span>
                      )}
                    </span>
                    <span className="font-display tabular-nums">{h.t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Map */}
          <div className="reveal lg:col-span-7" data-delay="120">
            <div
              className="map-frame border border-rule"
              style={{ height: "clamp(360px, 46vw, 520px)" }}
            >
              <iframe
                title={`${SITE.name} location — ${SITE.addressFull}`}
                src={SITE.mapsUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
