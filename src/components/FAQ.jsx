import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import StaggerHeading from './StaggerHeading'

const faqs = [
  {
    q: 'What is padel?',
    a: "Padel is a fun and fast-paced racket sport that\'s a mix between tennis and squash. It\'s played on a smaller court surrounded by walls, making it perfect for all ages and skill levels.",
  },
  {
    q: 'Do I need experience to join Padelo?',
    a: "Not at all! Padel is famously beginner-friendly. We organize matches by skill level, so you\'ll always be playing against people at a similar stage. Our coaches and community are super welcoming.",
  },
  {
    q: 'What equipment do I need?',
    a: "For your first few sessions, you just need comfortable sports clothes and shoes. We have rackets available to borrow at all our courts.",
  },
  {
    q: 'Where are matches and training sessions held?',
    a: "All sessions take place at our main facility. The exact address and directions are available in the member app after you sign up.",
  },
  {
    q: 'How do I book a match or session?',
    a: "Once you are a member, use our app or Discord to browse open matches, join existing ones, or create your own. Pro Pass members get priority booking for peak weekend slots.",
  },
]

function FAQItem({ faq, index, isInView }) {
  const [open, setOpen] = useState(index === 0)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
      className="border-b border-gray-200 last:border-b-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-4 text-left gap-4"
      >
        <span className="font-sans font-medium text-gray-900 text-sm sm:text-base">{faq.q}</span>
        <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
          open ? 'bg-gray-900 text-white' : 'bg-gray-200 text-gray-600'
        }`}>
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-4 text-gray-500 text-sm font-body leading-relaxed">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQ() {
  const sectionRef = useRef(null)
  const headRef    = useRef(null)
  const isInView   = useInView(headRef, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Left heading drifts up faster, accordion block slightly slower — creates depth
  const headY  = useTransform(scrollYProgress, [0, 1], ['4%',  '-6%'])
  const rightY = useTransform(scrollYProgress, [0, 1], ['2%',  '-3%'])

  return (
    <section id="faq" ref={sectionRef} className="py-16 md:py-24 bg-gray-50 overflow-hidden">
      <div className="max-container">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-20 items-start">

          {/* Left — badge + heading with parallax */}
          <motion.div
            ref={headRef}
            style={{ y: headY }}
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 mb-5">
              <div className="w-7 h-7 rounded-full bg-gray-900 flex items-center justify-center text-white text-xs font-sans font-bold leading-none shrink-0">
                7
              </div>
              <span className="text-gray-500 text-sm font-body border border-gray-200 rounded-full px-4 py-1">
                FAQ
              </span>
            </div>
            <StaggerHeading
              as="h2"
              text="Frequently Asked Question"
              isActive={isInView}
              delay={0.1}
              className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight"
            />
          </motion.div>

          {/* Right — accordion with gentle parallax */}
          <motion.div
            style={{ y: rightY }}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="bg-white rounded-2xl px-6 py-2 border border-gray-100"
          >
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} isInView={isInView} />
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
