'use client'

import { useEffect, useRef } from 'react'

/**
 * Лёгкий parallax фона за курсором мыши.
 * Фон двигается в ПРОТИВОПОЛОЖНОМ направлении мыши — создаёт глубину.
 *
 * @param strength  — максимальный сдвиг в px (default 18)
 * @param ease      — скорость интерполяции 0..1 (default 0.06)
 */
export function useMouseParallax(strength = 18, ease = 0.06) {
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const bg = el.querySelector<HTMLElement>('.scene-bg')
    if (!bg) return

    let currentX = 0, currentY = 0
    let targetX  = 0, targetY  = 0
    let raf      = 0

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      // Нормализуем: -1..+1 относительно центра секции
      const nx = ((e.clientX - rect.left)  / rect.width  - 0.5) * 2
      const ny = ((e.clientY - rect.top)   / rect.height - 0.5) * 2
      targetX = -nx * strength
      targetY = -ny * strength
    }

    const loop = () => {
      currentX += (targetX - currentX) * ease
      currentY += (targetY - currentY) * ease

      // Комбинируем с вертикальным параллаксом скролла
      // Читаем текущий translateY из data-атрибута, выставленного useParallax
      const scrollShift = parseFloat(bg.dataset.scrollY || '0')

      bg.style.transform =
        `translateY(${scrollShift.toFixed(2)}%) translateX(${currentX.toFixed(2)}px) translateY(${currentY.toFixed(2)}px)`

      raf = requestAnimationFrame(loop)
    }

    el.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(loop)

    return () => {
      el.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [strength, ease])

  return ref
}
