"use client";

import { motion } from "framer-motion";

export default function WhatsAppCTA() {
  return (
    <motion.a
      href="https://wa.me/1234567890?text=I%20am%20interested%20in%20exploring%20your%20off-market%20luxury%20portfolio."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 flex items-center justify-center w-16 h-16 rounded-full bg-[#050505] border border-primary/30 shadow-[0_0_30px_rgba(212,175,55,0.2)] group"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
      transition={{ 
        opacity: { duration: 1 },
        scale: { duration: 1 },
        y: { duration: 4, repeat: Infinity, ease: "easeInOut" } 
      }}
      whileHover={{ scale: 1.1, y: 0 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Dynamic Gold Glow on Hover */}
      <div className="absolute inset-0 rounded-full bg-primary/20 blur-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      {/* WhatsApp SVG Icon */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-8 h-8 text-primary relative z-10 transition-transform duration-500 group-hover:rotate-12"
      >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
    </motion.a>
  );
}
