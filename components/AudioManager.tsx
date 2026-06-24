'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * AudioManager — процедурный ambient звук без файлов.
 * Всё генерируется через Web Audio API:
 *
 * СЛОИ:
 * 1. Bass drone        — низкий гул (40–60 Hz), основа ангара
 * 2. Turbine hum       — турбинный свист (180–220 Hz)
 * 3. Air pressure      — шум воздуха (filtered noise)
 * 4. Metal resonance   — металлический резонанс (occasional)
 * 5. Flight layer      — высокочастотный двигательный звук (активен в сценах 27–35)
 *
 * Переходы между слоями — плавные (3–5 сек linearRampToValueAtTime).
 */
export default function AudioManager() {
  const [enabled,  setEnabled]  = useState(false)
  const [ready,    setReady]    = useState(false)
  const [act,      setAct]      = useState<'hangar' | 'flight' | 'mission'>('hangar')
  const [visible,  setVisible]  = useState(true)  // скрываем при скролле вниз

  const ctxRef      = useRef<AudioContext | null>(null)
  const masterRef   = useRef<GainNode | null>(null)
  const layersRef   = useRef<{ [key: string]: GainNode }>({})
  const nodesRef    = useRef<AudioNode[]>([])
  const lastScrollY = useRef(0)

  // ── Определяем текущий акт по скроллу ────────────────────────────────────
  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY
      setVisible(sy < lastScrollY.current || sy < 100)
      lastScrollY.current = sy

      // Определяем акт по видимым секциям
      const s27 = document.getElementById('s27')
      const s31 = document.getElementById('s31')

      if (s31 && s31.getBoundingClientRect().top < window.innerHeight * 0.6) {
        setAct('mission')
      } else if (s27 && s27.getBoundingClientRect().top < window.innerHeight * 0.6) {
        setAct('flight')
      } else {
        setAct('hangar')
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // ── Переключаем громкость слоёв при смене акта ───────────────────────────
  useEffect(() => {
    const layers = layersRef.current
    const ctx    = ctxRef.current
    if (!ctx || !enabled) return

    const t = ctx.currentTime

    if (act === 'hangar') {
      layers.bass?.gain.linearRampToValueAtTime(0.6,  t + 3)
      layers.turbine?.gain.linearRampToValueAtTime(0.25, t + 3)
      layers.air?.gain.linearRampToValueAtTime(0.15,  t + 3)
      layers.flight?.gain.linearRampToValueAtTime(0.0,  t + 3)
    } else if (act === 'flight') {
      layers.bass?.gain.linearRampToValueAtTime(0.3,  t + 4)
      layers.turbine?.gain.linearRampToValueAtTime(0.5, t + 4)
      layers.air?.gain.linearRampToValueAtTime(0.3,   t + 4)
      layers.flight?.gain.linearRampToValueAtTime(0.4, t + 4)
    } else {
      // mission — тишина нарастает
      layers.bass?.gain.linearRampToValueAtTime(0.15, t + 5)
      layers.turbine?.gain.linearRampToValueAtTime(0.1, t + 5)
      layers.air?.gain.linearRampToValueAtTime(0.08, t + 5)
      layers.flight?.gain.linearRampToValueAtTime(0.2, t + 5)
    }
  }, [act, enabled])

  // ── Строим Audio Graph ────────────────────────────────────────────────────
  const buildAudio = useCallback(() => {
    if (ctxRef.current) return  // уже создан

    const ctx    = new AudioContext()
    ctxRef.current = ctx

    // Master gain
    const master = ctx.createGain()
    master.gain.setValueAtTime(0, ctx.currentTime)
    master.connect(ctx.destination)
    masterRef.current = master

    const nodes: AudioNode[] = []

    // ── Вспомогательные функции ───────────────────────────────────────────

    const createOscLayer = (
      freq:    number,
      type:    OscillatorType,
      gainVal: number,
      detune = 0,
    ) => {
      const osc  = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type      = type
      osc.frequency.setValueAtTime(freq, ctx.currentTime)
      osc.detune.setValueAtTime(detune, ctx.currentTime)
      gain.gain.setValueAtTime(gainVal, ctx.currentTime)
      osc.connect(gain)
      gain.connect(master)
      osc.start()
      nodes.push(osc, gain)
      return gain
    }

    const createNoiseLayer = (
      gainVal:   number,
      lowFreq:   number,
      highFreq:  number,
    ) => {
      // White noise через ScriptProcessor → BiquadFilter
      const bufferSize = 4096
      const buffer  = ctx.createBuffer(1, bufferSize * 8, ctx.sampleRate)
      const data    = buffer.getChannelData(0)
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.4
      }
      const source  = ctx.createBufferSource()
      source.buffer = buffer
      source.loop   = true

      const lpf     = ctx.createBiquadFilter()
      lpf.type      = 'lowpass'
      lpf.frequency.setValueAtTime(highFreq, ctx.currentTime)

      const hpf     = ctx.createBiquadFilter()
      hpf.type      = 'highpass'
      hpf.frequency.setValueAtTime(lowFreq, ctx.currentTime)

      const gain    = ctx.createGain()
      gain.gain.setValueAtTime(gainVal, ctx.currentTime)

      source.connect(hpf)
      hpf.connect(lpf)
      lpf.connect(gain)
      gain.connect(master)
      source.start()
      nodes.push(source, lpf, hpf, gain)
      return gain
    }

    // ── СЛОЙ 1: Bass drone (гул ангара) ──────────────────────────────────
    const bassLayer = ctx.createGain()
    bassLayer.gain.setValueAtTime(0.6, ctx.currentTime)

    // Основная нота + небольшая расстройка для биений
    const bass1 = ctx.createOscillator()
    bass1.type = 'sine'
    bass1.frequency.setValueAtTime(42, ctx.currentTime)
    bass1.connect(bassLayer)
    bass1.start()

    const bass2 = ctx.createOscillator()
    bass2.type = 'sine'
    bass2.frequency.setValueAtTime(44.5, ctx.currentTime)  // биения ~2.5 Hz
    const bass2g = ctx.createGain()
    bass2g.gain.setValueAtTime(0.4, ctx.currentTime)
    bass2.connect(bass2g)
    bass2g.connect(bassLayer)
    bass2.start()

    bassLayer.connect(master)
    nodes.push(bass1, bass2, bass2g, bassLayer)
    layersRef.current.bass = bassLayer

    // ── СЛОЙ 2: Turbine hum (свист турбин) ────────────────────────────────
    const turbineLayer = ctx.createGain()
    turbineLayer.gain.setValueAtTime(0.25, ctx.currentTime)

    const t1 = ctx.createOscillator()
    t1.type = 'sawtooth'
    t1.frequency.setValueAtTime(190, ctx.currentTime)
    const t1f = ctx.createBiquadFilter()
    t1f.type = 'bandpass'
    t1f.frequency.setValueAtTime(200, ctx.currentTime)
    t1f.Q.setValueAtTime(4, ctx.currentTime)
    t1.connect(t1f)
    t1f.connect(turbineLayer)
    t1.start()

    const t2 = ctx.createOscillator()
    t2.type = 'sawtooth'
    t2.frequency.setValueAtTime(193, ctx.currentTime)
    const t2g = ctx.createGain()
    t2g.gain.setValueAtTime(0.5, ctx.currentTime)
    t2.connect(t2g)
    t2g.connect(turbineLayer)
    t2.start()

    turbineLayer.connect(master)
    nodes.push(t1, t1f, t2, t2g, turbineLayer)
    layersRef.current.turbine = turbineLayer

    // ── СЛОЙ 3: Air pressure (воздушный шум) ──────────────────────────────
    const airLayer = createNoiseLayer(0.15, 80, 800)
    layersRef.current.air = airLayer

    // ── СЛОЙ 4: Flight engines (звук полёта) ──────────────────────────────
    const flightLayer = ctx.createGain()
    flightLayer.gain.setValueAtTime(0.0, ctx.currentTime)  // выключен по умолчанию

    const f1 = ctx.createOscillator()
    f1.type = 'sawtooth'
    f1.frequency.setValueAtTime(320, ctx.currentTime)
    const f1f = ctx.createBiquadFilter()
    f1f.type = 'bandpass'
    f1f.frequency.setValueAtTime(380, ctx.currentTime)
    f1f.Q.setValueAtTime(2, ctx.currentTime)
    f1.connect(f1f)
    f1f.connect(flightLayer)
    f1.start()

    const windNoise = createNoiseLayer(0.6, 300, 4000)
    windNoise.connect(flightLayer)

    flightLayer.connect(master)
    nodes.push(f1, f1f, flightLayer)
    layersRef.current.flight = flightLayer

    // ── LFO: лёгкая пульсация на bass ────────────────────────────────────
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.setValueAtTime(0.15, ctx.currentTime)  // очень медленно
    lfoGain.gain.setValueAtTime(4, ctx.currentTime)
    lfo.connect(lfoGain)
    lfoGain.connect(bass1.frequency)
    lfo.start()
    nodes.push(lfo, lfoGain)

    nodesRef.current = nodes
    setReady(true)
  }, [])

  // ── Включить / выключить ──────────────────────────────────────────────────
  const toggle = useCallback(async () => {
    if (!enabled) {
      // Первое включение — строим граф
      buildAudio()
      const ctx    = ctxRef.current!
      const master = masterRef.current!

      if (ctx.state === 'suspended') await ctx.resume()

      // Плавное появление звука
      master.gain.cancelScheduledValues(ctx.currentTime)
      master.gain.setValueAtTime(0, ctx.currentTime)
      master.gain.linearRampToValueAtTime(0.55, ctx.currentTime + 2.5)
      setEnabled(true)
    } else {
      // Выключаем — плавное затухание
      const ctx    = ctxRef.current!
      const master = masterRef.current!
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 1.5)
      setTimeout(() => setEnabled(false), 1600)
    }
  }, [enabled, buildAudio])

  // ── Cleanup ───────────────────────────────────────────────────────────────
  useEffect(() => {
    return () => {
      nodesRef.current.forEach(n => {
        try { (n as OscillatorNode).stop?.() } catch {}
      })
      ctxRef.current?.close()
    }
  }, [])

  return (
    <>
      {/* Кнопка — фиксированная, правый нижний угол */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: visible ? 1 : 0.3, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed bottom-8 right-8 z-[300]"
      >
        <button
          onClick={toggle}
          aria-label={enabled ? 'Выключить звук' : 'Включить звук'}
          className="group relative flex items-center gap-2.5
                     px-4 py-2.5 border border-white/[0.08]
                     bg-[rgba(7,7,10,0.75)] backdrop-blur-[20px]
                     hover:border-[rgba(200,168,75,0.3)]
                     transition-all duration-300"
        >
          {/* Иконка */}
          <div className="relative w-4 h-4 flex items-center justify-center">
            {enabled ? (
              /* Speaker with waves */
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                <path d="M2 5.5h2.5L8 2.5v11L4.5 10.5H2z"
                  fill="rgba(200,168,75,0.8)" />
                <path d="M10 4.5c1.1 1 1.8 2.1 1.8 3.5s-.7 2.5-1.8 3.5"
                  stroke="rgba(200,168,75,0.8)" strokeWidth="1" strokeLinecap="round"/>
                <path d="M11.8 2.5c1.8 1.5 3 3.4 3 5.5s-1.2 4-3 5.5"
                  stroke="rgba(200,168,75,0.4)" strokeWidth="1" strokeLinecap="round"/>
              </svg>
            ) : (
              /* Muted speaker */
              <svg viewBox="0 0 16 16" fill="none" className="w-4 h-4">
                <path d="M2 5.5h2.5L8 2.5v11L4.5 10.5H2z"
                  fill="rgba(255,255,255,0.25)" />
                <path d="M11 6l3 3m0-3l-3 3"
                  stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" strokeLinecap="round"/>
              </svg>
            )}
          </div>

          {/* Лейбл */}
          <span className="font-mono text-[0.52rem] tracking-[0.2em] uppercase
                           text-white/30 group-hover:text-white/60 transition-colors">
            {enabled ? 'SOUND ON' : 'SOUND OFF'}
          </span>

          {/* Индикатор уровня — 3 полоски, анимируются когда включено */}
          <div className="flex items-end gap-[2px] h-3">
            {[0.4, 1, 0.65].map((h, i) => (
              <motion.div
                key={i}
                className="w-[2px] rounded-full"
                style={{ backgroundColor: enabled ? 'rgba(200,168,75,0.7)' : 'rgba(255,255,255,0.15)' }}
                animate={enabled ? {
                  height: ['40%', '100%', '60%', '80%', '40%'],
                } : { height: `${h * 100}%` }}
                transition={enabled ? {
                  duration: 0.8 + i * 0.15,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.1,
                } : { duration: 0.3 }}
              />
            ))}
          </div>
        </button>

        {/* Подсказка при первом посещении */}
        <AnimatePresence>
          {!enabled && !ready && (
            <motion.p
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ delay: 3, duration: 0.5 }}
              className="absolute right-0 top-[-2rem] font-mono text-[0.45rem]
                         tracking-[0.15em] text-[rgba(200,168,75,0.4)] uppercase
                         whitespace-nowrap"
            >
              Click for atmosphere
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Визуализатор акта — тонкая полоска под кнопкой */}
      {enabled && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed bottom-[4.5rem] right-8 z-[299]
                     font-mono text-[0.42rem] tracking-[0.25em]
                     text-white/15 uppercase text-right"
        >
          {act === 'hangar' && 'HANGAR AMBIENCE'}
          {act === 'flight' && 'FLIGHT AUDIO'}
          {act === 'mission' && 'MISSION COMPLETE'}
        </motion.div>
      )}
    </>
  )
}
