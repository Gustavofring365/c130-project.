'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView  } from 'framer-motion'

interface SceneWrapperProps {
  children:    React.ReactNode
  /** Какой цвет "моста" между сценами. Всегда #07070a — наш базовый чёрный. */
  bridgeColor?: string
  /** Высота нижнего градиента-растворения. Default: '32vh' */
  fadeBottom?:  string
  /** Высота верхнего градиента-появления. Default: '28vh' */
  fadeTop?:     string
  /** Задержка reveal-анимации */
  delay?:       number
}

/**
 * SceneWrapper решает главную проблему — видимые границы между сценами.
 *
 * Принцип работы:
 * 1. Нижний fade каждой сцены растворяется в #07070a
 * 2. Верхний fade следующей сцены появляется из #07070a
 * 3. Между ними — тонкий CSS-мост того же цвета
 * 4. Переход невидим при любой скорости скролла
 */
export default function SceneWrapper({
  children,
  bridgeColor = '#07070a',
  fadeBottom  = '32vh',
  fadeTop     = '28vh',
  delay       = 0,
}: SceneWrapperProps) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      style={{ position: 'relative', isolation: 'isolate' }}
    >
      {/* Верхний мост: сцена появляется из фона */}
      <div
        aria-hidden
        style={{
          position:      'absolute',
          top: 0, left: 0, right: 0,
          height:        fadeTop,
          background:    `linear-gradient(to bottom, ${bridgeColor} 0%, transparent 100%)`,
          pointerEvents: 'none',
          zIndex:        50,
        }}
      />

      {children}

      {/* Нижний мост: сцена растворяется в фоне */}
      <div
        aria-hidden
        style={{
          position:      'absolute',
          bottom: 0, left: 0, right: 0,
          height:        fadeBottom,
          background:    `linear-gradient(to top, ${bridgeColor} 0%, transparent 100%)`,
          pointerEvents: 'none',
          zIndex:        50,
        }}
      />
    </motion.div>
  )
}
