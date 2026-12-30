import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { profile } from '../content'
import { Arrow, Github } from './Icons'

function Artwork({ id }) {
  return (
    <svg className="art" viewBox="0 0 360 200" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="1" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".45" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".1" />
        </linearGradient>
      </defs>
      <g stroke={'url(#' + id + ')'} strokeWidth="1.2">
        {Array.from({ length: 32 }, (_, i) => {
          const t = i / 31
          if (id === 'alpha')
            return (
              <path
                key={i}
                d={`M0 ${165 + i} L78 ${112 - i} L133 ${135 - i * 0.35} L211 ${68 + i} L260 ${99 + i * 0.3} L360 ${10 + i * 2}`}
              />
            )
          if (id === 'pipeline')
            return (
              <rect
                key={i}
                x={108 + t * 62}
                y={33 + t * 28}
                width="82"
                height="104"
                rx="14"
                transform={`rotate(${30 - 60 * t} 180 100)`}
              />
            )
          if (id === 'gitops')
            return (
              <ellipse
                key={i}
                cx="180"
                cy="100"
                rx="89"
                ry="35"
                transform={`rotate(${t * 180} 180 100)`}
              />
            )
          if (id === 'sql')
            return (
              <ellipse
                key={i}
                cx="180"
                cy={54 + t * 96}
                rx={74 - 22 * Math.sin(t * Math.PI)}
                ry="28"
                transform="rotate(-16 180 100)"
              />
            )
          if (id === 'chat')
            return (
              <path
                key={i}
                d={`M-10 ${96 + i} Q60 ${20 + i * 6} 124 ${96 + i * 0.4} T241 ${120 - i * 2} T380 ${85 + i}`}
              />
            )
          return (
            <rect
              key={i}
              x={110 + t * 57}
              y={32 + t * 57}
              width={138 - t * 114}
              height={138 - t * 114}
              rx="16"
              transform={`rotate(${45 + t * 90} 180 100)`}
            />
          )
        })}
      </g>
    </svg>
  )
}

export function ProjectCard({ project, onOpen }) {
  const x = useMotionValue(0),
    y = useMotionValue(0)
  const rotateX = useSpring(x),
    rotateY = useSpring(y)
  function tilt(e) {
    if (e.pointerType === 'touch' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((0.5 - (e.clientY - r.y) / r.height) * 14)
    y.set(((e.clientX - r.x) / r.width - 0.5) * 16)
  }
  return (
    <motion.button
      className="card text-left backdrop-blur-xl"
      style={{ '--accent': project.color, rotateX, rotateY, transformPerspective: 900 }}
      onPointerMove={tilt}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
      whileHover={{ z: 38 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onOpen(project)}
    >
      <Artwork id={project.id} />
      <span className="card-copy">
        <span className="flex items-center justify-between font-display">
          {project.title} <Arrow angle={-45} />
        </span>
        <span className="summary">{project.summary}</span>
        <span className="stack">{project.stack.slice(0, 3).join('  /  ')}</span>
      </span>
    </motion.button>
  )
}

export function ProjectDialog({ project, onClose }) {
  const dialog = useRef()
  useEffect(() => {
    const el = dialog.current
    el.showModal()
    document.documentElement.classList.add('locked')
    return () => {
      el.close()
      document.documentElement.classList.remove('locked')
    }
  }, [])
  return (
    <dialog
      ref={dialog}
      onCancel={onClose}
      aria-labelledby="project-title"
      onClick={(e) => {
        if (e.target === dialog.current) onClose()
      }}
    >
      <motion.article
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ '--accent': project.color }}
      >
        <button className="round close" aria-label="Close project" onClick={onClose}>
          ×
        </button>
        <p className="label">Project overview</p>
        <h2 id="project-title">{project.fullTitle || project.title}</h2>
        <p className="body">{project.detail}</p>
        <div className="chips">
          {project.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        <a
          className="pill solid"
          target="_blank"
          rel="noreferrer"
          href={profile.github + '/' + project.repo}
        >
          <Github /> View repository <Arrow angle={-45} size={17} />
        </a>
      </motion.article>
    </dialog>
  )
}
