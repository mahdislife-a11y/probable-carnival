"use client";

import { motion } from "framer-motion";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";

const jobs = [
  {
    label: "Brick Pathway — Residential",
    before: "/jobs/before-1.webp",
    after: "/jobs/after-1.webp",
    alt: "brick pathway cleaning",
  },
  {
    label: "Entry Steps & Pavers — Residential",
    before: "/jobs/before-2.webp",
    after: "/jobs/after-2.webp",
    alt: "entry steps cleaning",
  },
  {
    label: "Patterned Concrete Driveway — Residential",
    before: "/jobs/before-3.webp",
    after: "/jobs/after-3.webp",
    alt: "concrete driveway cleaning",
  },
];

export function OurWork() {
  return (
    <section id="our-work" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
        >
          <div>
            <p className="text-pb-cyan font-semibold text-sm tracking-widest uppercase mb-3">
              Real Results
            </p>
            <h2 className="text-5xl md:text-6xl font-[700] text-pb-dark leading-tight font-[family-name:var(--font-display)]">
              Our Work
            </h2>
          </div>
          <p className="text-pb-muted text-sm max-w-xs sm:text-right leading-relaxed">
            Drag the handle on each photo to reveal the full transformation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job, index) => (
            <motion.div
              key={job.label}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
            >
              <BeforeAfterSlider
                before={job.before}
                after={job.after}
                label={job.label}
                alt={job.alt}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
