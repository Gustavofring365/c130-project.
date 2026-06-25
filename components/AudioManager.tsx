'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function AudioManager() {
  const [enabled, setEnabled] = useState(false)
  const [ready,   setReady]   = useState(false)
  const [act,     setAct]     = useState<'hangar'|'flight'|'mission'>('hangar')

  const ctxRef    = useRef<AudioContext|null>(null)
  const masterRef = useRef<GainNode|null>(null)
  const layersRef = useRef<Record<string,GainNode>>({})
  const nodesRef  = useRef<AudioNode[]>([])

  useEffect(() => {
    const onScroll = () => {
      const s27 = document.getElementById('s27')
      const s31 = document.getElementById('s31')
      if (s31 && s31.getBoundingClientRect().top < window.innerHeight * 0.6) setAct('mission')
      else if (s27 && s27.getBoundingClientRect().top < window.innerHeight * 0.6) setAct('flight')
      else setAct('hangar')
    }
    window.addEventListener('scroll', onScroll, { passive:true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const layers = layersRef.current
    const ctx    = ctxRef.current
    if (!ctx || !enabled) return
    const t = ctx.currentTime
    if (act === 'hangar') {
      layers.bass?.gain.linearRampToValueAtTime(0.6,  t+3)
      layers.turbine?.gain.linearRampToValueAtTime(0.25, t+3)
      layers.air?.gain.linearRampToValueAtTime(0.15,  t+3)
      layers.flight?.gain.linearRampToValueAtTime(0.0, t+3)
    } else if (act === 'flight') {
      layers.bass?.gain.linearRampToValueAtTime(0.3,  t+4)
      layers.turbine?.gain.linearRampToValueAtTime(0.5, t+4)
      layers.air?.gain.linearRampToValueAtTime(0.3,   t+4)
      layers.flight?.gain.linearRampToValueAtTime(0.4, t+4)
    } else {
      layers.bass?.gain.linearRampToValueAtTime(0.15, t+5)
      layers.turbine?.gain.linearRampToValueAtTime(0.1, t+5)
      layers.air?.gain.linearRampToValueAtTime(0.08, t+5)
      layers.flight?.gain.linearRampToValueAtTime(0.2, t+5)
    }
  }, [act, enabled])

  const buildAudio = useCallback(() => {
    if (ctxRef.current) return
    const ctx    = new AudioContext()
    ctxRef.current = ctx
    const master = ctx.createGain()
    master.gain.setValueAtTime(0, ctx.currentTime)
    master.connect(ctx.destination)
    masterRef.current = master
    const nodes: AudioNode[] = []

    // Bass drone
    const bassLayer = ctx.createGain()
    bassLayer.gain.setValueAtTime(0.6, ctx.currentTime)
    const bass1 = ctx.createOscillator()
    bass1.type = 'sine'; bass1.frequency.setValueAtTime(42, ctx.currentTime)
    bass1.connect(bassLayer); bass1.start()
    const bass2 = ctx.createOscillator()
    bass2.type = 'sine'; bass2.frequency.setValueAtTime(44.5, ctx.currentTime)
    const bass2g = ctx.createGain(); bass2g.gain.setValueAtTime(0.4, ctx.currentTime)
    bass2.connect(bass2g); bass2g.connect(bassLayer); bass2.start()
    bassLayer.connect(master)
    nodes.push(bass1, bass2, bass2g, bassLayer)
    layersRef.current.bass = bassLayer

    // Turbine
    const turbineLayer = ctx.createGain()
    turbineLayer.gain.setValueAtTime(0.25, ctx.currentTime)
    const t1 = ctx.createOscillator()
    t1.type = 'sawtooth'; t1.frequency.setValueAtTime(190, ctx.currentTime)
    const t1f = ctx.createBiquadFilter()
    t1f.type = 'bandpass'; t1f.frequency.setValueAtTime(200, ctx.currentTime); t1f.Q.setValueAtTime(4, ctx.currentTime)
    t1.connect(t1f); t1f.connect(turbineLayer); t1.start()
    turbineLayer.connect(master)
    nodes.push(t1, t1f, turbineLayer)
    layersRef.current.turbine = turbineLayer

    // Air noise
    const buf = ctx.createBuffer(1, 4096*8, ctx.sampleRate)
    const data = buf.getChannelData(0)
    for (let i=0; i<data.length; i++) data[i]=(Math.random()*2-1)*0.4
    const airSrc = ctx.createBufferSource(); airSrc.buffer=buf; airSrc.loop=true
    const lpf = ctx.createBiquadFilter(); lpf.type='lowpass'; lpf.frequency.setValueAtTime(800, ctx.currentTime)
    const airGain = ctx.createGain(); airGain.gain.setValueAtTime(0.15, ctx.currentTime)
    airSrc.connect(lpf); lpf.connect(airGain); airGain.connect(master); airSrc.start()
    nodes.push(airSrc, lpf, airGain)
    layersRef.current.air = airGain

    // Flight
    const flightLayer = ctx.createGain(); flightLayer.gain.setValueAtTime(0, ctx.currentTime)
    const f1 = ctx.createOscillator(); f1.type='sawtooth'; f1.frequency.setValueAtTime(320, ctx.currentTime)
    const f1f = ctx.createBiquadFilter(); f1f.type='bandpass'; f1f.frequency.setValueAtTime(380, ctx.currentTime)
    f1.connect(f1f); f1f.connect(flightLayer); f1.start()
    flightLayer.connect(master)
    nodes.push(f1, f1f, flightLayer)
    layersRef.current.flight = flightLayer

    nodesRef.current = nodes
    setReady(true)
  }, [])

  const toggle = useCallback(async () => {
    if (!enabled) {
      buildAudio()
      const ctx    = ctxRef.current!
      const master = masterRef.current!
      if (ctx.state === 'suspended') await ctx.resume()
      master.gain.cancelScheduledValues(ctx.currentTime)
      master.gain.setValueAtTime(0, ctx.currentTime)
      master.gain.linearRampToValueAtTime(0.55, ctx.currentTime+2.5)
      setEnabled(true)
    } else {
      const ctx    = ctxRef.current!
      const master = masterRef.current!
      master.gain.linearRampToValueAtTime(0, ctx.currentTime+1.5)
      setTimeout(() => setEnabled(false), 1600)
    }
  }, [enabled, buildAudio])

  useEffect(() => () => {
    nodesRef.current.forEach(n => { try { (n as OscillatorNode).stop?.() } catch {} })
    ctxRef.current?.close()
  }, [])

  return (
    <div className="fixed z-[300]"
         style={{
           bottom: 'clamp(1.2rem,3vh,2.5rem)',
           right:  'clamp(0.8rem,2vw,2rem)',
         }}>
      <button
        onClick={toggle}
        aria-label={enabled ? 'Выключить звук' : 'Включить звук'}
        className="flex items-center gap-2 transition-all duration-300"
        style={{
          padding:        'clamp(0.5rem,1.2vh,0.75rem) clamp(0.8rem,2vw,1.2rem)',
          background:     enabled ? 'rgba(200,168,75,0.1)' : 'rgba(7,7,10,0.78)',
          border:         `1px solid ${enabled ? 'rgba(200,168,75,0.35)' : 'rgba(255,255,255,0.07)'}`,
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Иконка */}
        <div style={{ width:'clamp(13px,3vw,16px)', height:'clamp(13px,3vw,16px)', flexShrink:0 }}>
          {enabled ? (
            <svg viewBox="0 0 16 16" fill="none" style={{ width:'100%',height:'100%' }}>
              <path d="M2 5.5h2.5L8 2.5v11L4.5 10.5H2z" fill="rgba(200,168,75,0.8)"/>
              <path d="M10 4.5c1.1 1 1.8 2.1 1.8 3.5s-.7 2.5-1.8 3.5"
                    stroke="rgba(200,168,75,0.8)" strokeWidth="1" strokeLinecap="round"/>
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" fill="none" style={{ width:'100%',height:'100%' }}>
              <path d="M2 5.5h2.5L8 2.5v11L4.5 10.5H2z" fill="rgba(255,255,255,0.22)"/>
              <path d="M11 6l3 3m0-3l-3 3" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          )}
        </div>

        {/* Лейбл — скрываем на очень маленьких */}
        <span className="hidden xs:block"
              style={{
                fontFamily:    'var(--font-mono)',
                fontSize:      'clamp(0.44rem,1vw,0.55rem)',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: enabled ? 'rgba(200,168,75,0.8)' : 'rgba(255,255,255,0.28)',
              }}>
          {enabled ? 'ON' : 'OFF'}
        </span>

        {/* Анимированные полоски */}
        <div className="flex items-end gap-[2px]" style={{ height:'clamp(10px,2.5vw,14px)' }}>
          {[0.4,1,0.65].map((h,i) => (
            <motion.div key={i}
              style={{
                width: 2,
                backgroundColor: enabled ? 'rgba(200,168,75,0.7)' : 'rgba(255,255,255,0.12)',
              }}
              animate={enabled ? { height:['40%','100%','60%','80%','40%'] } : { height:`${h*100}%` }}
              transition={enabled ? {
                duration: 0.8+i*0.15, repeat:Infinity, ease:'easeInOut', delay:i*0.1
              } : { duration:0.3 }}
            />
          ))}
        </div>
      </button>

      {/* Подсказка */}
      <AnimatePresence>
        {!enabled && !ready && (
          <motion.p
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            exit={{ opacity:0 }}
            transition={{ delay:4, duration:0.5 }}
            className="absolute right-0 text-right"
            style={{
              top: '-1.6rem',
              fontFamily:    'var(--font-mono)',
              fontSize:      '0.42rem',
              letterSpacing: '0.15em',
              color:         'rgba(200,168,75,0.35)',
              textTransform: 'uppercase',
              whiteSpace:    'nowrap',
            }}
          >
            tap for sound
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
