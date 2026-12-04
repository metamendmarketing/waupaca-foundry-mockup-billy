"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import {
  HERO_METRICS,
  PROCESS_STAGES,
  SUSTAINABILITY_STATS,
} from "@/data/foundryData";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { AlloyMatrix } from "./AlloyMatrix";
import { MarketsMatrix } from "./MarketsMatrix";
import { PlantNetwork } from "./PlantNetwork";
import { RfqDrawer, SpecSheetModal } from "./RfqDrawer";

export function HomeClient() {
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqPreset, setRfqPreset] = useState<{
    alloy?: string;
    market?: string;
  }>({});
  const [specSheetOpen, setSpecSheetOpen] = useState(false);

  const openRfq = (preset?: { alloy?: string; market?: string }) => {
    setRfqPreset(preset ?? {});
    setRfqOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EF] text-[#111315]">
      <Navbar
        onOpenRfq={openRfq}
        onOpenSpecSheet={() => setSpecSheetOpen(true)}
      />

      <main className="flex-1">
        {/* HERO — COMPANY-WIDE VALUE PROP + MODULAR SWISS SPLIT */}
        <section className="border-b-2 border-[#111315] swiss-grid-bg">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left Company-Wide Editorial Card */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                <div className="flex-1 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                  <h1 className="font-[family-name:var(--font-space-grotesk)] text-[38px] sm:text-[52px] xl:text-[62px] font-bold tracking-[-0.035em] uppercase leading-[0.98] text-[#111315] mb-6">
                    Precision Iron
                    <br />
                    <span className="text-[#4E545C]">Engineered</span> at Scale
                  </h1>

                  <p className="text-[16px] sm:text-[17px] text-[#3B4047] leading-relaxed max-w-xl mb-8">
                    For more than 150 years, global OEMs have relied on Waupaca
                    Foundry for vertically integrated iron casting—uniting
                    metallurgical engineering, domestic production scale, and
                    unified quality across six U.S. facilities.
                  </p>

                  {/* Primary Action Row */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openRfq()}
                      className="inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-md bg-[#D94318] hover:bg-[#B93510] text-white font-mono text-xs font-semibold uppercase tracking-[0.09em] transition-colors cursor-pointer"
                    >
                      <span>Request a Quote</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <Link
                      href="/iron-castings"
                      className="inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-md bg-[#F4F3EF] hover:bg-[#111315] text-[#111315] hover:text-[#F4F3EF] border-2 border-[#111315] font-mono text-xs font-semibold uppercase tracking-[0.09em] transition-colors"
                    >
                      <span>Explore Iron Castings</span>
                      <ArrowDownRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Company-Wide Metric Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  {HERO_METRICS.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-4"
                    >
                      <div className="font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-bold tracking-[-0.02em] text-[#111315] tabular-nums">
                        {m.value}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#D94318] font-semibold mt-1">
                        {m.label}
                      </div>
                      <div className="text-[11.5px] text-[#4E545C] mt-0.5 leading-snug">
                        {m.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Studio Specimen Card (Company-Wide Framing) */}
              <div className="lg:col-span-5 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] overflow-hidden flex flex-col">
                <div className="px-5 py-3 border-b-2 border-[#111315] bg-[#FFFFFF] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-[#4E545C]">
                  <span>WAUPACA FOUNDRY // U.S.A.</span>
                  <span className="text-[#111315] font-semibold">
                    MELT TO FINAL INSPECTION
                  </span>
                </div>

                <div className="relative flex-1 min-h-[280px] sm:min-h-[380px] lg:min-h-0 overflow-hidden bg-[#EAE8E2]">
                  <img
                    src="/images/hero-casting-original-centered.jpg"
                    alt="Precision-engineered iron differential and gearbox housing showcasing Waupaca Foundry metallurgical craft"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="px-5 py-4 border-t-2 border-[#111315] bg-[#FFFFFF] flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#D94318] font-semibold">
                      SINGLE-SOURCE ACCOUNTABILITY
                    </div>
                    <div className="text-xs text-[#4E545C] mt-0.5">
                      Engineering, casting, machining, and metallurgy under one
                      roof.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSpecSheetOpen(true)}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 h-9 rounded-md border-2 border-[#111315] hover:bg-[#111315] hover:text-white font-mono text-[10px] uppercase tracking-[0.08em] transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Overview</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 01: INTERACTIVE ALLOY & MATERIAL SPEC MATRIX */}
        <AlloyMatrix onSelectAlloyRfq={(alloy) => openRfq({ alloy })} />

        {/* SECTION 02: VERTICAL INTEGRATION — MELT TO FINAL INSPECTION */}
        <section
          id="capabilities"
          className="border-b-2 border-[#111315] bg-[#EAE8E2] scroll-mt-24"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            {/* Header */}
            <div className="pb-8 mb-8 border-b-2 border-[#111315]">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
                02 / VERTICALLY INTEGRATED MANUFACTURING
              </p>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] uppercase text-[#111315] leading-[1.02] mb-4">
                One Partner from Melt to Machined
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#3B4047] max-w-2xl leading-relaxed">
                Eliminate multi-vendor handoffs and lead-time drift. Every
                stage—from solidification modeling to final CMM release—operates
                under one unified quality system.
              </p>
            </div>

            {/* 4-Stage Modular Process Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
              {PROCESS_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="font-mono text-xs font-bold text-[#D94318]">
                        STAGE {stage.step}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.06em] px-2.5 py-0.5 rounded-md bg-[#F4F3EF] border-2 border-[#D6D3CB] text-[#111315]">
                        {stage.metric}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold uppercase tracking-[-0.015em] text-[#111315] mb-3">
                      {stage.title}
                    </h3>
                    <p className="text-[13.5px] text-[#4E545C] leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Architectural Editorial Photo Pair */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] overflow-hidden flex flex-col">
                <div className="aspect-[16/10] lg:aspect-auto lg:h-[430px] w-full overflow-hidden bg-[#1A1D21]">
                  <img
                    src="/images/automated-pour-doc.jpg"
                    alt="Automated molten iron pouring station with foundry operator in full PPE monitoring green-sand flask molds"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-6 py-4 lg:h-[88px] border-t-2 border-[#111315] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FFFFFF]">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#D94318] font-semibold">
                      FIG 01 // AUTOMATED MOLDING & POURING
                    </span>
                    <p className="text-xs text-[#4E545C] mt-0.5 leading-snug">
                      High-density green sand lines with real-time melt
                      spectrometry and automated pour control.
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-[#111315] shrink-0">
                    9,500+ TONS/DAY
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] overflow-hidden flex flex-col">
                <div className="aspect-[4/3] lg:aspect-auto lg:h-[430px] w-full overflow-hidden bg-[#EAE8E2]">
                  <img
                    src="/images/precision-machining.jpg"
                    alt="Precision-machined cast iron components undergoing CMM ruby-probe inspection on a granite surface plate"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-6 py-4 lg:h-[88px] border-t-2 border-[#111315] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FFFFFF]">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#D94318] font-semibold">
                      FIG 02 // METROLOGY & CNC FINISHING
                    </span>
                    <p className="text-xs text-[#4E545C] mt-0.5 leading-snug">
                      Turnkey CNC machining, ultrasonic nodularity checks, and
                      automated CMM verification.
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-[#111315] shrink-0">
                    IATF 16949
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: MARKETS & COMPONENT DIRECTORY */}
        <MarketsMatrix onSelectMarketRfq={(market) => openRfq({ market })} />

        {/* SECTION 04: CIRCULAR METALLURGY & SUSTAINABILITY */}
        <section
          id="sustainability"
          className="border-b-2 border-[#111315] bg-[#F4F3EF] scroll-mt-24"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left Narrative + Impact Grid */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                <div className="rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-7 sm:p-10">
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
                    04 / CIRCULAR METALLURGY & ENVIRONMENTAL STEWARDSHIP
                  </p>
                  <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold tracking-[-0.03em] uppercase text-[#111315] leading-[1.04] mb-4">
                    Iron Casting Built for a Circular Economy
                  </h2>
                  <p className="text-[15px] text-[#4E545C] leading-relaxed max-w-xl">
                    Modern iron casting is inherently circular. Waupaca Foundry
                    pairs industrial-scale scrap metal remelting with ISO 50001
                    energy management, closed-loop water conservation, and
                    nation-leading beneficial foundry sand reuse.
                  </p>
                </div>

                {/* 4 Impact Proof Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                  {SUSTAINABILITY_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border-2 border-[#C8C4BA] bg-[#FFFFFF] p-6"
                    >
                      <div className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#111315] tabular-nums">
                        {stat.metric}
                      </div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#D94318] font-semibold mt-1 mb-2">
                        {stat.label}
                      </div>
                      <p className="text-[13px] text-[#4E545C] leading-relaxed">
                        {stat.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Material Study Still Photograph */}
              <div className="lg:col-span-5 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] overflow-hidden flex flex-col">
                <div className="px-5 py-3 border-b-2 border-[#111315] bg-[#FFFFFF] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-[#4E545C]">
                  <span>FIG 03 // CLOSED-LOOP MATERIAL STUDY</span>
                  <span className="text-[#111315] font-semibold">
                    AFS GREEN FOUNDRY
                  </span>
                </div>
                <div className="flex-1 min-h-[280px] sm:min-h-[360px] overflow-hidden bg-[#F2F1EC]">
                  <img
                    src="/images/circular-metallurgy.jpg"
                    alt="Swiss material study showing compacted recycled steel scrap, reclaimed foundry molding sand, and a finished machined ductile iron casting"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 border-t-2 border-[#111315] bg-[#FFFFFF]">
                  <div className="grid grid-cols-3 gap-2.5 font-mono text-[10px] uppercase tracking-[0.06em]">
                    <div className="rounded-md border-2 border-[#D6D3CB] p-2.5 bg-[#F4F3EF]">
                      <div className="text-[#D94318] font-semibold">01 INPUT</div>
                      <div className="text-[#111315] mt-0.5">Recycled Scrap</div>
                    </div>
                    <div className="rounded-md border-2 border-[#D6D3CB] p-2.5 bg-[#F4F3EF]">
                      <div className="text-[#D94318] font-semibold">02 MOLD</div>
                      <div className="text-[#111315] mt-0.5">Reused Sand</div>
                    </div>
                    <div className="rounded-md border-2 border-[#D6D3CB] p-2.5 bg-[#F4F3EF]">
                      <div className="text-[#D94318] font-semibold">03 OUTPUT</div>
                      <div className="text-[#111315] mt-0.5">Precision Iron</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05: NORTH AMERICAN PLANT NETWORK (DARK STRUCTURAL BAND) */}
        <PlantNetwork />

        {/* SECTION 06: DIRECT ENGINEERING CTA BAND */}
        <section className="bg-[#F4F3EF] border-b-2 border-[#111315]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
                  <ShieldCheck className="w-4 h-4" />
                  <span>START AN ENGINEERING REVIEW</span>
                </div>
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold tracking-[-0.03em] uppercase text-[#111315] leading-[1.04] mb-3">
                  Ready to Quote a Casting or Convert a Weldment?
                </h2>
                <p className="text-[15px] text-[#4E545C] leading-relaxed">
                  Connect directly with Waupaca Foundry metallurgists and
                  manufacturing engineers for alloy selection, lightweighting
                  analysis, and North American capacity planning.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => openRfq()}
                  className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-md bg-[#D94318] hover:bg-[#B93510] text-white font-mono text-xs font-semibold uppercase tracking-[0.09em] transition-colors cursor-pointer"
                >
                  <span>Launch Technical RFQ</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSpecSheetOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-md border-2 border-[#111315] bg-[#F4F3EF] hover:bg-[#111315] hover:text-white text-[#111315] font-mono text-xs font-semibold uppercase tracking-[0.09em] transition-colors cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Capabilities Sheet</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        onOpenRfq={() => openRfq()}
        onOpenSpecSheet={() => setSpecSheetOpen(true)}
      />

      {/* Interactive Overlays */}
      <RfqDrawer
        open={rfqOpen}
        onClose={() => setRfqOpen(false)}
        initialAlloy={rfqPreset.alloy}
        initialMarket={rfqPreset.market}
      />
      <SpecSheetModal
        open={specSheetOpen}
        onClose={() => setSpecSheetOpen(false)}
      />
    </div>
  );
}
