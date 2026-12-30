import { useEffect, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Vector2, WebGLRenderTarget, HalfFloatType } from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'

const finish = {
  uniforms: { tDiffuse: { value: null }, offset: { value: new Vector2() } },
  vertexShader: `
    varying vec2 vUv;
    void main(){ vUv = uv; gl_Position = vec4(position.xy,0.,1.); }
  `,
  fragmentShader: `
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform vec2 offset;
    void main(){
      vec2 shift = offset * (vUv-.5);
      vec3 col = texture2D(tDiffuse,vUv).rgb;
      col.r = texture2D(tDiffuse,vUv+shift).r;
      col.b = texture2D(tDiffuse,vUv-shift).b;
      float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))));
      gl_FragColor = vec4(col + (grain-.5)*.019,1.);
    }
  `,
}

export default function Effects({ ready, fail }) {
  const { gl, scene, camera, size, viewport, setDpr } = useThree()
  const pipeline = useMemo(() => {
    const hdr = gl.extensions.has('EXT_color_buffer_float')
    const target = new WebGLRenderTarget(1, 1, hdr ? { type: HalfFloatType } : {})
    const composer = new EffectComposer(gl, target)
    const bloom = new UnrealBloomPass(new Vector2(1, 1), 0.055, 0.46, 0.89)
    const lens = new ShaderPass(finish)
    composer.addPass(new RenderPass(scene, camera))
    if (hdr) composer.addPass(bloom)
    composer.addPass(lens)
    return { composer, bloom, lens, frames: 0, sample: 0, elapsed: 0 }
  }, [gl, scene, camera])

  useEffect(() => {
    const { composer, bloom, lens } = pipeline
    composer.setPixelRatio(viewport.dpr)
    composer.setSize(size.width, size.height)
    bloom.setSize(size.width * 0.6, size.height * 0.6)
    lens.uniforms.offset.value.set(1.6 / size.width, 1.2 / size.height)
  }, [pipeline, size, viewport.dpr])

  useEffect(() => {
    const canvas = gl.domElement
    canvas.addEventListener('webglcontextlost', fail)
    gl.debug.onShaderError = fail
    return () => {
      canvas.removeEventListener('webglcontextlost', fail)
      pipeline.composer.dispose()
      pipeline.bloom.dispose()
      pipeline.lens.dispose()
    }
  }, [gl, pipeline, fail])

  useFrame((_, dt) => {
    pipeline.composer.render(dt)
    if (++pipeline.frames === 1) ready()
    // Ignore compilation and tab-switch stalls when budgeting GPU work.
    if (pipeline.frames < 25 || dt > 0.25) return
    pipeline.elapsed += dt
    if (++pipeline.sample >= 75) {
      const fps = pipeline.sample / pipeline.elapsed
      if (fps < 48) {
        if (viewport.dpr > 1) setDpr(Math.max(1, viewport.dpr - 0.25))
        else pipeline.bloom.enabled = false
      } else if (fps > 57 && viewport.dpr < viewport.initialDpr) {
        setDpr(Math.min(viewport.initialDpr, viewport.dpr + 0.1))
      }
      pipeline.elapsed = pipeline.sample = 0
    }
  }, 1)
  return null
}
