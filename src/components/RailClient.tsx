"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, FileText, ShieldCheck } from "lucide-react";
import {
  RAIL_COMPONENT_GROUPS,
  RAIL_GRADES,
  RAIL_HERO_HIGHLIGHTS,
  RAIL_VALUE_SERVICES,
} from "@/data/railData";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { RfqDrawer, SpecSheetModal } from "./RfqDrawer";

export function RailClient() {
  const [selectedGroupId, setSelectedGroupId] = useState(
    RAIL_COMPONENT_GROUPS[0].id
  );
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqPreset, setRfqPreset] = useState<{
    alloy?: string;
    market?: string;
  }>({ market: "Rail" });
  const [specSheetOpen, setSpecSheetOpen] = useState(false);

  const selectedGroup =
    RAIL_COMPONENT_GROUPS.find((g) => g.id === selectedGroupId) ??
    RAIL_COMPONENT_GROUPS[0];

  const openRfq = (preset?: { alloy?: string; market?: string }) => {
    setRfqPreset({ market: "Rail", ...preset });
    setRfqOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EF] text-[#111315]">
      <Navbar
        onOpenRfq={openRfq}
        onOpenSpecSheet={() => setSpecSheetOpen(true)}
      />

      <main className="flex-1">
        {/* HERO — RAIL TRANSPORT CASTING SOLUTIONS */}
        <section className="border-b-2 border-[#111315] swiss-grid-bg">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left Editorial Card + 4 Rail Highlights */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                <div className="flex-1 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                  <nav
                    aria-label="Breadcrumb"
                    className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6E747D] mb-5 flex flex-wrap items-center gap-2"
                  >
                    <Link
                      href="/"
                      className="hover:text-[#111315] transition-colors"
                    >
                      Home
                    </Link>
                    <span>/</span>
                    <Link
                      href="/iron-castings"
                      className="hover:text-[#111315] transition-colors"
                    >
                      Iron Castings
                    </Link>
                    <span>/</span>
                    <span className="text-[#D94318] font-medium">Rail</span>
                  </nav>

                  <h1 className="font-[family-name:var(--font-space-grotesk)] text-[38px] sm:text-[52px] xl:text-[60px] font-bold tracking-[-0.035em] uppercase leading-[0.98] text-[#111315] mb-6">
                    Iron Castings for
                    <br />
                    <span className="text-[#4E545C]">Rail</span> Transport
                  </h1>

                  <p className="text-[16px] sm:text-[17px] text-[#3B4047] leading-relaxed max-w-xl mb-8">
                    Trusted by passenger and freight rail manufacturers to keep
                    locomotives and rail cars in continuous service—delivering
                    ductile, high-strength ductile, and austempered ductile iron
                    castings built for heavier loads over greater distances.
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openRfq()}
                      className="inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-md bg-[#D94318] hover:bg-[#B93510] text-white font-mono text-xs font-semibold uppercase tracking-[0.09em] transition-colors cursor-pointer"
                    >
                      <span>Request Rail Quote</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <a
                      href="#rail-components"
                      className="inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-md bg-[#F4F3EF] hover:bg-[#111315] text-[#111315] hover:text-[#F4F3EF] border-2 border-[#111315] font-mono text-xs font-semibold uppercase tracking-[0.09em] transition-colors"
                    >
                      <span>Explore Rail Components</span>
                      <ArrowDownRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* 4 Rail Program Pillars */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  {RAIL_HERO_HIGHLIGHTS.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-4"
                    >
                      <div className="font-[family-name:var(--font-space-grotesk)] text-[14px] sm:text-[15px] font-bold tracking-[-0.02em] text-[#111315]">
                        {item.value}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#D94318] font-semibold mt-1">
                        {item.label}
                      </div>
                      <div className="text-[11.5px] text-[#4E545C] mt-0.5 leading-snug">
                        {item.sub}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Centered Studio Hero Card */}
              <div className="lg:col-span-5 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] overflow-hidden flex flex-col">
                <div className="px-5 py-3 border-b-2 border-[#111315] bg-[#FFFFFF] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-[#4E545C]">
                  <span>RAIL TRANSPORT SOLUTIONS</span>
                  <span className="text-[#111315] font-semibold">
                    FREIGHT & PASSENGER
                  </span>
                </div>

                <div className="relative flex-1 min-h-[300px] sm:min-h-[400px] lg:min-h-0 overflow-hidden bg-[#EAE8E2]">
                  <img
                    src="/images/rail-hero-castings.jpg"
                    alt="Heavy-duty ductile iron railcar axle bearing adapter housing and locomotive brake head casting on a pale stone pedestal"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="px-5 py-4 border-t-2 border-[#111315] bg-[#FFFFFF] flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#D94318] font-semibold">
                      HIGH-DUTY RAIL RELIABILITY
                    </div>
                    <div className="text-xs text-[#4E545C] mt-0.5">
                      Engine, axle, suspension, coupling, and braking systems
                      cast across U.S. plants.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSpecSheetOpen(true)}
                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 h-9 rounded-md border-2 border-[#111315] hover:bg-[#111315] hover:text-white font-mono text-[10px] uppercase tracking-[0.08em] transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Specs</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 01: RAIL COMPONENT SYSTEMS (SIDE-BY-SIDE INTERACTIVE DIRECTORY) */}
        <section
          id="rail-components"
          className="border-b-2 border-[#111315] bg-[#FFFFFF] scroll-mt-24"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="pb-8 mb-8 border-b-2 border-[#111315]">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
                01 / RAIL COMPONENT PORTFOLIO
              </p>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] uppercase text-[#111315] leading-[1.02] mb-4">
                Engineered Across Four Rail Systems
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#3B4047] max-w-2xl leading-relaxed">
                Select a rail system on the left to inspect representative iron
                castings, alloy selections, operating demands, and turnkey
                finishing scope.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left: 2x2 Grid of the 4 Official Rail Component Categories */}
              <div
                className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
                role="tablist"
                aria-label="Rail component systems"
              >
                {RAIL_COMPONENT_GROUPS.map((group) => {
                  const isSelected = group.id === selectedGroup.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedGroupId(group.id)}
                      className={`text-left p-6 rounded-lg border-2 transition-colors cursor-pointer flex flex-col justify-between min-h-[215px] relative overflow-hidden ${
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
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <span
                            className={`font-mono text-xs tracking-[0.1em] ${
                              isSelected ? "text-[#D94318]" : "text-[#6E747D]"
                            }`}
                          >
                            {group.index}
                          </span>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-[0.08em] ${
                              isSelected ? "text-[#D94318]" : "text-[#6E747D]"
                            }`}
                          >
                            {isSelected ? "VIEWING →" : "VIEW DETAILS →"}
                          </span>
                        </div>
                        <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold uppercase tracking-[-0.02em] mb-2.5">
                          {group.name}
                        </h3>
                        <p
                          className={`text-[13.5px] leading-relaxed ${
                            isSelected ? "text-[#C5C9D0]" : "text-[#4E545C]"
                          }`}
                        >
                          {group.summary}
                        </p>
                      </div>

                      <div
                        className={`mt-5 pt-3 border-t border-current/15 font-mono text-[10px] uppercase tracking-[0.06em] ${
                          isSelected ? "pl-1.5 text-[#A0A6AE]" : "text-[#6E747D]"
                        }`}
                      >
                        {group.alloys.join(" · ")}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right: Persistent Non-Interactive Detail Panel */}
              <div
                className="lg:col-span-5 rounded-lg border-2 border-[#111315] bg-[#F4F3EF] p-6 sm:p-8 flex flex-col justify-between"
                role="tabpanel"
                aria-label={`${selectedGroup.name} details`}
              >
                <div>
                  <div className="pb-6 border-b-2 border-[#D6D3CB]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#D94318] mb-2">
                      {selectedGroup.index} / RAIL SYSTEM OVERVIEW
                    </p>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#111315] mb-3">
                      {selectedGroup.name}
                    </h3>
                    <p className="text-[14px] text-[#4E545C] leading-relaxed">
                      {selectedGroup.summary}
                    </p>
                  </div>

                  <dl className="divide-y-2 divide-[#D6D3CB]">
                    <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6E747D] shrink-0">
                        Alloys Cast
                      </dt>
                      <dd className="font-mono text-xs font-medium text-[#111315] sm:text-right">
                        {selectedGroup.alloys.join("  ·  ")}
                      </dd>
                    </div>
                    <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6E747D] shrink-0">
                        Service Demands
                      </dt>
                      <dd className="text-xs font-semibold text-[#111315] sm:text-right">
                        {selectedGroup.operatingDemands}
                      </dd>
                    </div>
                    <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6E747D] shrink-0">
                        Value-Added Scope
                      </dt>
                      <dd className="text-xs text-[#4E545C] sm:text-right">
                        {selectedGroup.valueAdded}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-5 border-t-2 border-[#D6D3CB]">
                    <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6E747D] mb-3">
                      Representative Rail Castings
                    </div>
                    <ul className="divide-y divide-[#D6D3CB]">
                      {selectedGroup.parts.map((part, i) => (
                        <li
                          key={part}
                          className="py-2.5 flex items-baseline gap-3 text-[14px] text-[#111315]"
                        >
                          <span className="font-mono text-[11px] font-semibold text-[#D94318] shrink-0">
                            0{i + 1}
                          </span>
                          <span className="font-medium">{part}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t-2 border-[#111315]">
                  <button
                    type="button"
                    onClick={() =>
                      openRfq({
                        market: "Rail",
                        alloy: selectedGroup.alloys[0].includes("ADI")
                          ? "Austempered Ductile Iron"
                          : selectedGroup.alloys[0],
                      })
                    }
                    className="w-full rounded-md inline-flex items-center justify-between px-5 h-12 bg-[#D94318] hover:bg-[#B93510] text-white font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                  >
                    <span>Quote {selectedGroup.shortLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: RAIL METALLURGY & VALUE-ADDED SUPPLY CHAIN SERVICES */}
        <section className="border-b-2 border-[#111315] bg-[#EAE8E2]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="pb-8 mb-8 border-b-2 border-[#111315]">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
                02 / RAIL METALLURGY & VALUE-ADDED SERVICES
              </p>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] uppercase text-[#111315] leading-[1.02] mb-4">
                Simpler Supply Chains from Simulation to Paint
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#3B4047] max-w-2xl leading-relaxed">
                Waupaca Foundry pairs high-strength ductile and austempered iron
                grades with pre-tooling flow simulation, machining, assembly,
                heat treating, and paint services—reducing time and total cost
                to market.
              </p>
            </div>

            {/* 3 Core Rail Alloy Grade Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
              {RAIL_GRADES.map((grade) => (
                <div
                  key={grade.name}
                  className="rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-6 sm:p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3 font-mono text-[11px] uppercase tracking-[0.08em]">
                      <span className="text-[#D94318] font-semibold">
                        {grade.code}
                      </span>
                      <span className="text-[#111315] font-semibold tabular-nums">
                        {grade.strengthFocus}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold uppercase tracking-[-0.02em] text-[#111315] mb-1">
                      {grade.name}
                    </h3>
                    <p className="font-mono text-[11px] text-[#6E747D] mb-4">
                      {grade.standard}
                    </p>
                    <p className="text-[14px] text-[#4E545C] leading-relaxed mb-5">
                      {grade.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t-2 border-[#E4E1D8]">
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6E747D] mb-1">
                      RAIL APPLICATIONS
                    </div>
                    <div className="text-xs font-medium text-[#111315]">
                      {grade.railUses}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Architectural Machining Photo + 4 Value-Added Services */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-6 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] overflow-hidden flex flex-col">
                <div className="aspect-[16/10] lg:aspect-auto lg:flex-1 w-full overflow-hidden bg-[#1A1D21]">
                  <img
                    src="/images/rail-machining-line.jpg"
                    alt="Machined ductile iron railcar axle housings and finished primer-coated rail castings staged inside a Waupaca facility"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-6 py-4 border-t-2 border-[#111315] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FFFFFF]">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#D94318] font-semibold">
                      TURNKEY RAIL FINISHING
                    </span>
                    <p className="text-xs text-[#4E545C] mt-0.5 leading-snug">
                      Precision CNC machining, heat treating, sub-assembly, and
                      industrial paint ready for OEM delivery.
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-[#111315] shrink-0">
                    U.S. BUILT
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {RAIL_VALUE_SERVICES.map((svc) => (
                  <div
                    key={svc.index}
                    className="rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-xs font-bold text-[#D94318]">
                          {svc.index}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#6E747D]">
                          {svc.detail}
                        </span>
                      </div>
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold uppercase tracking-[-0.015em] text-[#111315] mb-2.5">
                        {svc.title}
                      </h3>
                      <p className="text-[13.5px] text-[#4E545C] leading-relaxed">
                        {svc.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: DARK BAND — BUILT TO HAUL HEAVIER LOADS */}
        <section className="bg-[#111315] text-[#F4F3EF] border-b-2 border-[#2C313A]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="pb-8 mb-8 border-b-2 border-[#2C313A]">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
                03 / RAIL SUPPLY CHAIN ADVANTAGE
              </p>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] uppercase text-[#F4F3EF] leading-[1.02] mb-4">
                Helping Railroads Haul Heavier Loads Over Greater Distances
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#B8BEC7] max-w-2xl leading-relaxed">
                Rail equipment manufacturers count on Waupaca Foundry&apos;s U.S.
                multi-plant footprint, metallurgical expertise, and VA/VE
                discipline to improve productivity, safety, and long-term
                service reliability.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-lg border-2 border-[#2E343E] bg-[#171B20] p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs text-[#D94318] font-semibold mb-3">
                    01 · MULTI-PLANT U.S. CAPACITY
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold uppercase text-white mb-2.5">
                    Domestic Manufacturing Network
                  </h3>
                  <p className="text-[14px] text-[#B8BEC7] leading-relaxed mb-6">
                    Five U.S. iron foundries across Wisconsin, Indiana, and
                    Tennessee plus dedicated machining operations protect rail
                    schedules against single-plant risk.
                  </p>
                </div>
                <Link
                  href="/#facilities"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#F4F3EF] hover:text-[#D94318] transition-colors"
                >
                  <span>Inspect U.S. Facilities</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="rounded-lg border-2 border-[#2E343E] bg-[#171B20] p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs text-[#D94318] font-semibold mb-3">
                    02 · METALLURGICAL DEPTH
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold uppercase text-white mb-2.5">
                    Compare Full Alloy Specs
                  </h3>
                  <p className="text-[14px] text-[#B8BEC7] leading-relaxed mb-6">
                    Compare tensile strength, elongation, hardness, and damping
                    across Ductile Iron, High-Strength Ductile, ADI, CGI, and
                    Gray Iron.
                  </p>
                </div>
                <Link
                  href="/#materials"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#F4F3EF] hover:text-[#D94318] transition-colors"
                >
                  <span>Open Alloy Spec Matrix</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="rounded-lg border-2 border-[#2E343E] bg-[#171B20] p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs text-[#D94318] font-semibold mb-3">
                    03 · PROVEN VA/VE RESULTS
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold uppercase text-white mb-2.5">
                    Lightweighting & Conversions
                  </h3>
                  <p className="text-[14px] text-[#B8BEC7] leading-relaxed mb-6">
                    Explore how Waupaca collaborates with OEMs on weldment
                    conversions, weight reduction, and sustainable foundry
                    operations.
                  </p>
                </div>
                <Link
                  href="/iron-castings#case-studies"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-[#F4F3EF] hover:text-[#D94318] transition-colors"
                >
                  <span>Explore Case Studies</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: RAIL ENGINEERING CTA */}
        <section className="bg-[#F4F3EF] border-b-2 border-[#111315]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
                  <ShieldCheck className="w-4 h-4" />
                  <span>START A RAIL PROGRAM REVIEW</span>
                </div>
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold tracking-[-0.03em] uppercase text-[#111315] leading-[1.04] mb-3">
                  Expanding Your Rail Offering or Redesigning an Existing Part?
                </h2>
                <p className="text-[15px] text-[#4E545C] leading-relaxed">
                  Work directly with Waupaca Foundry rail casting engineers on
                  iron and sand flow simulation, alloy selection, and turnkey
                  machining and coating.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => openRfq()}
                  className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-md bg-[#D94318] hover:bg-[#B93510] text-white font-mono text-xs font-semibold uppercase tracking-[0.09em] transition-colors cursor-pointer"
                >
                  <span>Request Rail Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <Link
                  href="/iron-castings"
                  className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-md border-2 border-[#111315] bg-[#F4F3EF] hover:bg-[#111315] hover:text-white text-[#111315] font-mono text-xs font-semibold uppercase tracking-[0.09em] transition-colors"
                >
                  <span>All Iron Castings</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        onOpenRfq={() => openRfq()}
        onOpenSpecSheet={() => setSpecSheetOpen(true)}
      />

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
