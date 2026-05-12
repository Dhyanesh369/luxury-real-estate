"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function GlobalParticles() {
  const [particles, setParticles] = useState<Array<{ id: number; left: string; top: string; delay: number; duration: number }>>([]);

  useEffect(() => {
    // Generate exactly 15 extremely subtle dust particles globally
    const newParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      top: `${Math.random() * 100}vh`,
      delay: Math.random() * 5,
      duration: 15 + Math.random() * 20, // Very slow float
    }));
    setParticles(newParticles);
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden h-screen w-screen mix-blend-screen">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-1 h-1 rounded-full bg-primary"
          style={{ left: p.left, top: p.top }}
          initial={{ opacity: 0, y: 0 }}
          animate={{
            opacity: [0, 0.15, 0.15, 0],
            y: [0, -100],
            x: [0, Math.random() * 50 - 25]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
      {/* Global Ambient Glow to tie sections together */}
      <div className="absolute top-0 right-1/3 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[250px] mix-blend-screen" />
    </div>
  );
}
