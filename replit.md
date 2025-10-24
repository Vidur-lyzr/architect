# Lyzr AI - Next.js Application

## Overview
This Next.js application is a premium, interactive landing page for "Architect" - Lyzr AI's new agentic app building platform. It aims to showcase Lyzr AI's capabilities through advanced UI/UX, achieving an Awwwards-level design. The project's main purpose is to present "Architect" as a sophisticated and innovative platform for building agentic applications, emphasizing its planning, orchestration, and real-time interaction features, ultimately highlighting Lyzr AI's market potential and vision.

## User Preferences
- Quality is paramount - professional, premium, Awwwards-level design
- Use Lyzr branding consistently (purple gradients, Switzer font)
- Show "building process" narrative - construction toward final product, not just separate steps
- All animations must be smooth, professional, and interactive

## System Architecture
The application is built with Next.js 15.5.0 (App Router), React 19.1.0, and TypeScript 5, utilizing Tailwind CSS 4 for styling with dark mode support. UI components are built using Radix UI primitives and shadcn/ui.

**UI/UX Decisions:**
- **Royal Dark Mode:** Deep black backgrounds (`#0a0a0f`, `#121218`), whitish text, and professional grays.
- **Purple-Only Accents:** Strict adherence to Lyzr's purple palette (`#603BFC`, `#a855f7`, `#9333ea`) for all accents.
- **Interactive Animations:** Extensive use of Framer Motion for UI transitions and GSAP with ScrollTrigger for advanced scroll-triggered animations.
- **Vertical Card Layout:** Key feature cards are stacked vertically (`space-y-8`).
- **"Building Process" Narrative:** Incorporates stage numbers with expanding rings, pulsing dots on flow connectors, filling progress bars, and scroll-triggered stage activations.

**Technical Implementations & Feature Specifications:**
- **Default Route:** The root path `/` redirects automatically to `/architect`.
- **Branding:** Dynamic logo switching based on dark/light mode:
    - Dark mode: architect-logo-new.png, architect-by-lyzr-white.png, lyzr-icon-white.png
    - Light mode: architect-logo-black.png, architect-by-lyzr-black.png, lyzr-icon-black.png
    - All components use MutationObserver to detect theme changes and update logos in real-time
- **Navigation:** Large Architect.new logo (h-16) in top-left with priority loading and theme-aware rendering (architect-new-logo-white.png for dark mode, architect-new-logo-black.png for light mode).
- **HeroSection:** 
    - Displays "Architect by Lyzr" logo prominently above headline (h-[6.3rem], using architect-by-lyzr-hero-white.png for dark mode, architect-by-lyzr-hero-black.png for light mode)
    - Increased spacing (mb-8) between logo and headline for better visual balance
    - Hero headline: "World's first Agentic App builder" (text-4xl/5xl)
    - Subheadline integrates Lyzr logo inline: "with complete control over the intelligent agentic layer with [Lyzr icon] Studio"
    - Royal Premium "Request Beta Access" CTA button:
        - Purplish border (#8b5cf6) with purple glow shadow effect
        - Animated shimmer effect - white gradient sweeps across button every 3 seconds (infinite loop with 2s delay)
        - Switzer font family (uppercase, tracking-wide)
        - Subtle scale effect on hover (1.02)
        - Overflow hidden for shimmer animation
    - Dialog/Modal component that opens on CTA click, displaying Notion form iframe (https://lyzr.notion.site/ebd/29640f4a0e9a8090a96dc8a251db5d89) for beta access requests
    - Terminal-style typewriter animation below CTA:
        - Loops through agentic app scenarios (HR automation, e-commerce personalization, financial analytics, marketing optimization)
        - Fixed width container with proper text wrapping (whitespace-pre-wrap, break-words)
        - Prevents horizontal expansion with flex layout and flex-shrink-0 on $ prompt
- **ThreeCards Component:** Progressive step layout with Awwwards-level interactive animations for three key stages:
    - Section heading: "Architect Plans. Orchestrates Agents. Builds UI." with subtitle "From concept to production-ready app in three progressive steps"
    - **Layout Structure:** Horizontal tri-column layout with:
        - Narrow vertical progress bar (w-1) on left with three step indicators that fill based on active step and animation progress
        - 30% width step cards in middle showing numbered steps (01, 02, 03) with titles and descriptions, clickable to navigate
        - 70% width visual display on right showing active step's animation/interface (visual-only wrapper components hide description columns)
    - **Scroll-Triggered Start:** IntersectionObserver detects when section enters viewport (30% threshold) and starts from Plan Mode (step 0)
    - **Auto-Progression:** 10-second cycle per step (8s animation + 2s pause) with infinite loop through all three steps, only starts after section is viewed
    - **Visual-Only Wrappers:** PlanModeVisual, AgenticLayerVisual, AppVisual components use CSS selectors to hide description columns and show only the card visuals
    - All card headings use Lyzr logo (architect-new-logo-white.png for dark mode, architect-new-logo-black.png for light mode)
    - **Plan Mode Card:** Features a professional blueprint canvas with fixed dimensions, spring physics, SVG connections, and a split-view design showing a terminal with typewriter animation and a wireframe canvas with animated elements. Tick/cross marks appear above wireframes. "Knowledge Graph Required" and "Integration with Gmail" tags appear below the wireframes with typewriter animation effects.
    - **Agentic Layer Card:** Employs a GSAP-powered workflow diagram with a 7-phase sequential animation showcasing data packet flow along SVG paths. It includes differentiated professional nodes (Input, Output, various Agents, Manager with badge, Gmail, HubSpot) and clean elbowed edge connections with purple gradients and dotted styling. Input, Dashboard, and Output node labels are always white (#FFFFFF) in both dark and light modes for consistency. Animated dotted edges continuously visualize data flow with dual-layer flow animation for continuous data flow visualization. Optimized for smooth, orchestrated fade animations using opacity transitions and ref-based tracking to prevent re-renders.
    - **Production App Card:** Presents a split-view interface with an animated dashboard and real-time chat messages, displaying activity tags for agent actions, marketing metrics, and an animated bar graph (28→93 trend). The agent input box includes mic and send arrow icons grouped together on the right side within the component for better visual cohesion. It features a 70/30 layout structure for visual and content sections.
- **Component Architecture:** Key components include `HeroSection`, `ThreeCards` (comprising `PlanModeCard`, `AgenticLayerCard`, `AppCard`), `Navigation`, `Footer`, and `CursorRibbon`.
- **Footer:** Minimalist design with Architect logo (theme-dependent: architect-new-logo-white.png for dark mode, architect-new-logo-black.png for light mode) on the left and two CTA buttons on the right: "Visit Lyzr" (https://www.lyzr.ai/) with outline style and "Lyzr Studio" (https://studio.lyzr.ai/) with solid primary button. Both buttons include arrow icons and open in new tabs.
- **Interactive Cursor Ribbon:** A subtle purple gradient ribbon that follows the cursor with smooth physics (1600px, reduced opacity: 0.15-0.20). Visible only in the hero section with scroll detection that fades it out when scrolling past 90% viewport height.
- **Development & Deployment:** 
    - Development server runs on port 5000 from the `lyzr-boilerplate` subdirectory
    - Deployment configured for autoscale with proper subdirectory handling via wrapper scripts:
        - Build: `build.sh` (handles `cd lyzr-boilerplate && npm install && npm run build`)
        - Run: `start.sh` (handles `cd lyzr-boilerplate && npm start`)
    - Project structure uses `lyzr-boilerplate` as the main application directory
    - Wrapper scripts in root directory ensure deployment commands execute in correct subdirectory

## External Dependencies
- **Frameworks/Libraries:** Next.js, React, TypeScript, Tailwind CSS, PostCSS, Radix UI, shadcn/ui.
- **Animation Libraries:** Framer Motion, GSAP (with ScrollTrigger, MotionPathPlugin).
- **Icons:** Lucide React.
- **Forms:** React Hook Form.
- **Charts:** Recharts.
- **Tables:** TanStack Table.
- **Drag & Drop:** DnD Kit.
