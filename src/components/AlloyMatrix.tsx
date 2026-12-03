"use client";

import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { ALLOY_SPECS, type AlloySpec } from "@/data/foundryData";

interface AlloyMatrixProps {
  onSelectAlloyRfq: (alloyName: string) => void;
}

function PropertyMeter({
  label,
  value,
  percent,
}: {
  label: string;
  value: string;
  percent: number;
}) {
  return (
    <div className="py-3.5 border-b-2 border-[#E4E1D8] last:border-b-0">
      <div className="flex items-baseline justify-between gap-4 mb-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#4E545C]">
          {label}
        </span>
        <span className="font-mono text-[13px] font-semibold text-[#111315] tabular-nums">
          {value}
        </span>
      </div>
      <div className="h-2.5 w-full rounded-[3px] bg-[#E6E3DA] relative overflow-hidden">
        <div
          className="h-full rounded-l-[3px] bg-[#111315] transition-[width] duration-200"
          style={{ width: `${percent}%` }}
        />
        <div
          className="absolute top-0 bottom-0 w-1.5 rounded-r-[3px] bg-[#D94318] transition-[left] duration-200"
          style={{ left: `calc(${percent}% - 6px)` }}
        />
      </div>
    </div>
  );
}

export function AlloyMatrix({ onSelectAlloyRfq }: AlloyMatrixProps) {
  const [selectedId, setSelectedId] = useState<string>(ALLOY_SPECS[1].id);
  const active: AlloySpec =
    ALLOY_SPECS.find((a) => a.id === selectedId) ?? ALLOY_SPECS[0];

  return (
    <section
      id="materials"
      className="border-b-2 border-[#111315] bg-[#F4F3EF] scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Section Header */}
        <div className="pb-8 mb-8 border-b-2 border-[#111315]">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
            01 / METALLURGICAL SPECIFICATION MATRIX
          </p>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] uppercase text-[#111315] leading-[1.02] mb-4">
            Five Engineered Iron Families
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#3B4047] max-w-2xl leading-relaxed">
            Select an iron family to inspect mechanical tolerances, industry
            standards, and typical OEM component profiles—or configure a
            technical quote directly.
          </p>
        </div>

        {/* Interactive Split Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left Selector Rail */}
          <div
            className="lg:col-span-4 flex flex-col gap-3"
            role="tablist"
            aria-label="Iron alloy families"
          >
            {ALLOY_SPECS.map((alloy, idx) => {
              const isSelected = alloy.id === active.id;
              return (
                <button
                  key={alloy.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(alloy.id)}
                  className={`w-full text-left px-5 py-4 rounded-lg border-2 transition-colors cursor-pointer flex items-start justify-between gap-4 relative overflow-hidden ${
                    isSelected
                      ? "bg-[#111315] border-[#111315] text-[#F4F3EF]"
                      : "bg-[#FFFFFF] border-[#C8C4BA] text-[#111315] hover:border-[#111315]"
                  }`}
                >
                  {isSelected && (
                    <span
                      className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#D94318]"
                      aria-hidden="true"
                    />
                  )}
                  <div className={isSelected ? "pl-1.5" : ""}>
                    <div className="flex items-center gap-2.5 mb-1">
                      <span
                        className={`font-mono text-[11px] tracking-[0.08em] ${
                          isSelected ? "text-[#D94318]" : "text-[#6E747D]"
                        }`}
                      >
                        0{idx + 1} · {alloy.code}
                      </span>
                    </div>
                    <div className="font-[family-name:var(--font-space-grotesk)] font-bold text-[17px] tracking-[-0.02em] uppercase">
                      {alloy.name}
                    </div>
                    <div
                      className={`font-mono text-[11px] mt-0.5 ${
                        isSelected ? "text-[#A0A6AE]" : "text-[#6E747D]"
                      }`}
                    >
                      {alloy.standard}
                    </div>
                  </div>
                  <span
                    className={`font-mono text-xs mt-1 shrink-0 ${
                      isSelected ? "text-[#D94318]" : "text-[#8E949E]"
                    }`}
                  >
                    {isSelected ? "ACTIVE" : "→"}
                  </span>
                </button>
              );
            })}

            {/* Metallurgical Support Card */}
            <div className="mt-auto p-5 rounded-lg bg-[#EAE8E2] border-2 border-[#C8C4BA]">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#4E545C] mb-1.5">
                NEED A WELDMENT OR FORGING CONVERSION?
              </p>
              <p className="text-[13px] text-[#111315] leading-snug">
                Our metallurgical engineers run side-by-side FEA and alloy
                equivalency studies for custom grades.
              </p>
            </div>
          </div>

          {/* Right Spec Sheet Readout */}
          <div
            className="lg:col-span-8 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] overflow-hidden flex flex-col"
            role="tabpanel"
          >
            {/* Top Datasheet Banner */}
            <div className="p-6 sm:p-8 lg:p-9 border-b-2 border-[#E4E1D8] flex flex-col sm:flex-row sm:items-start justify-between gap-6">
              <div className="max-w-xl">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#6E747D] mb-2">
                  {active.code} · {active.standard}
                </p>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold tracking-[-0.02em] uppercase text-[#111315] mb-2">
                  {active.name}
                </h3>
                <p className="text-[15px] font-medium text-[#111315] mb-3">
                  {active.tagline}
                </p>
                <p className="text-[14px] text-[#4E545C] leading-relaxed">
                  {active.description}
                </p>
              </div>

              <div className="sm:text-right shrink-0 border-t-2 sm:border-t-0 pt-4 sm:pt-0 border-[#E4E1D8]">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#6E747D]">
                  CASTING WEIGHT ENVELOPE
                </div>
                <div className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#111315] tabular-nums mt-1">
                  {active.weightRange}
                </div>
              </div>
            </div>

            {/* Middle Mechanical Meters + Grades/Apps */}
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y-2 md:divide-y-0 md:divide-x-2 divide-[#E4E1D8] flex-1">
              {/* Mechanical Performance Profile */}
              <div className="p-6 sm:p-8">
                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#111315] font-semibold mb-3">
                  Mechanical Property Profile
                </div>
                <PropertyMeter
                  label="Tensile Strength"
                  value={active.tensileMpa}
                  percent={active.tensilePct}
                />
                <PropertyMeter
                  label="Elongation"
                  value={active.elongation}
                  percent={active.elongationPct}
                />
                <PropertyMeter
                  label="Brinell Hardness"
                  value={active.hardnessHb}
                  percent={active.hardnessPct}
                />
                <PropertyMeter
                  label="Vibration Damping"
                  value={active.dampingIndex}
                  percent={active.dampingPct}
                />
              </div>

              {/* Grades & Typical Components */}
              <div className="p-6 sm:p-8 flex flex-col justify-between gap-8 bg-[#FAF9F6]">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#111315] font-semibold mb-3">
                    Production Grades Cast
                  </div>
                  <div className="flex flex-wrap gap-2 mb-7">
                    {active.typicalGrades.map((grade) => (
                      <span
                        key={grade}
                        className="px-2.5 py-1 rounded-md bg-[#FFFFFF] border-2 border-[#111315] font-mono text-[11px] font-medium text-[#111315]"
                      >
                        {grade}
                      </span>
                    ))}
                  </div>

                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#111315] font-semibold mb-3">
                    Representative OEM Components
                  </div>
                  <ul className="space-y-2.5">
                    {active.applications.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[14px] text-[#111315]"
                      >
                        <Check className="w-4 h-4 text-[#D94318] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t-2 border-[#E4E1D8]">
                  <button
                    type="button"
                    onClick={() => onSelectAlloyRfq(active.name)}
                    className="w-full rounded-md inline-flex items-center justify-between px-5 h-12 bg-[#111315] hover:bg-[#D94318] text-[#F4F3EF] font-mono text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer"
                  >
                    <span>Configure RFQ for {active.shortName}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
