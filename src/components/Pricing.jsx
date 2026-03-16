import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRef } from 'react'
import { CheckCircle2 } from 'lucide-react'
import StaggerHeading from './StaggerHeading'

const plans = [
  {
    name: 'Social Pass',
    badge: 'Best for casual players',
    price: '$25',
    period: '/month',
    features: [
      'Unlimited access to community matches',
      'Group chat access for match coordination',
      'Member-exclusive updates & events',
      'Option to join tournaments (entry fees apply)',
    ],
    cta: 'Join Social Pass',
  },
  {
    name: 'Pro Pass',
    badge: 'Best for skill growth',
    price: '$55',
    period: '/month',
    features: [
      'Everything in Social Pass',
      '2 group training sessions per month',
      'Discounted 1-on-1 coaching rates',
      'Free tournament entries',
      'Priority booking for events and matches',
    ],
    cta: 'Join Social Pass',
  },
]

export default function Pricing() {
  const sectionRef = useRef(null)
  const headRef    = useRef(null)
  const isInView   = useInView(headRef, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Cards rise at slightly different rates (left faster, right slower)
  const card0Y = useTransform(scrollYProgress, [0, 1], ['5%',  '-5%'])
  const card1Y = useTransform(scrollYProgress, [0, 1], ['3%',  '-7%'])
  const cardYs = [card0Y, card1Y]

  return (
    <section id="pricing" ref={sectionRef} className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-container">

        {/* Header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-7 h-7 rounded-full bg-gray-900 flex items-center justify-center text-white text-xs font-sans font-bold leading-none shrink-0">
              5
            </div>
            <span className="text-gray-500 text-sm font-body border border-gray-200 rounded-full px-4 py-1">
              Pricing
            </span>
          </div>
          <StaggerHeading
            as="h2"
            text="Choose Your Plan"
            isActive={isInView}
            delay={0.1}
            className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight"
          />
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              style={{ y: cardYs[i] }}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0,0,0,0.12)' }}
              className="bg-gray-100 rounded-2xl p-6 sm:p-8 flex flex-col"
            >
              <div className="flex items-center gap-3 mb-5 flex-wrap">
                <span className="font-sans font-semibold text-gray-900 text-base">{plan.name}</span>
                <span className="bg-neon text-bg text-xs font-sans font-bold px-3 py-1 rounded-full">{plan.badge}</span>
              </div>

              <div className="flex items-end gap-1 mb-6">
                <span className="font-sans font-black text-5xl text-gray-900 leading-none">{plan.price}</span>
                <span className="font-body text-gray-500 text-sm pb-1">{plan.period}</span>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-3">
                    <CheckCircle2 size={17} className="text-gray-900 shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm font-body leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-3.5 rounded-full bg-gray-900 text-white font-sans font-semibold text-sm hover:bg-gray-800 transition-colors duration-200"
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
