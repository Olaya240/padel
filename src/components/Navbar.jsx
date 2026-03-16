import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const navLinks = ['Home', 'About', 'Services', 'Pricing', 'Testimonials']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let lastScrollY = window.scrollY
    const scrollThreshold = 150 // Pixels scrolled before hiding
    const scrollDelta = 5 // Minimum scroll change to trigger hide/show

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const isScrolled = currentScrollY > 50

      setScrolled(isScrolled)

      // Only check for hide/show after passing the initial threshold
      if (Math.abs(currentScrollY - lastScrollY) > scrollDelta) {
        if (currentScrollY > lastScrollY && currentScrollY > scrollThreshold) {
          setHidden(true)
        } else {
          setHidden(false)
        }
      }

      lastScrollY = currentScrollY > 0 ? currentScrollY : 0
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -80 : 0, opacity: hidden ? 0 : 1 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'backdrop-blur-xl bg-black/30 border-b border-white/10 shadow-lg' : ''
        }`}
      >
        <div className="max-container">
          <div className="flex items-center justify-between h-16 md:h-[72px]">

            {/* Left — Nav Links (desktop) */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-white/80 hover:text-white text-sm font-medium font-body transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Center — Logo */}
            <a
              href="#"
              className="flex items-center gap-2 group absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
            >
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm">
                <span className="font-sans font-black text-bg text-base leading-none">P</span>
              </div>
              <span className="font-sans font-bold text-xl text-white tracking-tight">
                Padelo
              </span>
            </a>

            {/* Right — CTA (desktop) */}
            <div className="hidden md:flex items-center">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-1.5 bg-white text-bg font-sans font-bold text-sm px-5 py-2.5 rounded-full hover:bg-white/90 transition-colors duration-200 shadow-sm"
              >
                Join now
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </motion.button>
            </div>

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-white p-2 ml-auto"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'tween', duration: 0.25 }}
            className="fixed inset-0 z-40 bg-bg/97 backdrop-blur-xl flex flex-col items-center justify-center gap-7"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="font-sans font-bold text-3xl text-white hover:text-neon transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                {link}
              </motion.a>
            ))}
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-2 flex items-center gap-1.5 bg-white text-bg font-sans font-bold text-base px-8 py-3 rounded-full"
              onClick={() => setMenuOpen(false)}
            >
              Join now <ArrowUpRight size={16} strokeWidth={2.5} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
