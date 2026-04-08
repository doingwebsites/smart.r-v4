import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/sections/hero'
import { ExamplesSection } from '@/components/sections/examples'
import { ComparisonSection } from '@/components/sections/comparison'
import { AgenticFeaturesSection } from '@/components/sections/agentic-features'
import { FeatureToolsSection } from '@/components/sections/feature-tools'
import { ProductMockupSection } from '@/components/sections/product-mockup'
import { TestimonialsSection } from '@/components/sections/testimonials'
import { PricingSection } from '@/components/sections/pricing'
import { FAQSection } from '@/components/sections/faq'
import { CTASection } from '@/components/sections/cta'
import { Footer } from '@/components/footer'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ExamplesSection />
      <ComparisonSection />
      <AgenticFeaturesSection />
      <FeatureToolsSection />
      <ProductMockupSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  )
}
