import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import StaggerHeading from './StaggerHeading'

const testimonials = [
  {
    quote: "Joining Padelo has been the best decision for my weekends! Great matches, amazing people, and so much fun every single time.",
    name: "Marina Saraphova",
    image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&q=80",
  },
  {
    quote: "The coaching here is genuinely world-class. Coach Alex helped me go from a complete beginner to winning my first tournament in just 6 months.",
    name: "James Torres",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&q=80",
  },
  {
    quote: "I was nervous about joining but the community is so welcoming. I have made real friends here. The matches are just a bonus!",
    name: "Sofia Lindqvist",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&q=80",
  },
  {
    quote: "Best sports club I have ever been part of. The facilities are top notch and the vibe is incredible every single session.",
    name: "David Reyes",
    image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=200&q=80",
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const sectionRef = useRef(null)
  const headRef    = useRef(null)
  const isInView   = useInView(headRef, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Portrait photo parallax — rises as section scrolls up
  const photoY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%'])

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)
  const nextIndex = (current + 1) % testimonials.length

  return (
    <section id="testimonials" ref={sectionRef} className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-container">

        {/* Badge + Heading */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 md:mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-5">
            <div className="w-7 h-7 rounded-full bg-gray-900 flex items-center justify-center text-white text-xs font-sans font-bold leading-none shrink-0">
              6
            </div>
            <span className="text-gray-500 text-sm font-body border border-gray-200 rounded-full px-4 py-1">
              testimonials
            </span>
          </div>
          <StaggerHeading
            as="h2"
            text="What Our Members Say"
            isActive={isInView}
            delay={0.1}
            className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl text-gray-900 leading-tight"
          />
        </motion.div>

        {/* Main slider row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid md:grid-cols-[1fr_1.2fr] gap-8 md:gap-12 items-start"
        >
          {/* Left — portrait with scroll parallax */}
          <div className="relative rounded-2xl overflow-hidden h-[320px] sm:h-[400px] md:h-[480px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current}
                src={testimonials[current].image}
                alt={testimonials[current].name}
                style={{ y: photoY, scale: 1.14 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>
          </div>

          {/* Right — quote content */}
          <div className="flex flex-col h-full">

            {/* Nav arrows */}
            <div className="flex justify-end gap-2 mb-8">
              <button
                onClick={prev}
                className="w-11 h-11 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-gray-900 hover:text-gray-900 transition-all duration-200"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-11 h-11 rounded-full bg-gray-900 flex items-center justify-center text-white hover:bg-gray-700 transition-all duration-200"
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="text-5xl font-serif font-black text-gray-900 leading-none mb-4 select-none">
              &#8220;
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex-1"
              >
                <p className="font-sans font-medium text-lg sm:text-xl md:text-2xl text-gray-900 leading-snug mb-6">
                  {testimonials[current].quote}
                </p>
                <p className="text-gray-500 text-sm font-body">
                  {testimonials[current].name}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-end gap-3 mt-10">
              <span className="text-gray-500 text-sm font-body">
                {current + 1} / {testimonials.length}
              </span>
              <div className="w-14 h-14 rounded-xl overflow-hidden border border-gray-200 shrink-0">
                <img src={testimonials[nextIndex].thumb} alt="next" className="w-full h-full object-cover" />
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  )
}
