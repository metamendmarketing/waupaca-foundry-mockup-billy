export interface RailComponentGroup {
  id: string;
  index: string;
  name: string;
  shortLabel: string;
  summary: string;
  parts: string[];
  alloys: string[];
  operatingDemands: string;
  valueAdded: string;
}

export interface RailGradeCard {
  code: string;
  name: string;
  standard: string;
  strengthFocus: string;
  description: string;
  railUses: string;
}

export interface RailValueService {
  index: string;
  title: string;
  detail: string;
  description: string;
}

export const RAIL_HERO_HIGHLIGHTS = [
  {
    value: "FREIGHT & PASSENGER",
    label: "Market Focus",
    sub: "Locomotives, freight cars & transit",
  },
  {
    value: "DI · HS-DI · ADI",
    label: "Core Metallurgy",
    sub: "Ductile & austempered grades",
  },
  {
    value: "FLOW SIMULATION",
    label: "Pre-Tooling QA",
    sub: "Iron & sand flow validation",
  },
  {
    value: "TURNKEY FINISH",
    label: "Value-Added",
    sub: "Machining, heat treat & paint",
  },
];

export const RAIL_COMPONENT_GROUPS: RailComponentGroup[] = [
  {
    id: "engine",
    index: "01",
    name: "Engine Components",
    shortLabel: "Rail Engine",
    summary:
      "High-integrity locomotive diesel engine castings built to withstand continuous thermal cycling, combustion pressures, and long-haul duty.",
    parts: [
      "Locomotive cylinder heads & covers",
      "Turbocharger & exhaust housings",
      "Flywheel & accessory drive housings",
      "Main bearing caps & gear cases",
    ],
    alloys: ["Ductile Iron", "High-Strength Ductile Iron"],
    operatingDemands: "High thermal fatigue & continuous heavy-load vibration",
    valueAdded: "CNC finish machining, pressure testing & clean-room wash",
  },
  {
    id: "suspension",
    index: "02",
    name: "Suspension Components",
    shortLabel: "Rail Suspension",
    summary:
      "Wear- and impact-resistant bogie and railcar suspension castings engineered to support heavier payloads across rough track profiles.",
    parts: [
      "Friction wedges & wear blocks",
      "Bolster wear brackets & spring seats",
      "Bogie suspension hangers & links",
      "Side-frame load-bearing mounts",
    ],
    alloys: ["Austempered Ductile Iron (ADI)", "Ductile Iron"],
    operatingDemands: "Extreme cyclic impact, shock loads & sliding abrasion",
    valueAdded: "Austempering heat treat, dimensional inspection & paint",
  },
  {
    id: "axle",
    index: "03",
    name: "Axle & Coupling Components",
    shortLabel: "Rail Axle & Coupling",
    summary:
      "Safety-critical railcar axle, journal, and coupling system castings engineered for structural stiffness and fatigue longevity over hundreds of thousands of miles.",
    parts: [
      "Rail car axle bearing adapters",
      "Traction & axle gear housings",
      "Coupling yokes & draft-gear hardware",
      "Journal boxes & end caps",
    ],
    alloys: ["Ductile Iron", "High-Strength Ductile Iron", "ADI"],
    operatingDemands: "Heavy radial/axial loads & low-temperature toughness",
    valueAdded: "Precision boring, ultrasonic NDT, heat treating & assembly",
  },
  {
    id: "braking",
    index: "04",
    name: "Brake Assembly Components",
    shortLabel: "Rail Braking",
    summary:
      "Tight-tolerance locomotive and freight braking hardware delivering consistent stopping performance and durability under extreme friction heat.",
    parts: [
      "Locomotive & freight brake heads",
      "Brake beam end castings & struts",
      "Disc brake calipers & carriers",
      "Slack-adjuster & actuator housings",
    ],
    alloys: ["Ductile Iron", "Austempered Ductile Iron (ADI)"],
    operatingDemands: "High clamping forces, heat dissipation & zero-failure safety",
    valueAdded: "Turnkey CNC machining, sub-assembly & protective coating",
  },
];

export const RAIL_GRADES: RailGradeCard[] = [
  {
    code: "ASTM A536",
    name: "Ductile Iron",
    standard: "60-40-18 · 65-45-12 · 80-55-06",
    strengthFocus: "415 – 690 MPa Tensile",
    description:
      "Nodular graphite microstructure provides high impact toughness and ductility—making ductile iron the foundation for rail car axles, brake heads, and coupling systems.",
    railUses: "Axle adapters, brake heads, coupling hardware, engine housings",
  },
  {
    code: "SiMo / HIGH-SI",
    name: "High-Strength Ductile Iron",
    standard: "EN-GJS-500-14 · SiMo Alloys",
    strengthFocus: "500 – 750 MPa Tensile",
    description:
      "Solid-solution strengthened ductile grades deliver consistent hardness and thermal-fatigue endurance for modern high-output locomotive powertrains and lightweighting.",
    railUses: "Locomotive turbo housings, manifolds, structural bogie mounts",
  },
  {
    code: "ASTM A897",
    name: "Austempered Ductile Iron (ADI)",
    standard: "Grades 900 through 1200+",
    strengthFocus: "850 – 1,600 MPa Tensile",
    description:
      "Precision isothermal heat treatment yields twice the strength of standard ductile iron with exceptional abrasion resistance—ideal for replacing heavy steel forgings and weldments.",
    railUses: "Friction wedges, wear plates, high-load suspension brackets",
  },
];

export const RAIL_VALUE_SERVICES: RailValueService[] = [
  {
    index: "01",
    title: "Early Design & VA/VE Collaboration",
    detail: "Pre-Production Engineering",
    description:
      "Partner with Waupaca foundry engineers before freezing part geometry to eliminate manufacturing waste, convert weldments, and lower total landed cost.",
  },
  {
    index: "02",
    title: "Iron & Sand Flow Simulation",
    detail: "Virtual Tooling Validation",
    description:
      "Advanced solidification, iron flow, and sand-fill simulation lets rail OEMs evaluate multiple design and gating paths before investing in production tooling.",
  },
  {
    index: "03",
    title: "Turnkey Machining & Assembly",
    detail: "Single-Source Delivery",
    description:
      "Dedicated U.S. machining and sub-assembly operations eliminate secondary vendor freight and deliver line-ready rail components on tight schedules.",
  },
  {
    index: "04",
    title: "Heat Treating & Paint Services",
    detail: "Complete Surface & Thermal Finish",
    description:
      "Integrated austempering, stress-relief heat treating, and industrial primer/paint coatings simplify procurement and shorten time to market.",
  },
];
