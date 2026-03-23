import Link from "next/link";
import { ArrowRight } from "lucide-react";

const industries = [
  {
    name: "Automotive",
    use: "Assembly, painting, pneumatic tools",
    compressor: "Screw",
    icon: "🔩",
  },
  {
    name: "Pharmaceuticals",
    use: "Tablet press, packaging, cleanrooms",
    compressor: "Oil-Free",
    icon: "💊",
  },
  {
    name: "Textiles",
    use: "Jet looms, spinning, finishing",
    compressor: "Screw",
    icon: "🧵",
  },
  {
    name: "Food & Beverage",
    use: "Processing, packaging, conveying",
    compressor: "Oil-Free",
    icon: "🥤",
  },
  {
    name: "Engineering Workshops",
    use: "Machining, grinding, general purpose",
    compressor: "Piston",
    icon: "⚙️",
  },
  {
    name: "Chemical Processing",
    use: "Instrumentation, reactor air, transfer",
    compressor: "Oil-Free",
    icon: "🧪",
  },
  {
    name: "Construction",
    use: "Drilling, demolition, concrete work",
    compressor: "Piston",
    icon: "🏗️",
  },
  {
    name: "Printing & Packaging",
    use: "Die-cutting, air knives, labeling",
    compressor: "Screw",
    icon: "📦",
  },
];

const badgeMap: Record<string, string> = {
  Screw: "badge-amber",
  "Oil-Free": "bg-green-100 text-green-700 badge",
  Piston: "badge-steel",
};

export default function IndustriesGrid() {
  return (
    <section className="section-padding bg-surface-100">
      <div className="container-xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="section-label mb-3">Industries Served</div>
            <h2 className="font-display text-display-md text-ink-800">
              Compressed Air Solutions Across Sectors
            </h2>
          </div>
          <Link
            href="/industries"
            className="flex items-center gap-1.5 text-sm font-medium text-amber-600 hover:text-amber-700 font-body flex-shrink-0 underline-offset-2 hover:underline"
          >
            View All Industries
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((ind, i) => (
            <div
              key={i}
              className="card p-5 hover:border-amber-200 transition-all duration-300 group cursor-default"
            >
              <div className="text-2xl mb-3">{ind.icon}</div>
              <h3 className="font-body font-semibold text-ink-800 text-sm mb-1">
                {ind.name}
              </h3>
              <p className="text-ink-400 text-xs font-body leading-relaxed mb-3">
                {ind.use}
              </p>
              <span className={`text-[10px] ${badgeMap[ind.compressor]}`}>
                {ind.compressor} Compressor
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
