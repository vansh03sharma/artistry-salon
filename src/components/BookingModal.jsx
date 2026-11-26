import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GlareHover from './reactbits/GlareHover'

const SERVICES = [
  'Hair Styling & Blowout',
  'Hair Colouring & Highlights',
  'Keratin & Smoothening',
  'Bridal Hair & Makeup',
  'Facial & Skin Treatment',
  'Nail Art & Manicure',
  'Scalp Treatment',
  'Full Glam Package',
]

const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const drawer = {
  hidden: { y: '100%', opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', damping: 28, stiffness: 300 } },
  exit: { y: '100%', opacity: 0, transition: { duration: 0.3 } },
}

const desktopModal = {
  hidden: { scale: 0.94, opacity: 0, y: 20 },
  visible: { scale: 1, opacity: 1, y: 0, transition: { type: 'spring', damping: 28, stiffness: 300 } },
  exit: { scale: 0.94, opacity: 0, y: 20, transition: { duration: 0.25 } },
}

export default function BookingModal({ isOpen, onClose, initialService = '' }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: initialService,
    date: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isOpen && initialService) {
      setForm((prev) => ({ ...prev, service: initialService }))
    }
  }, [isOpen, initialService])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  const handleClose = () => {
    onClose()
    setTimeout(() => {
      setSubmitted(false)
      setForm({ name: '', phone: '', service: '', date: '' })
    }, 350)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            variants={backdrop}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={handleClose}
            className="fixed inset-0 z-[70] bg-obsidian/75 backdrop-blur-sm"
          />

          {/* Mobile: Bottom Sheet */}
          <motion.div
            variants={drawer}
            initial="hidden"
            animate="visible"
            exit="exit"
            role="dialog"
            aria-modal="true"
            aria-label="Book an Appointment"
            className="fixed bottom-0 left-0 right-0 z-[80] md:hidden glass-card rounded-t-2xl p-6 max-h-[90vh] overflow-y-auto"
          >
            <BookingContent
              form={form}
              handleChange={handleChange}
              handleSubmit={handleSubmit}
              submitted={submitted}
              loading={loading}
              onClose={handleClose}
            />
          </motion.div>

          {/* Desktop: Centered Modal */}
          <div className="fixed inset-0 z-[80] hidden md:flex items-center justify-center p-6 pointer-events-none">
            <motion.div
              variants={desktopModal}
              initial="hidden"
              animate="visible"
              exit="exit"
              role="dialog"
              aria-modal="true"
              aria-label="Book an Appointment"
              className="glass-card w-full max-w-lg p-10 relative pointer-events-auto"
            >
              <BookingContent
                form={form}
                handleChange={handleChange}
                handleSubmit={handleSubmit}
                submitted={submitted}
                loading={loading}
                onClose={handleClose}
              />
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

function BookingContent({ form, handleChange, handleSubmit, submitted, loading, onClose }) {
  return (
    <div>
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <p className="font-body text-xs tracking-luxury text-gold/70 uppercase mb-1">Artistry Salon</p>
          <h2 className="font-display text-3xl font-semibold text-ivory">
            {submitted ? 'Request Received' : 'Book an Appointment'}
          </h2>
          <div className="divider-gold w-16 mt-3" />
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="text-warm-gray hover:text-ivory transition-colors p-1 mt-1"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-8"
          >
            <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mx-auto mb-6">
              <svg className="w-7 h-7 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="font-display text-2xl text-gold mb-3">Thank You, {form.name}!</h3>
            <p className="font-body text-warm-gray text-sm leading-relaxed mb-2">
              Your request for <span className="text-ivory font-medium">{form.service}</span> has been received. Our concierge team will confirm your booking within 24 hours.
            </p>
            <p className="font-body text-warm-gray/60 text-xs tracking-widest uppercase mt-6">
              We look forward to welcoming you.
            </p>
            <div className="divider-gold w-24 mx-auto mt-6" />
            <button type="button" onClick={onClose} className="btn-gold mt-8">
              Close
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            {/* Name */}
            <div>
              <label className="block font-body text-xs tracking-widest uppercase text-warm-gray mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                className="w-full bg-obsidian/60 border border-gold/20 focus:border-gold/60 outline-none px-4 py-3 font-body text-sm text-ivory placeholder-warm-gray/40 transition-all duration-300 rounded-sm"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block font-body text-xs tracking-widest uppercase text-warm-gray mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 00000 00000"
                className="w-full bg-obsidian/60 border border-gold/20 focus:border-gold/60 outline-none px-4 py-3 font-body text-sm text-ivory placeholder-warm-gray/40 transition-all duration-300 rounded-sm"
              />
            </div>

            {/* Service */}
            <div>
              <label className="block font-body text-xs tracking-widest uppercase text-warm-gray mb-2">
                Preferred Service
              </label>
              <div className="relative">
                <select
                  name="service"
                  required
                  value={form.service}
                  onChange={handleChange}
                  className="w-full bg-obsidian border border-gold/20 focus:border-gold/60 outline-none px-4 pr-10 py-3 font-body text-sm text-ivory transition-all duration-300 rounded-sm appearance-none cursor-pointer"
                >
                  <option value="" disabled>Select a service...</option>
                  {SERVICES.map((s) => (
                    <option key={s} value={s} className="bg-charcoal">{s}</option>
                  ))}
                </select>
                <svg
                  className="w-4 h-4 text-gold/70 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Date */}
            <div>
              <label className="block font-body text-xs tracking-widest uppercase text-warm-gray mb-2">
                Preferred Date
              </label>
              <input
                type="date"
                name="date"
                required
                value={form.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-obsidian/60 border border-gold/20 focus:border-gold/60 outline-none px-4 py-3 font-body text-sm text-ivory transition-all duration-300 rounded-sm [color-scheme:dark]"
              />
            </div>

            {/* Submit */}
            <div className="pt-2">
              <GlareHover
                variant="sheen"
                glareColor="#F3E5AB"
                glareOpacity={0.45}
                width="100%"
                borderRadius="2px"
                borderColor="rgba(243,229,171,0.3)"
              >
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold w-full text-center flex items-center justify-center gap-2 disabled:opacity-75"
                >
                  {loading ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Processing...
                    </>
                  ) : 'Request Appointment'}
                </button>
              </GlareHover>
              <p className="font-body text-xs text-warm-gray/50 text-center mt-4">
                We'll confirm your appointment within 24 hours.
              </p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
