import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | VRP Equipments Private Limited — Authorized USA Air Compressors Distributor",
  description:
    "VRP Equipments Private Limited is Pune's authorized distributor of USA Air Compressors. Over 15 years of compressed air expertise for Maharashtra's industrial sector.",
};

const milestones = [
  { year: "2009", event: "Founded in Pune as an industrial equipment distributor" },
  { year: "2012", event: "Became authorized distributor for USA Air Compressors" },
  { year: "2016", event: "Expanded service coverage to all of Maharashtra" },
  { year: "2020", event: "Crossed 300 active installations across the region" },
  { year: "2024", event: "500+ installations. AMC contracts for 200+ facilities" },
];

const values = [
  {
    title: "Right-Sizing First",
    desc: "We assess your actual compressed air demand before recommending any product. No upselling. No under-specifying.",
  },
  {
    title: "Local Accountability",
    desc: "Pune-based team means fast response. Our engineers are reachable — not routed through a national call center.",
  },
  {
    title: "Total Cost Focus",
    desc: "We present energy cost data alongside capital cost so you can make an informed, ROI-based decision.",
  },
  {
    title: "Long-Term Partnership",
    desc: "Our business model depends on repeat customers. We earn that by ensuring your system runs reliably for years.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <div className="bg-charcoal-900 section-padding pb-20">
        <div className="container-xl">
          <div className="max-w-3xl">
            <div className="section-label mb-3">About Us</div>
            <h1 className="font-display text-white mb-5" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
              15+ Years of Industrial Air Expertise in Maharashtra
            </h1>
            <p className="text-white/65 font-body text-lg leading-relaxed">
              VRP Equipments Private Limited was founded in Pune in 2009. We became an authorized distributor of USA Air Compressors in 2012, and since then have built, commissioned, and maintained compressed air systems for some of Maharashtra&apos;s leading manufacturers.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-surface-300">
        <div className="container-xl px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Installations" },
              { value: "15+", label: "Years Experience" },
              { value: "200+", label: "Active AMC Contracts" },
              { value: "24 hr", label: "Service Response SLA" },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="font-display text-3xl text-amber-600 mb-1">{s.value}</div>
                <div className="text-ink-500 text-sm font-body">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story + Values */}
      <section className="section-padding bg-surface-100">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Story */}
            <div>
              <div className="section-label mb-3">Our Story</div>
              <h2 className="font-display text-display-md text-ink-800 mb-6">
                Built on Application Knowledge
              </h2>
              <div className="space-y-4 text-ink-500 font-body leading-relaxed">
                <p>
                  VRP Equipments Private Limited started as a general industrial electrical equipment distributor. Our founder recognized early on that compressed air — while essential — was chronically misapplied: oversized compressors running at 50% load, undersized systems bottlenecking production, and wrong compressor types causing product contamination.
                </p>
                <p>
                  That insight drove us to specialize. Today, we don&apos;t just distribute compressors. We conduct site audits, measure actual demand, analyze load profiles, and specify the right system for each application.
                </p>
                <p>
                  Our partnership with USA Air Compressors gives us access to a reliable, well-engineered product range. Our local presence gives you the response speed that imported equipment typically lacks.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div>
              <div className="section-label mb-3">Key Milestones</div>
              <div className="space-y-0">
                {milestones.map((m, i) => (
                  <div key={i} className="flex gap-5">
                    {/* Line */}
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-amber-600 rounded-full flex-shrink-0 mt-1.5" />
                      {i < milestones.length - 1 && (
                        <div className="w-px flex-1 bg-surface-300 mt-1" />
                      )}
                    </div>
                    <div className="pb-6">
                      <div className="text-xs font-bold text-amber-600 font-body mb-0.5">{m.year}</div>
                      <div className="text-ink-700 font-body text-sm">{m.event}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white border-t border-surface-300">
        <div className="container-xl">
          <div className="section-label mb-3">How We Operate</div>
          <h2 className="font-display text-display-md text-ink-800 mb-10">Our Working Principles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div key={i} className="flex gap-4 p-6 bg-surface-50 border border-surface-300 rounded-sm">
                <CheckCircle2 className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-body font-semibold text-ink-800 mb-1">{v.title}</h3>
                  <p className="text-ink-500 font-body text-sm leading-relaxed">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-xl text-center">
          <h2 className="font-display text-white mb-4" style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}>
            Ready to Work With Us?
          </h2>
          <p className="text-white/60 font-body mb-7 max-w-md mx-auto">
            Start with a free site assessment. No cost, no commitment — just expert advice.
          </p>
          <Link href="/contact" className="btn-primary">
            Contact Our Team
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
