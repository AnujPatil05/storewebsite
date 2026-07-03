import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Industries Served | VRP Equipments Private Limited",
  description:
    "Air compressor solutions for automotive, pharma, textiles, food & beverage, chemical, and construction industries in Pune, Maharashtra.",
};

const industries = [
  {
    icon: "🔩",
    name: "Automotive",
    challenge: "Production line downtime costs ₹1 lakh+ per hour. Compressed air must be continuous and consistent.",
    solution: "Rotary screw compressors with VSD technology maintain stable pressure across shift changes and load variations.",
    products: ["Screw Compressors"],
    applications: ["Robotic assembly", "Paint booths", "Pneumatic tools", "Tyre inflation"],
  },
  {
    icon: "💊",
    name: "Pharmaceuticals",
    challenge: "GMP mandates oil-free, particle-free compressed air. Any contamination can trigger batch failure or regulatory action.",
    solution: "ISO Class 0 oil-free compressors with validated desiccant drying to -40°C dew point.",
    products: ["Oil-Free Compressors", "Desiccant Dryers"],
    applications: ["Tablet pressing", "Capsule filling", "Clean room pressurization", "API processing"],
  },
  {
    icon: "🧵",
    name: "Textiles",
    challenge: "Jet looms require high-volume, dry air at consistent pressure. Moisture causes yarn breaks and loom damage.",
    solution: "High-capacity screw compressors paired with refrigerant dryers to eliminate moisture contamination.",
    products: ["Screw Compressors", "Refrigerant Dryers"],
    applications: ["Jet loom picking", "Yarn texturizing", "Finishing processes", "Humidification control"],
  },
  {
    icon: "🥤",
    name: "Food & Beverage",
    challenge: "FSSAI and HACCP require food-grade compressed air with zero oil contamination.",
    solution: "Oil-free compressors eliminate contamination risk at the source. No downstream filters to fail.",
    products: ["Oil-Free Compressors"],
    applications: ["Product conveyance", "Packaging", "Bottle blowing", "Aeration"],
  },
  {
    icon: "🧪",
    name: "Chemical & Process",
    challenge: "Instrument air must be absolutely dry to prevent valve failure. Process air must match product specifications.",
    solution: "Oil-free rotary screw + desiccant dryers for instrument air. Dedicated systems for process vs. utility air.",
    products: ["Oil-Free Compressors", "Desiccant Dryers"],
    applications: ["Instrument air", "Reactor control", "Nitrogen generation", "Agitation"],
  },
  {
    icon: "⚙️",
    name: "General Engineering",
    challenge: "Workshops need general-purpose air for a wide range of tools, but can't justify high capital expenditure.",
    solution: "Piston compressors deliver the flexibility and cost-efficiency for intermittent workshop demand.",
    products: ["Piston Compressors"],
    applications: ["Impact wrenches", "Angle grinders", "Spray guns", "Blow guns"],
  },
];

export default function IndustriesPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="bg-charcoal-900 section-padding pb-16">
        <div className="container-xl">
          <div className="section-label mb-3">Industries Served</div>
          <h1 className="font-display text-white mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            Industry-Specific Compressed Air Solutions
          </h1>
          <p className="text-white/60 font-body max-w-2xl leading-relaxed">
            Each industry has different pressure requirements, air quality standards, and reliability expectations. We engineer systems to match — not generic systems that sort-of work.
          </p>
        </div>
      </div>

      {/* Industry cards */}
      <section className="section-padding bg-surface-100">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {industries.map((ind, i) => (
              <div key={i} className="card p-7 hover:border-amber-200 transition-all duration-300">
                <div className="flex items-start gap-3 mb-5 pb-5 border-b border-surface-200">
                  <span className="text-3xl flex-shrink-0">{ind.icon}</span>
                  <div>
                    <h2 className="font-display text-xl text-ink-800">{ind.name}</h2>
                  </div>
                </div>

                <div className="space-y-4 mb-5">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-ink-300 font-body mb-1">Challenge</div>
                    <p className="text-ink-600 font-body text-sm leading-relaxed">{ind.challenge}</p>
                  </div>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600 font-body mb-1">Our Solution</div>
                    <p className="text-ink-600 font-body text-sm leading-relaxed">{ind.solution}</p>
                  </div>
                </div>

                {/* Applications */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {ind.applications.map((a) => (
                    <span key={a} className="text-[10px] font-medium font-body bg-surface-200 text-ink-500 px-2 py-1 rounded-sm border border-surface-300">
                      {a}
                    </span>
                  ))}
                </div>

                {/* Products */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-surface-200">
                  {ind.products.map((p) => (
                    <span key={p} className="badge badge-amber">{p}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              Discuss Your Industry Requirements
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
