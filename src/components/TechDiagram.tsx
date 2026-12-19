import React from "react";
import type { EditorialSection } from "@/data/types";

type DiagramType = NonNullable<EditorialSection["diagramType"]>;

export function TechDiagram({ type }: { type: DiagramType }) {
  if (type === "ice-four-stroke") {
    return (
      <figure className="waterglass-deep my-4 rounded-2xl p-4">
        <svg viewBox="0 0 720 190" className="w-full" role="img" aria-label="Four-stroke internal combustion engine cycle diagram">
          <rect width="720" height="190" rx="12" fill="#07121C" />
          {[
            { x: 20, title: "1. Intake", desc: "Air-fuel enters", color: "#67DCEB" },
            { x: 195, title: "2. Compression", desc: "Piston rises", color: "#5C9DF5" },
            { x: 370, title: "3. Power", desc: "Spark / Ignition", color: "#38CDBB" },
            { x: 545, title: "4. Exhaust", desc: "Gases exit", color: "#A5B8C8" },
          ].map((step) => (
            <g key={step.title}>
              <rect x={step.x} y="24" width="155" height="142" rx="12" fill="#0C1C2A" stroke={step.color} strokeOpacity="0.6" strokeWidth="1.5" />
              <text x={step.x + 16} y="54" fill={step.color} fontSize="14" fontWeight="700">{step.title}</text>
              <rect x={step.x + 48} y="74" width="58" height="52" rx="6" fill="#07121C" stroke="#F4FAFF" strokeOpacity="0.25" />
              <rect x={step.x + 56} y="92" width="42" height="24" rx="4" fill={step.color} fillOpacity="0.35" />
              <text x={step.x + 16} y="150" fill="#A5B8C8" fontSize="12">{step.desc}</text>
            </g>
          ))}
        </svg>
        <figcaption className="mt-2 text-xs text-[#A5B8C8]">
          Schematic: Four-stroke combustion sequence completing one power impulse per two crankshaft turns.
        </figcaption>
      </figure>
    );
  }

  if (type === "ev-powertrain") {
    return (
      <figure className="waterglass-deep my-4 rounded-2xl p-4">
        <svg viewBox="0 0 720 170" className="w-full" role="img" aria-label="Electric vehicle battery, inverter, and traction motor flow diagram">
          <rect width="720" height="170" rx="12" fill="#07121C" />
          <rect x="24" y="45" width="160" height="80" rx="12" fill="#0C1C2A" stroke="#67DCEB" strokeWidth="2" />
          <text x="44" y="80" fill="#67DCEB" fontSize="14" fontWeight="700">HV Battery (DC)</text>
          <text x="44" y="102" fill="#A5B8C8" fontSize="12">LFP / NMC Pack</text>
          <path d="M184 85H245" stroke="#67DCEB" strokeWidth="3" />
          <rect x="245" y="45" width="180" height="80" rx="12" fill="#0C1C2A" stroke="#5C9DF5" strokeWidth="2" />
          <text x="265" y="80" fill="#5C9DF5" fontSize="14" fontWeight="700">Inverter (DC → AC)</text>
          <text x="265" y="102" fill="#A5B8C8" fontSize="12">3-Phase Control</text>
          <path d="M425 85H486" stroke="#38CDBB" strokeWidth="3" />
          <rect x="486" y="45" width="210" height="80" rx="12" fill="#0C1C2A" stroke="#38CDBB" strokeWidth="2" />
          <text x="506" y="80" fill="#38CDBB" fontSize="14" fontWeight="700">Traction Motor + Gear</text>
          <text x="506" y="102" fill="#A5B8C8" fontSize="12">PMSM Direct Reduction</text>
        </svg>
        <figcaption className="mt-2 text-xs text-[#A5B8C8]">
          EV Power Flow: Bidirectional energy conversion drives the wheels and recovers energy during regenerative braking.
        </figcaption>
      </figure>
    );
  }

  if (type === "hybrid-series-parallel") {
    return (
      <figure className="waterglass-deep my-4 rounded-2xl p-4">
        <svg viewBox="0 0 720 175" className="w-full" role="img" aria-label="Strong hybrid series-parallel drive diagram">
          <rect width="720" height="175" rx="12" fill="#07121C" />
          <rect x="30" y="25" width="180" height="52" rx="10" fill="#0C1C2A" stroke="#5C9DF5" strokeWidth="1.8" />
          <text x="48" y="56" fill="#F4FAFF" fontSize="13" fontWeight="600">Atkinson Petrol Engine</text>
          <rect x="30" y="98" width="180" height="52" rx="10" fill="#0C1C2A" stroke="#38CDBB" strokeWidth="1.8" />
          <text x="48" y="129" fill="#38CDBB" fontSize="13" fontWeight="600">HV Battery + Motor</text>
          <path d="M210 51H310M210 124H310" stroke="#67DCEB" strokeWidth="2.5" />
          <rect x="310" y="42" width="175" height="90" rx="12" fill="#0C1C2A" stroke="#67DCEB" strokeWidth="2" />
          <text x="332" y="82" fill="#67DCEB" fontSize="14" fontWeight="700">e-CVT Power Split</text>
          <text x="332" y="104" fill="#A5B8C8" fontSize="12">EV / Hybrid / Engine</text>
          <path d="M485 87H545" stroke="#38CDBB" strokeWidth="3" />
          <rect x="545" y="54" width="145" height="66" rx="10" fill="#0C1C2A" stroke="#F4FAFF" strokeOpacity="0.4" />
          <text x="568" y="92" fill="#F4FAFF" fontSize="14" fontWeight="700">Driven Wheels</text>
        </svg>
        <figcaption className="mt-2 text-xs text-[#A5B8C8]">
          Self-charging strong hybrids blend electric drive at low speeds with petrol power at highway speeds automatically.
        </figcaption>
      </figure>
    );
  }

  if (type === "abs-ebd-flow") {
    return (
      <figure className="waterglass-deep my-4 rounded-2xl p-4">
        <svg viewBox="0 0 720 155" className="w-full" role="img" aria-label="ABS and EBD braking modulation flow">
          <rect width="720" height="155" rx="12" fill="#07121C" />
          {[
            { x: 24, t: "Wheel Speed Sensors", s: "Detect lock-up", c: "#67DCEB" },
            { x: 260, t: "ABS / EBD ECU", s: "Calculates axle load", c: "#5C9DF5" },
            { x: 496, t: "Hydraulic Valves", s: "Pulses pressure & steers", c: "#38CDBB" },
          ].map((b) => (
            <g key={b.t}>
              <rect x={b.x} y="36" width="200" height="82" rx="12" fill="#0C1C2A" stroke={b.c} strokeWidth="2" />
              <text x={b.x + 18} y="70" fill={b.c} fontSize="14" fontWeight="700">{b.t}</text>
              <text x={b.x + 18} y="94" fill="#A5B8C8" fontSize="12">{b.s}</text>
            </g>
          ))}
        </svg>
        <figcaption className="mt-2 text-xs text-[#A5B8C8]">
          ABS prevents wheel lock-up so steering control remains active during emergency braking.
        </figcaption>
      </figure>
    );
  }

  if (type === "reg-braking") {
    return (
      <figure className="waterglass-deep my-4 rounded-2xl p-4">
        <svg viewBox="0 0 720 155" className="w-full" role="img" aria-label="Regenerative braking kinetic recovery diagram">
          <rect width="720" height="155" rx="12" fill="#07121C" />
          <rect x="24" y="38" width="190" height="78" rx="12" fill="#0C1C2A" stroke="#A5B8C8" strokeWidth="1.5" />
          <text x="42" y="72" fill="#F4FAFF" fontSize="13" fontWeight="700">Coasting / Braking</text>
          <text x="42" y="94" fill="#A5B8C8" fontSize="12">Kinetic wheel energy</text>
          <path d="M214 77H264" stroke="#38CDBB" strokeWidth="3" />
          <rect x="264" y="38" width="190" height="78" rx="12" fill="#0C1C2A" stroke="#38CDBB" strokeWidth="2" />
          <text x="282" y="72" fill="#38CDBB" fontSize="13" fontWeight="700">Motor as Generator</text>
          <text x="282" y="94" fill="#A5B8C8" fontSize="12">Magnetic resistance slows</text>
          <path d="M454 77H504" stroke="#67DCEB" strokeWidth="3" />
          <rect x="504" y="38" width="192" height="78" rx="12" fill="#0C1C2A" stroke="#67DCEB" strokeWidth="2" />
          <text x="522" y="72" fill="#67DCEB" fontSize="13" fontWeight="700">Battery Recharged</text>
          <text x="522" y="94" fill="#A5B8C8" fontSize="12">Extends urban range</text>
        </svg>
        <figcaption className="mt-2 text-xs text-[#A5B8C8]">
          Regenerative braking slows the vehicle electrically while returning recovered energy to the battery.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="waterglass-deep my-4 rounded-2xl p-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-3">
          <p className="text-xs font-bold text-red-300 uppercase">Red — Stop Safely Now</p>
          <p className="mt-1 text-xs text-[#F4FAFF]/90">
            Low oil pressure, coolant overheat, brake failure, or HV EV fault. Pull over safely and switch off.
          </p>
        </div>
        <div className="rounded-xl border border-amber-400/40 bg-amber-500/10 p-3">
          <p className="text-xs font-bold text-amber-300 uppercase">Amber — Inspect Soon</p>
          <p className="mt-1 text-xs text-[#F4FAFF]/90">
            Check Engine, ABS fault, TPMS low pressure, DPF warning, or ESC notice. Schedule workshop diagnostics.
          </p>
        </div>
        <div className="rounded-xl border border-[#38CDBB]/40 bg-[#38CDBB]/10 p-3">
          <p className="text-xs font-bold text-[#38CDBB] uppercase">Green / Blue — Active Status</p>
          <p className="mt-1 text-xs text-[#F4FAFF]/90">
            Headlamps, high beam, turn signals, cruise control, or EV Ready mode active. Normal operation.
          </p>
        </div>
      </div>
      <figcaption className="mt-2 text-xs text-[#A5B8C8]">
        Colour priority rule standardized across modern automotive instrument clusters (ISO 2575).
      </figcaption>
    </figure>
  );
}
