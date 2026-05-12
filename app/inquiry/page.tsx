"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import Inquiry from "@/components/sections/Inquiry";
import TextReveal from "@/components/animations/TextReveal";
import { ShieldCheck, Lock, Globe2 } from "lucide-react";

export default function InquiryPage() {
  return (
    <main className="bg-[#020202] min-h-screen selection:bg-primary selection:text-black">
      <Navbar />
      
      {/* Inquiry Hero / Header */}
      <section className="relative pt-48 pb-12 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col items-center text-center gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-1 h-1 rounded-full bg-primary animate-pulse" />
              <span className="text-primary text-[10px] uppercase tracking-[0.6em] font-bold">
                Private Portal — Secure Connection
              </span>
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-serif text-white tracking-tighter leading-tight">
              Initiate <br />
              <span className="italic text-primary font-light">Advisory.</span>
            </h1>

            <div className="flex flex-wrap justify-center gap-12 mt-12 text-[9px] uppercase tracking-[0.4em] text-white/30">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-4 h-4 text-primary/40" />
                <span>NDA Protected</span>
              </div>
              <div className="flex items-center gap-3">
                <Lock className="w-4 h-4 text-primary/40" />
                <span>End-to-End Encrypted</span>
              </div>
              <div className="flex items-center gap-3">
                <Globe2 className="w-4 h-4 text-primary/40" />
                <span>Global Reach</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Form Section - Using the sophisticated 3D Inquiry component */}
      <section className="relative min-h-screen">
        <Inquiry />
      </section>

      {/* Trust Footer for Inquiry */}
      <section className="py-32 px-6 bg-white/[0.01] border-t border-white/5">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
            <div className="space-y-4">
              <h4 className="text-white font-serif text-xl italic">Absolute Discretion</h4>
              <p className="text-white/30 text-xs leading-relaxed font-light tracking-wide">
                All inquiries are handled by a senior partner with direct oversight. Your identity and intent remain strictly confidential.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-serif text-xl italic">Curated Portfolios</h4>
              <p className="text-white/30 text-xs leading-relaxed font-light tracking-wide">
                We provide access to off-market estates that are never seen by the public eye, tailored to your specific architectural vision.
              </p>
            </div>
            <div className="space-y-4">
              <h4 className="text-white font-serif text-xl italic">Strategic Guidance</h4>
              <p className="text-white/30 text-xs leading-relaxed font-light tracking-wide">
                Beyond brokerage, we offer strategic advisory on market positioning, legal compliance, and long-term asset management.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
