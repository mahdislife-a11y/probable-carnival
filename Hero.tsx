"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";
import Image from "next/image";

import { BackgroundPaths } from "@/components/ui/background-paths";
import { Button } from "@/components/ui/button";

const trustPoints = [
  "Fully Insured",
  "Same-Day Quotes",
  "Sydney-Wide",
];

export function Hero() {
  return (
    <BackgroundPaths>
      <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-16 pb-24">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">

          {/* Logo — main attraction */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="-mb-4"
          >
            <Image
              src="/logo-light.png"
              alt="PowerBlast Pressure Cleaning"
              width={800}
              height={260}
              className="w-[340px] sm:w-[540px] md:w-[720px] h-auto"
              priority
            />
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
            className="w-12 h-px bg-pb-cyan mb-4 origin-center"
          />

          {/* Headline — smaller, supporting role */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-3xl sm:text-4xl md:text-5xl font-[700] text-pb-dark tracking-tight font-[family-name:var(--font-display)] mb-4"
          >
            Sydney's Premier Pressure Cleaning Service
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="text-lg sm:text-xl text-pb-muted max-w-xl mx-auto mb-10 leading-relaxed"
          >
            Professional pressure washing for homes and businesses across Sydney.
            Driveways, roofs, decks, and more — restored to pristine condition, guaranteed.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
          >
            <Button size="lg" asChild className="rounded-full font-semibold tracking-wide">
              <a href="#contact">
                Get Free Quote
                <ArrowRight size={18} className="ml-2" />
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="rounded-full font-semibold tracking-wide"
            >
              <a href="tel:0412345678" className="flex items-center gap-2">
                <Phone size={16} />
                Call Now
              </a>
            </Button>
          </motion.div>

          {/* Trust points */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.05 }}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            {trustPoints.map((point) => (
              <div key={point} className="flex items-center gap-2 text-sm text-pb-muted">
                <CheckCircle size={14} className="text-pb-cyan shrink-0" />
                <span>{point}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Award badge — bottom-right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-8 right-6 sm:right-10 flex flex-col items-center gap-1.5"
          title="Local Business Awards 2022"
        >
          <Image
            src="/award.png"
            alt="Local Business Awards 2022"
            width={80}
            height={80}
            className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-sm"
          />
          <span className="text-[10px] text-pb-muted/60 tracking-wide font-medium text-center leading-tight">
            Award Winner
          </span>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-pb-muted/60 tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-pb-cyan/40 to-transparent"
          />
        </motion.div>
      </section>
    </BackgroundPaths>
  );
}
