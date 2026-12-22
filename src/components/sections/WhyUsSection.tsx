"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layers, MousePointerClick, Sparkles, Truck } from "lucide-react";

const REASONS = [
  {
    title: "تنوع المنتجات",
    description:
      "مجموعة متكاملة تشمل التوابل الأساسية، الأعشاب الطبيعية، والخلطات التقليدية والشرقية.",
    icon: Layers,
    accent: "from-spice-saffron/25 to-spice-chocolate/60",
  },
  {
    title: "تشكيلة توابل مميزة",
    description:
      "اختيارات متوازنة تضفي طعماً غنياً ورائحة عطرة على وصفاتكم اليومية والرمضانية.",
    icon: Sparkles,
    accent: "from-spice-turmeric/25 to-spice-chocolate/60",
  },
  {
    title: "سهولة الطلب",
    description:
      "تجربة طلب سريعة ومباشرة باللغة العربية مع حساب تلقائي للمجموع وتأكيد فوري.",
    icon: MousePointerClick,
    accent: "from-spice-olive/30 to-spice-chocolate/60",
  },
  {
    title: "التوصيل إلى جميع أنحاء ولاية سيدي بلعباس",
    description:
      "خدمة توصيل تغطي كافة بلديات ولاية سيدي بلعباس مع اختيار سلس لبلديتكم.",
    icon: Truck,
    accent: "from-spice-saffron/20 to-spice-olive/20",
  },
];

export function WhyUsSection() {
  return (
    <section className="relative bg-gradient-to-b from-spice-dark via-spice-chocolate/35 to-spice-dark py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="text-xs sm:text-sm font-semibold text-spice-turmeric">
            لماذا تختارون ART OF SPICES؟
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-spice-cream">
            مميزات تصنع الفرق في مطبخكم
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className={`group rounded-3xl border border-spice-beige/15 bg-gradient-to-b ${item.accent} p-6 shadow-card-dark transition-colors hover:border-spice-turmeric/45`}
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-spice-turmeric/35 bg-spice-dark/80 text-spice-turmeric transition-transform duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-bold text-spice-cream">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-spice-beige/85 font-tajawal">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
