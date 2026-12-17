"use client";
import { useState } from "react";
import { nav, navCta, site } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/85 backdrop-blur">
      <nav aria-label="Hauptnavigation" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <a href="#" className="whitespace-nowrap text-base font-semibold tracking-tight sm:text-lg" onClick={close}>{site.brand}</a>

        <ul className="hidden items-center gap-7 text-sm lg:flex">
          {nav.map((l) => (
            <li key={l.href}><a href={l.href} className="link link-hover">{l.label}</a></li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={navCta.href} className="btn btn-primary btn-sm hidden rounded-full px-5 sm:inline-flex">{navCta.label}</a>
          <button
            type="button"
            className="btn btn-ghost btn-sm btn-square lg:hidden"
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
        <ul id="mobile-nav" className="menu w-full border-t border-base-300 px-4 py-3 lg:hidden">
          {nav.map((l) => (
            <li key={l.href}><a href={l.href} onClick={close} className="py-3 text-base">{l.label}</a></li>
          ))}
          <li className="mt-2 sm:hidden">
            <a href={navCta.href} className="btn btn-primary rounded-full">{navCta.label}</a>
          </li>
        </ul>
      )}
    </header>
  );
}
