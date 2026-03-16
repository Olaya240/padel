import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Users, BookOpen, Star } from 'lucide-react'
import StaggerHeading from './StaggerHeading'

const services = [
  {
    icon: Users,
    title: 'Community Matches',
    description: 'Weekly or monthly friendly matches to meet new players and enjoy great games.',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80',
  },
  {
    icon: BookOpen,
    title: 'Group Training Sessions',
    description: 'Professional coaches guiding drills, techniques, and strategy.',
    image: 'https://images.unsplash.com/photo-1594470117722-de4b9a02ebed?w=800&q=80',
  },
  {
    icon: Star,
    title: '1-on-1 Coaching',
    description: 'Weekly or monthly friendly matches to meet new players and enjoy great games.',
    image: 'https://images.unsplash.com/photo-1532444458054-01a7dd3e9fca?w=800&q=80',
  },
]

export default function Services() {
  const sectionRef = useRef(null)
  const headRef    = useRef(null)
  const isInView   = useInView(headRef, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Header drifts upward on scroll
  const headY = useTransform(scrollYProgress, [0, 1], ['4%', '-4%'])

  return (
    <section id="services" ref={sectionRef} className="py-16 md:py-24 bg-neon relative overflow-hidden">
      <div className="max-container relative z-10">

        {/* Header with parallax drift */}
        <motion.div
          ref={headRef}
          style={{ y: headY }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-10 md:mb-12"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded-full bg-bg flex items-center justify-center text-neon text-xs font-sans font-bold leading-none shrink-0">
              2
            </div>
            <span className="text-bg text-xs sm:text-sm font-body border border-bg/30 rounded-full px-3 py-1">
              Services
            </span>
          </div>
          <StaggerHeading
            as="h2"
            text="Our Services & Activities"
            isActive={isInView}
            delay={0.08}
            className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-bg leading-tight"
          />
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, i) => {
            const Icon = service.icon

            // Each card image has individual parallax based on section scroll
            // We use a card-level ref for the image hover scale only
            return (
              <ScrollCard key={service.title} service={service} Icon={Icon} index={i} isInView={isInView} scrollYProgress={scrollYProgress} />
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ScrollCard({ service, Icon, index, isInView, scrollYProgress }) {
  const imgY = useTransform(scrollYProgress, [0, 1], ['5%', '-5%'])

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.18)' }}
      className="bg-white rounded-2xl overflow-hidden flex flex-col cursor-pointer"
    >
      <div className="p-5 sm:p-6">
        <div className="w-9 h-9 rounded-full bg-bg flex items-center justify-center mb-4">
          <Icon size={16} className="text-neon" />
        </div>
        <h3 className="font-sans font-bold text-base sm:text-lg text-bg mb-2">{service.title}</h3>
        <p className="text-gray-400 text-xs sm:text-sm font-body leading-relaxed">{service.description}</p>
      </div>

      {/* Image with scroll parallax */}
      <div className="h-44 sm:h-52 md:h-56 overflow-hidden mt-auto">
        <motion.img
          src={service.image}
          alt={service.title}
          style={{ y: imgY, scale: 1.12 }}
          whileHover={{ scale: 1.18 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full h-full object-cover"
        />
      </div>
    </motion.div>
  )
}
