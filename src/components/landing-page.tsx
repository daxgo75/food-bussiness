import AboutSection from "@/components/sections/about-section";
import BenefitsSection from "@/components/sections/benefits-section";
import ContactSection from "@/components/sections/contact-section";
import CtaSection from "@/components/sections/cta-section";
import Footer from "@/components/sections/footer";
import HeroSection from "@/components/sections/hero-section";
import MenuSection from "@/components/sections/menu-section";
import Navbar from "@/components/sections/navbar";
import TestimonialsSection from "@/components/sections/testimonials-section";

export default function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf2] text-[#2d241c]">
      <Navbar />
      <HeroSection />
      <BenefitsSection />
      <MenuSection />
      <AboutSection />
      <TestimonialsSection />
      <CtaSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
