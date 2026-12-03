import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return
    setOn(true)
    document.body.classList.add('cc')
    let x = -100, y = -100, bx = -100, by = -100, s = 1, ts = 1, raf
    const move = (e) => {
      x = e.clientX; y = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`
    }
    const over = (e) => { ts = e.target.closest('a,button,input,textarea,select') ? 2 : 1 }
    const tick = () => {
      bx += (x - bx) * 0.15; by += (y - by) * 0.15; s += (ts - s) * 0.2
      if (ring.current) ring.current.style.transform = `translate(${bx}px,${by}px) scale(${s})`
      raf = requestAnimationFrame(tick)
    }
    tick()
    addEventListener('mousemove', move)
    addEventListener('mouseover', over)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('mousemove', move)
      removeEventListener('mouseover', over)
      document.body.classList.remove('cc')
    }
  }, [])

  if (!on) return null
  return (
    <>
      <style>{'body.cc, body.cc * { cursor: none !important; }'}</style>
      <div ref={dot} className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-gold" />
      <div ref={ring} className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-[19px] -mt-[19px] h-[38px] w-[38px] rounded-full border border-gold" />
    </>
  )
}