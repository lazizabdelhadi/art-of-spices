"use client";

import React from "react";
import { motion } from "framer-motion";
import { ClipboardCheck } from "lucide-react";
import { OrderForm } from "@/components/order/OrderForm";

export function OrderSection() {
  return (
    <section
      id="order"
      className="relative bg-gradient-to-b from-spice-dark via-spice-chocolate/40 to-spice-dark py-20 sm:py-24 border-t border-spice-beige/10"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65 }}
          className="text-center mb-10"
        >
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-spice-turmeric">
            <ClipboardCheck className="h-4 w-4" />
            <span>الطلب المباشر</span>
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-spice-cream">
            اطلب توابلك الآن بخطوة واحدة
          </h2>
          <p className="mt-3 text-sm sm:text-base text-spice-beige font-tajawal">
            املأ الاستمارة التالية ليتم تسجيل طلبك مباشرة والتواصل معك لتأكيد
            التوصيل في ولاية سيدي بلعباس.
          </p>
        </motion.div>

        <div className="rounded-[2rem] border border-spice-turmeric/30 bg-spice-dark/85 p-5 sm:p-8 shadow-card-dark">
          <OrderForm />
        </div>
      </div>
    </section>
  );
}
