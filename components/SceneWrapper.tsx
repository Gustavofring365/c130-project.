'use client'

import { useRef, useEffect, ReactNode } from 'react'

interface SceneWrapperProps {
  children:     ReactNode
  id:           string
  /** Насколько сильно фон двигается за мышью: 0 = нет, 20 = сильно */
  cursorStrength?: number
}

/**
 * SceneWrapper — оборачивает каждую сцену и даёт:
 *
 * 1. CURSOR PARALLAX
 *    При движении мыши фон (.scene-bg) смещается на cursorStrength пикселей
 *    относительно центра сцены. Движение lerp-плавное, 60fps.
 *
 * 2. SEAMLESS TRANSITIONS
 *    Верхний и нижний градиенты в #07070a перекрывают границы сцен.
 *    Каждая сцена «вырастает» из темноты и уходит в темноту.
 *    Пользователь не видит где кончается одна сцена и начинается другая.
 */
export default function SceneWrapper({
  children,
  id,
  cursorStrength = 14,
}: SceneWrapperProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const mouse      = useRef({ x: 0.5, y: 0.5 })   // нормализованные 0–1
  const current    = useRef({ x: 0.5, y: 0.5 })   // текущее lerp-значение
  const rafRef     = useRef<number>(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || cursorStrength === 0) return

    const bg = section.querySelector<HTMLElement>('.scene-bg')
    if (!bg) return

    // Слушаем мышь глобально — эффект работает даже когда курсор
    // немного выходит за пределы сцены
    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect()
      // Нормализуем позицию относительно сцены (0 = лево/верх, 1 = право/низ)
      mouse.current = {
        x: Math.max(0, Math.min(1, (e.clientX - rect.left)  / rect.width)),
        y: Math.max(0, Math.min(1, (e.clientY - rect.top)   / rect.height)),
      }
    }

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const loop = () => {
      current.current.x = lerp(current.current.x, mouse.current.x, 0.06)
      current.current.y = lerp(current.current.y, mouse.current.y, 0.06)

      // Смещение: от -strength до +strength пикселей
      const dx = (current.current.x - 0.5) * cursorStrength
      const dy = (current.current.y - 0.5) * cursorStrength

      // Parallax скролл уже добавлен через useParallax как translateY.
      // Здесь добавляем translate2D поверх через CSS-переменные.
      bg.style.setProperty('--cx', `${dx.toFixed(2)}px`)
      bg.style.setProperty('--cy', `${dy.toFixed(2)}px`)
      bg.style.transform = bg.style.transform.replace(/translate\([^)]*\)/, '')
        .trim() + ` translate(var(--cx, 0px), var(--cy, 0px))`

      rafRef.current = requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    rafRef.current = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [cursorStrength])

  return (
    <section ref={sectionRef} id={id} className="relative">
      {children}
    </section>
  )
}
