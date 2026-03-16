import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import StaggerHeading from './StaggerHeading'

export default function CTA() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden"
      style={{ minHeight: '420px' }}
    >
      {/* Parallax background */}
      <motion.div
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1600&q=80')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          y: bgY,
          position: 'absolute',
          inset: '-10%',
        }}
      />
      {/* Subtle dark overlay */}
      <div className="absolute inset-0 bg-black/45" />
      {/* Left-side gradient to make text readable */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />

      {/* Content — bottom-left aligned */}
      <div className="relative z-10 max-container flex flex-col justify-end h-full py-14 md:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 44 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl"
        >
          <StaggerHeading
            as="h2"
            lines={["Ready to play", "with us?"]}
            isActive={isInView}
            delay={0.1}
            className="font-sans font-bold text-5xl sm:text-6xl md:text-7xl text-white leading-tight mb-5"
          />

          <p className="text-white/70 text-sm sm:text-base font-body leading-relaxed mb-8 max-w-sm">
            Experience padel like never before — friendly matches, skill-building
            sessions, and a community that feels like family.
          </p>

          <div className="flex flex-wrap gap-3">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 bg-neon text-bg font-sans font-bold text-sm px-6 py-3 rounded-full"
            >
              Join the Group <ArrowUpRight size={15} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 border border-white/40 text-white font-sans font-semibold text-sm px-6 py-3 rounded-full hover:border-white/70 transition-colors duration-200 backdrop-blur-sm"
            >
              Learn more
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
