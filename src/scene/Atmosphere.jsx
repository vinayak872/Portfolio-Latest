import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import sky from '../shaders/sky.frag?raw'
import vertex from '../shaders/particles.vert?raw'
import fragment from '../shaders/particles.frag?raw'

function randomGenerator() {
  let seed = 783
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647
}

export function createField() {
  const random = randomGenerator()
  const texture = new THREE.DataTexture(
    Uint8Array.from({ length: 256 ** 2 }, () => random() * 256),
    256,
    256,
    THREE.RedFormat,
  )
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.minFilter = texture.magFilter = THREE.LinearFilter
  texture.needsUpdate = true
  return {
    uTime: { value: 0 },
    uDpr: { value: 1 },
    uSpeed: { value: 0 },
    uPointer: { value: new THREE.Vector2() },
    uCenter: { value: new THREE.Vector2() },
    uScale: { value: new THREE.Vector2() },
    uNoise: { value: texture },
  }
}

// Pass the shared uniform records to the constructor. Setting the uniforms
// prop instead would copy each scalar record into a separate material.
export function useShaderArgs(uniforms) {
  return useMemo(() => [{ uniforms }], [uniforms])
}

export function Atmosphere({ field }) {
  const args = useShaderArgs(field)
  const [positions, seeds] = useMemo(() => {
    const random = randomGenerator()
    const positions = new Float32Array(5200 * 3)
    const seeds = new Float32Array(5200)
    for (let i = 0; i < seeds.length; i++) {
      positions.set([(random() - 0.5) * 26, (random() - 0.5) * 15, 8 - random() * 54], i * 3)
      seeds[i] = random()
    }
    return [positions, seeds]
  }, [])
  useEffect(() => () => field.uNoise.value.dispose(), [field])
  return (
    <>
      <mesh frustumCulled={false} renderOrder={-100}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          args={args}
          depthTest={false}
          depthWrite={false}
          vertexShader="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}"
          fragmentShader={sky}
        />
      </mesh>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-seed" args={[seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          args={args}
          vertexShader={vertex}
          fragmentShader={fragment}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </>
  )
}

const flareFragment = `
  uniform vec3 hue;
  void main(){
    vec2 q = abs(gl_PointCoord-.5)*2.;
    float d = length(q);
    float spike = exp(-min(q.x,q.y)*45.-d*4.);
    float glow = exp(-d*5.5)+exp(-d*d*165.)+.94*spike;
    gl_FragColor=vec4(hue,glow);
  }`

export function Orbit({ tilt, width, radius, phase, field, opacity }) {
  const light = useRef()
  const ring = useMemo(() => {
    const path = new THREE.EllipseCurve(0, 0, radius, radius)
    return new THREE.BufferGeometry().setFromPoints(path.getPoints(240))
  }, [radius])
  const uniforms = useMemo(
    () => ({
      hue: { value: new THREE.Vector3(0.88, 0.72, 1) },
      size: { value: 1 },
    }),
    [],
  )
  const flareArgs = useShaderArgs(uniforms)
  useFrame(() => {
    const angle = phase + field.uTime.value * 0.072
    light.current.position.set(radius * Math.cos(angle), radius * Math.sin(angle), 0)
    uniforms.size.value = (field.uDpr.value * 64 * opacity) / 0.32
  })
  return (
    <group rotation={[0, 0, tilt]}>
      <group rotation={[Math.acos(width), 0, 0]}>
        <lineLoop geometry={ring}>
          <lineBasicMaterial color="#b6a3ff" transparent opacity={opacity} depthWrite={false} />
        </lineLoop>
        <points ref={light}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[new Float32Array(3), 3]} />
          </bufferGeometry>
          <shaderMaterial
            transparent
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            args={flareArgs}
            fragmentShader={flareFragment}
            vertexShader="uniform float size; void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize=size; }"
          />
        </points>
      </group>
    </group>
  )
}
