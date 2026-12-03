"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { WaupacaMark } from "./WaupacaLogo";

interface NavbarProps {
  onOpenRfq: (preset?: { alloy?: string; market?: string }) => void;
  onOpenSpecSheet: () => void;
}

const NAV_LINKS = [
  { label: "Iron Castings", href: "/iron-castings" },
  { label: "Materials", href: "/#materials" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Markets", href: "/#markets" },
  { label: "Sustainability", href: "/#sustainability" },
  { label: "Facilities", href: "/#facilities" },
];

export function Navbar({ onOpenRfq, onOpenSpecSheet }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-[#F4F3EF]/95 backdrop-blur-sm border-b-2 border-[#111315]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label="Waupaca Foundry Home"
        >
          <WaupacaMark className="h-9 w-auto shrink-0" />
          <div className="flex flex-col leading-none">
            <span className="font-[family-name:var(--font-space-grotesk)] font-bold text-[15px] sm:text-[17px] tracking-[-0.02em] uppercase text-[#111315]">
              Waupaca Foundry
            </span>
            <span className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#6E747D] mt-0.5">
              Precision Iron Castings
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/iron-castings" &&
              pathname.startsWith("/iron-castings");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3.5 py-2 rounded-md text-[14px] font-medium transition-colors ${
                  isActive
                    ? "bg-[#111315] text-[#F4F3EF]"
                    : "text-[#111315] hover:bg-[#EAE8E2]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onOpenRfq()}
            className="inline-flex items-center gap-2 rounded-md bg-[#D94318] hover:bg-[#B93510] text-white px-4 sm:px-5 h-10 font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.06em] uppercase transition-colors cursor-pointer"
          >
            <span>Request Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-md border-2 border-[#111315] flex items-center justify-center text-[#111315] hover:bg-[#111315] hover:text-[#F4F3EF] transition-colors cursor-pointer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t-2 border-[#111315] bg-[#FFFFFF]">
          <nav
            className="flex flex-col divide-y-2 divide-[#E2DFD7]"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/iron-castings" &&
                pathname.startsWith("/iron-castings");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-6 py-4 flex items-center justify-between transition-colors ${
                    isActive
                      ? "bg-[#111315] text-[#F4F3EF]"
                      : "text-[#111315] hover:bg-[#F4F3EF]"
                  }`}
                >
                  <span className="font-[family-name:var(--font-space-grotesk)] font-semibold text-base uppercase tracking-[-0.01em]">
                    {item.label}
                  </span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </Link>
              );
            })}
            <div className="p-4 bg-[#F4F3EF] flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenSpecSheet();
                }}
                className="w-full h-11 rounded-md border-2 border-[#111315] bg-white text-[#111315] font-mono text-xs uppercase tracking-[0.08em] cursor-pointer"
              >
                View Capabilities Spec Sheet
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
