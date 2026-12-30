import { useState, useEffect } from 'react'
import { motion, useTransform } from 'framer-motion'
import { zones } from '../content'
import { Arrow } from './Icons'

export function Header({ active, paused, onPause }) {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [])
  return (
    <header className="fixed flex items-center justify-between">
      <a
        href="#home"
        className="brand"
        aria-label="Vinayak Kumar home"
        onClick={() => setOpen(false)}
      >
        <img src="/vk.svg" alt="" width="54" height="34" />
      </a>
      <nav
        className={'glass flex items-center rounded-full ' + (open ? 'open' : '')}
        aria-label="Main"
      >
        {zones.map((label, i) => (
          <a
            key={label}
            href={'#' + label.toLowerCase()}
            onClick={() => setOpen(false)}
            aria-current={i === active ? 'page' : undefined}
          >
            {i === active && (
              <motion.span
                layoutId="nav"
                className="selected"
                transition={{ type: 'spring', bounce: 0.1, duration: 0.45 }}
              />
            )}
            <span className="relative">{label}</span>
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-3">
        <button
          className="round playback"
          aria-label={paused ? 'Play animation' : 'Pause animation'}
          onClick={onPause}
          title={paused ? 'Play animation' : 'Pause animation'}
        >
          <svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18" aria-hidden="true">
            {paused ? <path d="M5 3l12 7-12 7z" /> : <path d="M6 4h2.5v12H6zm6 0h2.5v12H12z" />}
          </svg>
        </button>
        <a href="#contact" onClick={() => setOpen(false)} className="glass pill talk">
          Let’s talk <Arrow angle={-45} size={18} />
        </a>
        <button
          className="round menu"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <svg width="20" height="20" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d={open ? 'M4 4L16 16M4 16L16 4' : 'M2 7h16M2 13h16'} />
          </svg>
        </button>
      </div>
    </header>
  )
}

export function Footer({ progress, active }) {
  const width = useTransform(progress, [0, zones.length - 1], [100 / zones.length + '%', '100%'])
  const next = (active + 1) % zones.length
  return (
    <footer className="fixed flex justify-between items-center">
      <a className="cue flex items-center gap-3" href={'#' + zones[next].toLowerCase()}>
        {next ? <span className="mouse" /> : <Arrow angle={-90} />}
        <span>{next ? 'Scroll to explore' : 'Back to top'}</span>
      </a>
      <div className="steps flex items-center">
        <span>0{active + 1}</span>
        <span className="rail">
          <motion.span style={{ width }} />
        </span>
        <span className="total">0{zones.length}</span>
        <a
          aria-label="Previous section"
          className="round"
          href={'#' + zones[(active + zones.length - 1) % zones.length].toLowerCase()}
        >
          <Arrow angle={-180} />
        </a>
        <a aria-label="Next section" className="round" href={'#' + zones[next].toLowerCase()}>
          <Arrow />
        </a>
      </div>
    </footer>
  )
}

export function Loader({ stage, onDone }) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    const id = setInterval(() => {
      setValue((n) => Math.min(stage, n + 10))
    }, 35)
    return () => clearInterval(id)
  }, [stage])
  useEffect(() => {
    if (value === 100) {
      const id = setTimeout(onDone, 130)
      return () => clearTimeout(id)
    }
  }, [value, onDone])
  return (
    <motion.div
      className="loading fixed inset-0 grid place-items-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.42 }}
    >
      <div className="flex items-center gap-6">
        <img src="/vk.svg" width="58" height="36" alt="Vinayak Kumar" />
        <div className="rail">
          <span style={{ width: value + '%' }} />
        </div>
        <span role="progressbar" aria-label="Loading portfolio" aria-valuenow={value}>
          {value}%
        </span>
      </div>
    </motion.div>
  )
}
