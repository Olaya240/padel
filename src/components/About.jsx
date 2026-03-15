import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'

export default function About() {
  const sectionRef = useRef(null)
  const headRef    = useRef(null)
  const headIn     = useInView(headRef,  { once: true, margin: '-80px' })

  // Scroll-driven parallax within the section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const playerY  = useTransform(scrollYProgress, [0, 1], ['6%',  '-6%'])
  const sittingY = useTransform(scrollYProgress, [0, 1], ['3%',  '-9%'])
  const textY    = useTransform(scrollYProgress, [0, 1], ['2%',  '-4%'])

  return (
    <section id="about" ref={sectionRef} className="bg-white py-16 md:py-24 overflow-hidden">
      <div className="max-container">

        {/* Section header */}
        <div
          ref={headRef}
          className="grid grid-cols-[100px_1fr] sm:grid-cols-[140px_1fr] gap-x-4 items-start mb-10 md:mb-14"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={headIn ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-1 pt-1"
          >
            <span className="bg-neon text-bg font-sans font-black text-xs px-3 py-1 rounded-full">01</span>
            <span className="text-[10px] text-gray-400 font-body uppercase tracking-widest text-center">About</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={headIn ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans font-black text-[clamp(2rem,5vw,3.8rem)] leading-[1] text-bg"
          >
            We live and breathe padel.
          </motion.h2>
        </div>

        {/* Two-column photo grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6">

          {/* Left — full player photo with scroll parallax */}
          <div className="overflow-hidden rounded-2xl">
            <motion.div style={{ y: playerY, scale: 1.08 }} className="w-full h-full">
              <img
                src="https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?w=900&q=80"
                alt="Padel player"
                className="w-full h-[240px] sm:h-[320px] md:h-[400px] lg:h-[440px] object-cover"
              />
            </motion.div>
          </div>

          {/* Right — sitting photo + description */}
          <div className="flex flex-col gap-3 sm:gap-4 md:gap-6">
            <div className="overflow-hidden rounded-2xl">
              <motion.div style={{ y: sittingY, scale: 1.08 }} className="w-full h-full">
                <img
                  src="https://images.unsplash.com/photo-1532444458054-01a6dcef0b4d?w=900&q=80"
                  alt="Padel players sitting"
                  className="w-full h-[150px] sm:h-[190px] md:h-[230px] object-cover"
                />
              </motion.div>
            </div>

            {/* Description block */}
            <motion.div
              style={{ y: textY }}
              className="flex-1 bg-gray-50 rounded-2xl p-4 sm:p-6 flex flex-col justify-between"
            >
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={headIn ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="text-bg/70 font-body text-sm sm:text-base leading-relaxed"
              >
                Founded by a group of passionate players in 2020, Padelo Club has grown
                from a weekend hobby to one of the city's most vibrant padel communities.
                We offer structured programs for every skill level — from complete beginners
                to competitive tournament players.
              </motion.p>

              <motion.button
                initial={{ opacity: 0, y: 12 }}
                animate={headIn ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ x: 4 }}
                className="mt-4 self-start flex items-center gap-2 text-bg font-sans font-bold text-sm group"
              >
                Learn more
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </motion.button>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  )
}
