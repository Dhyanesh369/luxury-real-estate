import Navbar from "@/components/sections/Navbar";
import PropertyShowcase from "@/components/sections/PropertyShowcase";
import Footer from "@/components/sections/Footer";
import { motion } from "framer-motion";

export default function PortfolioPage() {
  return (
    <main className="bg-[#050505] min-h-screen">
      <Navbar />
      
      {/* Portfolio Hero - FULL SIZE */}
      <section className="h-screen w-full flex flex-col items-center justify-center text-center px-6 relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-20"
          >
            <source src="/videos/lifestyle.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]" />
        </div>
        
        <div className="relative z-10">
          <span className="text-primary text-[10px] uppercase tracking-[0.8em] mb-6 block font-bold">Curated Excellence</span>
          <h1 className="text-7xl md:text-[10rem] font-serif text-white leading-[0.8] mb-8">
            THE<br/><span className="italic text-primary font-light">COLLECTION</span>
          </h1>
          <p className="text-white/40 text-lg max-w-sm mx-auto font-light tracking-[0.2em] uppercase">
            A private dossier of <br/> global architectural legacy.
          </p>
        </div>
      </section>

      <div className="relative z-10">
        <PropertyShowcase />
      </div>

      <Footer />
    </main>
  );
}
