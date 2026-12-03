import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import gsap from 'gsap'

const TAU = Math.PI * 2
const R = Math.random

export default function PointCloud() {
  const canvas = useRef(null)

  useEffect(() => {
    const S = { v: 1 } // 1 = bikhra hua, 0 = shape bana hua
    const intro = gsap.to(S, { v: 0, duration: 3, delay: 1.4, ease: 'power3.inOut' })

    const mob = innerWidth < 760
    const N = mob ? 2600 : 4800
    const mk = (f) => {
      const a = new Float32Array(N * 3)
      for (let i = 0; i < N; i++) a.set(f(i, i / N), i * 3)
      return a
    }
    const SH = [
      // 0: coin
      mk((i, u) => {
        const a = R() * TAU
        let r, z
        if (u < 0.3) { r = 1.45; z = (R() - 0.5) * 0.24 }
        else if (u < 0.5) { r = 1; z = 0.12 * (R() < 0.5 ? 1 : -1) }
        else { r = 1.45 * Math.sqrt(R()); z = 0.12 * (R() < 0.5 ? 1 : -1) }
        return [r * Math.cos(a), r * Math.sin(a), z]
      }),
      // 1: bars
      mk((i) => {
        const c = i % 9, h = 0.4 + c * 0.3 + (c % 2 ? 0.12 : 0)
        return [-2 + c * 0.5 + (R() - 0.5) * 0.3, -1.3 + R() * h, (R() - 0.5) * 0.3]
      }),
      // 2: six clusters
      mk((i) => {
        const k = i % 7
        let x = 0, y = 0
        if (k < 6) { const a = (k / 6) * TAU; x = Math.cos(a) * 1.9; y = Math.sin(a) * 1.9 }
        const r = (k < 6 ? 0.5 : 0.26) * Math.cbrt(R()), t = R() * TAU, p = Math.acos(2 * R() - 1)
        return [x + r * Math.sin(p) * Math.cos(t), y + r * Math.sin(p) * Math.sin(t), r * Math.cos(p)]
      }),
      // 3: ring + ribbon
      mk((i, u) => {
        if (u < 0.8) {
          const a = R() * TAU, b = R() * TAU, q = 1.2 + 0.32 * Math.cos(b)
          return [q * Math.cos(a), q * Math.sin(a) - 0.5, 0.32 * Math.sin(b)]
        }
        const s = R() < 0.5 ? -1 : 1, t = R()
        return [s * (0.15 + t * 0.5), 0.7 + t * 1.4, (R() - 0.5) * 0.06]
      }),
      // 4: globe
      mk((i) => {
        const p = Math.acos(1 - (2 * (i + 0.5)) / N), t = Math.PI * 3.236 * i
        return [1.6 * Math.sin(p) * Math.cos(t), 1.6 * Math.cos(p), 1.6 * Math.sin(p) * Math.sin(t)]
      }),
      // 5: wave
      mk(() => {
        const x = (R() - 0.5) * 9, z = (R() - 0.5) * 4
        return [x, Math.sin(x * 1.3 + z) * 0.3 - 1, z]
      }),
    ]
    const MAP = [0, 0, 1, 2, 3, 4, 5]
    const OFF = mob ? [0, 0, 0, 0, 0, 0, 0] : [1.9, -1.9, 0, 1.9, -2, 2, 0]
    const shape = (i) => SH[MAP[Math.min(i, 6)]]
    const off = (i) => OFF[Math.min(i, 6)]
    const noise = new Float32Array(N * 3).map(() => (R() - 0.5) * 2)
    const scat = new Float32Array(N * 3).map(() => (R() - 0.5) * 14)
    const cur = new Float32Array(N * 3)

    const ren = new THREE.WebGLRenderer({ canvas: canvas.current, antialias: true, alpha: true })
    ren.setPixelRatio(Math.min(devicePixelRatio, 2))
    const sc = new THREE.Scene()
    const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
    cam.position.z = 7
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(cur, 3))
    const mat = new THREE.PointsMaterial({
      size: mob ? 0.034 : 0.03, color: 0xc8a45a, transparent: true,
      opacity: mob ? 0.6 : 0.95, blending: THREE.AdditiveBlending, depthWrite: false,
    })
    const grp = new THREE.Group()
    grp.add(new THREE.Points(geo, mat))
    sc.add(grp)

    const resize = () => {
      ren.setSize(innerWidth, innerHeight, false)
      cam.aspect = innerWidth / innerHeight
      cam.updateProjectionMatrix()
    }
    resize()
    addEventListener('resize', resize)
    const P = { x: 0, y: 0 }
    const mm = (e) => { P.x = e.clientX / innerWidth - 0.5; P.y = e.clientY / innerHeight - 0.5 }
    addEventListener('mousemove', mm)

    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches
    let ox = 0, tm = 0, raf
    const frame = () => {
      raf = requestAnimationFrame(frame)
      tm += 0.01
      const secs = [...document.querySelectorAll('[data-s]')].map((e) => e.closest('.pin-spacer') || e)
      let i = 0, m = 0
      if (secs.length) {
        const y = innerHeight * 0.5
        const rects = secs.map((e) => e.getBoundingClientRect())
        rects.forEach((r, k) => { if (r.top <= y) i = k })
        const r = rects[i]
        const t = Math.min(1, Math.max(0, (y - r.top) / r.height))
        m = i < secs.length - 1 ? Math.min(1, Math.max(0, (t - 0.55) / 0.45)) : 0
        m = m * m * (3 - 2 * m)
      }
      const A = shape(i), B = shape(i + 1)
      const bump = Math.sin(m * Math.PI) * 0.9
      for (let j = 0; j < cur.length; j++) {
        const v = A[j] + (B[j] - A[j]) * m + noise[j] * bump
        cur[j] = v + (scat[j] - v) * S.v
      }
      geo.attributes.position.needsUpdate = true
      ox += (off(i) + (off(i + 1) - off(i)) * m - ox) * 0.08
      grp.position.x = ox
      grp.rotation.y = (reduce ? 0 : tm * 0.5) + P.x * 0.4 + i * 0.5
      grp.rotation.x = P.y * 0.25 + (i === 2 ? 0.3 : 0)
      cam.position.x += (P.x * 0.5 - cam.position.x) * 0.05
      cam.lookAt(0, 0, 0)
      ren.render(sc, cam)
    }
    frame()

    return () => {
      intro.kill()
      cancelAnimationFrame(raf)
      removeEventListener('resize', resize)
      removeEventListener('mousemove', mm)
      geo.dispose(); mat.dispose(); ren.dispose()
    }
  }, [])

  return <canvas ref={canvas} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 h-full w-full" />
}