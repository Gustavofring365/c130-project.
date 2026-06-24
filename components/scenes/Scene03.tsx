'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParallax } from '@/lib/useParallax'

const specs = [
  { icon: '◈', key: 'РАЗМАХ КРЫЛА',        val: '3000 ММ',       accent: true  },
  { icon: '◈', key: 'ДЛИНА',               val: '≈2100 ММ',      accent: true  },
  { icon: '◈', key: 'ДВИГАТЕЛЕЙ',          val: '4',             accent: true  },
  { icon: '◈', key: 'МАТЕРИАЛ',            val: 'ПЕНОКАРТОН 5ММ',accent: true  },
  { icon: '◈', key: 'АВТОПИЛОТ',           val: 'PIXHAWK 6X',    accent: true  },
  { icon: '◈', key: 'ТЕЛЕМЕТРИЯ',          val: 'ELRS 915 МГЦ',  accent: true  },
  { icon: '◈', key: 'FPV',                 val: 'CADDX + FAT SHARK', accent: true },
  { icon: '●', key: 'СТАТУС',              val: 'В РАЗРАБОТКЕ',  accent: false, red: true },
]

const fadeUp = (delay = 0) => ({
  initial:     { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0  },
  viewport:    { once: true, amount: 0.2 },
  transition:  { duration: 0.9, ease: [0.16,1,0.3,1], delay },
})

export default function Scene03() {
  const ref = useParallax(0.22)
  const [activeSpec, setActiveSpec] = useState<number | null>(null)

  return (
    <div id="s3" className="scene-tall" ref={ref as React.RefObject<HTMLDivElement>}>

      {/* ── Фото верхняя часть ── */}
      <div className="relative w-full overflow-hidden" style={{ height: 'clamp(40vh, 52vh, 60vh)' }}>
        <div className="scene-bg" style={{ backgroundImage: "url('/images/scene03.jpg')" }} />
        <div className="scene-fade-top" />
        <div className="scene-vignette" />
        <div className="scene-noise"   />

        {/* HUD на фото */}
        <div className="absolute z-20 flex justify-between"
             style={{ top: 'max(3.5rem, calc(56px + 1rem))', left: 'clamp(1.5rem,4vw,2.5rem)', right: 'clamp(1.5rem,4vw,2.5rem)' }}>
          <div className="hidden sm:flex flex-col gap-1">
            {['LOCKHEED C-130 HERCULES','MILITARY TRANSPORT AIRCRAFT'].map(t => (
              <span key={t} style={{ fontFamily:'var(--font-mono)', fontSize:'0.52rem' }}
                    className="tracking-[0.15em] uppercase text-white/20">{t}</span>
            ))}
          </div>
          <div className="hidden sm:flex flex-col items-end gap-1">
            {['FIRST FLIGHT: 1954','DEVELOPER: LOCKHEED','ROLE: TACTICAL AIRLIFTER'].map(t => (
              <span key={t} style={{ fontFamily:'var(--font-mono)', fontSize:'0.52rem' }}
                    className="tracking-[0.15em] uppercase text-white/20">{t}</span>
            ))}
          </div>
        </div>

        <div className="scene-fade-bottom" />
      </div>

      {/* ── Информационная секция ── */}
      <div className="relative bg-[#0d0c10] pb-16 sm:pb-24"
           style={{ padding: 'clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 6vw, 4rem)' }}>

        {/* Золотая линия сверху */}
        <div className="absolute top-0 h-px"
             style={{ left:'8%', right:'8%',
               background:'linear-gradient(to right,transparent,rgba(200,168,75,0.35) 30%,rgba(200,168,75,0.35) 70%,transparent)' }} />

        {/* Заголовок */}
        <motion.div {...fadeUp(0)} className="mb-10 sm:mb-14">
          <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.62rem' }}
             className="tracking-[0.3em] uppercase text-[#e03030] mb-2">
            ПРОЕКТ
          </p>
          <h2 style={{ fontFamily:'var(--font-display)', fontSize:'clamp(2rem,6vw,5rem)', lineHeight:1 }}
              className="text-white mb-4">
            LOCKHEED C-130 HERCULES
          </h2>
          <div className="w-14 h-0.5 bg-[#b02a2a]" />
        </motion.div>

        {/* Двухколоночная секция */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-10 lg:gap-16 max-w-6xl">

          {/* История */}
          <motion.div {...fadeUp(0.1)}>
            <h3 style={{ fontFamily:'var(--font-mono)', fontSize:'0.62rem' }}
                className="tracking-[0.22em] uppercase text-white/40
                           border-b border-white/[0.06] pb-3 mb-5">
              ИСТОРИЯ СОЗДАНИЯ
            </h3>
            <p className="text-white/50 font-light leading-relaxed mb-4"
               style={{ fontSize:'clamp(0.82rem,1.3vw,0.92rem)' }}>
              Разработан компанией Lockheed в 1950-х годах.
              Первый полёт состоялся в 1954 году. Самолёт создавался
              как надёжная и универсальная транспортная платформа.
            </p>
            <p className="text-white/40 font-light leading-relaxed"
               style={{ fontSize:'clamp(0.82rem,1.3vw,0.92rem)' }}>
              C-130 стал одним из самых известных военно-транспортных
              самолётов в мире и эксплуатируется более 70 лет.
            </p>

            {/* Мобильные характеристики — компактно */}
            <div className="mt-8 lg:hidden grid grid-cols-2 gap-2">
              {specs.map((s, i) => (
                <div key={i} className="border border-white/[0.06] p-3">
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.48rem' }}
                        className="tracking-[0.15em] uppercase text-white/25 block mb-1">
                    {s.key}
                  </span>
                  <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.65rem' }}
                        className={s.red ? 'text-[#e03030]' : 'text-[#c8a84b]'}>
                    {s.val}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Интерактивная таблица — только desktop */}
          <motion.div {...fadeUp(0.2)} className="hidden lg:block">
            <h3 style={{ fontFamily:'var(--font-mono)', fontSize:'0.62rem' }}
                className="tracking-[0.22em] uppercase text-white/40
                           border-b border-white/[0.06] pb-3 mb-0">
              ХАРАКТЕРИСТИКИ ПРОЕКТА 3000 ММ
            </h3>

            <div className="grid grid-cols-2 border border-white/[0.06]">
              {specs.map((s, i) => (
                <motion.div
                  key={i}
                  className="relative flex items-center gap-3 px-4 py-4 cursor-default
                             border-white/[0.06] transition-all duration-300"
                  style={{
                    borderRight:  i % 2 === 0 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    borderBottom: i < specs.length - 2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                    background:   activeSpec === i ? 'rgba(200,168,75,0.04)' : 'transparent',
                  }}
                  onHoverStart={() => setActiveSpec(i)}
                  onHoverEnd={() => setActiveSpec(null)}
                  whileHover={{ x: 2 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Активный индикатор слева */}
                  <AnimatePresence>
                    {activeSpec === i && (
                      <motion.div
                        initial={{ scaleY: 0, opacity: 0 }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        exit={{ scaleY: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-0 top-2 bottom-2 w-0.5"
                        style={{ background: s.red ? '#e03030' : '#c8a84b', transformOrigin: 'top' }}
                      />
                    )}
                  </AnimatePresence>

                  <div className="w-0.5 h-5 bg-[#b02a2a] flex-shrink-0 ml-1" />

                  <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.55rem' }}
                        className="tracking-[0.12em] uppercase text-white/30 flex-1">
                    {s.key}
                  </span>

                  <motion.span
                    style={{ fontFamily:'var(--font-mono)', fontSize:'0.68rem' }}
                    className={`tracking-wide font-medium
                      ${s.red ? 'text-[#e03030]' : 'text-[#c8a84b]'}`}
                    animate={{ opacity: activeSpec === i ? 1 : 0.75 }}
                    transition={{ duration: 0.2 }}
                  >
                    {s.val}
                  </motion.span>
                </motion.div>
              ))}
            </div>

            {/* Подпись */}
            <p style={{ fontFamily:'var(--font-mono)', fontSize:'0.48rem' }}
               className="tracking-[0.15em] uppercase text-white/15 mt-3 text-right">
              RC SCALE PROJECT · JULIUS PERDANA DESIGN · 3000 MM
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
