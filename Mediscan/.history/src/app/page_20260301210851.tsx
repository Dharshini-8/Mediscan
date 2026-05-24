import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import Footer from '@/components/Footer'
import { StatsSection, Testimonials, EthicsSection, QuickAccessModules } from '@/components/HomeSections'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      <Header />
      <Hero />
      <StatsSection />
      <Features />
      <QuickAccessModules />
      <Testimonials />
      <EthicsSection />
      <Footer />
    </main>
  )
}