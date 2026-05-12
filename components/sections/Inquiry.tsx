"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { MeshReflectorMaterial, Float, Sparkles } from "@react-three/drei";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRef, useState } from "react";
import * as THREE from "three";

function NightEntranceScene() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      // Very slow cinematic push-in (dolly in) effect
      const t = state.clock.elapsedTime;
      group.current.position.z = Math.min(t * 0.2, 5); // Slowly push forward
      group.current.position.y = Math.sin(t / 4) * 0.1;
    }
    
    // Subtle mouse parallax looking at the entrance
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, (state.pointer.x * Math.PI) / 12, 0.02);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, 2 + (state.pointer.y * Math.PI) / 12, 0.02);
    state.camera.lookAt(0, 2, -15);
  });

  return (
    <group ref={group}>
      {/* Heavy Night Fog */}
      <primitive object={new THREE.FogExp2('#020202', 0.06)} attach="fog" />
      
      {/* Minimal Ambient Light */}
      <ambientLight intensity={0.05} />
      
      {/* Warm Architectural Spotlights */}
      <spotLight position={[-6, 12, -10]} intensity={2.5} color="#d4af37" angle={0.4} penumbra={1} castShadow />
      <spotLight position={[6, 12, -10]} intensity={2.5} color="#d4af37" angle={0.4} penumbra={1} castShadow />
      <spotLight position={[0, 1, -15]} intensity={1.5} color="#e8ca7d" angle={0.8} penumbra={0.5} />

      {/* Mansion Entrance Architecture (Abstract) */}
      <mesh position={[-6, 5, -20]} castShadow receiveShadow>
        <boxGeometry args={[4, 10, 4]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.4} />
      </mesh>
      
      <mesh position={[6, 5, -20]} castShadow receiveShadow>
        <boxGeometry args={[4, 10, 4]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.4} />
      </mesh>

      {/* Massive Overhang / Roof */}
      <mesh position={[0, 11, -18]} castShadow receiveShadow>
        <boxGeometry args={[20, 2, 8]} />
        <meshStandardMaterial color="#050505" roughness={0.6} />
      </mesh>

      {/* Glowing Pathway (Recessed floor lighting) */}
      {[...Array(6)].map((_, i) => (
        <mesh key={i} position={[-2, 0.01, -2 - i * 3]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.1, 1]} />
          <meshBasicMaterial color="#d4af37" />
        </mesh>
      ))}
      {[...Array(6)].map((_, i) => (
        <mesh key={i} position={[2, 0.01, -2 - i * 3]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.1, 1]} />
          <meshBasicMaterial color="#d4af37" />
        </mesh>
      ))}

      {/* Reflective Dark Driveway/Courtyard */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={50}
          roughness={0.2}
          depthScale={1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#030303"
          metalness={0.7}
          mirror={1}
        />
      </mesh>

      {/* Subtle Dust/Fog Particles */}
      <Sparkles count={100} scale={20} size={2} speed={0.2} opacity={0.2} color="#ffffff" />
    </group>
  );
}

export default function Inquiry() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  
  // Form State
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    interest: "",
    budget: "",
    location: "",
    name: "",
    email: "",
    phone: ""
  });

  const nextStep = () => setStep((s) => Math.min(s + 1, 5));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSelect = (key: string, value: string) => {
    setFormData({ ...formData, [key]: value });
    setTimeout(nextStep, 300); // Cinematic auto-advance delay
  };

  return (
    <section ref={containerRef} className="relative flex flex-col items-center justify-center min-h-screen bg-[#020202] overflow-hidden px-6 py-32 sm:px-12">
      
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Canvas shadows camera={{ position: [0, 2, 8], fov: 40 }} dpr={[1, 1.5]} performance={{ min: 0.5 }}>
          <NightEntranceScene />
        </Canvas>
        <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-[#020202]/50" />
      </div>

      <div className="relative z-10 w-full max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-16">
        
        <motion.div
          style={{ y: y1 }}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 border-b border-primary/30 pb-2 text-xs font-medium uppercase tracking-[0.2em] text-primary self-start">
            Private Access
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif text-foreground leading-[1.1] drop-shadow-2xl">
            Private Luxury Opportunities <br />
            <span className="italic font-light text-primary">Are Limited.</span>
          </h2>
          <p className="text-lg text-foreground/70 font-light leading-relaxed drop-shadow-md">
            Our most prestigious estates are never listed publicly. To preserve the exclusivity of our portfolio and the privacy of our clients, access is granted strictly by invitation and private inquiry.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-lg p-8 sm:p-14 rounded-[2.5rem] bg-black/40 backdrop-blur-3xl border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.8)] relative overflow-hidden group min-h-[550px] flex flex-col"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 rounded-full blur-[60px] pointer-events-none transition-all duration-1000 group-hover:bg-primary/20" />
          
          <div className="mb-8">
            <h3 className="text-2xl font-serif text-foreground mb-3">
              {step === 1 && "What are you looking for?"}
              {step === 2 && "Anticipated Budget"}
              {step === 3 && "Preferred Location"}
              {step === 4 && "Final Details"}
              {step === 5 && "Request Received"}
            </h3>
            <p className="text-sm font-light text-muted-foreground leading-relaxed h-10">
              {step === 1 && "Select the type of residence that matches your vision."}
              {step === 2 && "To help us curate the appropriate off-market portfolio."}
              {step === 3 && "Which global market are you targeting?"}
              {step === 4 && "Where should our advisory team send your invitation?"}
              {step === 5 && "A senior partner will contact you shortly."}
            </p>
          </div>
          
          <div className="relative w-full flex-grow">
            <AnimatePresence mode="wait">
              {/* STEP 1: Interest */}
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="absolute inset-0 flex flex-col gap-4">
                  {["Luxury Villa", "Penthouse Suite", "Investment Property", "Private Island"].map((opt) => (
                    <button key={opt} onClick={() => handleSelect("interest", opt)} className={`p-4 rounded-2xl border text-left transition-all duration-500 ${formData.interest === opt ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-white/10 text-foreground hover:bg-white/10 hover:border-white/30'}`}>
                      <span className="text-sm font-light tracking-wide">{opt}</span>
                    </button>
                  ))}
                </motion.div>
              )}

              {/* STEP 2: Budget */}
              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="absolute inset-0 flex flex-col gap-4">
                  {["$5M - $10M", "$10M - $25M", "$25M - $50M", "$50M+"].map((opt) => (
                    <button key={opt} onClick={() => handleSelect("budget", opt)} className={`p-4 rounded-2xl border text-left transition-all duration-500 ${formData.budget === opt ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-white/10 text-foreground hover:bg-white/10 hover:border-white/30'}`}>
                      <span className="text-sm font-light tracking-wide">{opt}</span>
                    </button>
                  ))}
                </motion.div>
              )}

              {/* STEP 3: Location */}
              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="absolute inset-0 flex flex-col gap-4">
                  {["Dubai", "London", "Monaco", "New York", "Other Global Market"].map((opt) => (
                    <button key={opt} onClick={() => handleSelect("location", opt)} className={`p-4 rounded-2xl border text-left transition-all duration-500 ${formData.location === opt ? 'bg-primary/20 border-primary text-primary' : 'bg-white/5 border-white/10 text-foreground hover:bg-white/10 hover:border-white/30'}`}>
                      <span className="text-sm font-light tracking-wide">{opt}</span>
                    </button>
                  ))}
                </motion.div>
              )}

              {/* STEP 4: Contact */}
              {step === 4 && (
                <motion.form key="step4" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="absolute inset-0 flex flex-col gap-8" onSubmit={(e) => { e.preventDefault(); nextStep(); }}>
                  <div className="relative">
                    <input type="text" id="name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="peer w-full bg-transparent border-b border-white/20 pb-2 text-base text-foreground focus:outline-none focus:border-primary transition-colors placeholder-transparent" placeholder="Legal Name" />
                    <label htmlFor="name" className="absolute left-0 -top-4 text-xs font-medium uppercase tracking-widest text-primary/70 transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-muted-foreground peer-placeholder-shown:top-0 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary">Legal Name</label>
                  </div>
                  <div className="relative">
                    <input type="email" id="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="peer w-full bg-transparent border-b border-white/20 pb-2 text-base text-foreground focus:outline-none focus:border-primary transition-colors placeholder-transparent" placeholder="Private Email" />
                    <label htmlFor="email" className="absolute left-0 -top-4 text-xs font-medium uppercase tracking-widest text-primary/70 transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-muted-foreground peer-placeholder-shown:top-0 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary">Private Email</label>
                  </div>
                  <div className="relative">
                    <input type="tel" id="phone" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="peer w-full bg-transparent border-b border-white/20 pb-2 text-base text-foreground focus:outline-none focus:border-primary transition-colors placeholder-transparent" placeholder="Direct Phone" />
                    <label htmlFor="phone" className="absolute left-0 -top-4 text-xs font-medium uppercase tracking-widest text-primary/70 transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:text-muted-foreground peer-placeholder-shown:top-0 peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary">Direct Phone</label>
                  </div>
                  <Button type="submit" size="lg" className="w-full mt-2 h-16 rounded-full uppercase tracking-[0.2em] text-sm font-medium shadow-[0_4px_20px_rgba(212,175,55,0.15)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(212,175,55,0.3)] transition-all">
                    Request VIP Access
                  </Button>
                </motion.form>
              )}

              {/* STEP 5: Success */}
              {step === 5 && (
                <motion.div key="step5" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 flex flex-col items-center justify-center text-center gap-6">
                  <div className="w-20 h-20 rounded-full border border-primary flex items-center justify-center text-primary text-2xl font-serif">✓</div>
                  <p className="text-sm font-light text-muted-foreground leading-relaxed">
                    Your credentials have been securely transmitted to our advisory team.
                  </p>
                  <Button variant="outline" className="h-12 px-8 rounded-full uppercase tracking-widest text-xs border-primary text-primary mt-4">
                    Schedule via Calendly
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Accepting New Inquiries
            </div>
            {step < 5 && (
              <div className="flex items-center gap-4">
                {step > 1 && (
                  <button onClick={prevStep} className="hover:text-primary transition-colors">Back</button>
                )}
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map(i => (
                    <span key={i} className={`w-6 h-1 rounded-full transition-colors duration-500 ${step >= i ? 'bg-primary' : 'bg-white/10'}`} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
