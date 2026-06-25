'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useParallax }   from '@/lib/useParallax'
import { useTypewriter } from '@/lib/useTypewriter'

export default function Scene01() {
  const ref       = useParallax(0.25)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1600)
    return () => clearTimeout(t)
  }, [])

  const line1 = useTypewriter('LOS POLLOS', 50, 0,    ready)
  const line2 = useTypewriter('HERMANOS',   50, 580,  ready)
  const sub   = useTypewriter('WE BUILD AIRCRAFT', 42, 1200, ready)

  // Particles
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let W = 0, H = 0, raf: number
    type P = { x:number;y:number;r:number;speed:number;drift:number;alpha:number;pulse:number }
    let pts: P[] = []
    const resize = () => {
      W = canvas.width  = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
      pts = Array.from({ length: 45 }, () => ({
        x: Math.random()*W, y: Math.random()*H,
        r: Math.random()*1.1+0.3,
        speed: Math.random()*0.2+0.05,
        drift: (Math.random()-.5)*0.1,
        alpha: Math.random()*0.25+0.04,
        pulse: Math.random()*Math.PI*2,
      }))
    }
    const draw = () => {
      ctx.clearRect(0,0,W,H)
      const t = performance.now()*.001
      pts.forEach(p => {
        const a = p.alpha*(0.7+0.3*Math.sin(t*.8+p.pulse))
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
        ctx.fillStyle=`rgba(200,168,75,${a})`; ctx.fill()
        p.y-=p.speed; p.x+=p.drift
        if(p.y<-4) p.y=H+4
        if(p.x<-4) p.x=W+4
        if(p.x>W+4) p.x=-4
      })
      raf=requestAnimationFrame(draw)
    }
    resize()
    new ResizeObserver(resize).observe(canvas)
    draw()
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="scene" ref={ref as React.RefObject<HTMLDivElement>}>
      <div className="scene-bg"
           style={{ backgroundImage:"url('/images/scene01.jpg')", backgroundPosition:'center center' }}/>
      <div className="scene-vignette"/>
      <div className="scene-noise"/>

      <canvas ref={canvasRef}
              className="absolute inset-0 pointer-events-none z-[4]"
              style={{ width:'100%', height:'100%' }}/>

      {/* Заголовок — правый нижний угол */}
      <motion.div
        initial={{ opacity:0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ duration:0.3 }}
        className="absolute z-20 text-right"
        style={{
          bottom: 'clamp(12vh, 16vh, 22vh)',
          right:  'clamp(1rem, 5vw, 5rem)',
          left:   'clamp(1rem, 10vw, auto)',
        }}
      >
        {/* LOS POLLOS */}
        <div style={{
               fontFamily: 'var(--font-display)',
               fontSize:   'clamp(2.2rem, 8vw, 8rem)',
               lineHeight: 0.9,
             }}
             className="text-white">
          {line1.displayed}
          {!line1.done && (
            <span className="inline-block w-[2px] bg-[#c8a84b] animate-pulse align-bottom ml-1"
                  style={{ height:'0.85em' }}/>
          )}
        </div>

        {/* HERMANOS */}
        <motion.div
          animate={{ opacity: ready && line1.done ? 1 : 0 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize:   'clamp(2.2rem, 8vw, 8rem)',
            lineHeight: 0.9,
          }}
          className="text-white mb-3 sm:mb-5"
        >
          {line2.displayed}
          {line1.done && !line2.done && (
            <span className="inline-block w-[2px] bg-[#c8a84b] animate-pulse align-bottom ml-1"
                  style={{ height:'0.85em' }}/>
          )}
        </motion.div>

        {/* Subtitle */}
        <motion.p
          animate={{ opacity: ready && line2.done ? 1 : 0 }}
          style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      'clamp(0.48rem, 1.1vw, 0.85rem)',
            letterSpacing: '0.35em',
          }}
          className="uppercase text-white/40"
        >
          {sub.displayed}
          {line2.done && !sub.done && (
            <span className="inline-block w-[2px] bg-[#c8a84b] animate-pulse align-middle ml-0.5"
                  style={{ height:'0.9em' }}/>
          )}
        </motion.p>
      </motion.div>

      {/* Tactical data — левый низ — скрываем на очень маленьких */}
      <motion.div
        initial={{ opacity:0, x:-16 }}
        animate={{ opacity:1, x:0 }}
        transition={{ duration:1, ease:[0.16,1,0.3,1], delay:2.4 }}
        className="absolute z-20 items-start gap-3 hidden sm:flex"
        style={{ bottom:'clamp(2rem,5vh,4rem)', left:'clamp(1rem,4vw,2.5rem)' }}
      >
        <div className="w-px h-14 flex-shrink-0 mt-1"
             style={{ background:'linear-gradient(to bottom, transparent, rgba(200,168,75,0.4), transparent)' }}/>
        <div className="flex flex-col gap-1">
          {['LPH // 2024','AEROSPACE DIVISION','NEW MEXICO OPS'].map(t=>(
            <span key={t} style={{ fontFamily:'var(--font-mono)', fontSize:'0.5rem', letterSpacing:'0.18em' }}
                  className="uppercase text-white/20">{t}</span>
          ))}
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity:0 }}
        animate={{ opacity:1 }}
        transition={{ duration:1, delay:3 }}
        className="absolute z-20 flex-col items-center gap-1.5 hidden sm:flex"
        style={{ bottom:'clamp(1.5rem,4vh,3rem)', right:'clamp(1rem,4vw,2.5rem)' }}
      >
        <div className="w-px h-10 bg-gradient-to-b from-[rgba(200,168,75,0.5)] to-transparent animate-scroll-line"/>
        <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.42rem', letterSpacing:'0.28em',
                       writingMode:'vertical-lr', transform:'rotate(180deg)' }}
              className="uppercase text-white/18">SCROLL</span>
      </motion.div>

      <div className="scene-fade-bottom"/>
    </div>
  )
}
