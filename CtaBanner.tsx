"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="py-16 bg-pb-cyan">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="text-3xl md:text-4xl font-[700] text-white font-[family-name:var(--font-display)] leading-tight">
              Ready to transform your property?
            </h3>
            <p className="text-white/75 mt-2">
              Get a free quote today — no obligation, no pressure.
            </p>
          </div>
          <Button
            variant="dark"
            size="lg"
            asChild
            className="rounded-full shrink-0 font-semibold tracking-wide whitespace-nowrap"
          >
            <a href="#contact">
              Get Free Quote
              <ArrowRight size={18} className="ml-2" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
