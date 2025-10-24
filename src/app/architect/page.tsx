"use client";

import { useEffect } from "react";
import { Navigation } from "./components/Navigation";
import { HeroSection } from "./components/HeroSection";
import { ThreeCards } from "./components/ThreeCards";
import { Footer } from "./components/Footer";
import { CursorRibbon } from "./components/CursorRibbon";

export default function ArchitectLandingPage() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <CursorRibbon />
      <Navigation />
      <HeroSection />
      <ThreeCards />
      <Footer />
    </div>
  );
}
