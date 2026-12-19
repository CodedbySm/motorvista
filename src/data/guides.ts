import type { GuideRecord } from "./types";

export const BUYING_GUIDES: GuideRecord[] = [
  {
    slug: "how-to-choose-a-first-car",
    title: "How to Choose a First Car in India",
    category: "First-Time Buyers",
    summary:
      "A practical framework for first-time Indian car buyers covering total budget, parking dimensions, safety ratings, transmission ease, and 5-year ownership costs.",
    readTime: "6 min read",
    publishedDate: "2026-11-10",
    lastUpdated: "2026-12-19",
    image: "/images/cat-cars.jpg",
    sections: [
      {
        heading: "1. Calculate On-Road Budget, Not Just Ex-Showroom Price",
        paragraphs: [
          "Advertised car prices in India are ex-showroom figures. State RTO road tax, mandatory third-party plus own-damage insurance, FASTag, and extended warranty typically add 12% to 22% depending on your state and fuel type.",
          "Before visiting a showroom, fix a hard ceiling for the final on-road figure and reserve funds for basic safety accessories such as a dual-channel dashcam and tyre inflator.",
        ],
      },
      {
        heading: "2. Match Dimensions and Transmission to Daily Traffic",
        paragraphs: [
          "Measure your home parking bay and common urban lanes. A sub-4-metre hatchback or compact SUV with tight turning radius is far less stressful for a new driver than a wide 3-row SUV.",
          "If your commute involves stop-and-go city congestion, test-drive an automatic (AMT, CVT/IVT, or torque-converter) alongside a manual gearbox before deciding.",
        ],
        bullets: [
          "Minimum safety baseline: 6 airbags (or highest available on platform), ABS with EBD, and Electronic Stability Program (ESP).",
          "Check Global NCAP or Bharat NCAP test reports for the specific India-spec body shell.",
          "Verify driver seat height adjustment and rearward visibility during your test drive.",
        ],
      },
    ],
    examples: [
      "A buyer with a ₹9 Lakh on-road ceiling in Maharashtra will generally shop in the ₹7.3–7.7 Lakh ex-showroom bracket.",
      "Compact city commuters driving under 800 km/month usually spend less overall with naturally aspirated petrol than paying extra upfront for diesel or strong hybrid.",
    ],
    keyTakeaways: [
      "Always budget on-road price including state RTO, zero-depreciation insurance, and extended warranty.",
      "Prioritize structural crash safety, ESP, and visibility over cosmetic sunroofs.",
      "Test-drive the exact transmission and engine variant you intend to buy.",
    ],
    sources: [
      { label: "Bharat NCAP Official Portal", url: "https://www.bncap.in/" },
      { label: "Parivahan Sewa (MoRTH India)", url: "https://parivahan.gov.in/" },
    ],
    relatedGuideSlugs: [
      "how-to-choose-a-family-car",
      "vehicle-insurance-explained",
      "how-to-calculate-ownership-cost",
    ],
  },
  {
    slug: "how-to-choose-a-first-bike",
    title: "How to Choose a First Motorcycle in India",
    category: "Two-Wheelers",
    summary:
      "How to pick your first bike based on seat height, kerb weight, braking safety (ABS), engine tractability, and protective riding gear.",
    readTime: "5 min read",
    publishedDate: "2026-11-12",
    lastUpdated: "2026-12-19",
    image: "/images/cat-bikes.jpg",
    sections: [
      {
        heading: "1. Fitment First: Seat Height, Reach, and Kerb Weight",
        paragraphs: [
          "A beginner motorcycle should let you place at least the balls of both feet comfortably on the ground at traffic stops. Excessively heavy kerb weight (190+ kg) magnifies minor low-speed balance mistakes.",
          "Sit on the motorcycle with both feet down and test pushing it backwards out of a parking spot before judging engine specifications.",
        ],
      },
      {
        heading: "2. Prioritize ABS and Predictable Power Delivery",
        paragraphs: [
          "In India, motorcycles above 125 cc must feature at least single-channel ABS, while bikes up to 125 cc use CBS. Where budget permits, Dual-Channel ABS adds valuable rear-wheel lock prevention on wet roads and gravel.",
          "For your first geared motorcycle, a tractable 125 cc to 160 cc engine with linear torque is easier to master than peaky supersport powerbands.",
        ],
        bullets: [
          "Budget ₹5,000–₹10,000 separately for an ISI/ECE 22.06 full-face helmet and riding gloves.",
          "Prefer tubeless tyres over tube-type tyres for safer puncture handling.",
        ],
      },
    ],
    examples: [
      "A 160 cc naked commuter (~145 kg) offers forgiving upright ergonomics and ~40–45 km/l economy while learning clutch control.",
    ],
    keyTakeaways: [
      "Comfortably flat-footing or ball-of-foot contact builds confidence faster than peak horsepower.",
      "Choose Dual-Channel ABS and tubeless tyres whenever available in your budget.",
      "Factor protective gear into your day-one purchase budget.",
    ],
    sources: [
      { label: "Ministry of Road Transport & Highways (MoRTH)", url: "https://morth.nic.in/" },
    ],
    relatedGuideSlugs: [
      "how-to-choose-a-city-commuter-bike",
      "petrol-vs-electric",
      "vehicle-registration-basics",
    ],
  },
  {
    slug: "petrol-vs-diesel",
    title: "Petrol vs Diesel Cars in India: Running Cost & Practicality",
    category: "Powertrain Decisions",
    summary:
      "Compare BS6 Phase 2 petrol and diesel engines on purchase premium, fuel economy, DPF maintenance, torque, and NCR/city ownership rules.",
    readTime: "6 min read",
    publishedDate: "2026-11-14",
    lastUpdated: "2026-12-19",
    image: "/images/cat-cars.jpg",
    sections: [
      {
        heading: "1. Upfront Price Gap and Breakeven Distance",
        paragraphs: [
          "BS6 diesel variants typically cost ₹1.2 Lakh to ₹2.2 Lakh more ex-showroom than equivalent petrol variants due to complex exhaust after-treatment systems (DOC, DPF, and SCR/AdBlue).",
          "At current Indian fuel price spreads, buyers generally need 1,500+ km of monthly driving—mostly on highways—to recover the higher purchase and insurance cost within 4–5 years.",
        ],
      },
      {
        heading: "2. DPF Regeneration and Regional Age Rules",
        paragraphs: [
          "Modern BS6 diesels trap soot in a Diesel Particulate Filter (DPF). Purely short, slow urban trips can prevent passive regeneration, triggering warning lights that require sustained highway RPMs or workshop regeneration.",
          "Additionally, Delhi-NCR enforces a 10-year validity limit on diesel passenger cars compared to 15 years for petrol, which affects long-term resale in northern markets.",
        ],
      },
    ],
    examples: [
      "At 1,800 km/month on expressways, a 22 km/l diesel SUV saves noticeably on fuel compared to a 13 km/l turbo-petrol SUV.",
      "At 600 km/month inside city limits, a naturally aspirated petrol or hybrid avoids DPF complications and lower upfront loan EMI.",
    ],
    keyTakeaways: [
      "Choose diesel primarily for heavy highway mileage (1,500+ km/month) or frequent full-load touring.",
      "Avoid diesel if your use is short 5–10 km urban hops in traffic.",
      "Check state/NCR vehicle age regulations before buying.",
    ],
    sources: [
      { label: "CPCB / MoRTH Emission Standards Context", url: "https://morth.nic.in/" },
    ],
    relatedGuideSlugs: [
      "petrol-vs-electric",
      "hybrid-vs-electric",
      "how-to-calculate-ownership-cost",
    ],
  },
  {
    slug: "petrol-vs-electric",
    title: "Petrol vs Electric Vehicles: When Does an EV Make Financial Sense?",
    category: "Powertrain Decisions",
    summary:
      "An honest breakdown of purchase price, home charging electricity rates, battery warranty, and real-world range for Indian cars and two-wheelers.",
    readTime: "6 min read",
    publishedDate: "2026-11-15",
    lastUpdated: "2026-12-19",
    image: "/images/cat-ev.jpg",
    sections: [
      {
        heading: "1. Energy Cost Per Kilometre (Home Charging vs Public DC)",
        paragraphs: [
          "Charging an electric car at home on domestic Indian tariffs (~₹7–₹10 per kWh) typically works out to roughly ₹1.00–₹1.50 per km, compared with ₹5.50–₹8.50 per km for petrol cars depending on fuel economy.",
          "Frequent reliance on commercial DC fast chargers (often ₹18–₹25/kWh plus GST) narrows that gap, making dedicated home or workplace parking sockets the single biggest enabler of EV savings.",
        ],
      },
      {
        heading: "2. Two-Wheelers vs Cars: Different Payback Speeds",
        paragraphs: [
          "Electric scooters often carry a modest ₹25,000–₹45,000 premium over 125 cc petrol scooters, which heavy daily commuters (40+ km/day) can recover within 2 to 3 years.",
          "Electric cars carry a larger upfront premium (₹2–₹4 Lakh over comparable petrol trims), so high monthly distance and state road-tax waivers determine payback speed.",
        ],
      },
    ],
    examples: [
      "An EV car consuming 14 kWh/100 km charged at ₹8/kWh costs ~₹1.12/km in electricity.",
    ],
    keyTakeaways: [
      "Confirm apartment or home charging permission before booking an EV.",
      "Compare real-world C75/city range rather than laboratory MIDC numbers.",
      "Factor in lower routine EV servicing (no engine oil, spark plugs, or clutch wear).",
    ],
    sources: [
      { label: "Bureau of Energy Efficiency (BEE) e-Mobility", url: "https://beeindia.gov.in/" },
    ],
    relatedGuideSlugs: [
      "how-to-choose-an-ev",
      "hybrid-vs-electric",
      "how-to-calculate-ownership-cost",
    ],
  },
  {
    slug: "hybrid-vs-electric",
    title: "Strong Hybrid vs Pure Electric (BEV): Which Suits Your Driving?",
    category: "Powertrain Decisions",
    summary:
      "Understand how self-charging strong hybrids bridge the gap between petrol and pure battery-electric cars for Indian highway and urban drivers.",
    readTime: "5 min read",
    publishedDate: "2026-11-16",
    lastUpdated: "2026-12-19",
    image: "/images/cat-hybrid.svg",
    sections: [
      {
        heading: "1. Charging Dependency vs Fuel Station Freedom",
        paragraphs: [
          "A Strong Hybrid (such as Toyota e-Drive or Honda e:HEV) generates its own electric charge from braking regeneration and the petrol engine. You refuel at any petrol pump in 3 minutes.",
          "A Battery Electric Vehicle (BEV) produces zero tailpipe emissions and lower energy cost per km when home-charged, but long highway journeys depend on functional CCS2 fast chargers.",
        ],
      },
      {
        heading: "2. Maintenance, Boot Space, and Policy Benefits",
        paragraphs: [
          "Strong hybrids carry both a petrol engine and high-voltage battery, so routine engine oil servicing continues, though brake pads often last longer thanks to regenerative braking. Hybrid batteries also sit under the boot floor on several Indian SUVs/sedans, reducing luggage volume.",
        ],
      },
    ],
    examples: [
      "Buyers making frequent 500+ km trips on corridors with sparse fast chargers often prefer Strong Hybrids.",
      "Single-city commuters with a 7.2 kW home wallbox save more per km with a BEV.",
    ],
    keyTakeaways: [
      "Strong hybrids excel when home charging is unavailable or long unpredictable highway runs are common.",
      "BEVs deliver lower energy costs and zero tailpipe emissions when home charging is available.",
    ],
    sources: [
      { label: "Toyota Bharat Hybrid Overview", url: "https://www.toyotabharat.com/" },
      { label: "Tata.ev Official Portal", url: "https://ev.tatamotors.com/" },
    ],
    relatedGuideSlugs: ["petrol-vs-electric", "how-to-choose-an-ev", "petrol-vs-diesel"],
  },
  {
    slug: "how-to-calculate-vehicle-mileage",
    title: "How to Calculate Real-World Vehicle Mileage Accurately",
    category: "Ownership Basics",
    summary:
      "Learn the tank-to-tank method, why dashboard MID fuel economy differs from actual fuel bills, and how EV efficiency (Wh/km) works.",
    readTime: "4 min read",
    publishedDate: "2026-11-18",
    lastUpdated: "2026-12-19",
    image: "/images/cat-autotech.svg",
    sections: [
      {
        heading: "1. The Tank-to-Tank Measurement Method",
        paragraphs: [
          "Instrument-cluster fuel economy displays estimate consumption from injector pulse data and can read 5%–10% optimistically. The most reliable check is the tank-to-tank method across at least two full tanks.",
        ],
        bullets: [
          "Fill fuel up to the first auto-cutoff (avoid overfilling past the neck) and reset Trip A to 0.0 km.",
          "Drive normally for 200–400 km, then refuel at a similar pump up to the first auto-cutoff.",
          "Divide Trip Distance (km) by Litres Filled = Real-World Mileage (km/l).",
        ],
      },
      {
        heading: "2. Understanding ARAI / MIDC vs Real Conditions",
        paragraphs: [
          "ARAI and MIDC figures are measured in controlled laboratory drive cycles with standardized acceleration and ambient temperatures—without dense Indian bumper-to-bumper traffic, heavy AC loads, or uphill climbs.",
        ],
      },
    ],
    examples: [
      "If Trip A reads 312 km and the pump stops at 16.0 litres, real mileage is 312 ÷ 16 = 19.5 km/l.",
    ],
    keyTakeaways: [
      "Use the first auto-cutoff method over multiple tanks for accuracy.",
      "Expect 20%–35% variation between laboratory claims and heavy city AC traffic.",
    ],
    sources: [{ label: "ARAI India Standards", url: "https://www.araiindia.com/" }],
    relatedGuideSlugs: ["how-to-calculate-ownership-cost", "petrol-vs-diesel"],
  },
  {
    slug: "how-to-understand-horsepower",
    title: "How to Understand Horsepower (PS / bhp / kW) Without Jargon",
    category: "Technical Basics",
    summary:
      "Clear explanation of bhp, PS, and kW on Indian spec sheets, why peak RPM matters, and how power affects overtaking and top-end cruising.",
    readTime: "4 min read",
    publishedDate: "2026-11-20",
    lastUpdated: "2026-12-19",
    image: "/images/cat-autotech.svg",
    sections: [
      {
        heading: "1. bhp, PS, and kW Converted Simply",
        paragraphs: [
          "Indian brochures mix PS (Pferdestärke, metric horsepower), bhp (brake horsepower), and kW (kilowatts, standard for EVs). Practically, 1 PS is ~0.986 bhp, and 1 kW equals ~1.36 PS.",
          "Power measures the rate at which an engine or motor can perform work—crucial for sustaining highway speed, climbing inclines with passengers, and executing brisk overtakes.",
        ],
      },
      {
        heading: "2. Why Power-to-Weight Ratio Beats Raw Output",
        paragraphs: [
          "A 1,600 kg SUV with 120 PS does not accelerate like a 900 kg hatchback with 110 PS. Always compare power alongside kerb weight and gearing.",
        ],
      },
    ],
    examples: [
      "A 106 kW electric SUV produces roughly 144 PS (106 × 1.36).",
    ],
    keyTakeaways: [
      "1 kW ≈ 1.36 PS ≈ 1.34 bhp.",
      "Look at the RPM where peak power arrives and compare power-to-weight ratio.",
    ],
    sources: [{ label: "SAE / ISO Power Rating Basics", url: "https://www.araiindia.com/" }],
    relatedGuideSlugs: ["what-is-torque", "how-to-choose-a-first-car"],
  },
  {
    slug: "what-is-torque",
    title: "What Is Torque (Nm) and Why It Matters in City Driving?",
    category: "Technical Basics",
    summary:
      "Understand Newton-metres (Nm), low-end pulling force, why diesel and electric motors feel effortless in traffic, and torque vs power.",
    readTime: "4 min read",
    publishedDate: "2026-11-22",
    lastUpdated: "2026-12-19",
    image: "/images/cat-autotech.svg",
    sections: [
      {
        heading: "1. Twisting Force at the Crankshaft and Wheels",
        paragraphs: [
          "Torque (measured in Newton-metres, Nm) is the twisting force an engine or electric motor produces. Horsepower equals Torque × RPM (with a unit constant), which means high torque at low RPM translates into immediate pulling strength without downshifting.",
        ],
      },
      {
        heading: "2. Why EVs and Turbo-Diesels Feel Responsive",
        paragraphs: [
          "Naturally aspirated petrol engines build torque gradually toward 4,000–4,500 rpm. Turbocharged engines deliver a broad torque plateau from ~1,750 rpm, while electric motors produce peak torque virtually from 0 rpm.",
        ],
      },
    ],
    examples: [
      "A 250 Nm diesel SUV climbs ghat hairpins with 5 passengers and luggage at lower RPMs than a 140 Nm petrol engine.",
    ],
    keyTakeaways: [
      "Torque governs effortless urban roll-on acceleration and hill-climbing ease.",
      "Check both peak Nm and the RPM band where it is produced.",
    ],
    sources: [{ label: "MotorVista Engineering Reference", url: "https://www.araiindia.com/" }],
    relatedGuideSlugs: ["how-to-understand-horsepower", "petrol-vs-diesel"],
  },
  {
    slug: "how-to-choose-a-family-car",
    title: "How to Choose a Family Car in India",
    category: "Family Mobility",
    summary:
      "Evaluate rear-seat knee room, ISOFIX child-seat anchors, boot practicality, AC cooling for rear passengers, and crash ratings.",
    readTime: "5 min read",
    publishedDate: "2026-11-24",
    lastUpdated: "2026-12-19",
    image: "/images/cat-cars.jpg",
    sections: [
      {
        heading: "1. Rear-Seat Ergonomics & Child Safety",
        paragraphs: [
          "Bring actual family members on the showroom visit. Check rear thigh support, floor-tunnel hump height for a middle passenger, rear AC vents, and accessible ISOFIX child-seat anchors.",
        ],
      },
      {
        heading: "2. Practical Boot Volume vs 7-Seater Trade-Offs",
        paragraphs: [
          "Do not buy a 3-row 7-seater if you rarely carry 6–7 people: many compact 7-seaters leave under 200 litres of boot space with the third row upright. A spacious 5-seat SUV with 380–450 litres of boot often serves a family of four better.",
        ],
      },
    ],
    examples: [
      "Verify whether a 3-point seatbelt and adjustable headrest exist for the middle rear passenger.",
    ],
    keyTakeaways: [
      "Test rear-seat ingress/egress for elderly parents and ISOFIX fitment for child seats.",
      "Balance third-row occasional seating against everyday luggage volume.",
    ],
    sources: [{ label: "Bharat NCAP Child & Adult Protocols", url: "https://www.bncap.in/" }],
    relatedGuideSlugs: ["how-to-choose-a-first-car", "vehicle-insurance-explained"],
  },
  {
    slug: "how-to-choose-a-city-commuter-bike",
    title: "How to Choose a City Commuter Motorcycle",
    category: "Two-Wheelers",
    summary:
      "Optimize ergonomics, clutch lightness, suspension compliance over broken roads, fuel economy, and weather-ready braking.",
    readTime: "5 min read",
    publishedDate: "2026-11-26",
    lastUpdated: "2026-12-19",
    image: "/images/cat-bikes.jpg",
    sections: [
      {
        heading: "1. Ergonomics and Suspension Over Peak Speed",
        paragraphs: [
          "In 20–40 km/h urban traffic, an upright handlebar, neutral footpeg placement, and plush suspension travel matter far more than top speed above 120 km/h.",
          "Look for single-piece long seats if you frequently ride with a pillion or backpack.",
        ],
      },
      {
        heading: "2. Braking, Lighting, and Service Convenience",
        paragraphs: [
          "LED headlamps with wide spread help spot unmarked speed breakers at night. Choose a brand with an authorized service workshop within 15–20 minutes of your daily route.",
        ],
      },
    ],
    examples: [
      "Oil-cooled 160 cc commuters balance 40+ km/l efficiency with sufficient flyover overtaking punch.",
    ],
    keyTakeaways: [
      "Prioritize plush suspension, light clutch action, and upright posture.",
      "Pick tubeless tyres and ABS for monsoon reliability.",
    ],
    sources: [{ label: "MoRTH Road Safety Guidelines", url: "https://morth.nic.in/" }],
    relatedGuideSlugs: ["how-to-choose-a-first-bike", "petrol-vs-electric"],
  },
  {
    slug: "how-to-choose-an-ev",
    title: "How to Choose an Electric Vehicle (EV) in India",
    category: "Electric Mobility",
    summary:
      "Step-by-step checklist covering LFP vs NMC battery chemistry, CCS2 fast charging, real-world range calculation, and home electrical readiness.",
    readTime: "6 min read",
    publishedDate: "2026-11-28",
    lastUpdated: "2026-12-19",
    image: "/images/cat-ev.jpg",
    sections: [
      {
        heading: "1. Understand Battery Chemistry & Thermal Cooling",
        paragraphs: [
          "Most Indian electric cars use LFP (Lithium Iron Phosphate) cells for high cycle life and thermal stability in hot climates, while liquid cooling helps protect fast-charging speed and longevity.",
          "For electric two-wheelers, verify IP67 water-and-dust sealing and clear battery warranty degradation thresholds (e.g., 70% State of Health coverage).",
        ],
      },
      {
        heading: "2. Estimate Real-World Range Using the 70–75% Rule",
        paragraphs: [
          "Take the MIDC/ARAI claimed figure and multiply by 0.70–0.75 as a conservative planning baseline for mixed AC highway use. Ensure your typical weekly commute fits comfortably inside 20%–80% state-of-charge cycles.",
        ],
      },
    ],
    examples: [
      "A 45 kWh EV with 489 km MIDC rating reliably delivers ~340–365 km in realistic mixed driving.",
    ],
    keyTakeaways: [
      "Verify home/society electrical load sanction before installing a 7.2 kW AC wallbox.",
      "Read battery warranty exclusions (commercial use, deep-discharge storage, water damage).",
    ],
    sources: [{ label: "BEE Charging Infrastructure Guidelines", url: "https://beeindia.gov.in/" }],
    relatedGuideSlugs: ["petrol-vs-electric", "hybrid-vs-electric"],
  },
  {
    slug: "what-to-check-before-buying-a-used-vehicle",
    title: "What to Check Before Buying a Used Car or Bike in India",
    category: "Used Vehicles",
    summary:
      "Document verification via VAHAN/Parivahan, chassis/engine number checks, flood-damage red flags, service history, and pre-purchase inspection.",
    readTime: "6 min read",
    publishedDate: "2026-12-01",
    lastUpdated: "2026-12-19",
    image: "/images/cat-cars.jpg",
    sections: [
      {
        heading: "1. Paperwork & Legal Checks First",
        paragraphs: [
          "Verify the Registration Certificate (RC), chassis VIN and engine number match the physical vehicle, check active challans and hypothecation (bank loan NOC/Form 35), and verify insurance claim history.",
        ],
        bullets: [
          "Confirm RC status and fitness/tax validity through official Parivahan / mParivahan portals.",
          "Check authorized dealer service invoices to spot odometer rollbacks.",
          "Ensure Form 29 & Form 30 transfer signatures and valid PUC certificate.",
        ],
      },
      {
        heading: "2. Structural, Flood, and Mechanical Inspection",
        paragraphs: [
          "Look beneath seat rails, spare-wheel wells, and fuse boxes for silt lines or fresh rust indicating flood immersion. Inspect uneven panel gaps, mismatched paint overspray, and clutch/transmission smoothness on a cold start.",
        ],
      },
    ],
    examples: [
      "Always start a used vehicle when the engine is completely cold to hear timing chain rattle or smoke.",
    ],
    keyTakeaways: [
      "Never pay full cash without verifying hypothecation closure (bank NOC) and service history.",
      "Hire an independent mechanic or OEM pre-owned check for compression and OBD fault scanning.",
    ],
    sources: [{ label: "Parivahan Citizen Services", url: "https://parivahan.gov.in/" }],
    relatedGuideSlugs: ["vehicle-registration-basics", "vehicle-insurance-explained"],
  },
  {
    slug: "vehicle-insurance-explained",
    title: "Vehicle Insurance in India Explained: TP, Comprehensive, IDV & Add-Ons",
    category: "Insurance & Finance",
    summary:
      "Understand mandatory Third-Party coverage, Own-Damage policies, Insured Declared Value (IDV), No Claim Bonus (NCB), and practical add-ons.",
    readTime: "5 min read",
    publishedDate: "2026-12-03",
    lastUpdated: "2026-12-19",
    image: "/images/cat-autotech.svg",
    sections: [
      {
        heading: "1. Third-Party vs Comprehensive (Package) Policies",
        paragraphs: [
          "Under the Motor Vehicles Act, Third-Party (TP) liability insurance is legally mandatory (typically 3-year TP for new cars, 5-year TP for new two-wheelers). However, TP only covers injury or property damage caused to others—not damage to your own vehicle.",
          "Comprehensive insurance adds Own-Damage (OD) cover for accidents, theft, fire, and natural calamities.",
        ],
      },
      {
        heading: "2. Key Add-Ons Worth Evaluating",
        paragraphs: [
          "Zero Depreciation covers plastic/rubber/metal part depreciation during repairs. Return-to-Invoice (RTI) bridges the gap between IDV and invoice price in total-loss or theft cases. Engine/Battery Protect is helpful in flood-prone cities.",
        ],
      },
    ],
    examples: [
      "Dealer quotes often bundle higher-margin add-ons; compare identical IDV and add-ons with IRDAI-licensed insurers.",
    ],
    keyTakeaways: [
      "Do not under-declare IDV just to save small premiums—it lowers your theft/total-loss payout.",
      "Verify EV battery & charger cable coverage explicitly on electric vehicle policies.",
    ],
    sources: [
      { label: "IRDAI Motor Insurance Consumer Info", url: "https://irdai.gov.in/" },
    ],
    relatedGuideSlugs: ["vehicle-financing-basics", "how-to-calculate-ownership-cost"],
  },
  {
    slug: "vehicle-financing-basics",
    title: "Vehicle Financing Basics: EMI, Down Payment, Tenure & Total Interest",
    category: "Insurance & Finance",
    summary:
      "Learn how loan tenure, interest rate type (reducing balance vs flat), processing fees, and foreclosure rules affect your real vehicle cost.",
    readTime: "5 min read",
    publishedDate: "2026-12-05",
    lastUpdated: "2026-12-19",
    image: "/images/cat-autotech.svg",
    sections: [
      {
        heading: "1. Reducing Balance vs Flat Rate Quotes",
        paragraphs: [
          "Always confirm the effective annual reducing-balance interest rate (APR). A seemingly small 'flat' rate quote translates into nearly double the effective reducing interest rate.",
        ],
      },
      {
        heading: "2. Keep Tenure Balanced to Avoid Negative Equity",
        paragraphs: [
          "Stretching a car loan to 7 years shrinks monthly EMIs but drastically increases total interest paid and leaves you owing more than the car's depreciated resale value for years. Aim for at least 20% down payment and a 3–5 year tenure where feasible.",
        ],
      },
    ],
    examples: [
      "On ₹8,00,000 financed at 9.25% reducing rate, 5 years costs ~₹2.02 Lakh in interest vs ~₹1.19 Lakh over 3 years.",
    ],
    keyTakeaways: [
      "Compare bank/NBFC pre-approved offers against dealership finance quotes.",
      "Check prepayment/foreclosure penalties and hypothecation removal charges.",
    ],
    sources: [{ label: "Reserve Bank of India Financial Education", url: "https://www.rbi.org.in/" }],
    relatedGuideSlugs: ["vehicle-insurance-explained", "how-to-calculate-ownership-cost"],
  },
  {
    slug: "vehicle-registration-basics",
    title: "Vehicle Registration Basics in India: RTO, BH Series & Road Tax",
    category: "Documentation",
    summary:
      "Overview of permanent registration, state road tax slabs, BH-series eligibility, High Security Registration Plates (HSRP), and PUC rules.",
    readTime: "5 min read",
    publishedDate: "2026-12-07",
    lastUpdated: "2026-12-19",
    image: "/images/cat-autotech.svg",
    sections: [
      {
        heading: "1. State RTO Tax vs BH (Bharat) Series",
        paragraphs: [
          "Road tax is a state subject in India, ranging widely across states and increasing by ex-showroom price bracket and fuel type (with many states offering partial or full EV tax concessions).",
          "Eligible central/state government employees, defence personnel, and private-sector employees whose employers operate offices in four or more states/UTs can opt for BH-series registration, paying motor vehicle tax in two-year instalments.",
        ],
      },
      {
        heading: "2. HSRP, FASTag, and PUC Compliance",
        paragraphs: [
          "New vehicles are delivered with High Security Registration Plates (HSRP), colour-coded fuel stickers, and FASTag (for 4-wheelers). After the initial one-year grace period on new vehicles, keep a valid Pollution Under Control (PUC) certificate for ICE/hybrid vehicles.",
        ],
      },
    ],
    examples: [
      "Confirm whether your state calculates road tax on ex-showroom price before or after GST discounts.",
    ],
    keyTakeaways: [
      "Verify state EV road-tax exemption rules before assuming on-road savings.",
      "Keep digital RC, Insurance, and PUC accessible in DigiLocker or mParivahan.",
    ],
    sources: [{ label: "Parivahan Sewa Portal", url: "https://parivahan.gov.in/" }],
    relatedGuideSlugs: ["what-to-check-before-buying-a-used-vehicle", "vehicle-insurance-explained"],
  },
  {
    slug: "how-to-calculate-ownership-cost",
    title: "How to Calculate True Vehicle Ownership Cost (TCO)",
    category: "Ownership Basics",
    summary:
      "Move beyond sticker price by modeling depreciation, fuel or electricity consumption, annual insurance renewals, routine servicing, and tyres.",
    readTime: "5 min read",
    publishedDate: "2026-12-09",
    lastUpdated: "2026-12-19",
    image: "/images/cat-autotech.svg",
    sections: [
      {
        heading: "1. The Five Pillars of Total Cost of Ownership",
        paragraphs: [
          "Purchase price is only the entry ticket. True ownership cost over 5 years equals: On-Road Purchase Price + Fuel/Electricity + Insurance Renewals + Routine Maintenance/Tyres + Loan Interest (if financed) minus Resale Value.",
        ],
        bullets: [
          "Fuel / Energy: (Annual km ÷ Real Mileage) × Fuel Rate, or (Annual km × kWh/km) × Electricity Tariff.",
          "Maintenance: Scheduled periodic services + wear items (tyres, brake pads, 12V battery, wiper blades).",
          "Insurance: Year 2–5 comprehensive renewals adjusted for declining IDV and rising NCB.",
        ],
      },
    ],
    examples: [
      "Use MotorVista's interactive Ownership Cost Calculator inside the Price Explorer to test your exact monthly km.",
    ],
    keyTakeaways: [
      "Compare two vehicles over a 5-year horizon rather than showroom price alone.",
      "Account for annual insurance and tyre replacement cycles around 40,000–50,000 km.",
    ],
    sources: [{ label: "MotorVista Ownership Methodology", url: "https://beeindia.gov.in/" }],
    relatedGuideSlugs: ["petrol-vs-electric", "vehicle-insurance-explained"],
  },
];

export function getGuideBySlug(slug: string): GuideRecord | undefined {
  return BUYING_GUIDES.find((g) => g.slug === slug);
}
