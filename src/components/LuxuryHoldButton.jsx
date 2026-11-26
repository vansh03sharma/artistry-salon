import { useState, useRef, useEffect } from 'react'
import HoldButton from './reactbits/HoldButton'

/**
 * Wraps React Bits HoldButton with Artistry Salon's luxury dark-gold styling
 * and a subtle micro-hint if the user taps quickly without holding.
 */
export default function LuxuryHoldButton({
  label,
  doneLabel = 'Done',
  onHold,
  onInvalidTap,
  className = '',
  wrapperClassName = '',
  hintText = 'Press & hold for 1 second',
  hintAlign = 'center',
  size = 'lg',
  disabled = false,
}) {
  const [showHint, setShowHint] = useState(false)
  const [customHint, setCustomHint] = useState('')
  const timerRef = useRef(0)

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current)
  }, [])

  const triggerHint = (message = hintText) => {
    setCustomHint(message)
    setShowHint(true)
    window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => {
      setShowHint(false)
    }, 2400)
  }

  const handleHold = () => {
    setShowHint(false)
    if (onInvalidTap && onInvalidTap()) {
      triggerHint('Please complete all fields above first')
      return false
    }
    onHold?.()
    return true
  }

  const alignClass =
    hintAlign === 'left'
      ? 'items-start text-left'
      : 'items-center text-center'

  return (
    <div className={`inline-flex flex-col ${alignClass} ${wrapperClassName}`.trim()}>
      <HoldButton
        doneLabel={doneLabel}
        backgroundColor="#16161A"
        fillColor="#D4AF37"
        textColor="#F7F3EB"
        fillTextColor="#0D0D0F"
        size={size}
        radius={999}
        fillDirection="right"
        holdTime={1000}
        releaseTime={220}
        wave={true}
        waveAmplitude={6}
        glow={true}
        resetAfter={1200}
        disabled={disabled}
        onHold={handleHold}
        onTap={() => triggerHint(hintText)}
        className={`btn-hold-luxury shadow-gold-glow-sm hover:shadow-gold-glow ${className}`.trim()}
      >
        {label}
      </HoldButton>

      <div className="min-h-[20px] mt-2 flex items-center">
        <span
          className={`font-body text-[11px] tracking-wider text-gold/75 transition-all duration-300 ${
            showHint ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1 pointer-events-none'
          }`}
          aria-live="polite"
        >
          {customHint || hintText}
        </span>
      </div>
    </div>
  )
}
