'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * AutoScroll — кнопка плавного автоматического прокручивания сайта.
 *
 * Нажатие: запускает плавный скролл через весь сайт (~35 сцен).
 * Повторное нажатие: останавливает.
 * Остановка: также при любом ручном скролле или клавише.
 *
 * Скорость: 0.8px за кадр (~48px/сек при 60fps) — медленно, кинематографично.
 */
export default function AutoScroll() {
  const [active,  setActive]  = useState(false)
  const [visible, setVisible] = useState(true)
  const rafRef    = useRef<number>(0)
  const prevY     = useRef(0)
  const speed     = 0.9  // px per frame

  // Останавливаем при ручном скролле
  useEffect(() => {
    let lastY = window.scrollY
    let lastTime = Date.now()

    const onScroll = () => {
      const now = Date.now()
      const dy  = Math.abs(window.scrollY - lastY)

      // Если скролл быстрее чем наш автоскролл — пользователь крутит сам
      if (dy > 5 && (now - lastTime) < 200) {
        stop()
      }

      // Скрываем кнопку при скролле вниз, показываем при вверх
      setVisible(window.scrollY < lastY || window.scrollY < 200)

      lastY    = window.scrollY
      lastTime = now
    }

    const onKey = (e: KeyboardEvent) => {
      if (['ArrowUp','ArrowDown','Space','PageUp','PageDown','Home','End'].includes(e.key)) {
        stop()
      }
    }

    const onWheel = () => stop()

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('wheel',  onWheel, { passive: true })
    window.addEventListener('touchmove', onWheel, { passive: true })

    return () => {
      window.removeEventListener('scroll',    onScroll)
      window.removeEventListener('keydown',   onKey)
      window.removeEventListener('wheel',     onWheel)
      window.removeEventListener('touchmove', onWheel)
    }
  }, [])

  const stop = () => {
    setActive(false)
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = 0
    }
  }

  const startScroll = () => {
    prevY.current = window.scrollY

    const scroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight

      if (window.scrollY >= maxScroll - 2) {
        // Достигли конца — останавливаемся
        stop()
        return
      }

      window.scrollBy(0, speed)
      rafRef.current = requestAnimationFrame(scroll)
    }

    rafRef.current = requestAnimationFrame(scroll)
  }

  const toggle = () => {
    if (active) {
      stop()
    } else {
      setActive(true)
      startScroll()
    }
  }

  // Кнопка показывается только в начале (первые ~2 сцены) или когда visible
  const show = visible || window?.scrollY < window?.innerHeight * 2

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.5, ease: [0.16,1,0.3,1] }}
          onClick={toggle}
          aria-label={active ? 'Остановить' : 'Запустить автопрокрутку'}
          className="fixed z-[300] flex items-center gap-3 group"
          style={{
            bottom: 'clamp(2rem, 4vh, 3rem)',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <div
            className="relative flex items-center gap-3 px-5 py-3 transition-all duration-300"
            style={{
              background:   active
                ? 'rgba(200,168,75,0.1)'
                : 'rgba(7,7,10,0.75)',
              border:       `1px solid ${active ? 'rgba(200,168,75,0.4)' : 'rgba(255,255,255,0.08)'}`,
              backdropFilter: 'blur(20px)',
            }}
          >
            {/* Иконка */}
            <div className="relative w-5 h-5 flex-shrink-0">
              {active ? (
                /* Пауза */
                <svg viewBox="0 0 20 20" fill="none" className="w-full h-full">
                  <rect x="4" y="3" width="4" height="14" rx="1"
                        fill="rgba(200,168,75,0.8)"/>
                  <rect x="12" y="3" width="4" height="14" rx="1"
                        fill="rgba(200,168,75,0.8)"/>
                </svg>
              ) : (
                /* Play */
                <svg viewBox="0 0 20 20" fill="none" className="w-full h-full">
                  <path d="M5 3.5L16.5 10 5 16.5V3.5Z"
                        fill="rgba(200,168,75,0.8)"/>
                </svg>
              )}
            </div>

            {/* Текст */}
            <span style={{
              fontFamily:    'var(--font-mono)',
              fontSize:      '0.58rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color:         active ? 'rgba(200,168,75,0.9)' : 'rgba(255,255,255,0.4)',
              transition:    'color 0.3s',
            }}>
              {active ? 'ОСТАНОВИТЬ' : 'CINEMATIC SCROLL'}
            </span>

            {/* Анимированная полоска прогресса */}
            {active && (
              <motion.div
                className="absolute bottom-0 left-0 h-[1px]"
                style={{ background: '#c8a84b' }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{
                  duration: (document.documentElement.scrollHeight - window.innerHeight) / (speed * 60),
                  ease: 'linear',
                }}
              />
            )}
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  )
}
