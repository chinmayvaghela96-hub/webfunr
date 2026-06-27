"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { NAV_ITEMS } from "@/lib/mock-data";

const navVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const linkHover = {
  rest: { scaleX: 0 },
  hover: {
    scaleX: 1,
    transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className="fixed top-0 inset-x-0 z-50"
    >
      <nav className="glass-panel mx-auto mt-4 max-w-7xl rounded-2xl px-6 py-3 flex items-center justify-between">
        {/* ── Logo ── */}
        <a href="/" className="flex items-center gap-2 group">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-wf-gold/20 border border-wf-gold/30">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-wf-gold"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </span>
          <span className="text-lg font-semibold tracking-tight text-wf-cream group-hover:text-wf-gold transition-colors duration-300">
            WebFurn
          </span>
        </a>

        {/* ── Desktop Links ── */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <motion.a
                href={item.href}
                className="relative text-sm text-wf-cream/70 hover:text-wf-cream transition-colors duration-200"
                initial="rest"
                whileHover="hover"
                animate="rest"
              >
                {item.label}
                <motion.span
                  variants={linkHover}
                  className="absolute -bottom-1 left-0 right-0 h-px bg-wf-gold origin-left"
                />
              </motion.a>
            </li>
          ))}
        </ul>

        {/* ── Desktop CTA ── */}
        <motion.a
          href="/studio"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="hidden md:inline-flex items-center gap-2 rounded-xl bg-wf-gold/10 border border-wf-gold/30 px-5 py-2 text-sm font-medium text-wf-gold hover:bg-wf-gold/20 transition-colors duration-300"
        >
          <span>Start Designing</span>
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </motion.a>

        {/* ── Mobile Hamburger ── */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden relative z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5"
          aria-label="Toggle navigation menu"
        >
          <div className="flex flex-col gap-1.5">
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
              className="block h-px w-5 bg-wf-cream"
              transition={{ duration: 0.3 }}
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-px w-5 bg-wf-cream"
              transition={{ duration: 0.2 }}
            />
            <motion.span
              animate={
                mobileOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }
              }
              className="block h-px w-5 bg-wf-cream"
              transition={{ duration: 0.3 }}
            />
          </div>
        </button>
      </nav>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card-elevated md:hidden mx-4 mt-2 p-6"
          >
            <ul className="flex flex-col gap-4">
              {NAV_ITEMS.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-base text-wf-cream/80 hover:text-wf-gold transition-colors"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href="/studio"
              className="mt-6 block text-center rounded-xl bg-wf-gold/15 border border-wf-gold/30 py-3 text-sm font-medium text-wf-gold"
            >
              Start Designing →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
