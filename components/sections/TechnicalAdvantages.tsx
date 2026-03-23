import { Zap, BarChart3, Headphones, Settings } from "lucide-react";

const advantages = [
  {
    icon: Zap,
    title: "Energy Efficiency",
    metric: "Up to 35% savings",
    desc: "Variable speed drive (VSD) technology matches motor speed to actual air demand — cutting energy waste on part-load cycles.",
    highlight: "ROI in <18 months for most applications",
  },
  {
    icon: BarChart3,
    title: "System Reliability",
    metric: "98% uptime average",
    desc: "Built for Indian industrial conditions — high ambient temps, voltage fluctuations, and continuous-duty cycles with minimal scheduled downtime.",
    highlight: "Backed by OEM warranty",
  },
  {
    icon: Headphones,
    title: "Local Service Network",
    metric: "24-hour response SLA",
    desc: "Factory-trained engineers based in Pune. Spare parts stocked locally. Most breakdowns resolved within 24 hours of your call.",
    highlight: "No waiting for imported parts",
  },
  {
    icon: Settings,
    title: "Application Engineering",
    metric: "Right-sized installations",
    desc: "We audit your compressed air demand before recommending a system. No over-specified equipment. No capacity shortfalls.",
    highlight: "Free site assessment included",
  },
];

export default function TechnicalAdvantages() {
  return (
    <section className="section-padding bg-white">
      <div className="container-xl">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-14">
          <div>
            <div className="section-label mb-3">Why Mauli Electrical</div>
            <h2 className="font-display text-display-md text-ink-800">
              Technical Capability Backed by Local Accountability
            </h2>
          </div>
          <p className="text-ink-500 font-body leading-relaxed text-base">
            Buying compressed air equipment is a long-term capital decision. We ensure the right product, correct sizing, proper installation, and ongoing support — so your investment performs for years.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {advantages.map((adv, i) => {
            const Icon = adv.icon;
            return (
              <div
                key={i}
                className="relative p-7 rounded-sm border border-surface-300 bg-surface-50 hover:border-amber-200 hover:bg-amber-50/30 transition-all duration-300 group"
              >
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute top-0 right-0 w-0 h-0 border-l-[40px] border-l-transparent border-t-[40px] border-t-amber-100" />
                </div>

                <div className="flex items-start gap-4 mb-4">
                  <div className="w-11 h-11 rounded-sm bg-charcoal-800 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-amber-500" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-amber-600 font-body uppercase tracking-wider mb-0.5">
                      {adv.metric}
                    </div>
                    <h3 className="font-display text-xl text-ink-800">{adv.title}</h3>
                  </div>
                </div>

                <p className="text-ink-500 font-body text-sm leading-relaxed mb-4">
                  {adv.desc}
                </p>

                <div className="inline-flex items-center gap-2 text-xs font-semibold font-body text-ink-600 bg-surface-200 px-3 py-1.5 rounded-sm border border-surface-300">
                  <div className="w-1.5 h-1.5 bg-amber-500 rounded-full" />
                  {adv.highlight}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
