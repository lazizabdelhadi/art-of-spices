export const SITE_CONFIG = {
  brandNameEn: "ART OF SPICES",
  brandNameAr: "فن التوابل",
  taglineAr: "عالم من النكهات... يبدأ من هنا",
  currencyAr: "دج",
  currencyCode: "DA",
  wilayaFixed: "سيدي بلعباس",
  links: {
    googleMapsShortUrl: "https://maps.app.goo.gl/SQHPt1xrYL55tQcx6",
    googleMapsEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL?.trim() || "",
    tiktokUrl: "https://www.tiktok.com/@artofspices147741?_r=1&_t=ZS-9CRsWaBHcii",
    tiktokHandle: "@artofspices147741",
    instagramUrl: "https://www.instagram.com/art_of_spices_22/",
    instagramHandle: "@art_of_spices_22",
  },
  contact: {
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "",
    whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP?.trim() || "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || "",
  },
  assets: {
    ramadanPackagesImage: "/images/photo_5861715174983668603_y.jpg",
    ramadanJarsImage: "/images/photo_5861715174983668602_y.jpg",
  },
} as const;

export const NAV_LINKS = [
  { href: "#hero", label: "الرئيسية" },
  { href: "#products", label: "المنتجات" },
  { href: "#offers", label: "عروضنا" },
  { href: "#ramadan-bundle", label: "تجميعة رمضان" },
  { href: "#about", label: "من نحن" },
  { href: "#contact", label: "اتصل بنا" },
] as const;
