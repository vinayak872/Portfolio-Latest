import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei/web/Html'
import { CatmullRomCurve3, Vector2, Vector3, MathUtils, DoubleSide } from 'three'
import { Atmosphere, createField, Orbit, useShaderArgs } from './Atmosphere'
import Effects from './Effects'
import vertex from '../shaders/metal.vert?raw'
import fragment from '../shaders/metal.frag?raw'
import { ProjectCard } from '../ui/Projects'

const path = new CatmullRomCurve3([
  new Vector3(0, 0, 8),
  new Vector3(3.2, 1.1, 1.5),
  new Vector3(-1.5, -0.8, -5),
  new Vector3(1, 0.6, -10),
  new Vector3(2.6, -0.4, -14),
  new Vector3(-2.1, 0.4, -18),
  new Vector3(1, 0.6, -22),
])
const height = 16 * Math.tan(Math.PI / 10)
const { damp, smoothstep, lerp } = MathUtils

function useInteraction(progress, paused) {
  const invalidate = useThree((s) => s.invalidate)
  const mouse = useMemo(() => ({ target: new Vector2(), speed: 0 }), [])
  useEffect(() => {
    const move = (e) => {
      if (paused || e.pointerType === 'touch') return
      mouse.target.set((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight)
      mouse.speed = Math.min(1, mouse.speed + Math.hypot(e.movementX, e.movementY) * 0.012)
    }
    window.addEventListener('pointermove', move)
    const stop = progress.on('change', invalidate)
    invalidate()
    return () => {
      window.removeEventListener('pointermove', move)
      stop()
    }
  }, [progress, paused, invalidate, mouse])
  return mouse
}

function Track({ progress, paused }) {
  const sculpture = useRef()
  const knot = useRef()
  const mouse = useInteraction(progress, paused)
  const field = useMemo(createField, [])
  const metal = useMemo(
    () => ({
      uTime: field.uTime,
      uPulse: field.uSpeed,
      uPhase: { value: 0 },
      uPointer: { value: new Vector2() },
    }),
    [field],
  )
  const metalArgs = useShaderArgs(metal)
  const mobile = useThree((s) => s.size.width <= 760)

  useFrame(({ camera, size, viewport }, dt) => {
    const p = progress.get()
    const width = (height * size.width) / size.height
    const portrait = size.width <= 900 && size.height >= size.width
    const about = smoothstep(p, 0, 1) - smoothstep(p, 1, 2)
    const work = smoothstep(p, 1, 2) - smoothstep(p, 4, 5)
    const enter = p - Math.floor(p)
    const transit = paused ? 0 : Math.sin(enter * Math.PI) ** 2
    const time = (field.uTime.value += paused ? 0 : Math.min(0.045, dt))
    const cursor = field.uPointer.value
    cursor.lerp(mouse.target, 1 - Math.exp(-5 * dt))
    mouse.speed = damp(mouse.speed, 0, 3.6, dt)
    field.uSpeed.value = damp(field.uSpeed.value, mouse.speed, 7, dt)
    field.uDpr.value = viewport.dpr
    path.getPoint(p / (path.points.length - 1), camera.position)
    camera.rotation.z = 0.12 * transit * Math.cos(p * Math.PI)
    const x = portrait ? 0.5 : lerp(0.71, 0.266, about) - 0.215 * work
    const compactArt = smoothstep(p, 4, 5)
    const y = portrait ? 0.714 + about * 0.046 + compactArt * 0.075 : 0.49
    const scale = portrait
      ? Math.min(width * 0.168, height * (0.075 - compactArt * 0.026))
      : Math.min(height * 0.165, width * 0.105)
    const group = sculpture.current
    group.visible = work < 0.994
    group.position.copy(camera.position)
    group.position.x += (x - 0.5) * width + cursor.x * 0.045
    group.position.y += (y - 0.5) * height + Math.sin(time * 0.66) * 0.042 + cursor.y * 0.045
    group.position.z -= 8 - transit * 2.25
    group.scale.setScalar(scale * (1 - work * 0.97))
    group.rotation.z = 0.06 * Math.sin(time * 0.22) + cursor.x * 0.05
    knot.current.visible = about < 0.8
    knot.current.scale.setScalar(1 - smoothstep(about, 0.32, 0.8))
    knot.current.rotation.set(
      0.17 + 0.1 * Math.sin(time * 0.34) + cursor.y * 0.2 + about * 0.7,
      -0.21 + 0.15 * Math.cos(time * 0.25) + cursor.x * 0.23 + p * 1.03,
      -0.58 + 0.1 * Math.sin(time * 0.27) + p * 0.94,
    )
    field.uCenter.value.set(x, y)
    field.uScale.value.set(width / (scale * 4.15), height / (scale * 4.15))
    metal.uPhase.value = p * 1.4
    metal.uPointer.value.set(
      ((cursor.x / 2 + 0.5 - x) * width) / scale / 2,
      ((cursor.y / 2 + 0.5 - y) * height) / scale / 2,
    )
  }, -2)

  return (
    <>
      <Atmosphere field={field} />
      <group ref={sculpture}>
        <mesh ref={knot} frustumCulled={false}>
          <planeGeometry args={mobile ? [1, 1, 210, 76] : [1, 1, 344, 128]} />
          <shaderMaterial
            side={DoubleSide}
            args={metalArgs}
            vertexShader={vertex}
            fragmentShader={fragment}
          />
        </mesh>
        <Orbit field={field} tilt={0.38} width={0.33} radius={2.86} phase={2.91} opacity={0.36} />
        <Orbit field={field} tilt={0.55} width={0.46} radius={2.57} phase={0.22} opacity={0.21} />
        <Orbit field={field} tilt={-0.68} width={0.48} radius={2.48} phase={3.29} opacity={0.18} />
      </group>
    </>
  )
}

function FloatingCard({ index, project, portal, onOpen }) {
  const ref = useRef()
  const size = useThree((s) => s.size)
  const unit = height / size.height
  const gap = Math.min(size.width * 0.294, 428)
  useFrame(({ clock }) => {
    ref.current.position.y =
      -0.8 - 0.046 * height + 0.035 * Math.sin(clock.elapsedTime * 0.9 + index * 2)
  }, -1)
  return (
    <group
      ref={ref}
      position={[-1.5 + (index - 1) * unit * gap, -1.04, -13]}
      rotation-y={(1 - index) * 0.09}
    >
      <Html transform portal={portal} distanceFactor={400 * unit} zIndexRange={[3, 1]}>
        <ProjectCard project={project} onOpen={onOpen} />
      </Html>
    </group>
  )
}

export default function World({
  progress,
  paused,
  ready,
  initialized,
  fail,
  floating,
  projects,
  portal,
  onOpen,
}) {
  return (
    <Canvas
      onCreated={initialized}
      camera={{ fov: 36, near: 0.1, far: 60, position: [0, 0, 8] }}
      gl={{ alpha: false, antialias: false, powerPreference: 'high-performance' }}
      dpr={[1, window.innerWidth <= 760 ? 1.35 : 1.65]}
      frameloop={paused ? 'demand' : 'always'}
      flat
    >
      <Track progress={progress} paused={paused} />
      {floating &&
        projects.map((project, index) => (
          <FloatingCard key={project.id} {...{ index, project, portal, onOpen }} />
        ))}
      <Effects ready={ready} fail={fail} />
    </Canvas>
  )
}
