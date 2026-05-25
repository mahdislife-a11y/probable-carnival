"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const areas = [
  "Sydney CBD",
  "Inner West",
  "Eastern Suburbs",
  "Northern Beaches",
  "North Shore",
  "Lower North Shore",
  "Western Sydney",
  "Parramatta",
  "Hills District",
  "South Sydney",
  "Sutherland Shire",
  "St George",
  "Cronulla",
  "Manly",
  "Mosman",
  "Bondi",
  "Newtown",
  "Marrickville",
  "Penrith",
  "Blacktown",
  "Liverpool",
  "Campbelltown",
  "Macquarie Park",
  "Ryde",
];

export function ServiceAreas() {
  return (
    <section
      id="areas"
      className="py-24 lg:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-pb-cyan font-semibold text-sm tracking-widest uppercase mb-3">
              Service Areas
            </p>
            <h2 className="text-5xl md:text-6xl font-[700] text-pb-dark leading-tight mb-6 font-[family-name:var(--font-display)]">
              We Cover All<br />
              <span className="text-pb-cyan">of Sydney</span>
            </h2>
            <p className="text-pb-muted text-lg leading-relaxed mb-8">
              Based in Sydney, we service the greater metropolitan area — from
              the Northern Beaches down to Cronulla, and from the Eastern
              Suburbs out to Western Sydney.
            </p>
            <div className="flex items-center gap-3 text-sm text-pb-muted">
              <MapPin size={16} className="text-pb-cyan" />
              <span>
                Not sure if we cover your area?{" "}
                <a href="#contact" className="text-pb-cyan hover:underline font-medium">
                  Ask us — we'll let you know.
                </a>
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex flex-wrap gap-2">
              {areas.map((area, index) => (
                <motion.span
                  key={area}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.025 }}
                  className="inline-flex items-center gap-1.5 bg-pb-bg border border-pb-border text-pb-dark/70 text-sm px-3.5 py-2 rounded-full hover:border-pb-cyan/40 hover:text-pb-cyan hover:bg-pb-cyan/5 transition-all duration-200 cursor-default"
                >
                  <span className="w-1 h-1 rounded-full bg-pb-cyan/50" />
                  {area}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
