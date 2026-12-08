"use client";

import { useState } from "react";
import { nav, waLink } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-deep/85 text-white backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#home" className="text-xl font-extrabold tracking-tight">
          Pidos<span className="text-coral">.</span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="text-sm font-medium transition hover:text-coral"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-coral px-5 py-2 text-sm font-semibold text-white transition hover:opacity-90 md:inline-block"
        >
          Order on WhatsApp
        </a>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="min-h-[44px] min-w-[44px] text-2xl md:hidden"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="bg-deep px-5 pb-6 md:hidden">
          <ul className="flex flex-col gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-base font-medium hover:bg-white/10"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 block rounded-full bg-coral py-3 text-center font-semibold text-white"
          >
            Order on WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
