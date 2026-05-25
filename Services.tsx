"use client";

import { motion } from "framer-motion";
import { Droplets, Home, Layers, TreePine, Building2, Shield } from "lucide-react";
import type { Variants } from "framer-motion";

const services = [
  {
    icon: Layers,
    title: "Driveway & Concrete",
    description:
      "Remove years of oil, tyre marks, and grime from concrete, pavers, and asphalt. Restore your driveway to a like-new finish.",
    highlight: "Most popular",
  },
  {
    icon: Home,
    title: "House Soft Washing",
    description:
      "Low-pressure house washing that safely removes mould, algae, dirt, and cobwebs without damaging paint or render.",
    highlight: null,
  },
  {
    icon: Droplets,
    title: "Roof Cleaning",
    description:
      "Extend the life of your roof and boost kerb appeal. We remove lichen, moss, and black streaks with targeted soft-wash treatments.",
    highlight: null,
  },
  {
    icon: TreePine,
    title: "Deck & Patio",
    description:
      "Bring timber, composite, and tile surfaces back to life. We clean away mould, mildew, and built-up grime safely.",
    highlight: null,
  },
  {
    icon: Building2,
    title: "Commercial Cleaning",
    description:
      "Carparks, retail facades, warehouses, and strata complexes. Professional results with minimal disruption to your business.",
    highlight: null,
  },
  {
    icon: Shield,
    title: "Fence & Retaining Walls",
    description:
      "Concrete, timber, and Colorbond fences cleaned thoroughly. We restore colour and remove stubborn staining.",
    highlight: null,
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function Services() {
  return (
    <section
      id="services"
      className="py-24 lg:py-32 bg-pb-bg"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-pb-cyan font-semibold text-sm tracking-widest uppercase mb-3">
            What We Clean
          </p>
          <h2 className="text-5xl md:text-6xl font-[700] text-pb-dark leading-tight font-[family-name:var(--font-display)]">
            Every Surface,<br />
            <span className="text-pb-cyan">Done Right</span>
          </h2>
          <p className="mt-5 text-pb-muted text-lg leading-relaxed">
            From residential driveways to commercial complexes, we have the
            equipment and expertise to handle any job across Sydney.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-pb-border rounded-2xl overflow-hidden"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="group bg-white p-8 hover:bg-pb-cyan/6 transition-colors duration-300 cursor-default"
              >
                <div className="flex items-start justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-pb-cyan/10 flex items-center justify-center group-hover:bg-pb-cyan/20 transition-colors duration-300">
                    <Icon
                      size={22}
                      className="text-pb-cyan"
                      strokeWidth={1.75}
                    />
                  </div>
                  {service.highlight && (
                    <span className="text-xs font-semibold bg-pb-cyan/10 text-pb-cyan px-2.5 py-1 rounded-full">
                      {service.highlight}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-[700] text-pb-dark mb-3 transition-colors duration-300 font-[family-name:var(--font-display)]">
                  {service.title}
                </h3>
                <p className="text-sm text-pb-muted leading-relaxed transition-colors duration-300">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
