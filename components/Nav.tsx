'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Hangar',    href: '#s1',  id: 's1'  },
  { label: 'Dev',       href: '#s2',  id: 's2'  },
  { label: 'Aircraft',  href: '#s3',  id: 's3'  },
  { label: 'Airframe',  href: '#s4',  id: 's4'  },
  { label: 'Systems',   href: '#s11', id: 's11' },
  { label: 'Flight',    href: '#s27', id: 's27' },
  { label: 'Mission',   href: '#s31', id: 's31' },
]

export default function Nav() {
  const [scrolled,    setScrolled]    = useState(false)
  const [active,      setActive]      = useState('s1')
  const [menuOpen,    setMenuOpen]    = useState(false)
  const [prevScrollY, setPrevScrollY] = useState(0)
  const [hidden,      setHidden]      = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY

      // Прячем nav при скролле вниз (кроме самого верха)
      if (sy > 150) {
        setHidden(sy > prevScrollY)
      } else {
        setHidden(false)
      }
      setPrevScrollY(sy)
      setScrolled(sy > 40)

      // Определяем активный раздел
      const ids = links.map(l => l.id).reverse()
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) {
          setActive(id)
          break
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [prevScrollY])

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: hidden ? -80 : 0 }}
        transition={{ duration: 0.5, ease: [0.16,1,0.3,1] }}
        className="fixed top-0 left-0 right-0 z-[200] h-14 transition-colors duration-500"
        style={{
          background: scrolled ? 'rgba(7,7,10,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(28px) saturate(1.3)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
        }}
      >
        <div className="h-full flex items-center justify-between"
             style={{ padding: '0 clamp(1rem, 4vw, 2rem)' }}>

          {/* Burger */}
          <button
            onClick={() => setMenuOpen(m => !m)}
            aria-label="Menu"
            className="flex flex-col gap-[5px] p-1.5 group z-10"
          >
            {[0,1,2].map(i => (
              <motion.span
                key={i}
                animate={menuOpen ? {
                  rotate: i === 0 ? 45 : i === 2 ? -45 : 0,
                  y:      i === 0 ? 7  : i === 2 ? -7  : 0,
                  opacity: i === 1 ? 0 : 1,
                } : { rotate: 0, y: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="block w-[22px] h-px bg-white/35 group-hover:bg-white/70 transition-colors origin-center"
              />
            ))}
          </button>

          {/* Desktop links — центр */}
          <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex gap-8">
            {links.map(link => {
              const isActive = active === link.id
              return (
                <a key={link.href} href={link.href}
                   onClick={() => setMenuOpen(false)}
                   className="relative pb-2 transition-colors duration-300"
                   style={{
                     fontFamily: 'var(--font-mono)',
                     fontSize: '0.62rem',
                     letterSpacing: '0.14em',
                     textTransform: 'uppercase',
                     color: isActive ? 'rgba(200,168,75,0.9)' : 'rgba(255,255,255,0.25)',
                   }}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-px"
                      style={{ background: '#c8a84b', boxShadow: '0 0 6px rgba(200,168,75,0.5)' }}
                    />
                  )}
                </a>
              )
            })}
          </div>

          {/* Badge */}
          <span className="hidden sm:block"
                style={{ fontFamily:'var(--font-mono)', fontSize:'0.55rem', letterSpacing:'0.22em', textTransform:'uppercase', color:'rgba(255,255,255,0.18)' }}>
            ENGINEERING HANGAR
          </span>
        </div>
      </motion.nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16,1,0.3,1] }}
            className="fixed inset-0 z-[190] flex flex-col items-center justify-center gap-8"
            style={{ background: 'rgba(7,7,10,0.97)', backdropFilter: 'blur(20px)' }}
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16,1,0.3,1] }}
                onClick={() => setMenuOpen(false)}
                className="text-center"
                style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,8vw,3.5rem)', letterSpacing: '0.05em',
                         color: active === link.id ? '#c8a84b' : 'rgba(255,255,255,0.6)' }}
              >
                {link.label}
              </motion.a>
            ))}

            {/* Закрыть */}
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              onClick={() => setMenuOpen(false)}
              style={{ fontFamily:'var(--font-mono)', fontSize:'0.6rem', letterSpacing:'0.2em', color:'rgba(255,255,255,0.2)' }}
              className="absolute bottom-12 uppercase tracking-widest"
            >
              CLOSE
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
