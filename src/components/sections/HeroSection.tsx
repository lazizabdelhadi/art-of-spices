"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDownLeft, Sparkles, Truck, ShieldCheck } from "lucide-react";
import { GoldenDustButton } from "@/components/animations/GoldenDustButton";
import { SmokeLayer } from "@/components/animations/SmokeLayer";
import { SpiceParticles } from "@/components/animations/SpiceParticles";
import { SITE_CONFIG } from "@/config/site";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const imageParallaxY = useTransform(scrollY, [0, 700], [0, 55]);
  const textParallaxY = useTransform(scrollY, [0, 700], [0, 28]);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-spice-dark pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Layered Warm Oriental Spice Market Lighting */}
      <div
        className="pointer-events-none absolute inset-0 bg-spice-radial"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 spice-grain opacity-75"
        aria-hidden="true"
      />

      {/* Atmospheric Smoke & Spice Particle System */}
      <SmokeLayer intensity="rich" />
      <SpiceParticles showBotanicals density="normal" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Copy Column (RTL Right) */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: textParallaxY }}
          className="lg:col-span-6 text-center lg:text-right"
        >
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="inline-flex items-center gap-2 rounded-full border border-spice-turmeric/35 bg-spice-chocolate/75 px-4 py-1.5 text-xs sm:text-sm text-spice-turmeric backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>أصالة التوابل الشرقية • جودة مختارة بعناية</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12 }}
            className="mt-6 text-4xl font-extrabold leading-[1.22] text-spice-cream sm:text-5xl lg:text-6xl"
          >
            عالم من النكهات...{" "}
            <span className="text-gold-gradient block sm:inline">
              يبدأ من هنا
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24 }}
            className="mt-5 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-spice-beige font-tajawal"
          >
            اكتشف أجود أنواع التوابل والأعشاب، واجعل لكل وصفة نكهتها الخاصة.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <a href="#products">
              <GoldenDustButton variant="primary" className="px-7 py-4">
                <span>اكتشف منتجاتنا</span>
                <ArrowDownLeft className="h-4 w-4" />
              </GoldenDustButton>
            </a>

            <a href="#ramadan-bundle">
              <GoldenDustButton variant="secondary" className="px-7 py-4">
                <Sparkles className="h-4 w-4 text-spice-turmeric" />
                <span>اكتشف عروض رمضان</span>
              </GoldenDustButton>
            </a>
          </motion.div>

          {/* Trust & Service Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.52 }}
            className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 max-w-lg mx-auto lg:mx-0"
          >
            <div className="flex items-center gap-3 rounded-2xl border border-spice-beige/15 bg-spice-chocolate/45 px-4 py-3 backdrop-blur-sm">
              <Truck className="h-5 w-5 shrink-0 text-spice-turmeric" />
              <span className="text-xs sm:text-sm text-spice-cream/90">
                التوصيل متوفر إلى جميع بلديات ولاية سيدي بلعباس
              </span>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-spice-olive/35 bg-spice-olive/15 px-4 py-3 backdrop-blur-sm">
              <ShieldCheck className="h-5 w-5 shrink-0 text-spice-turmeric" />
              <span className="text-xs sm:text-sm text-spice-cream/90">
                تغليف محكم يحفظ النكهة والرائحة الطبيعية
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Visual Showcase Column using the TWO REAL ART OF SPICES Photos */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: imageParallaxY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            {/* Warm Golden Halo */}
            <div
              className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-gradient-to-tr from-spice-saffron/25 via-spice-turmeric/15 to-transparent blur-2xl"
              aria-hidden="true"
            />

            {/* Primary Real Photo Frame */}
            <div className="relative overflow-hidden rounded-[2rem] border border-spice-turmeric/30 bg-spice-chocolate/60 p-2.5 shadow-card-dark">
              <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[1.5rem]">
                <Image
                  src={SITE_CONFIG.assets.ramadanPackagesImage}
                  alt="تشكيلة توابل ART OF SPICES الفاخرة"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-spice-dark/80 via-transparent to-spice-dark/15" />

                <div className="absolute bottom-4 right-4 left-4 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-spice-saffron px-3 py-1 text-xs font-bold text-spice-dark">
                      عرض رمضان المميز
                    </span>
                    <p className="mt-1.5 text-sm sm:text-base font-bold text-spice-cream">
                      تجميعة التوابل الرمضانية
                    </p>
                  </div>
                  <div className="rounded-xl border border-spice-turmeric/40 bg-spice-dark/85 px-3.5 py-2 text-center backdrop-blur-md">
                    <span className="block text-[11px] text-spice-beige line-through">
                      2200 DA
                    </span>
                    <span className="block text-base sm:text-lg font-extrabold text-spice-turmeric">
                      2000 DA
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Overlapping Real Photo Card */}
            <motion.div
              animate={
                prefersReducedMotion ? undefined : { y: [0, -8, 0] }
              }
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:block absolute -bottom-6 -left-5 w-44 md:w-48 overflow-hidden rounded-2xl border-2 border-spice-turmeric/45 bg-spice-dark p-1.5 shadow-2xl"
            >
              <div className="relative aspect-[3/3.6] overflow-hidden rounded-xl">
                <Image
                  src={SITE_CONFIG.assets.ramadanJarsImage}
                  alt="علب التوابل المنظمة من ART OF SPICES"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-spice-dark/90 to-transparent p-2">
                  <span className="block text-[11px] font-semibold text-spice-cream text-center">
                    تنظيم وأناقة في مطبخك
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
