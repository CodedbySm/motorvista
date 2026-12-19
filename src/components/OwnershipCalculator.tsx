"use client";

import React, { useMemo, useState } from "react";
import { Calculator, Info } from "lucide-react";
import { clampNumber, formatINR } from "@/lib/security";

export function OwnershipCalculator({
  presetPriceINR,
  presetMode,
}: {
  presetPriceINR?: number;
  presetMode?: "ice" | "ev";
}) {
  const [powertrainMode, setPowertrainMode] = useState<"ice" | "ev">(
    presetMode ?? "ice"
  );
  const [purchasePrice, setPurchasePrice] = useState<number>(
    presetPriceINR ?? 950000
  );
  const [monthlyKm, setMonthlyKm] = useState<number>(1000);
  const [energyCost, setEnergyCost] = useState<number>(
    presetMode === "ev" ? 8.5 : 104
  );
  const [efficiency, setEfficiency] = useState<number>(
    presetMode === "ev" ? 7.0 : 18
  );
  const [annualInsurance, setAnnualInsurance] = useState<number>(22000);
  const [annualMaintenance, setAnnualMaintenance] = useState<number>(
    presetMode === "ev" ? 6500 : 12000
  );
  const [years, setYears] = useState<number>(5);

  const handleModeSwitch = (mode: "ice" | "ev") => {
    setPowertrainMode(mode);
    if (mode === "ev") {
      setEnergyCost(8.5);
      setEfficiency(7.0); // ~7 km per kWh (~14.3 kWh/100km)
      setAnnualMaintenance(6500);
    } else {
      setEnergyCost(104);
      setEfficiency(18);
      setAnnualMaintenance(12000);
    }
  };

  const results = useMemo(() => {
    const safePrice = clampNumber(purchasePrice, 40000, 20000000, 950000);
    const safeMonthlyKm = clampNumber(monthlyKm, 50, 15000, 1000);
    const safeEnergyCost = clampNumber(energyCost, 1, 250, 100);
    const safeEfficiency = clampNumber(efficiency, 1, 150, 15);
    const safeInsurance = clampNumber(annualInsurance, 0, 500000, 20000);
    const safeMaint = clampNumber(annualMaintenance, 0, 500000, 10000);
    const safeYears = clampNumber(years, 1, 15, 5);

    const totalKm = safeMonthlyKm * 12 * safeYears;
    const totalEnergyUnits = totalKm / safeEfficiency; // Litres or kWh
    const totalEnergySpend = totalEnergyUnits * safeEnergyCost;
    const totalInsurance = safeInsurance * safeYears;
    const totalMaintenance = safeMaint * safeYears;
    const totalRunningOnly =
      totalEnergySpend + totalInsurance + totalMaintenance;
    const totalOwnershipOutlay = safePrice + totalRunningOnly;
    const runningPerKm = totalEnergySpend / totalKm;
    const monthlyAverageRunning = totalRunningOnly / (safeYears * 12);

    return {
      totalKm,
      totalEnergyUnits,
      totalEnergySpend,
      totalInsurance,
      totalMaintenance,
      totalRunningOnly,
      totalOwnershipOutlay,
      runningPerKm,
      monthlyAverageRunning,
      safeYears,
    };
  }, [
    purchasePrice,
    monthlyKm,
    energyCost,
    efficiency,
    annualInsurance,
    annualMaintenance,
    years,
  ]);

  return (
    <section
      id="ownership-calculator"
      className="waterglass-panel rounded-3xl p-6 sm:p-8 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-4">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#38CDBB]/35 bg-[#38CDBB]/15 text-[#38CDBB]">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#38CDBB] uppercase">
              Interactive Cost Tool
            </p>
            <h2 className="font-display text-2xl font-bold text-[#F4FAFF]">
              Vehicle Ownership Cost Calculator (INR ₹)
            </h2>
          </div>
        </div>

        <div className="inline-flex rounded-xl border border-white/15 bg-[#07121C] p-1">
          <button
            type="button"
            onClick={() => handleModeSwitch("ice")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              powertrainMode === "ice"
                ? "bg-[#67DCEB] text-[#07121C]"
                : "text-[#A5B8C8] hover:text-[#F4FAFF]"
            }`}
          >
            Petrol / Diesel / Hybrid
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch("ev")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              powertrainMode === "ev"
                ? "bg-[#38CDBB] text-[#07121C]"
                : "text-[#A5B8C8] hover:text-[#F4FAFF]"
            }`}
          >
            Electric Vehicle (EV)
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <div>
            <label
              htmlFor="calc-price"
              className="mb-1 block text-xs font-semibold text-[#A5B8C8]"
            >
              Vehicle Purchase Price (₹)
            </label>
            <input
              id="calc-price"
              type="number"
              min={40000}
              max={20000000}
              step={5000}
              value={purchasePrice}
              onChange={(e) => setPurchasePrice(Number(e.target.value))}
              className="tabular-nums w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-sm text-[#F4FAFF]"
            />
          </div>

          <div>
            <label
              htmlFor="calc-km"
              className="mb-1 block text-xs font-semibold text-[#A5B8C8]"
            >
              Monthly Kilometres Driven (km)
            </label>
            <input
              id="calc-km"
              type="number"
              min={50}
              max={15000}
              step={50}
              value={monthlyKm}
              onChange={(e) => setMonthlyKm(Number(e.target.value))}
              className="tabular-nums w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-sm text-[#F4FAFF]"
            />
          </div>

          <div>
            <label
              htmlFor="calc-energy"
              className="mb-1 block text-xs font-semibold text-[#A5B8C8]"
            >
              {powertrainMode === "ev"
                ? "Electricity Tariff (₹ per kWh)"
                : "Fuel Price (₹ per Litre)"}
            </label>
            <input
              id="calc-energy"
              type="number"
              min={1}
              max={250}
              step={0.5}
              value={energyCost}
              onChange={(e) => setEnergyCost(Number(e.target.value))}
              className="tabular-nums w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-sm text-[#F4FAFF]"
            />
          </div>

          <div>
            <label
              htmlFor="calc-eff"
              className="mb-1 block text-xs font-semibold text-[#A5B8C8]"
            >
              {powertrainMode === "ev"
                ? "Real EV Efficiency (km per kWh)"
                : "Real-World Mileage (km per Litre)"}
            </label>
            <input
              id="calc-eff"
              type="number"
              min={1}
              max={150}
              step={0.5}
              value={efficiency}
              onChange={(e) => setEfficiency(Number(e.target.value))}
              className="tabular-nums w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-sm text-[#F4FAFF]"
            />
            {powertrainMode === "ev" ? (
              <span className="mt-1 block text-[11px] text-[#A5B8C8]">
                Example: ~7 km/kWh for electric cars (~14.3 kWh/100 km); ~25–35 km/kWh for e-scooters.
              </span>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="calc-insurance"
              className="mb-1 block text-xs font-semibold text-[#A5B8C8]"
            >
              Estimated Annual Insurance (₹ / year)
            </label>
            <input
              id="calc-insurance"
              type="number"
              min={0}
              max={500000}
              step={1000}
              value={annualInsurance}
              onChange={(e) => setAnnualInsurance(Number(e.target.value))}
              className="tabular-nums w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-sm text-[#F4FAFF]"
            />
          </div>

          <div>
            <label
              htmlFor="calc-maint"
              className="mb-1 block text-xs font-semibold text-[#A5B8C8]"
            >
              Estimated Annual Maintenance (₹ / year)
            </label>
            <input
              id="calc-maint"
              type="number"
              min={0}
              max={500000}
              step={500}
              value={annualMaintenance}
              onChange={(e) => setAnnualMaintenance(Number(e.target.value))}
              className="tabular-nums w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-sm text-[#F4FAFF]"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="calc-years"
              className="mb-1 block text-xs font-semibold text-[#A5B8C8]"
            >
              Ownership Duration: <strong className="text-[#F4FAFF]">{results.safeYears} Years</strong> ({results.totalKm.toLocaleString("en-IN")} km total)
            </label>
            <input
              id="calc-years"
              type="range"
              min={1}
              max={15}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-[#67DCEB]"
            />
          </div>
        </div>

        {/* Outputs */}
        <div className="waterglass-deep flex flex-col justify-between rounded-2xl p-5 lg:col-span-5 space-y-4">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#67DCEB] uppercase">
              Estimated {results.safeYears}-Year Breakdown
            </p>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <p className="text-[11px] text-[#A5B8C8]">
                  {powertrainMode === "ev" ? "Energy Cost / km" : "Fuel Cost / km"}
                </p>
                <p className="tabular-nums font-display text-lg font-bold text-[#38CDBB]">
                  ₹{results.runningPerKm.toFixed(2)}/km
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <p className="text-[11px] text-[#A5B8C8]">Avg. Monthly Running</p>
                <p className="tabular-nums font-display text-lg font-bold text-[#F4FAFF]">
                  {formatINR(results.monthlyAverageRunning)}
                </p>
              </div>
            </div>

            <dl className="space-y-2 border-t border-white/10 pt-3 text-xs">
              <div className="flex justify-between">
                <dt className="text-[#A5B8C8]">
                  {powertrainMode === "ev" ? "Electricity Spend" : "Fuel Spend"} (
                  {Math.round(results.totalEnergyUnits).toLocaleString("en-IN")}{" "}
                  {powertrainMode === "ev" ? "kWh" : "L"})
                </dt>
                <dd className="tabular-nums font-semibold text-[#F4FAFF]">
                  {formatINR(results.totalEnergySpend)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#A5B8C8]">Insurance ({results.safeYears} yrs)</dt>
                <dd className="tabular-nums font-semibold text-[#F4FAFF]">
                  {formatINR(results.totalInsurance)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#A5B8C8]">Maintenance ({results.safeYears} yrs)</dt>
                <dd className="tabular-nums font-semibold text-[#F4FAFF]">
                  {formatINR(results.totalMaintenance)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2">
                <dt className="font-semibold text-[#67DCEB]">
                  Total Running + Upkeep Cost
                </dt>
                <dd className="tabular-nums font-bold text-[#67DCEB]">
                  {formatINR(results.totalRunningOnly)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="font-bold text-[#F4FAFF]">
                  Total Outlay (Purchase + Running)
                </dt>
                <dd className="tabular-nums font-display text-base font-bold text-[#F4FAFF]">
                  {formatINR(results.totalOwnershipOutlay)}
                </dd>
              </div>
            </dl>
          </div>

          <p className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-[11px] leading-relaxed text-[#A5B8C8]">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#67DCEB]" aria-hidden="true" />
            <span>
              Estimates depend entirely on your inputs and exclude resale value,
              loan interest, tolls, tyres, and regional fuel/electricity rate changes.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
