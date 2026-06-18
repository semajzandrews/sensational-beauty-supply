"use client";
import { useEffect, useState } from "react";
import { SITE } from "../lib/site";

const LINKS = [
  { label: "The Index", href: "#index" },
  { label: "Counter", href: "#counter" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 28);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-paper/90 backdrop-blur-md border-b border-rule"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between px-5 md:px-9">
          {/* Wordmark — editorial masthead lockup */}
          <a href="#top" className="flex items-baseline gap-2 leading-none">
            <span className="font-display text-[22px] font-medium tracking-tight text-ink">
              Sensational
            </span>
            <span className="hidden font-display text-[13px] italic text-gold-2 sm:inline">
              beauty supply
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 md:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink-2 transition-colors hover:text-gold-2"
              >
                {l.label}
              </a>
            ))}
            <a
              href={SITE.phoneHref}
              className="group inline-flex items-center gap-2 border border-gold px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-2 transition-colors hover:bg-gold hover:text-white"
            >
              Call the counter
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            aria-label="Open menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center md:hidden"
          >
            <span className="relative block h-[10px] w-6">
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-6 bg-ink transition-transform ${
                  open ? "translate-y-[4px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 bottom-0 h-[1.5px] w-6 bg-ink transition-transform ${
                  open ? "-translate-y-[4px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>

        {/* Mobile drawer */}
        <div
          className={`overflow-hidden border-t border-rule bg-paper/97 backdrop-blur-md transition-all duration-300 md:hidden ${
            open ? "max-h-80" : "max-h-0 border-transparent"
          }`}
        >
          <nav className="flex flex-col px-6 py-3">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-rule/60 py-3 font-display text-lg text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              href={SITE.phoneHref}
              className="mt-4 inline-flex items-center justify-center gap-2 bg-ink py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-paper"
            >
              Call {SITE.phone}
            </a>
          </nav>
        </div>
      </header>

      {/* Fixed mobile call pill — collapses to a ~46px icon on phones */}
      <a
        href={SITE.phoneHref}
        aria-label={`Call ${SITE.name} at ${SITE.phone}`}
        className="fixed bottom-5 right-5 z-50 flex h-[46px] w-[46px] items-center justify-center rounded-full bg-ink text-gold shadow-lg shadow-ink/25 transition-transform active:scale-95 md:hidden"
      >
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.97.36 1.91.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.81.7A2 2 0 0 1 22 16.92Z" />
        </svg>
      </a>
    </>
  );
}
