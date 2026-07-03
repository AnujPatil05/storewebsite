import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Settings, Pill, Layers, UtensilsCrossed, Wrench, FlaskConical, HardHat, Package } from "lucide-react";

const industries = [
  {
    name: "Automotive",
    use: "Assembly lines, painting booths, pneumatic tooling",
    compressor: "Screw",
    icon: Settings,
    count: "120+ installations",
    href: "/industries",
  },
  {
    name: "Pharmaceuticals",
    use: "Tablet pressing, packaging, cleanroom pressurization",
    compressor: "Oil-Free",
    icon: Pill,
    count: "80+ installations",
    href: "/industries",
  },
  {
    name: "Textiles",
    use: "Jet looms, yarn texturizing, finishing processes",
    compressor: "Screw",
    icon: Layers,
    count: "95+ installations",
    href: "/industries",
  },
  {
    name: "Food & Beverage",
    use: "Product conveyance, packaging, bottle blowing",
    compressor: "Oil-Free",
    icon: UtensilsCrossed,
    count: "60+ installations",
    href: "/industries",
  },
  {
    name: "Engineering Workshops",
    use: "Machining, grinding, general-purpose tools",
    compressor: "Piston",
    icon: Wrench,
    count: "110+ installations",
    href: "/industries",
  },
  {
    name: "Chemical Processing",
    use: "Instrument air, reactor control, agitation",
    compressor: "Oil-Free",
    icon: FlaskConical,
    count: "40+ installations",
    href: "/industries",
  },
  {
    name: "Construction",
    use: "Drilling, demolition, concrete work",
    compressor: "Piston",
    icon: HardHat,
    count: "35+ installations",
    href: "/industries",
  },
  {
    name: "Printing & Packaging",
    use: "Die-cutting, air knives, labeling systems",
    compressor: "Screw",
    icon: Package,
    count: "45+ installations",
    href: "/industries",
  },
];

const badgeMap: Record<string, string> = {
  Screw: "badge-amber",
  "Oil-Free": "bg-green-100 text-green-700 badge",
  Piston: "badge-steel",
};

export default function IndustriesGrid() {
  return (
    <section className="relative section-padding overflow-hidden">
      {/* Background: real industrial system photo */}
      <div className="absolute inset-0">
        <Image
          src="/industrial-system.png"
          alt="Industrial compressor system"
          fill
          loading="lazy"
          className="object-cover blur-[1px]"
          sizes="100vw"
          style={{ filter: "brightness(0.95) contrast(1.05)" }}
        />
        {/* Strong dark overlay for readability */}
        <div className="absolute inset-0 bg-[#0D0F12]/80" />
      </div>

      <div className="container-xl relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="section-label mb-3">Industries Served</div>
            <h2 className="font-display text-display-md text-white">
              Compressed Air Across Maharashtra&apos;s Industrial Sectors
            </h2>
          </div>
          <Link
            href="/industries"
            className="flex items-center gap-1.5 text-sm font-medium text-amber-400 hover:text-amber-300 font-body flex-shrink-0 underline-offset-2 hover:underline"
          >
            View All Industries
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <Link
                key={i}
                href={ind.href}
                className="bg-white/5 border border-white/10 backdrop-blur-md rounded-sm p-5 hover:border-amber-400/40 hover:bg-white/10 transition-all duration-300 group block"
              >
                <div className="w-9 h-9 bg-charcoal-800 border border-white/10 rounded-sm flex items-center justify-center mb-3">
                  <Icon className="w-4 h-4 text-amber-500" />
                </div>
                <h3 className="font-body font-semibold text-white text-sm mb-1 group-hover:text-amber-300 transition-colors">
                  {ind.name}
                </h3>
                <p className="text-white/50 text-xs font-body leading-relaxed mb-3">
                  {ind.use}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className={`text-[10px] ${badgeMap[ind.compressor]}`}>
                    {ind.compressor}
                  </span>
                  <span className="text-[10px] text-white/30 font-body">{ind.count}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
