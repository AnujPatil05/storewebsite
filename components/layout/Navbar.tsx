"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, Phone, ChevronDown } from "lucide-react";

const navLinks = [
  { label: "Products", href: "/products" },
  { label: "Applications", href: "/applications" },
  { label: "Industries", href: "/industries" },
  { label: "About", href: "/about" },
  { label: "Service & Support", href: "/service" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-surface-300 shadow-sm"
          : "bg-charcoal-900/90 backdrop-blur-sm"
      }`}
    >
      <div className="container-xl">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 bg-amber-600 flex items-center justify-center rounded-sm flex-shrink-0">
              <span className="text-charcoal-900 font-bold text-sm font-body">ME</span>
            </div>
            <div className="leading-none">
              <div
                className={`font-bold text-sm tracking-tight font-body transition-colors ${
                  scrolled ? "text-ink-800" : "text-white"
                }`}
              >
                Mauli Electrical
              </div>
              <div className="text-amber-600 text-[10px] font-semibold uppercase tracking-wider font-body">
                USA Air Compressors
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-sm transition-colors font-body ${
                  scrolled
                    ? "text-ink-600 hover:text-ink-800 hover:bg-surface-200"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+919762803964"
              className={`flex items-center gap-1.5 text-sm font-medium font-body transition-colors ${
                scrolled ? "text-ink-600 hover:text-ink-800" : "text-white/70 hover:text-white"
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>+91 97628 03964</span>
            </a>
            <Link href="/contact" className="btn-primary text-sm py-2 px-5">
              Free Assessment
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            className={`lg:hidden p-2 rounded-sm transition-colors ${
              scrolled ? "text-ink-800 hover:bg-surface-200" : "text-white hover:bg-white/10"
            }`}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-surface-300 shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium text-ink-700 hover:text-ink-900 hover:bg-surface-200 rounded-sm font-body"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-surface-300 flex flex-col gap-2">
              <a
                href="tel:+919762803964"
                className="flex items-center gap-2 text-sm text-ink-600 font-medium font-body"
              >
                <Phone className="w-4 h-4 text-amber-600" />
                +91 97628 03964
              </a>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn-primary justify-center"
              >
                Free Site Assessment
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
