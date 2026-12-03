export interface AlloySpec {
  id: string;
  code: string;
  name: string;
  shortName: string;
  standard: string;
  tagline: string;
  description: string;
  tensileMpa: string;
  tensilePct: number;
  elongation: string;
  elongationPct: number;
  hardnessHb: string;
  hardnessPct: number;
  dampingIndex: string;
  dampingPct: number;
  typicalGrades: string[];
  applications: string[];
  weightRange: string;
}

export interface MarketSector {
  id: string;
  index: string;
  name: string;
  shortLabel: string;
  summary: string;
  components: string[];
  primaryAlloys: string[];
  weightEnvelope: string;
}

export interface PlantFacility {
  id: string;
  code: string;
  name: string;
  location: string;
  state: string;
  coordinates: string;
  capabilities: ("Gray Iron" | "Ductile Iron" | "Machining & Assembly")[];
  focus: string;
  certifications: string[];
}

export const HERO_METRICS = [
  {
    value: "EST. 1871",
    label: "American Heritage",
    sub: "155+ years in Waupaca, WI",
  },
  {
    value: "2.0M MT",
    label: "Annual Capacity",
    sub: "North America's #1 iron foundry",
  },
  {
    value: "6 PLANTS",
    label: "U.S. Footprint",
    sub: "WI · IN · TN · IL operations",
  },
  {
    value: "IATF + ISO",
    label: "Unified Quality",
    sub: "IATF 16949 · ISO 14001 · 50001",
  },
];

export const ALLOY_SPECS: AlloySpec[] = [
  {
    id: "gray-iron",
    code: "FE-GR",
    name: "Gray Iron",
    shortName: "Gray Iron",
    standard: "ASTM A48 / SAE J431",
    tagline: "Superior vibration damping, thermal conductivity, and machinability.",
    description:
      "Flake graphite microstructure delivers exceptional thermal stability and noise attenuation for braking systems, powertrains, and high-wear hydraulic bodies at high production speeds.",
    tensileMpa: "200 – 350 MPa",
    tensilePct: 34,
    elongation: "< 1.0%",
    elongationPct: 8,
    hardnessHb: "170 – 269 HB",
    hardnessPct: 52,
    dampingIndex: "Excellent (100%)",
    dampingPct: 98,
    typicalGrades: ["Class 25", "Class 30", "Class 35", "G3000", "G3500"],
    applications: [
      "Vented brake rotors & drums",
      "Flywheels & clutch plates",
      "Hydraulic valve bodies",
      "Cylinder heads & housings",
    ],
    weightRange: "2 – 350 lbs",
  },
  {
    id: "ductile-iron",
    code: "FE-DI",
    name: "Ductile Iron",
    shortName: "Ductile Iron",
    standard: "ASTM A536 / SAE J434",
    tagline: "High tensile strength, impact resistance, and steel-like ductility.",
    description:
      "Spheroidal graphite nodules eliminate internal stress risers—enabling safety-critical chassis, suspension, and powertrain components that replace costly multi-piece weldments and steel forgings.",
    tensileMpa: "415 – 690 MPa",
    tensilePct: 62,
    elongation: "3 – 18%",
    elongationPct: 82,
    hardnessHb: "143 – 269 HB",
    hardnessPct: 58,
    dampingIndex: "Moderate (45%)",
    dampingPct: 48,
    typicalGrades: ["60-40-18", "65-45-12", "80-55-06", "100-70-03"],
    applications: [
      "Steering knuckles & control arms",
      "Differential carriers & cases",
      "Axle hubs & brake calipers",
      "Heavy agricultural brackets",
    ],
    weightRange: "2 – 320 lbs",
  },
  {
    id: "high-strength-ductile",
    code: "FE-HS",
    name: "High-Strength Ductile",
    shortName: "High-Strength DI",
    standard: "EN-GJS-500-14 / SiMo",
    tagline: "Solid-solution strengthened iron for lightweighting and high heat.",
    description:
      "High-silicon and SiMo ductile alloys deliver tighter hardness uniformity, higher yield strength, and thermal fatigue endurance—ideal for thinner walls, EV chassis lightweighting, and exhaust systems.",
    tensileMpa: "500 – 750 MPa",
    tensilePct: 72,
    elongation: "7 – 14%",
    elongationPct: 68,
    hardnessHb: "185 – 250 HB",
    hardnessPct: 64,
    dampingIndex: "Moderate (42%)",
    dampingPct: 44,
    typicalGrades: ["SiMo 4.0", "SiMo 5.1", "EN-GJS-500-14", "EN-GJS-600-10"],
    applications: [
      "Turbocharger bearing housings",
      "Exhaust manifolds",
      "Lightweight EV suspension links",
      "High-load drivetrain yokes",
    ],
    weightRange: "3 – 220 lbs",
  },
  {
    id: "adi",
    code: "FE-ADI",
    name: "Austempered Ductile Iron",
    shortName: "ADI",
    standard: "ASTM A897 / ISO 17804",
    tagline: "Twice the strength of standard ductile iron at 10% less weight than steel.",
    description:
      "Precision isothermal heat treatment transforms ductile iron into an ausferritic matrix—achieving unmatched strength-to-weight ratios, contact fatigue resistance, and wear durability.",
    tensileMpa: "850 – 1,600 MPa",
    tensilePct: 98,
    elongation: "1 – 10%",
    elongationPct: 50,
    hardnessHb: "269 – 480 HB",
    hardnessPct: 95,
    dampingIndex: "Good (55%)",
    dampingPct: 55,
    typicalGrades: ["Grade 900/650/09", "Grade 1050/750/07", "Grade 1200/850/04"],
    applications: [
      "Heavy truck suspension hangers",
      "Agricultural tillage & wear parts",
      "High-torque gears & pinions",
      "Forging-to-casting conversions",
    ],
    weightRange: "2 – 180 lbs",
  },
  {
    id: "cgi",
    code: "FE-CGI",
    name: "Compacted Graphite Iron",
    shortName: "CGI",
    standard: "ISO 16112 / ASTM A842",
    tagline: "Bridges gray iron heat dissipation with ductile iron structural stiffness.",
    description:
      "Vermicular graphite networks provide up to 75% higher tensile strength and 40% greater elastic modulus than gray iron while retaining superior thermal conductivity for high-output powertrains.",
    tensileMpa: "350 – 500 MPa",
    tensilePct: 54,
    elongation: "1 – 2%",
    elongationPct: 18,
    hardnessHb: "190 – 260 HB",
    hardnessPct: 60,
    dampingIndex: "High (72%)",
    dampingPct: 74,
    typicalGrades: ["GJV-350", "GJV-400", "GJV-450", "GJV-500"],
    applications: [
      "Commercial diesel engine blocks",
      "High-load bedplates & heads",
      "Heavy-duty brake discs",
      "Thermal-cycle hydraulic housings",
    ],
    weightRange: "15 – 350 lbs",
  },
];

export const PROCESS_STAGES = [
  {
    step: "01",
    title: "VA/VE & Solidification Engineering",
    metric: "MAGMASOFT® + FEA",
    description:
      "Collaborative design-for-manufacturability, weldment-to-casting conversions, and virtual mold-fill simulation to eliminate porosity and cut part weight before tooling is cut.",
  },
  {
    step: "02",
    title: "High-Density Molding & Melt Control",
    metric: "Vertical & Horizontal Lines",
    description:
      "Automated green sand molding paired with continuous cupola and induction melting, live spectrometer chemistry verification, and automated pouring repeatability.",
  },
  {
    step: "03",
    title: "CNC Machining & Sub-Assembly",
    metric: "Single-Source Turnkey",
    description:
      "Dedicated precision machining facilities in Wisconsin and Illinois deliver finished, washed, leak-tested, and assembly-ready components directly to OEM lines.",
  },
  {
    step: "04",
    title: "Metrology & Metallurgical Lab",
    metric: "IATF 16949 Certified",
    description:
      "Automated CMM scanning, ultrasonic nodularity testing, real-time X-ray inspection, and full mechanical lab certification on every production lot.",
  },
];

export const MARKET_SECTORS: MarketSector[] = [
  {
    id: "automotive-ev",
    index: "01",
    name: "Automotive & EV",
    shortLabel: "Auto & EV",
    summary:
      "High-volume safety-critical chassis, braking, and thermal powertrain components engineered for mass reduction and NVH control.",
    components: [
      "Brake rotors & caliper brackets",
      "Steering knuckles & control arms",
      "Differential cases & carriers",
      "EV drive-unit housings",
    ],
    primaryAlloys: ["Gray Iron", "Ductile Iron", "High-Strength DI"],
    weightEnvelope: "4 – 65 lbs",
  },
  {
    id: "commercial-vehicle",
    index: "02",
    name: "Commercial Vehicles",
    shortLabel: "Class 4–8",
    summary:
      "Million-mile durability for Class 4–8 heavy trucks, trailers, and vocational fleets operating under extreme load cycles.",
    components: [
      "Wheel hubs & brake drums",
      "Flywheel & clutch housings",
      "Spring hangers & axle brackets",
      "Turbo & exhaust housings",
    ],
    primaryAlloys: ["Ductile Iron", "Gray Iron", "ADI", "CGI"],
    weightEnvelope: "12 – 280 lbs",
  },
  {
    id: "agriculture",
    index: "03",
    name: "Agriculture",
    shortLabel: "Ag Machinery",
    summary:
      "Abrasion-resistant, high-torque castings engineered for tractors, planters, combines, and precision field implements.",
    components: [
      "Transmission & axle housings",
      "Planter row-unit arms",
      "PTO gearboxes & hubs",
      "ADI tillage wear assemblies",
    ],
    primaryAlloys: ["Ductile Iron", "ADI", "Gray Iron"],
    weightEnvelope: "8 – 350 lbs",
  },
  {
    id: "construction",
    index: "04",
    name: "Construction & Off-Highway",
    shortLabel: "Off-Highway",
    summary:
      "Heavy structural and hydraulic castings built for earthmoving equipment, excavators, loaders, and mining machinery.",
    components: [
      "Planetary drive carriers",
      "Track idler hubs & rollers",
      "Counterweight brackets",
      "High-pressure hydraulic manifolds",
    ],
    primaryAlloys: ["Ductile Iron", "ADI", "Gray Iron"],
    weightEnvelope: "15 – 350 lbs",
  },
  {
    id: "rail-transit",
    index: "05",
    name: "Rail & Infrastructure",
    shortLabel: "Rail & Transit",
    summary:
      "Tight-tolerance braking, coupling, and track-system hardware meeting strict AAR and transit safety specifications.",
    components: [
      "Locomotive brake heads",
      "Rail fastening plates & clips",
      "Suspension bolster castings",
      "Traction motor end shields",
    ],
    primaryAlloys: ["Ductile Iron", "ADI", "Gray Iron"],
    weightEnvelope: "5 – 240 lbs",
  },
  {
    id: "industrial-hydraulics",
    index: "06",
    name: "Hydraulics & Industrial",
    shortLabel: "Industrial",
    summary:
      "Pressure-tight, internally complex castings for fluid power, compressors, material handling, and energy infrastructure.",
    components: [
      "Multi-spool hydraulic valve bodies",
      "Pump & compressor housings",
      "Forklift steer axles",
      "Gear reducers & bearing caps",
    ],
    primaryAlloys: ["Gray Iron", "Ductile Iron", "CGI"],
    weightEnvelope: "2 – 310 lbs",
  },
];

export const SUSTAINABILITY_STATS = [
  {
    metric: "800K+ TONS",
    label: "Recycled Scrap Remelted Annually",
    detail:
      "Post-industrial and end-of-life steel and iron scrap forms the core charge of our circular melt stream.",
  },
  {
    metric: "~75%",
    label: "Foundry Sand Beneficially Reused",
    detail:
      "Spent molding sand is reclaimed and diverted into highway infrastructure, geotechnical fill, and agricultural soils.",
  },
  {
    metric: "ISO 50001",
    label: "Certified Energy Management",
    detail:
      "Recognized by the U.S. DOE Better Plants program and AFS Green Foundry Award for sustained energy-intensity reduction.",
  },
  {
    metric: "CLOSED-LOOP",
    label: "Process Water Conservation",
    detail:
      "Recirculating cooling and scrubbing systems dramatically cut freshwater draw across North American plants.",
  },
];

export const PLANT_FACILITIES: PlantFacility[] = [
  {
    id: "plant-1",
    code: "PLT-01",
    name: "Waupaca Plant 1 & HQ",
    location: "Waupaca, WI",
    state: "Wisconsin",
    coordinates: "44.3580° N, 89.0859° W",
    capabilities: ["Gray Iron"],
    focus: "High-volume vertical & horizontal gray iron production; corporate engineering & metallurgical center.",
    certifications: ["IATF 16949", "ISO 14001", "ISO 50001"],
  },
  {
    id: "plant-2-3",
    code: "PLT-02 / 03",
    name: "Waupaca Plants 2 & 3",
    location: "Waupaca, WI",
    state: "Wisconsin",
    coordinates: "44.3492° N, 89.0614° W",
    capabilities: ["Gray Iron", "Ductile Iron"],
    focus: "Large-scale automotive, agricultural, and commercial vehicle castings across multi-line DISA systems.",
    certifications: ["IATF 16949", "ISO 14001", "ISO 50001"],
  },
  {
    id: "plant-4",
    code: "PLT-04",
    name: "Marinette Foundry",
    location: "Marinette, WI",
    state: "Wisconsin",
    coordinates: "45.0999° N, 87.6307° W",
    capabilities: ["Ductile Iron"],
    focus: "Dedicated ductile, high-strength ductile, and ADI-ready castings for heavy commercial & off-highway OEMs.",
    certifications: ["IATF 16949", "ISO 14001", "ISO 50001"],
  },
  {
    id: "plant-5",
    code: "PLT-05",
    name: "Tell City Foundry",
    location: "Tell City, IN",
    state: "Indiana",
    coordinates: "37.9514° N, 86.7678° W",
    capabilities: ["Gray Iron", "Ductile Iron"],
    focus: "Midwest river-corridor hub serving Class 4–8 trucks, industrial hydraulics, and light-vehicle platforms.",
    certifications: ["IATF 16949", "ISO 14001", "ISO 50001"],
  },
  {
    id: "plant-6",
    code: "PLT-06",
    name: "Etowah Foundry",
    location: "Etowah, TN",
    state: "Tennessee",
    coordinates: "35.3245° N, 84.5255° W",
    capabilities: ["Gray Iron", "Ductile Iron"],
    focus: "Southeast automotive & EV corridor plant optimized for precision rotors, knuckles, and drivetrain housings.",
    certifications: ["IATF 16949", "ISO 14001", "ISO 50001"],
  },
  {
    id: "machining",
    code: "MCH-WI/IL",
    name: "Machining & Assembly Operations",
    location: "Waupaca, WI & Illinois",
    state: "WI / IL",
    coordinates: "Multi-Site Turnkey",
    capabilities: ["Machining & Assembly"],
    focus: "High-precision CNC turning, 5-axis milling, coating, leak testing, and JIT sub-assembly delivery.",
    certifications: ["IATF 16949", "ISO 9001"],
  },
];
