import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { BenefitsSection } from "@/components/benefits-section"
import { ProductsSection } from "@/components/products-section"
import { ProcessSection } from "@/components/process-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { Chatbot } from "@/components/chatbot"
import { SessionStatusBanner } from "@/components/session-status"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <SessionStatusBanner />
      <HeroSection />
      <BenefitsSection />
      <ProductsSection />
      <ProcessSection />
      <CTASection />
      <Footer />
      <Chatbot />
    </main>
  )
}
