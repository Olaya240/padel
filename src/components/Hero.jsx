import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'

const avatars = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&q=80',
  'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&q=80',
]

const words = ['Rackets,', 'Laughs,', 'and', 'Good', 'Times.']

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  // As you scroll down: bg zooms in, content fades and slides up
  const bgScale    = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const bgOpacity  = useTransform(scrollYProgress, [0, 0.7], [1, 0.4])
  const contentY   = useTransform(scrollYProgress, [0, 1], ['0%', '-18%'])
  const contentOp  = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section
      id="home"
      ref={ref}
      className="relative w-full h-screen min-h-[600px] overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div
        style={{
          scale: bgScale,
          opacity: bgOpacity,
          backgroundImage: `url('https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=1800&q=85')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        className="absolute inset-0"
      />

      {/* Gradients */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-transparent" />

      {/* Content fades + lifts on scroll */}
      <motion.div
        style={{ y: contentY, opacity: contentOp }}
        className="relative z-10 h-full flex flex-col max-container"
      >
        {/* Social proof — top left */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-24 md:mt-28 flex items-center gap-3"
        >
          <div className="flex -space-x-2.5">
            {avatars.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="member"
                className="w-8 h-8 rounded-full object-cover border-2 border-white/80"
              />
            ))}
          </div>
          <div>
            <div className="font-sans font-black text-white text-base leading-none">1,200+</div>
            <div className="text-white/70 text-xs font-body leading-none mt-0.5">Active members</div>
          </div>
        </motion.div>

        <div className="flex-1" />

        {/* Bottom content */}
        <div className="pb-10 sm:pb-14 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-end">

          {/* Left — word-by-word stagger headline */}
          <h1 className="font-sans font-black text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.92] text-white">
            {words.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-[0.18em]"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Right — description + buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5"
          >
            <p className="text-white/80 text-sm sm:text-base font-body leading-relaxed max-w-sm">
              Experience padel like never before — friendly matches,
              skill-building sessions, and a community that feels like family.
            </p>
            <div className="flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-1.5 bg-neon text-bg font-sans font-bold text-sm px-6 py-3 rounded-full"
              >
                Join the Group
                <ArrowUpRight size={15} strokeWidth={2.5} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="bg-black/40 backdrop-blur-sm border border-white/20 text-white font-sans font-semibold text-sm px-6 py-3 rounded-full hover:bg-black/60 transition-colors duration-200"
              >
                Learn more
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
