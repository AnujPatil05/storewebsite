import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Applications | VRP Equipments Private Limited — Air Compressor Solutions by Industry",
  description:
    "Find the right air compressor for your industry. Application mapping for pharma, automotive, textiles, food processing, and more.",
};

const applications = [
  {
    industry: "Pharmaceuticals",
    icon: "💊",
    requirement: "Oil-free, sterile-grade compressed air",
    why: "Any oil contamination can compromise pharmaceutical product integrity, violate GMP, and result in batch rejection or regulatory action.",
    recommended: "Oil-Free Compressor",
    recommendedHref: "/products#oil-free",
    recommendedBadge: "ISO Class 0",
    keyModels: ["USA11OF", "USA18OF", "USA37OF"],
    specs: ["ISO 8573-1 Class 0", "Zero oil carry-over", "Dew point -40°C with dryer"],
  },
  {
    industry: "Automotive Manufacturing",
    icon: "🔩",
    requirement: "High-volume, continuous compressed air",
    why: "Assembly lines, robotic tools, and painting booths run continuously. Any downtime cascades across the entire production line.",
    recommended: "Screw Compressor",
    recommendedHref: "/products#screw",
    recommendedBadge: "Continuous Duty",
    keyModels: ["USA22FS", "USA37FS"],
    specs: ["24/7 continuous operation", "Low specific power (kW/m³)", "VSD option available"],
  },
  {
    industry: "Textiles",
    icon: "🧵",
    requirement: "High-pressure, moisture-free air for looms",
    why: "Jet loom picking requires consistent, dry air. Moisture causes yarn breaks and machine damage. Downtime is extremely costly.",
    recommended: "Screw Compressor + Dryer",
    recommendedHref: "/products#screw",
    recommendedBadge: "With Air Dryer",
    keyModels: ["USA15FS", "USA22FS", "USA-RD25"],
    specs: ["Stable outlet pressure", "Refrigerant dryer to PDP +3°C", "Low noise operation"],
  },
  {
    industry: "Food & Beverage",
    icon: "🥤",
    requirement: "Food-grade, contamination-free air",
    why: "Direct or indirect contact with compressed air in food processes demands oil-free air per HACCP and FSSAI requirements.",
    recommended: "Oil-Free Compressor",
    recommendedHref: "/products#oil-free",
    recommendedBadge: "ISO Class 0",
    keyModels: ["USA11OF", "USA22OF"],
    specs: ["Food-grade certification compatible", "Zero oil contamination", "Stainless fitment available"],
  },
  {
    industry: "Engineering Workshops",
    icon: "⚙️",
    requirement: "General-purpose compressed air for tools",
    why: "Angle grinders, impact wrenches, spray guns, and blow guns are used intermittently. Piston compressors are ideal for budget & demand profile.",
    recommended: "Piston Compressor",
    recommendedHref: "/products#piston",
    recommendedBadge: "Cost-Effective",
    keyModels: ["USA5P", "USA7.5P", "USA10P"],
    specs: ["Low capital cost", "Easy maintenance", "Suitable for intermittent use"],
  },
  {
    industry: "Chemical Processing",
    icon: "🧪",
    requirement: "Instrumentation-grade, contamination-free air",
    why: "Instrument air for process control valves, analyzers, and actuators must be dry, oil-free, and particle-free to avoid process upsets.",
    recommended: "Oil-Free + Desiccant Dryer",
    recommendedHref: "/products#oil-free",
    recommendedBadge: "Instrument Grade",
    keyModels: ["USA18OF", "USA-AD50"],
    specs: ["Dew point -40°C", "ISO 8573-1 Class 0", "ATEX compatible on request"],
  },
  {
    industry: "Hospitals & Healthcare",
    icon: "🏥",
    requirement: "Medical-grade breathable air",
    why: "Surgical tools, ventilators, and dental equipment require absolutely contamination-free air conforming to medical standards.",
    recommended: "Oil-Free Compressor",
    recommendedHref: "/products#oil-free",
    recommendedBadge: "Medical Grade",
    keyModels: ["USA11OF", "USA15OF"],
    specs: ["ISO 7396-1 compliance support", "Redundant configuration available", "Ultra-quiet models"],
  },
  {
    industry: "Construction",
    icon: "🏗️",
    requirement: "Mobile and robust air for tools",
    why: "Jackhammers, drills, and concrete breakers require portability and rugged operation in dusty, outdoor environments.",
    recommended: "Piston Compressor",
    recommendedHref: "/products#piston",
    recommendedBadge: "Portable",
    keyModels: ["USA3P", "USA5P"],
    specs: ["Portable models available", "Built for dusty environments", "High reliability"],
  },
];

export default function ApplicationsPage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <div className="bg-charcoal-900 section-padding pb-16">
        <div className="container-xl">
          <div className="section-label mb-3">Solutions & Applications</div>
          <h1 className="font-display text-white mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            Match Your Industry to the Right Compressor
          </h1>
          <p className="text-white/60 font-body max-w-2xl leading-relaxed">
            The wrong compressor is expensive — in energy waste, contamination risk, or capacity shortfall. Use this guide to find the correct system for your application, then speak to our engineers.
          </p>
        </div>
      </div>

      {/* Application cards */}
      <section className="section-padding bg-surface-100">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {applications.map((app, i) => (
              <div key={i} className="card p-6 hover:border-amber-200 transition-all duration-300">
                {/* Industry header */}
                <div className="flex items-start gap-3 mb-4 pb-4 border-b border-surface-200">
                  <span className="text-2xl flex-shrink-0">{app.icon}</span>
                  <div>
                    <h2 className="font-display text-xl text-ink-800">{app.industry}</h2>
                    <p className="text-xs text-ink-400 font-body mt-0.5">{app.requirement}</p>
                  </div>
                </div>

                {/* Why section */}
                <p className="text-ink-500 font-body text-sm leading-relaxed mb-5">
                  {app.why}
                </p>

                {/* Recommendation */}
                <div className="bg-amber-50 border border-amber-100 rounded-sm p-4 mb-4">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-600 font-body mb-1">
                    Recommended Solution
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-body font-semibold text-ink-800 text-sm">{app.recommended}</span>
                    <span className="badge badge-amber">{app.recommendedBadge}</span>
                  </div>
                </div>

                {/* Specs */}
                <div className="space-y-1.5 mb-4">
                  {app.specs.map((spec, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs text-ink-500 font-body">
                      <div className="w-1 h-1 bg-amber-500 rounded-full flex-shrink-0" />
                      {spec}
                    </div>
                  ))}
                </div>

                {/* Models */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {app.keyModels.map((m) => (
                    <span key={m} className="text-[10px] font-semibold font-body uppercase tracking-wide bg-surface-200 text-ink-500 px-2 py-1 rounded-sm border border-surface-300">
                      {m}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-3 border-t border-surface-200">
                  <Link href={app.recommendedHref} className="text-sm font-medium text-amber-600 hover:text-amber-700 font-body flex items-center gap-1">
                    View Models
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link href="/contact" className="text-sm font-medium text-ink-500 hover:text-ink-700 font-body underline underline-offset-2">
                    Discuss My Requirement
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <h3 className="font-display text-display-sm text-ink-800 mb-3">
              Not Sure Which System is Right?
            </h3>
            <p className="text-ink-500 font-body mb-6 max-w-lg mx-auto">
              Our application engineers will audit your facility, understand your actual demand, and recommend the correct system — at no cost.
            </p>
            <Link href="/contact" className="btn-primary">
              Book a Free Site Assessment
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
