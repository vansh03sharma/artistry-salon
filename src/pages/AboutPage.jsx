import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  animate,
} from 'framer-motion'
import SalonScrollBackdrop from '../components/SalonScrollBackdrop'
import ScrollReveal from '../components/reactbits/ScrollReveal'
import AnimatedContent from '../components/reactbits/AnimatedContent'
import ScrollExpand from '../components/reactbits/ScrollExpand'
import GlareHover from '../components/reactbits/GlareHover'
import BlurText from '../components/reactbits/BlurText'
import { useModal } from '../context/ModalContext'
import { getPreviewByLabel } from '../data/navigation'
import { assetUrl } from '../utils/assetUrl'

/* ═══════════════════════════════════════════════════
   MOTION VARIANTS
═══════════════════════════════════════════════════ */
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] } },
}
const fadeLeft = {
  hidden: { opacity: 0, x: -36 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] } },
}
const fadeRight = {
  hidden: { opacity: 0, x: 36 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] } },
}
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
}
const inView = { once: true, amount: 0.18 }

/* ═══════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════ */
const METRICS = [
  { value: 10, suffix: '+', decimals: 0, label: 'Years of Combined Artistry' },
  { value: 5000, suffix: '+', decimals: 0, label: 'Radiant Transformations' },
  { value: 100, suffix: '%', decimals: 0, label: 'Authentic Luxury Products' },
  { value: 4.9, suffix: '★', decimals: 1, label: 'Client Satisfaction Rating' },
]

const PILLARS = [
  {
    num: '01',
    title: 'Bespoke Consultations',
    desc: 'Every service begins with a tailored diagnosis of your hair texture, skin tone, and personal aesthetic — because no two clients are the same.',
  },
  {
    num: '02',
    title: 'World-Class Formulations',
    desc: 'We partner exclusively with dermatologist-tested, ammonia-conscious, salon-grade luxury brands trusted by editorial teams worldwide.',
  },
  {
    num: '03',
    title: 'Uncompromising Hygiene',
    desc: 'Hospital-grade sanitisation of every tool and station between appointments — giving you total peace of mind and absolute safety.',
  },
  {
    num: '04',
    title: 'Calm, Golden Ambience',
    desc: 'Soft lighting, curated acoustics, and complimentary artisanal refreshments turn every visit into a private retreat from the world.',
  },
]

/* ═══════════════════════════════════════════════════
   ANIMATED COUNTER
═══════════════════════════════════════════════════ */
function AnimatedCounter({ value, suffix, decimals }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState('0' + suffix)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(0, value, {
      duration: 2.2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(v) {
        const formatted = decimals
          ? v.toFixed(decimals)
          : Math.floor(v).toLocaleString()
        setDisplay(formatted + suffix)
      },
    })
    return controls.stop
  }, [isInView, value, suffix, decimals])

  return <span ref={ref}>{display}</span>
}

/* ═══════════════════════════════════════════════════
   SECTION 1 — EDITORIAL PAGE HEADER
═══════════════════════════════════════════════════ */
function PageHeader() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgScale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 1.1]), { stiffness: 55, damping: 24 })
  const imgOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.25])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 68])

  return (
    <section
      ref={ref}
      className="relative min-h-[72vh] flex items-center justify-center overflow-hidden bg-obsidian"
    >
      {/* Background — parallax artisan styling tools image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale: imgScale, opacity: imgOpacity }}
      >
        <img
          src={assetUrl('images/tools-styling.png')}
          alt="Artisan hairdressing shears, comb, and luxury botanical serums"
          className="w-full h-full object-cover object-center"
          draggable={false}
        />
      </motion.div>

      {/* Vignettes */}
      <div className="absolute inset-0 z-10 bg-obsidian/75" />
      <div className="absolute inset-0 z-10 vignette-bottom" />

      {/* Subtle golden portal ambient light glow behind header */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full pointer-events-none z-10"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.14) 0%, rgba(243,229,171,0.04) 40%, rgba(13,13,15,0) 70%)',
          filter: 'blur(48px)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        style={{ y: textY }}
        className="relative z-20 max-w-4xl mx-auto px-6 lg:px-10 text-center pt-32 pb-16"
      >
        <motion.div variants={stagger} initial="hidden" animate="visible">
          {/* Eyebrow */}
          <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 sm:gap-4 mb-6">
            <span className="w-8 sm:w-10 h-px bg-gold/50" />
            <span className="font-body text-[11px] sm:text-xs tracking-luxury uppercase text-gold/85">
              Our Heritage &amp; Vision
            </span>
            <span className="w-8 sm:w-10 h-px bg-gold/50" />
          </motion.div>

          {/* Headline — BlurText */}
          <BlurText
            as="h1"
            text="The Art Behind Artistry Salon"
            effect="focus"
            animateBy="words"
            delay={100}
            trigger="load"
            stepDuration={0.45}
            blur={8}
            highlightWords={{
              Artistry: 'text-gold-gradient italic pr-1',
              Salon: 'text-gold-gradient italic',
            }}
            className="justify-center font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-ivory leading-[1.07] mb-7"
          />

          {/* Divider */}
          <motion.div variants={fadeUp} className="divider-gold w-24 mx-auto mb-7" />

          {/* Subtitle */}
          <motion.p
            variants={fadeUp}
            className="font-body text-warm-gray text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Born from a passion for precision craft and understated luxury, Artistry
            Salon is more than a destination for beauty — it is a sanctuary where
            confidence is sculpted.
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 2 — BRAND STORY (ScrollReveal scrub illumination)
═══════════════════════════════════════════════════ */
function BrandStory() {
  const imgRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'end start'] })
  const imgY = useSpring(
    useTransform(scrollYProgress, [0, 1], [28, -28]),
    { stiffness: 45, damping: 20 }
  )

  return (
    <section className="relative z-10 py-24 md:py-36 px-6 lg:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">

          {/* Left — Parallax framed image */}
          <motion.div
            ref={imgRef}
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={inView}
            className="relative order-2 lg:order-1"
          >
            {/* Offset gold border frame */}
            <div
              className="absolute -top-3 -left-3 sm:-top-5 sm:-left-5 w-full h-full border border-gold/25 rounded-sm pointer-events-none z-10"
              aria-hidden="true"
            />
            <div
              className="hidden sm:block absolute -bottom-3 -right-3 w-3/4 h-1/2 border border-gold/10 rounded-sm pointer-events-none z-10"
              aria-hidden="true"
            />

            {/* Overscanned parallax image */}
            <div className="relative overflow-hidden rounded-sm h-[380px] sm:h-[500px] md:h-[560px] bg-charcoal">
              <motion.img
                src={assetUrl('images/about-story.png')}
                alt="Artistry Salon studio architecture"
                className="relative -top-[8%] w-full h-[116%] object-cover object-center"
                style={{ y: imgY }}
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/45 via-transparent to-transparent" />
            </div>

            {/* Sample copy disclaimer pill */}
            <div className="mt-5 flex justify-start">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-gold/5 border border-gold/15 rounded-sm">
                <span className="text-gold/60 text-xs">◈</span>
                <span className="font-body text-xs text-warm-gray/60 italic">
                  Sample copy shown for layout preview — will be customized with your exact salon story.
                </span>
              </span>
            </div>
          </motion.div>

          {/* Right — Story copy with React Bits ScrollReveal (scrub + gold highlight) */}
          <div className="order-1 lg:order-2">
            <AnimatedContent distance={32} blur={4} stagger={0.08} threshold={0.15}>
              <p className="font-body text-xs tracking-luxury uppercase text-gold/65 mb-3">
                Our Story
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-ivory leading-tight mb-6">
                Precision Craft.{' '}
                <span className="text-gold-gradient italic">Personal Art.</span>
              </h2>
              <div className="divider-gold w-16 mb-8" />
            </AnimatedContent>

            {/* Paragraph 1 — ScrollReveal */}
            <ScrollReveal
              as="p"
              mode="scrub"
              highlightColor="#D4AF37"
              enableBlur={true}
              baseRotation={0}
              baseOpacity={0.28}
              blurStrength={3}
              stagger={0.04}
              wordAnimationEnd="top 42%"
              containerClassName="mb-6"
              textClassName="font-body text-warm-gray text-base leading-[1.85]"
            >
              Founded with a single vision — to elevate everyday grooming into a deeply personal art form — Artistry Salon blends international styling techniques with warm, unhurried hospitality. Every chair, lighting angle, and mirror in our studio was intentionally designed to make you feel celebrated the moment you walk through our doors.
            </ScrollReveal>

            {/* Paragraph 2 — ScrollReveal */}
            <ScrollReveal
              as="p"
              mode="scrub"
              highlightColor="#D4AF37"
              enableBlur={true}
              baseRotation={0}
              baseOpacity={0.28}
              blurStrength={3}
              stagger={0.04}
              wordAnimationEnd="top 48%"
              containerClassName="mb-10"
              textClassName="font-body text-warm-gray text-base leading-[1.85]"
            >
              From custom-blended hair colour that moves naturally in the light to timeless bridal looks designed to stay flawless for hours, our artisans study your features, lifestyle, and individuality before a single scissor is lifted.
            </ScrollReveal>

            {/* Values tags */}
            <div className="flex flex-wrap gap-2.5 sm:gap-3 mb-10">
              {['Precision', 'Artistry', 'Warmth', 'Luxury', 'Integrity'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 border border-gold/20 font-body text-xs tracking-widest uppercase text-gold/75 hover:border-gold/50 hover:text-gold transition-all duration-300 cursor-default rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div>
              <Link to="/" className="btn-liquid-glass px-6 py-3">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 3 — CREDIBILITY STRIP (ANIMATED COUNTERS)
═══════════════════════════════════════════════════ */
function CredibilityStrip() {
  return (
    <section className="relative z-10 py-16 md:py-20 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="divider-gold mb-12 md:mb-16" />

        <AnimatedContent
          distance={32}
          blur={4}
          stagger={0.08}
          threshold={0.15}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-gold/10"
        >
          {METRICS.map((m, i) => (
            <div
              key={i}
              className="bg-charcoal/85 backdrop-blur-sm px-4 sm:px-6 lg:px-8 py-8 sm:py-10 text-center group hover:bg-charcoal transition-colors duration-300"
            >
              <div className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-gold-gradient mb-3 tabular-nums">
                <AnimatedCounter
                  value={m.value}
                  suffix={m.suffix}
                  decimals={m.decimals}
                />
              </div>
              <p className="font-body text-[11px] sm:text-xs tracking-wider sm:tracking-widest uppercase text-warm-gray/75 leading-relaxed">
                {m.label}
              </p>
              <div className="h-px bg-gold-gradient mt-5 sm:mt-6 mx-auto w-0 group-hover:w-12 transition-all duration-500" />
            </div>
          ))}
        </AnimatedContent>

        <div className="divider-gold mt-12 md:mt-16" />
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 4 — FOUR PILLARS (AnimatedContent 2x2 Grid)
═══════════════════════════════════════════════════ */
function FourPillars() {
  return (
    <section className="relative z-10 py-20 md:py-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <AnimatedContent
          distance={32}
          blur={4}
          stagger={0.08}
          threshold={0.15}
          className="text-center mb-16"
        >
          <p className="font-body text-xs tracking-luxury uppercase text-gold/65 mb-3">
            What We Stand For
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-ivory">
            Our Four{' '}
            <span className="text-gold-gradient italic">Pillars</span>
          </h2>
          <div className="divider-gold w-20 mx-auto mt-6" />
        </AnimatedContent>

        {/* 2×2 Grid — React Bits AnimatedContent */}
        <AnimatedContent
          distance={36}
          blur={4}
          stagger={0.08}
          threshold={0.12}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {PILLARS.map((p, i) => (
            <div
              key={i}
              className="group glass-card p-7 sm:p-10 hover:border-gold/40 hover:shadow-gold-glow-sm transition-all duration-500 relative overflow-hidden h-full"
            >
              {/* Large watermark number */}
              <span
                className="absolute -top-3 -right-1 font-display text-7xl sm:text-8xl font-semibold text-gold/[0.04] select-none pointer-events-none leading-none"
                aria-hidden="true"
              >
                {p.num}
              </span>

              {/* Gold top accent bar */}
              <div className="h-px w-10 bg-gold-gradient mb-6 sm:mb-7 group-hover:w-16 transition-all duration-500" />

              {/* Number label */}
              <p className="font-body text-xs tracking-luxury uppercase text-gold/60 mb-3">
                {p.num}
              </p>

              {/* Title */}
              <h3 className="font-display text-2xl md:text-3xl font-semibold text-ivory mb-4 group-hover:text-gold transition-colors duration-300">
                {p.title}
              </h3>

              {/* Description */}
              <p className="font-body text-sm text-warm-gray leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </AnimatedContent>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 5 — FOUNDER SPOTLIGHT
═══════════════════════════════════════════════════ */
function FounderSpotlight() {
  return (
    <section className="relative z-10 py-20 md:py-28 px-6 lg:px-10">
      <div className="max-w-6xl mx-auto">
        <AnimatedContent
          distance={32}
          blur={4}
          stagger={0.08}
          threshold={0.15}
          className="text-center mb-14"
        >
          <p className="font-body text-xs tracking-luxury uppercase text-gold/65 mb-3">
            Creative Direction
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-ivory">
            The Vision Behind the{' '}
            <span className="text-gold-gradient italic">Chair</span>
          </h2>
          <div className="divider-gold w-20 mx-auto mt-6" />
        </AnimatedContent>

        <div className="glass-card overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-5">
            {/* Left — portrait panel with object-top so face is never cropped */}
            <motion.div
              variants={fadeLeft}
              initial="hidden"
              whileInView="visible"
              viewport={inView}
              className="md:col-span-2 relative h-[420px] sm:h-[480px] md:h-auto md:min-h-[520px] overflow-hidden bg-charcoal"
            >
              <img
                src={assetUrl('images/about-founder.png')}
                alt="Lead Creative Director portrait"
                className="w-full h-full object-cover object-top service-img"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-charcoal/60 hidden md:block" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-transparent md:hidden" />
              <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient" />
            </motion.div>

            {/* Right — quote panel */}
            <motion.div
              variants={fadeRight}
              initial="hidden"
              whileInView="visible"
              viewport={inView}
              className="md:col-span-3 p-7 sm:p-10 md:p-14 flex flex-col justify-center"
            >
              <span
                className="font-display text-7xl sm:text-8xl text-gold/15 leading-none mb-2 sm:mb-4 select-none"
                aria-hidden="true"
              >
                "
              </span>

              <blockquote className="font-display text-2xl md:text-3xl font-light text-ivory italic leading-[1.48] mb-8">
                True beauty never looks forced. Our job isn't to change who you
                are — it's to reveal the most effortless, luminous version of
                yourself.
              </blockquote>

              <div className="divider-gold w-16 mb-7" />

              <div className="mb-6">
                <p className="font-body text-sm font-semibold text-ivory mb-1">
                  Lead Creative Director (Sample Profile)
                </p>
                <p className="font-body text-xs tracking-widest uppercase text-gold/65">
                  Artistry Salon — Creative Direction
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {['15 Yrs Experience', 'Vidal Sassoon Trained', 'Bridal Specialist', 'Colour Authority'].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 border border-gold/20 font-body text-[10px] tracking-widest uppercase text-warm-gray/75 rounded-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="font-body text-xs text-warm-gray/40 italic mt-8">
                * Profile will be updated with real founder details in the final version.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 6 — STUDIO ATMOSPHERE BANNER (ScrollExpand)
═══════════════════════════════════════════════════ */
function StudioBanner({ onBook, onPreviewServices }) {
  return (
    <section className="relative z-10 mt-10">
      <ScrollExpand
        src={assetUrl('images/about-space.png')}
        alt="Artistry Salon waiting lounge atmosphere"
        useWindowScroll={true}
        startWidth={74}
        startHeight={62}
        startRadius={24}
        endRadius={0}
        mediaZoom={1.18}
        scrollDistance={0.75}
        holdDistance={0.22}
        overlayScrim={0.82}
        title="Step Inside the Golden Experience"
        titleClassName="font-display font-semibold tracking-normal text-ivory"
        scrollHint="Scroll to enter the studio"
      >
        <div className="max-w-3xl mx-auto text-center px-6 py-8 sm:px-10 sm:py-10 rounded-2xl bg-obsidian/55 backdrop-blur-sm border border-gold/15 shadow-glass">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-5">
            <span className="w-8 sm:w-10 h-px bg-gold/50" />
            <span className="font-body text-xs tracking-luxury uppercase text-gold/80">
              The Studio
            </span>
            <span className="w-8 sm:w-10 h-px bg-gold/50" />
          </div>

          <h2 className="font-display text-3xl sm:text-5xl md:text-6xl font-semibold text-ivory leading-tight mb-5">
            Step Inside the{' '}
            <span className="text-gold-gradient italic">Golden Experience</span>
          </h2>

          <div className="divider-gold w-24 mx-auto mb-6" />

          <p className="font-body text-warm-gray text-sm sm:text-base leading-relaxed mb-9 max-w-xl mx-auto">
            Our studio was designed with intention — from the warm amber lighting and
            plush treatment chairs to the quiet room acoustics and scent of botanical
            oils that greets you at the door.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
            <GlareHover
              variant="sheen"
              glareColor="#F3E5AB"
              glareOpacity={0.45}
              borderRadius="2px"
              borderColor="rgba(243,229,171,0.35)"
              className="shadow-gold-glow-sm hover:shadow-gold-glow transition-shadow duration-300"
            >
              <button
                type="button"
                onClick={onBook}
                className="btn-gold px-10 py-4 text-sm"
              >
                Book Your Visit
              </button>
            </GlareHover>

            <button
              type="button"
              onClick={onPreviewServices}
              className="btn-liquid-glass px-8 py-4"
            >
              Explore Services
            </button>
          </div>

          <p className="font-display italic text-gold/50 text-lg mt-10 hidden sm:block">
            "Every corner was designed to make you feel worthy of the finest."
          </p>
        </div>
      </ScrollExpand>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   PAGE ROOT — AboutPage
═══════════════════════════════════════════════════ */
export default function AboutPage() {
  const { openBooking, openPreview } = useModal()

  return (
    <>
      {/* Fixed scroll backdrop with WebGL Silk + SVG silk ribbons — z-0 */}
      <SalonScrollBackdrop />

      {/* Page content — overflow-x-clip keeps sticky ScrollExpand working cleanly */}
      <main className="relative z-10 overflow-x-clip">
        <PageHeader />
        <BrandStory />
        <CredibilityStrip />
        <FourPillars />
        <FounderSpotlight />
        <StudioBanner
          onBook={() => openBooking()}
          onPreviewServices={() => openPreview(getPreviewByLabel('Services'))}
        />
      </main>
    </>
  )
}
