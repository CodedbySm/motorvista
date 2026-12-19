import type { MaintenanceTopic } from "./types";

export const MAINTENANCE_TOPICS: MaintenanceTopic[] = [
  {
    slug: "regular-servicing",
    title: "Regular Vehicle Servicing: Why Intervals Matter",
    appliesTo: "Cars, Bikes, Scooters, Hybrids & EVs",
    summary:
      "How preventive scheduled servicing preserves warranty validity, catches fluid leaks early, and lowers long-term repair bills.",
    safetyPrecaution:
      "Always follow your specific vehicle owner's manual. Never crawl beneath a vehicle supported solely by a scissor jack—use rated jack stands on level ground.",
    publishedDate: "2026-11-15",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Scheduled Maintenance vs Breakdown Repairs",
        paragraphs: [
          "Routine servicing replaces consumables (engine oil, oil/air/cabin filters, brake fluid, coolant) before wear damages expensive hardware. Missing authorized service timestamps can void factory warranty claims.",
        ],
      },
    ],
    checklist: [
      "Keep stamped service records or digital OEM service invoices for warranty & resale.",
      "Review the job card before signing—separate mandatory OEM items from optional add-on coatings.",
    ],
    sources: [{ label: "OEM Owner Manual Standards (India)", url: "https://morth.nic.in/" }],
  },
  {
    slug: "engine-oil",
    title: "Engine Oil Basics: Viscosity Grades, Checks & Change Intervals",
    appliesTo: "ICE & Hybrid Cars, Bikes & Petrol Scooters",
    summary:
      "Understand SAE grades (such as 0W-20 or 10W-30), API/JASO ratings, dipstick checks, and why mixing oil grades hurts engines.",
    safetyPrecaution:
      "Never open or drain engine oil immediately after driving—hot oil and exhaust headers cause severe burns. Dispose of used oil only at authorized recycling workshops.",
    publishedDate: "2026-11-17",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Reading Oil Grades Properly",
        paragraphs: [
          "The 'W' number (e.g., 0W or 5W) indicates cold-start flowability; the second number (20, 30, 40) indicates operating viscosity at 100°C. Motorcycle wet-clutch engines specifically require JASO MA/MA2 oils rather than car friction-modified oils.",
        ],
      },
    ],
    checklist: [
      "Check dipstick on level ground 5–10 minutes after switching off a warm engine.",
      "Stick strictly to the SAE viscosity and API/ACEA/JASO grade listed in your manual.",
    ],
    sources: [{ label: "API / JASO Lubrication Standards", url: "https://www.araiindia.com/" }],
  },
  {
    slug: "tyre-maintenance",
    title: "Tyre Maintenance: Pressure, Tread Depth, Alignment & Rotation",
    appliesTo: "All Vehicles",
    summary:
      "Why cold tyre pressure checks every 2 weeks, 1.6 mm legal tread limits, and wheel alignment extend tyre life and braking grip.",
    safetyPrecaution:
      "Never inflate tyres above the maximum sidewall pressure or ignore sidewall bulges/cuts—sidewall damage cannot be safely plugged and risks sudden blowouts.",
    publishedDate: "2026-11-19",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Cold Pressure & Indian Highway Heat",
        paragraphs: [
          "Check tyre pressure early morning before driving more than 2–3 km. Use the PSI values printed on the driver door pillar placard (not the maximum limit molded onto the tyre sidewall).",
        ],
      },
    ],
    checklist: [
      "Inspect tread wear indicators (1.6 mm minimum legal limit; replace proactively around 2–2.5 mm before monsoon).",
      "Rotate, balance, and align car wheels every 8,000–10,000 km or after severe pothole hits.",
    ],
    sources: [{ label: "MoRTH Tyre Safety Guidelines", url: "https://morth.nic.in/" }],
  },
  {
    slug: "battery-maintenance",
    title: "12V Battery Maintenance & Jump-Start Safety",
    appliesTo: "ICE Cars, Hybrids, EVs (12V Aux) & Two-Wheelers",
    summary:
      "Recognize weak cranking symptoms, terminal corrosion checks, and safe jumper-cable polarity procedures.",
    safetyPrecaution:
      "Lead-acid batteries vent flammable hydrogen gas and contain corrosive acid. Wear eye protection, remove metal jewellery, and never create sparks near battery vents. Consult your EV manual before jump-starting an EV's 12V battery.",
    publishedDate: "2026-11-21",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Spotting a Failing 12V Battery",
        paragraphs: [
          "Indian heat accelerates 12V battery ageing (typically 3–4 years). Slow starter cranking, flickering cabin lights, or random infotainment resets often precede complete failure.",
        ],
      },
    ],
    checklist: [
      "Keep terminals clean and tightly clamped; apply petroleum jelly or terminal protectant.",
      "Unplug dashcams or OBD dongles if parking unused for 10+ days.",
    ],
    sources: [{ label: "Automotive Battery Care Reference", url: "https://www.araiindia.com/" }],
  },
  {
    slug: "brake-maintenance",
    title: "Brake Maintenance: Pads, Discs, Fluid & Warning Signs",
    appliesTo: "All Vehicles",
    summary:
      "How brake fluid absorbs moisture over time, how to recognize worn brake pads, and why spongy pedals require immediate inspection.",
    safetyPrecaution:
      "Brakes are life-critical. If a brake pedal feels spongy, sinks to the floor, or pulls sharply to one side, do not drive at highway speeds—have the vehicle towed or inspected immediately by a qualified technician.",
    publishedDate: "2026-11-23",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Why Brake Fluid Needs Periodic Replacement",
        paragraphs: [
          "DOT 3 and DOT 4 brake fluids are hygroscopic—they absorb atmospheric moisture over 2–3 years, lowering their boiling point and risking vapour lock during long hill descents.",
        ],
      },
    ],
    checklist: [
      "Replace DOT 3/4 brake fluid per OEM schedule (typically every 2 years / 30,000–40,000 km).",
      "Have pads/shoes inspected immediately if you hear metallic squealing or grinding.",
    ],
    sources: [{ label: "MoRTH Vehicle Safety Maintenance", url: "https://morth.nic.in/" }],
  },
  {
    slug: "vehicle-cleaning",
    title: "Vehicle Cleaning & Monsoon Protection Without Paint Swirls",
    appliesTo: "Cars, Bikes, Scooters & EVs",
    summary:
      "Two-bucket wash technique, pH-neutral shampoos, safe engine/EV bay precautions, and monsoon underbody rust prevention.",
    safetyPrecaution:
      "Never aim high-pressure washer jets directly at EV charging ports, exposed wiring connectors, motorcycle chain O-rings, wheel bearings, or hot brake discs.",
    publishedDate: "2026-11-25",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Preventing Micro-Scratches & Electrical Moisture Ingress",
        paragraphs: [
          "Dry-wiping dust off paint with a dry cloth grinds grit into clearcoat. Pre-rinse loose dirt thoroughly and use clean microfibre wash mitts with dedicated rinse and soap buckets.",
        ],
      },
    ],
    checklist: [
      "Clean bird droppings and tree sap promptly with damp microfibre to avoid clearcoat etching.",
      "Rinse underbody road salt/mud after coastal or monsoon drives.",
    ],
    sources: [{ label: "MotorVista Ownership Care Guide", url: "https://www.araiindia.com/" }],
  },
  {
    slug: "dashboard-warning-lights",
    title: "Dashboard Warning Lights Explained: Red vs Amber vs Green",
    appliesTo: "Cars, Bikes, Scooters & EVs",
    summary:
      "Quick colour-coded reference for Check Engine, Oil Pressure, Coolant Temp, ABS, Battery/HV Fault, and TPMS dashboard indicators.",
    safetyPrecaution:
      "Red warning symbols (especially Low Oil Pressure, High Coolant Temperature, Brake System Fault, or EV High-Voltage Fault) indicate urgent hazards—pull over safely and switch off the engine/drive system immediately.",
    publishedDate: "2026-11-27",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Understanding Colour Priority",
        paragraphs: [
          "Green/Blue indicators show active systems (headlamps, cruise control, Ready mode). Amber/Yellow signals attention needed soon (Check Engine, TPMS, low fuel, ABS fault). Red requires immediate safe stopping.",
        ],
        diagramType: "dashboard-lights",
      },
    ],
    checklist: [
      "Red Oil Can or Red Thermometer = pull over immediately to prevent severe engine damage.",
      "Amber Check Engine flashing = reduce load immediately and seek workshop diagnostics.",
    ],
    sources: [{ label: "ISO 2575 Automotive Tell-Tale Symbols", url: "https://www.iso.org/" }],
  },
  {
    slug: "service-intervals",
    title: "Understanding Service Intervals: Kilometres vs Calendar Months",
    appliesTo: "All Vehicles",
    summary:
      "Why 'whichever comes earlier' (e.g., 10,000 km or 12 months) protects low-mileage city vehicles from oil degradation and warranty lapses.",
    safetyPrecaution:
      "Always verify the exact time and kilometre interval in your vehicle's specific service booklet, as turbo-petrol, diesel, and EV schedules differ.",
    publishedDate: "2026-11-29",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Why Time Matters Even When Kilometres Are Low",
        paragraphs: [
          "Short cold commutes leave moisture and unburnt fuel residue in engine oil even if you only drive 3,000 km a year. Calendar-based oil changes prevent sludge buildup and keep OEM warranty intact.",
        ],
      },
    ],
    checklist: [
      "Set calendar reminders 2 weeks ahead of your annual service date.",
      "EVs still require annual/periodic cabin filter, coolant, brake fluid, and suspension checks.",
    ],
    sources: [{ label: "OEM Scheduled Maintenance Standards", url: "https://morth.nic.in/" }],
  },
  {
    slug: "ev-battery-care",
    title: "EV Battery Care: Charging Habits, Heat & Long-Term Health",
    appliesTo: "Electric Cars, Electric Bikes & Electric Scooters",
    summary:
      "Practical charging and parking habits that protect lithium-ion battery longevity across hot Indian summers.",
    safetyPrecaution:
      "Never charge an EV using damaged extension cords, loose domestic sockets, or ungrounded adapters. Do not attempt to open high-voltage orange cables or battery enclosures—high-voltage DC can be fatal.",
    publishedDate: "2026-12-01",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Daily Habits for Healthy Battery Packs",
        paragraphs: [
          "Slow AC charging generates less thermal stress than frequent back-to-back DC fast charging in peak summer afternoons. Park in shaded areas when possible, and avoid leaving an EV stored for weeks at 0% or 100%.",
        ],
      },
    ],
    checklist: [
      "For NMC packs, daily 20%–80% charging preserves longevity; for LFP packs, charge to 100% periodically for BMS calibration per OEM manual.",
      "Keep storage state of charge around 50%–60% if leaving an EV parked for 2+ weeks.",
    ],
    sources: [{ label: "BEE EV Ownership Guidelines", url: "https://beeindia.gov.in/" }],
  },
  {
    slug: "basic-vehicle-safety-checks",
    title: "Basic Pre-Trip Vehicle Safety Checks (5-Minute Walkaround)",
    appliesTo: "Cars, Bikes & Scooters",
    summary:
      "A quick 5-minute walkaround check for tyres, lights, wipers, horn, mirrors, and documents before any highway journey.",
    safetyPrecaution:
      "Never open a pressurized radiator or coolant expansion cap while the engine is hot—wait until completely cool to avoid scalding steam.",
    publishedDate: "2026-12-03",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "P-O-W-D-E-R-S Pre-Highway Routine",
        paragraphs: [
          "Inspect Fuel/Charge, Oil/Coolant levels (cold), Wiper washer fluid, Tyre tread/air pressure (including spare tyre), Lights/Indicators, and Brakes before leaving city limits.",
        ],
      },
    ],
    checklist: [
      "Check spare tyre pressure and confirm wheel spanner, jack, and warning triangle are onboard.",
      "Test brake lamps, headlamps, hazard lights, and horn before night drives.",
    ],
    sources: [{ label: "MoRTH Highway Safety Checklist", url: "https://morth.nic.in/" }],
  },
  {
    slug: "used-vehicle-inspection-guidance",
    title: "Used Vehicle Inspection Guidance: Step-by-Step Buyer Checklist",
    appliesTo: "Used Cars, Bikes & Scooters",
    summary:
      "How to evaluate paint thickness, chassis alignment, cold-start behaviour, suspension knocks, and paperwork before paying a token.",
    safetyPrecaution:
      "Meet sellers in daylight at public locations or authorized workshops, test-drive only with valid licence/insurance verification, and never rely solely on verbal promises.",
    publishedDate: "2026-12-05",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Daylight & Cold-Start Discipline",
        paragraphs: [
          "Always inspect used vehicles in clear daylight—never under dim evening streetlights that hide mismatched panel repainting or rust bubbles. Request that the engine remain cold prior to your arrival.",
        ],
      },
    ],
    checklist: [
      "Inspect radiator support bolts, A/B/C pillars, and boot floor seams for non-factory welds.",
      "Test every electrical switch, AC cooling, ABS warning self-check, and steering alignment.",
    ],
    sources: [{ label: "Parivahan RC Verification Portal", url: "https://parivahan.gov.in/" }],
  },
];

export function getMaintenanceBySlug(slug: string): MaintenanceTopic | undefined {
  return MAINTENANCE_TOPICS.find((m) => m.slug === slug);
}
