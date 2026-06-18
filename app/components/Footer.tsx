import { SITE } from "../lib/site";

export default function Footer() {
  return (
    <footer className="bg-paper-2 px-5 pb-12 pt-16 md:px-9">
      <div className="mx-auto max-w-[1320px]">
        {/* Masthead lockup */}
        <div className="flex flex-col gap-8 border-t border-rule pt-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <div className="font-display text-[34px] font-medium leading-none tracking-tight text-ink">
              <span className="foil">Sensational</span>
            </div>
            <div className="font-display text-[17px] italic text-ink-2">
              Beauty Supply
            </div>
            <p className="mt-4 max-w-[34ch] text-[13px] leading-[1.7] text-ink-3">
              {SITE.tagline} Hair, wigs, cosmetics, skincare and nail color, on
              Main Street in Orange.
            </p>
          </div>

          {/* Contact + hours summary */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-6 text-[13px]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-ink-3">
                Find us
              </p>
              <p className="mt-2 leading-relaxed text-ink-2">
                {SITE.address}
                <br />
                {SITE.cityLine}
              </p>
              <a
                href={SITE.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-gold-2 underline-offset-4 hover:underline"
              >
                Directions →
              </a>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-ink-3">
                Reach us
              </p>
              <a
                href={SITE.phoneHref}
                className="mt-2 block font-display text-[19px] text-ink hover:text-gold-2"
              >
                {SITE.phone}
              </a>
              <p className="mt-2 leading-relaxed text-ink-2">
                Mon – Thu · 9 AM – 7:30 PM
                <br />
                Fri – Sat · 9 AM – 8 PM
                <br />
                Sun · 10 AM – 6 PM
              </p>
            </div>
          </div>
        </div>

        {/* Persistent CTA */}
        <div className="mt-10 flex flex-col items-start gap-4 border-t border-rule pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[20px] italic text-ink-2">
            Stop by the counter, or call ahead.
          </p>
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-3 bg-ink px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-paper transition hover:bg-gold-2"
          >
            Call {SITE.phone}
          </a>
        </div>

        {/* Credit line */}
        <div className="mt-10 flex flex-col gap-3 border-t border-rule pt-6 text-[11px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {SITE.name}. {SITE.cityLine}.
          </span>
          <span className="flex items-center gap-1.5">
            Crafted by
            <a
              href="https://bysemaj.com"
              target="_blank"
              rel="noreferrer"
              className="font-display italic text-gold-2 underline-offset-4 hover:underline"
            >
              bysemaj.com
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
