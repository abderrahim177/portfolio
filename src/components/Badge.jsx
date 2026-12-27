import { useEffect, useRef } from 'react'

/**
 * Hero portrait as a lanyard ID badge: the card hangs on a strap from the top of
 * the page and swings like a real lanyard. Drag it and it swings back.
 *
 * Every size inside the card is in `cqw` (1cqw = 1% of the card width), so the
 * whole badge scales with the column it sits in and keeps the reference layout.
 */

const STRAP_TEXT = 'Abderrahim Akarchach'

export default function Badge({ cutoutSrc, alt }) {
  const armRef = useRef(null)
  const cardRef = useRef(null)

  useEffect(() => {
    const arm = armRef.current
    const card = cardRef.current
    if (!arm || !card) return

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduce) {
      arm.style.transform = 'rotate(-3deg)'
      card.style.transform = 'rotate(1.5deg)'
      return
    }

    // Single pendulum for the strap, with the card hinged on the ring: it lags
    // slightly and swings a touch further, like the reference clip.
    const OMEGA = (2 * Math.PI) / 1.55 // natural period ~1.55 s
    const ZETA = 0.085 // damping: the opening swing dies down in about 4 s
    const CARD_GAIN = 1.12
    const CARD_LAG = 0.075 // seconds

    // Narrow screens have no room for a wide swing: keep the card on screen.
    const opening = window.innerWidth < 640 ? 9 : 20
    let theta = (opening * Math.PI) / 180
    let omega = 0
    let phi = theta * CARD_GAIN
    let last = performance.now()
    let raf = 0
    let idle = 0

    // Drag state
    let dragging = false
    let pointerX = 0
    let pointerT = 0
    let dragX = 0

    const pivot = () => {
      const r = arm.getBoundingClientRect()
      return { x: r.left + r.width / 2, y: r.top }
    }

    const onPointerDown = (event) => {
      if (event.button != null && event.button !== 0) return
      if (event.pointerType === 'touch') return
      dragging = true
      dragX = event.clientX
      pointerX = event.clientX
      pointerT = performance.now()
      omega = 0
      card.setPointerCapture?.(event.pointerId)
      card.style.cursor = 'grabbing'
      event.preventDefault()
    }

    const onPointerMove = (event) => {
      if (!dragging) return
      const p = pivot()
      const reach = arm.getBoundingClientRect().height * 0.72
      const angle = Math.atan2(event.clientX - p.x, reach)
      theta = Math.max(-0.62, Math.min(0.62, angle))
      const now = performance.now()
      const dt = Math.max(0.008, (now - pointerT) / 1000)
      omega = ((event.clientX - pointerX) / reach) / dt
      omega = Math.max(-6, Math.min(6, omega))
      pointerX = event.clientX
      pointerT = now
    }

    const onPointerUp = (event) => {
      if (!dragging) return
      dragging = false
      card.releasePointerCapture?.(event.pointerId)
      card.style.cursor = ''
      if (performance.now() - pointerT > 90) omega = 0
    }

    const frame = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000))
      last = now

      if (dragging) {
        phi += (theta * CARD_GAIN - phi) * Math.min(1, dt / CARD_LAG)
      } else {
        // gravity + damping, plus a breath of idle motion so it never looks dead
        idle += dt
        const breathe = Math.sin(idle * 1.05) * 0.012
        const accel = -OMEGA * OMEGA * (Math.sin(theta) - breathe) - 2 * ZETA * OMEGA * omega
        omega += accel * dt
        theta += omega * dt
        phi += (theta * CARD_GAIN - phi) * Math.min(1, dt / CARD_LAG)
      }

      arm.style.transform = `rotate(${(theta * 180) / Math.PI}deg)`
      card.style.transform = `rotate(${((phi - theta) * 180) / Math.PI}deg)`
      raf = requestAnimationFrame(frame)
    }

    card.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      card.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
    }
  }, [])

  return (
    <div className="lanyard relative w-full" style={{ aspectRatio: '100 / 217' }}>
      <div ref={armRef} className="absolute inset-x-0 top-0 origin-top will-change-transform">
        {/* lanyard strap */}
        <div className="relative mx-auto h-[56cqw] w-[15cqw] bg-[#15151a] shadow-[0_1px_0_rgba(255,255,255,0.08)_inset]">
          <span className="absolute inset-y-0 left-0 w-[1.1cqw] bg-[#e8622f]" />
          <span className="absolute inset-y-0 right-0 w-[1.1cqw] bg-[#e8622f]" />
          <span className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <span className="whitespace-nowrap font-round text-[3.1cqw] font-semibold leading-none tracking-[0.01em] text-white/95 [writing-mode:vertical-rl]">
              {STRAP_TEXT}
            </span>
          </span>
        </div>

        {/* metal clip */}
        <div className="relative mx-auto h-[7.6cqw] w-[17.4cqw] rounded-[1.6cqw] bg-[linear-gradient(180deg,#e8e8ea_0%,#a9abb0_38%,#8d8f95_62%,#d2d3d6_100%)] shadow-[0_2px_4px_rgba(0,0,0,0.45)]">
          <span className="absolute inset-x-[1.6cqw] top-[1.5cqw] h-[3.1cqw] rounded-[0.8cqw] bg-[linear-gradient(180deg,#6f7176,#9a9ca1)]" />
        </div>

        {/* ring through the slot */}
        <div className="relative z-30 mx-auto -mt-[1.8cqw] h-[7cqw] w-[6.4cqw] rounded-full border-[0.95cqw] border-[#bfc0c4] shadow-[0_1px_2px_rgba(0,0,0,0.35)]" />

        {/* the card */}
        <div
          ref={cardRef}
          className="lanyard-card relative z-20 mt-[-2.2cqw] w-full origin-top cursor-grab select-none rounded-[4.6cqw] bg-white text-[#141416] shadow-[0_36px_60px_-28px_rgba(0,0,0,0.75),0_6px_14px_-6px_rgba(0,0,0,0.45)]"
          style={{ aspectRatio: '100 / 151.4' }}
          aria-label={alt}
          role="img"
        >
          {/* punch slot */}
          <div className="absolute left-[40.5%] top-[4.2%] h-[4.2%] w-[19%] rounded-full bg-[#0f0f11]" />

          {/* top row */}
          <div className="absolute left-[13.3%] top-[7%] flex h-[3.6%] w-[24.4%] items-center justify-center bg-[#e8622f]">
            <span className="font-poster text-[2.7cqw] leading-none tracking-[0.06em] text-white">
              FULLSTACK
            </span>
          </div>
          <span className="absolute left-[37.7%] top-[10.4%] h-[0.32cqw] w-[8.3%] bg-[#c8c5c0]" />
          <span className="absolute left-[46%] top-[7.6%] h-[2.8%] w-[0.32cqw] bg-[#c8c5c0]" />

          <div className="absolute left-[61%] top-[6.9%] flex h-[2.9%] w-[12.2%] items-center justify-center rounded-full bg-[#2f9e63]">
            <span className="font-poster text-[2.1cqw] leading-none tracking-[0.06em] text-white">ENAA</span>
          </div>
          <div className="absolute left-[61%] top-[10.2%] flex h-[1.7%] w-[12.2%] items-center justify-center bg-[#e23b2e]">
            <span className="font-round text-[1.25cqw] font-semibold uppercase leading-none tracking-[0.08em] text-white">
              Full-stack
            </span>
          </div>

          <div className="absolute left-[75.2%] top-[6.9%] leading-none">
            <span className="block font-poster text-[2.25cqw] leading-none tracking-[0.035em] text-[#1b1b1e]">
              ENAA BENI MELLAL
            </span>
            <span className="mt-[0.8cqw] block h-[0.3cqw] w-[13cqw] bg-[#e8622f]" />
            <span className="mt-[0.5cqw] block font-round text-[1.15cqw] font-semibold uppercase tracking-[0.08em] text-[#b8451f]">
              Programme 2026
            </span>
          </div>

          {/* title frame with registration dots */}
          <div className="absolute left-[6.5%] top-[10.8%] h-[14.2%] w-[86.5%] border border-[#c8c5c0]">
            {[
              ['-2.2%', '-1.4%'],
              ['46%', '-1.4%'],
              ['98.8%', '-1.4%'],
              ['-2.2%', '98.6%'],
              ['46%', '98.6%'],
              ['98.8%', '98.6%'],
            ].map(([left, top]) => (
              <span
                key={left + top}
                className="absolute h-[1.5cqw] w-[1.5cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e8622f]"
                style={{ left, top }}
              />
            ))}
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="font-condensed text-[15.6cqw] font-bold leading-[0.94] tracking-[0.055em] text-[#17171a]">
                DEVELOPER
              </span>
            </span>
          </div>

          {/* year sticker */}
          <div className="absolute left-[25.5%] top-[16.8%] flex h-[4.2%] w-[12.6%] -rotate-[9deg] items-stretch overflow-hidden rounded-[0.4cqw] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
            <span className="flex flex-1 items-center justify-center font-poster text-[2.3cqw] leading-none tracking-[0.04em] text-[#17171a]">
              2026
            </span>
            <span className="w-[3.4cqw] bg-[repeating-linear-gradient(115deg,#e8622f_0_1.1cqw,#f7f3ee_1.1cqw_2.2cqw)]" />
          </div>

          {/* photo panel + cut-out portrait */}
          <div className="absolute left-[10.5%] top-[28.6%] h-[50.2%] w-[49.6%] overflow-hidden border border-[#141416]/50 bg-[linear-gradient(160deg,#f0ede7_0%,#e4e0d8_45%,#d3cec4_100%)]" />
          <img
            src={cutoutSrc}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-[6%] top-[14.5%] w-[77%] drop-shadow-[0_10px_20px_rgba(20,20,22,0.32)]"
            style={{ clipPath: 'none' }}
          />

          {/* vertical specialties */}
          <span className="absolute right-[13.2%] top-[29%] font-poster text-[3.4cqw] leading-none tracking-[0.05em] [writing-mode:vertical-rl]">
            WEB · LARAVEL · REACT
          </span>
          <span className="absolute right-[8.6%] top-[28%] h-[51%] w-[0.3cqw] bg-[#c8c5c0]" />
          <span className="absolute right-[8.6%] top-[27.2%] h-[1.5cqw] w-[1.5cqw] -translate-x-1/2 rounded-full bg-[#e8622f]" />
          <span className="absolute right-[8.6%] top-[79.2%] h-[1.5cqw] w-[1.5cqw] -translate-x-1/2 rounded-full bg-[#e8622f]" />

          {/* name strip */}
          <div className="absolute left-[14%] top-[65.6%] flex h-[5.4%] w-[52%] -rotate-[2.2deg] items-center gap-[1.4cqw] border border-[#141416]/70 bg-white px-[1.2cqw] shadow-[0_2px_6px_rgba(0,0,0,0.18)]">
            <span className="h-full w-[1.3cqw] bg-[#e8622f]" />
            <span className="font-poster text-[3.15cqw] leading-none tracking-[0.045em]">ABDERRAHIM AKARCHACH</span>
          </div>

          {/* footer bar */}
          <div className="absolute left-[2%] top-[82.8%] h-[14.4%] w-[95.6%] bg-[#24272e]">
            <span className="absolute inset-x-0 -top-[0.55%] h-[0.55%] bg-[#e8622f]" />
            <span className="absolute left-[4%] top-1/2 -translate-y-1/2 font-poster text-[7.2cqw] leading-none tracking-[0.02em] text-white">
              PORTFOLIO
            </span>
            <span className="absolute left-[43.5%] top-1/2 flex h-[4.2cqw] w-[9.4cqw] -translate-y-1/2 items-center justify-center rounded-full border border-[#e8622f]">
              <span
                className="h-[2.1cqw] w-[6.6cqw]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg,#e8622f 0 0.32cqw,transparent 0.32cqw 0.74cqw)',
                }}
              />
            </span>
            <span className="absolute left-[58%] top-1/2 -translate-y-1/2 font-round text-[2.05cqw] font-medium leading-[1.3] text-white">
              Speed. Precision.
              <br />
              Don&rsquo;t repeat yourself
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
