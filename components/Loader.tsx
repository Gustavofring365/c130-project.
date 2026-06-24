'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader() {
  const [progress, setProgress] = useState(0)
  const [done,     setDone]     = useState(false)
  const [hidden,   setHidden]   = useState(false)

  useEffect(() => {
    // Быстро до 80%, потом ждёт load
    const iv = setInterval(() => {
      setProgress(p => {
        if (p >= 80) { clearInterval(iv); return p }
        return Math.min(p + Math.random() * 15, 80)
      })
    }, 100)

    const finish = () => {
      clearInterval(iv)
      setProgress(100)
      setTimeout(() => setDone(true),   500)
      setTimeout(() => setHidden(true), 1600)
    }

    if (document.readyState === 'complete') finish()
    else window.addEventListener('load', finish, { once: true })

    return () => { clearInterval(iv) }
  }, [])

  if (hidden) return null

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 1, ease: [0.16,1,0.3,1] }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
          style={{ background: '#07070a' }}
        >
          {/* Монограмма LPH */}
          <motion.div
            initial={{ opacity:0, y:16 }}
            animate={{ opacity:1, y:0 }}
            transition={{ duration:0.9, ease:[0.16,1,0.3,1], delay:0.1 }}
            className="flex flex-col items-center gap-4 mb-16"
          >
            <div className="relative w-20 h-20">
              <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
                <rect x="1" y="1" width="78" height="78" stroke="rgba(200,168,75,0.2)" strokeWidth="0.5"/>
                <rect x="6" y="6" width="68" height="68" stroke="rgba(200,168,75,0.1)" strokeWidth="0.5"/>
                <text x="40" y="47" textAnchor="middle" fill="rgba(200,168,75,0.85)"
                      fontSize="20" fontFamily="'JetBrains Mono',monospace" fontWeight="500" letterSpacing="3">
                  LPH
                </text>
              </svg>
              {/* Вращающееся кольцо */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration:10, repeat:Infinity, ease:'linear' }}
                className="absolute inset-0"
              >
                <svg viewBox="0 0 80 80" fill="none" className="w-full h-full">
                  <circle cx="40" cy="40" r="38" stroke="rgba(200,168,75,0.15)"
                          strokeWidth="0.5" strokeDasharray="5 9"/>
                </svg>
              </motion.div>
            </div>

            <div className="flex flex-col items-center gap-1">
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.62rem', letterSpacing:'0.35em',
                             color:'rgba(200,168,75,0.65)', textTransform:'uppercase' }}>
                Los Pollos Hermanos
              </span>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.5rem', letterSpacing:'0.25em',
                             color:'rgba(255,255,255,0.18)', textTransform:'uppercase' }}>
                Aerospace Division
              </span>
            </div>
          </motion.div>

          {/* Прогресс */}
          <motion.div
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            transition={{ delay:0.4 }}
            className="flex flex-col items-center gap-3 w-52"
          >
            <div className="w-full h-px relative overflow-hidden" style={{ background:'rgba(255,255,255,0.05)' }}>
              <div className="absolute left-0 top-0 h-full transition-all duration-150"
                   style={{
                     width: `${Math.min(progress,100)}%`,
                     background: 'linear-gradient(to right, rgba(200,168,75,0.5), #c8a84b)',
                   }}/>
            </div>
            <div className="flex justify-between w-full">
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.5rem', letterSpacing:'0.2em',
                             color:'rgba(255,255,255,0.18)', textTransform:'uppercase' }}>
                Loading
              </span>
              <span style={{ fontFamily:'var(--font-mono)', fontSize:'0.5rem', letterSpacing:'0.1em',
                             color:'rgba(200,168,75,0.45)' }}>
                {Math.min(Math.round(progress),100).toString().padStart(3,'0')}%
              </span>
            </div>
          </motion.div>

          {/* Классификация */}
          <motion.p
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            transition={{ delay:0.8 }}
            className="absolute bottom-10"
            style={{ fontFamily:'var(--font-mono)', fontSize:'0.45rem', letterSpacing:'0.3em',
                     color:'rgba(255,255,255,0.08)', textTransform:'uppercase' }}
          >
            Project C-130 · RC Hercules · 3000mm · Classified
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
