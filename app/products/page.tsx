import Link from "next/link";
import { ArrowRight, Gauge, Wrench, Droplets, Wind } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products | Mauli Electrical Sales — USA Air Compressors",
  description:
    "Screw compressors, piston compressors, oil-free compressors, and air dryers from USA Air Compressors. Available in Pune, Maharashtra.",
};

const categories = [
  {
    id: "screw",
    icon: Gauge,
    name: "Screw Compressors",
    desc: "Rotary screw technology for continuous-duty industrial applications. Designed for 24/7 operation with minimal maintenance intervals.",
    useCase: "Ideal for: Continuous production lines, automotive, heavy manufacturing",
    models: [
      { model: "USA7.5FS", power: "7.5 kW", capacity: "900 LPM", pressure: "10 bar" },
      { model: "USA11FS", power: "11 kW", capacity: "1350 LPM", pressure: "10 bar" },
      { model: "USA15FS", power: "15 kW", capacity: "1900 LPM", pressure: "10 bar" },
      { model: "USA18FS", power: "18.5 kW", capacity: "2400 LPM", pressure: "10 bar" },
      { model: "USA22FS", power: "22 kW", capacity: "2900 LPM", pressure: "10 bar" },
      { model: "USA37FS", power: "37 kW", capacity: "5100 LPM", pressure: "10 bar" },
    ],
  },
  {
    id: "piston",
    icon: Wrench,
    name: "Piston Compressors",
    desc: "Reciprocating piston compressors for intermittent or light-duty applications. Cost-effective entry point for workshops and small factories.",
    useCase: "Ideal for: Workshops, garages, small-batch manufacturing, construction",
    models: [
      { model: "USA2P", power: "2 kW", capacity: "200 LPM", pressure: "10 bar" },
      { model: "USA3P", power: "3 kW", capacity: "320 LPM", pressure: "10 bar" },
      { model: "USA5P", power: "5 kW", capacity: "560 LPM", pressure: "10 bar" },
      { model: "USA7.5P", power: "7.5 kW", capacity: "850 LPM", pressure: "10 bar" },
      { model: "USA10P", power: "10 kW", capacity: "1150 LPM", pressure: "10 bar" },
      { model: "USA15P", power: "15 kW", capacity: "1650 LPM", pressure: "10 bar" },
    ],
  },
  {
    id: "oil-free",
    icon: Droplets,
    name: "Oil-Free Compressors",
    desc: "ISO Class 0 certified oil-free air compressors. Zero contamination risk — critical for pharma, food, and semiconductor applications.",
    useCase: "Ideal for: Pharmaceuticals, food processing, electronics, hospitals",
    models: [
      { model: "USA11OF", power: "11 kW", capacity: "1200 LPM", pressure: "8 bar" },
      { model: "USA15OF", power: "15 kW", capacity: "1700 LPM", pressure: "8 bar" },
      { model: "USA18OF", power: "18.5 kW", capacity: "2200 LPM", pressure: "8 bar" },
      { model: "USA22OF", power: "22 kW", capacity: "2700 LPM", pressure: "8 bar" },
      { model: "USA37OF", power: "37 kW", capacity: "4800 LPM", pressure: "8 bar" },
      { model: "USA55OF", power: "55 kW", capacity: "7200 LPM", pressure: "8 bar" },
    ],
  },
  {
    id: "dryers",
    icon: Wind,
    name: "Air Dryers",
    desc: "Refrigerant and desiccant air dryers to remove moisture from compressed air systems. Prevents corrosion, equipment failure, and product contamination.",
    useCase: "Ideal for: All air systems requiring clean, dry air delivery",
    models: [
      { model: "USA-RD10", power: "Refrigerant", capacity: "10 CFM", pressure: "PDP +3°C" },
      { model: "USA-RD25", power: "Refrigerant", capacity: "25 CFM", pressure: "PDP +3°C" },
      { model: "USA-RD50", power: "Refrigerant", capacity: "50 CFM", pressure: "PDP +3°C" },
      { model: "USA-RD100", power: "Refrigerant", capacity: "100 CFM", pressure: "PDP +3°C" },
      { model: "USA-AD50", power: "Desiccant", capacity: "50 CFM", pressure: "PDP -40°C" },
      { model: "USA-AD100", power: "Desiccant", capacity: "100 CFM", pressure: "PDP -40°C" },
    ],
  },
];

export default function ProductsPage() {
  return (
    <div className="pt-16">
      {/* Page header */}
      <div className="bg-charcoal-900 section-padding pb-16">
        <div className="container-xl">
          <div className="section-label mb-3">Products</div>
          <h1 className="font-display text-white mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            USA Air Compressor Product Range
          </h1>
          <p className="text-white/60 font-body max-w-2xl leading-relaxed">
            Every model is engineered for Indian industrial conditions — high ambient temperatures, voltage fluctuations, and continuous-duty cycles. Backed by OEM warranty and local service support.
          </p>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-surface-100">
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <section
              key={cat.id}
              id={cat.id}
              className={`section-padding border-b border-surface-300 ${i % 2 === 0 ? "bg-surface-100" : "bg-white"}`}
            >
              <div className="container-xl">
                {/* Category header */}
                <div className="flex items-start gap-4 mb-8">
                  <div className="w-12 h-12 bg-charcoal-800 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h2 className="font-display text-display-sm text-ink-800">{cat.name}</h2>
                    <p className="text-ink-500 font-body text-sm mt-1 max-w-2xl leading-relaxed">{cat.desc}</p>
                    <div className="mt-2 text-xs font-semibold text-amber-600 font-body uppercase tracking-wider">
                      {cat.useCase}
                    </div>
                  </div>
                </div>

                {/* Model table */}
                <div className="overflow-x-auto rounded-sm border border-surface-300">
                  <table className="w-full text-sm font-body">
                    <thead>
                      <tr className="bg-charcoal-800 text-white">
                        <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider">Model</th>
                        <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider">Motor Power</th>
                        <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider">Free Air Delivery</th>
                        <th className="text-left px-5 py-3.5 font-semibold text-xs uppercase tracking-wider">Max Pressure</th>
                        <th className="px-5 py-3.5" />
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-surface-200">
                      {cat.models.map((m, j) => (
                        <tr key={j} className="hover:bg-amber-50/40 transition-colors">
                          <td className="px-5 py-4 font-semibold text-ink-800 tracking-wide">{m.model}</td>
                          <td className="px-5 py-4 text-ink-600">{m.power}</td>
                          <td className="px-5 py-4 text-ink-600">{m.capacity}</td>
                          <td className="px-5 py-4 text-ink-600">{m.pressure}</td>
                          <td className="px-5 py-4 text-right">
                            <Link
                              href="/contact"
                              className="text-xs font-semibold text-amber-600 hover:text-amber-700 underline underline-offset-2 font-body"
                            >
                              Get Quote
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <Link href="/contact" className="btn-primary text-sm py-2.5">
                    Inquire About {cat.name}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link href="/applications" className="btn-ghost text-sm">
                    See Application Guide →
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
