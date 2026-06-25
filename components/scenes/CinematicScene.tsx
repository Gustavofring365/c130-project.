'use client'

import { motion } from 'framer-motion'
import { useParallax } from '@/lib/useParallax'

interface Spec { key: string; val: string }

interface Props {
  id:             string
  image:          string
  chapter:        string
  phase:          string
  tagline:        string
  specs?:         Spec[]
  parallaxSpeed?: number
}

export default function CinematicScene({
  id, image, chapter, phase, tagline, specs, parallaxSpeed = 0.25,
}: Props) {
  const ref = useParallax(parallaxSpeed)

  return (
    <div id={id} className="scene"
         ref={ref as React.RefObject<HTMLDivElement>}>

      <div className="scene-bg"
           style={{ backgroundImage: `url('${image}')` }} />
      <div className="scene-fade-top"  />
      <div className="scene-vignette"  />
      <div className="scene-noise"     />

      {/* Затемнение */}
      <div className="absolute inset-0 z-[4] pointer-events-none"
           style={{ background: 'linear-gradient(135deg,rgba(7,7,10,0.45) 0%,transparent 55%)' }} />

      {/* Глава — верхний левый */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: [0.16,1,0.3,1], delay: 0.1 }}
        className="absolute z-20 flex flex-col"
        style={{
          top:  'max(4.5rem, calc(56px + 1.2rem))',
          left: 'clamp(1rem, 4vw, 2.5rem)',
          gap:  'clamp(0.2rem, 0.5vw, 0.4rem)',
        }}
      >
        <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize:   'clamp(1.8rem, 6vw, 5rem)',
              lineHeight: 1,
            }}
            className="text-white tracking-wide">
          {chapter}
        </h2>

        <p style={{
             fontFamily: 'var(--font-mono)',
             fontSize:   'clamp(0.5rem, 1.2vw, 0.7rem)',
           }}
           className="tracking-[0.2em] uppercase text-white/40">
          {phase}
        </p>

        <p style={{ fontSize: 'clamp(0.65rem, 1.3vw, 0.85rem)' }}
           className="text-white/22 italic font-light">
          {tagline}
        </p>
      </motion.div>

      {/* Specs — нижняя полоска (только если есть) */}
      {specs && specs.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.16,1,0.3,1], delay: 0.2 }}
          className="absolute z-20 left-0 right-0"
          style={{
            bottom:  'clamp(1.5rem, 3.5vh, 3rem)',
            padding: '0 clamp(1rem, 4vw, 2.5rem)',
          }}
        >
          <div className="w-16 h-px mb-2"
               style={{ background: 'linear-gradient(to right, rgba(200,168,75,0.4), transparent)' }} />

          {/* Мобиле: показываем только 2 spec, на desktop — все */}
          <div className="flex gap-x-4 gap-y-1.5 flex-wrap">
            {specs.map((s, i) => (
              <div key={i}
                   className={`flex flex-col gap-0.5
                     ${i >= 2 ? 'hidden sm:flex' : 'flex'}`}>
                <span style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize:   'clamp(0.44rem, 0.9vw, 0.5rem)',
                      }}
                      className="tracking-[0.15em] uppercase text-white/22">
                  {s.key}
                </span>
                <span style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize:   'clamp(0.55rem, 1vw, 0.7rem)',
                      }}
                      className="tracking-wide text-white/50">
                  {s.val}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <div className="scene-fade-bottom" />
    </div>
  )
}
