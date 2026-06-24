'use client'

import { useEffect, useState } from 'react'
import { useInView } from 'framer-motion'
import { useRef     } from 'react'

interface TypeWriterProps {
  text:     string
  delay?:   number   // задержка до начала печати (ms)
  speed?:   number   // ms между буквами
  className?: string
  cursor?:  boolean  // показывать мигающий курсор
}

export default function TypeWriter({
  text,
  delay   = 0,
  speed   = 55,
  className = '',
  cursor  = true,
}: TypeWriterProps) {
  const [displayed, setDisplayed] = useState('')
  const [done,      setDone]      = useState(false)
  const ref    = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return

    let i       = 0
    let timeout: ReturnType<typeof setTimeout>

    const start = () => {
      const tick = () => {
        if (i >= text.length) { setDone(true); return }
        i++
        setDisplayed(text.slice(0, i))
        timeout = setTimeout(tick, speed)
      }
      timeout = setTimeout(tick, delay)
    }

    start()
    return () => clearTimeout(timeout)
  }, [inView, text, delay, speed])

  return (
    <span ref={ref} className={className}>
      {displayed}
      {cursor && !done && (
        <span
          className="inline-block w-[2px] h-[0.85em] bg-current ml-[2px] align-middle"
          style={{ animation: 'blink 0.9s step-end infinite' }}
        />
      )}
      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </span>
  )
}
