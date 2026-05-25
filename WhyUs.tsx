"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Clock, Leaf, MapPin, Star, ThumbsUp } from "lucide-react";

const reasons = [
  {
    icon: BadgeCheck,
    title: "Fully Licensed & Insured",
    description:
      "Complete peace of mind. We carry full public liability insurance on every job, no exceptions.",
  },
  {
    icon: Clock,
    title: "Same-Day Free Quotes",
    description:
      "No waiting around. Request a quote and we'll get back to you within hours with a transparent, no-obligation price.",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Products",
    description:
      "Biodegradable, plant-based cleaning solutions that are safe for your family, pets, and Sydney's environment.",
  },
  {
    icon: MapPin,
    title: "Sydney-Wide Coverage",
    description:
      "From the Northern Beaches to the Hills District, Eastern Suburbs to Western Sydney — we come to you.",
  },
  {
    icon: Star,
    title: "5-Star Rated Service",
    description:
      "Hundreds of verified five-star reviews from homeowners and businesses across the greater Sydney area.",
  },
  {
    icon: ThumbsUp,
    title: "Satisfaction Guarantee",
    description:
      "Not happy? We'll return and make it right — no hassle, no arguments. That's the PowerBlast promise.",
  },
];

export function WhyUs() {
  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-32"
          >
            <p className="text-pb-cyan font-semibold text-sm tracking-widest uppercase mb-4">
              Why PowerBlast
            </p>
            <h2 className="text-5xl md:text-6xl font-[700] text-pb-dark leading-tight mb-6 font-[family-name:var(--font-display)]">
              The Standard<br />
              Others Aspire To
            </h2>
            <p className="text-pb-muted text-lg leading-relaxed mb-10">
              We're not the cheapest — we're the best. Every job is approached
              with professional-grade equipment, the right chemicals for the
              surface, and genuine care for your property.
            </p>
            <div className="flex items-center gap-6">
              <div>
                <p className="text-4xl font-[700] text-pb-cyan font-[family-name:var(--font-display)]">500+</p>
                <p className="text-sm text-pb-muted mt-1">Jobs completed</p>
              </div>
              <div className="w-px h-12 bg-pb-border" />
              <div>
                <p className="text-4xl font-[700] text-pb-cyan font-[family-name:var(--font-display)]">4.9★</p>
                <p className="text-sm text-pb-muted mt-1">Average rating</p>
              </div>
              <div className="w-px h-12 bg-pb-border" />
              <div>
                <p className="text-4xl font-[700] text-pb-cyan font-[family-name:var(--font-display)]">8yr</p>
                <p className="text-sm text-pb-muted mt-1">Experience</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: index * 0.07, ease: "easeOut" }}
                  className="bg-pb-bg border border-pb-border rounded-2xl p-6 hover:bg-pb-cyan/5 hover:border-pb-cyan/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-pb-cyan/10 flex items-center justify-center mb-4 group-hover:bg-pb-cyan/20 transition-colors duration-300">
                    <Icon size={20} className="text-pb-cyan" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-base font-[600] text-pb-dark mb-2 font-[family-name:var(--font-display)] tracking-wide">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-pb-muted leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
