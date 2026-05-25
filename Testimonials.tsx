"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "James T.",
    location: "Mosman, NSW",
    rating: 5,
    text: "Booked PowerBlast for our driveway and pool surrounds. The results were absolutely incredible — looked brand new. Professional, punctual, and great price. Will 100% use again.",
    service: "Driveway & Pool Area",
  },
  {
    name: "Sarah M.",
    location: "Parramatta, NSW",
    rating: 5,
    text: "They soft-washed our entire house and it looks like we've just had it repainted. Mould and algae that had been building up for years was gone. Couldn't be happier.",
    service: "House Soft Wash",
  },
  {
    name: "Daniel K.",
    location: "Cronulla, NSW",
    rating: 5,
    text: "Our roof was covered in black streaks and lichen. After PowerBlast's treatment it looks completely different. Noticed the kerb appeal improvement straight away. Highly recommend.",
    service: "Roof Cleaning",
  },
  {
    name: "Lisa R.",
    location: "Manly, NSW",
    rating: 5,
    text: "Used them for our commercial carpark. Very efficient, worked early morning to avoid disruptions, and left the place immaculate. Great communication throughout.",
    service: "Commercial Carpark",
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-24 lg:py-32 bg-pb-bg overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16"
        >
          <div>
            <p className="text-pb-cyan font-semibold text-sm tracking-widest uppercase mb-3">
              Customer Reviews
            </p>
            <h2 className="text-5xl md:text-6xl font-[700] text-pb-dark leading-tight font-[family-name:var(--font-display)]">
              What Sydney<br />
              <span className="text-pb-cyan">Is Saying</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className="text-amber-400 fill-amber-400"
                />
              ))}
            </div>
            <span className="text-pb-dark font-semibold">4.9</span>
            <span className="text-pb-muted text-sm">/ 5 across 200+ reviews</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((review, index) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="bg-white rounded-2xl p-8 border border-pb-border hover:border-pb-cyan/30 hover:shadow-sm transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={15}
                      className="text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
                <Quote size={20} className="text-pb-cyan/30" />
              </div>
              <p className="text-pb-dark/80 leading-relaxed mb-6 text-[15px]">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between pt-5 border-t border-pb-border">
                <div>
                  <p className="font-semibold text-pb-dark text-sm">{review.name}</p>
                  <p className="text-pb-muted text-xs mt-0.5">{review.location}</p>
                </div>
                <span className="text-xs bg-pb-cyan/8 text-pb-cyan px-3 py-1 rounded-full border border-pb-cyan/15 font-medium">
                  {review.service}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
