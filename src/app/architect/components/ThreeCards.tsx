"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Sparkles, 
  Network,
  Globe,
  Database,
  Mail,
  Send,
  Mic,
  Target,
  TrendingUp
} from "lucide-react";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);

// Type definitions for node components
interface NodeProps {
  x: number;
  y: number;
  appearPhase: number;
}

interface AgentCardProps extends NodeProps {
  label: string;
  description: string;
}

interface MessageProps {
  id: number;
  text: string;
  type: string;
  icon?: string;
  action?: string;
}

// ============================================
// PLAN MODE - Premium Terminal + Wireframe Canvas
// ============================================
function PlanModeCard() {
  const [mounted, setMounted] = useState(false);
  const [terminalText, setTerminalText] = useState("");
  const [drawingPhase, setDrawingPhase] = useState(0);
  const [pencilPos, setPencilPos] = useState({ x: 0, y: 0 });
  const [agentAnimPhase, setAgentAnimPhase] = useState(0);
  const [isDark, setIsDark] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<SVGSVGElement>(null);
  const terminalScrollRef = useRef<HTMLDivElement>(null);
  const animationTriggeredRef = useRef(false);

  useEffect(() => {
    const checkDarkMode = () => setIsDark(document.documentElement.classList.contains('dark'));
    checkDarkMode();
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const fullText = `# Analyzing Requirements

**User Pain Points:**
- Manual HR query handling
- Inefficient employee onboarding
- Scattered knowledge base

**Proposed Agents:**
1. Query Handler Agent
2. Knowledge Retrieval Agent
3. Email Integration Agent

**Data Schema:**
- User profiles & permissions
- Knowledge graph structure
- Integration endpoints

**Status:** Generating wireframes...`;

  // Helper function to render styled markdown
  const renderStyledMarkdown = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, index) => {
      // Header (# text)
      if (line.startsWith('# ')) {
        return (
          <div key={index} className="mb-2">
            <span className="text-base font-semibold text-foreground border-b-2 border-primary/40 pb-0.5">
              {line.slice(2)}
            </span>
          </div>
        );
      }
      // Bold (**text:**)
      if (line.match(/^\*\*.*:\*\*$/)) {
        return (
          <div key={index} className="mt-3 mb-1">
            <span className="text-sm font-medium text-foreground/90 border-b border-primary/30 pb-0.5">
              {line.slice(2, -2)}
            </span>
          </div>
        );
      }
      // Bullet points
      if (line.startsWith('- ')) {
        return (
          <div key={index} className="ml-2 text-xs text-muted-foreground flex items-start gap-1.5">
            <span className="text-primary mt-0.5">•</span>
            <span>{line.slice(2)}</span>
          </div>
        );
      }
      // Numbered lists
      if (line.match(/^\d+\. /)) {
        return (
          <div key={index} className="ml-2 text-xs text-muted-foreground flex items-start gap-1.5">
            <span className="text-primary">{line.match(/^\d+/)?.[0]}.</span>
            <span>{line.replace(/^\d+\. /, '')}</span>
          </div>
        );
      }
      // Empty lines
      if (line.trim() === '') {
        return <div key={index} className="h-2" />;
      }
      // Regular text
      return (
        <div key={index} className="text-xs text-muted-foreground">
          {line}
        </div>
      );
    });
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll-triggered character-by-character typing animation
  useEffect(() => {
    if (!mounted || !cardRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: "top 70%",
        once: true,
        onEnter: () => {
          if (animationTriggeredRef.current) return;
          animationTriggeredRef.current = true;

          // Character-by-character typewriter effect with auto-scroll
          let currentIndex = 0;
          const typeInterval = setInterval(() => {
            if (currentIndex < fullText.length) {
              setTerminalText(fullText.substring(0, currentIndex + 1));
              currentIndex++;
              // Auto-scroll to bottom as text appears
              if (terminalScrollRef.current) {
                terminalScrollRef.current.scrollTop = terminalScrollRef.current.scrollHeight;
              }
            } else {
              clearInterval(typeInterval);
            }
          }, 30); // 30ms per character for smooth typing

          // Drawing phases and agent animations
          const timeouts: NodeJS.Timeout[] = [];
          [1200, 2400, 3600, 4800].forEach((delay, index) => {
            const timeout = setTimeout(() => {
              setDrawingPhase(prev => prev + 1);
              if (index < 2) setAgentAnimPhase(prev => prev + 1);
            }, delay);
            timeouts.push(timeout);
          });
        }
      });
    }, cardRef);

    return () => ctx.revert();
  }, [mounted]);

  // Improved pencil animation - draw horizontally then down
  useEffect(() => {
    if (!mounted || drawingPhase === 0 || drawingPhase > 3) return;

    const pencilPath = [
      // Line 1: Header horizontal
      { x: 75, y: 45 }, { x: 180, y: 45 },
      // Move down
      { x: 180, y: 60 },
      // Line 2: Main content horizontal
      { x: 75, y: 60 }, { x: 160, y: 60 },
      // Move down
      { x: 160, y: 80 },
      // Line 3: Side content horizontal
      { x: 165, y: 80 }, { x: 185, y: 80 },
      // Move down
      { x: 185, y: 100 },
      // Line 4: Bottom row horizontal
      { x: 75, y: 100 }, { x: 180, y: 100 },
    ];

    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < pencilPath.length) {
        setPencilPos(pencilPath[currentIndex]);
        currentIndex++;
      } else {
        setPencilPos(pencilPath[0]);
        currentIndex = 0;
      }
    }, 200);

    return () => clearInterval(interval);
  }, [mounted, drawingPhase]);

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      {/* Left: Plan Mode Card */}
      <Card ref={cardRef} className="group relative overflow-hidden border border-primary/30 transition-all duration-500 w-full md:w-[70%]">
        <CardContent className="p-0">
        <div className="grid grid-cols-1 md:grid-cols-[40%_60%] min-h-[400px]">
          {/* Left: Terminal Output */}
          <div className="bg-card border-r border-border/50 p-6 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <img src={isDark ? "/architect-new-logo-white.png" : "/architect-new-logo-black.png"} alt="Lyzr" className="h-4 w-auto" />
                  <h3 className="text-lg font-semibold">Plan Mode</h3>
                </div>
                <p className="text-xs text-muted-foreground">Architecture & Design</p>
              </div>
            </div>

            <Separator className="mb-4" />

            {/* Terminal with character-by-character animation and styled markdown */}
            <div ref={terminalScrollRef} className="flex-1 bg-background/50 rounded-lg p-4 font-mono text-sm overflow-auto max-h-[280px]">
              <div className="space-y-1">
                {renderStyledMarkdown(terminalText)}
                {mounted && (
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-primary inline-block"
                  >
                    █
                  </motion.span>
                )}
              </div>
            </div>

            <div className="mt-4 text-xs text-muted-foreground">
              AI Planning... {Math.round((terminalText.length / fullText.length) * 100)}%
            </div>
          </div>

          {/* Right: Wireframe Canvas - Fixed Dimensions */}
          <div className="bg-background/30 p-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[400px]">
            {/* Subtle Grid */}
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: `
                linear-gradient(to right, rgba(147, 51, 234, 0.3) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(147, 51, 234, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }} />

            <div className="text-center mb-8 relative z-10">
              <h4 className="text-sm font-medium text-muted-foreground mb-1">Generating Detailed Plan</h4>
              <div className="relative inline-block">
                <p className="text-sm text-foreground/80 pb-1">
                  Evaluating design options & agent capabilities required
                </p>
                {/* Animated underline */}
                <motion.div
                  className="absolute bottom-0 left-0 h-[1px] bg-primary/40"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
                />
              </div>
            </div>

            {/* Wireframe SVG Canvas - Fixed Dimensions */}
            <svg
              ref={canvasRef}
              className="relative z-10"
              width="400"
              height="240"
              viewBox="0 0 400 240"
            >
              {/* Wireframe Option 1 - Selected (Main + Side + Header + Agents) */}
              <g transform="translate(50, 30)">
                {drawingPhase >= 1 && (
                  <>
                    {/* Main outer container */}
                    <motion.rect
                      x="0" y="0" width="120" height="140" rx="4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-primary"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.8 }}
                      transition={{ duration: 0.8 }}
                    />
                    
                    {/* Header */}
                    <motion.rect
                      x="8" y="8" width="104" height="20" rx="2"
                      fill="currentColor"
                      className="text-primary/20"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.5 }}
                      style={{ transformOrigin: 'left' }}
                    />
                    
                    {/* Main content area */}
                    <motion.rect
                      x="8" y="35" width="75" height="97" rx="2"
                      fill="currentColor"
                      className="text-muted-foreground/10"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                      style={{ transformOrigin: 'top left' }}
                    />
                    
                    {/* Side component */}
                    <motion.rect
                      x="90" y="35" width="22" height="97" rx="2"
                      fill="currentColor"
                      className="text-muted-foreground/10"
                      initial={{ scaleY: 0, opacity: 0 }}
                      animate={{ scaleY: 1, opacity: 1 }}
                      transition={{ delay: 0.7, duration: 0.5 }}
                      style={{ transformOrigin: 'top' }}
                    />
                  </>
                )}
                
                {/* Tick Mark - moved above wireframe */}
                {drawingPhase >= 3 && (
                  <motion.g
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <circle cx="60" cy="-20" r="12" fill="#603BFC" opacity="0.2" />
                    <path
                      d="M 54 -20 L 58 -16 L 66 -24"
                      stroke="#603BFC"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </motion.g>
                )}
                
                {/* Agent 1 - Left side with elbowed connection */}
                {agentAnimPhase >= 1 && (
                  <>
                    {/* Elbowed dotted line - horizontal then vertical */}
                    <motion.path
                      d="M 0 70 L -15 70 L -15 50"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="3,3"
                      className="text-primary/50"
                      fill="none"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                    />
                    
                    {/* Agent node with Lyzr icon inside */}
                    <motion.g
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1.0, type: "spring", stiffness: 200 }}
                    >
                      <circle cx="-15" cy="42" r="14" fill="currentColor" className="text-primary/20" />
                      <circle cx="-15" cy="42" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary" />
                      {/* Lyzr icon inside node */}
                      <image
                        href={isDark ? "/lyzr-icon-white.png" : "/lyzr-icon-black.png"}
                        x="-23"
                        y="34"
                        width="16"
                        height="16"
                        preserveAspectRatio="xMidYMid meet"
                        opacity="0.9"
                      />
                    </motion.g>
                  </>
                )}
                
                {/* Agent 2 - Below with elbowed connection */}
                {agentAnimPhase >= 2 && (
                  <>
                    {/* Elbowed dotted line - vertical then horizontal */}
                    <motion.path
                      d="M 60 140 L 60 155 L 40 155"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeDasharray="3,3"
                      className="text-primary/50"
                      fill="none"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 0.7, duration: 0.8 }}
                    />
                    
                    {/* Agent node with Lyzr icon inside */}
                    <motion.g
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
                    >
                      <circle cx="30" cy="155" r="14" fill="currentColor" className="text-primary/20" />
                      <circle cx="30" cy="155" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary" />
                      {/* Lyzr icon inside node */}
                      <image
                        href={isDark ? "/lyzr-icon-white.png" : "/lyzr-icon-black.png"}
                        x="22"
                        y="147"
                        width="16"
                        height="16"
                        preserveAspectRatio="xMidYMid meet"
                        opacity="0.9"
                      />
                    </motion.g>
                  </>
                )}
              </g>

              {/* Wireframe Option 2 - Rejected (4 rows with top purplish) */}
              <g transform="translate(230, 30)">
                {drawingPhase >= 2 && (
                  <>
                    {/* Main outer container */}
                    <motion.rect
                      x="0" y="0" width="120" height="140" rx="4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-muted-foreground/40"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 0.5 }}
                      transition={{ duration: 0.8, delay: 0.4 }}
                    />
                    
                    {/* Row 1 - Purplish top row */}
                    <motion.rect
                      x="8" y="8" width="104" height="28" rx="2"
                      fill="currentColor"
                      className="text-purple-500/15"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ delay: 0.7, duration: 0.5 }}
                      style={{ transformOrigin: 'left' }}
                    />
                    
                    {/* Row 2 */}
                    <motion.rect
                      x="8" y="43" width="104" height="28" rx="2"
                      fill="currentColor"
                      className="text-muted-foreground/10"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ delay: 0.8, duration: 0.5 }}
                      style={{ transformOrigin: 'left' }}
                    />
                    
                    {/* Row 3 */}
                    <motion.rect
                      x="8" y="78" width="104" height="28" rx="2"
                      fill="currentColor"
                      className="text-muted-foreground/10"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ delay: 0.9, duration: 0.5 }}
                      style={{ transformOrigin: 'left' }}
                    />
                    
                    {/* Row 4 */}
                    <motion.rect
                      x="8" y="113" width="104" height="19" rx="2"
                      fill="currentColor"
                      className="text-muted-foreground/10"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      transition={{ delay: 1.0, duration: 0.5 }}
                      style={{ transformOrigin: 'left' }}
                    />
                  </>
                )}
                
                {/* Cross Mark - moved above wireframe */}
                {drawingPhase >= 4 && (
                  <motion.g
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 300, delay: 0.2 }}
                  >
                    <circle cx="60" cy="-20" r="12" fill="#64748b" opacity="0.2" />
                    <path
                      d="M 54 -26 L 66 -14 M 66 -26 L 54 -14"
                      stroke="#64748b"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </motion.g>
                )}
              </g>

              {/* Improved Animated Pencil - Draws horizontally then down */}
              {drawingPhase > 0 && drawingPhase < 4 && (
                <motion.g
                  animate={{
                    x: pencilPos.x,
                    y: pencilPos.y,
                  }}
                  transition={{
                    duration: 0.15,
                    ease: "linear"
                  }}
                >
                  <path
                    d="M 0 0 L -3 -8 L 3 -8 Z"
                    fill="currentColor"
                    className="text-primary"
                  />
                  <line
                    x1="0" y1="0" x2="0" y2="-8"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="text-primary/50"
                  />
                </motion.g>
              )}
            </svg>

            {/* Tags for required integrations - appear below wireframes with typewriter */}
            {drawingPhase >= 3 && (
              <motion.div 
                className="mt-6 flex flex-wrap gap-3 text-xs relative z-10 justify-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <motion.div 
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 overflow-hidden"
                  initial={{ width: 40 }}
                  animate={{ width: "auto" }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <Globe className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  <motion.span 
                    className="text-foreground/80 whitespace-nowrap"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.7 }}
                  >
                    Knowledge Graph Required
                  </motion.span>
                </motion.div>
                <motion.div 
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 overflow-hidden"
                  initial={{ width: 40 }}
                  animate={{ width: "auto" }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                >
                  <Mail className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  <motion.span 
                    className="text-foreground/80 whitespace-nowrap"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: 1.2 }}
                  >
                    Integration with Gmail
                  </motion.span>
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>

      {/* Right: Plan Mode Description */}
      <div className="flex-1 space-y-4 pt-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <img src={isDark ? "/architect-new-logo-white.png" : "/architect-new-logo-black.png"} alt="Lyzr" className="h-10 w-auto" />
            <h3 className="text-2xl font-bold text-foreground">Plan Mode</h3>
          </div>
          <p className="text-muted-foreground text-sm mb-6">
            Architect lays out a detailed plan for agentic application
          </p>
          
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="text-primary mt-0.5">•</span>
              <span>Analyses pain point, requirement and generates detailed plan</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-0.5">•</span>
              <span>Identifies required agents and their required capabilities</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-0.5">•</span>
              <span>Creates user flows and evaluates agent orchestration</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

// ============================================
// AGENTIC LAYER - Animated Edge Component (OUTSIDE parent to prevent recreation)
// ============================================
const AnimatedEdge = React.memo<{
  d: string;
  appearPhase: number;
  duration?: number;
  workflowPhase: number;
  mounted: boolean;
  appearedEdgesRef: React.MutableRefObject<Set<number>>;
}>(({ d, appearPhase, duration = 1.2, workflowPhase, mounted, appearedEdgesRef }) => {
  const pathRef = useRef<SVGPathElement>(null);
  const [pathLength, setPathLength] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  
  // Calculate path length on mount
  useEffect(() => {
    if (pathRef.current && mounted) {
      const length = pathRef.current.getTotalLength();
      if (length > 0) {
        setPathLength(length);
      }
    }
  }, [mounted]);

  // Mark as started only once when it should appear
  useEffect(() => {
    if (mounted && workflowPhase >= appearPhase && !hasStarted) {
      setHasStarted(true);
    }
  }, [mounted, workflowPhase, appearPhase, hasStarted]);

  // SSR-safe: only render if it's time to appear
  if (!mounted) return null;
  if (workflowPhase < appearPhase) return null;

  // Calculate effective path length (use calculated or fallback to 100)
  const effectivePathLength = pathLength > 0 ? pathLength : 100;

  return (
    <g>
      {/* Hidden path for measurement */}
      <path ref={pathRef} d={d} stroke="none" fill="none" />
      
      {/* Base dotted edge - draws from hidden to visible */}
      <motion.path
        d={d}
        stroke="#8B5CF6"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="8 4"
        fill="none"
        opacity={0.6}
        strokeDashoffset={effectivePathLength}
        animate={{ 
          strokeDashoffset: hasStarted ? 0 : effectivePathLength
        }}
        transition={{
          duration: hasStarted ? duration : 0,
          ease: [0.43, 0.13, 0.23, 0.96]
        }}
      />
      
      {/* Flowing dot indicator - continuous infinite flow */}
      <motion.path
        d={d}
        stroke="#A855F7"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="3 69"
        fill="none"
        strokeDashoffset={0}
        opacity={0}
        animate={{ 
          strokeDashoffset: hasStarted ? -72 : 0,
          opacity: hasStarted ? 1 : 0
        }}
        transition={{
          strokeDashoffset: {
            duration: hasStarted ? 4 : 0,
            ease: "linear",
            repeat: hasStarted ? Infinity : 0,
            delay: hasStarted ? duration + 0.5 : 0
          },
          opacity: {
            duration: hasStarted ? 0.3 : 0,
            delay: hasStarted ? duration + 0.5 : 0
          }
        }}
      />
    </g>
  );
});

AnimatedEdge.displayName = 'AnimatedEdge';

// ============================================
// AGENTIC LAYER - Workflow Animation (Premium Rebuild)
// ============================================
function AgenticLayerCard() {
  const [mounted, setMounted] = useState(false);
  const [workflowPhase, setWorkflowPhase] = useState(0);
  const [isDark, setIsDark] = useState(true);
  // Use refs instead of state to avoid re-renders when tracking appeared items
  const appearedNodesRef = useRef<Set<number>>(new Set());
  const appearedEdgesRef = useRef<Set<number>>(new Set());
  const cardRef = useRef<HTMLDivElement>(null);
  const animationTriggeredRef = useRef(false);

  useEffect(() => {
    const checkDarkMode = () => setIsDark(document.documentElement.classList.contains('dark'));
    checkDarkMode();
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll-triggered sequential workflow animation with new timing
  useEffect(() => {
    if (!mounted || !cardRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: "top center",
        once: true,
        onEnter: () => {
          if (animationTriggeredRef.current) return;
          animationTriggeredRef.current = true;

          // New sequential workflow phases
          const phases = [
            0,     // Start
            400,   // Phase 1: Input appears
            1000,  // Phase 2: Input → Agent 1 edge
            1400,  // Phase 3: Agent 1 appears
            2000,  // Phase 4: Agent 1 → Agent 2 edge
            2400,  // Phase 5: Agent 2 appears + shimmer
            3000,  // Phase 6: Agent 2 → Agent 3 & 4 edges
            3400,  // Phase 7: Agent 3 & 4 appear
            3800,  // Phase 8: Gmail & HubSpot appear
            4200,  // Phase 9: Gmail → Agent 3, HubSpot → Agent 4 edges
            4600,  // Phase 10: Agent 4 → Dashboard edge
            5000,  // Phase 11: Dashboard appears
            5400,  // Phase 12: Dashboard → Output edge
            5800,  // Phase 13: Output appears
            6200,  // Phase 14: Output → Agent 1 feedback edge
            6600,  // Phase 15: Feedback Loop text
          ];

          phases.forEach((delay, index) => {
            setTimeout(() => {
              setWorkflowPhase(index);
            }, delay);
          });
        }
      });
    }, cardRef);

    return () => ctx.revert();
  }, [mounted]);

  // Track which nodes/edges have appeared (using refs to avoid re-renders)
  useEffect(() => {
    if (workflowPhase > 0) {
      appearedNodesRef.current.add(workflowPhase);
      appearedEdgesRef.current.add(workflowPhase);
    }
  }, [workflowPhase]);

  // Input Node - ultra-smooth fade entrance with timing (optimized to prevent re-renders)
  const InputNode = ({ x, y, appearPhase }: NodeProps) => {
    const hasAppeared = mounted && appearedNodesRef.current.has(appearPhase);
    const isAnimating = mounted && workflowPhase === appearPhase;
    
    if (!mounted) return null;
    if (mounted && !hasAppeared && workflowPhase < appearPhase) return null;
    
    const content = (
      <>
        {/* Icons above the node */}
        {/* Chat icon */}
        <rect x={x - 28} y={y - 48} width="12" height="10" rx="2" fill="none" stroke="#8B5CF6" strokeWidth="0.8" />
        <line x1={x - 26} y1={y - 44} x2={x - 18} y2={y - 44} stroke="#8B5CF6" strokeWidth="0.5" />
        <line x1={x - 26} y1={y - 41} x2={x - 20} y2={y - 41} stroke="#8B5CF6" strokeWidth="0.5" />
        
        {/* Mic icon */}
        <ellipse cx={x} cy={y - 44} rx="3" ry="4" fill="none" stroke="#8B5CF6" strokeWidth="0.8" />
        <path d={`M ${x - 4} ${y - 42} Q ${x - 4} ${y - 37} ${x} ${y - 37} T ${x + 4} ${y - 42}`} fill="none" stroke="#8B5CF6" strokeWidth="0.8" />
        <line x1={x} y1={y - 37} x2={x} y2={y - 34} stroke="#8B5CF6" strokeWidth="0.8" />
        
        {/* Timer/Clock icon */}
        <circle cx={x + 24} cy={y - 43} r="5" fill="none" stroke="#8B5CF6" strokeWidth="0.8" />
        <line x1={x + 24} y1={y - 43} x2={x + 24} y2={y - 46} stroke="#8B5CF6" strokeWidth="0.8" />
        <line x1={x + 24} y1={y - 43} x2={x + 26} y2={y - 41} stroke="#8B5CF6" strokeWidth="0.8" />
        
        {/* Container */}
        <rect
          x={x - 26}
          y={y - 28}
          width="52"
          height="56"
          rx="8"
          fill="#0a0a0f"
          stroke="#FFFFFF"
          strokeWidth="0.5"
        />
        <text x={x} y={y - 12} textAnchor="middle" fontSize="10" fontWeight="600" fill="#FFFFFF">Input</text>
        
        {/* Text labels with purple bullets INSIDE the node */}
        <text x={x - 16} y={y + 2} fontSize="8" fontWeight="600" fill="#8B5CF6">•</text>
        <text x={x - 8} y={y + 2} fontSize="6.5" fontWeight="500" fill="#A1A1AA">Chat</text>
        
        <text x={x - 16} y={y + 12} fontSize="8" fontWeight="600" fill="#8B5CF6">•</text>
        <text x={x - 8} y={y + 12} fontSize="6.5" fontWeight="500" fill="#A1A1AA">Voice</text>
        
        <text x={x - 16} y={y + 22} fontSize="8" fontWeight="600" fill="#8B5CF6">•</text>
        <text x={x - 6} y={y + 22} fontSize="6.5" fontWeight="500" fill="#A1A1AA">Schedule</text>
      </>
    );
    
    // Render as motion.g only during animation, then switch to static g
    if (isAnimating || !hasAppeared) {
      return (
        <motion.g
          key={`input-${appearPhase}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ 
            duration: 1.0,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          {content}
        </motion.g>
      );
    }
    
    // Static render after animation complete
    return <g key={`input-${appearPhase}-static`}>{content}</g>;
  };

  // Agent Card - ultra-smooth fade entrance with timing (optimized to prevent re-renders)
  const AgentCard = ({ x, y, label, description, appearPhase }: AgentCardProps) => {
    const hasAppeared = mounted && appearedNodesRef.current.has(appearPhase);
    const isAnimating = mounted && workflowPhase === appearPhase;
    
    if (!mounted) return null;
    if (mounted && !hasAppeared && workflowPhase < appearPhase) return null;
    
    const content = (
      <>
        <rect
          x={x - 44}
          y={y - 22}
          width="88"
          height="44"
          rx="6"
          fill="rgba(139, 92, 246, 0.1)"
        />
        <rect
          x={x - 44}
          y={y - 22}
          width="88"
          height="44"
          rx="6"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="1"
        />
        {/* Lyzr icon */}
        <image
          href={isDark ? "/lyzr-icon-white.png" : "/lyzr-icon-black.png"}
          x={x - 10}
          y={y - 14}
          width="20"
          height="20"
          preserveAspectRatio="xMidYMid meet"
        />
        <text x={x} y={y + 14} textAnchor="middle" fontSize="10" fontWeight="600" fill={isDark ? "#FFFFFF" : "#000000"}>{label}</text>
        {/* Description outside below the node - larger text */}
        <text x={x} y={y + 34} textAnchor="middle" fontSize="9" fill="#A1A1AA">{description}</text>
      </>
    );
    
    if (isAnimating || !hasAppeared) {
      return (
        <motion.g
          key={`agent-${label}-${appearPhase}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ 
            duration: 1.0,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          {content}
        </motion.g>
      );
    }
    
    return <g key={`agent-${label}-${appearPhase}-static`}>{content}</g>;
  };

  // Manager Agent Card - ultra-smooth fade entrance with timing, tab on right, description outside, with Lyzr icon (optimized to prevent re-renders)
  const ManagerAgentCard = ({ x, y, appearPhase }: NodeProps) => {
    const hasAppeared = mounted && appearedNodesRef.current.has(appearPhase);
    const isAnimating = mounted && workflowPhase === appearPhase;
    
    if (!mounted) return null;
    if (mounted && !hasAppeared && workflowPhase < appearPhase) return null;
    
    const content = (
      <>
        {/* Glow effect */}
        <rect
          x={x - 50}
          y={y - 28}
          width="100"
          height="56"
          rx="8"
          fill="rgba(139, 92, 246, 0.05)"
        />
        <rect
          x={x - 48}
          y={y - 26}
          width="96"
          height="52"
          rx="7"
          fill="rgba(139, 92, 246, 0.15)"
        />
        
        {/* Border with shimmer animation */}
        <rect
          x={x - 48}
          y={y - 26}
          width="96"
          height="52"
          rx="7"
          fill="none"
          stroke="url(#shimmer-gradient)"
          strokeWidth="1.5"
        />
        
        {/* Lyzr icon */}
        <image
          href={isDark ? "/lyzr-icon-white.png" : "/lyzr-icon-black.png"}
          x={x - 10}
          y={y - 14}
          width="20"
          height="20"
          preserveAspectRatio="xMidYMid meet"
        />
        
        <text x={x} y={y + 14} textAnchor="middle" fontSize="10" fontWeight="700" fill={isDark ? "#FFFFFF" : "#000000"}>Agent 2</text>
        
        {/* Managerial Orchestration tab on RIGHT - larger text */}
        <text x={x + 58} y={y - 1} textAnchor="start" fontSize="10" fontWeight="600" fill="#8B5CF6">Managerial</text>
        <text x={x + 58} y={y + 9} textAnchor="start" fontSize="10" fontWeight="600" fill="#8B5CF6">Orchestration</text>
        
        {/* Description outside below the node - larger text */}
        <text x={x} y={y + 38} textAnchor="middle" fontSize="8" fill="#A1A1AA">Orchestrates 2 sub agents</text>
      </>
    );
    
    if (isAnimating || !hasAppeared) {
      return (
        <motion.g
          key={`manager-${appearPhase}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ 
            duration: 1.0,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          {content}
        </motion.g>
      );
    }
    
    return <g key={`manager-${appearPhase}-static`}>{content}</g>;
  };

  // Dashboard Node - ultra-smooth fade entrance with timing (optimized to prevent re-renders)
  const DashboardNode = ({ x, y, appearPhase }: NodeProps) => {
    const hasAppeared = mounted && appearedNodesRef.current.has(appearPhase);
    const isAnimating = mounted && workflowPhase === appearPhase;
    
    if (!mounted) return null;
    if (mounted && !hasAppeared && workflowPhase < appearPhase) return null;
    
    const content = (
      <>
        <rect
          x={x - 42}
          y={y - 30}
          width="84"
          height="60"
          rx="6"
          fill="#0a0a0f"
          stroke="#8B5CF6"
          strokeWidth="1"
        />
        <text x={x} y={y - 14} textAnchor="middle" fontSize="10" fontWeight="600" fill="#FFFFFF">Dashboard</text>
        
        {/* Wireframe UI elements */}
        <rect x={x - 34} y={y - 2} width="68" height="8" rx="1" fill="rgba(139, 92, 246, 0.3)" />
        <rect x={x - 34} y={y + 8} width="32" height="18" rx="1" fill="rgba(139, 92, 246, 0.15)" stroke="#8B5CF6" strokeWidth="0.5" />
        <rect x={x + 2} y={y + 8} width="32" height="18" rx="1" fill="rgba(139, 92, 246, 0.15)" stroke="#8B5CF6" strokeWidth="0.5" />
      </>
    );
    
    if (isAnimating || !hasAppeared) {
      return (
        <motion.g
          key={`dashboard-${appearPhase}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ 
            duration: 1.0,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          {content}
        </motion.g>
      );
    }
    
    return <g key={`dashboard-${appearPhase}-static`}>{content}</g>;
  };

  // Output Node - ultra-smooth fade entrance with timing, white border (optimized to prevent re-renders)
  const OutputNode = ({ x, y, appearPhase }: NodeProps) => {
    const hasAppeared = mounted && appearedNodesRef.current.has(appearPhase);
    const isAnimating = mounted && workflowPhase === appearPhase;
    
    if (!mounted) return null;
    if (mounted && !hasAppeared && workflowPhase < appearPhase) return null;
    
    const content = (
      <>
        <rect
          x={x - 36}
          y={y - 28}
          width="72"
          height="58"
          rx="8"
          fill="#0a0a0f"
          stroke="#FFFFFF"
          strokeWidth="0.5"
        />
        <text x={x} y={y - 10} textAnchor="middle" fontSize="10" fontWeight="600" fill="#FFFFFF">Output</text>
        
        {/* Green tick/checkmark in top right */}
        <circle cx={x + 26} cy={y - 18} r="5" fill="#10B981" opacity="0.5" />
        <path d={`M ${x + 23.5} ${y - 18} L ${x + 25.5} ${y - 16} L ${x + 28.5} ${y - 20}`} stroke="#FFFFFF" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
        
        {/* Output icon - screen/result */}
        <rect x={x - 22} y={y + 4} width="44" height="24" rx="2" fill="none" stroke="#8B5CF6" strokeWidth="1" />
        <rect x={x - 20} y={y + 6} width="40" height="18" rx="1" fill="rgba(139, 92, 246, 0.2)" />
        <line x1={x - 14} y1={y + 12} x2={x + 14} y2={y + 12} stroke="#8B5CF6" strokeWidth="0.5" />
        <line x1={x - 14} y1={y + 16} x2={x + 8} y2={y + 16} stroke="#8B5CF6" strokeWidth="0.5" />
        <line x1={x - 14} y1={y + 20} x2={x + 10} y2={y + 20} stroke="#8B5CF6" strokeWidth="0.5" />
      </>
    );
    
    if (isAnimating || !hasAppeared) {
      return (
        <motion.g
          key={`output-${appearPhase}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ 
            duration: 1.0,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          {content}
        </motion.g>
      );
    }
    
    return <g key={`output-${appearPhase}-static`}>{content}</g>;
  };

  // Gmail Logo - ultra-smooth fade entrance with timing with tab below (optimized to prevent re-renders)
  const GmailNode = ({ x, y, appearPhase }: NodeProps) => {
    const hasAppeared = mounted && appearedNodesRef.current.has(appearPhase);
    const isAnimating = mounted && workflowPhase === appearPhase;
    
    if (!mounted) return null;
    if (mounted && !hasAppeared && workflowPhase < appearPhase) return null;
    
    const content = (
      <>
        {/* Actual Gmail logo */}
        <image
          href="https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Gmail_icon_%282020%29.svg/2560px-Gmail_icon_%282020%29.svg.png"
          x={x - 16}
          y={y - 16}
          width="32"
          height="32"
          preserveAspectRatio="xMidYMid meet"
        />
        {/* Tab below */}
        <text x={x} y={y + 24} textAnchor="middle" fontSize="7" fontWeight="600" fill="#8B5CF6">Integrated with</text>
        <text x={x} y={y + 31} textAnchor="middle" fontSize="7" fontWeight="600" fill="#8B5CF6">mail service</text>
      </>
    );
    
    if (isAnimating || !hasAppeared) {
      return (
        <motion.g
          key={`gmail-${appearPhase}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ 
            duration: 1.0,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          {content}
        </motion.g>
      );
    }
    
    return <g key={`gmail-${appearPhase}-static`}>{content}</g>;
  };

  // HubSpot Logo - ultra-smooth fade entrance with timing with tab below (optimized to prevent re-renders)
  const HubSpotNode = ({ x, y, appearPhase }: NodeProps) => {
    const hasAppeared = mounted && appearedNodesRef.current.has(appearPhase);
    const isAnimating = mounted && workflowPhase === appearPhase;
    
    if (!mounted) return null;
    if (mounted && !hasAppeared && workflowPhase < appearPhase) return null;
    
    const content = (
      <>
        {/* Actual HubSpot logo */}
        <image
          href="https://cdn4.iconfinder.com/data/icons/logos-and-brands/512/168_Hubspot_logo_logos-512.png"
          x={x - 20}
          y={y - 20}
          width="40"
          height="40"
          preserveAspectRatio="xMidYMid meet"
        />
        {/* Tab below */}
        <text x={x} y={y + 26} textAnchor="middle" fontSize="7" fontWeight="600" fill="#8B5CF6">CRM</text>
        <text x={x} y={y + 33} textAnchor="middle" fontSize="7" fontWeight="600" fill="#8B5CF6">connected</text>
      </>
    );
    
    if (isAnimating || !hasAppeared) {
      return (
        <motion.g
          key={`hubspot-${appearPhase}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ 
            duration: 1.0,
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          {content}
        </motion.g>
      );
    }
    
    return <g key={`hubspot-${appearPhase}-static`}>{content}</g>;
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      {/* Left: Agentic Layer Description */}
      <div className="flex-1 space-y-4 pt-8 md:order-1">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <img src={isDark ? "/architect-new-logo-white.png" : "/architect-new-logo-black.png"} alt="Lyzr" className="h-10 w-auto" />
            <h3 className="text-2xl font-bold text-foreground">Agentic Layer</h3>
          </div>
          <p className="text-muted-foreground text-sm mb-6">
            Orchestrates intelligent agents in hierarchical workflows
          </p>
          
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="text-primary mt-0.5">•</span>
              <span>Routes requests through specialized agent network</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-0.5">•</span>
              <span>Manager agents coordinate sub-agent execution</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-0.5">•</span>
              <span>Feedback loops enable continuous improvement</span>
            </li>
          </ul>
        </motion.div>
      </div>

      {/* Right: Workflow Animation Card */}
      <Card ref={cardRef} className="group relative overflow-hidden border border-primary/30 transition-all duration-500 w-full md:w-[70%] md:order-2">
        <CardContent className="p-0">
          <div className="bg-background/30 p-8 flex flex-col min-h-[450px] relative overflow-hidden">
            {/* Subtle Grid */}
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: `
                linear-gradient(to right, rgba(147, 51, 234, 0.3) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(147, 51, 234, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px'
            }} />

            <div className="text-center mb-8 relative z-10">
              <h4 className="text-sm font-medium text-muted-foreground mb-1">Agent Orchestration Layer</h4>
              <div className="relative inline-block">
                <p className="text-sm text-foreground/80 pb-1">
                  Building intelligent agent orchestration with knowledge bases & integrations
                </p>
                <motion.div
                  className="absolute bottom-0 left-0 h-[1px] bg-primary/40"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.3, ease: "easeInOut" }}
                />
              </div>
            </div>

            {/* Workflow SVG - Premium Quality with Intelligent Spacing */}
            <svg
              className="w-full flex-1 relative z-10"
              viewBox="0 0 680 260"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                {/* Shimmer gradient for Agent 2 */}
                <linearGradient id="shimmer-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.5">
                    <animate attributeName="offset" values="0;1;0" dur="2.5s" repeatCount="indefinite" />
                  </stop>
                  <stop offset="50%" stopColor="#A855F7" stopOpacity="1">
                    <animate attributeName="offset" values="0.5;1.5;0.5" dur="2.5s" repeatCount="indefinite" />
                  </stop>
                  <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.5">
                    <animate attributeName="offset" values="1;2;1" dur="2.5s" repeatCount="indefinite" />
                  </stop>
                </linearGradient>
                
                {/* Glow filter for traveling dot */}
                <filter id="dot-glow" x="-150%" y="-150%" width="400%" height="400%">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* LAYER 1: ALL EDGES (behind nodes for proper z-index) */}
              {/* All edges now use AnimatedEdge component for proper drawing + flow animation */}
              <AnimatedEdge d="M 76 80 L 120 80" appearPhase={2} duration={1.5} workflowPhase={workflowPhase} mounted={mounted} appearedEdgesRef={appearedEdgesRef} />
              <AnimatedEdge d="M 208 80 L 248 80" appearPhase={4} duration={1.5} workflowPhase={workflowPhase} mounted={mounted} appearedEdgesRef={appearedEdgesRef} />
              <AnimatedEdge d="M 296 106 L 296 142 L 184 142 L 184 150" appearPhase={6} duration={2.0} workflowPhase={workflowPhase} mounted={mounted} appearedEdgesRef={appearedEdgesRef} />
              <AnimatedEdge d="M 296 106 L 296 142 L 408 142 L 408 150" appearPhase={6} duration={2.0} workflowPhase={workflowPhase} mounted={mounted} appearedEdgesRef={appearedEdgesRef} />
              <AnimatedEdge d="M 80 190 L 120 190 L 120 172 L 140 172" appearPhase={9} duration={1.8} workflowPhase={workflowPhase} mounted={mounted} appearedEdgesRef={appearedEdgesRef} />
              <AnimatedEdge d="M 408 192 L 408 220 L 458 220" appearPhase={9} duration={1.8} workflowPhase={workflowPhase} mounted={mounted} appearedEdgesRef={appearedEdgesRef} />
              <AnimatedEdge d="M 452 172 L 480 172 L 480 80 L 500 80" appearPhase={10} duration={2.2} workflowPhase={workflowPhase} mounted={mounted} appearedEdgesRef={appearedEdgesRef} />
              <AnimatedEdge d="M 584 80 L 600 80" appearPhase={12} duration={1.2} workflowPhase={workflowPhase} mounted={mounted} appearedEdgesRef={appearedEdgesRef} />
              <AnimatedEdge d="M 636 54 L 636 30 L 164 30 L 164 58" appearPhase={14} duration={2.5} workflowPhase={workflowPhase} mounted={mounted} appearedEdgesRef={appearedEdgesRef} />

              {/* LAYER 2: ALL NODES (on top of edges) */}
              {/* Phase 1: Input Node - shifted left */}
              <InputNode x={50} y={80} appearPhase={1} />

              {/* Phase 3: Agent 1 */}
              <AgentCard x={164} y={80} label="Agent 1" description="Processes initial request" appearPhase={3} />

              {/* Phase 7: Agent 3 & 4 with proper spacing */}
              <AgentCard x={184} y={172} label="Agent 3" description="Email processing agent" appearPhase={7} />
              <AgentCard x={408} y={172} label="Agent 4" description="Data processing agent" appearPhase={7} />

              {/* Phase 8: Gmail & HubSpot logos */}
              <GmailNode x={64} y={190} appearPhase={8} />
              <HubSpotNode x={478} y={220} appearPhase={8} />

              {/* Phase 11: Dashboard */}
              <DashboardNode x={542} y={80} appearPhase={11} />

              {/* Phase 13: Output */}
              <OutputNode x={636} y={80} appearPhase={13} />

              {/* LAYER 3: Agent 2 (Manager) - rendered last to appear on top of edges */}
              <ManagerAgentCard x={296} y={80} appearPhase={5} />

              {/* Phase 15: Feedback Loop Text - large and consistent with MANAGER */}
              {workflowPhase >= 15 && (
                <motion.text
                  x={400}
                  y={22}
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="#8B5CF6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  Feedback Loop
                </motion.text>
              )}
            </svg>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ============================================
// APP CARD - Production App Layer with Low-Fi Wireframe
// ============================================
function AppCard() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [messages, setMessages] = useState<Array<{ id: number; text: string; type: string; action?: string }>>([]);
  const cardRef = useRef<HTMLDivElement>(null);
  const animationTriggeredRef = useRef(false);
  const [graphAnimated, setGraphAnimated] = useState(false);
  const [metricValues, setMetricValues] = useState({ leads: 0, conversionRate: 0 });

  useEffect(() => {
    const checkDarkMode = () => setIsDark(document.documentElement.classList.contains('dark'));
    checkDarkMode();
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const chatMessages = [
    { id: 1, text: "What are today's analytics?", type: "user" },
    { id: 2, text: "Retrieving knowledge graph...", type: "agent", icon: "network" },
    { id: 3, text: "Dashboard data updated successfully", type: "system", action: "Updated database record", icon: "database" },
    { id: 4, text: "Send summary to the team", type: "user" },
    { id: 5, text: "Preparing email with analytics summary...", type: "agent" },
    { id: 6, text: "Email sent to 12 team members", type: "system", action: "Sent email notification", icon: "mail" },
  ];

  const metrics = [
    { label: "Leads Qualified", targetValue: 847, currentValue: metricValues.leads, icon: Target },
    { label: "Conversion Rate", targetValue: 24.3, currentValue: metricValues.conversionRate, suffix: "%", icon: TrendingUp },
  ];

  const chartData = [
    { label: "Mon", value: 28 },
    { label: "Tue", value: 42 },
    { label: "Wed", value: 55 },
    { label: "Thu", value: 78 },
    { label: "Fri", value: 93 },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll-triggered animation for graph, metrics, and messages
  useEffect(() => {
    if (!mounted || !cardRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: cardRef.current,
        start: "top center+=100",
        once: true,
        onEnter: () => {
          if (animationTriggeredRef.current) return;
          animationTriggeredRef.current = true;
          
          // Trigger graph animation
          setGraphAnimated(true);

          // Animate metric counters
          gsap.to(metricValues, {
            leads: 847,
            conversionRate: 24.3,
            duration: 1.5,
            ease: "power2.out",
            onUpdate: function() {
              setMetricValues({ 
                leads: Math.round(this.targets()[0].leads),
                conversionRate: parseFloat(this.targets()[0].conversionRate.toFixed(1))
              });
            }
          });

          // Sequential chat messages - triggered by scroll
          chatMessages.forEach((msg, index) => {
            setTimeout(() => {
              setMessages(prev => [...prev, msg]);
            }, index * 800);
          });
        }
      });
    }, cardRef);

    return () => ctx.revert();
  }, [mounted]);

  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      {/* Left: Production App Card (70%) */}
      <Card ref={cardRef} className="group relative overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500 w-full md:w-[70%]">
        <CardContent className="p-8">
          <div className="grid grid-cols-10 gap-4 h-[500px]">
            {/* Left: 60% - Low-Fi Wireframe with Metrics & Graph */}
            <div className="col-span-6 bg-background/50 rounded-xl border border-border/50 p-4 overflow-hidden">
              {/* macOS-style window header */}
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#FF5F57] hover:bg-[#FF5F57]/80 transition-colors cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-[#FFBD2E] hover:bg-[#FFBD2E]/80 transition-colors cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-[#28C840] hover:bg-[#28C840]/80 transition-colors cursor-pointer" />
                </div>
                <div className="text-xs text-muted-foreground ml-2">app.lyzr.ai</div>
              </div>

              {/* 2 Metric Cards */}
              <div className="grid grid-cols-2 gap-3 mb-3">
                {metrics.map((metric, index) => (
                  <motion.div
                    key={index}
                    className={`p-3 rounded-lg border bg-background/30 ${
                      index === 0 
                        ? 'border-primary/50' 
                        : 'border-border/30'
                    }`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.15 }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <metric.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div className="text-xs text-muted-foreground mb-1">{metric.label}</div>
                    <motion.div 
                      className="text-xl font-bold"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.15 }}
                    >
                      {typeof metric.currentValue === 'number' ? 
                        (Number.isInteger(metric.currentValue) ? 
                          metric.currentValue.toLocaleString() : 
                          metric.currentValue
                        ) : 
                        metric.currentValue
                      }
                      {metric.suffix && <span className="text-sm text-muted-foreground ml-1">{metric.suffix}</span>}
                    </motion.div>
                  </motion.div>
                ))}
              </div>

              {/* Animated Line Graph - Premium Stock Market Style */}
              <div className="bg-background/30 rounded-xl border border-border/30 p-4 h-[310px] flex flex-col">
                <div className="text-xs font-medium text-foreground mb-3 flex items-center justify-between">
                  <span>Campaign Performance</span>
                  <span className="text-[10px] text-muted-foreground">Last 5 weeks</span>
                </div>
                <div className="flex-1 relative pl-8 pb-6">
                  <svg className="w-full h-full" viewBox="0 0 450 220" preserveAspectRatio="none">
                    {/* Grid lines - horizontal */}
                    {[0, 20, 40, 60, 80, 100].map((y, i) => (
                      <line
                        key={`h-${i}`}
                        x1="40"
                        y1={200 - (y * 2)}
                        x2="450"
                        y2={200 - (y * 2)}
                        stroke="currentColor"
                        strokeWidth="0.5"
                        className="text-border/20"
                        strokeDasharray="4,4"
                      />
                    ))}
                    
                    {/* Y-axis */}
                    <line
                      x1="40"
                      y1="0"
                      x2="40"
                      y2="200"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-border/50"
                    />
                    
                    {/* X-axis */}
                    <line
                      x1="40"
                      y1="200"
                      x2="450"
                      y2="200"
                      stroke="currentColor"
                      strokeWidth="2"
                      className="text-border/50"
                    />
                    
                    {/* Y-axis labels */}
                    {[0, 20, 40, 60, 80, 100].map((y, i) => (
                      <text
                        key={`y-${i}`}
                        x="30"
                        y={205 - (y * 2)}
                        textAnchor="end"
                        fontSize="10"
                        fill="currentColor"
                        className="text-muted-foreground"
                      >
                        {y}
                      </text>
                    ))}
                    
                    {/* Gradient area fill under the line */}
                    <defs>
                      <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.01" />
                      </linearGradient>
                    </defs>
                    
                    {/* Area under line */}
                    <motion.path
                      d={`M 132 ${200 - (chartData[0].value * 2)} 
                          L 214 ${200 - (chartData[1].value * 2)} 
                          L 296 ${200 - (chartData[2].value * 2)} 
                          L 378 ${200 - (chartData[3].value * 2)} 
                          L 460 ${200 - (chartData[4].value * 2)} 
                          L 460 200 L 132 200 Z`}
                      fill="url(#lineGradient)"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: graphAnimated ? 1 : 0 }}
                      transition={{ duration: 0.6, delay: 1.2 }}
                    />
                    
                    {/* Main line */}
                    <motion.path
                      d={`M 132 ${200 - (chartData[0].value * 2)} 
                          L 214 ${200 - (chartData[1].value * 2)} 
                          L 296 ${200 - (chartData[2].value * 2)} 
                          L 378 ${200 - (chartData[3].value * 2)} 
                          L 460 ${200 - (chartData[4].value * 2)}`}
                      stroke="#8B5CF6"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ 
                        pathLength: graphAnimated ? 1 : 0,
                        opacity: graphAnimated ? 1 : 0
                      }}
                      transition={{ 
                        pathLength: { duration: 1.5, ease: "easeInOut" },
                        opacity: { duration: 0.3 }
                      }}
                    />
                    
                    {/* Data points */}
                    {chartData.map((item, index) => {
                      const xPos = 132 + (index * 82);
                      return (
                        <motion.g key={index}>
                          <motion.circle
                            cx={xPos}
                            cy={200 - (item.value * 2)}
                            r="6"
                            fill="#8B5CF6"
                            stroke="#0a0a0f"
                            strokeWidth="2.5"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ 
                              scale: graphAnimated ? 1 : 0,
                              opacity: graphAnimated ? 1 : 0
                            }}
                            transition={{ 
                              delay: 0.3 * index + 0.5,
                              duration: 0.4,
                              type: "spring",
                              stiffness: 300
                            }}
                          />
                          {/* X-axis labels */}
                          {graphAnimated && (
                            <motion.text
                              x={xPos}
                              y="215"
                              textAnchor="middle"
                              fontSize="10"
                              fill="currentColor"
                              className="text-muted-foreground"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.3 * index + 0.8 }}
                            >
                              {item.label}
                            </motion.text>
                          )}
                        </motion.g>
                      );
                    })}
                  </svg>
                </div>
              </div>
            </div>

            {/* Right: 40% - Agent Chat with Actions */}
            <div className="col-span-4 bg-background/50 rounded-xl border border-border/50 p-4 flex flex-col">
              <div className="text-sm font-medium mb-3">Agent Interface</div>
              <div className="flex-1 space-y-3 overflow-y-auto mb-3">
                <AnimatePresence>
                  {messages.map((msg: MessageProps) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-1"
                    >
                      <div className={`p-2.5 rounded text-xs flex items-center gap-2 ${
                        msg.type === 'user' 
                          ? 'bg-primary/10 text-primary ml-4' 
                          : msg.type === 'agent'
                          ? 'bg-muted/50 mr-4'
                          : 'bg-muted/30 mr-4'
                      }`}>
                        {msg.icon === "network" && <Network className="w-3 h-3 text-primary" />}
                        {msg.icon === "database" && <Database className="w-3 h-3 text-primary" />}
                        {msg.icon === "mail" && <Mail className="w-3 h-3 text-primary" />}
                        <span>{msg.text}</span>
                      </div>
                      {msg.action && (
                        <div className="flex items-center gap-1.5 ml-2">
                          <div className="w-1 h-1 rounded-full bg-primary/60" />
                          <div className="text-[10px] text-primary/70 font-medium">{msg.action}</div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
              
              {/* Input Box with Mic and Send Icons */}
              <div className="border-t border-border/50 pt-3">
                <div className="flex items-center gap-2 bg-background/80 rounded-lg border-2 border-primary/30 p-3 shadow-sm">
                  <input 
                    type="text" 
                    placeholder="Ask agent..."
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60 font-medium"
                  />
                  <div className="flex items-center gap-1">
                    <button className="p-2 hover:bg-primary/10 rounded transition-colors">
                      <Mic className="w-4 h-4 text-muted-foreground hover:text-primary transition-colors" />
                    </button>
                    <button className="p-2 bg-primary/10 hover:bg-primary/20 rounded transition-colors">
                      <Send className="w-4 h-4 text-primary" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Right: Production App Description (30%) */}
      <div className="flex-1 space-y-4 pt-8">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <img src={isDark ? "/architect-new-logo-white.png" : "/architect-new-logo-black.png"} alt="Lyzr" className="h-10 w-auto" />
            <h3 className="text-2xl font-bold text-foreground">Production App Layer</h3>
          </div>
          <p className="text-muted-foreground text-sm mb-6">
            Complete production-ready applications with UI, integrations, and real-time agent interaction
          </p>
          
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="text-primary mt-0.5">•</span>
              <span>Full-stack applications with modern UI and database integration</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-0.5">•</span>
              <span>Real-time agent orchestration with live data processing</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-0.5">•</span>
              <span>Enterprise-grade authentication and security built-in</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-0.5">•</span>
              <span>Seamless third-party integrations (Gmail, HubSpot, etc.)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-0.5">•</span>
              <span>Production-ready deployment with one-click publishing</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

// ============================================
// VISUAL-ONLY WRAPPER COMPONENTS
// ============================================
function PlanModeVisual() {
  const fullCard = <PlanModeCard />;
  return (
    <div className="[&>div]:!flex-col [&>div>div:last-child]:!hidden [&>div>div:first-child]:!w-full">
      {fullCard}
    </div>
  );
}

function AgenticLayerVisual() {
  const fullCard = <AgenticLayerCard />;
  return (
    <div className="[&>div]:!flex-col [&>div>div:last-child]:!hidden [&>div>div:first-child]:!w-full">
      {fullCard}
    </div>
  );
}

function AppVisual() {
  const fullCard = <AppCard />;
  return (
    <div className="[&>div]:!flex-col [&>div>div:last-child]:!hidden [&>div>div:first-child]:!w-full">
      {fullCard}
    </div>
  );
}

// ============================================
// MAIN EXPORT - Progressive Step Layout
// ============================================
export function ThreeCards() {
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const steps = [
    {
      id: 0,
      number: "01",
      title: "Plan Mode",
      description: "Architect analyzes requirements and generates a detailed plan with wireframes"
    },
    {
      id: 1,
      number: "02", 
      title: "Agentic Layer",
      description: "Orchestrates intelligent agents with workflows and data integration"
    },
    {
      id: 2,
      number: "03",
      title: "Production App",
      description: "Builds complete production-ready applications with UI and real-time features"
    }
  ];

  // Scroll detection - start from Plan Mode when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasStarted) {
            setHasStarted(true);
            setActiveStep(0);
            setProgress(0);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasStarted]);

  // Render visual-only component based on active step
  const renderActiveComponent = () => {
    switch (activeStep) {
      case 0:
        return <PlanModeVisual key="plan" />;
      case 1:
        return <AgenticLayerVisual key="agentic" />;
      case 2:
        return <AppVisual key="app" />;
      default:
        return <PlanModeVisual key="plan" />;
    }
  };

  // Auto-progression logic
  useEffect(() => {
    if (!hasStarted) return;
    
    setIsAnimating(true);
    
    // Start progress animation
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 100;
        }
        return prev + 1;
      });
    }, 80); // 8 seconds total (80ms * 100 = 8000ms)

    // After 8 seconds (animation complete) + 2 seconds wait = 10 seconds total
    const stepTimeout = setTimeout(() => {
      setProgress(0);
      setActiveStep((prev) => (prev + 1) % 3);
      setIsAnimating(false);
    }, 10000);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(stepTimeout);
    };
  }, [activeStep, hasStarted]);

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-3 text-xs">
            <Sparkles className="w-3 h-3 mr-1.5" />
            How It Works
          </Badge>
          <h2 className="text-2xl md:text-3xl font-semibold mb-3">
            Architect Plans. Orchestrates Agents. Builds UI.
          </h2>
          <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
            From concept to production-ready app in three progressive steps
          </p>
        </motion.div>

        {/* Main Layout: Progress Bar | Step Cards | Visual */}
        <div className="flex gap-8 items-start">
          {/* Vertical Progress Bar - Narrow Left Side */}
          <div className="flex-shrink-0 w-1 h-[600px] bg-border/30 rounded-full relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary via-primary to-primary/80 rounded-full"
              initial={{ height: "0%" }}
              animate={{ 
                height: `${(activeStep * 33.33) + (progress / 3)}%`
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            />
            {/* Step Indicators */}
            {[0, 1, 2].map((step) => (
              <div
                key={step}
                className={`absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 transition-all ${
                  step < activeStep 
                    ? "bg-primary border-primary scale-110" 
                    : step === activeStep
                    ? "bg-primary border-primary scale-125 shadow-lg shadow-primary/50"
                    : "bg-background border-border"
                }`}
                style={{ top: `${step * 33.33 + 16.5}%` }}
              />
            ))}
          </div>

          {/* Step Cards - 30% Width */}
          <div className="w-[30%] flex-shrink-0 space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                onClick={() => {
                  setActiveStep(step.id);
                  setProgress(0);
                }}
                className={`relative cursor-pointer rounded-xl border-2 p-6 transition-all duration-300 ${
                  activeStep === index
                    ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                    : "border-border/50 bg-background/50 hover:border-primary/50"
                }`}
                whileHover={{ scale: activeStep === index ? 1 : 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Number Badge */}
                <div className={`absolute -top-3 -left-3 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                  activeStep === index
                    ? "bg-primary text-primary-foreground shadow-lg"
                    : "bg-muted text-muted-foreground"
                }`}>
                  {step.number}
                </div>

                {/* Content */}
                <div className="pl-4">
                  <h3 className={`text-lg font-semibold mb-2 ${
                    activeStep === index ? "text-foreground" : "text-muted-foreground"
                  }`}>
                    {step.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {step.description}
                  </p>
                </div>

                {/* Active Indicator */}
                {activeStep === index && (
                  <motion.div
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Visual Display - 70% Width */}
          <div className="flex-1 min-h-[600px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="w-full"
              >
                {renderActiveComponent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
