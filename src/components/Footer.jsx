import { Link } from 'react-router-dom'
import { NAV_LINKS, getPreviewByLabel } from '../data/navigation'
import { useModal } from '../context/ModalContext'

const HOURS = [
  { day: 'Monday – Friday', time: '10:00 AM – 8:00 PM' },
  { day: 'Saturday', time: '9:00 AM – 9:00 PM' },
  { day: 'Sunday', time: '10:00 AM – 6:00 PM' },
]

const SOCIALS = [
  {
    label: 'Instagram',
    previewLabel: 'Gallery',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: 'Facebook',
    previewLabel: 'Contact',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    previewLabel: 'Contact',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  {
    label: 'Pinterest',
    previewLabel: 'Gallery',
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
      </svg>
    ),
  },
]

export default function Footer() {
  const { openPreview, openBooking } = useModal()

  return (
    <footer className="relative z-10 bg-charcoal border-t border-gold/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex flex-col mb-5 group">
              <span className="font-display text-2xl font-semibold text-gold-gradient tracking-luxury leading-none">
                ARTISTRY
              </span>
              <span className="font-body text-[9px] tracking-wider-xl text-gold/50 uppercase mt-0.5 group-hover:text-gold/80 transition-colors">
                SALON
              </span>
            </Link>
            <div className="divider-gold w-10 mb-5" />
            <p className="font-body text-sm text-warm-gray leading-relaxed mb-6">
              Where beauty meets artistry. We craft transformative experiences through the finest techniques, premium products, and an unwavering commitment to your unique elegance.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {SOCIALS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => openPreview(getPreviewByLabel(s.previewLabel))}
                  aria-label={`${s.label} preview`}
                  className="w-8 h-8 border border-gold/20 flex items-center justify-center text-warm-gray hover:text-gold hover:border-gold/50 transition-all duration-300 rounded-sm"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-xs tracking-luxury uppercase text-gold/70 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  {link.type === 'route' ? (
                    <Link
                      to={link.to}
                      className="font-body text-sm text-warm-gray hover:text-ivory transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-3 h-px bg-gold/30 group-hover:w-5 group-hover:bg-gold/70 transition-all duration-300" />
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openPreview({ label: link.label, ...link.preview })}
                      className="font-body text-sm text-warm-gray hover:text-ivory transition-colors flex items-center gap-2 group text-left"
                    >
                      <span className="w-3 h-px bg-gold/30 group-hover:w-5 group-hover:bg-gold/70 transition-all duration-300" />
                      {link.label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-body text-xs tracking-luxury uppercase text-gold/70 mb-5">
              Salon Hours
            </h4>
            <ul className="space-y-3">
              {HOURS.map((h) => (
                <li key={h.day} className="font-body text-sm">
                  <span className="text-warm-gray">{h.day}</span>
                  <br />
                  <span className="text-ivory/80">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs tracking-luxury uppercase text-gold/70 mb-5">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <svg className="w-4 h-4 text-gold/60 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="font-body text-sm text-warm-gray leading-relaxed">
                  123 Luxury Lane, Banjara Hills<br />Hyderabad, Telangana 500034
                </span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-gold/60 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="font-body text-sm text-warm-gray hover:text-gold transition-colors"
                >
                  +91 98765 43210
                </button>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-4 h-4 text-gold/60 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <button
                  type="button"
                  onClick={() => openPreview(getPreviewByLabel('Contact'))}
                  className="font-body text-sm text-warm-gray hover:text-gold transition-colors"
                >
                  hello@artistrysalon.in
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="divider-gold mb-6" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="font-body text-xs text-warm-gray/50">
            © {new Date().getFullYear()} Artistry Salon. All rights reserved.
          </p>
          <p className="font-body text-xs text-warm-gray/30 tracking-widest">
            CRAFTED WITH EXCELLENCE
          </p>
        </div>
      </div>
    </footer>
  )
}
