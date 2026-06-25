'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParallax } from '@/lib/useParallax'

const specs = [
  { key: 'РАЗМАХ КРЫЛА',    val: '3000 ММ',        red: false },
  { key: 'ДЛИНА',           val: '≈2100 ММ',       red: false },
  { key: 'ДВИГАТЕЛЕЙ',      val: '4',              red: false },
  { key: 'МАТЕРИАЛ',        val: 'ПЕНОКАРТОН 5ММ', red: false },
  { key: 'АВТОПИЛОТ',       val: 'PIXHAWK 6X',     red: false },
  { key: 'ТЕЛЕМЕТРИЯ',      val: 'ELRS 915 МГЦ',   red: false },
  { key: 'FPV',             val: 'CADDX + FAT SHARK', red: false },
  { key: 'СТАТУС',          val: 'В РАЗРАБОТКЕ',   red: true  },
]

const fadeUp = (delay = 0) => ({
  initial:     { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0  },
  viewport:    { once: true, amount: 0.15 },
  transition:  { duration: 0.9, ease: [0.16,1,0.3,1], delay },
})

export default function Scene03() {
  const ref = useParallax(0.2)
  const [activeSpec, setActiveSpec] = useState<number|null>(null)

  return (
    <div id="s3" className="scene-tall" ref={ref as React.RefObject<HTMLDivElement>}>

      {/* ── Верхнее фото ── */}
      <div className="relative w-full overflow-hidden"
           style={{ height: 'clamp(35vh, 50vh, 58vh)' }}>
        <div className="scene-bg" style={{ backgroundImage:"url('/images/scene03.jpg')" }}/>
        <div className="scene-fade-top"/>
        <div className="scene-vignette"/>
        <div className="scene-noise"/>

        {/* HUD на фото — только на md+ */}
        <div className="absolute z-20 hidden md:flex justify-between"
             style={{ top:'max(3.5rem,calc(56px + 1rem))', left:'2rem', right:'2rem' }}>
          <div className="flex flex-col gap-1">
            {['LOCKHEED C-130 HERCULES','MILITARY TRANSPORT AIRCRAFT'].map(t=>(
              <span key={t} style={{ fontFamily:'var(--font-mono)', fontSize:'0.5rem' }}
                    className="tracking-[0.15em] uppercase text-white/18">{t}</span>
            ))}
          </div>
          <div className="flex flex-col items-end gap-1">
            {['FIRST FLIGHT: 1954','DEVELOPER: LOCKHEED','ROLE: TACTICAL AIRLIFTER'].map(t=>(
              <span key={t} style={{ fontFamily:'var(--font-mono)', fontSize:'0.5rem' }}
                    className="tracking-[0.15em] uppercase text-white/18">{t}</span>
            ))}
          </div>
        </div>
        <div className="scene-fade-bottom"/>
      </div>

      {/* ── Нижняя информация ── */}
      <div className="relative bg-[#0d0c10]"
           style={{ padding:'clamp(2rem,5vw,4rem) clamp(1rem,5vw,4rem) clamp(3rem,6vw,6rem)' }}>

        {/* Золотая линия */}
        <div className="absolute top-0 h-px"
             style={{ left:'5%', right:'5%',
               background:'linear-gradient(to right,transparent,rgba(200,168,75,0.3) 30%,rgba(200,168,75,0.3) 70%,transparent)' }}/>

        {/* Заголовок */}
        <motion.div {...fadeUp(0)} className="mb-8 sm:mb-12">
          <p style={{ fontFamily:'var(--font-mono)', fontSize:'clamp(0.55rem,1vw,0.65rem)' }}
             className="tracking-[0.28em] uppercase text-[#e03030] mb-2">
            ПРОЕКТ
          </p>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(1.8rem,5.5vw,5rem)', lineHeight:1 }}
              className="text-white mb-3">
            LOCKHEED C-130 HERCULES
          </h2>
          <div className="w-12 h-0.5 bg-[#b02a2a]"/>
        </motion.div>

        {/* Двухколоночная сетка на десктопе, одна колонка на мобиле */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-14">

          {/* История */}
          <motion.div {...fadeUp(0.1)}>
            <h3 style={{ fontFamily:'var(--font-mono)', fontSize:'clamp(0.55rem,1vw,0.65rem)' }}
                className="tracking-[0.22em] uppercase text-white/35
                           border-b border-white/[0.06] pb-3 mb-4">
              ИСТОРИЯ СОЗДАНИЯ
            </h3>
            <p className="text-white/45 font-light leading-relaxed mb-3"
               style={{ fontSize:'clamp(0.8rem,1.3vw,0.92rem)' }}>
              Разработан компанией Lockheed в 1950-х годах.
              Первый полёт состоялся в 1954 году.
            </p>
            <p className="text-white/35 font-light leading-relaxed"
               style={{ fontSize:'clamp(0.8rem,1.3vw,0.92rem)' }}>
              C-130 стал одним из самых известных военно-транспортных
              самолётов мира и эксплуатируется более 70 лет.
            </p>
          </motion.div>

          {/* Характеристики */}
          <motion.div {...fadeUp(0.2)}>
            <h3 style={{ fontFamily:'var(--font-mono)', fontSize:'clamp(0.55rem,1vw,0.65rem)' }}
                className="tracking-[0.22em] uppercase text-white/35
                           border-b border-white/[0.06] pb-3 mb-0">
              ХАРАКТЕРИСТИКИ ПРОЕКТА
            </h3>

            {/* Мобиле: компактная сетка 2×4 */}
            <div className="grid grid-cols-2 lg:hidden border border-white/[0.06] mt-0">
              {specs.map((s, i) => (
                <div key={i}
                     className="flex flex-col gap-0.5 px-3 py-3 border-white/[0.06]"
                     style={{
                       borderRight:  i%2===0 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                       borderBottom: i<specs.length-2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                     }}>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.44rem' }}
                        className="tracking-[0.12em] uppercase text-white/25">
                    {s.key}
                  </span>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.62rem' }}
                        className={s.red ? 'text-[#e03030]' : 'text-[#c8a84b]'}>
                    {s.val}
                  </span>
                </div>
              ))}
            </div>

            {/* Десктоп: интерактивная таблица */}
            <div className="hidden lg:grid grid-cols-2 border border-white/[0.06]">
              {specs.map((s, i) => (
                <motion.div
                  key={i}
                  className="relative flex items-center gap-3 px-4 py-4 cursor-default"
                  style={{
                    borderRight:  i%2===0 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    borderBottom: i<specs.length-2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    background:   activeSpec===i ? 'rgba(200,168,75,0.04)' : 'transparent',
                    transition:   'background 0.2s',
                  }}
                  onHoverStart={() => setActiveSpec(i)}
                  onHoverEnd={()   => setActiveSpec(null)}
                  whileHover={{ x: 2 }}
                >
                  <AnimatePresence>
                    {activeSpec===i && (
                      <motion.div
                        initial={{ scaleY:0 }} animate={{ scaleY:1 }} exit={{ scaleY:0 }}
                        transition={{ duration:0.2 }}
                        className="absolute left-0 top-2 bottom-2 w-0.5"
                        style={{ background: s.red ? '#e03030' : '#c8a84b', transformOrigin:'top' }}
                      />
                    )}
                  </AnimatePresence>
                  <div className="w-0.5 h-4 bg-[#b02a2a] flex-shrink-0 ml-1"/>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.53rem' }}
                        className="tracking-[0.1em] uppercase text-white/28 flex-1">
                    {s.key}
                  </span>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem' }}
                        className={`tracking-wide ${s.red ? 'text-[#e03030]' : 'text-[#c8a84b]'}`}>
                    {s.val}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
