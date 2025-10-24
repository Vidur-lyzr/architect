"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Sparkles, X } from "lucide-react";
import Image from "next/image";

const prompts = [
  "Build me an HR platform that screens resumes, schedules interviews, and manages onboarding workflows automatically...",
  "Create an e-commerce app with personalized product recommendations, inventory alerts, and automated customer support...",
  "Develop a financial dashboard that detects anomalies, generates reports, and sends smart investment insights to clients...",
  "Build a marketing hub that optimizes campaigns, creates content variations, and tracks ROI across all channels...",
];

export function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPrompt, setCurrentPrompt] = useState("");
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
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


  useEffect(() => {
    let timeout: NodeJS.Timeout;
    
    if (isTyping) {
      const targetPrompt = prompts[currentPromptIndex];
      
      if (currentPrompt.length < targetPrompt.length) {
        timeout = setTimeout(() => {
          setCurrentPrompt(targetPrompt.slice(0, currentPrompt.length + 1));
        }, 30);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, 2000);
      }
    } else {
      timeout = setTimeout(() => {
        setCurrentPrompt("");
        setCurrentPromptIndex((prev) => (prev + 1) % prompts.length);
        setIsTyping(true);
      }, 500);
    }

    return () => clearTimeout(timeout);
  }, [currentPrompt, isTyping, currentPromptIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-32 pb-20">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#603BFC]/5 via-background to-[#A94FA1]/5 dark:from-[#603BFC]/10 dark:to-[#A94FA1]/10" />
      
      {/* Animated orbs */}
      <motion.div
        className="absolute top-20 right-20 w-96 h-96 rounded-full bg-gradient-to-r from-[#603BFC]/20 to-[#A94FA1]/20 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute bottom-20 left-20 w-80 h-80 rounded-full bg-gradient-to-r from-[#A94FA1]/20 to-[#603BFC]/20 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Architect by Lyzr Logo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex justify-center overflow-hidden"
        >
          <Image 
            src={isDark ? "/architect-by-lyzr-hero-white.png" : "/architect-by-lyzr-hero-black.png"}
            alt="Architect by Lyzr" 
            width={900} 
            height={250}
            className="h-[6.3rem] w-auto object-contain"
            priority
            style={{ objectPosition: 'center 45%' }}
          />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-5xl font-semibold mb-4 leading-tight"
        >
          World&apos;s first{" "}
          <span className="bg-gradient-to-r from-[#603BFC] via-purple-500 to-[#A94FA1] bg-clip-text text-transparent">
            Agentic App
          </span>{" "}
          builder
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base md:text-lg text-muted-foreground mb-8 max-w-2xl mx-auto flex items-center justify-center gap-2 flex-wrap"
        >
          <span>with complete control over the &apos;intelligent agentic layer&apos; with</span>
          <Image 
            src={isDark ? "/lyzr-icon-white.png" : "/lyzr-icon-black.png"} 
            alt="Lyzr" 
            width={24} 
            height={24} 
            className="inline-block" 
          />
          <span>Lyzr Studio</span>
        </motion.p>

        {/* Royal Premium CTA Button with Border Shimmer */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex justify-center mb-12"
        >
          <div className="relative">
            <Button
              onClick={() => setIsModalOpen(true)}
              size="lg"
              variant="outline"
              className="relative h-14 px-16 text-base font-semibold bg-transparent border-2 border-[#8b5cf6] text-foreground hover:bg-[#8b5cf6]/10 shadow-[0_0_40px_rgba(139,92,246,0.4)] hover:shadow-[0_0_60px_rgba(139,92,246,0.6)] transition-all duration-500 hover:scale-[1.02] tracking-wide uppercase z-10"
              style={{ fontFamily: 'Switzer, sans-serif' }}
            >
              Request Beta Access
            </Button>
            {/* Border shimmer effect - runs along the edge */}
            <motion.div
              className="absolute inset-0 rounded-lg overflow-hidden pointer-events-none"
              style={{ padding: '2px' }}
            >
              <motion.div
                className="absolute h-full w-20 bg-gradient-to-r from-transparent via-white/60 to-transparent blur-sm"
                animate={{
                  left: ['-100px', 'calc(100% + 100px)']
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "linear"
                }}
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Beta Access Modal */}
        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] p-0 overflow-hidden">
            <DialogHeader className="p-6 pb-4 border-b border-border/50">
              <div className="flex items-center justify-between">
                <DialogTitle className="text-2xl font-bold">
                  Request Beta Access
                </DialogTitle>
              </div>
            </DialogHeader>
            <div className="w-full h-[600px] overflow-auto">
              <iframe
                src="https://lyzr.notion.site/ebd/29640f4a0e9a8090a96dc8a251db5d89"
                width="100%"
                height="100%"
                style={{ border: 'none', minHeight: '600px' }}
                title="Beta Access Form"
              />
            </div>
          </DialogContent>
        </Dialog>

        {/* Typewriter Terminal - Fixed Width */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full max-w-4xl mx-auto"
        >
          <div className="bg-[#1a1a1a] rounded-lg border border-border/30 overflow-hidden shadow-2xl max-w-full">
            {/* Terminal Header */}
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/30 bg-[#0f0f0f]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#28C840]" />
              </div>
              <div className="text-xs text-muted-foreground ml-2">architect.new</div>
            </div>
            
            {/* Terminal Content - Strict Width Control */}
            <div className="p-4 font-mono text-sm min-h-[100px] flex items-start overflow-hidden">
              <div className="flex items-start max-w-full w-full">
                <span className="text-[#9333ea] mr-2 flex-shrink-0">$</span>
                <div className="flex-1 min-w-0">
                  <span className="text-gray-300 break-words" style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}>{currentPrompt}</span>
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="inline-block w-2 h-4 bg-primary ml-1 align-middle"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
