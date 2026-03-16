import { motion, useReducedMotion } from 'framer-motion'

function splitWords(text) {
  return text.trim().split(/\s+/)
}

export default function StaggerHeading({
  as = 'h2',
  text,
  lines,
  className = '',
  isActive = true,
  delay = 0,
  stagger = 0.055,
}) {
  const shouldReduceMotion = useReducedMotion()
  const Tag = as
  const headingLines = lines?.length ? lines : [text]

  if (shouldReduceMotion) {
    return (
      <Tag className={className}>
        {headingLines.map((line, index) => (
          <span key={`${line}-${index}`} className="block">
            {line}
          </span>
        ))}
      </Tag>
    )
  }

  return (
    <Tag className={className}>
      {headingLines.map((line, lineIndex) => {
        const words = splitWords(line)

        return (
          <motion.span
            key={`${line}-${lineIndex}`}
            className="block"
            initial="hidden"
            animate={isActive ? 'visible' : 'hidden'}
            variants={{
              hidden: { opacity: 1 },
              visible: {
                opacity: 1,
                transition: {
                  delayChildren: delay + lineIndex * 0.08,
                  staggerChildren: stagger,
                },
              },
            }}
          >
            {words.map((word, wordIndex) => (
              <motion.span
                key={`${word}-${wordIndex}`}
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: 20, filter: 'blur(5px)' },
                  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
                }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
                {wordIndex < words.length - 1 ? '\u00A0' : ''}
              </motion.span>
            ))}
          </motion.span>
        )
      })}
    </Tag>
  )
}
