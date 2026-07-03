import Link from "next/link";
import { TrendingDown, Clock, BarChart3, ArrowRight } from "lucide-react";

const results = [
  {
    icon: TrendingDown,
    metric: "28%",
    metricLabel: "Reduction in energy costs",
    context:
      "An automotive parts manufacturer in Chakan replaced their ageing piston system with a USA22FS VSD screw compressor. Annual power savings validated at 28% in the first year of operation.",
    client: "Automotive Parts Manufacturer",
    location: "Chakan, Pune",
    compressor: "USA22FS Screw Compressor",
  },
  {
    icon: Clock,
    metric: "0",
    metricLabel: "Unplanned breakdowns in 14 months",
    context:
      "A pharmaceutical production facility in Hinjewadi moved to a screw compressor system with a preventive AMC plan. Zero unplanned downtime events across a 14-month period.",
    client: "Pharmaceutical Manufacturer",
    location: "Hinjewadi, Pune",
    compressor: "USA18FS + Desiccant Dryer",
  },
  {
    icon: BarChart3,
    metric: "35%",
    metricLabel: "Drop in compressed air energy consumption",
    context:
      "A textile mill in Ichalkaranji was running an oversized compressor at 40% load. Right-sizing with an energy audit and a new VSD screw system delivered 35% reduction in compressed air energy use.",
    client: "Textile Mill",
    location: "Ichalkaranji, Maharashtra",
    compressor: "USA15FS + Refrigerant Dryer",
  },
];

export default function ClientProof() {
  return (
    <section className="section-padding bg-surface-200 border-y border-surface-300">
      <div className="container-xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
          <div>
            <div className="section-label mb-3">Documented Results</div>
            <h2 className="font-display text-display-sm text-ink-800">
              What Plants Actually Report After Installation
            </h2>
          </div>
          <p className="text-ink-400 font-body text-sm max-w-xs leading-relaxed">
            These are verified outcomes from our installations, not projected estimates.
          </p>
        </div>

        {/* Result cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {results.map((r, i) => {
            const Icon = r.icon;
            return (
              <div
                key={i}
                className="bg-white border border-surface-300 rounded-sm p-6 hover:border-amber-200 hover:shadow-card-hover transition-all duration-300 flex flex-col"
              >
                {/* Metric */}
                <div className="flex items-start gap-3 mb-4 pb-4 border-b border-surface-200">
                  <div className="w-10 h-10 bg-amber-50 border border-amber-100 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <div className="font-display text-2xl text-ink-800 leading-none mb-0.5">
                      {r.metric}
                    </div>
                    <div className="text-xs font-semibold text-ink-500 font-body">
                      {r.metricLabel}
                    </div>
                  </div>
                </div>

                {/* Context */}
                <p className="text-ink-500 font-body text-sm leading-relaxed mb-4 flex-1">
                  {r.context}
                </p>

                {/* Client */}
                <div className="space-y-1 pt-3 border-t border-surface-200">
                  <div className="text-xs font-semibold text-ink-700 font-body">{r.client}</div>
                  <div className="text-xs text-ink-400 font-body">{r.location}</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-amber-600 font-body mt-1.5">
                    {r.compressor}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="text-ink-400 text-sm font-body mb-4">
            Want to see projected savings for your facility?
          </p>
          <Link href="/contact" className="btn-primary inline-flex">
            Request a Free Energy Audit
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
