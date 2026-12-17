"use client";
import { useState } from "react";
import NextLink from "next/link";
import Image from "next/image";
import logo from "@/public/images/logo-brain.png";
import { usePathname } from "next/navigation";
import { nav, navCta, phone, site } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/90 backdrop-blur">
      <nav aria-label="Hauptnavigation" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6">
        <NextLink href="/" className="flex items-center gap-2.5 whitespace-nowrap font-display text-lg tracking-tight sm:text-xl" onClick={close}>
          {/* Logo from mehrvomgutenleben.de; alt empty because the brand name follows as text. */}
          <Image src={logo} alt="" priority className="h-8 w-auto sm:h-9" />
          {site.brand}
        </NextLink>

        <ul className="hidden items-center gap-5 whitespace-nowrap text-sm lg:flex">
          {nav.map((l) => (
            <li key={l.href}>
              {/* Template style: active page gets a solid underline. */}
              <NextLink
                href={l.href}
                aria-current={current(l.href)}
                className="border-b-2 border-transparent py-1 hover:border-base-300 aria-[current=page]:border-base-content"
              >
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
            <li key={l.href}>
              <NextLink href={l.href} onClick={close} aria-current={current(l.href)} className="py-3 text-base aria-[current=page]:font-semibold">{l.label}</NextLink>
            </li>
          ))}
          <li><a href={phone.href} className="py-3 text-base tabular-nums">{phone.label}</a></li>
          <li className="mt-2 sm:hidden">
            <NextLink href={navCta.href} onClick={close} className="btn btn-accent rounded-full">{navCta.label}</NextLink>
          </li>
        </ul>
      )}
    </header>
  );
}
