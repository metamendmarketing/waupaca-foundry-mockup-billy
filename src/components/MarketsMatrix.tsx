"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MARKET_SECTORS } from "@/data/foundryData";

interface MarketsMatrixProps {
  onSelectMarketRfq: (marketName: string) => void;
}

export function MarketsMatrix({ onSelectMarketRfq }: MarketsMatrixProps) {
  const [activeId, setActiveId] = useState<string>(MARKET_SECTORS[0].id);
  const selected =
    MARKET_SECTORS.find((m) => m.id === activeId) ?? MARKET_SECTORS[0];

  return (
    <section
      id="markets"
      className="border-b-2 border-[#111315] bg-[#FFFFFF] scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Section Header */}
        <div className="pb-8 mb-8 border-b-2 border-[#111315]">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
            03 / INDUSTRIES WE SERVE
          </p>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] uppercase text-[#111315] leading-[1.02] mb-4">
            Built for Critical Loads
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#3B4047] max-w-2xl leading-relaxed">
            From high-volume automotive EV drivetrains to heavy agricultural and
            off-highway axle housings—select an industry to view typical
            components and casting specifications.
          </p>
        </div>

        {/* Side-by-Side Split: 6 Clickable Industry Cards (Left) + Persistent Detail Panel (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left: 2x3 Grid of Clickable Industry Cards */}
          <div
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            role="tablist"
            aria-label="Industries served"
          >
            {MARKET_SECTORS.map((market) => {
              const isSelected = market.id === selected.id;
              return (
                <button
                  key={market.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(market.id)}
                  className={`text-left p-5 sm:p-6 rounded-lg border-2 transition-colors cursor-pointer flex flex-col justify-between min-h-[175px] relative overflow-hidden ${
                    isSelected
                      ? "bg-[#111315] border-[#111315] text-[#F4F3EF]"
                      : "bg-[#FFFFFF] border-[#C8C4BA] text-[#111315] hover:border-[#111315] hover:bg-[#FAF9F6]"
                  }`}
                >
                  {isSelected && (
                    <span
                      className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#D94318]"
                      aria-hidden="true"
                    />
                  )}
                  <div className={isSelected ? "pl-1.5" : ""}>
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <span
                        className={`font-mono text-xs tracking-[0.1em] ${
                          isSelected ? "text-[#D94318]" : "text-[#6E747D]"
                        }`}
                      >
                        {market.index}
                      </span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isSelected ? "text-[#A0A6AE]" : "text-[#6E747D]"
                        }`}
                      >
                        {market.weightEnvelope}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-bold tracking-[-0.02em] uppercase mb-2">
                      {market.name}
                    </h3>
                    <p
                      className={`text-[13px] leading-relaxed ${
                        isSelected ? "text-[#C5C9D0]" : "text-[#4E545C]"
                      }`}
                    >
                      {market.summary}
                    </p>
                  </div>

                  <div
                    className={`mt-4 pt-3 border-t border-current/15 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.08em] ${
                      isSelected ? "pl-1.5" : ""
                    }`}
                  >
                    <span
                      className={
                        isSelected ? "text-[#D94318]" : "text-[#6E747D]"
                      }
                    >
                      {isSelected ? "VIEWING DETAILS" : "VIEW DETAILS"}
                    </span>
                    <span>→</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Persistent Non-Interactive Detail Readout + Single Primary CTA */}
          <div
            className="lg:col-span-5 rounded-lg border-2 border-[#111315] bg-[#F4F3EF] p-6 sm:p-8 flex flex-col justify-between"
            role="tabpanel"
            aria-label={`${selected.name} details`}
          >
            <div>
              {/* Header */}
              <div className="pb-6 border-b-2 border-[#D6D3CB]">
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#D94318] mb-2">
                  {selected.index} / INDUSTRY OVERVIEW
                </p>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#111315] mb-3">
                  {selected.name}
                </h3>
                <p className="text-[14px] text-[#4E545C] leading-relaxed">
                  {selected.summary}
                </p>
              </div>

              {/* Read-Only Spec Rows (Plain Typographic Layout — Clearly Non-Clickable) */}
              <dl className="divide-y-2 divide-[#D6D3CB]">
                <div className="py-4 flex items-baseline justify-between gap-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6E747D]">
                    Typical Part Weight
                  </dt>
                  <dd className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-[#111315] tabular-nums">
                    {selected.weightEnvelope}
                  </dd>
                </div>

                <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6E747D] shrink-0">
                    Alloys Commonly Cast
                  </dt>
                  <dd className="font-mono text-xs font-medium text-[#111315] sm:text-right">
                    {selected.primaryAlloys.join("  ·  ")}
                  </dd>
                </div>
              </dl>

              {/* Read-Only Component List (Clean Ruled List — Not Card/Button-Styled) */}
              <div className="pt-5 border-t-2 border-[#D6D3CB]">
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6E747D] mb-3">
                  Representative Components
                </div>
                <ul className="divide-y divide-[#D6D3CB]">
                  {selected.components.map((comp, i) => (
                    <li
                      key={comp}
                      className="py-2.5 flex items-baseline gap-3 text-[14px] text-[#111315]"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#D94318] shrink-0">
                        0{i + 1}
                      </span>
                      <span className="font-medium">{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Single Unmistakable Action Button (+ Direct Rail Page Link when Rail is active) */}
            <div className="pt-6 mt-6 border-t-2 border-[#111315] space-y-2.5">
              <button
                type="button"
                onClick={() => onSelectMarketRfq(selected.name)}
                className="w-full rounded-md inline-flex items-center justify-between px-5 h-12 bg-[#D94318] hover:bg-[#B93510] text-white font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
              >
                <span>Quote {selected.shortLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              {selected.id === "rail-transit" && (
                <Link
                  href="/iron-castings/rail"
                  className="w-full rounded-md inline-flex items-center justify-between px-5 h-11 border-2 border-[#111315] bg-[#FFFFFF] hover:bg-[#111315] text-[#111315] hover:text-[#F4F3EF] font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
                >
                  <span>Explore Rail Castings Page</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
