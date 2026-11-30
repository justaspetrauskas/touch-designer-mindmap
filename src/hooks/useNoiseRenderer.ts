import { useEffect, useEffectEvent, useRef, useState } from 'react'
import {
  playgroundSeedStepsPerSecond,
  playgroundTranslateSpeed,
  type PlaygroundValues,
} from '@/constants/playground'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { noiseFragmentShader, noiseVertexShader } from '@/lib/noiseShader'

type Renderer = {
  gl: WebGL2RenderingContext
  program: WebGLProgram
  uniforms: Record<string, WebGLUniformLocation | null>
}

const uniformNames = [
  'uSeed',
  'uPeriod',
  'uHarmonics',
  'uRoughness',
  'uExponent',
  'uAmplitude',
  'uOffset',
  'uTranslateZ',
  'uMono',
]

function compile(gl: WebGL2RenderingContext, type: number, source: string): WebGLShader {
  const shader = gl.createShader(type)
  if (shader === null) throw new Error('Could not create shader')
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? 'Shader failed to compile')
  }
  return shader
}

function createRenderer(canvas: HTMLCanvasElement): Renderer | null {
  const gl = canvas.getContext('webgl2')
  if (gl === null) return null
  const program = gl.createProgram()
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, noiseVertexShader))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, noiseFragmentShader))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) ?? 'Shader program failed to link')
  }
  const uniforms = Object.fromEntries(uniformNames.map((name) => [name, gl.getUniformLocation(program, name)]))
  return { gl, program, uniforms }
}

function draw({ gl, program, uniforms }: Renderer, values: PlaygroundValues, seconds: number) {
  const seed = values.animateSeed ? values.seed + Math.floor(seconds * playgroundSeedStepsPerSecond) : values.seed
  const tz = values.animateTz ? values.tz + seconds * playgroundTranslateSpeed : values.tz
  gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
  gl.useProgram(program)
  gl.uniform1f(uniforms.uSeed, seed)
  gl.uniform1f(uniforms.uPeriod, values.period)
  gl.uniform1i(uniforms.uHarmonics, values.harmon)
  gl.uniform1f(uniforms.uRoughness, values.rough)
  gl.uniform1f(uniforms.uExponent, values.exp)
  gl.uniform1f(uniforms.uAmplitude, values.amp)
  gl.uniform1f(uniforms.uOffset, values.offset)
  gl.uniform1f(uniforms.uTranslateZ, tz)
  gl.uniform1i(uniforms.uMono, values.mono ? 1 : 0)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
}

export function useNoiseRenderer(values: PlaygroundValues) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rendererRef = useRef<Renderer | null>(null)
  const elapsedRef = useRef(0)
  const [supported, setSupported] = useState(true)
  const reducedMotion = useReducedMotion()
  const animating = (values.animateTz || values.animateSeed) && !reducedMotion

  const drawFrame = useEffectEvent(() => {
    if (rendererRef.current !== null) draw(rendererRef.current, values, elapsedRef.current)
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (canvas === null) return
    let renderer: Renderer | null = null
    try {
      renderer = createRenderer(canvas)
    } catch (error) {
      console.error(error)
    }
    rendererRef.current = renderer
    if (renderer === null) setSupported(false)
    else drawFrame()
    return () => {
      rendererRef.current = null
    }
  }, [])

  useEffect(() => {
    drawFrame()
  }, [values])

  useEffect(() => {
    if (!animating) return
    let frame = 0
    let last = performance.now()
    const tick = (now: number) => {
      elapsedRef.current += (now - last) / 1000
      last = now
      drawFrame()
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [animating])

  return { canvasRef, supported }
}
