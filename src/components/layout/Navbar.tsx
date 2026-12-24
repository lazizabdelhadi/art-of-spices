"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Instagram, Menu, ShoppingBag, X } from "lucide-react";
import { BrandCrestSvg } from "@/components/animations/SpiceBotanicals";
import { NAV_LINKS, SITE_CONFIG } from "@/config/site";
import { useCart } from "@/context/CartContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, setIsCartOpen, lastAddedId } = useCart();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-spice-dark/92 backdrop-blur-md border-b border-spice-turmeric/20 shadow-[0_10px_30px_rgba(0,0,0,0.45)] py-3"
          : "bg-gradient-to-b from-spice-dark/85 via-spice-dark/40 to-transparent py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#hero"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-spice-turmeric rounded-lg"
        >
          <BrandCrestSvg className="h-10 w-10 sm:h-11 sm:w-11 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-display text-lg sm:text-xl font-bold tracking-[0.14em] text-gold-gradient leading-none">
              {SITE_CONFIG.brandNameEn}
            </span>
            <span className="text-[11px] sm:text-xs text-spice-beige/85 font-tajawal mt-1">
              {SITE_CONFIG.brandNameAr} والأعشاب
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-spice-cream/90 transition-colors hover:text-spice-turmeric group"
            >
              <span>{link.label}</span>
              <span className="absolute bottom-0 right-0 h-[2px] w-0 bg-gradient-to-l from-spice-turmeric to-spice-saffron transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions: Social + Cart + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={SITE_CONFIG.links.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`حساب ${SITE_CONFIG.brandNameEn} على Instagram (${SITE_CONFIG.links.instagramHandle})`}
            title={`Instagram ${SITE_CONFIG.links.instagramHandle}`}
            className="hidden lg:inline-flex h-10 w-10 items-center justify-center rounded-full border border-spice-turmeric/35 bg-spice-chocolate/80 text-spice-turmeric transition hover:border-spice-turmeric hover:bg-spice-chocolate hover:text-spice-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-spice-turmeric"
          >
            <Instagram className="h-4 w-4" />
          </a>

          <motion.button
            type="button"
            onClick={() => setIsCartOpen(true)}
            animate={lastAddedId ? { scale: [1, 1.16, 1] } : undefined}
            transition={{ duration: 0.35 }}
            aria-label={`سلة التسوق (${totalCount} منتجات)`}
            className="relative inline-flex items-center gap-2 rounded-full border border-spice-turmeric/35 bg-spice-chocolate/80 px-3.5 py-2 text-sm font-medium text-spice-cream transition hover:border-spice-turmeric hover:bg-spice-chocolate focus:outline-none focus-visible:ring-2 focus-visible:ring-spice-turmeric"
          >
            <ShoppingBag className="h-4 w-4 text-spice-turmeric" />
            <span className="hidden sm:inline">السلة</span>
            <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-spice-saffron px-1.5 text-xs font-bold text-spice-dark">
              {totalCount}
            </span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "إغلاق القائمة" : "فتح القائمة"}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-spice-beige/25 bg-spice-chocolate/70 text-spice-cream transition hover:border-spice-turmeric hover:text-spice-turmeric"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: "easeInOut" }}
            className="lg:hidden overflow-hidden border-t border-spice-turmeric/15 bg-spice-dark/96 backdrop-blur-xl"
          >
            <nav
              aria-label="قائمة الجوال"
              className="flex flex-col gap-1 px-4 py-4"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-spice-cream transition hover:bg-spice-chocolate/80 hover:text-spice-turmeric"
                >
                  {link.label}
                </a>
              ))}

              {/* Social Media Section */}
              <div className="mt-2 border-t border-spice-turmeric/15 pt-3 px-2">
                <p className="px-2 pb-2 text-xs font-semibold text-spice-beige/75">
                  تواصلوا معنا
                </p>
                <a
                  href={SITE_CONFIG.links.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl border border-spice-turmeric/25 bg-spice-chocolate/55 px-4 py-3 text-sm font-medium text-spice-cream transition hover:border-spice-turmeric hover:text-spice-turmeric"
                >
                  <span className="flex items-center gap-2.5">
                    <Instagram className="h-4 w-4 text-spice-turmeric" />
                    <span>تابعونا على Instagram</span>
                  </span>
                  <span dir="ltr" className="text-xs text-spice-turmeric">
                    {SITE_CONFIG.links.instagramHandle}
                  </span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
