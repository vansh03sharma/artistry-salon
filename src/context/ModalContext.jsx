import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import BookingModal from '../components/BookingModal'
import SamplePreviewModal from '../components/SamplePreviewModal'

const ModalContext = createContext(null)

/**
 * Provides a single shared BookingModal and SamplePreviewModal across
 * Navbar, Footer, HomePage, and AboutPage with Escape dismissal and scroll lock.
 */
export function ModalProvider({ children }) {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [preselectedService, setPreselectedService] = useState('')
  const [previewModal, setPreviewModal] = useState(null)

  const openBooking = useCallback((service = '') => {
    setPreselectedService(typeof service === 'string' ? service : '')
    setPreviewModal(null)
    setBookingOpen(true)
  }, [])

  const closeBooking = useCallback(() => {
    setBookingOpen(false)
  }, [])

  const openPreview = useCallback((data) => {
    if (!data) return
    setBookingOpen(false)
    setPreviewModal(data)
  }, [])

  const closePreview = useCallback(() => {
    setPreviewModal(null)
  }, [])

  useEffect(() => {
    const isAnyOpen = bookingOpen || Boolean(previewModal)
    if (!isAnyOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setBookingOpen(false)
        setPreviewModal(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [bookingOpen, previewModal])

  return (
    <ModalContext.Provider
      value={{ openBooking, closeBooking, openPreview, closePreview }}
    >
      {children}

      <BookingModal
        isOpen={bookingOpen}
        onClose={closeBooking}
        initialService={preselectedService}
      />
      <SamplePreviewModal
        isOpen={Boolean(previewModal)}
        onClose={closePreview}
        data={previewModal}
        onBook={() => openBooking()}
      />
    </ModalContext.Provider>
  )
}

export function useModal() {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('useModal must be used within a ModalProvider')
  }
  return context
}
