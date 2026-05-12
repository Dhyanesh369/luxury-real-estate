"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Image from "next/image";
import { useParams } from "next/navigation";
import { MapPin, Maximize2, Bed, Bath, ArrowRight, ShieldCheck, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const propertyData: Record<string, any> = {
  "oceanfront": {
    name: "Oceanfront Sky Villa",
    location: "Malibu, California",
    price: "$28,500,000",
    stats: { beds: 6, baths: 8, sqft: "12,400", acreage: "2.4" },
    desc: "A vertical masterclass in luxury living. This residence features double-height glass walls that disappear into the floor, a private cantilevered infinity pool, and a dedicated wellness wing with a cryotherapy chamber.",
    images: ["/images/exterior.png", "/images/interior.png", "/images/amenity.png"]
  },
  "penthouse": {
    name: "Metropolitan Penthouse",
    location: "New York City, NY",
    price: "$42,000,000",
    stats: { beds: 5, baths: 7, sqft: "9,800", acreage: "N/A" },
    desc: "Experience absolute silence above the city. This penthouse occupies the top two floors of the iconic Aethelgard Tower, featuring a private gallery for curated art collections and a rooftop helipad.",
    images: ["/images/interior.png", "/images/exterior.png", "/images/amenity.png"]
  },
  "estate": {
    name: "Private Estate Residence",
    location: "Gstaad, Switzerland",
    price: "$18,000,000",
    stats: { beds: 8, baths: 10, sqft: "15,200", acreage: "45.0" },
    desc: "Seclusion without compromise. This Swiss estate blends modern brutalist architecture with warm local materials. Features include a private subterranean garage for 12 vehicles and a 5,000-bottle wine cellar.",
    images: ["/images/amenity.png", "/images/exterior.png", "/images/interior.png"]
  }
};

export default function PropertyDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const property = propertyData[id] || propertyData["oceanfront"];

  return (
    <main className="bg-[#050505] min-h-screen">
      <Navbar />
      
      {/* Property Hero */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        <Image 
          src={property.images[0]} 
          alt={property.name} 
          fill 
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
        
        <div className="absolute bottom-20 left-0 w-full px-6">
          <div className="container mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-primary" />
                <span className="text-primary text-xs uppercase tracking-[0.4em] font-bold">{property.location}</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-serif text-white tracking-tighter leading-none">
                {property.name.split(' ').slice(0, -1).join(' ')} <br />
                <span className="italic text-primary font-light">{property.name.split(' ').slice(-1)}</span>
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 border-b border-white/5 bg-white/[0.01]">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: "Price", value: property.price, icon: ShieldCheck },
              { label: "Beds", value: property.stats.beds, icon: Bed },
              { label: "Baths", value: property.stats.baths, icon: Bath },
              { label: "Living Space", value: `${property.stats.sqft} FT²`, icon: Maximize2 },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col gap-2">
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-bold">{stat.label}</span>
                <span className="text-xl md:text-2xl text-white font-serif">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="py-32 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
            
            {/* Description */}
            <div className="lg:col-span-7 space-y-12">
              <h2 className="text-4xl font-serif text-white leading-tight">Architectural Narrative</h2>
              <p className="text-white/40 text-xl font-light leading-relaxed tracking-wide">
                {property.desc}
              </p>
              <p className="text-white/40 text-xl font-light leading-relaxed tracking-wide">
                This residence represents the absolute pinnacle of contemporary craftsmanship, where every junction and material has been curated to create a sense of effortless permanence.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12">
                <Image src={property.images[1]} alt="Interior" width={600} height={400} className="rounded-sm grayscale hover:grayscale-0 transition-all duration-700" />
                <Image src={property.images[2]} alt="Amenity" width={600} height={400} className="rounded-sm grayscale hover:grayscale-0 transition-all duration-700" />
              </div>
            </div>

            {/* Sticky Advisory Box */}
            <div className="lg:col-span-5">
              <div className="sticky top-32 p-12 bg-white/[0.02] border border-white/10 rounded-3xl space-y-10">
                <div className="space-y-4">
                  <h3 className="text-2xl font-serif text-white">Private Inquiry</h3>
                  <p className="text-white/30 text-sm font-light leading-relaxed">
                    Access to the full dossier for this property, including high-resolution architectural plans and off-market details, is available by private request.
                  </p>
                </div>
                
                <div className="space-y-4">
                  <Button size="lg" className="w-full h-16 rounded-none bg-primary text-black font-bold uppercase tracking-widest hover:bg-white transition-all">
                    Request Full Dossier
                  </Button>
                  <Button variant="outline" size="lg" className="w-full h-16 rounded-none border-white/10 text-white font-bold uppercase tracking-widest hover:bg-white/5 transition-all flex gap-3">
                    <Download className="w-4 h-4" />
                    Download Floorplans
                  </Button>
                </div>

                <div className="pt-8 border-t border-white/5 flex items-center gap-4 text-[10px] uppercase tracking-widest text-primary/60 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  NDA & Identification Required
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
