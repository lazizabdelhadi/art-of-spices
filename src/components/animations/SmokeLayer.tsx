"use client";

import React from "react";

interface SmokeLayerProps {
  intensity?: "subtle" | "medium" | "rich";
  className?: string;
}

export function SmokeLayer({
  intensity = "medium",
  className = "",
}: SmokeLayerProps) {
  const opacityClass =
    intensity === "rich"
      ? "opacity-60"
      : intensity === "medium"
        ? "opacity-40"
        : "opacity-25";

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${opacityClass} ${className}`}
      aria-hidden="true"
    >
      {/* Warm saffron aroma plume */}
      <div
        className="absolute -top-24 right-[-10%] h-[420px] w-[520px] rounded-full blur-3xl animate-smoke-drift"
        style={{
          background:
            "radial-gradient(circle, rgba(217,130,34,0.28) 0%, rgba(216,190,153,0.08) 45%, transparent 72%)",
        }}
      />
      {/* Golden turmeric incense cloud */}
      <div
        className="absolute top-1/3 left-[-8%] h-[380px] w-[460px] rounded-full blur-3xl animate-smoke-drift"
        style={{
          animationDelay: "-5s",
          animationDuration: "18s",
          background:
            "radial-gradient(circle, rgba(232,170,53,0.22) 0%, rgba(56,32,21,0.16) 50%, transparent 75%)",
        }}
      />
      {/* Soft cream aromatic mist */}
      <div
        className="hidden sm:block absolute bottom-0 right-1/4 h-[340px] w-[520px] rounded-full blur-3xl animate-smoke-drift"
        style={{
          animationDelay: "-9s",
          animationDuration: "20s",
          background:
            "radial-gradient(circle, rgba(246,233,210,0.12) 0%, rgba(217,130,34,0.08) 50%, transparent 76%)",
        }}
      />
    </div>
  );
}
