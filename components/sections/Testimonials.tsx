import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "We had three compressor breakdowns in one year before switching to Mauli Electrical. Since commissioning the USA22FS, our line has not stopped once due to air supply. Their engineer was on-site within 6 hours of our first service call.",
    name: "Rajesh Kulkarni",
    designation: "Plant Manager",
    company: "Precision Auto Components, Chakan",
    initial: "RK",
  },
  {
    quote:
      "Our pharma lines require zero oil contamination — non-negotiable. Mauli's team understood this without a lengthy explanation. They specified the right oil-free system, handled the installation, and now manage the AMC. No surprises in 18 months.",
    name: "Priya Deshmukh",
    designation: "Production Head",
    company: "LifeChem Formulations, Hinjewadi",
    initial: "PD",
  },
  {
    quote:
      "The energy audit they did before selling us anything was the deciding factor. They showed us exactly where we were wasting money. The new system paid for itself in under 15 months. That's the kind of vendor you want for capital equipment.",
    name: "Suresh Patil",
    designation: "Director — Manufacturing",
    company: "Global Textiles, Ichalkaranji",
    initial: "SP",
  },
];

export default function Testimonials() {
  return (
    <section className="section-padding bg-charcoal-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-15 pointer-events-none" />

      <div className="container-xl relative">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="section-label mb-3">Client Testimonials</div>
          <h2 className="font-display text-white mb-3" style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}>
            From the People Who Operate These Plants
          </h2>
          <p className="text-white/50 font-body text-sm max-w-md mx-auto">
            Factory owners and plant managers — not marketing departments — describe what changed.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-charcoal-800 border border-charcoal-600 rounded-sm p-6 flex flex-col hover:border-amber-600/40 transition-colors duration-300"
            >
              {/* Quote mark */}
              <Quote className="w-7 h-7 text-amber-600/60 mb-4 flex-shrink-0" />

              {/* Quote text */}
              <p className="text-white/75 font-body text-sm leading-relaxed flex-1 mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Attribution */}
              <div className="flex items-center gap-3 pt-4 border-t border-charcoal-700">
                <div className="w-9 h-9 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-charcoal-900 font-bold text-xs font-body">{t.initial}</span>
                </div>
                <div>
                  <div className="text-white font-semibold text-sm font-body">{t.name}</div>
                  <div className="text-white/45 text-xs font-body leading-snug">
                    {t.designation}, {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
