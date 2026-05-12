"use client";

import React, { Suspense, useRef, useEffect, useState, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { 
  PerspectiveCamera, 
  MeshReflectorMaterial, 
  Float, 
  Text, 
  Environment, 
  Sparkles, 
  Cloud,
  Html,
  useVideoTexture
} from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  ShieldCheck, 
  Globe, 
  Lock, 
  CheckCircle2,
  ChevronRight,
  MousePointer2
} from "lucide-react";

// --- 3D COMPONENTS ---

function ArchitecturalFeature({ position, args, color = "#0a0a0a", metalness = 0.9, roughness = 0.05 }: any) {
  return (
    <mesh position={position}>
      <boxGeometry args={args} />
      <meshStandardMaterial color={color} metalness={metalness} roughness={roughness} />
    </mesh>
  );
}

function PoolScene() {
  const videoTexture = useVideoTexture("/videos/hero.mp4", {
    muted: true,
    loop: true,
    start: true,
  });
  
  return (
    <group position={[0, -1, 0]}>
      {/* Main Mansion Volume */}
      <ArchitecturalFeature position={[0, 4, -8]} args={[18, 8, 4]} />
      
      {/* Floating Cantilevered Wing */}
      <ArchitecturalFeature position={[-5, 7, -4]} args={[12, 1.5, 6]} color="#ffffff" metalness={0.1} roughness={0.2} />
      
      {/* Glass Balustrade */}
      <mesh position={[-5, 8, -1.1]}>
        <boxGeometry args={[12, 1, 0.1]} />
        <meshStandardMaterial color="#fff" transparent opacity={0.2} roughness={0} metalness={1} />
      </mesh>

      {/* Main Media Facade (Video) */}
      <mesh position={[2, 4, -5.95]}>
        <planeGeometry args={[12, 7]} />
        <meshBasicMaterial map={videoTexture} toneMapped={false} />
      </mesh>

      {/* Internal Glows */}
      <pointLight position={[2, 4, -6]} intensity={20} color="#ffd48b" distance={15} />
      <pointLight position={[-6, 7, -3]} intensity={12} color="#ffffff" distance={10} />
      
      {/* Decorative Gold Slat Wall */}
      <group position={[7, 4, -5.9]}>
        {[...Array(12)].map((_, i) => (
          <mesh key={i} position={[i * 0.3 - 1.5, 0, 0]}>
            <boxGeometry args={[0.05, 8, 0.1]} />
            <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.1} />
          </mesh>
        ))}
      </group>

      {/* Infinity Pool Surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.1, 5]}>
        <planeGeometry args={[40, 20]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={50}
          roughness={1}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#080808"
          metalness={0.5}
          mirror={1}
        />
      </mesh>

      {/* Ground Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#030303" roughness={0.9} />
      </mesh>
    </group>
  );
}

function CinematicCamera() {
  const { camera } = useThree();
  const tl = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    camera.position.set(25, 12, 35);
    camera.lookAt(0, 2, 0);

    tl.current = gsap.timeline({
      repeat: -1,
      yoyo: true,
      defaults: { duration: 25, ease: "power1.inOut" }
    });

    tl.current
      .to(camera.position, { x: -20, y: 8, z: 25 })
      .to(camera.position, { x: 5, y: 3, z: 18 })
      .to(camera.position, { x: 25, y: 12, z: 35 });

    return () => { tl.current?.kill(); };
  }, [camera]);

  return null;
}

// --- UI COMPONENTS ---

const HUDIndicator = ({ label, value }: { label: string, value: string }) => (
  <div className="flex flex-col gap-1">
    <span className="text-[8px] uppercase tracking-[0.4em] text-white/30">{label}</span>
    <span className="text-[10px] uppercase tracking-[0.2em] text-white font-bold">{value}</span>
  </div>
);

const LuxuryForm = () => (
  <motion.div
    initial={{ opacity: 0, x: 100 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1.5, delay: 1 }}
    className="relative group"
  >
    <div className="absolute -inset-4 bg-primary/5 blur-2xl rounded-full group-hover:bg-primary/10 transition-all duration-1000" />
    <div className="relative bg-black/40 backdrop-blur-3xl border border-white/5 p-10 w-full max-w-sm shadow-2xl space-y-8">
      <div className="space-y-2">
        <div className="w-8 h-px bg-primary" />
        <h3 className="text-white font-serif text-2xl tracking-tight uppercase">Private Dossier</h3>
        <p className="text-white/30 text-[9px] uppercase tracking-widest leading-relaxed">Secure your priority access to off-market global acquisitions.</p>
      </div>

      <div className="space-y-4">
        <input 
          className="w-full bg-white/5 border-b border-white/10 h-12 px-0 text-white text-xs placeholder:text-white/10 focus:border-primary outline-none transition-all"
          placeholder="ENTER FULL NAME"
        />
        <input 
          className="w-full bg-white/5 border-b border-white/10 h-12 px-0 text-white text-xs placeholder:text-white/10 focus:border-primary outline-none transition-all"
          placeholder="CONTACT NUMBER"
        />
        <select className="w-full bg-transparent border-b border-white/10 h-12 px-0 text-white/30 text-[10px] uppercase tracking-widest focus:border-primary outline-none appearance-none cursor-pointer">
          <option>SELECT BUDGET RANGE</option>
          <option>$10M - $50M</option>
          <option>$50M - $250M</option>
          <option>$250M+</option>
        </select>
      </div>

      <Button className="w-full h-14 bg-white text-black rounded-none uppercase tracking-[0.4em] text-[9px] font-bold hover:bg-primary transition-all duration-700 shadow-none">
        Request Access
      </Button>
    </div>
  </motion.div>
);

const CloudAny = Cloud as any;

export default function CinematicHero() {
  return (
    <section className="relative h-svh w-full bg-[#030303] overflow-hidden">
      
      {/* 3D Core */}
      <div className="absolute inset-0 z-0">
        <Canvas dpr={[1, 1.5]} shadows>
          <PerspectiveCamera makeDefault fov={30} />
          <Suspense fallback={null}>
            <PoolScene />
            <Sparkles count={50} scale={20} size={1.2} speed={0.3} color="#d4af37" opacity={0.2} />
            
            {/* Rectified Clouds with valid props */}
            <CloudAny 
              opacity={0.05} 
              speed={0.1} 
              segments={20}
              bounds={[15, 2, 2]} 
              volume={10}
              position={[0, 15, -15]} 
              color="#d4af37" 
            />
            <CloudAny 
              opacity={0.05} 
              speed={0.2} 
              segments={20}
              bounds={[10, 2, 2]} 
              volume={5}
              position={[10, 10, -20]} 
              color="#d4af37" 
            />
            
            <ambientLight intensity={0.15} />
            <pointLight position={[20, 20, 20]} intensity={1} color="#d4af37" />
            <spotLight position={[-15, 25, 10]} angle={0.2} intensity={2.5} castShadow color="#fff" />
            
            <CinematicCamera />
          </Suspense>
        </Canvas>
      </div>

      {/* Atmospheric Gradients */}
      <div className="absolute inset-0 pointer-events-none z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_transparent_0%,_#030303_100%)] opacity-60" />
      </div>

      {/* Main UI Overlay */}
      <div className="relative z-20 h-full w-full max-w-7xl mx-auto px-8 md:px-12 flex flex-col justify-between py-16">
        
        {/* Top Header Row */}
        <div className="flex justify-between items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="w-1 h-1 rounded-full bg-primary animate-pulse" />
              <span className="text-primary text-[9px] uppercase tracking-[0.6em] font-bold">Live Portal — GVA.01</span>
            </div>
            <div className="h-[1px] w-32 bg-gradient-to-r from-primary/40 to-transparent" />
          </motion.div>

          <div className="hidden md:flex gap-12">
            <HUDIndicator label="Current Status" value="Active Portfolio" />
            <HUDIndicator label="Security Level" value="Level 4 Encryption" />
          </div>
        </div>

        {/* Central Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2 }}
                className="text-white/20 text-[10px] uppercase tracking-[1em] block"
              >
                Exclusive Private Real Estate
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-6xl md:text-8xl lg:text-9xl font-serif text-white leading-[0.85] tracking-tighter"
              >
                The Art Of <br />
                <span className="italic text-primary font-light">The Invisible.</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.8 }}
              className="max-w-md text-white/40 text-base md:text-lg font-light leading-relaxed tracking-wide"
            >
              We specialize in the quiet movement of architectural masterpieces. Our clients don&apos;t just buy homes; they acquire legacies that are never seen on the open market.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex items-center gap-10 pt-4"
            >
              <div className="flex flex-col gap-2">
                <span className="text-white text-2xl font-serif tracking-tight">$4.8B</span>
                <span className="text-[8px] uppercase tracking-[0.3em] text-white/30">Total Transacted</span>
              </div>
              <div className="w-[1px] h-10 bg-white/10" />
              <div className="flex flex-col gap-2">
                <span className="text-white text-2xl font-serif tracking-tight">0.1%</span>
                <span className="text-[8px] uppercase tracking-[0.3em] text-white/30">Market Access</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-5 flex justify-end">
            <div className="hidden lg:block">
              <LuxuryForm />
            </div>
          </div>
        </div>

        {/* Bottom Navigation / Meta */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 pt-8">
          <div className="flex gap-16 text-white/20 text-[9px] uppercase tracking-[0.5em] font-bold">
            <span className="hover:text-primary cursor-pointer transition-colors">Instagram</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Journal</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Manifesto</span>
          </div>

          <div className="flex items-center gap-6 group cursor-pointer">
            <div className="flex flex-col items-end gap-1">
              <span className="text-white/40 text-[9px] uppercase tracking-[0.4em]">Scroll to Explore</span>
              <div className="w-16 h-[1px] bg-white/10 group-hover:w-32 group-hover:bg-primary transition-all duration-700" />
            </div>
            <MousePointer2 className="w-4 h-4 text-white/20 group-hover:text-primary transition-colors" />
          </div>
        </div>

      </div>

      {/* Decorative Border Overlay */}
      <div className="absolute inset-8 border border-white/5 pointer-events-none z-30" />
      <div className="absolute top-8 left-8 w-12 h-[1px] bg-primary/40 z-40" />
      <div className="absolute top-8 left-8 w-[1px] h-12 bg-primary/40 z-40" />

    </section>
  );
}
