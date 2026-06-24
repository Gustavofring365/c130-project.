# PROJECT C-130 — Aerospace Engineering Website

**Stack:** Next.js 14 · TypeScript · Tailwind CSS · Framer Motion

---

## Быстрый старт

```bash
# 1. Перейти в папку проекта
cd c130-project

# 2. Установить зависимости (один раз)
npm install

# 3. Запустить в режиме разработки
npm run dev
```

Открыть браузер: **http://localhost:3000**

---

## Структура проекта

```
c130-project/
├── app/
│   ├── layout.tsx        ← HTML shell, метаданные (не трогать)
│   ├── page.tsx          ← Список всех сцен (только append)
│   └── globals.css       ← Базовые стили (не трогать)
│
├── components/
│   ├── Nav.tsx           ← Навигация (не трогать)
│   └── scenes/
│       ├── Scene01.tsx   ← LPH Hero
│       ├── Scene02.tsx   ← Laundry → Hangar
│       ├── Scene03.tsx   ← C-130 + Specs
│       ├── CinematicScene.tsx  ← Переиспользуемый шаблон
│       └── Scenes04to10.tsx    ← Сцены 4–10
│
├── lib/
│   ├── useParallax.ts    ← Параллакс хук
│   └── useInView.ts      ← Reveal хук
│
└── public/
    └── images/           ← Все изображения сцен
        ├── scene01.jpg
        └── ...
```

---

## Добавить новую сцену (Scene11+)

### Простой вариант (шаблонная сцена):
В файле `components/scenes/Scenes04to10.tsx` добавить:

```tsx
export function Scene11() {
  return (
    <CinematicScene
      id="s11"
      image="/images/scene11.jpg"
      chapter="ELECTRONICS"
      phase="INSTALLATION PHASE"
      tagline="Power flows through every wire."
      specs={COMMON_SPECS}
    />
  )
}
```

### Сложный вариант (уникальный layout):
Создать `components/scenes/Scene11.tsx` по образцу Scene03.

### Подключить в page.tsx:
```tsx
import { Scene11 } from '@/components/scenes/Scenes04to10'
// ...
<Scene10 />
<Scene11 />  {/* ← добавить здесь */}
```

---

## Деплой

```bash
npm run build
npm run start
```

Или загрузить на Vercel: `vercel deploy`

---

## Изображения

Все изображения в `public/images/`.
Именование: `scene01.jpg`, `scene02.jpg`, ...
Next.js автоматически их обслуживает.
"# c130-project" 
