import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const FRAGMENT = /* glsl */ `
  precision highp float;

  uniform sampler2D uRobot;
  uniform sampler2D uPhoto;
  uniform vec2 uMouse;
  uniform vec2 uSize;
  uniform float uTime;
  uniform float uHover;
  uniform float uAuto;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uSize.x / max(uSize.y, 1.0);

    // distance from the pointer, in aspect-corrected frame space
    vec2 p = vec2((uv.x - uMouse.x) * aspect, uv.y - uMouse.y);
    float d = length(p);
    vec2 dir = p / max(d, 1e-4);

    float hover = uHover;
    float radius = mix(0.12, 0.32, hover);

    // soft disk with travelling rings
    float wave = sin(d * 26.0 - uTime * 2.4);
    float body = 1.0 - smoothstep(radius * 0.5, radius, d);
    float pointerMask = body * (0.55 + 0.45 * (0.5 + 0.5 * wave)) * hover;

    // no-hover devices: a slow diagonal band sweeps across and reveals him
    float sweepPos = 0.5 + 0.4 * sin(uTime * 0.45);
    float band = abs((uv.x * 0.72 + (1.0 - uv.y) * 0.28) - sweepPos);
    float sweepMask = (1.0 - smoothstep(0.0, 0.26, band)) * uAuto;

    float mask = clamp(max(pointerMask, sweepMask), 0.0, 1.0);

    // ripple displacement
    float disp = sin(d * 30.0 - uTime * 3.0) * 0.012 * (1.0 - smoothstep(0.0, 0.95, d)) * hover;
    vec2 dispUV = dir * disp;

    vec3 robot = texture2D(uRobot, uv + dispUV * 0.7).rgb;

    vec2 photoUV = uv + dispUV * 1.9;
    vec3 photo;
    photo.r = texture2D(uPhoto, photoUV + vec2(0.0018, 0.0)).r;
    photo.g = texture2D(uPhoto, photoUV).g;
    photo.b = texture2D(uPhoto, photoUV - vec2(0.0018, 0.0)).b;

    vec3 col = mix(robot, photo, mask);

    // copper rim where the reveal breaks through
    float ring = (1.0 - smoothstep(0.0, 0.035, abs(d - radius))) * hover;
    col += vec3(0.82, 0.55, 0.30) * ring * 0.16;

    // ambient sheen across the robot while the pointer is inside
    col += vec3(0.55, 0.42, 0.30) * 0.05 * (0.5 + 0.5 * wave) * hover * (1.0 - mask);

    // grade: vignette, slight warm lift, fine grain
    float vig = 1.0 - smoothstep(0.25, 1.35, length(uv - 0.5));
    col *= mix(0.78, 1.0, vig);
    col = pow(col, vec3(0.98));
    col += (hash(uv * uSize + uTime) - 0.5) * 0.012;

    gl_FragColor = vec4(col, 1.0);
  }
`

export default function PhotoReveal({ photoSrc, robotSrc, alt }) {
  const canvasRef = useRef(null)
  const wrapRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = wrapRef.current
    if (!canvas || !host) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setFailed(true)
      return
    }

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch (error) {
      setFailed(true)
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearAlpha(0)

    const scene = new THREE.Scene()
    const camera = new THREE.Camera()

    const placeholder = new THREE.DataTexture(new Uint8Array([10, 11, 13, 255]), 1, 1)
    placeholder.needsUpdate = true

    const uniforms = {
      uRobot: { value: placeholder },
      uPhoto: { value: placeholder },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uSize: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uHover: { value: 0 },
      uAuto: { value: 0 },
    }

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      uniforms,
      depthTest: false,
      depthWrite: false,
    })
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
    quad.frustumCulled = false
    scene.add(quad)

    const loader = new THREE.TextureLoader()
    const load = (url, key) =>
      loader.load(
        url,
        (texture) => {
          texture.colorSpace = THREE.SRGBColorSpace
          texture.minFilter = THREE.LinearFilter
          texture.magFilter = THREE.LinearFilter
          texture.generateMipmaps = false
          uniforms[key].value = texture
        },
        undefined,
        () => {
          /* keep the dark placeholder if a texture cannot load */
        },
      )
    load(robotSrc, 'uRobot')
    load(photoSrc, 'uPhoto')

    const resize = () => {
      const width = host.clientWidth
      const height = host.clientHeight
      if (!width || !height) return
      renderer.setSize(width, height, false)
      uniforms.uSize.value.set(width, height)
    }
    resize()

    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
    if (resizeObserver) resizeObserver.observe(host)
    else window.addEventListener('resize', resize)

    // pointer / touch state
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    uniforms.uAuto.value = finePointer ? 0 : 0.9

    let hoverTarget = 0
    let touchTimer = 0

    const setFromEvent = (event) => {
      const rect = host.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width
      const y = (event.clientY - rect.top) / rect.height
      uniforms.uMouse.value.set(THREE.MathUtils.clamp(x, 0, 1), THREE.MathUtils.clamp(1 - y, 0, 1))
    }

    const onPointerMove = (event) => {
      setFromEvent(event)
      hoverTarget = 1
      if (event.pointerType !== 'mouse') {
        window.clearTimeout(touchTimer)
        touchTimer = window.setTimeout(() => {
          hoverTarget = 0
        }, 1400)
      }
    }
    const onPointerEnter = (event) => {
      setFromEvent(event)
      hoverTarget = 1
    }
    const onPointerLeave = () => {
      hoverTarget = 0
    }

    host.addEventListener('pointermove', onPointerMove, { passive: true })
    host.addEventListener('pointerenter', onPointerEnter, { passive: true })
    host.addEventListener('pointerleave', onPointerLeave, { passive: true })

    const clock = new THREE.Clock()
    let raf = 0
    let inView = true

    const tick = () => {
      raf = window.requestAnimationFrame(tick)
      if (!inView || document.hidden) return
      uniforms.uTime.value = clock.getElapsedTime()
      uniforms.uHover.value += (hoverTarget - uniforms.uHover.value) * 0.085
      renderer.render(scene, camera)
    }

    let viewObserver = null
    if (typeof IntersectionObserver !== 'undefined') {
      viewObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            inView = entry.isIntersecting
          })
        },
        { threshold: 0 },
      )
      viewObserver.observe(host)
    }
    tick()

    return () => {
      window.cancelAnimationFrame(raf)
      window.clearTimeout(touchTimer)
      host.removeEventListener('pointermove', onPointerMove)
      host.removeEventListener('pointerenter', onPointerEnter)
      host.removeEventListener('pointerleave', onPointerLeave)
      if (resizeObserver) resizeObserver.disconnect()
      else window.removeEventListener('resize', resize)
      if (viewObserver) viewObserver.disconnect()
      quad.geometry.dispose()
      material.dispose()
      ;['uRobot', 'uPhoto'].forEach((key) => {
        const texture = uniforms[key].value
        if (texture && texture !== placeholder) texture.dispose()
      })
      placeholder.dispose()
      renderer.dispose()
    }
  }, [photoSrc, robotSrc])

  if (failed) {
    return (
      <div ref={wrapRef} className="relative h-full w-full">
        <img src={photoSrc} alt={alt} className="h-full w-full object-cover" />
      </div>
    )
  }

  return (
    <div ref={wrapRef} className="relative h-full w-full touch-pan-y">
      <canvas ref={canvasRef} className="block h-full w-full" role="img" aria-label={alt} />
    </div>
  )
}
