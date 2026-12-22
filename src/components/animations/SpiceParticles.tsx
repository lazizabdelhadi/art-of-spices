"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CardamomPodSvg,
  CinnamonStickSvg,
  SaffronThreadSvg,
  StarAniseSvg,
} from "@/components/animations/SpiceBotanicals";

interface DustSpec {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

const DUST_SPECS: DustSpec[] = [
  { id: 1, x: 8, y: 18, size: 4, duration: 9, delay: 0, color: "#E8AA35" },
  { id: 2, x: 22, y: 72, size: 3, duration: 11, delay: 1.2, color: "#D98222" },
  { id: 3, x: 35, y: 34, size: 5, duration: 10, delay: 0.6, color: "#F6E9D2" },
  { id: 4, x: 48, y: 82, size: 3.5, duration: 12, delay: 2.1, color: "#E8AA35" },
  { id: 5, x: 64, y: 24, size: 4, duration: 9.5, delay: 1.7, color: "#D98222" },
  { id: 6, x: 76, y: 66, size: 5, duration: 13, delay: 0.4, color: "#E8AA35" },
  { id: 7, x: 88, y: 30, size: 3, duration: 10.5, delay: 2.6, color: "#F6E9D2" },
  { id: 8, x: 92, y: 78, size: 4, duration: 11.5, delay: 1.1, color: "#D98222" },
  { id: 9, x: 14, y: 50, size: 3, duration: 14, delay: 3.0, color: "#E8AA35" },
  { id: 10, x: 56, y: 14, size: 4, duration: 12.5, delay: 0.9, color: "#D8BE99" },
];

interface SpiceParticlesProps {
  showBotanicals?: boolean;
  density?: "low" | "normal";
  className?: string;
}

export function SpiceParticles({
  showBotanicals = true,
  density = "normal",
  className = "",
}: SpiceParticlesProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

  if (prefersReducedMotion) {
    return null;
  }

  const maxDust = isMobile ? 5 : density === "low" ? 6 : 10;
  const visibleDust = DUST_SPECS.slice(0, maxDust);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {/* Golden dust motes */}
      {visibleDust.map((mote) => (
        <motion.span
          key={mote.id}
          className="absolute rounded-full will-change-transform"
          style={{
            left: `${mote.x}%`,
            top: `${mote.y}%`,
            width: mote.size,
            height: mote.size,
            backgroundColor: mote.color,
            boxShadow: `0 0 ${mote.size * 3}px ${mote.color}`,
          }}
          animate={{
            y: [-10, -34, -10],
            x: [-6, 8, -6],
            opacity: [0.25, 0.85, 0.25],
            scale: [0.9, 1.25, 0.9],
          }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Floating botanical spices (Cinnamon, Cardamom, Star Anise, Saffron) */}
      {showBotanicals && (
        <>
          <motion.div
            className="absolute top-[14%] right-[6%] opacity-45 will-change-transform"
            animate={{
              y: [0, -16, 0],
              rotate: [-6, 8, -6],
            }}
            transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <CinnamonStickSvg className="w-12 h-12 md:w-16 md:h-16 drop-shadow-lg" />
          </motion.div>

          <motion.div
            className="absolute bottom-[18%] left-[5%] opacity-50 will-change-transform"
            animate={{
              y: [0, 14, 0],
              rotate: [0, -12, 0],
            }}
            transition={{
              duration: 9.5,
              delay: 1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <CardamomPodSvg className="w-9 h-9 md:w-12 md:h-12 drop-shadow-md" />
          </motion.div>

          {!isMobile && (
            <>
              <motion.div
                className="absolute top-[22%] left-[9%] opacity-40 will-change-transform"
                animate={{
                  y: [0, -18, 0],
                  rotate: [0, 22, 0],
                }}
                transition={{
                  duration: 11,
                  delay: 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <StarAniseSvg className="w-12 h-12 md:w-14 md:h-14 drop-shadow-lg" />
              </motion.div>

              <motion.div
                className="absolute bottom-[24%] right-[11%] opacity-55 will-change-transform"
                animate={{
                  y: [0, -12, 0],
                  x: [0, 10, 0],
                  rotate: [-4, 10, -4],
                }}
                transition={{
                  duration: 7.5,
                  delay: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <SaffronThreadSvg className="w-11 h-11 md:w-14 md:h-14" />
              </motion.div>
            </>
          )}
        </>
      )}
    </div>
  );
}
