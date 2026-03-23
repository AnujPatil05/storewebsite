"use client";

import Link from "next/link";
import { ArrowRight, Phone, ChevronDown } from "lucide-react";

const stats = [
  { value: "500+", label: "Installations across Maharashtra" },
  { value: "15+", label: "Years of service" },
  { value: "24 hr", label: "Guaranteed response SLA" },
  { value: "98%", label: "Fleet uptime average" },
];

export default function Hero() {
  return (
    <section className="relative bg-charcoal-900 overflow-hidden min-h-[90vh] flex flex-col justify-center">
      {/* Background grid texture */}
      <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />
      {/* Amber top accent line */}
      <div className="absolute top-0 inset-x-0 h-0.5 bg-amber-600" />
      {/* Subtle right glow */}
      <div
        className="absolute right-0 top-0 bottom-0 w-2/5 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 90% 50%, rgba(232,160,32,0.07) 0%, transparent 70%)" }}
      />

      <div className="container-xl px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pt-36 lg:pb-24 relative flex-1 flex flex-col justify-center">
        
        {/* Eyebrow */}
        <div className="flex items-center gap-3 mb-7">
          <div className="h-px w-8 bg-amber-600 flex-shrink-0" />
          <span className="section-label tracking-[0.18em]">
            Authorized Distributor · USA Air Compressors · Pune, India
          </span>
        </div>

        {/* Headline — Option B: engineering credibility */}
        <h1
          className="font-display text-white leading-[1.05] mb-6 max-w-4xl"
          style={{ fontSize: "clamp(2.5rem, 5.5vw, 4.25rem)" }}
        >
          Industrial Air Systems{" "}
          <span className="text-amber-400">Engineered</span>
          {" "}for 98% Uptime.
        </h1>

        {/* Sub — short, specific, benefit-led */}
        <p className="text-white/65 font-body leading-relaxed mb-4 max-w-2xl" style={{ fontSize: "clamp(1rem, 1.5vw, 1.15rem)" }}>
          Right-sized compressor systems for continuous-duty manufacturing — installed, commissioned, and maintained by factory-trained engineers in Pune.
        </p>

        {/* Social proof line */}
        <p className="text-amber-500/80 text-sm font-body font-medium mb-9 flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 bg-amber-500 rounded-full" />
          Trusted by 500+ factories and production plants since 2009
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          <Link href="/contact" className="btn-primary text-base px-8 py-4 font-semibold">
            Book Free Site Audit
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href="tel:+919762803964"
            className="inline-flex items-center gap-2.5 border border-white/25 text-white hover:border-amber-500/50 hover:bg-white/5 font-medium px-8 py-4 rounded-sm transition-all duration-200 text-base font-body"
          >
            <Phone className="w-4 h-4 text-amber-500" />
            Call an Engineer Now
          </a>
        </div>
        <p className="text-white/30 text-xs font-body">
          No cost. No commitment. Most enquiries answered within 2 hours.
        </p>

        {/* Stat bar */}
        <div className="mt-14 pt-8 border-t border-white/10">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-display text-amber-400 mb-1">{stat.value}</div>
                <div className="text-white/45 text-xs font-body leading-snug">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/20 animate-bounce">
        <ChevronDown className="w-5 h-5" />
      </div>
    </section>
  );
}

