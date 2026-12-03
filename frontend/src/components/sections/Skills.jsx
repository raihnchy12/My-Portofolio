// src/components/sections/Skills.jsx
import { useEffect, useRef, useState } from 'react'
import LineBackground from '../ui/LineBackground'
import Reveal from '../ui/Reveal'
import useTypewriter from '../../hooks/useTypewriter'

const TECH = [
  { name: 'HTML5', group: 'Frontend', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS3', group: 'Frontend', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'Tailwind CSS', group: 'Frontend', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'JavaScript', group: 'Frontend', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'React', group: 'Frontend', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js', group: 'Frontend', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'Node.js', group: 'Backend', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Express.js', group: 'Backend', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
  { name: 'PostgreSQL', group: 'Database', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'Neon', group: 'Database', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-plain.svg' },
  { name: 'Prisma ORM', group: 'Database', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg' },
  { name: 'Postman', group: 'Tools', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
  { name: 'Vercel', group: 'Tools', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg' },
  { name: 'Git', group: 'Tools', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'CLI', group: 'Tools', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg' },
]

const SOFT_SKILLS = [
  {
    badge: 'Work Ethics',
    accent: 'amber',
    title: 'Integritas & Amanah',
    desc: 'Menjunjung tinggi kejujuran, tanggung jawab, dan etika kerja yang kuat dalam setiap proyek maupun kolaborasi tim.',
    points: [
      'Komitmen tinggi pada kualitas kode & deadline',
      'Transparan dalam progress dan kendala teknis',
      'Bertanggung jawab penuh atas maintainability sistem',
      'Menjaga kerahasiaan data serta keamanan aset digital klien',
      'Konsisten menjunjung etika profesional',
    ],
    footer: 'Core Principle',
  },
  {
    badge: 'Collaboration',
    accent: 'blue',
    title: 'Adaptabilitas & Problem Solving',
    desc: 'Cepat beradaptasi dengan teknologi baru, teliti dalam debugging, serta solutif dalam menghadapi tantangan teknis maupun kerja tim.',
    points: [
      'Cepat mempelajari tech stack & arsitektur baru',
      'Analitis dan terstruktur dalam proses debugging',
      'Berorientasi pada solusi saat menghadapi blocker',
      'Fleksibel dan tanggap dalam menyesuaikan alur kerja',
      'Proaktif mengeksplorasi best practices',
    ],
    footer: 'Team Player',
  },
]

const ACCENT = {
  amber: { badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-400', dot: 'bg-amber-500' },
  blue: { badge: 'bg-blue-500/10 text-blue-700 dark:text-blue-400', dot: 'bg-blue-500' },
}

/* ============================================================
   TechOrbit — symmetric tilted ellipse, slightly larger
   ============================================================ */
function TechOrbit({ items }) {
  const stageRef = useRef(null)
  const sizeRef = useRef({ w: 720, h: 360 })
  const cleanupRef = useRef(null)
  const velocityRef = useRef(0)
  const dragRef = useRef(null)
  const didDragRef = useRef(false)

  const [size, setSize] = useState(sizeRef.current)
  const [angleOffset, setAngleOffset] = useState(-Math.PI / 2)
  const [hovered, setHovered] = useState(null)

  useEffect(() => { sizeRef.current = size }, [size])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const r = entry.contentRect
      if (r.width > 0 && r.height > 0) setSize({ w: r.width, h: r.height })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => () => { if (cleanupRef.current) cleanupRef.current() }, [])

  useEffect(() => {
    let raf
    let lastT = performance.now()
    const loop = (t) => {
      const dt = Math.min((t - lastT) / 1000, 0.05)
      lastT = t
      if (!dragRef.current) {
        velocityRef.current *= Math.pow(0.93, dt * 60)
        if (Math.abs(velocityRef.current) < 0.002) velocityRef.current = 0
        const delta = (velocityRef.current + 0.22) * dt
        if (Math.abs(delta) > 0.00001) setAngleOffset((prev) => prev + delta)
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  const onPointerDown = (e) => {
    if (e.button !== 0) return
    didDragRef.current = false
    dragRef.current = { lastX: e.clientX, downX: e.clientX, moved: false }

    const onMove = (ev) => {
      const d = dragRef.current
      if (!d) return
      const dx = ev.clientX - d.lastX
      d.lastX = ev.clientX
      if (Math.abs(ev.clientX - d.downX) > 5) d.moved = true
      const angleDelta = (dx / Math.max(sizeRef.current.w, 1)) * Math.PI * 2
      setAngleOffset((prev) => prev + angleDelta)
      velocityRef.current = angleDelta * 40
    }
    const onUp = () => {
      const d = dragRef.current
      if (d) didDragRef.current = d.moved
      dragRef.current = null
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointercancel', onUp)
      cleanupRef.current = null
    }
    cleanupRef.current = () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerup', onUp)
      document.removeEventListener('pointercancel', onUp)
    }
    document.addEventListener('pointermove', onMove)
    document.addEventListener('pointerup', onUp)
    document.addEventListener('pointercancel', onUp)
  }

  /* ── GEOMETRY ──
     rx bumped 0.40 → 0.43 (orbit wider)
     ry/rx stays 135/430 ≈ 0.314 (still "tidur")
     tilt stays −4° */
  const cx = size.w / 2
  const cy = size.h / 2
  const rx = size.w * 0.43
  const ry = rx * (135 / 430)
  const TILT_DEG = -4
  const TILT_RAD = (TILT_DEG * Math.PI) / 180
  const cosTilt = Math.cos(TILT_RAD)
  const sinTilt = Math.sin(TILT_RAD)

  const caption = hovered ? `${hovered.name} — ${hovered.group}` : 'Tech Stack'

  return (
    <div
      ref={stageRef}
      onPointerDown={onPointerDown}
      role="region"
      aria-roledescription="interactive 3D carousel"
      aria-label="Technology stack orbit"
      className="relative h-full w-full cursor-grab touch-none select-none active:cursor-grabbing"
    >
      {/* Symmetric tilted ellipse */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        viewBox={`0 0 ${size.w || 1} ${size.h || 1}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="tech-orbit-ring" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill="none"
          stroke="url(#tech-orbit-ring)"
          strokeWidth="1.5"
          transform={`rotate(${TILT_DEG} ${cx} ${cy})`}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Center label */}
      <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-4 text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gray-400 dark:text-slate-500">
          Stack
        </p>
        <h3 className="mt-2 min-h-[1.2em] text-lg font-bold tracking-tight text-gray-900 dark:text-white sm:text-xl">
          {caption}
        </h3>
      </div>

      {/* Orbiting icons — no box wrapper */}
      {items.map((item, i) => {
        const theta = angleOffset + (i / items.length) * Math.PI * 2
        const sinT = Math.sin(theta)
        const cosT = Math.cos(theta)

        const rawX = cosT * rx
        const rawY = sinT * ry
        const x = cx + rawX * cosTilt - rawY * sinTilt
        const y = cy + rawX * sinTilt + rawY * cosTilt

        // Wider depth range → front looks noticeably larger, back smaller
        const scale = 0.78 + (sinT + 1) * 0.18   // 0.78 .. 1.14
        const opacity = 0.55 + (sinT + 1) * 0.225
        const zIndex = Math.round((sinT + 1) * 25)

        return (
          <button
            key={item.name}
            type="button"
            onPointerEnter={() => setHovered(item)}
            onPointerLeave={() => setHovered(null)}
            onFocus={() => setHovered(item)}
            onBlur={() => setHovered(null)}
            aria-label={`${item.name} (${item.group})`}
            tabIndex={-1}
            className="absolute flex flex-col items-center gap-1 focus:outline-none group"
            style={{
              left: `${x}px`,
              top: `${y}px`,
              transform: `translate(-50%, -50%) scale(${scale})`,
              opacity,
              zIndex: zIndex + 1,
            }}
          >
            <img
              src={item.iconUrl}
              alt=""
              draggable={false}
              className="h-10 w-10 object-contain drop-shadow-sm transition-all duration-200 group-hover:-translate-y-0.5 group-hover:scale-110 group-hover:drop-shadow-[0_6px_14px_rgba(0,0,0,0.25)] dark:group-hover:drop-shadow-[0_6px_14px_rgba(0,0,0,0.6)] sm:h-11 sm:w-11"
            />
            <span className="whitespace-nowrap text-[10px] font-medium text-gray-700 dark:text-slate-300 sm:text-[11px]">
              {item.name}
            </span>
          </button>
        )
      })}
    </div>
  )
}

/* ============================================================
   SoftSkillCard — compact, minimal
   ============================================================ */
function SoftSkillCard({ skill, index }) {
  const accent = ACCENT[skill.accent]
  return (
    <div className="flex h-full flex-col rounded-2xl border border-black/10 bg-gray-50 p-4 transition-colors hover:border-black/20 dark:border-white/10 dark:bg-[#12141c] dark:hover:border-white/20 sm:p-5">
      <div className="flex items-center justify-between">
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${accent.badge}`}>
          {skill.badge}
        </span>
        <span className="font-mono text-[10px] opacity-30">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <h3 className="mt-2.5 text-sm font-bold tracking-tight sm:text-base">{skill.title}</h3>
      <p className="mt-1 text-[11px] leading-relaxed text-gray-600 dark:text-slate-400 sm:text-xs">
        {skill.desc}
      </p>

      <ul className="mt-2.5 space-y-1 border-t border-black/5 pt-2.5 dark:border-white/10">
        {skill.points.map((pt, i) => (
          <li key={i} className="flex items-start gap-1.5 text-[10px] leading-relaxed text-gray-700 dark:text-slate-300 sm:text-[11px]">
            <span className={`mt-1 h-1 w-1 flex-shrink-0 rounded-full ${accent.dot}`} />
            <span>{pt}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-2.5">
        <span className="text-[9px] font-medium uppercase tracking-wider text-gray-400 dark:text-slate-500">
          {skill.footer}
        </span>
      </div>
    </div>
  )
}

/* ============================================================
   Section
   ============================================================ */
export default function Skills() {
  const [titleRef, typed] = useTypewriter('What I Can Do')

  return (
    <section
      id="skills"
      className="relative isolate overflow-hidden bg-white px-5 py-24 text-gray-900 transition-colors duration-300 dark:bg-[#0b0d12] dark:text-white sm:px-8"
    >
      <LineBackground variant="flow" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-gray-500 dark:text-slate-400">
            Expertise & Skills
          </p>
          <h2
            ref={titleRef}
            aria-label="What I Can Do"
            className="mt-3 min-h-[1.15em] text-4xl font-extrabold tracking-tight sm:text-6xl"
          >
            <span aria-hidden="true">{typed}</span>
            <span aria-hidden="true" className="ml-1 inline-block select-none animate-blink font-light text-gray-400 dark:text-slate-400">|</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm text-gray-600 dark:text-slate-400 sm:text-base">
            Technical stack and professional work ethics I bring to build scalable web applications.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
          {/* Left — orbit, slightly taller floor */}
          <Reveal delay={100} className="flex flex-col">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold tracking-tight">Tech Stack</h3>
              <span className="text-xs font-medium text-gray-500 dark:text-slate-400">
                {TECH.length} technologies
              </span>
            </div>
            <div className="min-h-[360px] flex-1">
              <TechOrbit items={TECH} />
            </div>
          </Reveal>

          {/* Right — 2 compact cards, auto-stretch via flex-1 */}
          <div className="flex flex-col gap-4">
            {SOFT_SKILLS.map((skill, i) => (
              <Reveal key={skill.title} delay={200 + i * 100} className="flex-1">
                <SoftSkillCard skill={skill} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}