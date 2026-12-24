import { CartDrawer } from "@/components/cart/CartDrawer";
import { CinematicIntro } from "@/components/intro/CinematicIntro";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { OrderModal } from "@/components/order/OrderModal";
import { OrderSection } from "@/components/order/OrderSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { OffersSection } from "@/components/sections/OffersSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { RamadanBundleSection } from "@/components/sections/RamadanBundleSection";
import { SocialSection } from "@/components/sections/SocialSection";
import { WhyUsSection } from "@/components/sections/WhyUsSection";

export default function HomePage() {
  return (
    <>
      <CinematicIntro />
      <Navbar />
      <CartDrawer />
      <OrderModal />

      <main className="min-h-screen bg-spice-dark">
        <HeroSection />
        <RamadanBundleSection />
        <ProductsSection />
        <OffersSection />
        <OrderSection />
        <AboutSection />
        <WhyUsSection />
        <LocationSection />
        <SocialSection />
        <InstagramSection />
        <FaqSection />
      </main>

      <Footer />
    </>
  );
}
