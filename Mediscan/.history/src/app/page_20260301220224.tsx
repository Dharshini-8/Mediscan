import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Footer from '@/components/Footer'
import { StatsSection, Testimonials, EthicsSection, QuickAccessModules, HowItWorks, CTABanner } from '@/components/HomeSections'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <StatsSection />
      <Features />
      <HowItWorks />
      <QuickAccessModules />
      <Testimonials />
      <EthicsSection />
      <CTABanner />
      <Footer />
    </main>
  )
}