"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, Globe, Shield, MessageSquare } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-[#030303] pt-48 pb-12 px-6 overflow-hidden border-t border-white/5">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 mb-32">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            <h2 className="text-4xl font-serif text-white tracking-widest uppercase">Aethelgard</h2>
            <p className="text-white/40 text-lg font-light leading-relaxed max-w-sm">
              The world&apos;s most exclusive real estate dossier. By invitation only. We represent the absolute pinnacle of global architectural legacy.
            </p>
            <div className="flex items-center gap-6">
              {[Globe, Shield, MessageSquare].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-primary hover:border-primary/40 transition-all duration-500">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12 lg:pl-12">
            <FooterColumn 
              title="Experience" 
              links={[
                { name: "The Collection", href: "/portfolio" },
                { name: "Philosophy", href: "/about" },
                { name: "Global Markets", href: "/portfolio" },
                { name: "Advisory", href: "/vip-advisory" }
              ]} 
            />
            <FooterColumn 
              title="Legal" 
              links={[
                { name: "Privacy Policy", href: "#" },
                { name: "Terms of Service", href: "#" },
                { name: "Compliance", href: "#" },
                { name: "Cookie Policy", href: "#" }
              ]} 
            />
            <FooterColumn 
              title="Global Offices" 
              links={[
                { name: "Monaco", href: "#" },
                { name: "London", href: "#" },
                { name: "Dubai", href: "#" },
                { name: "Geneva", href: "#" }
              ]} 
            />
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] uppercase tracking-[0.5em] text-white/20 pt-12 border-t border-white/5">
          <p>© {currentYear} AETHELGARD — ALL RIGHTS RESERVED</p>
          <div className="flex items-center gap-10">
            <span>Architectural Integrity</span>
            <span>Absolute Discretion</span>
          </div>
        </div>
      </div>

      {/* Massive Wordmark - Adjusted for better visibility and fit */}
      <div className="relative mt-32 border-t border-white/5 w-full overflow-hidden flex justify-center">
        <h2 className="text-[14vw] font-serif text-white/[0.08] leading-none tracking-tighter text-center select-none uppercase">
          AETHELGARD
        </h2>
      </div>

      {/* Decorative Gradient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[50vh] bg-[radial-gradient(circle_at_center,_var(--primary)_0%,_transparent_70%)] opacity-[0.05] pointer-events-none" />
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string, links: { name: string, href: string }[] }) {
  return (
    <div className="flex flex-col gap-8">
      <h3 className="text-primary text-[10px] uppercase tracking-[0.4em] font-bold">{title}</h3>
      <ul className="flex flex-col gap-5">
        {links.map((link, i) => (
          <li key={i}>
            <Link href={link.href} className="group flex items-center gap-2 text-white/30 hover:text-white transition-all text-xs font-light tracking-widest">
              {link.name}
              <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
