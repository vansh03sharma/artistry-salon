import { motion, AnimatePresence } from 'framer-motion'
import GlareHover from './reactbits/GlareHover'

const backdrop = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const modal = {
  hidden: { scale: 0.92, opacity: 0, y: 24 },
  visible: { scale: 1, opacity: 1, y: 0, transition: { type: 'spring', damping: 26, stiffness: 280 } },
  exit: { scale: 0.92, opacity: 0, y: 24, transition: { duration: 0.25 } },
}

export default function SamplePreviewModal({ isOpen, onClose, data, onBook }) {
  return (
    <AnimatePresence>
      {isOpen && data && (
        <>
          <motion.div
            variants={backdrop}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-obsidian/75 backdrop-blur-sm"
          />

          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              variants={modal}
              initial="hidden"
              animate="visible"
              exit="exit"
              role="dialog"
              aria-modal="true"
              aria-label={`Sample Preview: ${data.label}`}
              className="glass-card w-full max-w-lg p-6 sm:p-8 md:p-10 relative pointer-events-auto max-h-[90vh] overflow-y-auto"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-gold/30 bg-gold/5 rounded-sm mb-6">
                <span className="text-gold text-xs">◈</span>
                <span className="font-body text-xs tracking-luxury uppercase text-gold/80">Sample Preview</span>
              </div>

              {/* Close */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sample preview"
                className="absolute top-6 right-6 text-warm-gray hover:text-ivory transition-colors p-1"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Icon + Title */}
              <div className="flex items-center gap-3 sm:gap-4 mb-4">
                <span className="text-gold text-2xl font-display">{data.icon}</span>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold text-ivory">
                  {data.label}
                </h2>
              </div>
              <div className="divider-gold w-20 mb-5" />

              {/* Description */}
              <p className="font-body text-warm-gray text-sm leading-relaxed mb-6">
                {data.description}
              </p>

              {/* Preview Highlights */}
              <div className="bg-obsidian/60 border border-gold/10 rounded-sm p-4 mb-6">
                <p className="font-body text-xs tracking-widest uppercase text-gold/60 mb-3">
                  What you'll find here
                </p>
                <ul className="space-y-2">
                  {data.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 font-body text-sm text-ivory/80">
                      <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Notice */}
              <p className="font-body text-xs text-warm-gray/50 italic mb-6">
                This section will be fully developed in the complete version of your website. The above is a preview of what will be included.
              </p>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <GlareHover
                  variant="sheen"
                  glareColor="#F3E5AB"
                  glareOpacity={0.45}
                  width="100%"
                  borderRadius="2px"
                  borderColor="rgba(243,229,171,0.3)"
                  className="flex-1"
                >
                  <button
                    type="button"
                    onClick={onBook}
                    className="btn-gold w-full text-center"
                  >
                    Book a Consultation
                  </button>
                </GlareHover>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-liquid-glass flex-1 text-center"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
