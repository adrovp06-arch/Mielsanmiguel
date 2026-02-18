import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { ProductsSection } from "@/components/products-section"
import { SpecialEditionsBanner } from "@/components/special-editions-banner"
import { ProcessSection } from "@/components/process-section"
import { AboutSection } from "@/components/about-section"
import { WhyChooseSection } from "@/components/why-choose-section"
import { MissionSection } from "@/components/mission-section"
import { FaqSection } from "@/components/faq-section"
import { InstagramSection } from "@/components/instagram-section"
import { ContactSection } from "@/components/contact-section"
import { FinalCta } from "@/components/final-cta"
import { SiteFooter } from "@/components/site-footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProductsSection />
        <SpecialEditionsBanner />
        <ProcessSection />
        <AboutSection />
        <WhyChooseSection />
        <MissionSection />
        <FaqSection />
        <InstagramSection />
        <ContactSection />
        <FinalCta />
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </>
  )
}
