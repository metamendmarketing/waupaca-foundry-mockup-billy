import { MapPin } from "lucide-react";
import { PLANT_FACILITIES } from "@/data/foundryData";

export function PlantNetwork() {
  return (
    <section
      id="facilities"
      className="bg-[#111315] text-[#F4F3EF] border-b-2 border-[#2C313A] scroll-mt-24"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Header */}
        <div className="pb-8 mb-8 border-b-2 border-[#2C313A]">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#D94318] mb-3">
            05 / NORTH AMERICAN MANUFACTURING NETWORK
          </p>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] uppercase text-[#F4F3EF] leading-[1.02] mb-4">
            Domestic Manufacturing at Scale
          </h2>
          <p className="text-[16px] sm:text-[18px] text-[#B8BEC7] max-w-2xl leading-relaxed">
            Six strategically located U.S. foundry and machining operations
            provide multi-plant redundancy, shorter freight lanes, and reliable
            domestic capacity.
          </p>
        </div>

        {/* Network Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: "OPERATING STATES", value: "WI · IN · TN · IL" },
            { label: "DAILY IRON MELTED", value: "9,500+ TONS / DAY" },
            { label: "WORKFORCE", value: "4,000+ TEAM MEMBERS" },
            { label: "SUPPLY RESILIENCE", value: "MULTI-PLANT BACKUP" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-5 rounded-lg border-2 border-[#2C313A] bg-[#16191D]"
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#8D939C]">
                {stat.label}
              </div>
              <div className="font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-bold mt-1 tabular-nums">
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* All 6 Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLANT_FACILITIES.map((plant) => (
            <div
              key={plant.id}
              className="rounded-lg border-2 border-[#2E343E] hover:border-[#555E6D] p-6 flex flex-col justify-between bg-[#171B20] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-xs font-semibold text-[#D94318] tracking-[0.1em]">
                    {plant.code}
                  </span>
                  <span className="font-mono text-[10px] text-[#8D939C] tabular-nums">
                    {plant.coordinates}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold uppercase tracking-[-0.01em] text-white mb-1.5">
                  {plant.name}
                </h3>

                <div className="flex items-center gap-1.5 font-mono text-xs text-[#A5ABB4] mb-4">
                  <MapPin className="w-3.5 h-3.5 text-[#D94318]" />
                  <span>{plant.location}</span>
                </div>

                <p className="text-[13.5px] text-[#B8BEC7] leading-relaxed mb-6">
                  {plant.focus}
                </p>
              </div>

              <div className="pt-4 border-t-2 border-[#2C313A] space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {plant.capabilities.map((cap) => (
                    <span
                      key={cap}
                      className="px-2.5 py-0.5 rounded-md bg-[#22272F] border border-[#3E4552] font-mono text-[10px] uppercase tracking-[0.06em] text-[#F4F3EF]"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
                <div className="font-mono text-[10px] tracking-[0.08em] text-[#868D98]">
                  {plant.certifications.join(" · ")}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
