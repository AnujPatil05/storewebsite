import Link from "next/link";
import { ArrowRight, Gauge, Droplets, Wrench, Wind } from "lucide-react";

const products = [
  {
    id: "screw",
    icon: Gauge,
    category: "Screw Compressors",
    badge: "Best for 24/7 Plants",
    badgeColor: "bg-amber-100 text-amber-700",
    headline: "Continuous-duty performance built for shift-round operations",
    priceSignal: "From ₹3.5L onwards",
    benefits: [
      "Low noise & vibration under load",
      "Up to 35% energy saving with VSD",
      "Service intervals up to 4,000 hrs",
    ],
    specs: "7.5 kW – 160 kW",
    models: ["USA7.5FS", "USA11FS", "USA15FS", "USA22FS"],
    href: "/products#screw",
  },
  {
    id: "piston",
    icon: Wrench,
    category: "Piston Compressors",
    badge: "Workshop & Light Industry",
    badgeColor: "bg-steel-100 text-steel-600",
    headline: "Reliable compressed air for intermittent demand applications",
    priceSignal: "From ₹85K onwards",
    benefits: [
      "Low capital investment",
      "Simple in-house maintenance",
      "Handles wide pressure range",
    ],
    specs: "1 kW – 30 kW",
    models: ["USA2P", "USA5P", "USA7.5P", "USA10P"],
    href: "/products#piston",
  },
  {
    id: "oilfree",
    icon: Droplets,
    category: "Oil-Free Compressors",
    badge: "ISO Class 0 Certified",
    badgeColor: "bg-green-100 text-green-700",
    headline: "Zero contamination risk for pharma, food, and critical processes",
    priceSignal: "From ₹5.5L onwards",
    benefits: [
      "ISO 8573-1 Class 0 certified",
      "GMP & FSSAI compatible",
      "No downstream oil filters needed",
    ],
    specs: "11 kW – 90 kW",
    models: ["USA11OF", "USA18OF", "USA22OF", "USA37OF"],
    href: "/products#oil-free",
  },
  {
    id: "dryers",
    icon: Wind,
    category: "Air Dryers",
    badge: "System Essential",
    badgeColor: "bg-surface-200 text-ink-600",
    headline: "Remove moisture that corrodes equipment and contaminates product",
    priceSignal: "From ₹45K onwards",
    benefits: [
      "Refrigerant & desiccant types",
      "Dewpoint down to -40°C",
      "Matched to your compressor FAD",
    ],
    specs: "Dewpoint -40°C",
    models: ["USA-RD10", "USA-RD25", "USA-RD50", "USA-AD50"],
    href: "/products#dryers",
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div
                key={product.id}
                className="card p-6 group hover:border-amber-200 flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-charcoal-800 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-amber-500" />
                    </div>
                    <div>
                      <div className="text-xs font-body text-ink-400 mb-0.5">{product.specs}</div>
                      <h3 className="font-display text-lg text-ink-800">{product.category}</h3>
                    </div>
                  </div>
                  <span className={`badge text-[10px] ${product.badgeColor}`}>
                    {product.badge}
                  </span>
                </div>

                <p className="text-ink-600 font-body text-sm mb-4 leading-relaxed">
                  {product.headline}
                </p>

                <ul className="space-y-1.5 mb-5">
                  {product.benefits.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-sm text-ink-500 font-body">
                      <div className="w-1 h-1 bg-amber-500 rounded-full flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>

                {/* Price signal */}
                <div className="text-xs font-semibold text-ink-500 font-body mb-4">
                  {product.priceSignal}
                </div>

                {/* Model chips */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {product.models.map((m) => (
                    <span
                      key={m}
                      className="text-[10px] font-semibold font-body uppercase tracking-wide bg-surface-200 text-ink-500 px-2 py-1 rounded-sm border border-surface-300"
                    >
                      {m}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-4 border-t border-surface-200 flex flex-col gap-2.5">
                  <Link
                    href="/contact"
                    className="btn-primary justify-center text-sm py-2.5"
                  >
                    Get a Quote
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href={product.href}
                    className="text-center text-xs font-medium text-ink-400 hover:text-ink-700 font-body underline-offset-2 hover:underline transition-colors"
                  >
                    View full spec sheet →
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
