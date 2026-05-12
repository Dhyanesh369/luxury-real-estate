"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import TextReveal from "@/components/animations/TextReveal";
import Image from "next/image";
import { ArrowRight, Shield, Globe, Award, Sparkles, Zap, Eye, Compass } from "lucide-react";
import React, { useRef } from "react";

// --- COMPONENTS ---

function InteractivePillar({ title, desc, icon: Icon, index }: { title: string, desc: string, icon: any, index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="relative group h-[400px] w-full"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/5 to-transparent rounded-3xl border border-white/10 backdrop-blur-xl transition-all duration-700 group-hover:border-primary/50 group-hover:shadow-[0_0_50px_-12px_rgba(212,175,55,0.3)]" />
      
      <div className="relative h-full p-12 flex flex-col justify-between z-10" style={{ transform: "translateZ(50px)" }}>
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-all duration-500">
          <Icon className="w-8 h-8" />
        </div>
        <div className="space-y-4">
          <h3 className="text-3xl font-serif text-white tracking-tight">{title}</h3>
          <p className="text-white/40 text-sm leading-relaxed font-light group-hover:text-white/70 transition-colors">
            {desc}
          </p>
        </div>
      </div>

      {/* Background Icon Watermark */}
      <Icon className="absolute -bottom-10 -right-10 w-64 h-64 text-white/[0.02] -rotate-12 group-hover:text-primary/[0.03] transition-all duration-1000" />
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <main className="bg-[#050505] min-h-screen selection:bg-primary selection:text-black">
      <Navbar />
      
      {/* Hero Section with Mesh Gradient */}
      <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Animated Mesh Gradients */}
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-blue-500/5 rounded-full blur-[120px]" />
          
          <Image 
            src="/images/interior.png" 
            alt="Philosophy Hero" 
            fill 
            className="object-cover opacity-20 mix-blend-overlay"
          />
        </div>
        
        <div className="relative z-10 text-center space-y-12 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-4"
          >
            <div className="w-12 h-px bg-primary/50" />
            <span className="text-primary text-[10px] md:text-xs uppercase tracking-[1em] font-bold">
              The Manifesto
            </span>
            <div className="w-12 h-px bg-primary/50" />
          </motion.div>
          
          <h1 className="text-7xl md:text-9xl lg:text-[12rem] font-serif text-white tracking-tighter leading-[0.8] mix-blend-difference">
            Beyond <br />
            <span className="italic text-primary font-light">The Horizon.</span>
          </h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex justify-center pt-12"
          >
            <div className="animate-bounce p-4 rounded-full border border-white/10 text-white/20">
              <Compass className="w-6 h-6" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Colorful Narrative Section */}
      <section className="py-64 px-6 relative overflow-hidden">
        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="space-y-12">
              <motion.div 
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                className="w-32 h-2 bg-gradient-to-r from-primary to-transparent origin-left"
              />
              <TextReveal className="text-5xl md:text-7xl font-serif text-white leading-tight tracking-tight">
                We design spaces that breathe, speak, and endure.
              </TextReveal>
            </div>
            
            <div className="relative p-1 rounded-3xl bg-gradient-to-br from-primary/20 via-white/5 to-transparent">
              <div className="bg-black/90 p-12 rounded-[calc(1.5rem-1px)] space-y-8">
                <p className="text-white/60 text-2xl font-light leading-relaxed italic">
                  &quot;Luxury is not a price point. It is a level of intention that transcends the immediate.&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/20" />
                  <div>
                    <span className="block text-white font-serif">Aethelgard Founders</span>
                    <span className="text-[10px] text-primary uppercase tracking-widest font-bold">Est. 2026</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Colorful Pillars */}
      <section className="py-48 px-6 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-24">
            <div className="space-y-4">
              <span className="text-primary text-[10px] uppercase tracking-[0.5em] font-bold">The Three Pillars</span>
              <h2 className="text-5xl md:text-7xl font-serif text-white leading-none">Core <span className="italic text-primary">Foundations.</span></h2>
            </div>
            <p className="max-w-xs text-white/30 text-sm tracking-widest leading-relaxed">
              Our methodology is built on a decade of discreet global architectural advisory.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <InteractivePillar 
              title="Discretion" 
              desc="Absolute privacy for the world's most significant acquisitions." 
              icon={Eye} 
              index={0} 
            />
            <InteractivePillar 
              title="Curation" 
              desc="We vet every property for its architectural and historical soul." 
              icon={Sparkles} 
              index={1} 
            />
            <InteractivePillar 
              title="Heritage" 
              desc="Building legacies that endure across generations." 
              icon={Zap} 
              index={2} 
            />
          </div>
        </div>
      </section>

      {/* Colorful CTA Section */}
      <section className="py-64 px-6 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="relative p-24 rounded-[4rem] overflow-hidden group">
            {/* Background Colorful Mesh */}
            <div className="absolute inset-0 bg-primary/5 transition-colors duration-700 group-hover:bg-primary/10" />
            <div className="absolute top-0 right-0 w-[60%] h-[60%] bg-blue-500/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-[60%] h-[60%] bg-primary/10 rounded-full blur-[100px]" />
            
            <div className="relative z-10 text-center space-y-12">
              <h2 className="text-5xl md:text-8xl font-serif text-white leading-tight">
                Ready to find <br />
                <span className="italic text-primary">your masterpiece?</span>
              </h2>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-6 bg-white text-black h-20 px-16 rounded-full uppercase tracking-[0.4em] text-[11px] font-bold hover:bg-primary transition-all duration-500 shadow-[0_0_40px_-12px_rgba(255,255,255,0.3)] hover:shadow-primary/40"
              >
                Inquire Privately
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
