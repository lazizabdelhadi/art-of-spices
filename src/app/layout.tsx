import type { Metadata, Viewport } from "next";
import { Cairo, Cormorant_Garamond, Tajawal } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ART OF SPICES | عالم من النكهات — توابل وأعشاب طبيعية",
  description:
    "متجر ART OF SPICES للتوابل والأعشاب الطبيعية والخلطات الشرقية الأصيلة. اكتشف تجميعة التوابل الرمضانية مع التوصيل إلى جميع بلديات ولاية سيدي بلعباس.",
  keywords: [
    "ART OF SPICES",
    "توابل",
    "أعشاب طبيعية",
    "تجميعة رمضان",
    "سيدي بلعباس",
    "رأس الحانوت",
    "كيري حريرة",
    "بهارات",
  ],
  openGraph: {
    title: "ART OF SPICES | عالم من النكهات... يبدأ من هنا",
    description:
      "اكتشف أجود أنواع التوابل والأعشاب وتجميعة التوابل الرمضانية مع توصيل لجميع بلديات ولاية سيدي بلعباس.",
    type: "website",
    locale: "ar_DZ",
  },
};

export const viewport: Viewport = {
  themeColor: "#24140E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${tajawal.variable} ${cormorant.variable}`}
    >
      <body className="font-arabic antialiased bg-spice-dark text-spice-cream selection:bg-spice-saffron selection:text-spice-dark">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
