"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, Printer, X } from "lucide-react";
import { ALLOY_SPECS } from "@/data/foundryData";
import { IRON_CASTING_MARKETS } from "@/data/ironCastingsData";

interface RfqDrawerProps {
  open: boolean;
  onClose: () => void;
  initialAlloy?: string;
  initialMarket?: string;
}

export function RfqDrawer({
  open,
  onClose,
  initialAlloy,
  initialMarket,
}: RfqDrawerProps) {
  const [alloy, setAlloy] = useState(initialAlloy || "Ductile Iron");
  const [market, setMarket] = useState(initialMarket || "Automotive");
  const [weight, setWeight] = useState("25 – 100 lbs");
  const [volume, setVolume] = useState("10,000 – 100,000 / yr");
  const [machining, setMachining] = useState(true);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialAlloy) setAlloy(initialAlloy);
  }, [initialAlloy]);

  useEffect(() => {
    if (!initialMarket) return;
    const match = IRON_CASTING_MARKETS.find(
      (m) =>
        m.name.toLowerCase() === initialMarket.toLowerCase() ||
        initialMarket.toLowerCase().includes(m.name.toLowerCase()) ||
        (initialMarket.toLowerCase().includes("agriculture") &&
          m.id === "off-highway") ||
        (initialMarket.toLowerCase().includes("construction") &&
          m.id === "off-highway") ||
        (initialMarket.toLowerCase().includes("hydraulics") &&
          m.id === "industrial") ||
        (initialMarket.toLowerCase().includes("commercial") &&
          m.id === "commercial-vehicle") ||
        (initialMarket.toLowerCase().includes("rail") && m.id === "rail")
    );
    setMarket(match ? match.name : initialMarket);
  }, [initialMarket]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`WF-RFQ-2026-${randomCode}`);
  };

  const resetAndClose = () => {
    setSubmittedRef(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111315]/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rfq-drawer-title"
    >
      <div className="flex-1" onClick={resetAndClose} />

      <div className="w-full max-w-xl bg-[#F4F3EF] border-l-2 border-[#111315] h-full overflow-y-auto flex flex-col">
        <div className="sticky top-0 z-10 bg-[#111315] text-[#F4F3EF] px-6 py-5 flex items-center justify-between border-b-2 border-[#2C313A]">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D94318]">
              TECHNICAL INQUIRY // RFQ PORTAL
            </div>
            <h2
              id="rfq-drawer-title"
              className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold uppercase tracking-[-0.02em] mt-0.5"
            >
              Configure Casting Quote
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            className="w-9 h-9 rounded-md border-2 border-[#3E4552] hover:border-white flex items-center justify-center text-[#F4F3EF] cursor-pointer"
            aria-label="Close RFQ drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedRef ? (
          <div className="p-8 flex-1 flex flex-col justify-center">
            <div className="rounded-lg bg-white border-2 border-[#111315] p-8">
              <div className="w-10 h-10 rounded-md bg-[#D94318] text-white flex items-center justify-center mb-5">
                <Check className="w-5 h-5" />
              </div>
              <div className="font-mono text-xs uppercase tracking-[0.1em] text-[#D94318] mb-2">
                INQUIRY LOGGED · {submittedRef}
              </div>
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold uppercase tracking-[-0.02em] text-[#111315] mb-3">
                Engineering Review Queued
              </h3>
              <p className="text-[14px] text-[#4E545C] leading-relaxed mb-6">
                A Waupaca Foundry applications engineer will review your{" "}
                <strong className="text-[#111315]">{alloy}</strong> specification
                for <strong className="text-[#111315]">{market}</strong> and
                respond within one business day with tooling and capacity options.
              </p>

              <div className="border-t-2 border-[#E4E1D8] pt-4 space-y-2 font-mono text-xs text-[#4E545C] mb-6">
                <div className="flex justify-between">
                  <span>WEIGHT CLASS</span>
                  <span className="text-[#111315] font-medium">{weight}</span>
                </div>
                <div className="flex justify-between">
                  <span>ANNUAL VOLUME</span>
                  <span className="text-[#111315] font-medium">{volume}</span>
                </div>
                <div className="flex justify-between">
                  <span>CNC MACHINING</span>
                  <span className="text-[#111315] font-medium">
                    {machining ? "INCLUDED" : "RAW CASTING ONLY"}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                className="w-full h-11 rounded-md bg-[#111315] hover:bg-[#D94318] text-white font-mono text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer"
              >
                Return to Homepage
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="rfq-alloy"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#4E545C] mb-2"
                >
                  Target Iron Alloy
                </label>
                <div className="relative">
                  <select
                    id="rfq-alloy"
                    value={alloy}
                    onChange={(e) => setAlloy(e.target.value)}
                    className="w-full h-11 pl-3.5 pr-10 appearance-none rounded-md bg-white border-2 border-[#111315] text-sm text-[#111315] focus:outline-none focus:border-[#D94318] cursor-pointer"
                  >
                    {ALLOY_SPECS.map((a) => (
                      <option key={a.id} value={a.name}>
                        {a.name} ({a.code})
                      </option>
                    ))}
                    <option value="Engineering Recommendation Needed">
                      Need Metallurgical Recommendation
                    </option>
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#111315] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="rfq-market"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#4E545C] mb-2"
                >
                  Industry / Market
                </label>
                <div className="relative">
                  <select
                    id="rfq-market"
                    value={market}
                    onChange={(e) => setMarket(e.target.value)}
                    className="w-full h-11 pl-3.5 pr-10 appearance-none rounded-md bg-white border-2 border-[#111315] text-sm text-[#111315] focus:outline-none focus:border-[#D94318] cursor-pointer"
                  >
                    {IRON_CASTING_MARKETS.map((m) => (
                      <option key={m.id} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#111315] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="rfq-weight"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#4E545C] mb-2"
                >
                  Estimated Part Weight
                </label>
                <div className="relative">
                  <select
                    id="rfq-weight"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full h-11 pl-3.5 pr-10 appearance-none rounded-md bg-white border-2 border-[#111315] text-sm text-[#111315] focus:outline-none focus:border-[#D94318] cursor-pointer"
                  >
                    <option value="2 – 25 lbs">2 – 25 lbs (Light)</option>
                    <option value="25 – 100 lbs">25 – 100 lbs (Medium)</option>
                    <option value="100 – 225 lbs">100 – 225 lbs (Heavy)</option>
                    <option value="225 – 350 lbs">225 – 350 lbs (Extra Heavy)</option>
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#111315] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="rfq-volume"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#4E545C] mb-2"
                >
                  Annual Production Volume
                </label>
                <div className="relative">
                  <select
                    id="rfq-volume"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="w-full h-11 pl-3.5 pr-10 appearance-none rounded-md bg-white border-2 border-[#111315] text-sm text-[#111315] focus:outline-none focus:border-[#D94318] cursor-pointer"
                  >
                    <option value="1,000 – 10,000 / yr">1,000 – 10,000 / yr</option>
                    <option value="10,000 – 100,000 / yr">
                      10,000 – 100,000 / yr
                    </option>
                    <option value="100,000 – 500,000 / yr">
                      100,000 – 500,000 / yr
                    </option>
                    <option value="500,000+ / yr">500,000+ / yr (High-Volume)</option>
                  </select>
                  <ChevronDown
                    className="w-4 h-4 text-[#111315] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <label className="flex items-start gap-3 p-4 rounded-lg bg-white border-2 border-[#C8C4BA] cursor-pointer">
              <input
                type="checkbox"
                checked={machining}
                onChange={(e) => setMachining(e.target.checked)}
                className="mt-1 accent-[#D94318] w-4 h-4"
              />
              <div>
                <div className="font-mono text-xs uppercase tracking-[0.06em] font-semibold text-[#111315]">
                  Include Turnkey CNC Machining & Sub-Assembly
                </div>
                <div className="text-xs text-[#4E545C] mt-0.5">
                  Quote finished, washed, and CMM-verified components from our
                  Wisconsin or Illinois machining operations.
                </div>
              </div>
            </label>

            <div className="pt-2 border-t-2 border-[#E4E1D8] space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="rfq-name"
                    className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#4E545C] mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="rfq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full h-11 px-3 rounded-md bg-white border-2 border-[#111315] text-sm text-[#111315] focus:outline-none focus:border-[#D94318]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rfq-company"
                    className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#4E545C] mb-2"
                  >
                    OEM / Organization *
                  </label>
                  <input
                    id="rfq-company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Midwest Powertrain Systems"
                    className="w-full h-11 px-3 rounded-md bg-white border-2 border-[#111315] text-sm text-[#111315] focus:outline-none focus:border-[#D94318]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="rfq-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#4E545C] mb-2"
                >
                  Work Email *
                </label>
                <input
                  id="rfq-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="arivera@company.com"
                  className="w-full h-11 px-3 rounded-md bg-white border-2 border-[#111315] text-sm text-[#111315] focus:outline-none focus:border-[#D94318]"
                />
              </div>

              <div>
                <label
                  htmlFor="rfq-notes"
                  className="block font-mono text-[11px] uppercase tracking-[0.08em] text-[#4E545C] mb-2"
                >
                  Part Notes / Conversion Scope (Optional)
                </label>
                <textarea
                  id="rfq-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share target SOP date, CAD status (STEP/IGES), weldment conversion goals, or critical tolerance callouts..."
                  className="w-full p-3 rounded-md bg-white border-2 border-[#111315] text-sm text-[#111315] focus:outline-none focus:border-[#D94318]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-md bg-[#D94318] hover:bg-[#B93510] text-white font-mono text-xs font-semibold uppercase tracking-[0.1em] transition-colors cursor-pointer"
            >
              Submit Technical RFQ →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface SpecSheetModalProps {
  open: boolean;
  onClose: () => void;
}

export function SpecSheetModal({ open, onClose }: SpecSheetModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111315]/65 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-sheet-title"
    >
      <div className="w-full max-w-3xl rounded-lg overflow-hidden bg-[#FFFFFF] border-2 border-[#111315] max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 bg-[#111315] text-[#F4F3EF] flex items-center justify-between">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D94318]">
              ENGINEERING SUMMARY // REV 2026.1
            </div>
            <h2
              id="spec-sheet-title"
              className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold uppercase"
            >
              Waupaca Foundry — Capabilities Spec Sheet
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 h-8 rounded-md border-2 border-[#3E4552] hover:border-white font-mono text-[11px] uppercase cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-md border-2 border-[#3E4552] hover:border-white flex items-center justify-center cursor-pointer"
              aria-label="Close spec sheet"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b-2 border-[#111315] pb-6">
            <div>
              <div className="font-mono text-[10px] text-[#6E747D] uppercase">
                ANNUAL CAPACITY
              </div>
              <div className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold">
                2.0M MT
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-[#6E747D] uppercase">
                PART WEIGHT
              </div>
              <div className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold">
                2 – 350 LBS
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-[#6E747D] uppercase">
                RECYCLED SCRAP
              </div>
              <div className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold">
                800K+ TONS/YR
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-[#6E747D] uppercase">
                CERTIFICATIONS
              </div>
              <div className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold">
                IATF · ISO 50001
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-[#111315] font-mono text-[10px] uppercase tracking-[0.08em] text-[#4E545C]">
                  <th className="py-2.5 pr-4">Alloy Family</th>
                  <th className="py-2.5 pr-4">Standard</th>
                  <th className="py-2.5 pr-4">Tensile</th>
                  <th className="py-2.5 pr-4">Hardness</th>
                  <th className="py-2.5">Weight Range</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[#E4E1D8] text-xs">
                {ALLOY_SPECS.map((a) => (
                  <tr key={a.id}>
                    <td className="py-3 pr-4 font-semibold text-[#111315]">
                      {a.name}
                    </td>
                    <td className="py-3 pr-4 font-mono text-[#4E545C]">
                      {a.standard}
                    </td>
                    <td className="py-3 pr-4 font-mono tabular-nums">
                      {a.tensileMpa}
                    </td>
                    <td className="py-3 pr-4 font-mono tabular-nums">
                      {a.hardnessHb}
                    </td>
                    <td className="py-3 font-mono tabular-nums">
                      {a.weightRange}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
