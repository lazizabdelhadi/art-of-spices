"use client";

import React from "react";
import { motion } from "framer-motion";

interface GoldenDustButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  children: React.ReactNode;
  className?: string;
}

export function GoldenDustButton({
  variant = "primary",
  children,
  className = "",
  ...rest
}: GoldenDustButtonProps) {
  const variantStyles =
    variant === "primary"
      ? "bg-gradient-to-l from-spice-saffron via-spice-turmeric to-spice-saffron text-spice-dark font-bold shadow-amber-glow hover:shadow-[0_14px_38px_-6px_rgba(232,170,53,0.55)]"
      : variant === "secondary"
        ? "bg-spice-chocolate/90 text-spice-cream border border-spice-turmeric/40 hover:border-spice-turmeric hover:bg-spice-chocolate"
        : "bg-transparent text-spice-cream border border-spice-beige/40 hover:border-spice-turmeric hover:text-spice-turmeric";

  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.015 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-sm sm:text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-spice-turmeric disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles} ${className}`}
      {...(rest as Record<string, unknown>)}
    >
      {/* Golden spice dust shimmer sweep on hover */}
      <span
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gold-shimmer opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100"
        aria-hidden="true"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}
