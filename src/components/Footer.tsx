"use client";

import Link from "next/link";
import { WaupacaMark } from "./WaupacaLogo";

interface FooterProps {
  onOpenRfq: () => void;
  onOpenSpecSheet: () => void;
}

export function Footer({ onOpenRfq, onOpenSpecSheet }: FooterProps) {
  return (
    <footer className="bg-[#111315] text-[#F4F3EF]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b-2 border-[#2C313A]">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 mb-4">
              <WaupacaMark className="h-9 w-auto shrink-0" onDark />
              <span className="font-[family-name:var(--font-space-grotesk)] font-bold text-lg uppercase tracking-[-0.02em]">
                Waupaca Foundry
              </span>
            </Link>
            <p className="text-sm text-[#A5ABB4] leading-relaxed max-w-sm mb-5">
              North America&apos;s leading supplier of precision iron castings.
              Founded in Waupaca, Wisconsin in 1871.
            </p>
            <div className="font-mono text-[11px] text-[#7F8690] space-y-1">
              <div>CORPORATE HEADQUARTERS</div>
              <div className="text-[#C5C9D0]">
                1955 Brunner Drive · Waupaca, WI 54981
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#D94318] mb-4">
              Engineering
            </div>
            <ul className="space-y-2.5 text-sm text-[#B8BEC7]">
              <li>
                <Link
                  href="/iron-castings"
                  className="hover:text-white transition-colors"
                >
                  Iron Castings
                </Link>
              </li>
              <li>
                <Link
                  href="/#materials"
                  className="hover:text-white transition-colors"
                >
                  Alloy Specifications
                </Link>
              </li>
              <li>
                <Link
                  href="/#capabilities"
                  className="hover:text-white transition-colors"
                >
                  Melt-to-Machining
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenSpecSheet}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Capabilities Sheet
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#D94318] mb-4">
              Operations
            </div>
            <ul className="space-y-2.5 text-sm text-[#B8BEC7]">
              <li>
                <Link
                  href="/#facilities"
                  className="hover:text-white transition-colors"
                >
                  U.S. Plant Network
                </Link>
              </li>
              <li>
                <Link
                  href="/#sustainability"
                  className="hover:text-white transition-colors"
                >
                  Circular Metallurgy
                </Link>
              </li>
              <li>
                <Link
                  href="/iron-castings#case-studies"
                  className="hover:text-white transition-colors"
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenRfq}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Request a Quote
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#D94318] mb-4">
              Quality & Standards
            </div>
            <div className="grid grid-cols-2 gap-2.5 font-mono text-[11px]">
              {["IATF 16949", "ISO 9001", "ISO 14001", "ISO 50001"].map(
                (cert) => (
                  <div
                    key={cert}
                    className="px-3 py-2 rounded-md border-2 border-[#2C313A] bg-[#16191D] text-[#D5D9E0]"
                  >
                    {cert}
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] text-[#7F8690]">
          <span>
            © {new Date().getFullYear()} WAUPACA FOUNDRY, INC. CONCEPT MOCKUP.
          </span>
          <span>SWISS PRECISION / NEO-INDUSTRIAL SYSTEM</span>
        </div>
      </div>
    </footer>
  );
}
