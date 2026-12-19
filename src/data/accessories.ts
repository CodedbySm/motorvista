import type { AccessoryItem } from "./types";

export const ACCESSORIES: AccessoryItem[] = [
  {
    id: "ece-2206-full-face-helmet",
    name: "ECE 22.06 & ISI Dual-Certified Full-Face Helmet",
    category: "Rider Safety Gear",
    compatibility: "Bikes & Scooters (All Two-Wheelers)",
    referencePriceINR: "₹3,500 – ₹12,000 (Typical Indian Market Range)",
    overview:
      "Under India's Motor Vehicles Act, helmets sold and worn on public roads must carry ISI (IS 4151) certification. Models additionally certified to ECE 22.06 undergo multi-angle rotational impact and high/low-energy testing.",
    keySpecifications: [
      { label: "Mandatory Indian Standard", value: "BIS ISI (IS 4151:2015)" },
      { label: "Recommended Global Standard", value: "ECE 22.06 (Rotational + Oblique Impact)" },
      { label: "Shell Materials", value: "Polycarbonate / ABS / Fibreglass Composite" },
      { label: "Retention System", value: "Double D-Ring or Micrometric Buckle" },
      { label: "Visor Feature", value: "Pinlock-ready anti-fog insert compatibility" },
    ],
    safetyAndComplianceNote:
      "Always check for a genuine embossed/permanent ISI mark and verify fit snugly around the cheeks without pressure points. Replace any helmet after a crash or every 3–5 years of regular UV exposure.",
    buyingChecklist: [
      "Verify BIS IS 4151 mark and ECE 22.06 label on the chin strap or rear shell.",
      "Measure head circumference (cm) above the eyebrows before selecting XS–XXL.",
      "Choose removable, washable cheek pads for Indian summer humidity.",
      "Prefer clear Pinlock-ready outer visors for night & monsoon visibility.",
    ],
    image: "/images/cat-accessories.svg",
    lastVerifiedDate: "2026-12-19",
  },
  {
    id: "supercapacitor-dual-dashcam",
    name: "Dual-Channel Supercapacitor Car Dashcam (STARVIS Sensor)",
    category: "In-Car Safety & Recording",
    compatibility: "Cars, Electric Cars & Hybrid SUVs (12V / USB-C)",
    referencePriceINR: "₹7,500 – ₹18,000 (Typical Range)",
    overview:
      "A dual-channel dashcam records front and rear traffic continuously onto an endurance microSD card. In hot Indian summers where cabin temperatures exceed 60°C, supercapacitor-powered units resist swelling compared to lithium-ion battery dashcams.",
    keySpecifications: [
      { label: "Power Architecture", value: "Supercapacitor (Heat-Resistant for Indian Summers)" },
      { label: "Image Sensor", value: "Sony STARVIS / STARVIS 2 Low-Light CMOS" },
      { label: "Resolution", value: "1080p–4K Front + 1080p Rear (30/60 fps)" },
      { label: "Storage Requirement", value: "High-Endurance microSD (64 GB – 256 GB)" },
      { label: "Hardwiring Note", value: "Use fuse-tap hardwire kit only per vehicle warranty rules" },
    ],
    safetyAndComplianceNote:
      "Mount behind the interior rear-view mirror outside the driver's primary swept field of view. Do not splice factory wiring harnesses if your car is under OEM electrical warranty; use a 12V socket or non-invasive fuse tap.",
    buyingChecklist: [
      "Avoid lithium-ion battery dashcams for parked outdoor cars in Indian heat.",
      "Look for STARVIS sensors and HDR for night number-plate legibility.",
      "Pair with a High-Endurance microSD card designed for continuous overwrite.",
    ],
    image: "/images/cat-accessories.svg",
    lastVerifiedDate: "2026-12-19",
  },
  {
    id: "digital-tyre-inflator-12v",
    name: "12V Portable Digital Tyre Inflator with Auto-Cut-Off",
    category: "Roadside & Tyre Maintenance",
    compatibility: "Cars, SUVs, Bikes & Scooters (Schrader Valve)",
    referencePriceINR: "₹1,800 – ₹4,500 (Typical Range)",
    overview:
      "Maintaining manufacturer-recommended cold tyre pressure improves braking grip, tread longevity, and fuel or EV range. A digital inflator with preset PSI auto-cut-off prevents accidental over-inflation.",
    keySpecifications: [
      { label: "Power Input", value: "12V Car Socket (10A–15A) or Rechargeable Cordless" },
      { label: "Pressure Range", value: "Up to 150 PSI (Car tyres typically 30–36 PSI)" },
      { label: "Display & Control", value: "Digital PSI/Bar readout + Auto Shut-Off" },
      { label: "Duty Cycle", value: "Verify continuous run-time (typically 10–15 min cooldown)" },
    ],
    safetyAndComplianceNote:
      "Run 12V inflators with the vehicle engine (or EV Ready mode) switched ON so you do not drain the 12V auxiliary battery. Always measure pressure when tyres are cold.",
    buyingChecklist: [
      "Confirm the 12V socket fuse rating in your car manual (usually 120W–180W max).",
      "Braided air hoses and screw-on brass nozzles leak less than cheap clip-on chucks.",
      "Keep a separate mechanical/digital pressure gauge to cross-check readings.",
    ],
    image: "/images/cat-accessories.svg",
    lastVerifiedDate: "2026-12-19",
  },
  {
    id: "obd2-diagnostic-tpms",
    name: "OBD-II Bluetooth Diagnostic Scanner & External/Internal TPMS",
    category: "Diagnostics & Monitoring",
    compatibility: "OBD2-Compliant Cars (Post-2010 India BS4/BS6) & Universal TPMS",
    referencePriceINR: "₹1,200 – ₹6,000 (Typical Range)",
    overview:
      "An OBD-II scanner reads standardized Diagnostic Trouble Codes (DTCs) when the Check Engine Light illuminates, helping owners understand fault descriptions before visiting a workshop. Standalone TPMS kits add live pressure/temperature alerts to older cars.",
    keySpecifications: [
      { label: "Protocol Support", value: "ISO 15765-4 CAN / OBD-II (BS4/BS6)" },
      { label: "Read Capabilities", value: "DTC fault codes, coolant temp, 12V voltage, intake data" },
      { label: "TPMS Options", value: "Internal valve-stem sensors or external cap sensors" },
    ],
    safetyAndComplianceNote:
      "Never clear fault codes blindly to ignore mechanical issues, and avoid leaving cheap unbranded OBD dongles plugged in permanently if they draw standby current from the 12V battery.",
    buyingChecklist: [
      "Unplug OBD-II dongles after scanning to prevent parasitic battery drain.",
      "For TPMS, internal sensors offer better theft resistance and accuracy than cap sensors.",
    ],
    image: "/images/cat-accessories.svg",
    lastVerifiedDate: "2026-12-19",
  },
];
