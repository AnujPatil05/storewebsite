"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

const requirements = [
  "New compressor purchase",
  "Compressor replacement/upgrade",
  "Service & maintenance",
  "AMC enquiry",
  "Spare parts",
  "Technical support",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    requirement: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production: wire to email service / CRM
    setSubmitted(true);
  };

  return (
    <div className="pt-16">
      {/* Header */}
      <div className="bg-charcoal-900 section-padding pb-16">
        <div className="container-xl">
          <div className="section-label mb-3">Contact</div>
          <h1 className="font-display text-white mb-4" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            Talk to Our Application Engineers
          </h1>
          <p className="text-white/60 font-body max-w-xl leading-relaxed">
            Describe your requirement and our team will respond within 24 hours with product recommendations, specifications, and pricing.
          </p>
        </div>
      </div>

      {/* Form + Info */}
      <section className="section-padding bg-surface-100">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="bg-white border border-surface-300 rounded-sm p-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-amber-500 mx-auto mb-4" />
                  <h2 className="font-display text-2xl text-ink-800 mb-2">
                    Enquiry Received
                  </h2>
                  <p className="text-ink-500 font-body mb-6">
                    Our team will contact you within 24 hours. For urgent requirements, call us directly.
                  </p>
                  <a
                    href="tel:+919762803964"
                    className="btn-primary inline-flex"
                  >
                    <Phone className="w-4 h-4" />
                    +91 97628 03964
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white border border-surface-300 rounded-sm p-7 space-y-5">
                  <h2 className="font-display text-2xl text-ink-800 mb-1">Send an Enquiry</h2>
                  <p className="text-ink-400 font-body text-sm">Response guaranteed within 24 hours.</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-ink-600 font-body mb-1.5 uppercase tracking-wider">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        className="w-full border border-surface-300 rounded-sm px-4 py-2.5 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 bg-surface-50 transition-colors"
                        placeholder="Rajesh Kumar"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink-600 font-body mb-1.5 uppercase tracking-wider">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="company"
                        required
                        value={form.company}
                        onChange={handleChange}
                        className="w-full border border-surface-300 rounded-sm px-4 py-2.5 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 bg-surface-50 transition-colors"
                        placeholder="ABC Manufacturing Pvt. Ltd."
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-ink-600 font-body mb-1.5 uppercase tracking-wider">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        className="w-full border border-surface-300 rounded-sm px-4 py-2.5 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 bg-surface-50 transition-colors"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-ink-600 font-body mb-1.5 uppercase tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full border border-surface-300 rounded-sm px-4 py-2.5 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 bg-surface-50 transition-colors"
                        placeholder="rajesh@abc.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-ink-600 font-body mb-1.5 uppercase tracking-wider">
                      Requirement Type *
                    </label>
                    <select
                      name="requirement"
                      required
                      value={form.requirement}
                      onChange={handleChange}
                      className="w-full border border-surface-300 rounded-sm px-4 py-2.5 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 bg-surface-50 transition-colors"
                    >
                      <option value="">Select a requirement</option>
                      {requirements.map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-ink-600 font-body mb-1.5 uppercase tracking-wider">
                      Describe Your Requirement
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      className="w-full border border-surface-300 rounded-sm px-4 py-2.5 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 bg-surface-50 transition-colors resize-none"
                      placeholder="E.g. We need a 15 kW screw compressor for our automotive parts plant in Chakan. Continuous operation, 8 bar, ambient ~42°C."
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center py-3.5 text-base">
                    <Send className="w-4 h-4" />
                    Send Enquiry
                  </button>

                  <p className="text-ink-300 text-xs font-body text-center">
                    Your information is confidential and will only be used to respond to your enquiry.
                  </p>
                </form>
              )}
            </div>

            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h3 className="font-display text-xl text-ink-800 mb-5">Contact Information</h3>
                <div className="space-y-4">
                  {[
                    {
                      icon: Phone,
                      label: "Phone",
                      value: "+91 97628 03964",
                      href: "tel:+919762803964",
                    },
                    {
                      icon: Mail,
                      label: "Email",
                      value: "vrpequipmentspvtltd@gmail.com",
                      href: "mailto:vrpequipmentspvtltd@gmail.com",
                    },
                    {
                      icon: MapPin,
                      label: "Address",
                      value: "Pune, Maharashtra — 411001",
                      href: null,
                    },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-9 h-9 bg-amber-50 border border-amber-100 rounded-sm flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-amber-600" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-ink-300 font-body uppercase tracking-wider mb-0.5">
                            {item.label}
                          </div>
                          {item.href ? (
                            <a href={item.href} className="text-ink-700 font-body text-sm hover:text-amber-600 transition-colors">
                              {item.value}
                            </a>
                          ) : (
                            <div className="text-ink-700 font-body text-sm">{item.value}</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Hours */}
              <div className="bg-white border border-surface-300 rounded-sm p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="w-4 h-4 text-amber-600" />
                  <h4 className="text-sm font-semibold text-ink-800 font-body">Business Hours</h4>
                </div>
                <div className="space-y-1.5 text-sm font-body text-ink-500">
                  <div className="flex justify-between">
                    <span>Monday – Friday</span>
                    <span className="text-ink-700">9:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="text-ink-700">9:00 AM – 2:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-ink-400">Closed</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-surface-200 text-xs font-body text-amber-600 font-medium">
                  Emergency breakdown service available 24/7
                </div>
              </div>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/919762803964?text=${encodeURIComponent("Hi, I'm interested in air compressors for my application. Please assist.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366] text-white px-5 py-3.5 rounded-sm hover:bg-[#20bd5a] transition-colors group"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 flex-shrink-0">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                </svg>
                <div>
                  <div className="font-semibold text-sm font-body">WhatsApp Us</div>
                  <div className="text-xs opacity-80 font-body">Quick response — usually within 30 mins</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
