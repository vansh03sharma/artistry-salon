import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import SalonScrollBackdrop from '../components/SalonScrollBackdrop'
import BlurText from '../components/reactbits/BlurText'
import TextLoop from '../components/reactbits/TextLoop'
import TiltedCard from '../components/reactbits/TiltedCard'
import AnimatedContent from '../components/reactbits/AnimatedContent'
import PeekRating from '../components/reactbits/PeekRating'
import LuxuryHoldButton from '../components/LuxuryHoldButton'
import { useModal } from '../context/ModalContext'
import { getPreviewByLabel } from '../data/navigation'
import { assetUrl } from '../utils/assetUrl'

/* ═══════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════ */

const SERVICES = [
  {
    img: assetUrl('images/service-hair.png'),
    imgPosition: 'object-top',
    accent: 'Hair Design',
    title: 'Couture Hair & Colour',
    desc: 'From precision cuts to luminous balayage and keratin rituals — every strand is treated as a canvas for wearable art.',
    preview: {
      icon: '✦',
      description:
        'Explore our complete hair services menu — from signature blowouts and precision cuts to advanced colour artistry, keratin smoothening, and scalp wellness rituals. Each service is tailored to your unique hair story.',
      highlights: ['Precision Cuts & Styling', 'Balayage & Highlights', 'Keratin & Smoothening', 'Scalp Wellness Rituals'],
    },
  },
  {
    img: assetUrl('images/service-bridal.png'),
    imgPosition: 'object-top',
    accent: 'Bridal Studio',
    title: 'Bridal & Editorial',
    desc: 'Your wedding look, elevated. Personalised bridal trials, full glam packages, and on-location artistry for your most iconic day.',
    preview: {
      icon: '♦',
      description:
        'Your wedding day, perfected. Our Bridal Studio offers exclusive pre-wedding consultations, bridal trials, and full wedding-day glam packages tailored to your vision and aesthetic.',
      highlights: ['Bridal Hair & Makeup Trials', 'Full Bridal Party Packages', 'Pre-Wedding Skincare Programs', 'On-Location Bridal Services'],
    },
  },
  {
    img: assetUrl('images/service-skin.png'),
    imgPosition: 'object-[50%_22%]',
    accent: 'Skin & Spa',
    title: 'Luminous Skin & Spa',
    desc: 'Advanced facials, botanical rituals, and bespoke skincare programmes using internationally sourced ingredients that visibly transform.',
    preview: {
      icon: '◎',
      description:
        'Indulge in our signature skincare rituals — advanced facials, vitamin infusions, brightening treatments, and calming spa therapies designed to leave your skin luminous and deeply renewed.',
      highlights: ['Advanced Facial Treatments', 'Vitamin C & Glow Infusions', 'Hydrating Spa Rituals', 'Bespoke Skincare Programmes'],
    },
  },
]

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Bride, December 2025',
    quote:
      'Artistry Salon made my wedding day completely effortless. The bridal trial was thorough and the final look was breathtaking — I felt like myself, only elevated.',
    stars: 5,
    img: assetUrl('images/service-bridal.png'),
  },
  {
    name: 'Ananya Reddy',
    role: 'Loyal Member since 2023',
    quote:
      "I've tried countless salons across the city and nothing compares. The attention to detail, the products they use, and the overall experience is genuinely five-star.",
    stars: 5,
    img: assetUrl('images/hair-result.png'),
  },
  {
    name: 'Meera Kapoor',
    role: 'Monthly Skin Client',
    quote:
      'My skin has transformed completely in three months of their botanical facials. The team is knowledgeable, warm, and utterly professional. Worth every rupee.',
    stars: 5,
    img: assetUrl('images/service-skin.png'),
  },
]

const QUICK_NAV = [
  {
    label: 'View Full Gallery',
    icon: '◈',
    desc: 'Before & afters, bridal portfolios, editorial shoots.',
    preview: getPreviewByLabel('Gallery'),
  },
  {
    label: 'Bridal Packages',
    icon: '♦',
    desc: 'Tailored packages for your most iconic day.',
    preview: getPreviewByLabel('Bridal Studio'),
  },
  {
    label: 'Membership & Pricing',
    icon: '❋',
    desc: 'Monthly memberships, bundles & seasonal offers.',
    preview: getPreviewByLabel('Packages'),
  },
  {
    label: 'Visit Our Studio',
    icon: '◎',
    desc: 'Directions, hours & private consultation bookings.',
    preview: getPreviewByLabel('Contact'),
  },
]

const HERO_TRUST_TEXT =
  'Master Hair Architects  •  Luxury Bridal Studio  •  Couture Colour & Balayage  •  Botanical Skin Rituals  •  Personalised Consultations'

/* ═══════════════════════════════════════════════════
   MOTION VARIANTS
═══════════════════════════════════════════════════ */

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
}

const inViewOpts = { once: true, amount: 0.18 }

/* ═══════════════════════════════════════════════════
   SECTION 1 — HERO (BlurText + Golden Portal Glow)
═══════════════════════════════════════════════════ */
function HeroSection({ onBook }) {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imgScale = useSpring(useTransform(scrollYProgress, [0, 1], [1, 1.12]), { stiffness: 60, damping: 25 })
  const imgOpacity = useTransform(scrollYProgress, [0, 0.7], [0.76, 0.24])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 72])

  return (
    <section ref={heroRef} className="relative min-h-[100svh] flex items-center overflow-hidden bg-transparent">
      {/* Parallax hero image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ scale: imgScale, opacity: imgOpacity }}
      >
        <img
          src={assetUrl('images/hero-salon.png')}
          alt="Artistry Salon luxury interior lounge"
          className="w-full h-full object-cover object-center"
          draggable={false}
        />
      </motion.div>

      {/* Cinematic vignette overlays */}
      <div className="absolute inset-0 z-10 bg-obsidian/45 md:bg-transparent" />
      <div className="absolute inset-0 z-10 vignette-dark" />
      <div className="absolute bottom-0 left-0 right-0 h-48 z-10 vignette-bottom" />

      {/* Subtle Golden Portal Ambient Light Glow behind hero text */}
      <div
        className="absolute left-[-8%] top-[14%] w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] rounded-full pointer-events-none z-10"
        style={{
          background:
            'radial-gradient(circle, rgba(212,175,55,0.16) 0%, rgba(243,229,171,0.06) 35%, rgba(13,13,15,0) 70%)',
          filter: 'blur(48px)',
        }}
        aria-hidden="true"
      />

      {/* Hero content */}
      <motion.div
        style={{ y: textY }}
        className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-28 pb-24 sm:pt-24 sm:pb-20"
      >
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6 sm:mb-7">
            <span className="w-6 sm:w-8 h-px bg-gold/60 flex-shrink-0" />
            <span className="font-body text-[11px] sm:text-xs tracking-luxury uppercase text-gold/90">
              Bespoke Hair • Bridal • Skin Luxury
            </span>
          </motion.div>

          {/* Headline — React Bits BlurText (focus mode, word-by-word) */}
          <BlurText
            as="h1"
            text="Where Timeless Elegance Meets Modern Artistry"
            effect="focus"
            animateBy="words"
            delay={110}
            trigger="load"
            stepDuration={0.48}
            blur={8}
            highlightWords={{ Elegance: 'text-gold-gradient italic pr-1.5' }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-ivory leading-[1.08] mb-6"
          />

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="font-body text-warm-gray text-sm sm:text-base md:text-lg leading-relaxed mb-9 sm:mb-10 max-w-xl"
          >
            Experience tailored hair design, radiant bridal artistry, and restorative
            rituals in an atmosphere crafted for pure indulgence.
          </motion.p>

          {/* CTAs — LuxuryHoldButton primary + liquid-glass secondary */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-start gap-4 sm:gap-5">
            <LuxuryHoldButton
              label="Hold to Book"
              doneLabel="Opening..."
              onHold={onBook}
              hintAlign="left"
            />

            <Link to="/about" className="btn-liquid-glass group px-6 h-[52px]">
              Explore Our Story
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-5 sm:bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="font-body text-[10px] tracking-luxury uppercase text-gold/60">Scroll</span>
        <div className="w-px h-8 sm:h-10 bg-gradient-to-b from-gold/50 to-transparent relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full bg-gold"
            animate={{ height: ['0%', '100%', '0%'], top: ['0%', '0%', '100%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 2 — TRUST / HIGHLIGHTS LOOP (React Bits TextLoop)
═══════════════════════════════════════════════════ */
function TrustStrip() {
  return (
    <section
      aria-label="Salon Highlights"
      className="relative z-10 border-y border-gold/20 bg-charcoal/70 backdrop-blur-md py-1.5 overflow-hidden"
    >
      <TextLoop
        text={HERO_TRUST_TEXT}
        shape="line"
        viewBox="0 222 1200 76"
        speed={62}
        scrollBoost={2.5}
        separator="◆"
        ribbon={false}
        color="#D4AF37"
        fontSize={16}
        fontWeight={500}
        letterSpacing={4}
        edgeFade={0.4}
        pauseOnHover={true}
        style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
      />
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 3 — SIGNATURE SERVICES (TiltedCard)
═══════════════════════════════════════════════════ */
function ServicesSection({ onPreview }) {
  return (
    <section className="relative z-10 py-24 md:py-36 px-6 lg:px-10 max-w-7xl mx-auto">
      {/* Header */}
      <AnimatedContent
        distance={36}
        blur={4}
        stagger={0.1}
        threshold={0.15}
        className="text-center mb-16 md:mb-20"
      >
        <p className="font-body text-xs tracking-luxury uppercase text-gold/65 mb-3">
          Our Specialities
        </p>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-ivory">
          Crafted Around Your{' '}
          <span className="text-gold-gradient italic">Signature Style</span>
        </h2>
        <div className="divider-gold w-24 mx-auto mt-6" />
      </AnimatedContent>

      {/* Cards grid — TiltedCard with restrained luxury 3D tilt */}
      <AnimatedContent
        distance={40}
        blur={4}
        stagger={0.08}
        threshold={0.12}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch"
      >
        {SERVICES.map((svc, i) => (
          <div key={i} className="h-full">
            <TiltedCard
              containerWidth="100%"
              containerHeight="auto"
              imageWidth="100%"
              imageHeight="auto"
              rotateAmplitude={8}
              scaleOnHover={1.03}
              glareColor="#F3E5AB"
              glare={0.38}
              shadow={0.45}
              radius={4}
              showTooltip={false}
              intro={false}
              className="h-full"
              style={{
                '--tc-rim-color': 'rgba(212, 175, 55, 0.24)',
                '--tc-rim-light': 'rgba(243, 229, 171, 0.3)',
                '--tc-shadow-color': 'rgba(0, 0, 0, 0.7)',
              }}
            >
              <article
                onClick={() => onPreview({ label: svc.title, ...svc.preview })}
                className="service-card group bg-charcoal/90 backdrop-blur-md overflow-hidden cursor-pointer flex flex-col h-full w-full"
              >
                {/* Gold top accent line */}
                <div className="h-px bg-gold-gradient flex-shrink-0" />

                {/* Tall portrait-aware image frame */}
                <div className="relative overflow-hidden h-96 md:h-80 lg:h-[400px] flex-shrink-0 bg-charcoal">
                  <img
                    src={svc.img}
                    alt={svc.title}
                    className={`service-img w-full h-full object-cover ${svc.imgPosition}`}
                  />
                  {/* Dark gradient over bottom edge */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/15 to-transparent" />

                  {/* Accent badge */}
                  <div className="absolute top-4 left-4">
                    <span className="glass-card px-3 py-1 font-body text-[10px] tracking-luxury uppercase text-gold/85">
                      {svc.accent}
                    </span>
                  </div>
                </div>

                {/* Text */}
                <div className="p-6 lg:p-7 flex flex-col flex-1">
                  <h3 className="font-display text-2xl font-semibold text-ivory mb-3 group-hover:text-gold transition-colors duration-300">
                    {svc.title}
                  </h3>
                  <div className="divider-gold w-10 mb-4" />
                  <p className="font-body text-sm text-warm-gray leading-relaxed mb-6 flex-1">
                    {svc.desc}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onPreview({ label: svc.title, ...svc.preview })
                    }}
                    className="self-start flex items-center gap-2 font-body text-xs tracking-widest uppercase text-gold/85 hover:text-gold transition-colors duration-300 group/btn"
                  >
                    View Service Menu
                    <span className="transition-transform duration-300 group-hover/btn:translate-x-1">→</span>
                  </button>
                </div>
              </article>
            </TiltedCard>
          </div>
        ))}
      </AnimatedContent>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 4 — THE ARTISTRY EXPERIENCE (AnimatedContent)
═══════════════════════════════════════════════════ */
function ExperienceSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useSpring(
    useTransform(scrollYProgress, [0, 1], [28, -28]),
    { stiffness: 50, damping: 20 }
  )

  return (
    <section ref={ref} className="relative z-10 py-24 md:py-36 px-6 lg:px-10 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">

          {/* Left — Parallax framed image */}
          <AnimatedContent
            distance={40}
            blur={4}
            threshold={0.15}
            className="relative order-2 lg:order-1 pb-6 lg:pb-0"
          >
            {/* Outer gold frame offset */}
            <div
              className="absolute -top-3 -left-3 sm:-top-4 sm:-left-4 w-full h-full border border-gold/20 rounded-sm pointer-events-none z-10"
              aria-hidden="true"
            />

            {/* Image with overscanned parallax */}
            <div className="relative overflow-hidden rounded-sm h-[400px] sm:h-[520px] md:h-[580px] bg-charcoal">
              <motion.img
                src={assetUrl('images/experience-studio.png')}
                alt="Artistry Salon studio"
                className="relative -top-[8%] w-full h-[116%] object-cover object-center"
                style={{ y: imgY }}
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-obsidian/50 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 16 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={inViewOpts}
              transition={{ delay: 0.35, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-2 right-2 sm:-bottom-6 sm:-right-4 glass-card px-5 sm:px-6 py-4 sm:py-5 shadow-gold-glow z-20"
            >
              <p className="font-body text-[10px] tracking-luxury uppercase text-gold/75 mb-1">
                Our Promise
              </p>
              <p className="font-display text-lg font-semibold text-ivory leading-tight">
                100% Bespoke<br />Consultation
              </p>
              <div className="divider-gold w-12 mt-2" />
            </motion.div>
          </AnimatedContent>

          {/* Right — Editorial story text */}
          <div className="order-1 lg:order-2">
            <AnimatedContent distance={40} blur={4} stagger={0.08} threshold={0.15}>
              <p className="font-body text-xs tracking-luxury uppercase text-gold/65 mb-3">
                The Artistry Experience
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-ivory leading-tight mb-6">
                A Sanctuary Built for{' '}
                <span className="text-gold-gradient italic">Your Story</span>
              </h2>
              <div className="divider-gold w-16 mb-8" />

              <AnimatedContent distance={40} blur={4} stagger={0.08} threshold={0.12} className="space-y-6">
                {[
                  {
                    icon: '✦',
                    title: 'Unhurried, One-on-One Care',
                    text: "Every appointment is a private session — no rushing, no sharing chairs. Your stylist's complete attention, from consultation to final reveal.",
                  },
                  {
                    icon: '◈',
                    title: 'International-Grade Products',
                    text: 'We exclusively use globally sourced, dermatologist-approved formulations — Olaplex, Davines, La Biosthetique — chosen for your unique hair and skin.',
                  },
                  {
                    icon: '◎',
                    title: 'Luxury Hygiene Standards',
                    text: 'Clinical-grade sterilisation, single-use consumables, and a pristine environment that meets the highest standards of professional beauty care.',
                  },
                ].map((point) => (
                  <div key={point.title} className="flex gap-4">
                    <span className="text-gold text-lg mt-0.5 flex-shrink-0">{point.icon}</span>
                    <div>
                      <h4 className="font-body text-sm font-semibold text-ivory mb-1">{point.title}</h4>
                      <p className="font-body text-sm text-warm-gray leading-relaxed">{point.text}</p>
                    </div>
                  </div>
                ))}
              </AnimatedContent>

              <div className="mt-10">
                <Link to="/about" className="btn-liquid-glass px-8 py-3.5">
                  Discover Artistry Salon
                  <span>→</span>
                </Link>
              </div>
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 5 — QUICK NAVIGATION SHOWCASE GRID
═══════════════════════════════════════════════════ */
function QuickNavSection({ onPreview }) {
  return (
    <section className="relative z-10 py-20 md:py-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <AnimatedContent
          distance={32}
          blur={4}
          stagger={0.08}
          threshold={0.15}
          className="text-center mb-14"
        >
          <p className="font-body text-xs tracking-luxury uppercase text-gold/65 mb-3">
            Explore More
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ivory">
            Everything You Need, Under One Roof
          </h2>
        </AnimatedContent>

        <AnimatedContent
          distance={36}
          blur={4}
          stagger={0.08}
          threshold={0.12}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {QUICK_NAV.map((item, i) => (
            <button
              key={i}
              type="button"
              onClick={() => onPreview({ ...item.preview, label: item.label })}
              className="group glass-card p-7 text-left hover:border-gold/40 hover:shadow-gold-glow-sm transition-all duration-500 cursor-pointer flex flex-col items-start h-full"
            >
              <span className="text-2xl text-gold/65 group-hover:text-gold transition-colors duration-300 block mb-4">
                {item.icon}
              </span>
              <h3 className="font-body text-sm font-semibold text-ivory mb-2 group-hover:text-gold transition-colors duration-300">
                {item.label}
              </h3>
              <p className="font-body text-xs text-warm-gray leading-relaxed mb-5 flex-1">
                {item.desc}
              </p>
              <span className="font-body text-[10px] tracking-widest uppercase text-gold/60 group-hover:text-gold transition-colors duration-300 flex items-center gap-1.5 mt-auto">
                Explore
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </button>
          ))}
        </AnimatedContent>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 6a — TESTIMONIALS (PeekRating)
═══════════════════════════════════════════════════ */
const EXPERIENCE_LABELS = ['Fair', 'Good', 'Refined', 'Luxurious', 'Pure Artistry']

function TestimonialsSection() {
  const [experienceRating, setExperienceRating] = useState(0)

  return (
    <section className="relative z-10 py-20 md:py-28 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <AnimatedContent
          distance={36}
          blur={4}
          stagger={0.08}
          threshold={0.15}
          className="text-center mb-16"
        >
          <p className="font-body text-xs tracking-luxury uppercase text-gold/65 mb-3">
            Client Stories
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-ivory">
            Voices of <span className="text-gold-gradient italic">Artistry</span>
          </h2>
          <div className="divider-gold w-20 mx-auto mt-6" />
        </AnimatedContent>

        <AnimatedContent
          distance={40}
          blur={4}
          stagger={0.08}
          threshold={0.12}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="glass-card p-7 sm:p-8 flex flex-col h-full">
              <div className="mb-3">
                <PeekRating
                  readOnly
                  value={t.stars}
                  count={5}
                  size={18}
                  activeColor="#D4AF37"
                  idleColor="#3A352A"
                />
              </div>

              <span className="font-display text-5xl text-gold/20 leading-none mb-2 select-none" aria-hidden="true">
                "
              </span>

              <p className="font-body text-sm text-warm-gray leading-relaxed flex-1 mb-6">
                {t.quote}
              </p>

              <div className="divider-gold w-10 mb-5" />

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-gold/25 bg-charcoal">
                  <img src={t.img} alt={t.name} className="w-full h-full object-cover object-top" />
                </div>
                <div>
                  <p className="font-body text-sm font-semibold text-ivory">{t.name}</p>
                  <p className="font-body text-xs text-warm-gray/70">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </AnimatedContent>

        {/* Interactive Client Experience Rating Card — overflow-visible keeps PeekRating tooltips unclipped */}
        <AnimatedContent
          distance={32}
          blur={4}
          threshold={0.15}
          className="mt-10 sm:mt-12"
        >
          <div className="glass-card overflow-visible p-8 sm:p-10 max-w-2xl mx-auto text-center">
            <p className="font-body text-[11px] tracking-luxury uppercase text-gold/70 mb-2">
              Interactive Preview
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ivory mb-2">
              How Does This Luxury Experience Feel?
            </h3>
            <p className="font-body text-xs sm:text-sm text-warm-gray/80 mb-3">
              Hover or tap a star below to rate this showcase.
            </p>

            <div className="flex justify-center overflow-visible py-1">
              <PeekRating
                defaultValue={0}
                count={5}
                shape="star"
                size={32}
                labels={EXPERIENCE_LABELS}
                activeColor="#D4AF37"
                idleColor="#3A352A"
                tipColor="#16161A"
                tipTextColor="#F3E5AB"
                lift={7}
                magnify={1.18}
                popScale={1.3}
                showTip={true}
                allowClear={true}
                onChange={setExperienceRating}
                ariaLabel="Rate the Artistry Salon luxury experience"
                className="peek-rating-luxury"
              />
            </div>

            <div className="min-h-[24px] mt-4 flex items-center justify-center">
              {experienceRating > 0 ? (
                <p className="font-body text-sm text-gold-light tracking-wide">
                  Thank you — rated {experienceRating}/5 ({EXPERIENCE_LABELS[experienceRating - 1]})!
                </p>
              ) : (
                <p className="font-body text-xs text-warm-gray/50 italic">
                  Select a star rating to share your impression
                </p>
              )}
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   SECTION 6b — FINAL GOLD CTA BANNER (HoldButton)
═══════════════════════════════════════════════════ */
function CTABanner({ onBook }) {
  return (
    <section className="relative z-10 py-24 md:py-36 px-8 sm:px-6 lg:px-10 overflow-hidden">
      {/* Background image with heavy vignette */}
      <div className="absolute inset-0 z-0 bg-charcoal">
        <img
          src={assetUrl('images/hero-salon.png')}
          alt=""
          className="w-full h-full object-cover object-center"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-obsidian/90" />
      </div>

      {/* Gold border frame */}
      <div className="absolute inset-4 sm:inset-6 md:inset-12 border border-gold/15 pointer-events-none z-10 rounded-sm" aria-hidden="true" />

      {/* Content */}
      <AnimatedContent
        distance={36}
        blur={4}
        stagger={0.08}
        threshold={0.15}
        className="relative z-20 max-w-3xl mx-auto text-center"
      >
        <p className="font-body text-xs tracking-luxury uppercase text-gold/65 mb-4">
          Begin Your Journey
        </p>

        <h2 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold text-ivory leading-tight mb-5">
          Ready for Your{' '}
          <span className="text-gold-gradient italic">Transformation?</span>
        </h2>

        <div className="divider-gold w-24 mx-auto mb-7" />

        <p className="font-body text-warm-gray text-sm sm:text-base leading-relaxed mb-10 max-w-xl mx-auto">
          Reserve your chair at Artistry Salon and step into an experience designed
          entirely around you — from the moment you arrive to the final reveal.
        </p>

        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-center gap-4 sm:gap-5">
          <LuxuryHoldButton
            label="Hold to Reserve Chair"
            doneLabel="Reserved ✨"
            onHold={onBook}
          />

          <Link to="/about" className="btn-liquid-glass px-8 h-[52px]">
            Learn About Us
          </Link>
        </div>

        <p className="font-display italic text-gold/45 text-lg mt-12">
          "Where every visit is a moment of pure artistry."
        </p>
      </AnimatedContent>
    </section>
  )
}

/* ═══════════════════════════════════════════════════
   PAGE ROOT — HomePage
═══════════════════════════════════════════════════ */
export default function HomePage() {
  const { openBooking, openPreview } = useModal()

  return (
    <>
      {/* Fixed scroll backdrop with WebGL SideRays + SVG silk ribbons — z-0 */}
      <SalonScrollBackdrop />

      {/* Page content — relative z-10 */}
      <main className="relative z-10 overflow-x-hidden">
        <HeroSection onBook={() => openBooking()} />
        <TrustStrip />
        <ServicesSection onPreview={openPreview} />

        {/* Hairline divider between sections */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="divider-gold" />
        </div>

        <ExperienceSection />

        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="divider-gold" />
        </div>

        <QuickNavSection onPreview={openPreview} />
        <TestimonialsSection />
        <CTABanner onBook={() => openBooking()} />
      </main>
    </>
  )
}
