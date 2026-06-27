"use client";

import { motion } from "framer-motion";
import HeroBackground from "./HeroBackground";
import LiquidGlassCard from "./LiquidGlassCard";

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/**
 * Hero Section
 *
 * Full-viewport hero with animated gradient mesh background,
 * a floating liquid-glass CTA card, decorative glass orbs,
 * and staggered Framer Motion entrance animations.
 */
export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 pt-24 pb-16">
      <HeroBackground />

      <div className="relative z-10 mx-auto max-w-6xl w-full flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        {/* ── Left: Copy ── */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="flex-1 text-center lg:text-left"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="inline-block mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-wf-gold/25 bg-wf-gold/10 px-4 py-1.5 text-xs font-medium text-wf-gold tracking-wide uppercase">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-wf-gold opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-wf-gold" />
              </span>
              AI-Powered Spatial Design
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight"
          >
            Your Space.{" "}
            <span className="bg-gradient-to-r from-wf-gold via-wf-gold-light to-wf-gold bg-clip-text text-transparent">
              Reimagined
            </span>{" "}
            by AI.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-wf-cream/60 leading-relaxed"
          >
            Upload a photo of any room. Watch AI build a 3D digital twin.
            Redesign the interior through natural conversation — then shop every
            piece, delivered to your door.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
          >
            {/* Primary CTA */}
            <motion.a
              href="/studio"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="glow-button inline-flex items-center gap-2 rounded-2xl bg-wf-gold px-7 py-3.5 text-sm font-semibold text-wf-indigo-deep shadow-lg shadow-wf-gold/20"
            >
              Start Designing
              <svg
                viewBox="0 0 16 16"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </motion.a>

            {/* Secondary CTA */}
            <motion.a
              href="/catalog"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-medium text-wf-cream/80 hover:bg-white/10 hover:text-wf-cream transition-colors duration-300 backdrop-blur-sm"
            >
              Explore Furniture
            </motion.a>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex items-center gap-6 justify-center lg:justify-start text-xs text-wf-cream/40"
          >
            <span className="flex items-center gap-1.5">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Privacy-first AI
            </span>
            <span className="h-3 w-px bg-white/15" />
            <span className="flex items-center gap-1.5">
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <path d="M8 21h8M12 17v4" />
              </svg>
              Works on any device
            </span>
            <span className="h-3 w-px bg-white/15" />
            <span>No download required</span>
          </motion.div>
        </motion.div>

        {/* ── Right: Floating CTA Card ── */}
        <div className="flex-1 w-full max-w-md lg:max-w-lg">
          <LiquidGlassCard intensity="heavy" className="p-8 sm:p-10">
            <div className="space-y-6">
              {/* Card header */}
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-wf-gold/15 border border-wf-gold/25">
                  <svg
                    className="h-5 w-5 text-wf-gold"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0022 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-wf-cream">
                    3D Room Scanner
                  </h3>
                  <p className="text-xs text-wf-cream/50">
                    Powered by spatial AI
                  </p>
                </div>
              </div>

              {/* Mock scan preview */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-white/5">
                <div className="absolute inset-0 flex items-center justify-center striped-bg">
                  <div className="text-center space-y-3">
                    <motion.div
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-wf-gold/15 border border-wf-gold/25"
                    >
                      <svg
                        className="h-7 w-7 text-wf-gold"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="M21 15l-5-5L5 21" />
                      </svg>
                    </motion.div>
                    <p className="text-xs text-wf-cream/50">
                      Drop a room photo or click to scan
                    </p>
                  </div>
                </div>

                {/* Scanning line animation */}
                <motion.div
                  className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-wf-gold/60 to-transparent"
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              </div>

              {/* Feature bullets */}
              <ul className="grid grid-cols-2 gap-3 text-xs text-wf-cream/60">
                {[
                  "AI Room Detection",
                  "3D Digital Twin",
                  "Chat to Redesign",
                  "Shop Curated Picks",
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-wf-gold/15">
                      <svg
                        className="h-2.5 w-2.5 text-wf-gold"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path d="M3 8l3 3 7-7" />
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </LiquidGlassCard>

          {/* Floating glass orbs — decorative */}
          <motion.div
            className="absolute -top-6 -right-6 h-24 w-24 rounded-full border border-white/10 bg-white/5 backdrop-blur-md hidden lg:block"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(0)" }}
          />
          <motion.div
            className="absolute -bottom-4 -left-8 h-16 w-16 rounded-full border border-wf-gold/15 bg-wf-gold/5 backdrop-blur-md hidden lg:block"
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            style={{ transform: "translateZ(0)" }}
          />
        </div>
      </div>
    </section>
  );
}
