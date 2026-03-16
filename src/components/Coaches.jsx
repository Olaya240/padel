import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import StaggerHeading from './StaggerHeading'

const certifications = ['LPF', 'FAP', 'WPT', 'USPA', 'FEP']

export default function Coaches() {
  const sectionRef = useRef(null)
  const headRef    = useRef(null)
  const isInView   = useInView(headRef, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Photo moves upward (slower than page) creating depth
  const photoY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])

  return (
    <section id="coaches" ref={sectionRef} className="py-6 md:py-10 bg-white overflow-hidden">
      <div className="max-container">
        <div className="bg-[#0D1218] rounded-3xl px-6 sm:px-10 md:px-14 py-12 md:py-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

            {/* Left — Photo card with scroll parallax */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl overflow-hidden h-[320px] sm:h-[420px] lg:h-[500px]"
            >
              <motion.img
                src="https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?w=900&q=85"
                alt="Coach Alex"
                style={{ y: photoY, scale: 1.14 }}
                className="w-full h-full object-cover object-top"
              />

              {/* White info card at bottom */}
              <div className="absolute bottom-0 left-0 right-0 bg-white rounded-b-2xl px-5 sm:px-7 py-5">
                <h3 className="font-sans font-bold text-gray-900 text-lg sm:text-xl mb-1">Coach Alex</h3>
                <p className="text-gray-400 text-xs sm:text-sm font-body leading-relaxed">
                  Certified trainer with 7+ years of experience, specializing in doubles
                  strategy and competitive play.
                </p>
              </div>
            </motion.div>

            {/* Right — Content */}
            <motion.div
              ref={headRef}
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-5">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-gray-900 text-xs font-sans font-bold leading-none shrink-0">
                  4
                </div>
                <span className="text-white/70 text-xs sm:text-sm font-body border border-white/20 rounded-full px-3 py-1">
                  Personal Trainer
                </span>
              </div>

              <StaggerHeading
                as="h2"
                text="Meet Our Coaches"
                isActive={isInView}
                delay={0.1}
                className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-5"
              />

              <p className="text-white/60 text-sm sm:text-base font-body leading-relaxed mb-8 max-w-md">
                Get to know our certified coaches — passionate about teaching, dedicated to
                helping you improve, and ready to make every session count.
              </p>

              <motion.button
                whileHover={{ scale: 1.03, x: 4 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 border border-white/25 text-white font-sans font-semibold text-sm px-6 py-3 rounded-full hover:border-white/50 transition-all duration-200 mb-12"
              >
                Book one session trial
                <ArrowRight size={15} />
              </motion.button>

              <div>
                <p className="text-white/40 text-xs font-body mb-4 uppercase tracking-wider">
                  Our coaches is certified by:
                </p>
                <div className="flex flex-wrap items-center gap-5">
                  {certifications.map((cert, i) => (
                    <motion.div
                      key={cert}
                      initial={{ opacity: 0, y: 12 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.5 + i * 0.07 }}
                      className="border border-white/15 rounded-lg px-4 py-2 text-white/50 text-sm font-sans font-bold tracking-wider hover:border-white/30 hover:text-white/70 transition-all duration-200"
                    >
                      {cert}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  )
}
