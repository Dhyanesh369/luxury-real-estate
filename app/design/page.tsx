"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function DesignSystem() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24 px-6 sm:px-12">
      <div className="max-w-5xl mx-auto flex flex-col gap-24">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col gap-4 border-b border-white/5 pb-10"
        >
          <span className="text-xs font-mono text-primary uppercase tracking-[0.2em]">Aethelgard</span>
          <h1 className="text-5xl font-serif text-foreground">Luxury Design System</h1>
          <p className="text-muted-foreground font-light max-w-2xl">
            A cohesive collection of cinematic aesthetics, focusing on matte black, champagne gold, soft glassmorphism, and tactile interactions.
          </p>
        </motion.div>

        {/* Colors */}
        <section className="flex flex-col gap-8">
          <h2 className="text-xl font-serif text-foreground border-b border-white/5 pb-4">01. Colors</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <ColorSwatch name="Matte Black" hex="#050505" variable="--background" className="bg-background border border-white/10" />
            <ColorSwatch name="Champagne Gold" hex="#d4af37" variable="--primary" className="bg-primary text-primary-foreground" />
            <ColorSwatch name="Soft White" hex="#f4f0ec" variable="--foreground" className="bg-foreground text-background" />
            <ColorSwatch name="Muted Gold" hex="#e8ca7d" variable="--accent" className="bg-accent text-accent-foreground" />
            <ColorSwatch name="Card Glass" hex="rgba(25, 25, 25, 0.4)" variable="--card" className="bg-card border border-white/5" />
            <ColorSwatch name="Muted Gray" hex="#1c1c1c" variable="--muted" className="bg-muted border border-white/5" />
          </div>
        </section>

        {/* Typography */}
        <section className="flex flex-col gap-8">
          <h2 className="text-xl font-serif text-foreground border-b border-white/5 pb-4">02. Typography</h2>
          <div className="flex flex-col gap-12">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono text-muted-foreground">Playfair Display (Serif)</span>
              <h1 className="text-6xl font-serif text-foreground leading-tight">
                Elegance in every detail.
              </h1>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-xs font-mono text-muted-foreground">Inter (Sans-Serif, Light)</span>
              <p className="text-lg font-light text-muted-foreground max-w-2xl leading-relaxed">
                The body typography is modern and clean, ensuring readability while maintaining a highly sophisticated minimal aesthetic. It pairs beautifully with the serif headers to create a cinematic tension.
              </p>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section className="flex flex-col gap-8">
          <h2 className="text-xl font-serif text-foreground border-b border-white/5 pb-4">03. Buttons & Interactions</h2>
          <div className="flex flex-wrap items-center gap-8 bg-black/20 p-8 rounded-2xl border border-white/5">
            <Button variant="default">Primary Gold</Button>
            <Button variant="outline">Outline Variant</Button>
            <Button variant="ghost">Ghost Button</Button>
            <Button variant="glass">Glassmorphic</Button>
          </div>
        </section>

        {/* Glassmorphism Cards */}
        <section className="flex flex-col gap-8">
          <h2 className="text-xl font-serif text-foreground border-b border-white/5 pb-4">04. Glassmorphism & UI</h2>
          <div className="grid md:grid-cols-2 gap-8 p-12 bg-[url('/images/exterior.png')] bg-cover bg-center rounded-3xl relative overflow-hidden">
            <div className="absolute inset-0 bg-background/50 backdrop-blur-sm" />
            
            <div className="relative z-10 flex flex-col gap-6 p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
              <h3 className="text-2xl font-serif text-foreground">Premium Glass Card</h3>
              <p className="text-sm font-light text-foreground/80 leading-relaxed">
                Used for floating elements over cinematic backgrounds. It features a subtle white border, heavy backdrop blur, and soft shadow for depth.
              </p>
              <Button variant="glass" className="w-fit mt-4">Discover More</Button>
            </div>

            <div className="relative z-10 flex flex-col gap-6 p-8 rounded-2xl bg-black/40 backdrop-blur-md border border-primary/20 shadow-[0_8px_32px_rgba(212,175,55,0.05)] hover:border-primary/50 transition-colors duration-500">
              <h3 className="text-2xl font-serif text-primary">Accent Card</h3>
              <p className="text-sm font-light text-foreground/80 leading-relaxed">
                Used to highlight exclusive features. Uses a darker base with a subtle gold border that illuminates smoothly on hover.
              </p>
              <Button variant="outline" className="w-fit mt-4">View Features</Button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}

function ColorSwatch({ name, hex, variable, className }: { name: string, hex: string, variable: string, className: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div className={`h-24 w-full rounded-2xl shadow-lg ${className}`} />
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs font-mono text-muted-foreground">{hex}</span>
        <span className="text-[10px] font-mono text-primary/60">{variable}</span>
      </div>
    </div>
  );
}
