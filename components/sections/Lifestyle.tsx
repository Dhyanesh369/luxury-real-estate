"use client";

import { motion } from "framer-motion";

export default function Lifestyle() {
  return (
    <section className="relative w-full min-h-screen bg-[#050505] flex items-center justify-center py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-30 scale-110"
        >
          <source src="/videos/lifestyle.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]" />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
            className="flex flex-col gap-10"
          >
            <span className="text-primary text-xs uppercase tracking-[0.5em] font-bold">The Experience</span>
            <h2 className="text-5xl md:text-8xl font-serif text-white leading-[0.9] tracking-tighter">
              A Life Without <br/> <span className="italic text-primary font-light">Compromise.</span>
            </h2>
            <p className="text-white/50 text-xl font-light leading-relaxed max-w-xl">
              We don't sell square footage. We curate a transformation of existence. Every residence is a sanctuary designed to elevate your daily ritual.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            viewport={{ once: true }}
            className="relative aspect-square lg:aspect-[4/5] overflow-hidden border border-white/10"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/videos/oceanfront villa.mp4" type="video/mp4" />
            </video>
            <div className="absolute bottom-12 left-12 right-12">
              <h3 className="text-3xl font-serif text-white mb-4">Wellness Sanctuaries</h3>
              <p className="text-white/60 text-sm font-light leading-relaxed">
                Bespoke hydrotherapy complexes and private meditation chambers integrated into every estate.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
