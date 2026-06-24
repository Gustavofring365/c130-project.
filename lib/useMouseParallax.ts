'use client'

import { useEffect, useRef } from 'react'

/**
 * Фон сцены слегка двигается за курсором мыши.
 * strength: насколько далеко сдвигается фон (px)
 * Работает только когда сцена видима в viewport.
 */
export function useMouseParallax(strength = 18) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const bg = el.querySelector<HTMLElement>('.scene-bg')
    if (!bg) return

    let current = { x: 0, y: 0 }
    let target  = { x: 0, y: 0 }
    let raf     = 0
    let active  = false

    // Следим — активна ли сцена в viewport
    const observer = new IntersectionObserver(
      ([entry]) => { active = entry.isIntersecting },
      { threshold: 0.1 }
    )
    observer.observe(el)

    const onMove = (e: MouseEvent) => {
      if (!active) return
      // Нормализуем: -1..+1 от центра экрана
      const nx = (e.clientX / window.innerWidth  - 0.5) * 2
      const ny = (e.clientY / window.innerHeight - 0.5) * 2
      target = { x: nx * strength, y: ny * strength }
    }

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const loop = () => {
      current.x = lerp(current.x, target.x, 0.06)
      current.y = lerp(current.y, target.y, 0.06)

      // Комбинируем с parallax-скроллом (translateY уже задан useParallax)
      // Добавляем translateX и корректируем Y через CSS vars
      bg.style.translate = `${current.x.toFixed(2)}px ${current.y.toFixed(2)}px`

      raf = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
      observer.disconnect()
    }
  }, [strength])

  return ref
}
