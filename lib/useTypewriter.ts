'use client'

import { useState, useEffect } from 'react'

/**
 * useTypewriter — печатает текст посимвольно.
 * @param text     — строка для печати
 * @param speed    — мс между символами (по умолчанию 65)
 * @param delay    — мс задержки перед началом
 * @param started  — начинать ли печать (синхронизация с анимациями)
 */
export function useTypewriter(
  text:    string,
  speed    = 65,
  delay    = 0,
  started  = true,
) {
  const [displayed, setDisplayed] = useState('')
  const [done,      setDone]      = useState(false)

  useEffect(() => {
    if (!started) return
    setDisplayed('')
    setDone(false)
    let i = 0
    let timeout: ReturnType<typeof setTimeout>
    let interval: ReturnType<typeof setInterval>
    timeout = setTimeout(() => {
      interval = setInterval(() => {
        i++
        setDisplayed(text.slice(0, i))
        if (i >= text.length) { clearInterval(interval); setDone(true) }
      }, speed)
    }, delay)
    return () => { clearTimeout(timeout); clearInterval(interval) }
  }, [text, speed, delay, started])

  return { displayed, done }
}
