import { Award, Shield, Wrench, Clock } from "lucide-react";

const trustItems = [
  {
    icon: Award,
    title: "Authorized Distributor",
    desc: "Official partner of USA Air Compressors for Maharashtra",
  },
  {
    icon: Shield,
    title: "OEM Warranty",
    desc: "Full manufacturer warranty on all products and components",
  },
  {
    icon: Clock,
    title: "24-Hour Response",
    desc: "Guaranteed service dispatch within 24 hours of complaint",
  },
  {
    icon: Wrench,
    title: "AMC Available",
    desc: "Annual maintenance contracts to prevent unplanned downtime",
  },
];

const industryLogos = [
  "Automotive",
  "Pharmaceuticals",
  "Textiles",
  "Food & Beverage",
  "Chemicals",
  "Engineering",
];

export default function TrustBar() {
  return (
    <section className="bg-white border-b border-surface-300">
      {/* Trust pillars */}
      <div className="container-xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trustItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-sm bg-amber-50 border border-amber-100 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink-800 mb-0.5 font-body">
                    {item.title}
                  </div>
                  <div className="text-sm text-ink-400 font-body leading-snug">
                    {item.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Industry served marquee */}
      <div className="border-t border-surface-300 bg-surface-100 py-4 overflow-hidden">
        <div className="container-xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs font-semibold uppercase tracking-widest text-ink-200 font-body flex-shrink-0">
              Industries Served:
            </span>
            {industryLogos.map((name, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-500 font-body px-3 py-1.5 rounded-full bg-white border border-surface-300"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
