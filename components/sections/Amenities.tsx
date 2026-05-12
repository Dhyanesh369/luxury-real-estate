"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Amenities() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center bg-secondary px-6 py-32 sm:px-12">
      <div className="w-full max-w-7xl flex flex-col items-center gap-16">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="text-center flex flex-col items-center gap-6 max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 border-b border-primary/30 pb-2 text-xs font-medium uppercase tracking-[0.2em] text-primary">
            Curated Experiences
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-foreground leading-[1.1]">
            A life without <span className="italic font-light text-primary">compromise.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 w-full items-center">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="lg:col-span-7 relative aspect-[16/9] lg:aspect-[4/3] w-full overflow-hidden"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover"
              poster="/images/amenity.png"
            >
              <source src="/videos/lifestyle.mp4" type="video/mp4" />
            </video>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 flex flex-col gap-12 lg:pl-12"
          >
            {[
              {
                title: "Bespoke Wellness",
                desc: "Private spa facilities, marble-clad hydrotherapy pools, and panoramic sanctuaries designed for ultimate rejuvenation."
              },
              {
                title: "Unrivaled Privacy",
                desc: "Secure, discrete access and acoustically isolated living spaces ensure your peace of mind is never disturbed."
              },
              {
                title: "Curated Concierge",
                desc: "White-glove lifestyle management available 24/7, anticipating your needs before they arise."
              }
            ].map((feature, idx) => (
              <div key={idx} className="flex flex-col gap-3 group border-b border-white/5 pb-8">
                <span className="text-xs font-mono text-primary/60">0{idx + 1}</span>
                <h3 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground font-light text-sm leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
