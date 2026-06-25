'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function AutoScroll() {
  const [active,  setActive]  = useState(false)
  const [visible, setVisible] = useState(true)
  const rafRef    = useRef<number>(0)
  const prevY     = useRef(0)
  const speed     = 0.9

  useEffect(() => {
    let lastY    = window.scrollY
    let lastTime = Date.now()

    const onScroll = () => {
      const now = Date.now()
      const dy  = Math.abs(window.scrollY - lastY)
      if (dy > 5 && (now - lastTime) < 200) stop()
      setVisible(window.scrollY < lastY || window.scrollY < 300)
      lastY    = window.scrollY
      lastTime = now
    }

    const onWheel     = () => stop()
    const onTouchMove = () => stop()
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowUp','ArrowDown','Space','PageUp','PageDown'].includes(e.key)) stop()
    }

    window.addEventListener('scroll',    onScroll,    { passive: true })
    window.addEventListener('wheel',     onWheel,     { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })
    window.addEventListener('keydown',   onKey)
    return () => {
      window.removeEventListener('scroll',    onScroll)
      window.removeEventListener('wheel',     onWheel)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('keydown',   onKey)
    }
  }, [])

  const stop = () => {
    setActive(false)
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = 0 }
  }

  const startScroll = () => {
    prevY.current = window.scrollY
    const scroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      if (window.scrollY >= max - 2) { stop(); return }
      window.scrollBy(0, speed)
      rafRef.current = requestAnimationFrame(scroll)
    }
    rafRef.current = requestAnimationFrame(scroll)
  }

  const toggle = () => {
    if (active) { stop() } else { setActive(true); startScroll() }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity:0, y:16 }}
          animate={{ opacity:1, y:0 }}
          exit={{ opacity:0, y:8 }}
          transition={{ duration:0.4, ease:[0.16,1,0.3,1] }}
          onClick={toggle}
          aria-label={active ? 'Остановить' : 'Автопрокрутка'}
          className="fixed z-[300] flex items-center gap-2.5"
          style={{
            bottom:    'clamp(1.2rem, 3vh, 2.5rem)',
            left:      '50%',
            transform: 'translateX(-50%)',
            padding:   'clamp(0.55rem,1.2vh,0.85rem) clamp(1rem,2.5vw,1.6rem)',
            background: active ? 'rgba(200,168,75,0.1)' : 'rgba(7,7,10,0.8)',
            border:    `1px solid ${active ? 'rgba(200,168,75,0.4)' : 'rgba(255,255,255,0.08)'}`,
            backdropFilter: 'blur(20px)',
            whiteSpace: 'nowrap',
          }}
        >
          {/* Иконка */}
          <div style={{ width:'clamp(14px,3vw,18px)', height:'clamp(14px,3vw,18px)', flexShrink:0 }}>
            {active ? (
              <svg viewBox="0 0 20 20" fill="none" style={{ width:'100%', height:'100%' }}>
                <rect x="4" y="3" width="4" height="14" rx="1" fill="rgba(200,168,75,0.8)"/>
                <rect x="12" y="3" width="4" height="14" rx="1" fill="rgba(200,168,75,0.8)"/>
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" fill="none" style={{ width:'100%', height:'100%' }}>
                <path d="M5 3.5L16.5 10 5 16.5V3.5Z" fill="rgba(200,168,75,0.8)"/>
              </svg>
            )}
          </div>

          {/* Текст */}
          <span style={{
                  fontFamily:    'var(--font-mono)',
                  fontSize:      'clamp(0.48rem,1.1vw,0.6rem)',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: active ? 'rgba(200,168,75,0.9)' : 'rgba(255,255,255,0.35)',
                }}>
            {active ? 'СТОП' : 'CINEMATIC SCROLL'}
          </span>

          {/* Прогресс */}
          {active && (
            <motion.div
              className="absolute bottom-0 left-0 h-[1px]"
              style={{ background:'#c8a84b' }}
              initial={{ width:'0%' }}
              animate={{ width:'100%' }}
              transition={{
                duration: (document.documentElement.scrollHeight - window.innerHeight) / (speed * 60),
                ease: 'linear',
              }}
            />
          )}
        </motion.button>
      )}
    </AnimatePresence>
  )
}
