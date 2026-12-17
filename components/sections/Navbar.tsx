"use client";
import { useState, useSyncExternalStore } from "react";
import NextLink from "next/link";
import Image from "next/image";
import logo from "@/public/images/logo-brain.png";
import { usePathname } from "next/navigation";
import { nav, navCta, phone, site } from "@/lib/content";

// Template (QR menu) tab pills; active page filled.
const pill =
  "rounded-full border border-base-content/20 bg-base-100/70 px-3.5 py-1.5 font-semibold whitespace-nowrap transition-colors hover:bg-secondary/50 aria-[current=page]:border-secondary aria-[current=page]:bg-secondary aria-[current=page]:text-secondary-content";

// Transparent over the first section; blurred background once the page scrolls.
const subscribe = (cb: () => void) => {
  addEventListener("scroll", cb, { passive: true });
  return () => removeEventListener("scroll", cb);
};
const scrolledPast = () => scrollY > 8;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(subscribe, scrolledPast, () => false);
  const solid = scrolled || open;
  const close = () => setOpen(false);
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    // -mb-16 lets the first section run under the header; first sections add 4rem top padding for it.
    <header
      className={`sticky top-0 z-50 -mb-16 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid ? "border-base-300 bg-base-100/80 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <nav aria-label="Hauptnavigation" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        <NextLink href="/" className="flex items-center gap-2.5 whitespace-nowrap font-display text-lg tracking-tight sm:text-xl" onClick={close}>
          {/* Logo from mehrvomgutenleben.de; alt empty because the brand name follows as text. */}
          <Image src={logo} alt="" priority className="h-8 w-auto sm:h-9" />
          {site.brand}
        </NextLink>

        {/* Five pills need ~700px: only beside brand + CTA from xl, hamburger below. */}
        <ul className="hidden items-center gap-1.5 text-sm xl:flex">
          {nav.map((l) => (
            <li key={l.href}>
              <NextLink href={l.href} aria-current={current(l.href)} className={pill}>
                {l.label}
              </NextLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href={phone.href} className="hidden whitespace-nowrap text-sm tabular-nums 2xl:inline">{phone.label}</a>
          <NextLink href={navCta.href} className="btn btn-accent btn-sm hidden rounded-full px-5 sm:inline-flex">{navCta.label}</NextLink>
          <button
            type="button"
            className="btn btn-ghost btn-sm btn-square xl:hidden"
            aria-label={open ? "Menü schließen" : "Menü öffnen"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6h14M3 10h14M3 14h14" />}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-nav" className="border-t border-base-300 px-6 py-5 xl:hidden">
          <ul className="flex flex-wrap gap-2">
            {nav.map((l) => (
              <li key={l.href}>
                <NextLink href={l.href} onClick={close} aria-current={current(l.href)} className={`${pill} inline-block px-4 py-2`}>
                  {l.label}
                </NextLink>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={phone.href} className="tabular-nums">{phone.label}</a>
            <NextLink href={navCta.href} onClick={close} className="btn btn-accent rounded-full sm:hidden">{navCta.label}</NextLink>
          </div>
        </div>
      )}
    </header>
  );
}
