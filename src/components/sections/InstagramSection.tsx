"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Instagram } from "lucide-react";
import { GoldenDustButton } from "@/components/animations/GoldenDustButton";
import { SITE_CONFIG } from "@/config/site";

export function InstagramSection() {
  return (
    <section
      id="instagram"
      className="relative overflow-hidden bg-gradient-to-b from-spice-dark via-spice-chocolate/45 to-spice-dark py-20 sm:py-24 border-t border-spice-beige/10"
    >
      {/* Subtle warm Instagram-inspired ambient glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[620px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(232,170,53,0.4) 0%, rgba(217,130,34,0.22) 45%, transparent 72%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="grid grid-cols-1 items-center gap-10 rounded-[2.25rem] border border-spice-turmeric/30 bg-gradient-to-br from-spice-chocolate/60 via-spice-dark/85 to-spice-chocolate/55 p-6 sm:p-10 lg:grid-cols-12 shadow-card-dark"
        >
          {/* Copy & Official Instagram CTA */}
          <div className="lg:col-span-7 lg:order-2 space-y-5 text-center lg:text-right">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-spice-turmeric/40 bg-spice-dark/80 px-4 py-1.5 text-xs sm:text-sm font-bold text-spice-turmeric shadow-sm">
              <Instagram className="h-4 w-4" />
              <span dir="ltr">{SITE_CONFIG.links.instagramHandle}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-spice-cream">
              تابعونا واكتشفوا عالم ART OF SPICES
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-spice-beige font-tajawal max-w-xl mx-auto lg:mx-0">
              اكتشفوا أحدث منتجاتنا من التوابل والأعشاب الطبيعية، أفكار الوصفات
              والتنسيق اليومي، وكل مستجداتنا مباشرة على حسابنا الرسمي في
              Instagram.
            </p>

            <div className="pt-2 flex justify-center lg:justify-start">
              <a
                href={SITE_CONFIG.links.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GoldenDustButton variant="primary" className="px-7 py-3.5">
                  <Instagram className="h-5 w-5" />
                  <span>تابعونا على Instagram</span>
                  <ExternalLink className="h-4 w-4" />
                </GoldenDustButton>
              </a>
            </div>
          </div>

          {/* Portrait Instagram Preview Showcase using existing brand images */}
          <div className="lg:col-span-5 lg:order-1 flex items-center justify-center gap-4">
            <a
              href={SITE_CONFIG.links.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="زيارة حساب ART OF SPICES على Instagram"
              className="group relative w-44 sm:w-52 aspect-[9/14] overflow-hidden rounded-[1.75rem] border-2 border-spice-turmeric/45 bg-spice-dark shadow-[0_20px_50px_-15px_rgba(217,130,34,0.35)] transition-transform duration-300 hover:-translate-y-2"
            >
              <Image
                src={SITE_CONFIG.assets.ramadanJarsImage}
                alt="معاينة حساب ART OF SPICES على Instagram"
                fill
                sizes="220px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-spice-dark/95 via-spice-dark/25 to-spice-dark/55" />

              {/* Instagram-inspired top profile bar */}
              <div className="absolute top-3 inset-x-3 flex items-center gap-2 rounded-full border border-spice-turmeric/30 bg-spice-dark/75 px-2.5 py-1.5 backdrop-blur-md">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-spice-saffron via-spice-turmeric to-spice-cream p-[1.5px]">
                  <span className="flex h-full w-full items-center justify-center rounded-full bg-spice-dark text-spice-turmeric">
                    <Instagram className="h-3.5 w-3.5" />
                  </span>
                </span>
                <span
                  className="truncate text-[11px] font-bold text-spice-cream"
                  dir="ltr"
                >
                  {SITE_CONFIG.links.instagramHandle}
                </span>
              </div>

              {/* Center clickable Instagram medallion */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-spice-turmeric/50 bg-spice-dark/80 text-spice-turmeric backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-spice-turmeric group-hover:shadow-amber-glow">
                  <Instagram className="h-5 w-5" />
                </span>
              </div>

              {/* Bottom hover overlay */}
              <div className="absolute bottom-3 inset-x-3 text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-spice-chocolate/80 px-3 py-1 text-[11px] font-semibold text-spice-turmeric border border-spice-turmeric/25 backdrop-blur-sm">
                  <span>استكشف الحساب</span>
                  <ExternalLink className="h-3 w-3" />
                </span>
              </div>
            </a>

            <a
              href={SITE_CONFIG.links.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تشكيلة التوابل الرمضانية على Instagram"
              className="group hidden sm:block relative w-40 aspect-[9/14] translate-y-4 overflow-hidden rounded-[1.75rem] border border-spice-beige/30 bg-spice-dark shadow-xl transition-transform duration-300 hover:-translate-y-1"
            >
              <Image
                src={SITE_CONFIG.assets.ramadanPackagesImage}
                alt="تشكيلة منتجات ART OF SPICES على Instagram"
                fill
                sizes="180px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-spice-dark/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 inset-x-3 text-center">
                <span className="text-[11px] font-semibold text-spice-turmeric">
                  تشكيلة التوابل
                </span>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
