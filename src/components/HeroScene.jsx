import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const INK = 0x0a0b0d
const COPPER = 0xd0884b
const COPPER_SOFT = 0xe9b27f
const STEEL = 0x6f757d

export default function HeroScene() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas && canvas.parentElement
    if (!canvas || !host) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = window.matchMedia('(max-width: 767px)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      })
    } catch (error) {
      canvas.style.display = 'none'
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setClearAlpha(0)

    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(INK, small ? 6 : 5, small ? 14 : 12)

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80)
    camera.position.set(0, 0, small ? 7.4 : 5.9)

    const world = new THREE.Group()
    world.rotation.x = -0.16
    scene.add(world)

    const geometries = []
    const materials = []
    const track = (object) => {
      if (object.geometry) geometries.push(object.geometry)
      if (object.material) materials.push(object.material)
      return object
    }

    // --- wireframe core: a low-poly sphere read as a system, not an ornament
    const coreGeo = new THREE.IcosahedronGeometry(1.5, small ? 1 : 2)
    const edgeGeo = new THREE.EdgesGeometry(coreGeo, 6)
    coreGeo.dispose()
    geometries.push(edgeGeo)
    const edgeMat = new THREE.LineBasicMaterial({ color: COPPER, transparent: true, opacity: 0.19 })
    materials.push(edgeMat)
    world.add(new THREE.LineSegments(edgeGeo, edgeMat))

    const glowMat = new THREE.MeshBasicMaterial({ color: COPPER, transparent: true, opacity: 0.04 })
    materials.push(glowMat)
    world.add(track(new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 3), glowMat)))

    // --- node cloud on a shell around it
    const buildCloud = (count, radius, spread, size, opacity, color) => {
      const positions = new Float32Array(count * 3)
      const golden = Math.PI * (3 - Math.sqrt(5))
      for (let i = 0; i < count; i += 1) {
        const y = 1 - (i / Math.max(1, count - 1)) * 2
        const ring = Math.sqrt(Math.max(0, 1 - y * y))
        const theta = golden * i
        const r = radius + Math.random() * spread
        positions[i * 3] = Math.cos(theta) * ring * r
        positions[i * 3 + 1] = y * r
        positions[i * 3 + 2] = Math.sin(theta) * ring * r
      }
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
      const mat = new THREE.PointsMaterial({
        color,
        size,
        sizeAttenuation: true,
        transparent: true,
        opacity,
        depthWrite: false,
      })
      geometries.push(geo)
      materials.push(mat)
      return new THREE.Points(geo, mat)
    }

    const innerCloud = buildCloud(small ? 320 : 640, 2.0, 0.5, small ? 0.026 : 0.02, 0.5, COPPER_SOFT)
    world.add(innerCloud)

    const outerCloud = buildCloud(small ? 120 : 220, 2.85, 1.0, small ? 0.018 : 0.015, 0.22, STEEL)
    world.add(outerCloud)

    // --- two hairline orbits for scale and motion
    const buildOrbit = (radius, tiltX, tiltZ, opacity, color) => {
      const geo = new THREE.TorusGeometry(radius, 0.0035, 3, 220)
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
      geometries.push(geo)
      materials.push(mat)
      const mesh = new THREE.Mesh(geo, mat)
      mesh.rotation.x = tiltX
      mesh.rotation.z = tiltZ
      return mesh
    }
    world.add(buildOrbit(2.12, Math.PI / 2 - 0.3, 0.16, 0.17, COPPER))

    // --- sizing
    const resize = () => {
      const width = host.clientWidth
      const height = host.clientHeight
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      if (reduced) renderer.render(scene, camera)
    }
    resize()

    const resizeObserver = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null
    if (resizeObserver) resizeObserver.observe(host)
    else window.addEventListener('resize', resize)

    // --- motion
    const pointer = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }

    const onPointerMove = (event) => {
      target.x = (event.clientX / window.innerWidth - 0.5) * 2
      target.y = (event.clientY / window.innerHeight - 0.5) * 2
    }

    const clock = new THREE.Clock()
    let frame = 0
    let inView = true
    let raf = 0

    const draw = () => {
      const t = clock.getElapsedTime()
      pointer.x += (target.x - pointer.x) * 0.045
      pointer.y += (target.y - pointer.y) * 0.045

      world.rotation.y = t * 0.11 + pointer.x * 0.3
      world.rotation.x = -0.16 + pointer.y * 0.16
      innerCloud.rotation.y = -t * 0.055
      innerCloud.rotation.z = Math.sin(t * 0.18) * 0.06
      outerCloud.rotation.y = t * 0.03
      world.position.y = Math.sin(t * 0.32) * 0.045

      renderer.render(scene, camera)
    }

    const tick = () => {
      raf = window.requestAnimationFrame(tick)
      if (!inView || document.hidden) return
      draw()
    }

    let viewObserver = null
    if (reduced) {
      renderer.render(scene, camera)
    } else {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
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
    }

    return () => {
      window.cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onPointerMove)
      if (resizeObserver) resizeObserver.disconnect()
      else window.removeEventListener('resize', resize)
      if (viewObserver) viewObserver.disconnect()
      geometries.forEach((geo) => geo.dispose())
      materials.forEach((mat) => mat.dispose())
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
}
