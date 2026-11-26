import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion'
import Antigravity from './reactbits/Antigravity'

/* ─────────────────────────────────────────────
   Spring config — buttery smooth, no overshoot
───────────────────────────────────────────── */
const SPRING = { stiffness: 60, damping: 25, mass: 1.2 }
const SPRING_SLOW = { stiffness: 30, damping: 20, mass: 1.8 }

/* ─────────────────────────────────────────────
   Layer 1 — Golden Silk / Hair-Strand Ribbons
   Two sweeping Bézier paths drawn on scroll,
   with gentle horizontal/vertical drift.
───────────────────────────────────────────── */
function GoldenRibbons({ scrollYProgress }) {
  const pathLength1 = useSpring(
    useTransform(scrollYProgress, [0, 0.72], [0.14, 1]),
    SPRING
  )
  const pathLength2 = useSpring(
    useTransform(scrollYProgress, [0.05, 0.85], [0.1, 1]),
    SPRING
  )

  const x1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, 55]), SPRING_SLOW)
  const x2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -40]), SPRING_SLOW)
  const y1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -110]), SPRING_SLOW)
  const y2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -75]), SPRING_SLOW)

  return (
    <motion.svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ribbon1Grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3E5AB" stopOpacity="0.06" />
          <stop offset="30%" stopColor="#D4AF37" stopOpacity="0.28" />
          <stop offset="70%" stopColor="#D4AF37" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#9E7B1F" stopOpacity="0.05" />
        </linearGradient>

        <linearGradient id="ribbon2Grad" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F3E5AB" stopOpacity="0.04" />
          <stop offset="40%" stopColor="#D4AF37" stopOpacity="0.22" />
          <stop offset="80%" stopColor="#C4A020" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#9E7B1F" stopOpacity="0.04" />
        </linearGradient>

        <linearGradient id="ribbon2Shimmer" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3E5AB" stopOpacity="0" />
          <stop offset="50%" stopColor="#F3E5AB" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
        </linearGradient>
      </defs>

      <motion.path
        d="M -60,20 C 200,190 290,340 165,515 C 45,690 320,765 490,910"
        fill="none"
        stroke="url(#ribbon1Grad)"
        strokeWidth="1.5"
        style={{ pathLength: pathLength1, x: x1, y: y1 }}
      />
      <motion.path
        d="M -60,20 C 200,190 290,340 165,515 C 45,690 320,765 490,910"
        fill="none"
        stroke="url(#ribbon1Grad)"
        strokeWidth="6"
        style={{ pathLength: pathLength1, x: x1, y: y1, opacity: 0.35 }}
        strokeLinecap="round"
      />

      <motion.path
        d="M 1500,10 C 1210,220 1050,380 1200,560 C 1360,740 1080,820 920,910"
        fill="none"
        stroke="url(#ribbon2Grad)"
        strokeWidth="1.3"
        style={{ pathLength: pathLength2, x: x2, y: y2 }}
      />
      <motion.path
        d="M 1500,10 C 1210,220 1050,380 1200,560 C 1360,740 1080,820 920,910"
        fill="none"
        stroke="url(#ribbon2Shimmer)"
        strokeWidth="0.6"
        style={{ pathLength: pathLength2, x: x2, y: y2 }}
      />
    </motion.svg>
  )
}

/* ─────────────────────────────────────────────
   Layer 2a — Minimalist Luxury Shears
───────────────────────────────────────────── */
function ScissorIcon({ scrollYProgress }) {
  const bladeAngle = useSpring(
    useTransform(scrollYProgress, [0, 0.5, 1], [4, 18, 6]),
    SPRING
  )
  const counterBladeAngle = useTransform(bladeAngle, (v) => -v)
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [0, -70]), SPRING_SLOW)
  const opacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0.06, 0.12, 0.12, 0.07])

  return (
    <motion.div
      className="absolute left-[2%] lg:left-[4%] top-[18%] w-[72px] h-[72px] sm:w-[92px] sm:h-[92px]"
      style={{ y, opacity }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="scissorGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F3E5AB" />
            <stop offset="100%" stopColor="#9E7B1F" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="2.2" stroke="url(#scissorGrad)" strokeWidth="0.9" />
        <motion.g style={{ rotate: bladeAngle, transformOrigin: '24px 24px' }}>
          <path d="M15,31 L42,12" stroke="url(#scissorGrad)" strokeWidth="0.95" strokeLinecap="round" />
          <ellipse
            cx="11"
            cy="34"
            rx="4.6"
            ry="3.2"
            transform="rotate(-35 11 34)"
            stroke="url(#scissorGrad)"
            strokeWidth="0.8"
            fill="none"
          />
        </motion.g>
        <motion.g style={{ rotate: counterBladeAngle, transformOrigin: '24px 24px' }}>
          <path d="M15,17 L42,36" stroke="url(#scissorGrad)" strokeWidth="0.95" strokeLinecap="round" />
          <ellipse
            cx="11"
            cy="14"
            rx="4.6"
            ry="3.2"
            transform="rotate(35 11 14)"
            stroke="url(#scissorGrad)"
            strokeWidth="0.8"
            fill="none"
          />
        </motion.g>
      </svg>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   Layer 2b — Sleek Comb / Botanical Leaf
───────────────────────────────────────────── */
function CombLeafIcon({ scrollYProgress }) {
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [0, -170]), SPRING_SLOW)
  const rotate = useSpring(useTransform(scrollYProgress, [0, 1], [-8, 8]), SPRING_SLOW)
  const opacity = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], [0.06, 0.11, 0.11, 0.06])

  return (
    <motion.div
      className="absolute right-[2%] lg:right-[5%] top-[36%] w-[64px] h-[96px] sm:w-[80px] sm:h-[120px]"
      style={{ y, rotate, opacity }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 80" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="combGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F3E5AB" />
            <stop offset="100%" stopColor="#9E7B1F" />
          </linearGradient>
        </defs>
        <rect x="8" y="1" width="24" height="3" rx="1.5" stroke="url(#combGrad)" strokeWidth="0.65" fill="none" />
        {[10, 14, 18, 22, 26, 30].map((x, i) => (
          <line
            key={i}
            x1={x}
            y1="4"
            x2={x}
            y2={18 + i * 1.4}
            stroke="url(#combGrad)"
            strokeWidth="0.65"
            strokeLinecap="round"
          />
        ))}
        <path d="M20,31 C10,43 10,61 20,73 C30,61 30,43 20,31 Z" stroke="url(#combGrad)" strokeWidth="0.65" fill="none" />
        <line x1="20" y1="31" x2="20" y2="73" stroke="url(#combGrad)" strokeWidth="0.45" strokeLinecap="round" />
        {[39, 47, 55, 63].map((yPos, i) => (
          <path key={i} d={`M20,${yPos} C${14 + i},${yPos - 3} ${14 + i},${yPos + 3} 20,${yPos}`} stroke="url(#combGrad)" strokeWidth="0.4" fill="none" />
        ))}
        {[39, 47, 55, 63].map((yPos, i) => (
          <path key={`r${i}`} d={`M20,${yPos} C${26 - i},${yPos - 3} ${26 - i},${yPos + 3} 20,${yPos}`} stroke="url(#combGrad)" strokeWidth="0.4" fill="none" />
        ))}
      </svg>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   Layer 2c — Diamond Star Sparkle Cluster
───────────────────────────────────────────── */
function SparkleCluster({ scrollYProgress }) {
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.18, 0.92]), SPRING)
  const rotate = useSpring(useTransform(scrollYProgress, [0, 1], [0, 72]), SPRING_SLOW)
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [0, -90]), SPRING_SLOW)
  const opacity = useTransform(scrollYProgress, [0, 0.12, 0.85, 1], [0.07, 0.12, 0.12, 0.07])

  return (
    <motion.div
      className="absolute right-[4%] lg:right-[8%] top-[12%] w-[56px] h-[56px] sm:w-[74px] sm:h-[74px]"
      style={{ scale, rotate, y, opacity }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 60 60" fill="none" className="w-full h-full">
        <defs>
          <linearGradient id="sparkleGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F3E5AB" />
            <stop offset="100%" stopColor="#D4AF37" />
          </linearGradient>
        </defs>
        <path d="M30,4 L33,27 L56,30 L33,33 L30,56 L27,33 L4,30 L27,27 Z" stroke="url(#sparkleGrad)" strokeWidth="0.75" fill="none" strokeLinejoin="round" />
        <path d="M30,14 L31.8,28.2 L46,30 L31.8,31.8 L30,46 L28.2,31.8 L14,30 L28.2,28.2 Z" stroke="url(#sparkleGrad)" strokeWidth="0.55" fill="none" strokeLinejoin="round" opacity="0.65" />
        <path d="M30,24 L36,30 L30,36 L24,30 Z" stroke="url(#sparkleGrad)" strokeWidth="0.6" fill="none" />
        {[[10, 10], [50, 10], [10, 50], [50, 50]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="1.2" fill="#D4AF37" opacity="0.55" />
        ))}
        <line x1="30" y1="2" x2="30" y2="8" stroke="url(#sparkleGrad)" strokeWidth="0.5" />
        <line x1="30" y1="52" x2="30" y2="58" stroke="url(#sparkleGrad)" strokeWidth="0.5" />
        <line x1="2" y1="30" x2="8" y2="30" stroke="url(#sparkleGrad)" strokeWidth="0.5" />
        <line x1="52" y1="30" x2="58" y2="30" stroke="url(#sparkleGrad)" strokeWidth="0.5" />
      </svg>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   Layer 3 — Ambient Bokeh Light Orbs
───────────────────────────────────────────── */
function BokehOrbs({ scrollYProgress }) {
  const x1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, 120]), SPRING_SLOW)
  const y1 = useSpring(useTransform(scrollYProgress, [0, 1], [0, 180]), SPRING_SLOW)
  const opacity1 = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.06, 0.1, 0.08, 0.06])

  const x2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -100]), SPRING_SLOW)
  const y2 = useSpring(useTransform(scrollYProgress, [0, 1], [0, -140]), SPRING_SLOW)
  const opacity2 = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0.06, 0.09, 0.1, 0.06])

  return (
    <>
      <motion.div
        className="absolute rounded-full -left-[15%] top-[5%] w-[340px] h-[340px] sm:w-[480px] sm:h-[480px]"
        style={{
          background: 'radial-gradient(circle, rgba(212,175,55,1) 0%, rgba(212,175,55,0) 70%)',
          filter: 'blur(72px)',
          x: x1,
          y: y1,
          opacity: opacity1,
        }}
        aria-hidden="true"
      />

      <motion.div
        className="absolute rounded-full -right-[15%] bottom-[10%] w-[360px] h-[360px] sm:w-[520px] sm:h-[520px]"
        style={{
          background:
            'radial-gradient(circle, rgba(243,229,171,1) 0%, rgba(212,175,55,0.5) 30%, rgba(158,123,31,0) 70%)',
          filter: 'blur(80px)',
          x: x2,
          y: y2,
          opacity: opacity2,
        }}
        aria-hidden="true"
      />
    </>
  )
}

/* ─────────────────────────────────────────────
   Main Export — SalonScrollBackdrop
   Mounts golden React Bits <Antigravity /> + scroll-linked SVG backdrop
───────────────────────────────────────────── */
export default function SalonScrollBackdrop() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()

  // Gentle vertical parallax offset on scroll so both cursor & scrolling animate the field
  const particleY = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '-5%']), SPRING_SLOW)

  if (shouldReduceMotion) {
    return (
      <div
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute inset-0">
          <Antigravity
            colors={['#F3E5AB', '#D4AF37', '#99771E']}
            colorMode="conic"
            colorSpeed={0.04}
            count={1100}
            particleShape="capsule"
            particleSize={0.85}
            magnetRadius={8.5}
            ringRadius={6.5}
            waveAmplitude={0.9}
            waveCount={3}
            waveSpeed={0.35}
            ambient={0.18}
            opacity={0.32}
            lerpSpeed={0.045}
            autoAnimate={false}
            interactive={false}
            clickBurst={false}
            intro={false}
          />
        </div>
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            background:
              'radial-gradient(ellipse at 15% 20%, rgba(212,175,55,1) 0%, transparent 60%), ' +
              'radial-gradient(ellipse at 85% 80%, rgba(212,175,55,0.8) 0%, transparent 55%)',
          }}
        />
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Layer 0: Golden WebGL2 React Bits Antigravity particle field */}
      <motion.div
        className="absolute inset-x-0 -top-[3%] h-[108%] pointer-events-none"
        style={{ y: particleY }}
      >
        <Antigravity
          colors={['#F3E5AB', '#D4AF37', '#99771E']}
          colorMode="conic"
          colorSpeed={0.04}
          count={1100}
          particleShape="capsule"
          particleSize={0.85}
          magnetRadius={8.5}
          ringRadius={6.5}
          waveAmplitude={0.9}
          waveCount={3}
          waveSpeed={0.35}
          ambient={0.18}
          opacity={0.48}
          lerpSpeed={0.045}
          autoAnimate={true}
          interactive={true}
          clickBurst={true}
        />
      </motion.div>

      {/* Layer 3: Bokeh orbs */}
      <BokehOrbs scrollYProgress={scrollYProgress} />

      {/* Layer 1: Scroll-driven SVG golden silk lines */}
      <GoldenRibbons scrollYProgress={scrollYProgress} />

      {/* Layer 2: Minimalist salon motif icons */}
      <ScissorIcon scrollYProgress={scrollYProgress} />
      <CombLeafIcon scrollYProgress={scrollYProgress} />
      <SparkleCluster scrollYProgress={scrollYProgress} />
    </div>
  )
}
