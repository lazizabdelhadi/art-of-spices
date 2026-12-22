"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BrandCrestSvg,
  CardamomPodSvg,
  CinnamonStickSvg,
  SaffronThreadSvg,
  StarAniseSvg,
} from "@/components/animations/SpiceBotanicals";

const SESSION_KEY = "art_of_spices_intro_seen_v1";

export function CinematicIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    try {
      const alreadySeen = window.sessionStorage.getItem(SESSION_KEY);
      if (alreadySeen === "1") {
        return;
      }
      setVisible(true);
      const timer = window.setTimeout(() => {
        window.sessionStorage.setItem(SESSION_KEY, "1");
        setVisible(false);
      }, 3300);

      return () => window.clearTimeout(timer);
    } catch {
      return;
    }
  }, [prefersReducedMotion]);

  const handleSkip = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeInOut" } }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-spice-dark"
          role="dialog"
          aria-label="مقدمة ART OF SPICES"
        >
          {/* Ambient radial ember glow */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.25, opacity: 0.7 }}
            transition={{ duration: 1.8, ease: "easeOut" }}
            className="pointer-events-none absolute h-[520px] w-[520px] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(217,130,34,0.4) 0%, rgba(232,170,53,0.14) 40%, rgba(36,20,14,0) 75%)",
            }}
          />

          {/* Spice powder & aromatic smoke cloud */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: [0.7, 1.15, 1.3], opacity: [0, 0.55, 0.25] }}
            transition={{ duration: 2.8, ease: "easeOut" }}
            className="pointer-events-none absolute h-[380px] w-[620px] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(ellipse at center, rgba(246,233,210,0.22) 0%, rgba(217,130,34,0.18) 45%, transparent 72%)",
            }}
          />

          {/* Floating spices moving across the screen */}
          <motion.div
            initial={{ x: -140, y: 40, opacity: 0, rotate: -35 }}
            animate={{ x: 80, y: -30, opacity: [0, 0.85, 0.5], rotate: 12 }}
            transition={{ duration: 2.6, ease: "easeOut" }}
            className="pointer-events-none absolute top-[20%] left-[15%]"
          >
            <CinnamonStickSvg className="w-16 h-16 sm:w-20 sm:h-20" />
          </motion.div>

          <motion.div
            initial={{ x: 140, y: -40, opacity: 0, rotate: 20 }}
            animate={{ x: -70, y: 35, opacity: [0, 0.85, 0.5], rotate: -18 }}
            transition={{ duration: 2.5, delay: 0.15, ease: "easeOut" }}
            className="pointer-events-none absolute bottom-[22%] right-[16%]"
          >
            <StarAniseSvg className="w-14 h-14 sm:w-18 sm:h-18" />
          </motion.div>

          <motion.div
            initial={{ x: 90, y: 60, opacity: 0 }}
            animate={{ x: -40, y: -25, opacity: [0, 0.8, 0.45] }}
            transition={{ duration: 2.4, delay: 0.25, ease: "easeOut" }}
            className="pointer-events-none absolute top-[26%] right-[20%]"
          >
            <CardamomPodSvg className="w-11 h-11 sm:w-14 sm:h-14" />
          </motion.div>

          <motion.div
            initial={{ x: -80, y: -40, opacity: 0 }}
            animate={{ x: 45, y: 30, opacity: [0, 0.85, 0.55] }}
            transition={{ duration: 2.4, delay: 0.2, ease: "easeOut" }}
            className="pointer-events-none absolute bottom-[25%] left-[18%]"
          >
            <SaffronThreadSvg className="w-14 h-14" />
          </motion.div>

          {/* Center ART OF SPICES reveal + golden light beam */}
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            <motion.div
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4"
            >
              <BrandCrestSvg className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-[0_0_25px_rgba(232,170,53,0.45)]" />
            </motion.div>

            <div className="relative overflow-hidden py-2 px-4">
              <motion.h1
                initial={{ opacity: 0, y: 18, letterSpacing: "0.35em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.18em" }}
                transition={{ duration: 1.0, delay: 0.65, ease: "easeOut" }}
                className="font-display text-4xl sm:text-6xl font-bold tracking-[0.18em] text-gold-gradient"
              >
                ART OF SPICES
              </motion.h1>

              {/* Golden light passing through the logo */}
              <motion.div
                initial={{ x: "-130%" }}
                animate={{ x: "140%" }}
                transition={{ duration: 1.15, delay: 1.45, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-spice-turmeric/75 to-transparent blur-[2px]"
              />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.15 }}
              className="mt-2 text-base sm:text-xl text-spice-beige font-tajawal"
            >
              عالم من النكهات... يبدأ من هنا
            </motion.p>
          </div>

          {/* Skip button */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 sm:bottom-auto sm:top-6 sm:left-6 sm:translate-x-0 rounded-full border border-spice-beige/30 bg-spice-chocolate/70 px-5 py-2 text-xs sm:text-sm text-spice-cream backdrop-blur-md transition hover:border-spice-turmeric hover:text-spice-turmeric focus:outline-none focus-visible:ring-2 focus-visible:ring-spice-turmeric"
          >
            تخطي المقدمة
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
