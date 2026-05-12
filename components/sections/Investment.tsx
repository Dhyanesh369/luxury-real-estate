"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const advantages = [
  {
    num: "01",
    title: "Unrivaled Appreciation Potential",
    desc: "Strategically acquired prime properties consistently outpace traditional markets, securing generational wealth.",
  },
  {
    num: "02",
    title: "Restricted Premium Inventory",
    desc: "Scarcity drives value. Our portfolio features irreplaceable assets with strictly limited availability, ensuring long-term demand.",
  },
  {
    num: "03",
    title: "High-Yield Rental Demand",
    desc: "For the investment-minded, our curated properties command premium global rental rates from elite corporate and diplomatic tenants.",
  },
];

export default function Investment() {
  return (
    <section className="relative flex flex-col items-center justify-center bg-secondary px-6 py-32 sm:px-12 border-t border-white/5">
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left: Sticky Content */}
        <div className="relative h-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:sticky lg:top-48 flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 border-b border-primary/30 pb-2 text-xs font-medium uppercase tracking-[0.2em] text-primary self-start">
              Strategic Acquisitions
            </div>
            
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-foreground leading-[1.1]">
              Wealth Preservation Through <br />
              <span className="text-primary italic font-light">Prime Assets.</span>
            </h2>
            
            <p className="text-base sm:text-lg text-muted-foreground font-light leading-relaxed max-w-lg">
              Luxury real estate remains the ultimate hedge against volatility. Acquire tangible, appreciating assets in the world’s most resilient micro-markets with the guidance of our elite advisory.
            </p>

            <Button variant="outline" className="w-fit mt-4">
              Request Investment Prospectus
            </Button>
          </motion.div>
        </div>

        {/* Right: Scrolling Blocks */}
        <div className="flex flex-col gap-8">
          {advantages.map((adv, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: idx * 0.15, ease: "easeOut" }}
              className="flex flex-col gap-6 p-10 rounded-2xl bg-card border border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.2)] group hover:border-primary/30 transition-colors duration-500"
            >
              <span className="text-sm font-mono text-primary/60">{adv.num}</span>
              <h3 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors">
                {adv.title}
              </h3>
              <p className="text-base text-muted-foreground font-light leading-relaxed">
                {adv.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
