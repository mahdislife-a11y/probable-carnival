"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, CheckCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

type FormState = "idle" | "submitting" | "success";

export function Contact() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    suburb: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    await new Promise((r) => setTimeout(r, 1200));
    setFormState("success");
  };

  const inputClass =
    "w-full bg-white border border-pb-border rounded-xl px-4 py-3 text-pb-dark placeholder:text-pb-muted/50 text-sm focus:outline-none focus:border-pb-cyan focus:ring-1 focus:ring-pb-cyan/20 transition-all duration-200";

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 bg-pb-bg"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-pb-cyan font-semibold text-sm tracking-widest uppercase mb-4">
              Get In Touch
            </p>
            <h2 className="text-5xl md:text-6xl font-[700] text-pb-dark leading-tight mb-6 font-[family-name:var(--font-display)]">
              Ready for a<br />
              <span className="text-pb-cyan">Free Quote?</span>
            </h2>
            <p className="text-pb-muted text-lg leading-relaxed mb-10">
              Tell us about your property and what needs cleaning. We'll get
              back to you within a few hours with a clear, no-obligation price.
            </p>

            <div className="space-y-5">
              <a
                href="tel:0412345678"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-pb-cyan/10 flex items-center justify-center group-hover:bg-pb-cyan/20 transition-colors duration-200">
                  <Phone size={20} className="text-pb-cyan" />
                </div>
                <div>
                  <p className="text-pb-dark font-semibold text-sm">Call us directly</p>
                  <p className="text-pb-cyan mt-0.5">0412 345 678</p>
                </div>
              </a>
              <a
                href="mailto:info@powerblastcleaning.com.au"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-pb-cyan/10 flex items-center justify-center group-hover:bg-pb-cyan/20 transition-colors duration-200">
                  <Mail size={20} className="text-pb-cyan" />
                </div>
                <div>
                  <p className="text-pb-dark font-semibold text-sm">Email us</p>
                  <p className="text-pb-cyan mt-0.5">info@powerblastcleaning.com.au</p>
                </div>
              </a>
            </div>

            <div className="mt-12 pt-10 border-t border-pb-border">
              <p className="text-pb-muted/60 text-sm mb-4">Trusted by homeowners across</p>
              <div className="flex flex-wrap gap-2">
                {["Mosman", "Cronulla", "Manly", "Parramatta", "Bondi", "Hills District"].map(
                  (suburb) => (
                    <span
                      key={suburb}
                      className="text-xs text-pb-dark/60 bg-white border border-pb-border px-3 py-1.5 rounded-full"
                    >
                      {suburb}
                    </span>
                  ),
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {formState === "success" ? (
              <div className="bg-white border border-pb-border rounded-2xl p-12 flex flex-col items-center text-center h-full justify-center shadow-sm">
                <div className="w-16 h-16 rounded-full bg-pb-cyan/10 flex items-center justify-center mb-6">
                  <CheckCircle size={32} className="text-pb-cyan" />
                </div>
                <h3 className="text-2xl font-[700] text-pb-dark mb-3 font-[family-name:var(--font-display)]">
                  Quote Request Sent!
                </h3>
                <p className="text-pb-muted leading-relaxed">
                  Thanks for reaching out. We'll review your details and get
                  back to you within a few hours with a quote.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white border border-pb-border rounded-2xl p-8 space-y-5 shadow-sm"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-pb-dark/70 mb-2">
                      Full Name <span className="text-pb-cyan">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Smith"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-pb-dark/70 mb-2">
                      Phone <span className="text-pb-cyan">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="0400 000 000"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-pb-dark/70 mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-pb-dark/70 mb-2">
                      Service Required <span className="text-pb-cyan">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className={inputClass + " appearance-none"}
                    >
                      <option value="">Select service...</option>
                      <option value="driveway">Driveway & Concrete</option>
                      <option value="house">House Soft Wash</option>
                      <option value="roof">Roof Cleaning</option>
                      <option value="deck">Deck & Patio</option>
                      <option value="commercial">Commercial</option>
                      <option value="fence">Fence & Walls</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="suburb" className="block text-sm font-medium text-pb-dark/70 mb-2">
                      Your Suburb <span className="text-pb-cyan">*</span>
                    </label>
                    <input
                      id="suburb"
                      name="suburb"
                      type="text"
                      required
                      value={formData.suburb}
                      onChange={handleChange}
                      placeholder="e.g. Mosman"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-pb-dark/70 mb-2">
                    Tell Us More
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe what needs cleaning, approximate size, any photos you can share..."
                    className={inputClass + " resize-none"}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={formState === "submitting"}
                  className="w-full rounded-xl font-semibold tracking-wide"
                >
                  {formState === "submitting" ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send size={16} />
                      Request Free Quote
                    </span>
                  )}
                </Button>

                <p className="text-center text-xs text-pb-muted">
                  We respond within a few hours during business hours.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
