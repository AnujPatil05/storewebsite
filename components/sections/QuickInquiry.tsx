"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

const requirementOptions = [
  "New compressor purchase",
  "System replacement / upgrade",
  "Service & breakdown support",
  "AMC enquiry",
  "Technical advice",
];

export default function QuickInquiry() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", requirement: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section-padding bg-surface-200 border-y border-surface-300">
      <div className="container-xl">
        <div className="max-w-2xl mx-auto text-center">
          <div className="section-label mb-3">Quick Enquiry</div>
          <h2 className="font-display text-display-sm text-ink-800 mb-3">
            Get a Quote in Under 2 Minutes
          </h2>
          <p className="text-ink-500 font-body mb-8">
            Leave your details. An application engineer — not a sales rep — will call you back within 2 hours during business hours.
          </p>

          {submitted ? (
            <div className="bg-white border border-surface-300 rounded-sm p-8 flex flex-col items-center gap-3">
              <CheckCircle2 className="w-10 h-10 text-amber-500" />
              <div className="font-display text-xl text-ink-800">We&apos;ll Call You Shortly</div>
              <p className="text-ink-400 font-body text-sm">
                Expect a call from our engineering team within 2 business hours.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white border border-surface-300 rounded-sm p-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  className="border border-surface-300 rounded-sm px-4 py-3 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 bg-surface-50"
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={handleChange}
                  className="border border-surface-300 rounded-sm px-4 py-3 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 bg-surface-50"
                />
                <select
                  name="requirement"
                  required
                  value={form.requirement}
                  onChange={handleChange}
                  className="border border-surface-300 rounded-sm px-4 py-3 text-sm font-body text-ink-800 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 bg-surface-50"
                >
                  <option value="">What do you need?</option>
                  {requirementOptions.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </div>
              <button type="submit" className="btn-primary w-full justify-center py-3">
                <Send className="w-4 h-4" />
                Send Enquiry — We&apos;ll Call Back
              </button>
              <p className="text-ink-300 text-xs mt-2.5 font-body">
                No spam. No marketing emails. Just a callback from our team.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
