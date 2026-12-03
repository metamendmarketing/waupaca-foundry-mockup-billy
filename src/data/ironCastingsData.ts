export interface SupplyPromise {
  index: string;
  title: string;
  description: string;
}

export interface EngineeringPillar {
  index: string;
  title: string;
  spec: string;
  description: string;
}

export interface IronCastingMarket {
  id: string;
  index: string;
  name: string;
  shortLabel: string;
  summary: string;
  components: string[];
  primaryAlloys: string[];
  highlight: string;
}

export interface CaseStudyItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  outcome: string;
  details: string[];
  alloyUsed: string;
  market: string;
}

export const SUPPLY_CHAIN_PROMISES: SupplyPromise[] = [
  {
    index: "01",
    title: "Highest Quality Iron Castings",
    description:
      "Consistent metallurgy and dimensional repeatability governed by unified IATF 16949 and ISO management systems across every plant.",
  },
  {
    index: "02",
    title: "Lowest Possible Total Cost",
    description:
      "Collaborative VA/VE engineering, weldment-to-casting conversions, and lightweighting strategies engineered to meet year-over-year cost targets.",
  },
  {
    index: "03",
    title: "In-House Process Reliability",
    description:
      "Vertical molding machines designed, built, and maintained in-house by Waupaca engineers eliminate third-party downtime and keep lines running.",
  },
  {
    index: "04",
    title: "Supply Chain Stability",
    description:
      "Multi-plant U.S. capacity backed by dedicated key account managers and field quality technicians who support OEM lines in person.",
  },
];

export const ENGINEERING_PILLARS: EngineeringPillar[] = [
  {
    index: "01",
    title: "In-House Vertical Molding",
    spec: "Proprietary High-Speed Lines",
    description:
      "Waupaca designs, builds, and maintains its own vertical green-sand molding machines—delivering unmatched uptime, mold density, and high-volume cost efficiency.",
  },
  {
    index: "02",
    title: "Horizontal Molding & Intricate Cores",
    spec: "Complex Geometry Agility",
    description:
      "Automated horizontal molding lines paired with robotic core-setting handle multi-core hydraulic housings, heavy axle castings, and tighter schedule windows.",
  },
  {
    index: "03",
    title: "Additive Manufacturing & 3D Cores",
    spec: "Rapid Tooling & Prototyping",
    description:
      "3D sand printing accelerates prototype validation and consolidates multi-piece sand cores into single-piece assemblies with tighter internal tolerances.",
  },
  {
    index: "04",
    title: "VA/VE, Lightweighting & Conversions",
    spec: "Weldment to Casting",
    description:
      "Early-stage collaboration with OEM and Tier 1 engineers converts multi-part weldments, stampings, and steel forgings into lighter, stronger single-piece iron castings.",
  },
];

export const IRON_CASTING_MARKETS: IronCastingMarket[] = [
  {
    id: "automotive",
    index: "01",
    name: "Automotive",
    shortLabel: "Automotive",
    summary:
      "High-volume chassis, braking, and driveline iron castings engineered for mass reduction, NVH performance, and fuel-economy mandates.",
    components: [
      "Vented brake rotors & drums",
      "Steering knuckles & control arms",
      "Differential carriers & cases",
      "Caliper brackets & wheel hubs",
    ],
    primaryAlloys: ["Gray Iron", "Ductile Iron", "High-Strength Ductile"],
    highlight: "IATF 16949 high-volume automotive production",
  },
  {
    id: "commercial-vehicle",
    index: "02",
    name: "Commercial Vehicle",
    shortLabel: "Commercial Vehicle",
    summary:
      "Heavy-duty Class 4–8 truck, trailer, and transit castings engineered for million-mile durability under severe payload and thermal cycles.",
    components: [
      "Heavy wheel hubs & brake drums",
      "Flywheel & clutch housings",
      "Suspension hangers & axle brackets",
      "Turbocharger & exhaust housings",
    ],
    primaryAlloys: ["Ductile Iron", "Gray Iron", "ADI", "CGI"],
    highlight: "Built for Class 4–8 heavy-duty fleets",
  },
  {
    id: "off-highway",
    index: "03",
    name: "Off-Highway",
    shortLabel: "Off-Highway",
    summary:
      "High-strength agricultural, construction, earthmoving, and commercial turf components built to endure impact, torque, and abrasive wear.",
    components: [
      "Planetary axle & transmission housings",
      "Commercial turf & mower bumpers",
      "Track idler hubs & hydraulic blocks",
      "ADI tillage & ground-engaging wear parts",
    ],
    primaryAlloys: ["Ductile Iron", "ADI", "Gray Iron"],
    highlight: "2 to 350 lb heavy equipment envelope",
  },
  {
    id: "industrial",
    index: "04",
    name: "Industrial & Hydraulics",
    shortLabel: "Industrial",
    summary:
      "Pressure-tight, internally cored fluid-power and machinery castings built for zero-leakage reliability across compressors, pumps, and drives.",
    components: [
      "Multi-spool hydraulic valve bodies",
      "Pump & compressor housings",
      "Gearbox & reducer cases",
      "Material-handling steer axles",
    ],
    primaryAlloys: ["Gray Iron", "Ductile Iron", "CGI"],
    highlight: "Pressure-tested complex internal cores",
  },
  {
    id: "rail",
    index: "05",
    name: "Rail",
    shortLabel: "Rail",
    summary:
      "Safety-critical locomotive, freight car, and transit track components cast to strict AAR and rail-infrastructure tolerances.",
    components: [
      "Locomotive brake heads & shoes",
      "Track fastening plates & shoulders",
      "Coupler & bolster castings",
      "Traction motor housings",
    ],
    primaryAlloys: ["Ductile Iron", "ADI", "Gray Iron"],
    highlight: "Strict AAR & transit quality compliance",
  },
  {
    id: "oil-gas",
    index: "06",
    name: "Oil & Gas",
    shortLabel: "Oil & Gas",
    summary:
      "Wear- and pressure-resistant iron castings engineered for upstream, midstream, and industrial energy equipment operating in harsh fields.",
    components: [
      "High-pressure pump housings",
      "Valve bodies & actuator bonnets",
      "Compressor cylinders & manifolds",
      "Heavy flange & coupling assemblies",
    ],
    primaryAlloys: ["Ductile Iron", "Gray Iron", "ADI"],
    highlight: "High-integrity metallurgical certification",
  },
  {
    id: "municipal",
    index: "07",
    name: "Municipal & Infrastructure",
    shortLabel: "Municipal",
    summary:
      "Long-service waterworks, utility, and civil infrastructure castings built for decades of structural dependability.",
    components: [
      "Waterworks valve & hydrant bodies",
      "Utility meter & pump housings",
      "Structural pipe fittings & clamps",
      "Heavy-duty municipal access hardware",
    ],
    primaryAlloys: ["Ductile Iron", "Gray Iron"],
    highlight: "Engineered for multi-decade field life",
  },
  {
    id: "fitness",
    index: "08",
    name: "Fitness Equipment",
    shortLabel: "Fitness",
    summary:
      "Precision-weighted, clean-surface iron castings engineered for commercial gyms and residential strength-training manufacturers.",
    components: [
      "Selectorized weight stack plates",
      "Precision counterweights & flywheels",
      "Structural cam & pulley assemblies",
      "Custom branded cast iron weights",
    ],
    primaryAlloys: ["Gray Iron", "Ductile Iron"],
    highlight: "Tight weight accuracy & crisp surface finish",
  },
];

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "lightweighting-driveline",
    category: "LIGHTWEIGHTING",
    title: "Lightweighting Through Redesign Furthers Fuel Economy Goals",
    summary:
      "Partnered with a major automotive OEM to redesign an in-production light-duty truck differential carrier in ductile iron—cutting mass without sacrificing driveline stiffness.",
    outcome: "Reduced component weight while meeting OEM fuel-economy targets",
    alloyUsed: "Ductile Iron",
    market: "Automotive",
    details: [
      "Targeted an existing light-duty truck driveline differential carrier already in high-volume production.",
      "Applied finite-element stress analysis and solidification modeling to strip non-structural mass from low-stress wall sections.",
      "Maintained strict driveline NVH and load-bearing durability while supporting the OEM's federal fuel-economy roadmap.",
    ],
  },
  {
    id: "vave-mower-bumper",
    category: "VA / VE COLLABORATION",
    title: "Collaboration That's a Cut Above",
    summary:
      "Collaborated with a global leader in commercial turf equipment to engineer cost out of a gray iron zero-turn mower bumper while improving overall field performance.",
    outcome: "Lowered total part cost and improved commercial durability",
    alloyUsed: "Gray Iron",
    market: "Off-Highway",
    details: [
      "Conducted joint value-analysis / value-engineering (VA/VE) design reviews with the customer's engineering team.",
      "Optimized gating, parting line geometry, and wall transitions to improve casting yield and reduce downstream processing.",
      "Delivered measurable cost reduction alongside stronger impact protection on commercial zero-turn mowers.",
    ],
  },
  {
    id: "foundry-sand-ecopark",
    category: "FOUNDRY SAND REUSE",
    title: "ECO-PARK Created with Foundry Sand",
    summary:
      "Diverted thousands of tons of spent foundry molding sand from landfills into a landmark community development and geotechnical infrastructure project in Waupaca, Wisconsin.",
    outcome: "Thousands of tons of foundry sand beneficially repurposed",
    alloyUsed: "Green Sand Molding System",
    market: "Sustainability",
    details: [
      "After multiple cycles of reconditioning inside the foundry, spent sand was tested and qualified for beneficial geotechnical reuse.",
      "Partnered locally in Waupaca, Wisconsin to supply clean structural fill for a community eco-park development.",
      "Reflects Waupaca Foundry's broader commitment to beneficially reusing roughly 75% of spent foundry sand.",
    ],
  },
  {
    id: "energy-air-stewardship",
    category: "ENERGY & AIR STEWARDSHIP",
    title: "Clean Air Baghouse Systems & 40M kWh LED Efficiency",
    summary:
      "Combined advanced multi-stage baghouse air filtration with a 2.2-million-square-foot LED facility retrofit across six plants—saving up to 40 million kWh annually.",
    outcome: "Up to 40M kWh/yr projected energy savings across 2.2M sq ft",
    alloyUsed: "ISO 50001 Certified Plants",
    market: "Sustainability",
    details: [
      "Advanced industrial baghouse filtration captures particulate across high-volume molding and finishing operations to keep plant and community air clean.",
      "Systematic LED lighting retrofit across 2.2 million square feet of manufacturing floor space cuts electrical load by up to 40 million kilowatt-hours per year.",
      "Backed by ISO 50001 energy management certification and U.S. Department of Energy Better Plants recognition.",
    ],
  },
];

export const QUALITY_MANAGEMENT_SYSTEMS = [
  {
    code: "IATF 16949",
    scope: "Automotive Quality Management",
  },
  {
    code: "ISO 9001",
    scope: "General Manufacturing Quality",
  },
  {
    code: "ISO 14001",
    scope: "Environmental Management",
  },
  {
    code: "ISO 45001",
    scope: "Occupational Health & Safety",
  },
  {
    code: "ISO 50001",
    scope: "Energy Management Systems",
  },
];
