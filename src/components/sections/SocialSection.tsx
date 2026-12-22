"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Play } from "lucide-react";
import { GoldenDustButton } from "@/components/animations/GoldenDustButton";
import { SITE_CONFIG } from "@/config/site";

function TikTokIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2 6.34 6.34 0 0 0 9.49 21.5a6.34 6.34 0 0 0 6.34-6.34V8.76a8.18 8.18 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.19Z" />
    </svg>
  );
}

export function SocialSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-spice-dark via-spice-chocolate/40 to-spice-dark py-20 sm:py-24 border-t border-spice-beige/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="grid grid-cols-1 items-center gap-10 rounded-[2.25rem] border border-spice-turmeric/30 bg-spice-chocolate/55 p-6 sm:p-10 lg:grid-cols-12 shadow-card-dark"
        >
          {/* Copy & Official TikTok CTA */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-right">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-spice-turmeric/40 bg-spice-dark/80 px-4 py-1.5 text-xs sm:text-sm font-bold text-spice-turmeric">
              <TikTokIcon className="h-4 w-4" />
              <span dir="ltr">{SITE_CONFIG.links.tiktokHandle}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-spice-cream">
              تابعونا واكتشفوا عالم ART OF SPICES
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-spice-beige font-tajawal max-w-xl mx-auto lg:mx-0">
              شاهدوا تحضيراتنا، تشكيلات التوابل الجديدة، وأفكار التنظيم والطبخ
              مباشرة على حسابنا الرسمي في TikTok.
            </p>

            <div className="pt-2 flex justify-center lg:justify-start">
              <a
                href={SITE_CONFIG.links.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GoldenDustButton variant="primary" className="px-7 py-3.5">
                  <TikTokIcon className="h-5 w-5" />
                  <span>تابعونا على TikTok</span>
                  <ExternalLink className="h-4 w-4" />
                </GoldenDustButton>
              </a>
            </div>
          </div>

          {/* Visual TikTok Frame Showcase using real brand images */}
          <div className="lg:col-span-5 flex items-center justify-center gap-4">
            <a
              href={SITE_CONFIG.links.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="زيارة حساب ART OF SPICES على TikTok"
              className="group relative w-44 sm:w-52 aspect-[9/14] overflow-hidden rounded-[1.75rem] border-2 border-spice-turmeric/45 bg-spice-dark shadow-2xl transition-transform duration-300 hover:-translate-y-2"
            >
              <Image
                src={SITE_CONFIG.assets.ramadanPackagesImage}
                alt="معاينة حساب ART OF SPICES على TikTok"
                fill
                sizes="220px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-spice-dark/90 via-spice-dark/20 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-spice-dark/80 text-spice-turmeric border border-spice-turmeric/50 backdrop-blur-md transition-transform group-hover:scale-110">
                  <Play className="h-5 w-5 fill-current" />
                </span>
              </div>
              <div className="absolute bottom-3 inset-x-3 text-center">
                <span className="text-xs font-bold text-spice-cream" dir="ltr">
                  {SITE_CONFIG.links.tiktokHandle}
                </span>
              </div>
            </a>

            <a
              href={SITE_CONFIG.links.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="مشاهدة تشكيلة العلب على TikTok"
              className="group hidden sm:block relative w-40 aspect-[9/14] translate-y-4 overflow-hidden rounded-[1.75rem] border border-spice-beige/30 bg-spice-dark shadow-xl transition-transform duration-300 hover:-translate-y-1"
            >
              <Image
                src={SITE_CONFIG.assets.ramadanJarsImage}
                alt="تشكيلة علب التوابل ART OF SPICES"
                fill
                sizes="180px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-spice-dark/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 inset-x-3 text-center">
                <span className="text-[11px] font-semibold text-spice-turmeric">
                  تجميعة رمضان
                </span>
              </div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
