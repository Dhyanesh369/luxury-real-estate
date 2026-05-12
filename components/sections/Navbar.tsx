"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const navLinks = [
    { name: "Portfolio", href: "/portfolio" },
    { name: "Philosophy", href: "/about" },
    { name: "Inquiry", href: "/inquiry" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 flex justify-center py-6 px-8 ${
          scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent"
        }`}
      >
        <nav className="flex w-full max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="text-xl font-serif font-medium tracking-[0.3em] text-white uppercase group-hover:text-primary transition-colors">
              Aethelgard
            </span>
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden items-center gap-12 md:flex">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/50 transition-colors hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/vip-advisory" className="hidden sm:block">
              <Button size="sm" variant="outline" className="rounded-none border-primary/50 text-[10px] font-bold uppercase tracking-widest text-primary hover:bg-primary hover:text-black transition-all h-12 px-8">
                VIP Advisory
              </Button>
            </Link>

            {/* Mobile Toggle */}
            <button 
              onClick={toggleMobileMenu}
              className="md:hidden text-white p-2"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[110] bg-black flex flex-col items-center justify-center p-8"
          >
            <button 
              onClick={toggleMobileMenu}
              className="absolute top-8 right-8 text-white p-2"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="flex flex-col items-center gap-12">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <Link 
                    href={link.href} 
                    onClick={toggleMobileMenu}
                    className="text-4xl font-serif text-white hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="pt-8"
              >
                <Link href="/vip-advisory" onClick={toggleMobileMenu}>
                  <Button size="lg" className="rounded-none px-12 bg-primary text-black font-bold uppercase tracking-widest">
                    VIP Advisory
                  </Button>
                </Link>
              </motion.div>
            </div>

            <div className="absolute bottom-12 text-[10px] uppercase tracking-[0.5em] text-white/20">
              Aethelgard — Private Estate Advisory
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
