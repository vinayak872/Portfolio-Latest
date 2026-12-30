import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, MotionConfig, useTransform } from 'framer-motion'
import { profile, projects, zones } from './content'
import { useMedia, useJourney } from './useJourney'
import { Header, Footer, Loader } from './ui/Chrome'
import { About, Certifications, Education, Resume, Skills, Switcher } from './ui/Profile'
import { Arrow, Spark } from './ui/Icons'
import Contact from './ui/Contact'
import { ProjectCard, ProjectDialog } from './ui/Projects'

const World = lazy(() => import('./scene/World'))
class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.fail()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function Panel({ index, active, progress, reduced, children }) {
  const range = [index - 0.51, index, index + 0.51]
  const opacity = useTransform(progress, range, [0, 1, 0])
  const y = useTransform(progress, range, ['12%', '0%', '-12%'])
  const scale = useTransform(progress, range, [0.83, 1, 1.16])
  return (
    <motion.section
      className={'zone ' + zones[index].toLowerCase()}
      inert={active !== index}
      aria-label={zones[index]}
      style={{ opacity, y: reduced ? 0 : y, scale: reduced ? 1 : scale }}
    >
      {children}
    </motion.section>
  )
}

function Home() {
  const [first, last] = profile.name.split(' ')
  return (
    <div className="copy">
      <p className="label">
        <Spark /> {profile.role}
      </p>
      <h1>
        {first}
        <br />
        <span>{last}.</span>
      </h1>
      <p className="body">{profile.intro}</p>
      <div className="actions flex items-center">
        <a className="pill solid" href="#projects">
          View projects <Arrow angle={90} />
        </a>
        <Resume />
      </div>
    </div>
  )
}

function needsPoster() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    if (!gl) return true
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return false
  } catch {
    return true
  }
}

export default function App() {
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const compact = useMedia('(max-width: 900px), (max-height: 610px)')
  const { progress, active } = useJourney(reduced)
  const [fallback, setFallback] = useState(needsPoster)
  const [stage, setStage] = useState(20)
  const ready = stage === 100
  const [loading, setLoading] = useState(true)
  const [pause, setPause] = useState(null)
  const [group, setGroup] = useState(0)
  const visibleProjects = projects.slice(group * 3, group * 3 + 3)
  const [project, open] = useState(null)
  const portal = useRef()
  const paused = pause ?? reduced
  const floating = !compact && !fallback && !reduced && active === 2
  const fail = useCallback(() => setFallback(true), [])
  const initialized = useCallback(() => setStage((n) => Math.max(n, 78)), [])
  const rendered = useCallback(() => setStage(100), [])
  const done = useCallback(() => setLoading(false), [])

  useEffect(() => {
    document.fonts.ready.then(() => setStage((n) => Math.max(n, 42)))
  }, [])

  useEffect(() => {
    if (ready || fallback) return
    const id = window.setTimeout(fail, 10000)
    return () => clearTimeout(id)
  }, [ready, fallback, fail])

  const panels = { active, progress, reduced }
  return (
    <MotionConfig reducedMotion="user">
      <div id="track" aria-hidden="true">
        {zones.map((s) => (
          <div id={s.toLowerCase()} key={s} />
        ))}
      </div>
      <div className="fixed inset-0 scene" aria-hidden="true">
        {fallback ? (
          <div className={'poster zone-' + active} />
        ) : (
          <SceneBoundary fail={fail}>
            <Suspense fallback={null}>
              <World
                {...{ progress, paused, fail, floating, portal, initialized }}
                ready={rendered}
                projects={visibleProjects}
                onOpen={open}
              />
            </Suspense>
          </SceneBoundary>
        )}
      </div>
      <Header active={active} paused={paused} onPause={() => setPause(!paused)} />
      <main className="fixed inset-0 pointer-events-none">
        <Panel {...panels} index={0}>
          <Home />
        </Panel>
        <Panel {...panels} index={1}>
          <About />
        </Panel>
        <Panel {...panels} index={2}>
          <h2>
            Selected <span>projects.</span>
          </h2>
          <Switcher
            label="Project groups"
            options={['AWS deployments', 'More projects']}
            selected={group}
            change={setGroup}
          />
          <div ref={portal} className="portal absolute inset-0" />
          {(compact || fallback || reduced) && (
            <div className="flat-projects">
              {visibleProjects.map((p) => (
                <ProjectCard key={p.id} project={p} onOpen={open} />
              ))}
            </div>
          )}
        </Panel>
        <Panel {...panels} index={3}>
          <Certifications />
        </Panel>
        <Panel {...panels} index={4}>
          <Skills />
        </Panel>
        <Panel {...panels} index={5}>
          <Education />
        </Panel>
        <Panel {...panels} index={6}>
          <Contact />
        </Panel>
      </main>
      <Footer progress={progress} active={active} />
      {project && <ProjectDialog project={project} onClose={() => open(null)} />}
      <AnimatePresence>
        {loading && <Loader stage={fallback ? 100 : stage} onDone={done} />}
      </AnimatePresence>
    </MotionConfig>
  )
}
