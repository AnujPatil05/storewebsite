import Link from "next/link";
import { CheckCircle2, Clock, Wrench, Package, Phone, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Service & Support | VRP Equipments Private Limited",
  description:
    "24-hour service response, AMC plans, spare parts supply, and preventive maintenance for USA Air Compressors in Pune, Maharashtra.",
};

const amcPlans = [
  {
    name: "Basic AMC",
    frequency: "2 visits/year",
    includes: [
      "Scheduled preventive maintenance",
      "Air and oil filter replacement",
      "Belt tension & alignment check",
      "Safety valve testing",
    ],
    support: "Business hours support",
  },
  {
    name: "Standard AMC",
    frequency: "4 visits/year",
    includes: [
      "All Basic AMC inclusions",
      "Oil change (included)",
      "Separator element check",
      "Inlet valve servicing",
      "Controller diagnostics",
    ],
    support: "24-hour emergency response",
    highlighted: true,
  },
  {
    name: "Comprehensive AMC",
    frequency: "12 visits/year",
    includes: [
      "All Standard AMC inclusions",
      "All consumables included",
      "Priority spare parts supply",
      "Energy audit annually",
      "Dedicated engineer assigned",
    ],
    support: "Priority 24-hour breakdown response",
  },
];

export default function ServicePage() {
  return (
    <div className="pt-16">
      {/* Header */}
      <div className="bg-charcoal-900 section-padding pb-16">
        <div className="container-xl">
          <div className="section-label mb-3">Service & Support</div>
          <h1 className="font-display text-white mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            Local Support. Fast Response. Guaranteed Uptime.
          </h1>
          <p className="text-white/60 font-body max-w-2xl leading-relaxed">
            A compressor is only as reliable as the team behind it. Our Pune-based service engineers are factory-trained, locally available, and committed to resolving your breakdown within 24 hours.
          </p>
        </div>
      </div>

      {/* Service pillars */}
      <section className="section-padding bg-white border-b border-surface-300">
        <div className="container-xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "24-Hour Response SLA",
                desc: "Call us at any time. Our service engineer will be on-site within 24 hours — or we will escalate the priority.",
              },
              {
                icon: Wrench,
                title: "Factory-Trained Engineers",
                desc: "All our technicians are trained and certified by USA Air Compressors. No third-party guesswork on your machine.",
              },
              {
                icon: Package,
                title: "Local Spare Parts Stock",
                desc: "Critical spares stocked locally in Pune. Filters, separators, belts, and valves — no waiting for imports.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex flex-col items-start">
                  <div className="w-12 h-12 bg-charcoal-800 rounded-sm flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-amber-500" />
                  </div>
                  <h3 className="font-display text-xl text-ink-800 mb-2">{item.title}</h3>
                  <p className="text-ink-500 font-body text-sm leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AMC Plans */}
      <section className="section-padding bg-surface-100">
        <div className="container-xl">
          <div className="section-label mb-3">AMC Plans</div>
          <h2 className="font-display text-display-md text-ink-800 mb-3">
            Annual Maintenance Contracts
          </h2>
          <p className="text-ink-500 font-body mb-10 max-w-2xl">
            Unplanned breakdown costs far more than scheduled maintenance. Our AMC plans keep your compressor in peak condition — with zero surprises.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {amcPlans.map((plan, i) => (
              <div
                key={i}
                className={`rounded-sm border p-7 flex flex-col ${
                  plan.highlighted
                    ? "bg-charcoal-800 border-amber-600 text-white"
                    : "bg-white border-surface-300 text-ink-800"
                }`}
              >
                {plan.highlighted && (
                  <div className="badge badge-amber mb-3">Most Popular</div>
                )}
                <h3
                  className={`font-display text-xl mb-1 ${
                    plan.highlighted ? "text-white" : "text-ink-800"
                  }`}
                >
                  {plan.name}
                </h3>
                <div
                  className={`text-sm font-body mb-5 ${
                    plan.highlighted ? "text-white/60" : "text-ink-400"
                  }`}
                >
                  {plan.frequency}
                </div>

                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.includes.map((item, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm font-body">
                      <CheckCircle2
                        className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
                          plan.highlighted ? "text-amber-400" : "text-amber-500"
                        }`}
                      />
                      <span className={plan.highlighted ? "text-white/80" : "text-ink-600"}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div
                  className={`text-xs font-body font-medium mb-5 px-3 py-2 rounded-sm ${
                    plan.highlighted
                      ? "bg-amber-600/20 text-amber-400"
                      : "bg-surface-200 text-ink-500"
                  }`}
                >
                  {plan.support}
                </div>

                <Link
                  href="/contact"
                  className={`text-sm font-semibold font-body flex items-center gap-1.5 ${
                    plan.highlighted
                      ? "text-amber-400 hover:text-amber-300"
                      : "text-amber-600 hover:text-amber-700"
                  } transition-colors`}
                >
                  Get AMC Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Breakdown support CTA */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-xl flex flex-col sm:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-white mb-2" style={{ fontSize: "1.75rem" }}>
              Machine Down? Call Us Now.
            </h2>
            <p className="text-white/55 font-body">24-hour emergency service for Maharashtra.</p>
          </div>
          <a
            href="tel:+919762803964"
            className="btn-primary flex-shrink-0 text-base px-8 py-4"
          >
            <Phone className="w-5 h-5" />
            +91 97628 03964
          </a>
        </div>
      </section>
    </div>
  );
}
