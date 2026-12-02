"use client";

import { useState } from "react";
import { Menu, X, Network, ArrowUpRight } from "lucide-react";

interface NavbarProps {
  name: string;
  monogram: string;
  liveDemoUrl: string;
}

const NAV_LINKS = [
  { label: "About", href: "#competencies" },
  { label: "Raqamat Project", href: "#raqamat" },
  { label: "Network Labs", href: "#labs" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ name, monogram, liveDemoUrl }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#018790]/20 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Identity Mark */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-3 focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#005461] font-display text-sm font-bold tracking-wider text-white ring-2 ring-[#00B7B5]/30 transition group-hover:bg-[#018790]">
            {monogram}
          </div>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold text-[#005461] sm:text-base">
              {name}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#018790]">
              <Network className="h-3 w-3 text-[#00B7B5]" />
              Networks • Cloud • Security
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-sm font-semibold text-slate-700 transition hover:text-[#018790]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <a
            href={liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#018790]/40 bg-[#F4F4F4] px-3.5 py-2 text-xs font-semibold text-[#005461] transition hover:border-[#00B7B5] hover:bg-white"
          >
            Live Demo
            <ArrowUpRight className="h-3.5 w-3.5 text-[#018790]" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-lg bg-[#005461] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#018790]"
          >
            Get in Touch
          </a>
        </div>

        {/* Mobile / Tablet Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#018790]/25 text-[#005461] lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#018790]/15 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-[#005461] transition hover:bg-[#F4F4F4]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#018790]/15 pt-3">
              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#018790]/40 bg-[#F4F4F4] px-4 py-2.5 text-sm font-semibold text-[#005461]"
              >
                Open Smart Financial Identity Demo
                <ArrowUpRight className="h-4 w-4 text-[#018790]" />
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-lg bg-[#005461] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Contact Ghazi
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
