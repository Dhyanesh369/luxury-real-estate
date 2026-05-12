"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Maximize2, MapPin, Layers } from "lucide-react";
import { useRef } from "react";

const properties = [
  {
    id: "oceanfront",
    name: "Oceanfront Sky Villa",
    location: "Malibu, California",
    img: "/images/exterior.png",
    price: "$28,500,000",
    stats: { beds: 6, baths: 8, sqft: "12,400" },
    desc: "A vertical masterclass in luxury living. Double-height glass walls and a private cantilevered infinity pool overlooking the Pacific.",
  },
  {
    id: "penthouse",
    name: "Metropolitan Penthouse",
    location: "New York City, NY",
    img: "/images/interior.png",
    price: "$42,000,000",
    stats: { beds: 5, baths: 7, sqft: "9,800" },
    desc: "Absolute silence above the city. Museum-quality finishes and curated art walls. A frictionless acquisition from start to finish.",
  },
  {
    id: "estate",
    name: "Private Estate Residence",
    location: "Gstaad, Switzerland",
    img: "/images/amenity.png",
    price: "$18,000,000",
    stats: { beds: 8, baths: 10, sqft: "15,200" },
    desc: "Seclusion without compromise. Lush grounds blending modern brutalist architecture with warm architectural lighting.",
  },
];

function PropertyCard({ prop, idx }: { prop: any; idx: number }) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <motion.div 
      ref={container}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, margin: "-100px" }}
      className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
    >
      {/* Image Column */}
        <Link href={`/portfolio/${prop.id}`} className="w-full lg:w-3/5 group cursor-none overflow-hidden relative aspect-[16/10] bg-[#0a0a0a]">
          <motion.div style={{ y }} className="absolute inset-0 scale-110">
            <Image 
              src={prop.img} 
              alt={prop.name} 
              fill 
              className="object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60 group-hover:opacity-100"
            />
            {/* Scanning Line Micro-interaction */}
            <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 animate-scan" />
            </div>
          </motion.div>
          
          {/* Overlay Info (appears on hover) */}
          <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-black/40 backdrop-blur-sm">
            <div className="flex gap-8 text-white">
              <div className="flex flex-col items-center gap-1">
                <span className="text-xl font-serif">{prop.stats.beds}</span>
                <span className="text-[8px] uppercase tracking-widest text-white/50">Beds</span>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div className="flex flex-col items-center gap-1">
                <span className="text-xl font-serif">{prop.stats.baths}</span>
                <span className="text-[8px] uppercase tracking-widest text-white/50">Baths</span>
              </div>
              <div className="w-px h-8 bg-white/20" />
              <div className="flex flex-col items-center gap-1">
                <span className="text-xl font-serif">{prop.stats.sqft}</span>
                <span className="text-[8px] uppercase tracking-widest text-white/50">Sq.Ft</span>
              </div>
            </div>
          </div>

          <div className="absolute top-8 left-8 z-30">
            <div className="flex items-center gap-3 bg-black/60 backdrop-blur-xl border border-white/10 px-4 py-2">
              <MapPin className="w-3 h-3 text-primary" />
              <span className="text-white text-[9px] uppercase tracking-[0.3em]">
                {prop.location}
              </span>
            </div>
          </div>
        </Link>

        {/* Content Column */}
        <div className="w-full lg:w-2/5 flex flex-col items-start gap-8">
          <div className="flex items-center gap-4">
            <div className="w-10 h-px bg-primary/40" />
            <span className="text-primary text-xs font-serif italic tracking-widest">{prop.price}</span>
          </div>
          <h3 className="text-5xl md:text-6xl font-serif text-white leading-tight tracking-tighter">{prop.name}</h3>
          <p className="text-white/40 font-light leading-relaxed tracking-wide text-lg">
            {prop.desc}
          </p>
          <div className="flex gap-10 pt-4">
            <Link href={`/portfolio/${prop.id}`}>
              <button className="group flex items-center gap-4 text-white hover:text-primary transition-all text-[10px] uppercase tracking-[0.4em] font-bold">
                Case Study
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
              </button>
            </Link>
            <button className="group flex items-center gap-4 text-white/30 hover:text-white transition-all text-[10px] uppercase tracking-[0.4em] font-bold">
              Virtual Tour
              <Layers className="w-4 h-4" />
            </button>
          </div>
        </div>
    </motion.div>
  );
}

export default function PropertyShowcase() {
  return (
    <section className="relative w-full bg-[#050505] py-48 px-6">
      <div className="container mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-32 border-b border-white/5 pb-16">
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-1 h-1 rounded-full bg-primary" />
              <span className="text-[10px] uppercase tracking-[0.6em] text-primary font-bold">2026 Curated Portfolio</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-serif text-white leading-[0.85] tracking-tighter">
              Signature <br/> <span className="italic font-light text-primary">Masterpieces.</span>
            </h2>
          </div>
          <p className="max-w-xs text-white/30 font-light text-sm tracking-widest leading-relaxed">
            A private dossier of architectural legacy, available exclusively for our verified circle.
          </p>
        </div>

        {/* Property Grid */}
        <div className="flex flex-col gap-48">
          {properties.map((prop, idx) => (
            <PropertyCard key={prop.id} prop={prop} idx={idx} />
          ))}
        </div>

        {/* Advanced CTA */}
        <div className="mt-64 relative overflow-hidden group">
          <div className="absolute inset-0 bg-white/[0.01] border border-white/5 backdrop-blur-3xl p-24 flex flex-col items-center text-center gap-10">
            <h3 className="text-4xl md:text-6xl font-serif text-white max-w-3xl leading-tight">
              Begin your private <span className="italic text-primary font-light">acquisition journey.</span>
            </h3>
            <Button size="lg" className="h-16 rounded-none px-16 bg-primary text-black hover:bg-white transition-all duration-700 uppercase tracking-[0.4em] text-[10px] font-bold group shadow-2xl">
              Initiate Private Advisory
              <ArrowRight className="ml-4 w-4 h-4 transition-transform group-hover:translate-x-2" />
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}
