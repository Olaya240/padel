import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import HowToJoin from './components/HowToJoin'
import Coaches from './components/Coaches'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import CTA from './components/CTA'
import Footer from './components/Footer'
import ScrollSection from './components/ScrollSection'

export default function App() {
  return (
    <main>
      {/* Page entry fade */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="min-h-screen"
      >
        <Navbar />
        <Hero />
        <ScrollSection delay={0.05}>
          <About />
        </ScrollSection>
        <ScrollSection delay={0.08}>
          <Services />
        </ScrollSection>
        <ScrollSection delay={0.08}>
          <HowToJoin />
        </ScrollSection>
        <ScrollSection delay={0.08}>
          <Coaches />
        </ScrollSection>
        <ScrollSection delay={0.08}>
          <Pricing />
        </ScrollSection>
        <ScrollSection delay={0.08}>
          <Testimonials />
        </ScrollSection>
        <ScrollSection delay={0.08}>
          <FAQ />
        </ScrollSection>
        <ScrollSection delay={0.08}>
          <CTA />
        </ScrollSection>
        <ScrollSection delay={0.08} distance={30}>
          <Footer />
        </ScrollSection>
      </motion.div>
    </main>
  )
}
