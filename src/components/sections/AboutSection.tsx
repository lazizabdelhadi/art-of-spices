"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Flame, Leaf, PackageCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-spice-dark py-20 sm:py-28 border-t border-spice-beige/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Visual Collage */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md">
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-[2rem] border border-spice-turmeric/30 shadow-card-dark">
                <Image
                  src={SITE_CONFIG.assets.ramadanJarsImage}
                  alt="تنظيم وجودة التوابل في ART OF SPICES"
                  fill
                  sizes="(max-width: 1024px) 90vw, 420px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-spice-dark/80 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-5 -right-4 rounded-2xl border border-spice-turmeric/40 bg-spice-chocolate/95 px-5 py-3.5 shadow-xl backdrop-blur-md">
                <p className="font-display text-sm tracking-[0.18em] text-spice-turmeric font-bold">
                  ART OF SPICES
                </p>
                <p className="mt-0.5 text-xs text-spice-cream">
                  شغف النكهة الأصيلة
                </p>
              </div>
            </div>
          </motion.div>

          {/* Storytelling Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-spice-olive/50 bg-spice-olive/20 px-4 py-1.5 text-xs sm:text-sm font-semibold text-spice-cream">
              <Leaf className="h-4 w-4 text-spice-turmeric" />
              <span>من نحن</span>
            </span>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-spice-cream leading-tight">
              حكاية نكهة وجودة
            </h2>

            <p className="text-base sm:text-lg leading-relaxed text-spice-beige font-tajawal">
              في <strong className="text-spice-turmeric">ART OF SPICES</strong>،
              نؤمن بأن كل طبق متقن يبدأ باختيار التوابل المناسبة. نحرص على تقريب
              أجود التوابل، الأعشاب الطبيعية، والخلطات التقليدية إلى مطبخكم
              بحُلّة منظمة وتغليف أنيق يحفظ الرائحة والنكهة في كل استخدام.
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-spice-beige/85 font-tajawal">
              سواء كنتم تبحثون عن أساسيات الطبخ اليومي أو تجهيز مائدة رمضان
              بنكهات شرقية ومغاربية أصيلة، نضع بين أيديكم تشكيلة متكاملة تجمع
              بين الطعم الأصيل وسهولة الطلب والتوصيل داخل ولاية سيدي بلعباس.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-spice-beige/15 bg-spice-chocolate/50 p-4">
                <Flame className="h-6 w-6 shrink-0 text-spice-saffron mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-spice-cream">
                    نكهات شرقية أصيلة
                  </h3>
                  <p className="mt-1 text-xs text-spice-beige/80">
                    تركيز على التوابل والخلطات الأكثر طلباً في المطبخ الجزائري
                    والشرقي.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-spice-beige/15 bg-spice-chocolate/50 p-4">
                <PackageCheck className="h-6 w-6 shrink-0 text-spice-turmeric mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-spice-cream">
                    تغليف وتنظيم عملي
                  </h3>
                  <p className="mt-1 text-xs text-spice-beige/80">
                    عبوات محكمة الغلق وعلب واضحة التسمية لتنظيم سلس ومظهر راقٍ.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
