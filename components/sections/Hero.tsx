"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black">
      
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover opacity-60"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        {/* Cinematic Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60 z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center text-center gap-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center gap-4"
        >
          <span className="text-primary text-[10px] md:text-xs uppercase tracking-[0.6em] font-bold">
            Private Estate Portfolio — 2026
          </span>
          <div className="w-12 h-px bg-primary/40" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-serif text-white leading-[0.9] tracking-tighter"
        >
          Legacy <br />
          <span className="italic text-primary font-light">Architected.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="max-w-2xl text-white/50 text-base md:text-xl font-light leading-relaxed tracking-wide"
        >
          Acquire the world&apos;s most prestigious off-market residences. Where absolute discretion meets unparalleled architectural excellence.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-6 mt-4 w-full sm:w-auto"
        >
          <Link href="/portfolio" className="w-full sm:w-auto">
            <Button size="lg" className="w-full h-16 rounded-none px-12 bg-primary text-black hover:bg-white transition-all duration-500 uppercase tracking-[0.3em] text-[10px] font-bold">
              Explore Collection
            </Button>
          </Link>
          <Link href="/inquiry" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full h-16 rounded-none px-12 border-white/20 text-white hover:bg-white hover:text-black transition-all duration-500 uppercase tracking-[0.3em] text-[10px] font-bold">
              Private Inquiry
            </Button>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Hint */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-20"
      >
        <span className="text-white/20 text-[9px] uppercase tracking-[0.5em] font-bold">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary/60 to-transparent" />
      </motion.div>

      {/* Decorative Corners */}
      <div className="absolute top-12 left-12 w-20 h-[1px] bg-white/5 z-20" />
      <div className="absolute top-12 left-12 w-[1px] h-20 bg-white/5 z-20" />
      <div className="absolute bottom-12 right-12 w-20 h-[1px] bg-white/5 z-20" />
      <div className="absolute bottom-12 right-12 w-[1px] h-20 bg-white/5 z-20" />

    </section>
  );
}
