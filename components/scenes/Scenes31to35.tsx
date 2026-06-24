// ─────────────────────────────────────────────────────────────────────────────
// Scenes 31–35  |  ACT VI: Mission Complete
// The aircraft has flown. The mission is done. The legacy begins.
// ─────────────────────────────────────────────────────────────────────────────

import CinematicScene from './CinematicScene'

// ── ACT VI: MISSION COMPLETE ─────────────────────────────────────────────────

export function Scene31() {
  return <CinematicScene id="s31" image="/images/scene31.jpg"
    chapter="INITIAL CLIMB" phase="INTO THE OPEN SKY"
    tagline="Altitude replaces uncertainty."
    specs={[
      { key: 'Высота',   val: '2 150 ft'    },
      { key: 'Скорость', val: '310 kt'      },
      { key: 'Курс',     val: '178°'        },
      { key: 'Статус',   val: 'IN FLIGHT'   },
    ]}/>
}

export function Scene32() {
  return <CinematicScene id="s32" image="/images/scene32.jpg"
    chapter="FINAL APPROACH" phase="STORM LANDING"
    tagline="Precision through the storm."
    specs={[
      { key: 'Высота',   val: '100 ft'          },
      { key: 'Скорость', val: '145 kt'          },
      { key: 'Миссия',   val: 'FINAL APPROACH'  },
      { key: 'Связь',    val: 'SECURE'          },
    ]}/>
}

export function Scene33() {
  return <CinematicScene id="s33" image="/images/scene33.jpg"
    chapter="TOUCHDOWN" phase="MISSION COMPLETE"
    tagline="The ground receives what the sky returned."
    specs={[
      { key: 'Высота',   val: '0 ft'            },
      { key: 'Скорость', val: '0 kt'            },
      { key: 'Статус',   val: 'LANDED'          },
      { key: 'Миссия',   val: 'SUCCESS'         },
    ]}/>
}

export function Scene34() {
  return <CinematicScene id="s34" image="/images/scene34.jpg"
    chapter="MISSION SUCCESS" phase="POST FLIGHT COMPLETE"
    tagline="Designed. Built. Flown. Returned."
    specs={[
      { key: 'Статус миссии', val: 'SUCCESS · COMPLETE' },
      { key: 'Груз',          val: 'DEPLOYED · SAFE'    },
      { key: 'Системы',       val: 'SHUTDOWN'           },
      { key: 'Следующая',     val: 'MISSION PENDING'    },
    ]}/>
}

export function Scene35() {
  return <CinematicScene id="s35" image="/images/scene35.jpg"
    chapter="LEGACY" phase="EVERY JOURNEY LEAVES A MARK"
    tagline="From a hidden hangar beneath a laundry. Into history."
    specs={[
      { key: 'Проект',     val: 'C-130 RC · ЗАВЕРШЁН'   },
      { key: 'Размах',     val: '3000 мм'               },
      { key: 'Полётов',    val: '1 · Maiden Flight'     },
      { key: 'Следующий',  val: 'C-5 GALAXY · СКОРО'   },
    ]}/>
}
