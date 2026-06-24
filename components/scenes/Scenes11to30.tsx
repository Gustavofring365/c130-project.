// ─────────────────────────────────────────────────────────────────────────────
// Scenes 11–30  |  ACT III: Systems → ACT IV: Flight
// Each scene: id / image / chapter / phase / tagline / optional specs
// ─────────────────────────────────────────────────────────────────────────────

import CinematicScene from './CinematicScene'

const BASE_SPECS = [
  { key: 'Проект',    val: 'C-130 RC · 3000 мм' },
  { key: 'Материал',  val: 'Пенокартон 5 мм'     },
  { key: 'Автопилот', val: 'Pixhawk 6X'          },
  { key: 'Статус',    val: 'В разработке'        },
]

// ── ACT III: SYSTEMS ─────────────────────────────────────────────────────────

export function Scene11() {
  return <CinematicScene id="s11" image="/images/scene11.jpg"
    chapter="ELECTRONICS" phase="INTEGRATION PHASE"
    tagline="The nervous system comes alive."
    specs={[
      { key: 'Сервоприводов', val: '9 шт · металл' },
      { key: 'ESC',           val: '2×80A + 2×50A' },
      { key: 'Проводка',      val: 'AWG 12–24'     },
      { key: 'Питание',       val: '3S LiPo · 2200 мАч' },
    ]}/>
}

export function Scene12() {
  return <CinematicScene id="s12" image="/images/scene12.jpg"
    chapter="PROPULSION" phase="MOTORS & ESC"
    tagline="Power begins to awaken."
    specs={[
      { key: 'Двигатели',   val: '4× DXW 3536 1200KV' },
      { key: 'Пропеллеры', val: '10×6×4 дюйма'        },
      { key: 'Спиннеры',   val: '58 мм · PLA печать'  },
      { key: 'Тяга',       val: '~4.8 кг общая'       },
    ]}/>
}

export function Scene13() {
  return <CinematicScene id="s13" image="/images/scene13.jpg"
    chapter="FLIGHT CONTROL" phase="AUTOPILOT INTEGRATION"
    tagline="Intelligence takes shape."
    specs={[
      { key: 'Автопилот',   val: 'Pixhawk 6X Pro'   },
      { key: 'GPS',         val: 'HERE3+ GNSS'       },
      { key: 'Барометр',    val: 'MS5611'            },
      { key: 'IMU',         val: 'ICM-42688-P'       },
    ]}/>
}

export function Scene14() {
  return <CinematicScene id="s14" image="/images/scene14.jpg"
    chapter="TELEMETRY" phase="LONG-RANGE COMMS"
    tagline="Every signal finds its way home."
    specs={[
      { key: 'Система',      val: 'ExpressLRS 915 МГц' },
      { key: 'Передатчик',  val: 'RadioMaster Ranger'  },
      { key: 'Телеметрия',  val: 'SIYI TT568 · MAVLink'},
      { key: 'Дальность',   val: 'До 50 км'            },
    ]}/>
}

export function Scene15() {
  return <CinematicScene id="s15" image="/images/scene15.jpg"
    chapter="FPV SYSTEM" phase="CAMERAS & VIDEO TX"
    tagline="See the world through its eyes."
    specs={[
      { key: 'Камера',       val: 'CADDX FPV'         },
      { key: 'Передатчик',  val: 'TBS Unify 5.8 ГГц' },
      { key: 'Очки',        val: 'Fat Shark HDO2'     },
      { key: 'Антенна',     val: 'Lumenier AXII 2 LHCP'},
    ]}/>
}

export function Scene16() {
  return <CinematicScene id="s16" image="/images/scene16.jpg"
    chapter="LIGHTING SYSTEM" phase="ELECTRICAL TESTING"
    tagline="Visibility in every direction."
    specs={[
      { key: 'Навигационные', val: 'Красный / Зелёный'  },
      { key: 'Маяк',          val: 'Стробоскоп · белый' },
      { key: 'Напряжение',    val: '12.41 В · 2.73 А'  },
      { key: 'Статус',        val: 'Все системы OK'     },
    ]}/>
}

export function Scene17() {
  return <CinematicScene id="s17" image="/images/scene17.jpg"
    chapter="PAYLOAD BAY" phase="MISSION EQUIPMENT"
    tagline="Built to carry more than itself."
    specs={[
      { key: 'Грузоподъёмность', val: '45.0 кг'           },
      { key: 'Объём',            val: '0.285 м³'           },
      { key: 'Интерфейс',        val: 'Модульный · Quick Release' },
      { key: 'Питание',          val: '28.4 В · доступно' },
    ]}/>
}

export function Scene18() {
  return <CinematicScene id="s18" image="/images/scene18.jpg"
    chapter="REDUNDANCY" phase="RELIABILITY SYSTEMS"
    tagline="Failure is not an option."
    specs={[
      { key: 'Источника питания', val: '2 независимых'      },
      { key: 'Резерв',            val: 'Auto Failover'      },
      { key: 'Мониторинг',        val: 'Health Check 10 Гц' },
      { key: 'Статус',            val: 'Nominal'            },
    ]}/>
}

export function Scene19() {
  return <CinematicScene id="s19" image="/images/scene19.jpg"
    chapter="SOFTWARE" phase="ARDUPILOT CONFIGURATION"
    tagline="Precision begins with code."
    specs={[
      { key: 'Прошивка',    val: 'ArduPlane 4.x'       },
      { key: 'Калибровка',  val: 'Акселерометр + компас'},
      { key: 'Режимы',      val: 'FBWA · AUTO · LOITER' },
      { key: 'Failsafe',    val: 'RTL · Land'           },
    ]}/>
}

export function Scene20() {
  return <CinematicScene id="s20" image="/images/scene20.jpg"
    chapter="BENCH TESTING" phase="PRECISION · RESPONSE"
    tagline="Every movement matters."
    specs={[
      { key: 'Каналов',      val: '9 · все проверены'  },
      { key: 'Диапазон',     val: '1000–2000 мкс'      },
      { key: 'Отклонение',   val: 'Aileron ±30°'       },
      { key: 'Результат',    val: 'PASS'                },
    ]}/>
}

export function Scene21() {
  return <CinematicScene id="s21" image="/images/scene21.jpg"
    chapter="MOTOR SYNC" phase="FOUR ENGINES · ONE MISSION"
    tagline="Perfect harmony in motion."
    specs={[
      { key: 'Обороты',    val: '~5020 RPM · синхрон'  },
      { key: 'Дроссель',   val: '65%'                  },
      { key: 'Ток',        val: '38.6 А суммарный'     },
      { key: 'Статус',     val: 'SYNCHRONIZATION OPTIMAL' },
    ]}/>
}

// ── ACT IV: ASSEMBLY & LAUNCH ────────────────────────────────────────────────

export function Scene22() {
  return <CinematicScene id="s22" image="/images/scene22.jpg"
    chapter="FINAL ASSEMBLY" phase="PRECISION · INTEGRATION"
    tagline="Thousands of parts. One machine."
    specs={BASE_SPECS}/>
}

export function Scene23() {
  return <CinematicScene id="s23" image="/images/scene23.jpg"
    chapter="GROUND TESTS" phase="VALIDATION · SAFETY"
    tagline="Every test brings us closer to flight."
    specs={[
      { key: 'Поверхности',  val: 'Все OK'            },
      { key: 'Телеметрия',   val: '98% · EXCELLENT'   },
      { key: 'Двигатели',    val: 'OK'                },
      { key: 'Общий статус', val: 'READY'             },
    ]}/>
}

export function Scene24() {
  return <CinematicScene id="s24" image="/images/scene24.jpg"
    chapter="NIGHT HANGAR" phase="READY FOR DEPARTURE"
    tagline="Waiting for the doors to open."
    specs={[
      { key: 'Системы',    val: 'ARMED'          },
      { key: 'Управление', val: 'AUTHORIZED'     },
      { key: 'Миссия',     val: '0017 · GO'      },
      { key: 'Статус',     val: 'READY FOR LAUNCH'},
    ]}/>
}

export function Scene25() {
  return <CinematicScene id="s25" image="/images/scene25.jpg"
    chapter="HANGAR DOORS" phase="LIGHT RETURNS"
    tagline="The outside world awaits."
    specs={BASE_SPECS}/>
}

export function Scene26() {
  return <CinematicScene id="s26" image="/images/scene26.jpg"
    chapter="SUNRISE REVEAL" phase="LEAVING THE FACILITY"
    tagline="From darkness into daylight."
    specs={BASE_SPECS}/>
}

// ── ACT V: FLIGHT ────────────────────────────────────────────────────────────

export function Scene27() {
  return <CinematicScene id="s27" image="/images/scene27.jpg"
    chapter="RUNWAY" phase="READY FOR FLIGHT"
    tagline="The journey reaches the threshold."
    specs={[
      { key: 'Ветер',       val: '06 kt'    },
      { key: 'Температура', val: '18 °C'    },
      { key: 'Видимость',   val: '10 км'    },
      { key: 'Условия',     val: 'GO'       },
    ]}/>
}

export function Scene28() {
  return <CinematicScene id="s28" image="/images/scene28.jpg"
    chapter="ENGINE START" phase="POWER & VIBRATION"
    tagline="Four hearts begin to beat."
    specs={[
      { key: 'Статус',    val: 'LAUNCH SUCCESSFUL' },
      { key: 'Высота',    val: '1 250 ft'          },
      { key: 'Скорость',  val: '210 kt'            },
      { key: 'Топливо',   val: '98 %'              },
    ]}/>
}

export function Scene29() {
  return <CinematicScene id="s29" image="/images/scene29.jpg"
    chapter="TAKEOFF ROLL" phase="ACCELERATION PHASE"
    tagline="Momentum becomes destiny."
    specs={[
      { key: 'Высота',   val: '21 350 ft'  },
      { key: 'Скорость', val: '310 kt'     },
      { key: 'Курс',     val: '187°'       },
      { key: 'Топливо',  val: '62 %'       },
    ]}/>
}

export function Scene30() {
  return <CinematicScene id="s30" image="/images/scene30.jpg"
    chapter="ROTATION" phase="BREAKING FREE FROM EARTH"
    tagline="The dream leaves the ground."
    specs={[
      { key: 'Высота',       val: '8 650 ft'         },
      { key: 'Скорость',     val: '276 kt'           },
      { key: 'Связь',        val: 'SECURE'           },
      { key: 'Статус миссии', val: 'IN PROGRESS'    },
    ]}/>
}
