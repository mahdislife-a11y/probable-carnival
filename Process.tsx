"use client";

import { motion } from "framer-motion";
import { ClipboardList, CalendarCheck, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Request Your Quote",
    description:
      "Fill in the form, send us a photo, or give us a call. We'll provide a clear, itemised quote — no hidden fees, no surprises.",
  },
  {
    number: "02",
    icon: CalendarCheck,
    title: "We Schedule & Arrive",
    description:
      "Choose a time that suits you. Our team arrives on time with professional-grade equipment, ready to work.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Enjoy the Results",
    description:
      "Stand back and admire the transformation. We clean up after ourselves and guarantee you'll love the result.",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="py-24 lg:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <p className="text-pb-cyan font-semibold text-sm tracking-widest uppercase mb-3">
            How It Works
          </p>
          <h2 className="text-5xl md:text-6xl font-[700] text-pb-dark leading-tight font-[family-name:var(--font-display)]">
            Three Steps to a<br />
            <span className="text-pb-cyan">Spotless Property</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute top-16 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-px bg-gradient-to-r from-transparent via-pb-border to-transparent" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: index * 0.12, ease: "easeOut" }}
                  className="relative flex flex-col items-center text-center lg:items-start lg:text-left"
                >
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-pb-dark flex items-center justify-center shadow-lg">
                      <Icon size={28} className="text-pb-cyan" strokeWidth={1.5} />
                    </div>
                    <span className="absolute -top-3 -right-3 text-xs font-[800] text-pb-cyan/30 font-[family-name:var(--font-display)] select-none">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="text-2xl font-[700] text-pb-dark mb-3 font-[family-name:var(--font-display)]">
                    {step.title}
                  </h3>
                  <p className="text-pb-muted leading-relaxed text-sm max-w-xs">
                    {step.description}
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
