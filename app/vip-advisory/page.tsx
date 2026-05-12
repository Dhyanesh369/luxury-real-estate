"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { ShieldCheck, Crown, Landmark, UserCheck, ArrowRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import TextReveal from "@/components/animations/TextReveal";

const vipServices = [
  {
    title: "Bespoke Acquisitions",
    desc: "Direct negotiation for properties that never enter the public domain, leveraging our decades of diplomatic and architectural connections.",
    icon: Crown
  },
  {
    title: "Tax & Wealth Strategy",
    desc: "Specialized advisory on cross-border real estate tax, trust structures, and jurisdictional optimization for international portfolios.",
    icon: Landmark
  },
  {
    title: "Lifestyle Concierge",
    desc: "Seamless integration of private aviation, security details, and interior curation for your new global residence.",
    icon: UserCheck
  }
];

export default function VIPAdvisoryPage() {
  return (
    <main className="bg-[#050505] min-h-screen selection:bg-primary selection:text-black">
      <Navbar />
      
      {/* VIP Hero */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Subtle Video or Animation */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_var(--primary)_0%,_transparent_70%)] opacity-[0.05]" />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 text-center space-y-10 px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center gap-4 text-primary"
          >
            <ShieldCheck className="w-5 h-5" />
            <span className="text-[10px] uppercase tracking-[0.8em] font-bold">Authenticated Access Only</span>
          </motion.div>
          
          <h1 className="text-7xl md:text-9xl font-serif text-white tracking-tighter leading-tight">
            VIP <br />
            <span className="italic text-primary font-light">Advisory.</span>
          </h1>

          <p className="max-w-xl mx-auto text-white/40 text-sm md:text-lg font-light tracking-widest leading-relaxed uppercase">
            Reserved for individuals with a <br /> Minimum Asset Threshold of $250M.
          </p>

          <div className="pt-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="inline-flex items-center gap-2 border border-white/10 px-6 py-3 rounded-full bg-white/[0.02]"
            >
              <Lock className="w-3 h-3 text-primary/60" />
              <span className="text-[9px] text-white/40 uppercase tracking-[0.2em]">Tier 1 Security Clearance Active</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Narrative Split Section */}
      <section className="py-48 px-6 border-y border-white/5 bg-white/[0.01]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="space-y-12">
              <TextReveal className="text-4xl md:text-6xl font-serif text-white leading-tight">
                For the few who shape the world, we shape the sanctuary.
              </TextReveal>
              <p className="text-white/40 text-lg font-light leading-relaxed">
                The Aethelgard VIP Advisory is more than a real estate service; it is a private intelligence network dedicated to the preservation and acquisition of architectural wealth.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-8">
              {vipServices.map((service, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="p-8 border border-white/5 bg-black/40 backdrop-blur-xl group hover:border-primary/30 transition-all duration-700"
                >
                  <div className="flex gap-8 items-start">
                    <div className="text-primary mt-1">
                      <service.icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-4">
                      <h3 className="text-xl font-serif text-white">{service.title}</h3>
                      <p className="text-white/30 text-sm leading-relaxed font-light">{service.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Secret Dossier CTA */}
      <section className="py-64 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--primary)_0%,_transparent_100%)] opacity-[0.03] pointer-events-none" />
        
        <div className="container mx-auto max-w-4xl space-y-16">
          <div className="space-y-6">
            <h2 className="text-5xl md:text-7xl font-serif text-white">Request Your <br/><span className="italic text-primary font-light">Secret Dossier.</span></h2>
            <p className="text-white/30 text-xs uppercase tracking-[0.4em] font-light">Identification Verification Required for Access</p>
          </div>
          
          <div className="flex flex-col items-center gap-10">
            <div className="w-full max-w-md space-y-6">
              <input 
                type="text" 
                placeholder="AUTHENTICATION CODE" 
                className="w-full bg-transparent border-b border-white/10 py-4 text-center text-white tracking-[1em] text-xs focus:outline-none focus:border-primary transition-colors placeholder:text-white/5"
              />
              <p className="text-white/20 text-[9px] uppercase tracking-widest">Don&apos;t have a code? Contact your private agent.</p>
            </div>
            
            <Button size="lg" className="h-16 px-16 rounded-none bg-primary text-black hover:bg-white transition-all duration-700 uppercase tracking-[0.4em] text-[10px] font-bold group shadow-2xl">
              Initiate Handshake
              <ArrowRight className="ml-4 w-4 h-4 transition-transform group-hover:translate-x-2" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
