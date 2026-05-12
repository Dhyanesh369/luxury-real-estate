"use client";

import { motion } from "framer-motion";
import TextReveal from "@/components/animations/TextReveal";
import Magnetic from "@/components/animations/Magnetic";

const metrics = [
  {
    value: "$2.4B+",
    label: "Private Assets Transacted",
    desc: "A legacy of high-value off-market acquisitions."
  },
  {
    value: "250+",
    label: "UHNW Families Served",
    desc: "Trusted by the world's most discerning individuals."
  },
  {
    value: "12",
    label: "Primary Global Markets",
    desc: "From the French Riviera to the Swiss Alps."
  },
  {
    value: "0.1%",
    label: "Portfolio Acceptance",
    desc: "We only represent the absolute pinnacle of architecture."
  },
];

export default function TrustMetrics() {
  return (
    <section className="relative w-full bg-[#050505] py-48 px-6 border-b border-white/5">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-10 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-700 overflow-hidden"
            >
              <div className="relative z-10 space-y-8">
                <div className="flex flex-col gap-2">
                  <span className="text-primary text-[9px] uppercase tracking-[0.4em] font-bold">Statistic 0{idx + 1}</span>
                  <h3 className="text-5xl md:text-6xl font-serif text-white tracking-tighter group-hover:text-primary transition-colors duration-700">
                    {metric.value}
                  </h3>
                </div>
                <div className="space-y-3">
                  <h4 className="text-white text-xs uppercase tracking-widest font-bold">{metric.label}</h4>
                  <p className="text-white/30 text-xs leading-relaxed font-light">{metric.desc}</p>
                </div>
                <div className="w-8 h-px bg-primary/20 group-hover:w-full transition-all duration-700" />
              </div>
              
              {/* Decorative Glow */}
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-primary/5 blur-[80px] rounded-full group-hover:bg-primary/10 transition-all duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
