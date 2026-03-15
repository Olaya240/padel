import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRef } from 'react'

const steps = [
  { num: '01', title: 'Fill in the registration form', desc: 'Weekly or monthly friendly matches to meet new players and enjoy great games.' },
  { num: '02', title: 'Join our Discord group', desc: null },
  { num: '03', title: 'Book your first match or session', desc: null },
  { num: '04', title: 'Start playing!', desc: null },
]

export default function HowToJoin() {
  const sectionRef = useRef(null)
  const headRef    = useRef(null)
  const isInView   = useInView(headRef, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Right image moves upward slightly as section scrolls through viewport (classic parallax)
  const imgY     = useTransform(scrollYProgress, [0, 1], ['6%',  '-6%'])
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.04, 1.0])

  return (
    <section id="join" ref={sectionRef} className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-container">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left */}
          <div ref={headRef}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 mb-5"
            >
              <div className="w-6 h-6 rounded-full bg-gray-900 flex items-center justify-center text-white text-xs font-sans font-bold leading-none shrink-0">
                3
              </div>
              <span className="text-gray-500 text-xs sm:text-sm font-body border border-gray-200 rounded-full px-3 py-1">
                How to Join
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-gray-900 leading-tight mb-8"
            >
              How to Join Our<br />Communities
            </motion.h2>

            <div>
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className={`flex items-start gap-5 py-5 ${i < steps.length - 1 ? 'border-b border-gray-200' : ''}`}>
                    <span className="text-gray-400 text-xs font-sans font-semibold w-6 shrink-0 pt-0.5">{step.num}</span>
                    <div>
                      <h3 className={`font-sans font-semibold text-base sm:text-lg leading-snug ${step.desc ? 'text-gray-900' : 'text-gray-400'}`}>
                        {step.title}
                      </h3>
                      {step.desc && (
                        <p className="text-gray-400 text-xs sm:text-sm font-body leading-relaxed mt-1.5">
                          {step.desc}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right — Image with scroll parallax */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl overflow-hidden h-[300px] sm:h-[400px] lg:h-[480px]"
          >
            <motion.img
              src="https://images.unsplash.com/photo-1532444458054-01a7dd3e9fca?w=800&q=80"
              alt="Players greeting at net"
              style={{ y: imgY, scale: imgScale }}
              className="w-full h-full object-cover"
            />
          </motion.div>

        </div>
      </div>
    </section>
  )
}
