"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Image as DreiImage, useVideoTexture, Float, PerspectiveCamera } from "@react-three/drei";
import { useRef, useState, useEffect, Suspense } from "react";
import * as THREE from "three";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";

function BackgroundMonolith({ url, position, scale, isVideo }: { url: string; position: [number, number, number]; scale: [number, number]; isVideo?: boolean }) {
  const texture = isVideo ? useVideoTexture(url, { muted: true, loop: true, start: true }) : null;
  
  return (
    <group position={position}>
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <mesh>
          <planeGeometry args={[scale[0], scale[1]]} />
          {isVideo ? (
            <meshBasicMaterial map={texture} toneMapped={false} />
          ) : (
            <DreiImage url={url} scale={[scale[0], scale[1]]} />
          )}
        </mesh>
        <mesh position={[0, 0, -0.1]}>
          <planeGeometry args={[scale[0] + 0.1, scale[1] + 0.1]} />
          <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.1} />
        </mesh>
      </Float>
    </group>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  const { width, height } = useThree((state) => state.viewport);
  
  useFrame((state) => {
    if (groupRef.current) {
      // Get native scroll progress without ScrollControls
      const scrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? scrollY / maxScroll : 0;
      
      // Cinematic Fly-through (moves the whole scene closer to camera)
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, progress * 80, 0.05);
      
      // Subtle mouse parallax for added depth
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, (state.mouse.x * Math.PI) / 30, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, (-state.mouse.y * Math.PI) / 30, 0.05);
    }
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.8} />
      <pointLight position={[10, 10, 10]} intensity={2.5} color="#d4af37" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#444" />
      <primitive object={new THREE.Fog('#050505', 10, 50)} attach="fog" />
      
      {/* Monolith Journey */}
      <BackgroundMonolith url="/videos/oceanfront villa.mp4" position={[0, 0, 0]} scale={[width * 0.9, height * 0.9]} isVideo />
      <BackgroundMonolith url="/images/interior.png" position={[-width * 0.4, 0, -25]} scale={[width * 0.5, height * 0.6]} />
      <BackgroundMonolith url="/videos/lifestyle.mp4" position={[width * 0.4, 0, -50]} scale={[width * 0.6, height * 0.5]} isVideo />
      <BackgroundMonolith url="/images/amenity.png" position={[0, 0, -75]} scale={[width * 0.8, height * 0.7]} />
    </group>
  );
}

export default function Experience3D() {
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll();
  
  // Transform values for smooth DOM transitions
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.8]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return (
    <div className="fixed inset-0 bg-black flex items-center justify-center">
      <div className="text-primary font-serif italic text-4xl animate-pulse">Aethelgard</div>
    </div>
  );

  return (
    <div className="relative w-full bg-[#050505]">
      {/* 3D Engine - FIXED to viewport */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas shadows dpr={[1, 1.5]}>
          <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={40} />
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

        {/* Narrative DOM Layers - NATIVE scrolling */}
        <div className="relative z-10 w-full">
          
          {/* HERO - Minimalist Cinema */}
          <section className="relative h-svh w-full flex flex-col items-center justify-center text-center px-6 overflow-hidden">
            <motion.div 
              style={{ opacity: heroOpacity, scale: heroScale }}
              className="flex flex-col items-center"
            >
              <motion.span 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="text-primary text-[10px] uppercase tracking-[1em] mb-12 block font-bold"
              >
                Aethelgard
              </motion.span>
              
              <h1 className="text-7xl md:text-9xl font-serif text-white leading-[0.9] mb-12 tracking-tighter">
                The Legacy <br />
                <span className="italic text-primary font-light">Collection.</span>
              </h1>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "80px" }}
                transition={{ duration: 1.5, delay: 1 }}
                className="h-px bg-primary/40"
              />

              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 1.2 }}
                className="mt-12 text-white/30 text-[10px] uppercase tracking-[0.5em] font-medium"
              >
                Scroll to explore
              </motion.p>
            </motion.div>
          </section>

        {/* SECTION 1 */}
        <section className="h-svh w-full flex items-center justify-end px-12 md:px-48 pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
            className="max-w-2xl text-right pointer-events-auto"
          >
            <span className="text-primary text-xs uppercase tracking-[0.4em] mb-4 block">Section 01 — Interiors</span>
            <h2 className="text-6xl md:text-8xl font-serif text-white mb-8 italic">Bespoke Living.</h2>
            <p className="text-white/30 text-xl font-light leading-relaxed tracking-wide">
              Hand-crafted marble. Three floors of absolute silence above the metropolitan fog.
            </p>
          </motion.div>
        </section>

        {/* SECTION 2 */}
        <section className="h-svh w-full flex items-center justify-start px-12 md:px-48 pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
            className="max-w-2xl text-left pointer-events-auto"
          >
            <span className="text-primary text-xs uppercase tracking-[0.4em] mb-4 block">Section 02 — Lifestyle</span>
            <h2 className="text-6xl md:text-8xl font-serif text-white mb-8 italic">Endless Blue.</h2>
            <p className="text-white/30 text-xl font-light leading-relaxed tracking-wide">
              Where the horizon dissolves into your private infinity sanctuary.
            </p>
          </motion.div>
        </section>

        {/* SECTION 3 */}
        <section className="h-svh w-full flex flex-col items-center justify-center p-12 text-center pointer-events-none">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
            className="pointer-events-auto"
          >
            <h2 className="text-6xl md:text-8xl font-serif text-white mb-12 italic">Your Legacy Awaits.</h2>
            <Button size="lg" className="h-20 px-16 bg-primary text-black rounded-none uppercase tracking-[0.4em] text-xs font-bold hover:bg-white transition-all">
              Initiate Advisory
            </Button>
          </motion.div>
        </section>

        <footer className="h-[20vh] w-full flex items-center justify-center border-t border-white/5">
          <p className="text-white/10 uppercase tracking-[0.6em] text-[10px]">
            © 2026 AETHELGARD — MONACO · DUBAI · LONDON
          </p>
        </footer>
      </div>
    </div>
  );
}
