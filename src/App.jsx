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

export default function App() {
  return (
    <>
      {/* Page entry fade */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="min-h-screen overflow-x-hidden"
      >
        <Navbar />
        <Hero />
        <About />
        <Services />
        <HowToJoin />
        <Coaches />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
        <Footer />
      </motion.div>
    </>
  )
}
