'use client'

import { motion } from 'framer-motion'
import { useParallax } from '@/lib/useParallax'

interface Spec { key: string; val: string }

interface Props {
  id:              string
  image:           string
  chapter:         string
  phase:           string
  tagline:         string
  specs?:          Spec[]
  parallaxSpeed?:  number
  }

export default function CinematicScene({
  id, image, chapter, phase, tagline, specs,
  parallaxSpeed  = 0.28,
  }: Props) {
  const ref = useParallax(parallaxSpeed)

  return (
    <div id={id} className="scene"
         ref={ref as React.RefObject<HTMLDivElement>}>

      <div className="scene-bg"
           style={{ backgroundImage: `url('${image}')` }}
           aria-label={`${chapter} — ${phase}`} />

      <div className="scene-fade-top"  />
      <div className="scene-vignette"  />
      <div className="scene-noise"     />

      {/* Затемнение для читаемости */}
      <div className="absolute inset-0 z-[4] pointer-events-none"
           style={{ background:'linear-gradient(135deg,rgba(7,7,10,0.4) 0%,transparent 55%)' }}/>

      {/* Глава — верхний левый */}
      <motion.div
        initial={{ opacity:0, y:-16 }}
        whileInView={{ opacity:1, y:0 }}
        viewport={{ once:true, amount:0.25 }}
        transition={{ duration:0.9, ease:[0.16,1,0.3,1], delay:0.1 }}
        className="absolute z-20 flex flex-col gap-1"
        style={{
          top: 'max(5rem, calc(56px + 2rem))',
          left: 'clamp(1.5rem, 4vw, 2.5rem)',
        }}
      >
        <h2 className="text-white tracking-wide"
            style={{ fontFamily:'var(--font-display)',
                     fontSize:'clamp(2.2rem,6vw,5rem)', lineHeight:1 }}>
          {chapter}
        </h2>
        <p className="tracking-[0.22em] uppercase text-white/40 mt-1"
           style={{ fontFamily:'var(--font-mono)',
                    fontSize:'clamp(0.52rem,1.2vw,0.7rem)' }}>
          {phase}
        </p>
        <p className="text-white/25 italic font-light mt-0.5"
           style={{ fontSize:'clamp(0.7rem,1.3vw,0.85rem)' }}>
          {tagline}
        </p>
      </motion.div>

      {/* Specs — нижняя полоска */}
      {specs && specs.length > 0 && (
        <motion.div
          initial={{ opacity:0, y:16 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, amount:0.25 }}
          transition={{ duration:0.9, ease:[0.16,1,0.3,1], delay:0.2 }}
          className="absolute z-20 left-0 right-0"
          style={{ bottom:'clamp(2rem,4vh,3rem)',
                   padding:'0 clamp(1.5rem,4vw,2.5rem)' }}
        >
          <div className="w-full h-px mb-3"
               style={{ background:'linear-gradient(to right,rgba(200,168,75,0.3),transparent)' }}/>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {specs.map((s, i) => (
              <div key={i}
                   className={`flex flex-col gap-0.5 ${i > 1 ? 'hidden sm:flex' : ''}`}>
                <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.48rem' }}
                      className="tracking-[0.18em] uppercase text-white/22">
                  {s.key}
                </span>
                <span style={{ fontFamily:'var(--font-mono)',
                               fontSize:'clamp(0.58rem,1.1vw,0.7rem)' }}
                      className="tracking-wide text-white/50">
                  {s.val}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <div className="scene-fade-bottom"/>
    </div>
  )
}
