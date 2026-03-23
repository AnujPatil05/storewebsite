"use client";

import Link from "next/link";
import { ArrowRight, Phone, CheckCircle2, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

const stats = [
  { value: "500+", label: "Installations" },
  { value: "15+", label: "Years in Business" },
  { value: "24 hr", label: "Service Response" },
  { value: "98%", label: "Uptime Guarantee" },
];

const trustPoints = [
  "Authorized USA Air Compressors Distributor",
  "Serving Pune & Maharashtra Industrial Belt",
  "On-site Assessment at No Cost",
];

export default function Hero() {
  return (
    <section className="relative bg-charcoal-900 overflow-hidden">
      {/* Background texture — subtle grid */}
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      {/* Amber accent line at top */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-amber-600" />

      {/* Diagonal accent block */}
      <div
        className="absolute right-0 top-0 bottom-0 w-1/3 opacity-5 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, transparent 30%, rgba(232,160,32,0.6) 100%)",
        }}
      />

      <div className="container-xl px-4 sm:px-6 lg:px-8 pt-32 pb-20 lg:pt-40 lg:pb-28 relative">
        <div className="max-w-3xl">
          {/* Label */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-amber-600" />
            <span className="section-label">
              Pune &bull; Maharashtra &bull; India
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-display text-white mb-5 leading-tight"
            style={{ fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
          >
            Reduce Downtime.
            <br />
            <span className="text-amber-400">Cut Energy Costs.</span>
            <br />
            Improve Output.
          </h1>

          {/* Sub */}
          <p className="text-white/65 text-lg font-body leading-relaxed mb-8 max-w-2xl">
            Reliable industrial air compressor solutions for continuous
            performance. Mauli Electrical Sales is Pune&apos;s authorized
            distributor for{" "}
            <span className="text-white/90 font-medium">USA Air Compressors</span>
            &nbsp;— trusted by factories and plants across Maharashtra.
          </p>

          {/* Trust points */}
          <ul className="space-y-2 mb-9">
            {trustPoints.map((pt) => (
              <li key={pt} className="flex items-center gap-2.5 text-sm text-white/75 font-body">
                <CheckCircle2 className="w-4 h-4 text-amber-500 flex-shrink-0" />
                {pt}
              </li>
            ))}
          </ul>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/contact" className="btn-primary text-base px-7 py-3.5">
              Free Site Assessment
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 border border-white/25 text-white hover:border-white/50 hover:bg-white/5 font-medium px-7 py-3.5 rounded-sm transition-all duration-200 text-base font-body"
            >
              Browse Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <p className="text-white/35 text-xs mt-4 font-body">
            No cost. No commitment. Expert advice.
          </p>
        </div>

        {/* Stat bar */}
        <div className="mt-16 pt-8 border-t border-charcoal-600">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-display text-amber-400 mb-1">
                  {stat.value}
                </div>
                <div className="text-white/50 text-sm font-body">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 animate-bounce">
        <ChevronDown className="w-5 h-5" />
      </div>
    </section>
  );
}
