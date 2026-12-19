import type { TechTopic } from "./types";

export const AUTO_TECH_TOPICS: TechTopic[] = [
  {
    slug: "internal-combustion-engines",
    title: "Internal Combustion Engines (ICE) Explained",
    domain: "Powertrain Fundamentals",
    summary:
      "How 4-stroke petrol (SI) and diesel (CI) engines convert fuel into mechanical rotation, and what cylinder count and Atkinson cycles mean.",
    publishedDate: "2026-11-12",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "The Four-Stroke Cycle",
        paragraphs: [
          "Almost all modern passenger cars, motorcycles, and scooters use four-stroke engines: Intake (air/fuel enters), Compression (piston compresses mixture), Power/Combustion (spark plug or compression ignites mixture, pushing the piston down), and Exhaust (burnt gases exit).",
        ],
        diagramType: "ice-four-stroke",
      },
      {
        heading: "Petrol (Spark Ignition) vs Diesel (Compression Ignition)",
        paragraphs: [
          "Petrol engines mix air and fuel and ignite it with a spark plug. Diesel engines compress pure air to much higher ratios so injected diesel self-ignites from heat—yielding higher thermal efficiency and low-end torque.",
        ],
      },
    ],
    keyTakeaways: [
      "Four-stroke engines complete one power pulse every two crankshaft revolutions.",
      "3-cylinder engines reduce friction for economy; 4-cylinder engines balance vibration more smoothly.",
    ],
    sources: [{ label: "SAE Automotive Fundamentals", url: "https://www.araiindia.com/" }],
  },
  {
    slug: "electric-motors",
    title: "Electric Motors in EVs (PMSM & Induction)",
    domain: "Electric Propulsion",
    summary:
      "Why permanent-magnet synchronous motors (PMSM) dominate Indian EVs, how inverters control speed, and why single-speed gearboxes work.",
    publishedDate: "2026-11-14",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "From DC Battery to AC Rotating Magnetic Field",
        paragraphs: [
          "EV batteries store Direct Current (DC), while modern traction motors use Alternating Current (AC). Power electronics called an inverter convert DC into variable-frequency three-phase AC to control motor RPM and torque smoothly.",
        ],
        diagramType: "ev-powertrain",
      },
      {
        heading: "Why EVs Rarely Need Multi-Speed Gearboxes",
        paragraphs: [
          "Because an electric motor produces full torque from 0 rpm and spins cleanly past 12,000+ rpm, a single fixed reduction gear handles start-stop traffic and highway cruising without clutch wear.",
        ],
      },
    ],
    keyTakeaways: [
      "PMSM motors deliver compact packaging and high efficiency in stop-start traffic.",
      "Inverters also run in reverse during regenerative braking to recharge the battery.",
    ],
    sources: [{ label: "BEE India EV Primer", url: "https://beeindia.gov.in/" }],
  },
  {
    slug: "hybrid-systems",
    title: "Hybrid Systems: Mild, Strong & Plug-In Hybrids",
    domain: "Electrified Powertrains",
    summary:
      "Clear distinction between 12V/48V mild hybrids (assist only), self-charging strong hybrids (EV creep + e-CVT), and plug-in hybrids.",
    publishedDate: "2026-11-16",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Mild Hybrid vs Strong Hybrid",
        paragraphs: [
          "A Mild Hybrid (ISG) uses a belt-driven starter-generator to enable idle start-stop and light torque assist, but cannot propel the car purely on electricity.",
          "A Strong Hybrid (such as Toyota/Maruti e-Drive or Honda e:HEV) houses a high-voltage battery and traction motor capable of driving the wheels silently at low speeds and seamlessly blending engine and electric power.",
        ],
        diagramType: "hybrid-series-parallel",
      },
    ],
    keyTakeaways: [
      "Check badge claims carefully: 'Smart/Mild Hybrid' does not offer pure EV driving.",
      "Strong hybrids achieve highest efficiency gains in dense urban traffic.",
    ],
    sources: [{ label: "Toyota Hybrid System Overview", url: "https://www.toyotabharat.com/" }],
  },
  {
    slug: "turbochargers",
    title: "Turbochargers & Downsized Engines Explained",
    domain: "Powertrain Fundamentals",
    summary:
      "How exhaust gases spin a turbine to force denser air into smaller engines, plus turbo lag and warm-up/cool-down care.",
    publishedDate: "2026-11-18",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Turning Exhaust Energy Into Boost Pressure",
        paragraphs: [
          "A turbocharger uses hot exhaust gases exiting the cylinders to spin a turbine wheel coupled to an intake compressor. Compressed air passes through an intercooler to become cooler and denser, allowing a 1.0L or 1.2L engine to deliver power comparable to a larger naturally aspirated engine.",
        ],
      },
      {
        heading: "Practical Ownership Care",
        paragraphs: [
          "Turbochargers spin past 1,50,000 rpm and rely on clean engine oil for cooling and lubrication. Avoid revving hard immediately on a cold start, and let the engine idle briefly after sustained high-speed highway runs before switching off.",
        ],
      },
    ],
    keyTakeaways: [
      "Turbo engines offer strong mid-range torque but consume more fuel when driven aggressively under boost.",
      "Use manufacturer-specified synthetic oil grades on schedule.",
    ],
    sources: [{ label: "MotorVista Powertrain Reference", url: "https://www.araiindia.com/" }],
  },
  {
    slug: "abs",
    title: "Anti-Lock Braking System (ABS): Single vs Dual-Channel",
    domain: "Active Safety",
    summary:
      "How wheel-speed sensors prevent tyre lock-up under panic braking so you retain steering control on wet or sandy surfaces.",
    publishedDate: "2026-11-20",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Why Locked Tyres Lose Steering Control",
        paragraphs: [
          "When a tyre skids (locks completely), static friction drops to sliding friction and the vehicle cannot steer around hazards. ABS uses wheel-speed sensors and a hydraulic modulator to pulse brake pressure dozens of times per second just below lock-up.",
        ],
        diagramType: "abs-ebd-flow",
      },
      {
        heading: "Single-Channel vs Dual-Channel ABS on Motorcycles",
        paragraphs: [
          "Single-channel ABS monitors only the front wheel, leaving the rear wheel able to skid under hard rear braking. Dual-channel ABS protects both front and rear wheels independently.",
        ],
      },
    ],
    keyTakeaways: [
      "When ABS engages, keep firm steady pressure on the brake pedal/lever—do not pump manually.",
      "Pulsing vibrations in the brake pedal during emergency stops are normal ABS operation.",
    ],
    sources: [{ label: "Global NCAP Active Safety Briefing", url: "https://www.globalncap.org/" }],
  },
  {
    slug: "ebd",
    title: "Electronic Brakeforce Distribution (EBD)",
    domain: "Active Safety",
    summary:
      "How EBD dynamically balances front and rear braking pressure based on passenger load, cargo weight, and weight transfer.",
    publishedDate: "2026-11-21",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Dynamic Front-to-Rear Load Compensation",
        paragraphs: [
          "Under braking, vehicle weight shifts forward onto the front tyres. If a car is empty, the lightly loaded rear wheels would lock early; if the boot and rear bench are full, the rear tyres can safely contribute more stopping force. EBD adjusts hydraulic pressure per axle automatically before ABS even needs to intervene.",
        ],
      },
    ],
    keyTakeaways: [
      "EBD works continuously during everyday braking, not only in panic stops.",
      "Paired with ABS and ESC, EBD improves straight-line braking stability.",
    ],
    sources: [{ label: "Bharat NCAP Safety Systems Guide", url: "https://www.bncap.in/" }],
  },
  {
    slug: "airbags",
    title: "Airbags Explained: Front, Side, Curtain & Why Seatbelts Come First",
    domain: "Passive Safety",
    summary:
      "How pyrotechnic inflators deploy within milliseconds, why 6 airbags matter for side impacts, and why seatbelts are essential for safe deployment.",
    publishedDate: "2026-11-22",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Supplemental Restraint System (SRS)",
        paragraphs: [
          "Airbags are labeled SRS—Supplemental Restraint System—because they supplement three-point seatbelts rather than replacing them. Accelerometers trigger rapid nitrogen/argon inflation in ~25–40 milliseconds during severe impacts to cushion the head and chest.",
        ],
      },
      {
        heading: "2 Airbags vs 6 Airbags",
        paragraphs: [
          "Dual front airbags only cushion frontal collisions. Side torso airbags (mounted in front seatbacks) and full-length curtain airbags (along roof rails) protect occupants' heads and ribs in T-bone side crashes and rollovers.",
        ],
      },
    ],
    keyTakeaways: [
      "Never place unanchored objects or feet on the dashboard above the passenger airbag.",
      "Keep rear passengers belted—unbelted occupants risk severe injury in crashes.",
    ],
    sources: [{ label: "Bharat NCAP Safety Framework", url: "https://www.bncap.in/" }],
  },
  {
    slug: "adas",
    title: "ADAS (Advanced Driver Assistance Systems) in Indian Traffic",
    domain: "Active Safety & Automation",
    summary:
      "What Level-1 and Level-2 ADAS features (AEB, Lane Keep, Adaptive Cruise) actually do—and their limitations on Indian roads.",
    publishedDate: "2026-11-24",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Cameras, Radar, and Level-2 Assistance",
        paragraphs: [
          "ADAS combines forward-facing windscreen cameras and millimetre-wave radar sensors to support Autonomous Emergency Braking (AEB), Lane Departure Warning, Lane Keep Assist, Blind-Spot Monitoring, and Adaptive Cruise Control.",
          "Level-2 means the vehicle can assist both steering and speed temporarily, while the human driver remains 100% legally and physically responsible at all times.",
        ],
      },
      {
        heading: "Indian Road Realities",
        paragraphs: [
          "Faded lane markings, abrupt pedestrian/two-wheeler cut-ins, and unlit obstacles require caution. Learn how to toggle intrusive steering interventions safely in city congestion while keeping collision warnings active.",
        ],
      },
    ],
    keyTakeaways: [
      "ADAS is driver assistance—not autonomous self-driving.",
      "Keep windscreen camera areas and bumper radar covers clean.",
    ],
    sources: [{ label: "Bharat NCAP / Global NCAP ADAS Guidelines", url: "https://www.bncap.in/" }],
  },
  {
    slug: "traction-control",
    title: "Traction Control (TCS / ESC) in Cars and Motorcycles",
    domain: "Active Safety",
    summary:
      "How wheel-slip monitoring prevents spin-outs on wet asphalt, gravel, and loose surfaces by trimming torque or braking slipping wheels.",
    publishedDate: "2026-11-26",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Stopping Wheelspin Before Loss of Control",
        paragraphs: [
          "When driven wheels spin faster than road speed—such as accelerating over wet painted road markings, mud, or loose gravel—Traction Control reduces engine ignition/motor torque and, in car ESC systems, selectively brakes the spinning wheel to restore grip.",
        ],
      },
    ],
    keyTakeaways: [
      "ESC (Electronic Stability Control) combines ABS, EBD, and traction management to counter skids.",
      "Leave Traction Control ON for street riding and highway driving.",
    ],
    sources: [{ label: "Global NCAP ESC Campaign", url: "https://www.globalncap.org/" }],
  },
  {
    slug: "regenerative-braking",
    title: "Regenerative Braking in EVs and Hybrids",
    domain: "Energy Recovery",
    summary:
      "How electric traction motors reverse into generators during deceleration to recapture kinetic energy and extend brake-pad life.",
    publishedDate: "2026-11-28",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Turning Momentum Back Into Battery Charge",
        paragraphs: [
          "When you lift off the accelerator or press the brake lightly in an EV or hybrid, the electric motor switches to generator mode. Resistance slows the vehicle down while feeding electricity back into the high-voltage battery.",
        ],
        diagramType: "reg-braking",
      },
      {
        heading: "Why Regen Drops When the Battery Is at 100%",
        paragraphs: [
          "A completely full battery cannot safely absorb extra charging current, so regenerative braking feels noticeably weaker between 95% and 100% State of Charge—always expect normal friction-brake feel right after a full charge.",
        ],
      },
    ],
    keyTakeaways: [
      "Regen recovers the most energy in stop-start city traffic and downhill descents.",
      "Friction disc/drum brakes still handle emergency stops and final complete stops.",
    ],
    sources: [{ label: "BEE Electric Mobility Education", url: "https://beeindia.gov.in/" }],
  },
  {
    slug: "vehicle-batteries",
    title: "Vehicle Batteries: 12V Lead-Acid vs High-Voltage LFP & NMC Packs",
    domain: "Energy Storage",
    summary:
      "Why even electric cars still carry a 12V auxiliary battery, plus the real differences between LFP and NMC traction packs.",
    publishedDate: "2026-11-30",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "The 12V Auxiliary Battery (ICE & EVs)",
        paragraphs: [
          "Every petrol/diesel car needs a 12V lead-acid battery to crank the starter motor and run electronics. Even EVs carry a 12V auxiliary battery to power door locks, safety contactors, headlights, and ECUs before the high-voltage pack connects.",
        ],
      },
      {
        heading: "LFP vs NMC Traction Batteries",
        paragraphs: [
          "LFP (Lithium Iron Phosphate) offers high thermal stability, tolerates regular 100% calibration charges, and lasts thousands of cycles—making it popular in Indian EVs. NMC (Nickel Manganese Cobalt) offers higher energy density per kg for compact packaging.",
        ],
      },
    ],
    keyTakeaways: [
      "If an EV's 12V battery dies, the car will not enter Ready mode even if the main battery is full.",
      "Follow OEM guidance on weekly/monthly 100% balancing charges for LFP packs.",
    ],
    sources: [{ label: "Tata.ev Battery Architecture Resources", url: "https://ev.tatamotors.com/" }],
  },
  {
    slug: "ev-charging",
    title: "EV Charging Explained: AC Slow, Wallbox & CCS2 DC Fast Charging",
    domain: "Charging Infrastructure",
    summary:
      "Understand kW vs kWh, 15A home sockets, 7.2 kW AC wallboxes, CCS2 DC fast chargers, and why charging slows above 80%.",
    publishedDate: "2026-12-02",
    lastUpdated: "2026-12-19",
    image: "/images/cat-ev.jpg",
    sections: [
      {
        heading: "AC Charging vs DC Fast Charging",
        paragraphs: [
          "Home 15A sockets (3.3 kW) and wallboxes (7.2 kW) deliver AC power to the car's onboard charger, which converts AC to DC into the battery—ideal for overnight charging.",
          "Public CCS2 DC fast chargers bypass the onboard limit and supply high-voltage DC directly to the pack, taking most Indian EVs from 10% to 80% in 40–60 minutes.",
        ],
      },
      {
        heading: "The 80% Taper Curve",
        paragraphs: [
          "Above 80% State of Charge, the Battery Management System slows DC charging current dramatically to protect cells from heat and plating. On highway trips, unplugging around 80%–85% saves time.",
        ],
      },
    ],
    keyTakeaways: [
      "Battery capacity (kWh) ÷ Charging speed (kW) gives approximate theoretical hours.",
      "Ensure proper earthing on any 15A home EV socket to prevent charging faults.",
    ],
    sources: [{ label: "Ministry of Power / BEE EV Charging Standards", url: "https://beeindia.gov.in/" }],
  },
  {
    slug: "suspension",
    title: "Suspension Systems: MacPherson Strut, Torsion Beam, USD & Monoshock",
    domain: "Chassis & Ride",
    summary:
      "How springs and dampers isolate potholes, preserve tyre contact patch, and why car and motorcycle layouts differ.",
    publishedDate: "2026-12-04",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Springs Absorb Energy; Dampers Control Oscillation",
        paragraphs: [
          "Coil springs compress over bumps, while hydraulic shock absorbers (dampers) control rebound so the vehicle does not bounce uncontrollably afterward. On cars, MacPherson struts are standard upfront, paired with twist-beam or multi-link rear setups.",
        ],
      },
      {
        heading: "Two-Wheeler Telescopic vs USD Forks",
        paragraphs: [
          "Upside-Down (USD) motorcycle forks place the thicker outer tube at the top triple clamp, increasing rigidity under hard braking and cornering compared with conventional telescopic forks.",
        ],
      },
    ],
    keyTakeaways: [
      "Multi-link rear suspensions generally isolate uneven road surfaces better than torsion beams.",
      "Check fork seals on bikes and strut oil leaks on cars during routine washes.",
    ],
    sources: [{ label: "MotorVista Chassis Reference", url: "https://www.araiindia.com/" }],
  },
  {
    slug: "transmission",
    title: "Transmissions Compared: MT, AMT, CVT/IVT, AT, DCT & e-CVT",
    domain: "Drivetrain",
    summary:
      "Honest pros, cons, and city/highway trade-offs of every automatic and manual gearbox sold in India today.",
    publishedDate: "2026-12-06",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Comparing Automatic Gearbox Architectures",
        paragraphs: [
          "AMT (Automated Manual) automates a regular manual clutch—affordable and fuel-efficient, with slight shift pauses. CVT/IVT uses belts/chains and pulleys for seamless city smoothness. Torque-Converter AT uses fluid coupling for durable, jerk-free shifts. DCT (Dual-Clutch) delivers rapid shifts for performance, though dry-clutch DCTs dislike creeping without holding brakes.",
        ],
      },
    ],
    keyTakeaways: [
      "CVT and Torque-Converter AT excel in heavy bumper-to-bumper Indian traffic.",
      "In AMTs and DCTs, engage Neutral (N) at long red lights to reduce clutch heat.",
    ],
    sources: [{ label: "MotorVista Drivetrain Reference", url: "https://www.araiindia.com/" }],
  },
  {
    slug: "vehicle-safety-ratings",
    title: "Vehicle Safety Ratings: Bharat NCAP & Global NCAP Explained",
    domain: "Crashworthiness",
    summary:
      "How Adult Occupant Protection (AOP), Child Occupant Protection (COP), and Safety Assist protocols are scored—and why you must check test dates.",
    publishedDate: "2026-12-08",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Reading Star Ratings Properly",
        paragraphs: [
          "Both Bharat NCAP and Global NCAP evaluate frontal offset deformable barrier impacts, side impact, pole side impact (for higher star tiers), ESC presence, and child restraint fitment.",
          "Always verify the test protocol year and exact model specification (e.g., India-spec right-hand drive with standard vs optional airbags). A 5-star rating from 2018 used less stringent criteria than 2023–2026 protocols.",
        ],
      },
    ],
    keyTakeaways: [
      "Check both Adult (AOP) and Child (COP) scores plus body-shell stability notes.",
      "5-star scores require ESC and side/curtain head protection under modern protocols.",
    ],
    sources: [
      { label: "Bharat NCAP Official Website", url: "https://www.bncap.in/" },
      { label: "Global NCAP Safer Cars For India", url: "https://www.globalncap.org/" },
    ],
  },
  {
    slug: "connected-car-technology",
    title: "Connected Car Technology: Telematics, eCall, OTA & Privacy",
    domain: "Vehicle Software",
    summary:
      "What embedded eSIM telematics enable—geofencing, crash alerts, remote AC, OTA updates—and how owners should manage data permissions.",
    publishedDate: "2026-12-10",
    lastUpdated: "2026-12-19",
    sections: [
      {
        heading: "Inside Embedded Vehicle Telematics",
        paragraphs: [
          "Connected cars and smart EVs embed an automotive-grade eSIM (Telematics Control Unit) that transmits diagnostics, GPS location, trip logs, and remote lock/climate commands via manufacturer cloud servers.",
        ],
      },
      {
        heading: "Subscription Renewals & Data Hygiene",
        paragraphs: [
          "Most brands include 1 to 3 years of connected-tech services free before charging annual renewal fees. If selling a connected vehicle, always de-link your primary mobile number and reset app access at the dealership or in the companion app.",
        ],
      },
    ],
    keyTakeaways: [
      "Verify recurring connected-suite subscription pricing after the complimentary trial ends.",
      "Transfer or unlink telematics accounts immediately when selling a vehicle.",
    ],
    sources: [{ label: "MoRTH / Automotive Telematics Standards", url: "https://morth.nic.in/" }],
  },
];

export function getTechTopicBySlug(slug: string): TechTopic | undefined {
  return AUTO_TECH_TOPICS.find((t) => t.slug === slug);
}
