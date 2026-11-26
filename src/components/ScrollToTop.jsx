import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Scrolls the window to the top whenever the route pathname changes,
 * and refreshes GSAP ScrollTrigger measurements for the new page layout.
 */
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh()
    }, 120)
    return () => window.clearTimeout(timer)
  }, [pathname])

  return null
}
