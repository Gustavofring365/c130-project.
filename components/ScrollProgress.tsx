'use client'

import { useEffect, useState, useRef } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY
      const total    = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total > 0 ? (scrolled / total) * 100 : 0)
      rafRef.current = 0
    }
    const onScroll = () => {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      {/* Вертикальная линия слева */}
      <div className="fixed left-0 top-0 bottom-0 z-[190] pointer-events-none w-[2px]">
        <div className="absolute inset-0" style={{ background:'rgba(255,255,255,0.03)' }}/>
        <div className="absolute top-0 left-0 right-0"
             style={{
               height: `${progress}%`,
               background: 'linear-gradient(to bottom, rgba(200,168,75,0.0) 0%, rgba(200,168,75,0.7) 100%)',
               transition: 'height 0.1s linear',
             }}/>
        {/* Точка */}
        <div className="absolute left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full"
             style={{
               top: `calc(${progress}% - 3px)`,
               background: '#c8a84b',
               boxShadow: '0 0 8px rgba(200,168,75,0.8)',
               opacity: progress > 1 && progress < 99 ? 1 : 0,
               transition: 'top 0.1s linear, opacity 0.3s',
             }}/>
      </div>

      {/* Процент снизу */}
      <div className="fixed left-4 bottom-24 z-[190] pointer-events-none hidden sm:block"
           style={{ opacity: progress > 2 ? 1 : 0, transition: 'opacity 0.5s' }}>
        <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.45rem', letterSpacing:'0.2em',
                       color:'rgba(200,168,75,0.5)', writingMode:'vertical-lr', transform:'rotate(180deg)' }}>
          {Math.round(progress).toString().padStart(3,'0')}%
        </span>
      </div>
    </>
  )
}
