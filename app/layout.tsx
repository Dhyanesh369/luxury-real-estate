import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/animations/SmoothScroll";
import Navbar from "@/components/sections/Navbar";
import WhatsAppCTA from "@/components/ui/WhatsAppCTA";
import PageTransition from "@/components/animations/PageTransition";
import GlobalParticles from "@/components/animations/GlobalParticles";
import CustomCursor from "@/components/ui/CustomCursor";
import Preloader from "@/components/ui/Preloader";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Aethelgard | Ultra-Luxury Real Estate",
  description: "Exclusive properties for the ultra-high-net-worth individual.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark antialiased ${inter.variable} ${playfair.variable}`}>
      <body className="bg-background text-foreground selection:bg-foreground/20 selection:text-foreground lg:cursor-none">
        <Preloader />
        <div className="noise-overlay" />
        <CustomCursor />
        <SmoothScroll />
        <GlobalParticles />
        <Navbar />
        <main className="flex-grow">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <WhatsAppCTA />
      </body>
    </html>
  );
}
