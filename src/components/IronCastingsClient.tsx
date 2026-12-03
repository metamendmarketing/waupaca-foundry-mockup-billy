"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Check, FileText, ShieldCheck, X } from "lucide-react";
import {
  CASE_STUDIES,
  ENGINEERING_PILLARS,
  IRON_CASTING_MARKETS,
  QUALITY_MANAGEMENT_SYSTEMS,
  SUPPLY_CHAIN_PROMISES,
  type CaseStudyItem,
} from "@/data/ironCastingsData";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { RfqDrawer, SpecSheetModal } from "./RfqDrawer";

export function IronCastingsClient() {
  const [selectedMarketId, setSelectedMarketId] = useState(
    IRON_CASTING_MARKETS[0].id
  );
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudyItem | null>(
    null
  );
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqPreset, setRfqPreset] = useState<{
    alloy?: string;
    market?: string;
  }>({});
  const [specSheetOpen, setSpecSheetOpen] = useState(false);

  const selectedMarket =
    IRON_CASTING_MARKETS.find((m) => m.id === selectedMarketId) ??
    IRON_CASTING_MARKETS[0];

  const openRfq = (preset?: { alloy?: string; market?: string }) => {
    setRfqPreset(preset ?? {});
    setRfqOpen(true);
  };

  useEffect(() => {
    if (!activeCaseStudy) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCaseStudy(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCaseStudy]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3EF] text-[#111315]">
      <Navbar
        onOpenRfq={openRfq}
        onOpenSpecSheet={() => setSpecSheetOpen(true)}
      />

      <main className="flex-1">
        {/* HERO — SUPPLY CHAIN RESILIENCE & CASTING PORTFOLIO */}
        <section className="border-b-2 border-[#111315] swiss-grid-bg">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              {/* Left Hero Card + 4 Supply Chain Promises */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                <div className="flex-1 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                  <nav
                    aria-label="Breadcrumb"
                    className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#6E747D] mb-5 flex items-center gap-2"
                  >
                    <Link
                      href="/"
                      className="hover:text-[#111315] transition-colors"
                    >
                      Home
                    </Link>
                    <span>/</span>
                    <span className="text-[#D94318] font-medium">
                      Iron Castings
                    </span>
                  </nav>

                  <h1 className="font-[family-name:var(--font-space-grotesk)] text-[38px] sm:text-[52px] xl:text-[60px] font-bold tracking-[-0.035em] uppercase leading-[0.98] text-[#111315] mb-6">
                    Build a Resilient
                    <br />
                    <span className="text-[#4E545C]">Iron</span> Supply Chain
                  </h1>

                  <p className="text-[16px] sm:text-[17px] text-[#3B4047] leading-relaxed max-w-xl mb-8">
                    The world&apos;s leading OEMs rely on Waupaca Foundry for
                    consistent gray iron, ductile iron, high-strength ductile,
                    and austempered ductile iron castings—backed by true U.S.
                    capacity and zero-compromise process control.
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openRfq()}
                      className="inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-md bg-[#D94318] hover:bg-[#B93510] text-white font-mono text-xs font-semibold uppercase tracking-[0.09em] transition-colors cursor-pointer"
                    >
                      <span>Request a Quote</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    <a
                      href="#case-studies"
                      className="inline-flex items-center justify-center gap-2.5 px-7 h-12 rounded-md bg-[#F4F3EF] hover:bg-[#111315] text-[#111315] hover:text-[#F4F3EF] border-2 border-[#111315] font-mono text-xs font-semibold uppercase tracking-[0.09em] transition-colors"
                    >
                      <span>View Case Studies</span>
                      <ArrowDownRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* 4 Supply Chain Promises */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {SUPPLY_CHAIN_PROMISES.map((promise) => (
                    <div
                      key={promise.index}
                      className="rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-4 flex flex-col justify-between"
                    >
                      <div>
                        <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#D94318] mb-1.5">
                          {promise.index}
                        </div>
                        <div className="font-[family-name:var(--font-space-grotesk)] text-[14px] font-bold uppercase tracking-[-0.015em] text-[#111315] leading-snug mb-1.5">
                          {promise.title}
                        </div>
                      </div>
                      <p className="text-[12px] text-[#4E545C] leading-snug">
                        {promise.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Centered Studio Hero Card */}
              <div className="lg:col-span-5 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] overflow-hidden flex flex-col">
                <div className="px-5 py-3 border-b-2 border-[#111315] bg-[#FFFFFF] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-[#4E545C]">
                  <span>IRON CASTINGS PORTFOLIO</span>
                  <span className="text-[#111315] font-semibold">
                    CAST & MACHINED
                  </span>
                </div>

                <div className="relative flex-1 min-h-[300px] sm:min-h-[400px] lg:min-h-0 overflow-hidden bg-[#EAE8E2]">
                  <img
                    src="/images/iron-castings-hero.jpg"
                    alt="Waupaca Foundry gray iron brake rotor, ductile iron steering knuckle, and machined wheel hub on a stone pedestal"
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="px-5 py-4 border-t-2 border-[#111315] bg-[#FFFFFF] flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#D94318] font-semibold">
                      CONCEPT TO PRODUCTION LAUNCH
                    </div>
                    <div className="text-xs text-[#4E545C] mt-0.5">
                      Consistent cast and finished components engineered for
                      supply chain confidence.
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

        {/* SECTION 01: MOLDING, PROCESS CONTROL & ENGINEERING COLLABORATION */}
        <section className="border-b-2 border-[#111315] bg-[#EAE8E2]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="pb-8 mb-8 border-b-2 border-[#111315]">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
                01 / PROCESS CONTROL & ENGINEERING COLLABORATION
              </p>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] uppercase text-[#111315] leading-[1.02] mb-4">
                Stability Built Into Every Process
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#3B4047] max-w-2xl leading-relaxed">
                You face year-over-year cost targets with zero room for quality
                escapes or delivery delays. From vertical molding machines
                designed and maintained in-house to joint VA/VE engineering, our
                entire operation is built for predictable launches.
              </p>
            </div>

            {/* 4 Core Process Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
              {ENGINEERING_PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-xs font-bold text-[#D94318]">
                        {pillar.index}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#6E747D]">
                        {pillar.spec}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold uppercase tracking-[-0.015em] text-[#111315] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-[13.5px] text-[#4E545C] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Architectural Molding Line Photo + Quality & Field Support Card */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-7 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] overflow-hidden flex flex-col">
                <div className="aspect-[16/10] lg:aspect-auto lg:flex-1 w-full overflow-hidden bg-[#1A1D21]">
                  <img
                    src="/images/molding-vertical-line.jpg"
                    alt="Automated green-sand molding and 3D-printed sand core line inside a Waupaca Foundry plant"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-6 py-4 border-t-2 border-[#111315] flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FFFFFF]">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#D94318] font-semibold">
                      IN-HOUSE MOLDING & CORE AUTOMATION
                    </span>
                    <p className="text-xs text-[#4E545C] mt-0.5 leading-snug">
                      Proprietary vertical molding, automated core setting, and
                      3D-printed sand core integration.
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-[#111315] shrink-0">
                    TRUE CAPACITY
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#D94318] mb-2">
                    QUALITY & IN-PERSON FIELD SUPPORT
                  </p>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold uppercase tracking-[-0.02em] text-[#111315] mb-3">
                    Certified Systems & On-Site Engineers
                  </h3>
                  <p className="text-[14px] text-[#4E545C] leading-relaxed mb-6">
                    Every U.S. foundry and machining facility operates under
                    unified IATF and ISO systems—paired with key account
                    managers and field quality technicians who visit customer
                    plants in person.
                  </p>

                  <dl className="divide-y-2 divide-[#E4E1D8] border-t-2 border-[#E4E1D8]">
                    {QUALITY_MANAGEMENT_SYSTEMS.map((sys) => (
                      <div
                        key={sys.code}
                        className="py-3 flex items-baseline justify-between gap-4"
                      >
                        <dt className="font-mono text-xs font-semibold text-[#111315]">
                          {sys.code}
                        </dt>
                        <dd className="text-xs text-[#4E545C] text-right">
                          {sys.scope}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="pt-5 mt-5 border-t-2 border-[#111315] flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#4E545C]">
                    Need alloy mechanical specs?
                  </span>
                  <Link
                    href="/#materials"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#D94318] hover:text-[#111315] transition-colors"
                  >
                    <span>Alloy Matrix</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: ALL 8 OFFICIAL IRON CASTING MARKETS (SIDE-BY-SIDE SPLIT) */}
        <section
          id="iron-markets"
          className="border-b-2 border-[#111315] bg-[#FFFFFF] scroll-mt-24"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="pb-8 mb-8 border-b-2 border-[#111315]">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
                02 / MARKETS SERVED
              </p>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] uppercase text-[#111315] leading-[1.02] mb-4">
                Iron Castings Across Eight Core Industries
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#3B4047] max-w-2xl leading-relaxed">
                Select any market on the left to review typical cast components,
                alloys deployed, and production focus in the summary panel.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              {/* Left: 2x4 Clickable Market Cards */}
              <div
                className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5"
                role="tablist"
                aria-label="Iron casting markets"
              >
                {IRON_CASTING_MARKETS.map((market) => {
                  const isSelected = market.id === selectedMarket.id;
                  return (
                    <button
                      key={market.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedMarketId(market.id)}
                      className={`text-left p-5 rounded-lg border-2 transition-colors cursor-pointer flex flex-col justify-between min-h-[148px] relative overflow-hidden ${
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
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span
                            className={`font-mono text-xs tracking-[0.1em] ${
                              isSelected ? "text-[#D94318]" : "text-[#6E747D]"
                            }`}
                          >
                            {market.index}
                          </span>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-[0.08em] ${
                              isSelected ? "text-[#D94318]" : "text-[#6E747D]"
                            }`}
                          >
                            {isSelected ? "VIEWING →" : "VIEW →"}
                          </span>
                        </div>
                        <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold uppercase tracking-[-0.02em] mb-1.5">
                          {market.name}
                        </h3>
                        <p
                          className={`text-[13px] leading-snug ${
                            isSelected ? "text-[#C5C9D0]" : "text-[#4E545C]"
                          }`}
                        >
                          {market.summary}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right: Persistent Non-Interactive Industry Profile */}
              <div
                className="lg:col-span-5 lg:sticky lg:top-24 rounded-lg border-2 border-[#111315] bg-[#F4F3EF] p-6 sm:p-8 flex flex-col justify-between"
                role="tabpanel"
                aria-label={`${selectedMarket.name} details`}
              >
                <div>
                  <div className="pb-6 border-b-2 border-[#D6D3CB]">
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#D94318] mb-2">
                      {selectedMarket.index} / INDUSTRY OVERVIEW
                    </p>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#111315] mb-3">
                      {selectedMarket.name}
                    </h3>
                    <p className="text-[14px] text-[#4E545C] leading-relaxed">
                      {selectedMarket.summary}
                    </p>
                  </div>

                  <dl className="divide-y-2 divide-[#D6D3CB]">
                    <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6E747D] shrink-0">
                        Production Focus
                      </dt>
                      <dd className="text-xs font-semibold text-[#111315] sm:text-right">
                        {selectedMarket.highlight}
                      </dd>
                    </div>
                    <div className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6E747D] shrink-0">
                        Alloys Commonly Cast
                      </dt>
                      <dd className="font-mono text-xs font-medium text-[#111315] sm:text-right">
                        {selectedMarket.primaryAlloys.join("  ·  ")}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-5 border-t-2 border-[#D6D3CB]">
                    <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6E747D] mb-3">
                      Typical Cast Components
                    </div>
                    <ul className="divide-y divide-[#D6D3CB]">
                      {selectedMarket.components.map((comp, i) => (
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

                <div className="pt-6 mt-6 border-t-2 border-[#111315] space-y-2.5">
                  <button
                    type="button"
                    onClick={() => openRfq({ market: selectedMarket.name })}
                    className="w-full rounded-md inline-flex items-center justify-between px-5 h-12 bg-[#D94318] hover:bg-[#B93510] text-white font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors cursor-pointer"
                  >
                    <span>Request Quote for {selectedMarket.shortLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  {selectedMarket.id === "rail" && (
                    <Link
                      href="/iron-castings/rail"
                      className="w-full rounded-md inline-flex items-center justify-between px-5 h-11 border-2 border-[#111315] bg-[#FFFFFF] hover:bg-[#111315] text-[#111315] hover:text-[#F4F3EF] font-mono text-xs font-semibold uppercase tracking-[0.08em] transition-colors"
                    >
                      <span>View Rail Castings Page</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03: REAL CASE STUDIES — LIGHTWEIGHTING, VA/VE & SUSTAINABILITY */}
        <section
          id="case-studies"
          className="bg-[#111315] text-[#F4F3EF] border-b-2 border-[#2C313A] scroll-mt-24"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
            <div className="pb-8 mb-8 border-b-2 border-[#2C313A]">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
                03 / PROVEN OUTCOMES & CASE STUDIES
              </p>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] uppercase text-[#F4F3EF] leading-[1.02] mb-4">
                Lightweighting, Conversions & VA/VE in Practice
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#B8BEC7] max-w-2xl leading-relaxed">
                Real engineering and sustainability outcomes delivered alongside
                OEMs, Tier 1 suppliers, and local manufacturing communities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {CASE_STUDIES.map((study, idx) => (
                <article
                  key={study.id}
                  className="rounded-lg border-2 border-[#2E343E] hover:border-[#5C6575] bg-[#171B20] p-6 sm:p-8 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4 font-mono text-[11px] uppercase tracking-[0.1em]">
                      <span className="text-[#D94318] font-semibold">
                        0{idx + 1} · {study.category}
                      </span>
                      <span className="text-[#8D939C]">{study.market}</span>
                    </div>

                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold uppercase tracking-[-0.015em] text-white leading-snug mb-3">
                      {study.title}
                    </h3>

                    <p className="text-[14px] text-[#B8BEC7] leading-relaxed mb-6">
                      {study.summary}
                    </p>
                  </div>

                  <div className="pt-5 border-t-2 border-[#2C313A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#868D98]">
                        KEY RESULT
                      </div>
                      <div className="text-xs font-medium text-[#F4F3EF] mt-0.5">
                        {study.outcome}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveCaseStudy(study)}
                      className="shrink-0 inline-flex items-center gap-2 px-4 h-10 rounded-md border-2 border-[#3E4552] hover:border-[#D94318] hover:bg-[#D94318] text-[#F4F3EF] font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer"
                    >
                      <span>Read Brief</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 04: DIRECT ENGINEERING CTA */}
        <section className="bg-[#F4F3EF] border-b-2 border-[#111315]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
            <div className="rounded-lg border-2 border-[#111315] bg-[#FFFFFF] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
                  <ShieldCheck className="w-4 h-4" />
                  <span>DISCOVER THE POWER OF TRUE CAPACITY</span>
                </div>
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold tracking-[-0.03em] uppercase text-[#111315] leading-[1.04] mb-3">
                  Source Iron Castings with Supply Chain Confidence
                </h2>
                <p className="text-[15px] text-[#4E545C] leading-relaxed">
                  Share your part weight, alloy targets, or weldment conversion
                  goals with our engineering team to review North American
                  molding and machining capacity.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => openRfq()}
                  className="inline-flex items-center justify-center gap-2 px-7 h-12 rounded-md bg-[#D94318] hover:bg-[#B93510] text-white font-mono text-xs font-semibold uppercase tracking-[0.09em] transition-colors cursor-pointer"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 px-6 h-12 rounded-md border-2 border-[#111315] bg-[#F4F3EF] hover:bg-[#111315] hover:text-white text-[#111315] font-mono text-xs font-semibold uppercase tracking-[0.09em] transition-colors"
                >
                  <span>Back to Homepage</span>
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

      {/* Case Study Brief Modal */}
      {activeCaseStudy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/65 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          <div className="w-full max-w-2xl rounded-lg overflow-hidden bg-[#FFFFFF] border-2 border-[#111315] max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 bg-[#111315] text-[#F4F3EF] flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D94318]">
                  CASE STUDY // {activeCaseStudy.category}
                </div>
                <h2
                  id="case-study-modal-title"
                  className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold uppercase mt-0.5"
                >
                  {activeCaseStudy.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveCaseStudy(null)}
                className="w-9 h-9 rounded-md border-2 border-[#3E4552] hover:border-white flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Close case study"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <p className="text-[15px] text-[#3B4047] leading-relaxed">
                {activeCaseStudy.summary}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-4 border-y-2 border-[#E4E1D8]">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6E747D]">
                    Material / System
                  </dt>
                  <dd className="font-mono text-xs font-semibold text-[#111315] mt-1">
                    {activeCaseStudy.alloyUsed}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#6E747D]">
                    Measured Impact
                  </dt>
                  <dd className="text-xs font-semibold text-[#111315] mt-1">
                    {activeCaseStudy.outcome}
                  </dd>
                </div>
              </dl>

              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#6E747D] mb-3">
                  Engineering Highlights
                </div>
                <ul className="space-y-3">
                  {activeCaseStudy.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-2.5 text-[14px] text-[#111315] leading-relaxed"
                    >
                      <Check className="w-4 h-4 text-[#D94318] shrink-0 mt-1" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t-2 border-[#E4E1D8] flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(null)}
                  className="px-5 h-11 rounded-md border-2 border-[#111315] bg-[#F4F3EF] hover:bg-[#EAE8E2] text-[#111315] font-mono text-xs uppercase tracking-[0.08em] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const study = activeCaseStudy;
                    setActiveCaseStudy(null);
                    openRfq({
                      alloy: study.alloyUsed.includes("Iron")
                        ? study.alloyUsed
                        : undefined,
                    });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 h-11 rounded-md bg-[#D94318] hover:bg-[#B93510] text-white font-mono text-xs font-semibold uppercase tracking-[0.08em] cursor-pointer"
                >
                  <span>Discuss a Similar Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
