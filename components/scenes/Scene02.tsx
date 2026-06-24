'use client'

import { useParallax } from '@/lib/useParallax'

export default function Scene02() {
  const ref = useParallax(0.3)
  return (
    <section id="s2" className="scene" ref={ref as React.RefObject<HTMLElement>}>
      <div className="scene-bg" style={{ backgroundImage: "url('/images/scene02.jpg')" }} />
      <div className="scene-fade-top" />
      <div className="scene-vignette" />
      <div className="scene-noise" />
      {/* Red glow reinforcing the underground hangar atmosphere */}
      <div className="absolute inset-0 z-[6] pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 55% 45% at 50% 100%, rgba(130,15,15,0.5) 0%, transparent 65%),
            radial-gradient(ellipse 20% 20% at 14% 85%,  rgba(160,0,0,0.35) 0%, transparent 55%),
            radial-gradient(ellipse 20% 20% at 86% 85%,  rgba(160,0,0,0.35) 0%, transparent 55%)
          `
        }}
      />
      <div className="scene-fade-bottom" />
    </section>
  )
}
