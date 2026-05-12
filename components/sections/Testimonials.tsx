"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "Aethelgard operates with a level of discretion that is simply unmatched in the European market. They didn't just find us a home; they secured a legacy.",
    author: "H.E. Sheikh Al-Maktoum",
    position: "Private Family Office"
  },
  {
    quote: "Their architectural intelligence is profound. They understood the soul of the villa before we even stepped inside. A masterclass in advisory.",
    author: "Elena Rossi",
    position: "Founder, Rossi Curation"
  },
  {
    quote: "In the ultra-high-net-worth space, trust is the only currency. Aethelgard is the gold standard of that trust.",
    author: "Sir Richard Hamilton",
    position: "Hamilton Holding Group"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="relative py-64 px-6 bg-[#030303] overflow-hidden border-y border-white/5">
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.02] pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-primary rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center gap-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-12 h-px bg-primary/40" />
            <span className="text-primary text-[10px] uppercase tracking-[0.8em] font-bold">The Veracity</span>
          </motion.div>

          <div className="relative w-full min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20, filter: "blur(10px)" }}
                animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, x: -20, filter: "blur(10px)" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-12"
              >
                <Quote className="w-12 h-12 text-primary/20 mx-auto" />
                <p className="text-3xl md:text-5xl font-serif text-white leading-tight tracking-tight italic">
                  &quot;{testimonials[current].quote}&quot;
                </p>
                <div className="space-y-2">
                  <h4 className="text-white text-sm uppercase tracking-widest font-bold">
                    {testimonials[current].author}
                  </h4>
                  <p className="text-primary/60 text-[10px] uppercase tracking-[0.3em] font-medium">
                    {testimonials[current].position}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center gap-12 mt-12">
            <button 
              onClick={prev}
              className="group w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white/20 hover:text-primary hover:border-primary/40 transition-all duration-500"
            >
              <ChevronLeft className="w-6 h-6 transition-transform group-hover:-translate-x-1" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <div 
                  key={i} 
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${current === i ? 'bg-primary w-8' : 'bg-white/10'}`} 
                />
              ))}
            </div>
            <button 
              onClick={next}
              className="group w-16 h-16 rounded-full border border-white/10 flex items-center justify-center text-white/20 hover:text-primary hover:border-primary/40 transition-all duration-500"
            >
              <ChevronRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
