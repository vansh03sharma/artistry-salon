import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { NAV_LINKS } from '../data/navigation'
import { useModal } from '../context/ModalContext'
import GlareHover from './reactbits/GlareHover'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const { openBooking, openPreview } = useModal()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile drawer cleanly on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const handleNavClick = (link) => {
    if (link.type === 'route') return
    openPreview({ label: link.label, ...link.preview })
    setMobileOpen(false)
  }

  return (
    <motion.header
      initial={shouldReduceMotion ? false : { y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 px-3 sm:px-6 transition-all duration-500 ${
        scrolled ? 'pt-2 sm:pt-3' : 'pt-3 sm:pt-5'
      }`}
    >
      {/* Floating dark frosted-glass pill */}
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-full backdrop-blur-xl border ${
          scrolled
            ? 'max-w-6xl lg:max-w-[74rem] bg-obsidian/85 border-gold/30 shadow-[0_12px_40px_rgba(0,0,0,0.65),0_0_24px_rgba(212,175,55,0.08)] px-5 sm:px-8'
            : 'max-w-7xl bg-obsidian/55 border-gold/20 shadow-[0_8px_32px_rgba(0,0,0,0.45)] px-5 sm:px-8'
        }`}
      >
        <div
          className={`flex items-center justify-between transition-all duration-500 ${
            scrolled ? 'h-14 sm:h-16' : 'h-16 sm:h-[72px]'
          }`}
        >
          {/* Brand Wordmark */}
          <NavLink to="/" end className="flex flex-col items-start group">
            <span className="font-display text-xl sm:text-2xl font-semibold text-gold-gradient tracking-luxury leading-none">
              ARTISTRY
            </span>
            <span className="font-body text-[8px] sm:text-[9px] tracking-wider-xl text-gold/60 uppercase mt-0.5 group-hover:text-gold/90 transition-colors duration-300">
              SALON
            </span>
          </NavLink>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {NAV_LINKS.map((link) =>
              link.type === 'route' ? (
                <NavLink
                  key={link.label}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              ) : (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link)}
                  className="nav-link"
                >
                  {link.label}
                </button>
              )
            )}
          </div>

          {/* Right: GlareHover Book CTA + Hamburger */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:block">
              <GlareHover
                variant="sheen"
                glareColor="#F3E5AB"
                glareOpacity={0.45}
                borderRadius="9999px"
                borderColor="rgba(243,229,171,0.35)"
                className="shadow-gold-glow-sm hover:shadow-gold-glow transition-shadow duration-300"
              >
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className={`btn-gold !rounded-full transition-all duration-300 ${
                    scrolled ? '!px-5 !py-2 !text-xs' : '!px-6 !py-2.5 !text-xs'
                  }`}
                >
                  Book Appointment
                </button>
              </GlareHover>
            </div>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2 group"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="block w-6 h-px bg-gold transition-all duration-300"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-4 h-px bg-gold/70 transition-all duration-300"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="block w-6 h-px bg-gold transition-all duration-300"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer — staggered blur-to-sharp reveals */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden mx-auto max-w-7xl mt-2.5 rounded-2xl overflow-hidden bg-charcoal/95 backdrop-blur-xl border border-gold/25 shadow-glass"
          >
            <div className="px-6 py-7 flex flex-col gap-5">
              {NAV_LINKS.map((link, i) =>
                link.type === 'route' ? (
                  <motion.div
                    key={link.label}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 16, filter: 'blur(4px)' }
                    }
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.42,
                      delay: i * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `inline-block font-body text-base tracking-widest uppercase transition-colors pb-1 ${
                          isActive
                            ? 'text-gold border-b border-gold'
                            : 'text-warm-gray hover:text-ivory'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ) : (
                  <motion.button
                    key={link.label}
                    type="button"
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 16, filter: 'blur(4px)' }
                    }
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.42,
                      delay: i * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => handleNavClick(link)}
                    className="text-left font-body text-base tracking-widest uppercase text-warm-gray hover:text-ivory transition-colors"
                  >
                    {link.label}
                  </motion.button>
                )
              )}

              <div className="divider-gold my-1" />

              <motion.div
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 16, filter: 'blur(4px)' }
                }
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.42,
                  delay: NAV_LINKS.length * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <GlareHover
                  variant="sheen"
                  glareColor="#F3E5AB"
                  glareOpacity={0.45}
                  width="100%"
                  borderRadius="9999px"
                  borderColor="rgba(243,229,171,0.35)"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false)
                      openBooking()
                    }}
                    className="btn-gold w-full text-center !rounded-full"
                  >
                    Book Appointment
                  </button>
                </GlareHover>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
