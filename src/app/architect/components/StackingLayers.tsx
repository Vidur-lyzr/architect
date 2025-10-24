"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Pencil, CheckCircle2, Zap, Calendar, Mail, Database, Map, FileText } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Canvas Plan Mode Visual - Writing/Sketching Animation
function PlanModeVisual() {
  const [elements, setElements] = useState<Array<{ type: string; text: string; complete: boolean }>>([]);
  const canvasRef = useRef<HTMLDivElement>(null);

  const planElements = [
    { type: "title", text: "User Requirements", complete: false },
    { type: "item", text: "✏️ Sales dashboard for Q4 metrics", complete: false },
    { type: "item", text: "✏️ Real-time data visualization", complete: false },
    { type: "title", text: "System Architecture", complete: false },
    { type: "item", text: "✓ PostgreSQL database", complete: false },
    { type: "item", text: "✓ REST API endpoints", complete: false },
    { type: "item", text: "✓ React + TypeScript frontend", complete: false },
    { type: "title", text: "Agent Workflows", complete: false },
    { type: "item", text: "🤖 Data collection agent", complete: false },
    { type: "item", text: "🤖 Analysis agent", complete: false },
    { type: "item", text: "🤖 Notification agent", complete: false },
  ];

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < planElements.length) {
        setElements((prev) => {
          const newElements = [...prev, planElements[currentIndex]];
          return newElements;
        });
        
        // Mark as complete after a short delay
        setTimeout(() => {
          setElements((prev) =>
            prev.map((el, idx) =>
              idx === currentIndex ? { ...el, complete: true } : el
            )
          );
        }, 400);
        
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-900 dark:to-slate-950 rounded-lg p-8 min-h-[350px] border-2 border-dashed border-primary/30 overflow-hidden">
      {/* Animated Pencil */}
      <motion.div
        className="absolute top-4 right-4"
        animate={{
          rotate: [0, -10, 0],
          y: [0, -5, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <Pencil className="w-8 h-8 text-primary" />
      </motion.div>

      {/* Canvas Title */}
      <div className="mb-6">
        <h4 className="text-xl font-bold text-foreground/90 mb-2">Project Blueprint</h4>
        <div className="h-1 w-24 bg-gradient-to-r from-[#603BFC] to-[#A94FA1] rounded-full" />
      </div>

      {/* Writing Animation */}
      <div ref={canvasRef} className="space-y-4">
        <AnimatePresence>
          {elements.map((element, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20, scaleX: 0 }}
              animate={{ 
                opacity: element.complete ? 1 : 0.6,
                x: 0,
                scaleX: 1 
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className={`${
                element.type === "title"
                  ? "text-base font-bold text-foreground mt-4 border-b border-primary/20 pb-1"
                  : "text-sm text-foreground/80 ml-4 flex items-start gap-2"
              }`}
              style={{ transformOrigin: "left" }}
            >
              {element.type === "item" && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: element.complete ? 1 : 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                </motion.div>
              )}
              <span className={element.complete ? "" : "blur-[1px]"}>{element.text}</span>
              {!element.complete && (
                <motion.span
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block text-primary"
                >
                  |
                </motion.span>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Sketch Lines Background */}
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" style={{ zIndex: 0 }}>
        <motion.path
          d="M 50 50 Q 100 30 150 50"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 1 }}
        />
        <motion.path
          d="M 200 80 L 280 80"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 1.5 }}
        />
      </svg>
    </div>
  );
}

// Professional Workflow Diagram for Agentic Layer
function AgenticLayerVisual() {
  const [activeConnections, setActiveConnections] = useState<number[]>([]);

  useEffect(() => {
    // Animate connections sequentially
    const connections = [0, 1, 2, 3, 4, 5];
    connections.forEach((conn, index) => {
      setTimeout(() => {
        setActiveConnections((prev) => [...prev, conn]);
      }, index * 300);
    });
  }, []);

  const integrations = [
    { name: "Gmail", icon: Mail, color: "from-red-500 to-red-600", position: { top: "15%", left: "15%" } },
    { name: "Calendar", icon: Calendar, color: "from-blue-500 to-blue-600", position: { top: "15%", left: "50%", transform: "translateX(-50%)" } },
    { name: "Notion", icon: FileText, color: "from-slate-700 to-slate-800", position: { top: "15%", right: "15%" } },
    { name: "Drive", icon: Database, color: "from-green-500 to-green-600", position: { bottom: "15%", left: "15%" } },
    { name: "Maps", icon: Map, color: "from-yellow-500 to-yellow-600", position: { bottom: "15%", left: "50%", transform: "translateX(-50%)" } },
    { name: "Analytics", icon: Zap, color: "from-purple-500 to-purple-600", position: { bottom: "15%", right: "15%" } },
  ];

  return (
    <div className="relative bg-gradient-to-br from-slate-950/90 to-slate-900/90 dark:from-black/90 dark:to-slate-950/90 rounded-lg p-8 min-h-[400px] border border-primary/20 overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `
          linear-gradient(rgba(147, 51, 234, 0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(147, 51, 234, 0.1) 1px, transparent 1px)
        `,
        backgroundSize: "20px 20px"
      }} />

      {/* Central Orchestrator Node */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, ease: "backOut" }}
          className="relative"
        >
          {/* Pulsing Ring */}
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-[#603BFC] to-[#A94FA1]"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 0, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
          
          {/* Main Node */}
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#603BFC] to-[#A94FA1] shadow-2xl flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-slate-950 dark:bg-black flex flex-col items-center justify-center">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#603BFC] to-[#A94FA1]" />
              <span className="text-[10px] text-white mt-1 font-medium">Hub</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Integration Nodes */}
      {integrations.map((integration, index) => {
        const Icon = integration.icon;
        const isActive = activeConnections.includes(index);
        
        return (
          <motion.div
            key={integration.name}
            className="absolute z-10"
            style={integration.position}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <div className="relative">
              {/* Connection Line */}
              {isActive && (
                <motion.div
                  className="absolute top-1/2 left-1/2 w-1 h-1"
                  style={{
                    transformOrigin: "center",
                  }}
                >
                  <svg className="absolute" style={{ width: "300px", height: "300px", left: "-150px", top: "-150px" }}>
                    <motion.line
                      x1="150"
                      y1="150"
                      x2="150"
                      y2="150"
                      stroke="url(#lineGradient)"
                      strokeWidth="2"
                      initial={{ x2: 150, y2: 150 }}
                      animate={{
                        x2: index < 3 ? 150 : 150,
                        y2: index < 3 ? 200 : 100,
                      }}
                      transition={{ duration: 0.8 }}
                    />
                    <defs>
                      <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#603BFC" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#A94FA1" stopOpacity="0.6" />
                      </linearGradient>
                    </defs>
                  </svg>
                </motion.div>
              )}

              {/* Node */}
              <motion.div
                className={`w-16 h-16 rounded-lg bg-gradient-to-br ${integration.color} shadow-lg flex flex-col items-center justify-center cursor-pointer hover:scale-110 transition-transform`}
                whileHover={{ scale: 1.1 }}
              >
                <Icon className="w-6 h-6 text-white mb-1" />
                <span className="text-[9px] text-white font-medium">{integration.name}</span>
              </motion.div>

              {/* Pulsing Indicator */}
              {isActive && (
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400"
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                />
              )}
            </div>
          </motion.div>
        );
      })}

      {/* Workflow Panel */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 1.5 }}
        className="absolute right-6 top-6 bg-slate-900/80 dark:bg-black/80 backdrop-blur-sm rounded-lg p-4 border border-primary/30 min-w-[180px]"
      >
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-4 h-4 text-primary" />
          <h4 className="text-xs font-bold text-white">Active Workflow</h4>
        </div>
        <div className="space-y-2">
          {["Collect Data", "Process", "Analyze", "Notify"].map((step, index) => (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.8 + index * 0.2 }}
              className="flex items-center gap-2 text-xs text-slate-300"
            >
              <motion.div
                className={`w-5 h-5 rounded flex items-center justify-center ${
                  index <= activeConnections.length / 2
                    ? "bg-gradient-to-r from-[#603BFC] to-[#A94FA1]"
                    : "bg-slate-700"
                }`}
                animate={
                  index <= activeConnections.length / 2
                    ? { scale: [1, 1.1, 1] }
                    : {}
                }
                transition={{
                  duration: 1,
                  repeat: Infinity,
                }}
              >
                {index <= activeConnections.length / 2 && (
                  <CheckCircle2 className="w-3 h-3 text-white" />
                )}
              </motion.div>
              <span>{step}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

// Chat Interface Component for App (keeping this clean)
function AppVisual() {
  const [messages, setMessages] = useState<Array<{ role: string; text: string; activity?: string }>>([]);
  
  const chatMessages = [
    { role: "user", text: "Create Q4 sales dashboard" },
    { role: "agent", text: "I'll build that for you. Gathering data...", activity: "🔍 Querying database" },
    { role: "agent", text: "Dashboard is live with real-time metrics", activity: "✉️ Notification sent" },
  ];

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex < chatMessages.length) {
        setMessages((prev) => [...prev, chatMessages[currentIndex]]);
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-5 gap-4 h-[350px]">
      {/* App Preview */}
      <div className="col-span-3 bg-gradient-to-br from-slate-950/90 to-blue-950/30 dark:from-black/90 dark:to-blue-950/40 rounded-lg p-4 border border-primary/20 overflow-hidden">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800/50">
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <div className="w-2 h-2 rounded-full bg-yellow-500" />
            <div className="w-2 h-2 rounded-full bg-green-500" />
          </div>
          <span className="text-slate-500 text-xs ml-2">app.lyzr.ai</span>
        </div>
        <div className="space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="h-8 bg-gradient-to-r from-primary/20 to-primary/10 rounded flex items-center px-3"
          >
            <span className="text-xs font-medium text-foreground/80">Q4 Sales Dashboard</span>
          </motion.div>
          <div className="grid grid-cols-2 gap-2">
            {[0, 1].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.2 }}
                className="h-24 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg p-3 flex flex-col justify-between"
              >
                <div className="text-xs text-slate-400">Metric {i + 1}</div>
                <div className="text-2xl font-bold text-white">${(i + 1) * 42}K</div>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="h-20 bg-gradient-to-r from-slate-800/50 to-slate-700/50 rounded-lg p-3"
          >
            <div className="flex items-end gap-1 h-full">
              {[40, 60, 45, 80, 55, 90].map((height, i) => (
                <motion.div
                  key={i}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: 1.6 + i * 0.1 }}
                  className="flex-1 bg-gradient-to-t from-primary to-primary/50 rounded-t"
                  style={{ height: `${height}%`, transformOrigin: "bottom" }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Chat Interface */}
      <div className="col-span-2 bg-slate-950 dark:bg-black rounded-lg p-4 border border-primary/20 flex flex-col">
        <div className="text-xs font-medium text-slate-400 mb-3 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          Agent Chat
        </div>
        <div className="flex-1 space-y-3 overflow-hidden">
          <AnimatePresence>
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className={msg.role === "user" ? "text-right" : "text-left"}
              >
                <div
                  className={`inline-block px-3 py-2 rounded-lg text-xs max-w-[90%] ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-[#603BFC] to-[#A94FA1] text-white"
                      : "bg-slate-800 text-slate-200"
                  }`}
                >
                  {msg.text}
                </div>
                {msg.activity && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-[10px] text-purple-400 mt-1"
                  >
                    {msg.activity}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// Main StackingLayers Component
export function StackingLayers() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      id: "plan",
      number: "01",
      title: "Planning Phase",
      subtitle: "Blueprint & Architecture",
      description: "AI analyzes requirements and generates comprehensive technical plans",
      visual: <PlanModeVisual />,
      progress: "■ ○ ○",
      status: "Architecting your solution...",
    },
    {
      id: "agentic",
      number: "02",
      title: "Building Phase",
      subtitle: "Agent Orchestration",
      description: "Intelligent agents are deployed and connected with your infrastructure",
      visual: <AgenticLayerVisual />,
      progress: "■ ■ ○",
      status: "Connecting intelligent agents...",
    },
    {
      id: "app",
      number: "03",
      title: "Launch Phase",
      subtitle: "Production-Ready App",
      description: "Beautiful UI with real-time agent interactions, ready to deploy",
      visual: <AppVisual />,
      progress: "■ ■ ■",
      status: "Your app is ready to launch!",
    },
  ];

  useEffect(() => {
    const cards = cardsRef.current.filter((card): card is HTMLDivElement => card !== null);
    if (cards.length === 0) return;

    cards.forEach((card, index) => {
      const isLast = index === cards.length - 1;

      ScrollTrigger.create({
        trigger: card,
        start: "top top+=100",
        end: isLast ? "bottom top+=100" : () => `+=${card.offsetHeight * 0.8}`,
        pin: true,
        pinSpacing: false,
        onEnter: () => {
          setActiveStage(index);
          gsap.to(card, {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
          });
        },
        onLeave: () => {
          if (!isLast) {
            gsap.to(card, {
              scale: 0.95,
              opacity: 0.7,
              duration: 0.4,
              ease: "power2.in",
            });
          }
        },
        onEnterBack: () => {
          setActiveStage(index);
          gsap.to(card, {
            scale: 1,
            opacity: 1,
            duration: 0.4,
            ease: "power2.out",
          });
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <section id="layers" ref={containerRef} className="relative py-32 px-6">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-24">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Watch Your App{" "}
          <span className="bg-gradient-to-r from-[#603BFC] to-[#A94FA1] bg-clip-text text-transparent">
            Come to Life
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-xl text-muted-foreground max-w-3xl mx-auto"
        >
          From concept to production in three intelligent phases
        </motion.p>
      </div>

      {/* Progress Indicator */}
      <div className="fixed top-1/2 right-8 transform -translate-y-1/2 z-40 hidden lg:flex flex-col gap-8">
        {stages.map((stage, index) => (
          <div key={stage.id} className="relative flex items-center gap-4">
            <div className="text-right">
              <motion.div
                animate={{
                  opacity: activeStage === index ? 1 : 0,
                  x: activeStage === index ? 0 : 20,
                }}
                className="text-sm font-medium text-foreground whitespace-nowrap"
              >
                {stage.title}
              </motion.div>
            </div>
            <div className="relative">
              {/* Expanding Ring */}
              <motion.div
                animate={{
                  scale: activeStage === index ? [1, 1.5, 1] : 1,
                  opacity: activeStage === index ? [0.5, 0, 0.5] : 0,
                }}
                transition={{
                  duration: 2,
                  repeat: activeStage === index ? Infinity : 0,
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-[#603BFC] to-[#A94FA1]"
              />
              {/* Stage Number */}
              <motion.div
                animate={{
                  scale: activeStage === index ? 1.2 : 1,
                }}
                className={`relative w-12 h-12 rounded-full flex items-center justify-center font-bold transition-colors ${
                  activeStage >= index
                    ? "bg-gradient-to-r from-[#603BFC] to-[#A94FA1] text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {stage.number}
              </motion.div>
            </div>
            {/* Connector Line */}
            {index < stages.length - 1 && (
              <div className="absolute top-full left-[50%] transform -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-primary/50 to-transparent">
                <motion.div
                  animate={{
                    opacity: activeStage > index ? [0.5, 1, 0.5] : 0.2,
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: activeStage > index ? Infinity : 0,
                  }}
                  className="w-full h-2 bg-gradient-to-b from-[#603BFC] to-[#A94FA1]"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Stacking Cards */}
      <div className="max-w-6xl mx-auto space-y-12">
        {stages.map((stage, index) => (
          <div
            key={stage.id}
            ref={(el) => {
              cardsRef.current[index] = el;
            }}
            className="will-change-transform"
            style={{
              zIndex: stages.length - index,
            }}
          >
            <Card className="bg-card/95 backdrop-blur-xl border-primary/20 shadow-2xl overflow-hidden">
              <div className="p-8 md:p-12">
                {/* Card Header */}
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <motion.div
                        animate={{
                          scale: activeStage === index ? [1, 1.1, 1] : 1,
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: activeStage === index ? Infinity : 0,
                        }}
                        className="text-4xl font-bold bg-gradient-to-r from-[#603BFC] to-[#A94FA1] bg-clip-text text-transparent"
                      >
                        {stage.number}
                      </motion.div>
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold">{stage.title}</h3>
                        <p className="text-muted-foreground">{stage.subtitle}</p>
                      </div>
                    </div>
                  </div>
                  <motion.div
                    animate={{
                      opacity: activeStage === index ? 1 : 0.5,
                    }}
                    className="text-2xl font-mono"
                  >
                    {stage.progress}
                  </motion.div>
                </div>

                <p className="text-lg text-foreground/80 mb-8">{stage.description}</p>

                {/* Visual */}
                <div className="mb-6">{stage.visual}</div>

                {/* Status */}
                <motion.div
                  animate={{
                    opacity: activeStage === index ? [0.6, 1, 0.6] : 0.4,
                  }}
                  transition={{
                    duration: 2,
                    repeat: activeStage === index ? Infinity : 0,
                  }}
                  className="text-sm text-center text-muted-foreground font-medium"
                >
                  {stage.status}
                </motion.div>
              </div>
            </Card>
          </div>
        ))}
      </div>

      {/* Spacer for scroll */}
      <div className="h-[50vh]" />
    </section>
  );
}
