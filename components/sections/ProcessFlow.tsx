const steps = [
  {
    number: "01",
    title: "Site Assessment",
    desc: "Our engineer visits your facility, audits compressed air demand, pressure requirements, and existing system inefficiencies. Free of charge.",
  },
  {
    number: "02",
    title: "System Specification",
    desc: "We size the right compressor model, dryer, filtration, and piping layout for your exact application — no generic recommendations.",
  },
  {
    number: "03",
    title: "Supply & Installation",
    desc: "Delivery, foundation work, electrical connection, and commissioning by our certified engineers. Ready-to-run handover.",
  },
  {
    number: "04",
    title: "Ongoing Support",
    desc: "Preventive maintenance schedules, AMC contracts, and 24-hour breakdown response. Your uptime is our responsibility.",
  },
];

export default function ProcessFlow() {
  return (
    <section className="section-padding bg-charcoal-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      <div className="container-xl relative">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="section-label mb-3">How We Work</div>
          <h2 className="font-display text-display-md text-white mb-4">
            From Assessment to Years of Performance
          </h2>
          <p className="text-white/60 font-body leading-relaxed">
            We don&apos;t just sell compressors. We partner with your facility to ensure the right solution, correctly installed, and reliably maintained.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line — desktop */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-px bg-charcoal-600 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-start">
                {/* Step number bubble */}
                <div className="relative mb-6">
                  <div className="w-12 h-12 rounded-sm bg-amber-600 flex items-center justify-center">
                    <span className="text-charcoal-900 font-bold text-sm font-body">
                      {step.number}
                    </span>
                  </div>
                  {/* Connector dot for desktop */}
                  {i < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-6 left-12 flex-1 h-px" />
                  )}
                </div>

                <h3 className="font-display text-xl text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-white/55 font-body text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA row */}
        <div className="mt-14 pt-10 border-t border-charcoal-700 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-white font-display text-xl mb-1">
              Ready to start with Step 1?
            </div>
            <div className="text-white/50 font-body text-sm">
              No cost. No sales pressure. Just expert advice for your facility.
            </div>
          </div>
          <a href="/contact" className="btn-primary flex-shrink-0">
            Book Free Site Assessment
          </a>
        </div>
      </div>
    </section>
  );
}
