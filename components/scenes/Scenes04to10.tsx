// ─────────────────────────────────────────────────────────────────────────────
// Scenes 04 – 10  |  Each scene is one export, one image, ~5 lines of data.
// To add Scene 11: copy the pattern, change id/image/chapter/phase/tagline.
// ─────────────────────────────────────────────────────────────────────────────

import CinematicScene from './CinematicScene'

const COMMON_SPECS = [
  { key: 'Размах крыла', val: '3000 мм' },
  { key: 'Длина',        val: '≈2100 мм' },
  { key: 'Двигателей',   val: '4' },
  { key: 'Материал',     val: 'Пенокартон 5мм' },
  { key: 'Автопилот',    val: 'Pixhawk' },
  { key: 'Телеметрия',   val: 'Есть' },
  { key: 'Статус',       val: 'В разработке' },
]

// ── Scene 04 — AIRFRAME: Design Phase ───────────────────────────────────────
export function Scene04() {
  return (
    <CinematicScene
      id="s4"
      image="/images/scene04.jpg"
      chapter="AIRFRAME"
      phase="DESIGN PHASE"
      tagline="Every aircraft begins as geometry."
      specs={COMMON_SPECS}
    />
  )
}

// ── Scene 05 — MATERIALS: Preparation Phase ─────────────────────────────────
export function Scene05() {
  return (
    <CinematicScene
      id="s5"
      image="/images/scene05.jpg"
      chapter="MATERIALS"
      phase="PREPARATION PHASE"
      tagline="Every aircraft begins with raw materials."
      specs={[
        { key: 'Материал',      val: 'Пенокартон 5мм' },
        { key: 'Размер листа',  val: '1000 × 700 мм'  },
        { key: 'Листов',        val: '30'              },
        { key: 'Плотность',     val: '200 кг/м³'       },
        { key: 'Резка',         val: 'CNC / лазер'     },
        { key: 'Деталей',       val: 'более 300'       },
        { key: 'Точность',      val: '±0.5 мм'         },
      ]}
    />
  )
}

// ── Scene 06 — AIRFRAME: Cutting Phase ──────────────────────────────────────
export function Scene06() {
  return (
    <CinematicScene
      id="s6"
      image="/images/scene06.jpg"
      chapter="AIRFRAME"
      phase="CUTTING PHASE"
      tagline="Geometry becomes structure."
      specs={COMMON_SPECS}
    />
  )
}

// ── Scene 07 — AIRFRAME: Fuselage Assembly ──────────────────────────────────
export function Scene07() {
  return (
    <CinematicScene
      id="s7"
      image="/images/scene07.jpg"
      chapter="AIRFRAME"
      phase="FUSELAGE ASSEMBLY"
      tagline="Structure begins to take shape."
      specs={COMMON_SPECS}
    />
  )
}

// ── Scene 08 — AIRFRAME: Wing Assembly ──────────────────────────────────────
export function Scene08() {
  return (
    <CinematicScene
      id="s8"
      image="/images/scene08.jpg"
      chapter="AIRFRAME"
      phase="WING ASSEMBLY"
      tagline="Lift begins to emerge."
      specs={COMMON_SPECS}
    />
  )
}

// ── Scene 09 — AIRFRAME: Tail Assembly ──────────────────────────────────────
export function Scene09() {
  return (
    <CinematicScene
      id="s9"
      image="/images/scene09.jpg"
      chapter="AIRFRAME"
      phase="TAIL ASSEMBLY"
      tagline="Control begins to emerge."
      specs={COMMON_SPECS}
    />
  )
}

// ── Scene 10 — AIRFRAME: Complete Structure ──────────────────────────────────
export function Scene10() {
  return (
    <CinematicScene
      id="s10"
      image="/images/scene10.jpg"
      chapter="AIRFRAME"
      phase="COMPLETE STRUCTURE"
      tagline="The foundation is complete."
      specs={COMMON_SPECS}
    />
  )
}
