
import { useEffect, useRef } from 'react'

export default function LiquidScene() {
  const orbRef = useRef(null)
  const pageRef = useRef(null)

  useEffect(() => {
    const orb = orbRef.current
    const page = pageRef.current
    const hero = document.querySelector('#home')

    if (!orb || !page || !hero) return

    const orbSize = 320
    const zoom = 1.12

    let mouseX = window.innerWidth * 0.65
    let mouseY = window.innerHeight * 0.5
    let x = mouseX
    let y = mouseY
    let previousX = x
    let previousY = y
    let opacity = 0
    let frame

    const clone = hero.cloneNode(true)

    clone.querySelectorAll('[id]').forEach((element) => {
      element.removeAttribute('id')
    })

    clone.classList.add('magnified-page')

    Object.assign(clone.style, {
      position: 'absolute',
      display: 'block',
      width: `${hero.getBoundingClientRect().width}px`,
      height: `${hero.getBoundingClientRect().height}px`,
      maxWidth: 'none',
      minHeight: '0',
      margin: '0',
      padding: '0',
      overflow: 'visible',
      background: 'transparent',
      backgroundColor: 'transparent',
      backgroundImage: 'none',
      pointerEvents: 'none',
      transform: `scale(${zoom})`,
      transformOrigin: '0 0',
      zIndex: '5',
    })

    page.replaceChildren(clone)

    const handleMove = (event) => {
      mouseX = event.clientX
      mouseY = event.clientY
    }

    const animate = () => {
      x += (mouseX - x) * 0.045
      y += (mouseY - y) * 0.045

      const rect = hero.getBoundingClientRect()

      const insideHero =
        mouseX >= rect.left &&
        mouseX <= rect.right &&
        mouseY >= rect.top &&
        mouseY <= rect.bottom

      opacity += ((insideHero ? 1 : 0) - opacity) * 0.08
      orb.style.opacity = opacity

      const orbLeft = x - orbSize / 2
      const orbTop = y - orbSize / 2

      const velocityX = x - previousX
      const velocityY = y - previousY

      const speed = Math.min(
        Math.hypot(velocityX, velocityY) * 0.002,
        0.14
      )

      const time = performance.now() * 0.001

      orb.style.transform = `
        translate3d(${orbLeft}px, ${orbTop}px, 0)
        rotate(${velocityX * 0.12}deg)
        scale(
          ${1 + speed + Math.sin(time) * 0.025},
          ${1 - speed + Math.cos(time * 1.2) * 0.035}
        )
      `

      clone.style.left =
        `${orbSize / 2 - (x - rect.left) * zoom}px`

      clone.style.top =
        `${orbSize / 2 - (y - rect.top) * zoom}px`

      clone.style.width = `${rect.width}px`
      clone.style.height = `${rect.height}px`

      previousX = x
      previousY = y

      frame = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', handleMove)
    animate()

    return () => {
      window.removeEventListener('mousemove', handleMove)
      cancelAnimationFrame(frame)
      page.replaceChildren()
    }
  }, [])

  return (
    <div className="liquid-orb" ref={orbRef}>
      <div className="liquid-lens-window">
        <div className="liquid-lens-content" ref={pageRef} />
      </div>

      <span className="liquid-shine" />
      <span className="liquid-drop drop-one" />
      <span className="liquid-drop drop-two" />
      <span className="liquid-drop drop-three" />
      <span className="liquid-drop drop-four" />
    </div>
  )
}
