"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";
import type { GlassIntensity } from "@/lib/types";

interface LiquidGlassCardProps {
  children: ReactNode;
  className?: string;
  intensity?: GlassIntensity;
  /** Disable the shimmer hover animation */
  disableShimmer?: boolean;
}

const blurMap: Record<GlassIntensity, string> = {
  light: "8px",
  medium: "16px",
  heavy: "24px",
};

const bgMap: Record<GlassIntensity, string> = {
  light: "rgba(255,255,255,0.06)",
  medium: "rgba(255,255,255,0.10)",
  heavy: "rgba(255,255,255,0.15)",
};

/**
 * Reusable liquid-glass card component.
 *
 * Features:
 * - Configurable backdrop blur intensity
 * - Semi-transparent background with rim-lighting border
 * - Hover shimmer effect (liquid glass)
 * - Framer Motion entrance + hover lift
 */
export default function LiquidGlassCard({
  children,
  className = "",
  intensity = "medium",
  disableShimmer = false,
}: LiquidGlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, scale: 1.01 }}
      className={`group relative overflow-hidden rounded-3xl border border-white/[0.12] ${className}`}
      style={{
        background: bgMap[intensity],
        backdropFilter: `blur(${blurMap[intensity]})`,
        WebkitBackdropFilter: `blur(${blurMap[intensity]})`,
        boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
        transform: "translateZ(0)",
      }}
    >
      {/* Rim light — top edge highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.2) 50%, transparent)",
        }}
      />

      {/* Text legibility overlay */}
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-black/[0.12]" />

      {/* Shimmer effect on hover */}
      {!disableShimmer && (
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{
            background:
              "linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.06) 50%, transparent 70%)",
            backgroundSize: "200% 100%",
            animation: "shimmer 2s ease-in-out infinite",
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
