"use client";

import { useState } from "react";
import { Calculator, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function SavingsCalculator() {
  const [kw, setKw] = useState<string>("15");
  const [hours, setHours] = useState<string>("16");
  const [days, setDays] = useState<string>("300");
  const [rate, setRate] = useState<string>("8");

  const kwNum = parseFloat(kw) || 0;
  const hoursNum = parseFloat(hours) || 0;
  const daysNum = parseFloat(days) || 0;
  const rateNum = parseFloat(rate) || 0;

  const annualUnits = kwNum * hoursNum * daysNum;
  const annualCost = annualUnits * rateNum;
  // VSD typically saves 25-35% on average load — use 30%
  const savingsUnits = annualUnits * 0.30;
  const savingsCost = annualCost * 0.30;

  const formatCost = (v: number) => {
    if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
    return `₹${Math.round(v).toLocaleString("en-IN")}`;
  };

  const hasValues = kwNum > 0 && hoursNum > 0 && daysNum > 0 && rateNum > 0;

  return (
    <section className="section-padding bg-white border-y border-surface-300">
      <div className="container-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left — heading */}
          <div>
            <div className="section-label mb-3">Energy Savings Estimator</div>
            <h2 className="font-display text-display-md text-ink-800 mb-4">
              How Much Is Your Current Compressor Costing You?
            </h2>
            <p className="text-ink-500 font-body leading-relaxed mb-6">
              Fixed-speed compressors typically run at 50–70% load but consume near-full power. VSD technology adjusts motor speed to actual demand. Estimate your potential savings below.
            </p>
            <div className="bg-amber-50 border border-amber-100 rounded-sm p-5">
              <div className="text-xs font-bold uppercase tracking-widest text-amber-700 font-body mb-2">How This Is Calculated</div>
              <p className="text-amber-800/70 font-body text-xs leading-relaxed">
                This is a simplified estimate based on ~30% average energy reduction for VSD vs fixed-speed compressors. Actual savings depend on your load profile, system pressure, and piping layout — which we measure during our free site audit.
              </p>
            </div>
          </div>

          {/* Right — calculator */}
          <div className="bg-surface-100 border border-surface-300 rounded-sm p-7">
            <div className="flex items-center gap-2 mb-6">
              <Calculator className="w-5 h-5 text-amber-600" />
              <span className="font-body font-semibold text-ink-800 text-sm">Enter Your Current Setup</span>
            </div>

            <div className="space-y-4">
              {/* Row 1 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-500 font-body uppercase tracking-wider mb-1.5">
                    Motor Power (kW)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={kw}
                    onChange={(e) => setKw(e.target.value)}
                    className="w-full border border-surface-300 bg-white rounded-sm px-3 py-2.5 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400"
                    placeholder="e.g. 15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-500 font-body uppercase tracking-wider mb-1.5">
                    Hours / Day
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="24"
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    className="w-full border border-surface-300 bg-white rounded-sm px-3 py-2.5 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400"
                    placeholder="e.g. 16"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-ink-500 font-body uppercase tracking-wider mb-1.5">
                    Operating Days / Year
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="365"
                    value={days}
                    onChange={(e) => setDays(e.target.value)}
                    className="w-full border border-surface-300 bg-white rounded-sm px-3 py-2.5 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400"
                    placeholder="e.g. 300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-ink-500 font-body uppercase tracking-wider mb-1.5">
                    Electricity Rate (₹/kWh)
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="0.5"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    className="w-full border border-surface-300 bg-white rounded-sm px-3 py-2.5 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400"
                    placeholder="e.g. 8"
                  />
                </div>
              </div>
            </div>

            {/* Results */}
            {hasValues && (
              <div className="mt-6 pt-5 border-t border-surface-300 space-y-3">
                <div className="flex justify-between items-center text-sm font-body">
                  <span className="text-ink-500">Annual energy consumed</span>
                  <span className="font-semibold text-ink-700">{Math.round(annualUnits).toLocaleString("en-IN")} kWh</span>
                </div>
                <div className="flex justify-between items-center text-sm font-body">
                  <span className="text-ink-500">Annual electricity cost</span>
                  <span className="font-semibold text-ink-700">{formatCost(annualCost)}</span>
                </div>
                <div className="flex justify-between items-center text-sm font-body bg-amber-50 border border-amber-100 rounded-sm px-4 py-3 -mx-1">
                  <span className="text-amber-800 font-semibold">Estimated VSD savings</span>
                  <div className="text-right">
                    <div className="font-bold text-amber-700 text-base">{formatCost(savingsCost)}/year</div>
                    <div className="text-amber-600/70 text-[10px] font-body">{Math.round(savingsUnits).toLocaleString("en-IN")} kWh saved</div>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-5">
              <Link href="/contact" className="btn-primary w-full justify-center text-sm py-3">
                Get Exact Savings for My Facility
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-ink-300 text-xs text-center mt-2 font-body">Free site audit — engineer visits your plant</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
