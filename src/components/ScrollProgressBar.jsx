import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'

/**
 * Fixed 2px metallic champagne-gold page scroll progress bar
 * anchored at the very top of the viewport.
 */
export default function ScrollProgressBar() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-[65] pointer-events-none bg-obsidian/40"
      aria-hidden="true"
    >
      <motion.div
        className="h-full w-full origin-left"
        style={{
          scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress,
          background: 'linear-gradient(90deg, #9E7B1F 0%, #D4AF37 50%, #F3E5AB 100%)',
          boxShadow: '0 0 10px rgba(212, 175, 55, 0.55)',
        }}
      />
    </div>
  )
}
