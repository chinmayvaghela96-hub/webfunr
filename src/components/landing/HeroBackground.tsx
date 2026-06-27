"use client";

import { motion } from "framer-motion";

/**
 * Animated gradient mesh background.
 * Four large, slowly orbiting blurred gradient blobs
 * create an organic, living backdrop for the hero section.
 */
export default function HeroBackground() {
  return (
    <div
      className="absolute inset-0 overflow-hidden -z-10"
      aria-hidden="true"
    >
      {/* Base dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-wf-indigo-deep via-wf-indigo to-wf-indigo-deep" />

      {/* Blob 1 — Top-left indigo/purple */}
      <motion.div
        className="animate-float-blob absolute -top-[20%] -left-[10%] h-[600px] w-[600px] rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(circle, var(--mesh-1) 0%, transparent 70%)",
          filter: "blur(80px)",
          transform: "translateZ(0)",
        }}
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -80, 40, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Blob 2 — Top-right purple/magenta */}
      <motion.div
        className="animate-float-blob-delayed absolute -top-[10%] right-[5%] h-[500px] w-[500px] rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle, var(--mesh-2) 0%, transparent 70%)",
          filter: "blur(80px)",
          transform: "translateZ(0)",
        }}
        animate={{
          x: [0, -50, 30, 0],
          y: [0, 60, -30, 0],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Blob 3 — Center-bottom pink/fuchsia */}
      <motion.div
        className="animate-float-blob-slow absolute bottom-[5%] left-[30%] h-[450px] w-[450px] rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, var(--mesh-3) 0%, transparent 70%)",
          filter: "blur(100px)",
          transform: "translateZ(0)",
        }}
        animate={{
          x: [0, 40, -60, 0],
          y: [0, -40, 50, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Blob 4 — Lower-right gold accent */}
      <motion.div
        className="absolute bottom-[15%] right-[10%] h-[350px] w-[350px] rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(circle, var(--mesh-4) 0%, transparent 70%)",
          filter: "blur(80px)",
          transform: "translateZ(0)",
        }}
        animate={{
          x: [0, -30, 50, 0],
          y: [0, 50, -20, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Noise grain overlay for texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
