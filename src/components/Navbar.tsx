"use client";

import { useState } from "react";
import { nav, site, waLink } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-deep/90 text-white backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coral text-white shadow-sm">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z" />
              <path d="M18 12v.5" />
              <path d="M2 12l4-3v6l-4-3Z" />
            </svg>
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight">
              Pidos<span className="text-coral">.</span>
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-wider text-white/65 sm:block">
              Fish Farm &amp; Consultancy
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="text-sm font-medium text-white/85 transition hover:text-coral"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={`tel:${site.phone.replace(/ /g, "")}`}
            className="text-xs font-semibold text-white/80 transition hover:text-white"
          >
            {site.phone}
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:opacity-90"
          >
            Order on WhatsApp
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-2xl transition hover:bg-white/10 lg:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-deep px-5 pb-6 pt-3 lg:hidden">
          <ul className="flex flex-col gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-base font-medium text-white/90 hover:bg-white/10"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={`tel:${site.phone.replace(/ /g, "")}`}
            className="mt-3 block px-3 py-2 text-sm font-semibold text-coral"
          >
            Call {site.phone}
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block rounded-full bg-coral py-3 text-center font-semibold text-white"
          >
            Order on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
