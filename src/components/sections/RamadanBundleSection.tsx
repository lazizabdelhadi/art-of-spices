"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Maximize2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  X,
  ZoomIn,
} from "lucide-react";
import { GoldenDustButton } from "@/components/animations/GoldenDustButton";
import { SmokeLayer } from "@/components/animations/SmokeLayer";
import { SpiceParticles } from "@/components/animations/SpiceParticles";
import { RAMADAN_BUNDLE } from "@/data/products";
import { useCart } from "@/context/CartContext";

export function RamadanBundleSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { openOrderModalForRamadan, addRamadanBundle, lastAddedId } = useCart();

  const currentImage = RAMADAN_BUNDLE.images[activeIndex];
  const justAdded = lastAddedId === RAMADAN_BUNDLE.id;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <section
      id="ramadan-bundle"
      className="relative overflow-hidden bg-gradient-to-b from-spice-dark via-spice-chocolate/45 to-spice-dark py-20 sm:py-28"
    >
      {/* Golden Ambient Glow & Spice Atmosphere */}
      <SmokeLayer intensity="medium" />
      <SpiceParticles showBotanicals density="normal" />

      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[720px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(232,170,53,0.45), rgba(217,130,34,0.18), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-spice-turmeric/45 bg-spice-saffron/15 px-4 py-1.5 text-xs sm:text-sm font-bold text-spice-turmeric shadow-amber-glow">
            <Sparkles className="h-4 w-4" />
            <span>{RAMADAN_BUNDLE.badgeAr}</span>
          </span>

          <h2 className="mt-5 text-3xl sm:text-5xl font-extrabold text-spice-cream">
            {RAMADAN_BUNDLE.nameAr}
          </h2>

          <p className="mt-3 text-xl sm:text-2xl font-bold text-gold-gradient">
            {RAMADAN_BUNDLE.headlineAr}
          </p>

          <p className="mt-3 text-base sm:text-lg text-spice-beige font-tajawal">
            {RAMADAN_BUNDLE.descriptionAr}
          </p>
        </motion.div>

        {/* Main Showcase Card */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center rounded-[2.25rem] border border-spice-turmeric/30 bg-spice-dark/80 p-5 sm:p-8 lg:p-10 shadow-[0_24px_80px_-20px_rgba(217,130,34,0.28)] backdrop-blur-md">
          {/* Interactive Image Gallery (Both Real Photos) */}
          <div className="lg:col-span-6 space-y-4">
            <div
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
              onClick={() => setLightboxOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setLightboxOpen(true);
                }
              }}
              aria-label="تكبير صورة تجميعة التوابل الرمضانية"
              className="group relative aspect-[4/4.3] w-full cursor-zoom-in overflow-hidden rounded-[1.75rem] border border-spice-turmeric/35 bg-spice-chocolate/70 shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-spice-turmeric"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImage.src}
                  initial={{ opacity: 0.4, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35 }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={currentImage.src}
                    alt={currentImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover transition-transform duration-300 ease-out"
                    style={{
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      transform: isZoomed ? "scale(1.42)" : "scale(1)",
                    }}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Top Overlay Badges */}
              <div className="pointer-events-none absolute top-4 right-4 left-4 flex items-center justify-between">
                <span className="rounded-full bg-spice-dark/80 px-3.5 py-1.5 text-xs font-bold text-spice-turmeric border border-spice-turmeric/40 backdrop-blur-md">
                  {RAMADAN_BUNDLE.savingsLabelAr}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-spice-dark/75 px-3 py-1.5 text-xs text-spice-cream backdrop-blur-md">
                  <ZoomIn className="h-3.5 w-3.5 text-spice-turmeric" />
                  <span className="hidden sm:inline">مرّر للتكبير أو اضغط</span>
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-spice-dark/95 via-spice-dark/55 to-transparent p-5">
                <p className="text-sm font-bold text-spice-turmeric">
                  {currentImage.label}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-spice-cream/90">
                  {currentImage.caption}
                </p>
              </div>
            </div>

            {/* Thumbnail Switcher */}
            <div className="grid grid-cols-2 gap-3">
              {RAMADAN_BUNDLE.images.map((img, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`group flex items-center gap-3 rounded-2xl border p-2.5 text-right transition ${
                      isActive
                        ? "border-spice-turmeric bg-spice-chocolate/90 shadow-amber-glow"
                        : "border-spice-beige/20 bg-spice-chocolate/40 hover:border-spice-turmeric/50"
                    }`}
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={img.src}
                        alt={img.label}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p
                        className={`truncate text-xs sm:text-sm font-bold ${
                          isActive ? "text-spice-turmeric" : "text-spice-cream"
                        }`}
                      >
                        {img.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-spice-beige/80">
                        صورة حقيقية للمنتج
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Commercial Details & Purchase Interaction */}
          <div className="lg:col-span-6 space-y-6">
            {/* Pricing Showcase */}
            <div className="rounded-3xl border border-spice-turmeric/35 bg-gradient-to-br from-spice-chocolate/90 to-spice-dark p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold text-spice-beige">
                    السعر الترويجي الخاص
                  </span>
                  <div className="mt-1 flex items-baseline gap-4">
                    <span className="text-4xl sm:text-5xl font-extrabold text-spice-turmeric">
                      {RAMADAN_BUNDLE.priceDzd} DA
                    </span>
                    <span className="text-xl sm:text-2xl font-medium text-spice-beige/60 line-through">
                      {RAMADAN_BUNDLE.originalPriceDzd} DA
                    </span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 rounded-2xl border border-spice-olive/50 bg-spice-olive/25 px-4 py-2.5 text-sm font-bold text-spice-cream">
                  <Tag className="h-4 w-4 text-spice-turmeric" />
                  <span>{RAMADAN_BUNDLE.savingsLabelAr}</span>
                </div>
              </div>
            </div>

            {/* Spices visibly included in the collection */}
            <div>
              <h3 className="text-sm sm:text-base font-bold text-spice-cream mb-3">
                التوابل المتوفرة في التجميعة (كما يظهر على العبوات):
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {RAMADAN_BUNDLE.visibleContentsAr.map((spice) => (
                  <div
                    key={spice}
                    className="flex items-center gap-2 rounded-xl border border-spice-beige/15 bg-spice-chocolate/50 px-3 py-2 text-xs sm:text-sm text-spice-cream/95"
                  >
                    <span className="h-2 w-2 rounded-full bg-spice-turmeric shrink-0" />
                    <span className="truncate">{spice}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quantity & CTA Buttons */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-spice-beige/15 bg-spice-chocolate/40 px-4 py-3">
                <span className="text-sm font-semibold text-spice-cream">
                  اختر الكمية المطلوبة:
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="إنقاص الكمية"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-spice-beige/25 bg-spice-dark text-spice-cream transition hover:border-spice-turmeric hover:text-spice-turmeric"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-lg font-bold text-spice-turmeric">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="زيادة الكمية"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-spice-beige/25 bg-spice-dark text-spice-cream transition hover:border-spice-turmeric hover:text-spice-turmeric"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <div className="text-sm text-spice-beige">
                  المجموع الفرعي:{" "}
                  <strong className="text-spice-turmeric">
                    {(RAMADAN_BUNDLE.priceDzd * quantity).toLocaleString("en-US")} DA
                  </strong>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <GoldenDustButton
                  type="button"
                  variant="primary"
                  onClick={() => openOrderModalForRamadan(quantity)}
                  className="flex-1 py-4 text-base"
                >
                  <Sparkles className="h-5 w-5" />
                  <span>اطلب التجميعة الآن</span>
                </GoldenDustButton>

                <GoldenDustButton
                  type="button"
                  variant="secondary"
                  onClick={() => addRamadanBundle(quantity)}
                  className="sm:w-auto px-6 py-4"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-5 w-5 text-spice-turmeric" />
                      <span>تمت الإضافة للسلة</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-5 w-5 text-spice-turmeric" />
                      <span>أضف إلى السلة</span>
                    </>
                  )}
                </GoldenDustButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Fullscreen Zoom Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-label="معاينة مكبرة لصورة التجميعة"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="إغلاق المعاينة"
              className="absolute top-5 left-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-spice-beige/30 bg-spice-dark text-spice-cream hover:border-spice-turmeric hover:text-spice-turmeric"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-spice-turmeric/40 bg-spice-dark"
            >
              <div className="relative aspect-[4/4.5] w-full">
                <Image
                  src={currentImage.src}
                  alt={currentImage.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-spice-beige/15 px-5 py-3 text-sm">
                <span className="text-spice-cream font-bold">
                  {currentImage.label}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) =>
                      prev === 0 ? RAMADAN_BUNDLE.images.length - 1 : 0
                    )
                  }
                  className="inline-flex items-center gap-1.5 text-spice-turmeric hover:underline"
                >
                  <Maximize2 className="h-4 w-4" />
                  <span>عرض الصورة الأخرى</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
