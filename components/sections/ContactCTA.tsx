import Link from "next/link";
import { Phone, Mail, ArrowRight, Clock, MapPin } from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="section-padding bg-white border-t border-surface-300">
      <div className="container-xl">
        <div className="rounded-sm bg-charcoal-800 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Left content */}
            <div className="lg:col-span-3 p-8 lg:p-12">
              <div className="section-label mb-4" style={{ color: "#E8A020" }}>
                Get in Touch
              </div>
              <h2 className="font-display text-white mb-4" style={{ fontSize: "clamp(1.6rem, 3vw, 2.5rem)" }}>
                Talk to an Application Engineer — Not a Salesperson
              </h2>
              <p className="text-white/60 font-body mb-8 leading-relaxed">
                Describe your requirement. Our engineers will recommend the right system, explain the ROI, and give you a quote — no pressure, no sales pitch.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/contact" className="btn-primary">
                  Request Free Assessment
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+919762803964"
                  className="inline-flex items-center gap-2 border border-white/20 text-white hover:border-white/50 hover:bg-white/5 font-medium px-6 py-3 rounded-sm transition-all duration-200 text-sm font-body"
                >
                  <Phone className="w-4 h-4 text-amber-500" />
                  +91 97628 03964
                </a>
              </div>
            </div>

            {/* Right contact info */}
            <div className="lg:col-span-2 bg-charcoal-900 p-8 lg:p-10 flex flex-col justify-center space-y-6 border-t lg:border-t-0 lg:border-l border-charcoal-700">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-amber-600/20 rounded-sm flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <div className="text-white font-semibold font-body text-sm mb-0.5">24-Hour Service Response</div>
                  <div className="text-white/50 text-xs font-body">Guaranteed for all service calls</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-amber-600/20 rounded-sm flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <div className="text-white font-semibold font-body text-sm mb-0.5">Email Us</div>
                  <a
                    href="mailto:vrpequipmentspvtltd@gmail.com"
                    className="text-amber-400 text-sm font-body hover:text-amber-300 transition-colors"
                  >
                    vrpequipmentspvtltd@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-amber-600/20 rounded-sm flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <div className="text-white font-semibold font-body text-sm mb-0.5">Office</div>
                  <div className="text-white/50 text-xs font-body leading-relaxed">
                    Pune, Maharashtra — 411001<br />
                    Serving entire Maharashtra industrial belt
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-charcoal-700">
                <div className="text-white/30 text-xs font-body">Business Hours</div>
                <div className="text-white/70 text-sm font-body mt-1">
                  Mon – Sat: 9:00 AM – 6:00 PM<br />
                  <span className="text-amber-500 text-xs">Emergency service available 24/7</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
