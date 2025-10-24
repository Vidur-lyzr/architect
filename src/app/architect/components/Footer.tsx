"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export function Footer() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    checkDarkMode();
    
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="relative py-12 px-6 border-t border-primary/10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between"
        >
          {/* Left: Architect Logo */}
          <div>
            <Image
              src={isDark ? "/architect-new-logo-white.png" : "/architect-new-logo-black.png"}
              alt="Architect by Lyzr"
              width={150}
              height={40}
              className="h-10 w-auto object-contain"
              style={{ width: 'auto', height: '2.5rem' }}
              priority
            />
          </div>

          {/* Right: CTAs */}
          <div className="flex items-center gap-4">
            <Button
              asChild
              variant="outline"
              className="gap-2 border-primary/20 hover:bg-primary/10 hover:border-primary/40 transition-all"
            >
              <a href="https://www.lyzr.ai/" target="_blank" rel="noopener noreferrer">
                Visit Lyzr
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Button>
            <Button
              asChild
              className="gap-2"
            >
              <a href="https://studio.lyzr.ai/" target="_blank" rel="noopener noreferrer">
                Lyzr Studio
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
