"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Philosophy() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66.6%"]);

  return (
    <section ref={containerRef} className="relative md:h-[300vh] bg-[#030303]">
      <div className="md:sticky top-0 md:h-screen flex items-center overflow-hidden">
        <motion.div 
          style={{ x: typeof window !== 'undefined' && window.innerWidth >= 768 ? x : 0 }} 
          className="flex flex-col md:flex-row md:w-[300vw] h-full items-center"
        >
          
          {/* SLIDE 1 */}
          <div className="w-screen h-[80vh] md:h-full flex flex-col items-center justify-center text-center px-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-primary text-[10px] uppercase tracking-[1em] font-bold mb-12"
            >
              The Manifesto
            </motion.div>
            <h2 className="text-5xl md:text-8xl lg:text-[10rem] font-serif text-white leading-[0.85] tracking-tighter max-w-6xl">
              Legacy is <br />
              <span className="italic text-primary font-light text-4xl md:text-8xl lg:text-[10rem]">Defined by Discretion.</span>
            </h2>
            <div className="mt-12 md:mt-20 w-px h-24 md:h-32 bg-gradient-to-b from-primary/60 to-transparent" />
          </div>

          {/* SLIDE 2 */}
          <div className="w-screen h-screen md:h-full flex flex-col items-center justify-center text-center px-12 md:px-48 border-t md:border-t-0 md:border-l border-white/5 bg-[#050505]">
            <div className="max-w-4xl space-y-8 md:space-y-12">
              <span className="text-primary text-[10px] uppercase tracking-[1em] font-bold">Absolute Integrity</span>
              <h2 className="text-4xl md:text-7xl font-serif text-white leading-tight">Architecture that speaks <br/><span className="italic font-light">without a word.</span></h2>
              <p className="text-white/40 text-base md:text-xl font-light leading-relaxed tracking-wide">
                We believe that true luxury is not defined by excess, but by intention. Every residence in our portfolio is a masterclass in spatial poetry—where light, materiality, and geometry converge to create an atmosphere of absolute serenity.
              </p>
            </div>
          </div>

          {/* SLIDE 3 */}
          <div className="w-screen h-screen md:h-full flex flex-col items-center justify-center text-center px-12 md:px-48 border-t md:border-t-0 md:border-l border-white/5 bg-[#030303]">
            <div className="max-w-4xl space-y-8 md:space-y-12">
              <span className="text-primary text-[10px] uppercase tracking-[1em] font-bold">Unrivaled Access</span>
              <h2 className="text-4xl md:text-7xl font-serif text-white leading-tight">The gatekeeper of <br/><span className="italic font-light">global excellence.</span></h2>
              <p className="text-white/40 text-base md:text-xl font-light leading-relaxed tracking-wide">
                For the discerning few, a home is more than a sanctuary; it is a legacy. Our private network ensures that the world&apos;s most prestigious properties move in absolute silence.
              </p>
              <div className="pt-8 md:pt-12">
                <div className="inline-flex items-center gap-4 text-primary text-[10px] uppercase tracking-[0.6em] font-bold">
                  Est. 2026 — Monaco District
                </div>
              </div>
            </div>
          </div>

        </motion.div>
      </div>

      {/* Progress Indicator - Hidden on Mobile */}
      <div className="hidden md:block absolute bottom-12 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-white/5 z-20">
        <motion.div 
          style={{ scaleX: scrollYProgress }} 
          className="h-full bg-primary origin-left"
        />
      </div>
    </section>
  );
}
