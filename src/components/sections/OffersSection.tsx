"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Sparkles, Tag } from "lucide-react";
import { GoldenDustButton } from "@/components/animations/GoldenDustButton";
import { RAMADAN_BUNDLE } from "@/data/products";
import { useCart } from "@/context/CartContext";

export function OffersSection() {
  const { openOrderModalForRamadan } = useCart();

  return (
    <section
      id="offers"
      className="relative overflow-hidden bg-gradient-to-b from-spice-dark to-spice-chocolate/50 py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="spice-divider mb-14" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative overflow-hidden rounded-[2rem] border border-spice-turmeric/35 bg-gradient-to-l from-spice-chocolate via-spice-dark to-spice-chocolate p-6 sm:p-10 shadow-card-dark"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-spice-saffron/20 border border-spice-saffron/45 px-4 py-1 text-xs sm:text-sm font-bold text-spice-turmeric">
                <Flame className="h-4 w-4 text-spice-saffron" />
                <span>عروضنا الحصرية</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-spice-cream">
                عرض رمضان على تجميعة التوابل الكاملة
              </h2>

              <p className="text-sm sm:text-base text-spice-beige leading-relaxed font-tajawal">
                احصلوا على تجميعة التوابل الرمضانية بسعر عرض خاص{" "}
                <strong className="text-spice-turmeric">2000 DA</strong> بدلاً من{" "}
                <span className="line-through text-spice-beige/70">2200 DA</span>{" "}
                مع توفير{" "}
                <strong className="text-spice-cream">200 دج</strong> مباشرة.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <GoldenDustButton
                  type="button"
                  variant="primary"
                  onClick={() => openOrderModalForRamadan(1)}
                >
                  <Sparkles className="h-4 w-4" />
                  <span>استفد من العرض واطلب الآن</span>
                </GoldenDustButton>

                <span className="inline-flex items-center gap-2 rounded-full border border-spice-olive/50 bg-spice-olive/20 px-4 py-2 text-xs sm:text-sm font-semibold text-spice-cream">
                  <Tag className="h-4 w-4 text-spice-turmeric" />
                  <span>وفّر 200 دج</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              {RAMADAN_BUNDLE.images.map((img) => (
                <div
                  key={img.src}
                  className="relative aspect-[4/4.6] overflow-hidden rounded-2xl border border-spice-turmeric/30"
                >
                  <Image
                    src={img.src}
                    alt={img.label}
                    fill
                    sizes="(max-width: 1024px) 45vw, 220px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
