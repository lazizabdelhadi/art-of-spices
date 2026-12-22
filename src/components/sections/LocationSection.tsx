"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { GoldenDustButton } from "@/components/animations/GoldenDustButton";
import { BrandCrestSvg } from "@/components/animations/SpiceBotanicals";
import { SITE_CONFIG } from "@/config/site";

export function LocationSection() {
  const hasEmbed = Boolean(SITE_CONFIG.links.googleMapsEmbedUrl);

  return (
    <section
      id="location"
      className="relative overflow-hidden bg-spice-dark py-20 sm:py-28 border-t border-spice-beige/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-spice-turmeric">
            <MapPin className="h-4 w-4" />
            <span>موقع المحل</span>
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-spice-cream">
            زورونا في محلنا
          </h2>
          <p className="mt-3 text-sm sm:text-base text-spice-beige font-tajawal">
            يسعدنا استقبالكم في متجر ART OF SPICES بولاية سيدي بلعباس أو إرشادكم
            مباشرة عبر خرائط Google.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-spice-turmeric/35 bg-spice-chocolate/60 shadow-card-dark"
        >
          <div className="relative h-[380px] sm:h-[440px] w-full overflow-hidden">
            {hasEmbed ? (
              <iframe
                src={SITE_CONFIG.links.googleMapsEmbedUrl}
                title="موقع محل ART OF SPICES على خرائط Google"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            ) : (
              /* Google Maps-inspired stylized dark cartography stage using the exact supplied Maps link */
              <div className="relative h-full w-full bg-[#1C120E]">
                {/* Stylized road & block grid inspired by Google Maps dark mode */}
                <svg
                  viewBox="0 0 1200 500"
                  preserveAspectRatio="xMidYMid slice"
                  className="h-full w-full opacity-55"
                  aria-hidden="true"
                >
                  <rect width="1200" height="500" fill="#1E130E" />
                  <g stroke="#3B2418" strokeWidth="14">
                    <path d="M-40 120 L1240 180" />
                    <path d="M-40 310 L1240 260" />
                    <path d="M240 -20 L180 520" />
                    <path d="M620 -20 L660 520" />
                    <path d="M960 -20 L890 520" />
                  </g>
                  <g stroke="#D98222" strokeOpacity="0.28" strokeWidth="4">
                    <path d="M-40 220 Q420 190 640 250 T1240 215" fill="none" />
                    <path d="M440 -20 Q560 210 640 250 T780 520" fill="none" />
                  </g>
                  <circle
                    cx="600"
                    cy="240"
                    r="110"
                    fill="#E8AA35"
                    fillOpacity="0.06"
                    stroke="#E8AA35"
                    strokeOpacity="0.25"
                    strokeDasharray="6 6"
                  />
                </svg>

                {/* Custom Spice-Leaf / Jar Location Marker */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <a
                    href={SITE_CONFIG.links.googleMapsShortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex flex-col items-center focus:outline-none"
                    aria-label="افتح الموقع على Google Maps"
                  >
                    <span className="absolute -inset-6 rounded-full bg-spice-saffron/25 blur-xl transition duration-500 group-hover:scale-125" />
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-spice-turmeric bg-spice-dark shadow-[0_12px_32px_rgba(217,130,34,0.55)] transition-transform duration-300 group-hover:-translate-y-1.5">
                      <BrandCrestSvg className="h-11 w-11" />
                    </div>
                    <div className="mt-1 h-4 w-1 rounded-full bg-spice-turmeric" />
                    <span className="mt-2 rounded-full border border-spice-turmeric/40 bg-spice-dark/90 px-4 py-1 text-xs font-bold text-spice-cream backdrop-blur-md">
                      ART OF SPICES — اضغط لفتح الاتجاهات
                    </span>
                  </a>
                </div>
              </div>
            )}

            {/* Floating Location Information Card */}
            <div className="pointer-events-auto absolute bottom-4 right-4 left-4 sm:left-auto sm:w-[370px] rounded-2xl border border-spice-turmeric/35 bg-spice-dark/92 p-5 shadow-2xl backdrop-blur-md">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-spice-saffron/20 text-spice-turmeric">
                  <Navigation className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-base font-bold text-spice-cream">
                    محل ART OF SPICES
                  </h3>
                  <p className="mt-1 text-xs text-spice-beige/90">
                    ولاية سيدي بلعباس — متاح عبر خرائط Google مباشرة
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <a
                  href={SITE_CONFIG.links.googleMapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <GoldenDustButton variant="primary" className="w-full py-3 text-sm">
                    <span>افتح الموقع على Google Maps</span>
                    <ExternalLink className="h-4 w-4" />
                  </GoldenDustButton>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
