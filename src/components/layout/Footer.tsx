import React from "react";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { BrandCrestSvg } from "@/components/animations/SpiceBotanicals";
import { NAV_LINKS, SITE_CONFIG } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="relative border-t border-spice-turmeric/20 bg-[#1A0E0A] text-spice-beige"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <BrandCrestSvg className="h-12 w-12" />
              <div>
                <p className="font-display text-2xl font-bold tracking-[0.15em] text-gold-gradient">
                  {SITE_CONFIG.brandNameEn}
                </p>
                <p className="text-xs text-spice-beige/80">
                  {SITE_CONFIG.brandNameAr} والأعشاب الطبيعية
                </p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-spice-beige/80 font-tajawal">
              {SITE_CONFIG.taglineAr}. نحضّر لكم أجود التوابل، الأعشاب
              الطبيعية، وتجميعة رمضان الخاصة مع التوصيل لجميع بلديات ولاية سيدي
              بلعباس.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-spice-cream">روابط سريعة</h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-spice-turmeric"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Store Info */}
          <div className="md:col-span-4 space-y-3.5">
            <h3 className="text-sm font-bold text-spice-cream">
              التواصل والموقع
            </h3>

            <a
              href={SITE_CONFIG.links.googleMapsShortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm transition-colors hover:text-spice-turmeric"
            >
              <MapPin className="h-4 w-4 shrink-0 text-spice-turmeric" />
              <span>موقع المحل على Google Maps (سيدي بلعباس)</span>
            </a>

            <a
              href={SITE_CONFIG.links.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm transition-colors hover:text-spice-turmeric"
            >
              <span className="inline-flex h-4 w-4 items-center justify-center font-bold text-spice-turmeric">
                ♪
              </span>
              <span dir="ltr">{SITE_CONFIG.links.tiktokHandle}</span>
              <span>على TikTok</span>
            </a>

            <a
              href={SITE_CONFIG.links.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm transition-colors hover:text-spice-turmeric"
            >
              <Instagram className="h-4 w-4 shrink-0 text-spice-turmeric" />
              <span dir="ltr">{SITE_CONFIG.links.instagramHandle}</span>
              <span>على Instagram</span>
            </a>

            <div className="flex items-center gap-2.5 text-sm text-spice-beige/80">
              <Phone className="h-4 w-4 shrink-0 text-spice-turmeric" />
              <span>
                {SITE_CONFIG.contact.phone ||
                  "رقم الهاتف: يُضبط من إعدادات البيئة (.env.local)"}
              </span>
            </div>

            <div className="flex items-center gap-2.5 text-sm text-spice-beige/80">
              <Mail className="h-4 w-4 shrink-0 text-spice-turmeric" />
              <span>
                {SITE_CONFIG.contact.email ||
                  "البريد الإلكتروني: يُضبط من إعدادات البيئة (.env.local)"}
              </span>
            </div>
          </div>
        </div>

        <div className="spice-divider my-8" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-spice-beige/70 sm:flex-row">
          <p>
            © {year} {SITE_CONFIG.brandNameEn}. جميع الحقوق محفوظة.
          </p>
          <p>ولاية سيدي بلعباس — الجزائر</p>
        </div>
      </div>
    </footer>
  );
}
