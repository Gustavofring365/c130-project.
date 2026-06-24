'use client'

import { useEffect, useRef } from 'react'

/**
 * useParallax v3 — только scroll parallax.
 * Cursor parallax убран полностью — он конфликтовал со скроллом.
 * Один лёгкий rAF-цикл, только translateY.
 */
export function useParallax(scrollSpeed = 0.25) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const section = ref.current
    if (!section) return

    const bg = section.querySelector<HTMLElement>('.scene-bg')
    if (!bg) return

    let rafId = 0
    let current = 0
    let target  = 0

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const calcTarget = () => {
      const rect     = section.getBoundingClientRect()
      const wh       = window.innerHeight
      const progress = (wh - rect.top) / (wh + section.offsetHeight)
      return (progress - 0.5) * scrollSpeed * 80  // px
    }

    const loop = () => {
      target  = calcTarget()
      current = lerp(current, target, 0.08)

      bg.style.transform = `translateY(${current.toFixed(2)}px)`

      rafId = requestAnimationFrame(loop)
    }

    // Запускаем цикл
    current = target = calcTarget()
    bg.style.transform = `translateY(${current}px)`
    rafId = requestAnimationFrame(loop)

    return () => cancelAnimationFrame(rafId)
  }, [scrollSpeed])

  return ref
}
