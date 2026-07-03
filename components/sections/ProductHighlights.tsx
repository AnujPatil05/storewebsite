import Link from "next/link";
import { ArrowRight, Gauge, Wrench, Wind, CheckCircle2 } from "lucide-react";

const products = [
  {
    id: "screw",
    icon: Gauge,
    category: "Screw Compressors",
    badge: "BEST FOR 24/7 PLANTS",
    badgeColor: "bg-amber-100 text-amber-700",
    headline: "Continuous-duty performance built for shift-round operations",
    benefits: [
      "Low noise & vibration under full load",
      "Up to 35% energy saving with VSD drive",
      "Service intervals up to 4,000 hrs",
    ],
    specs: "7.5 kW – 160 kW",
    models: ["USA7.5FS", "USA11FS", "USA15FS", "USA22FS"],
    href: "/products#screw",
    accentColor: "border-amber-500/40",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-500",
  },
  {
    id: "piston",
    icon: Wrench,
    category: "Piston Compressors",
    badge: "WORKSHOP & LIGHT INDUSTRY",
    badgeColor: "bg-sky-100 text-sky-700",
    headline: "Reliable compressed air for intermittent demand applications",
    benefits: [
      "Low capital investment",
      "Simple in-house maintenance",
      "Handles wide pressure range",
    ],
    specs: "1 kW – 30 kW",
    models: ["USA2P", "USA5P", "USA7.5P", "USA10P"],
    href: "/products#piston",
    accentColor: "border-sky-400/30",
    iconBg: "bg-sky-500/10",
    iconColor: "text-sky-500",
  },
  {
    id: "dryers",
    icon: Wind,
    category: "Air Dryers",
    badge: "SYSTEM ESSENTIAL",
    badgeColor: "bg-slate-100 text-slate-600",
    headline: "Eliminate moisture that corrodes pipework and contaminates product",
    benefits: [
      "Refrigerant & desiccant types",
      "Dewpoint down to -40°C",
      "Matched to your compressor FAD",
    ],
    specs: "Dewpoint -40°C",
    models: ["USA-RD10", "USA-RD25", "USA-RD50", "USA-AD50"],
    href: "/products#dryers",
    accentColor: "border-slate-400/30",
    iconBg: "bg-slate-500/10",
    iconColor: "text-slate-400",
  },
];

export default function ProductHighlights() {
  return (
    <section className="section-padding bg-surface-100">
      <div className="container-xl">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <div className="section-label mb-3">Our Products</div>
          <h2 className="font-display text-display-md text-ink-800 mb-4">
            The Right Compressor for Every Application
          </h2>
          <p className="text-ink-500 font-body text-base leading-relaxed">
            USA Air Compressors are engineered for Indian industrial conditions — high ambient temperatures, continuous-duty cycles, and power fluctuations.
          </p>
        </div>

        {/* Product grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div
                key={product.id}
                className={`bg-white border-t-2 ${product.accentColor} border border-surface-200 rounded-sm shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 flex flex-col p-6`}
              >
                {/* Top row: icon + title + badge */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded flex items-center justify-center flex-shrink-0 ${product.iconBg}`}>
                      <Icon className={`w-5 h-5 ${product.iconColor}`} />
                    </div>
                    <div>
                      <div className="text-[10px] font-body text-ink-400 font-medium tracking-wide mb-0.5">{product.specs}</div>
                      <h3 className="font-display text-lg text-ink-800 leading-tight">{product.category}</h3>
                    </div>
                  </div>
                  <span className={`text-[9px] font-bold font-body uppercase tracking-widest px-2.5 py-1 rounded-full flex-shrink-0 ml-2 ${product.badgeColor}`}>
                    {product.badge}
                  </span>
                </div>

                {/* Description */}
                <p className="text-ink-500 font-body text-sm leading-relaxed mb-4 border-l-2 border-surface-300 pl-3">
                  {product.headline}
                </p>

                {/* Benefits */}
                <ul className="space-y-2 mb-5">
                  {product.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-ink-600 font-body">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 flex-shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Model chips */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {product.models.map((m) => (
                    <span
                      key={m}
                      className="text-[10px] font-semibold font-body uppercase tracking-wide bg-charcoal-800 text-amber-400/80 px-2.5 py-1 rounded-sm"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div className="mt-auto pt-4 border-t border-surface-200">
                  <div className="flex items-center justify-end mb-3">
                    <Link
                      href={product.href}
                      className="text-xs font-medium text-ink-400 hover:text-amber-600 font-body underline-offset-2 hover:underline transition-colors"
                    >
                      Spec sheet →
                    </Link>
                  </div>
                  <Link
                    href="/contact"
                    className="btn-primary w-full justify-center text-sm py-2.5"
                  >
                    Get a Quote
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <Link href="/products" className="btn-secondary inline-flex">
            View Full Product Catalogue
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
