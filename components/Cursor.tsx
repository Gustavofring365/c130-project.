'use client'

import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const [visible, setVisible] = useState(false)
  const ring   = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number>(0)

  useEffect(() => {
    // Только на устройствах с мышью
    if (!window.matchMedia('(pointer: fine)').matches) return

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t

    const loop = () => {
      ring.current.x = lerp(ring.current.x, target.current.x, 0.1)
      ring.current.y = lerp(ring.current.y, target.current.y, 0.1)
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px,${ring.current.y}px)`
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    const onMove = (e: MouseEvent) => {
      if (!visible) setVisible(true)
      target.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`
      }
    }

    const onEnter = () => setHovered(true)
    const onLeave = () => setHovered(false)

    const attachListeners = () => {
      document.querySelectorAll('a,button,[data-cursor]').forEach(el => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
    }

    document.addEventListener('mousemove',  onMove)
    document.addEventListener('mouseleave', () => setVisible(false))
    document.addEventListener('mouseenter', () => setVisible(true))
    attachListeners()

    rafRef.current = requestAnimationFrame(loop)

    // Глобальный CSS
    const style = document.createElement('style')
    style.id = 'cursor-style'
    style.textContent = '* { cursor: none !important; }'
    document.head.appendChild(style)

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
      document.getElementById('cursor-style')?.remove()
    }
  }, [visible])

  return (
    <>
      {/* Точка */}
      <div ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none z-[998]"
        style={{
          width:5, height:5, marginLeft:-2.5, marginTop:-2.5,
          borderRadius:'50%', background:'rgba(200,168,75,0.95)',
          opacity: visible && !hovered ? 1 : 0,
          transition:'opacity 0.2s',
          willChange:'transform',
        }}/>

      {/* Кольцо */}
      <div ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[997]"
        style={{
          width:    hovered ? 40 : 26,
          height:   hovered ? 40 : 26,
          marginLeft: hovered ? -20 : -13,
          marginTop:  hovered ? -20 : -13,
          borderRadius:'50%',
          border:`1px solid rgba(200,168,75,${hovered ? 0.65 : 0.3})`,
          background: hovered ? 'rgba(200,168,75,0.05)' : 'transparent',
          opacity: visible ? 1 : 0,
          transition:'width 0.3s cubic-bezier(0.16,1,0.3,1),height 0.3s cubic-bezier(0.16,1,0.3,1),margin 0.3s cubic-bezier(0.16,1,0.3,1),opacity 0.2s,border-color 0.2s',
          willChange:'transform',
        }}/>
    </>
  )
}
