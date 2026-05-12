"use client";

import dynamic from "next/dynamic";
import Hero from "@/components/sections/Hero";
import TrustMetrics from "@/components/sections/TrustMetrics";
import PropertyShowcase from "@/components/sections/PropertyShowcase";
import Amenities from "@/components/sections/Amenities";
import Philosophy from "@/components/sections/Philosophy";
import Testimonials from "@/components/sections/Testimonials";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="bg-black">
      <Hero />
      <TrustMetrics />
      <PropertyShowcase />
      <Philosophy />
      <Amenities />
      <Testimonials />
      <Footer />
    </main>
  );
}
