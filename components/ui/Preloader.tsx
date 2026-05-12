"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + 1;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%", 
            transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 } 
          }}
          className="fixed inset-0 z-[10000] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Background Decorative Lines */}
          <div className="absolute inset-0 opacity-[0.03]">
            <div className="absolute top-0 left-1/4 w-px h-full bg-primary" />
            <div className="absolute top-0 left-2/4 w-px h-full bg-primary" />
            <div className="absolute top-0 left-3/4 w-px h-full bg-primary" />
          </div>

          <div className="relative flex flex-col items-center gap-8">
            <motion.div
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={{ opacity: 1, letterSpacing: "1.5em" }}
              className="text-primary text-[10px] md:text-xs uppercase font-bold tracking-[1.5em] mb-4"
            >
              AETHELGARD
            </motion.div>

            <div className="w-64 h-[1px] bg-white/5 relative">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${count}%` }}
                className="absolute top-0 left-0 h-full bg-primary shadow-[0_0_15px_rgba(212,175,55,0.5)]"
              />
            </div>

            <div className="flex items-end gap-1 font-serif">
              <span className="text-4xl text-white leading-none">{count}</span>
              <span className="text-primary text-xs pb-1 uppercase tracking-widest font-bold">%</span>
            </div>
          </div>

          {/* Bottom Branding */}
          <div className="absolute bottom-12 flex flex-col items-center gap-4 text-[8px] uppercase tracking-[0.5em] text-white/20">
            <span>Discretion — Integrity — Excellence</span>
            <span>Est. 2026</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
