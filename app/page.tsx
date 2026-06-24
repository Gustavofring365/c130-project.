import Nav            from '@/components/Nav'
import Loader         from '@/components/Loader'
import Cursor         from '@/components/Cursor'
import ScrollProgress from '@/components/ScrollProgress'
import AudioManager   from '@/components/AudioManager'
import AutoScroll     from '@/components/AutoScroll'
import Scene01        from '@/components/scenes/Scene01'
import Scene02        from '@/components/scenes/Scene02'
import Scene03        from '@/components/scenes/Scene03'
import {
  Scene04, Scene05, Scene06,
  Scene07, Scene08, Scene09, Scene10,
} from '@/components/scenes/Scenes04to10'
import {
  Scene11, Scene12, Scene13, Scene14, Scene15,
  Scene16, Scene17, Scene18, Scene19, Scene20,
  Scene21, Scene22, Scene23, Scene24, Scene25,
  Scene26, Scene27, Scene28, Scene29, Scene30,
} from '@/components/scenes/Scenes11to30'
import {
  Scene31, Scene32, Scene33, Scene34, Scene35,
} from '@/components/scenes/Scenes31to35'

/**
 * page.tsx — master composition.
 * SceneWrapper убран — параллакс и cursor объединены в useParallax.
 * Добавление новой сцены: создать SceneNN.tsx → импортировать → добавить ниже.
 */
export default function Home() {
  return (
    <main>
      <Loader />
      <Cursor />
      <ScrollProgress />
      <AudioManager />
      <AutoScroll />
      <Nav />

      {/* ── ACT I: Identity ─────────────────────────────── */}
      <Scene01 />
      <Scene02 />
      <Scene03 />

      {/* ── ACT II: Airframe ────────────────────────────── */}
      <Scene04 />
      <Scene05 />
      <Scene06 />
      <Scene07 />
      <Scene08 />
      <Scene09 />
      <Scene10 />

      {/* ── ACT III: Systems ────────────────────────────── */}
      <Scene11 />
      <Scene12 />
      <Scene13 />
      <Scene14 />
      <Scene15 />
      <Scene16 />
      <Scene17 />
      <Scene18 />
      <Scene19 />
      <Scene20 />
      <Scene21 />

      {/* ── ACT IV: Assembly & Launch ───────────────────── */}
      <Scene22 />
      <Scene23 />
      <Scene24 />
      <Scene25 />
      <Scene26 />

      {/* ── ACT V: Flight ───────────────────────────────── */}
      <Scene27 />
      <Scene28 />
      <Scene29 />
      <Scene30 />

      {/* ── ACT VI: Mission Complete ────────────────────── */}
      <Scene31 />
      <Scene32 />
      <Scene33 />
      <Scene34 />
      <Scene35 />

    </main>
  )
}
