"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "كيف يمكنني الطلب؟",
    a: "يمكنكم الطلب بسهولة عبر الضغط على زر «اطلب التجميعة الآن» أو إضافة المنتجات إلى السلة ثم ملء استمارة الطلب بالاسم، رقم الهاتف، البلدية والعنوان في ولاية سيدي بلعباس، ليتم تأكيد الطلب معكم.",
  },
  {
    q: "هل يوجد توصيل إلى جميع بلديات سيدي بلعباس؟",
    a: "نعم، التوصيل متوفر إلى جميع بلديات ولاية سيدي بلعباس. يمكنكم اختيار بلديتكم مباشرة من قائمة البلديات داخل نموذج الطلب.",
  },
  {
    q: "كيف يمكنني معرفة حالة طلبي؟",
    a: "عند إرسال طلبكم يُنشأ رقم طلب خاص بكم (Order ID) وتُسجّل حالته الأولية كـ «طلب جديد» في نظام المتابعة عبر Google Sheets، وسيتواصل معكم فريقنا لتأكيد التوصيل ومتابعة الحالة.",
  },
  {
    q: "هل يمكنني طلب أكثر من منتج؟",
    a: "بالتأكيد! يمكنكم إضافة عدة منتجات أو عدة عبوات إلى سلة التسوق وإرسالها جميعاً في طلب واحد موحّد، أو زيادة الكمية مباشرة من نموذج الطلب.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative bg-spice-dark py-20 sm:py-24 border-t border-spice-beige/10"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-spice-turmeric">
            <HelpCircle className="h-4 w-4" />
            <span>الأسئلة الشائعة</span>
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-spice-cream">
            كل ما تودون معرفته عن الطلب والتوصيل
          </h2>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="overflow-hidden rounded-2xl border border-spice-beige/15 bg-spice-chocolate/45 transition-colors hover:border-spice-turmeric/35"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-right focus:outline-none focus-visible:ring-2 focus-visible:ring-spice-turmeric"
                >
                  <span className="text-base sm:text-lg font-bold text-spice-cream">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-spice-turmeric transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-spice-beige/10 px-5 py-4 sm:px-6 text-sm sm:text-base leading-relaxed text-spice-beige font-tajawal">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
