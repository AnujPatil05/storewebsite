import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const productLinks = [
  { label: "Screw Compressors", href: "/products#screw" },
  { label: "Piston Compressors", href: "/products#piston" },
  { label: "Oil-Free Compressors", href: "/products#oil-free" },
  { label: "Air Dryers", href: "/products#dryers" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Industries Served", href: "/industries" },
  { label: "Applications", href: "/applications" },
  { label: "Service & Support", href: "/service" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-white">
      {/* Main footer */}
      <div className="container-xl section-padding pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-8 bg-amber-600 flex items-center justify-center rounded-sm">
                <span className="text-charcoal-900 font-bold text-sm font-body">ME</span>
              </div>
              <div>
                <div className="font-bold text-sm text-white font-body">Mauli Electrical Sales</div>
                <div className="text-amber-600 text-[10px] font-semibold uppercase tracking-wider font-body">
                  USA Air Compressors
                </div>
              </div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed font-body mb-5">
              Authorized distributors of USA Air Compressors, serving Maharashtra&apos;s industrial belt since 2009.
            </p>
            <div className="space-y-2.5 text-sm font-body">
              <a
                href="tel:+919762803964"
                className="flex items-start gap-2.5 text-white/70 hover:text-amber-400 transition-colors"
              >
                <Phone className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-600" />
                +91 97628 03964
              </a>
              <a
                href="mailto:info@maulielectrical.com"
                className="flex items-start gap-2.5 text-white/70 hover:text-amber-400 transition-colors"
              >
                <Mail className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-600" />
                info@maulielectrical.com
              </a>
              <div className="flex items-start gap-2.5 text-white/60">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-amber-600" />
                <span>Pune, Maharashtra — 411001</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 font-body">Products</h4>
            <ul className="space-y-2.5">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-amber-400 text-sm transition-colors flex items-center gap-1.5 group font-body"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 font-body">Company</h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-amber-400 text-sm transition-colors flex items-center gap-1.5 group font-body"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="bg-charcoal-800 border border-charcoal-600 rounded-sm p-6">
            <h4 className="text-white font-display text-lg mb-2">Ready to Optimize?</h4>
            <p className="text-white/60 text-sm font-body mb-4 leading-relaxed">
              Get a free compressed air audit for your facility. No obligation.
            </p>
            <Link href="/contact" className="btn-primary w-full justify-center text-sm">
              Request Free Assessment
            </Link>
            <p className="text-white/40 text-xs mt-3 text-center font-body">24-hour response guaranteed</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-charcoal-700">
        <div className="container-xl px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/40 text-xs font-body">
            © {new Date().getFullYear()} Mauli Electrical Sales. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-white/40 font-body">
            <span>Authorized Distributor — USA Air Compressors</span>
            <span>·</span>
            <span>Pune, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
