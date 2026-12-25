import { useEffect, useRef } from 'react'

/*
 * Looping site preview inside a project card.
 *
 * Muted, inline, no controls: the clip only plays while the card is on screen,
 * so four previews on one page cost nothing until the reader reaches them.
 * With prefers-reduced-motion the clip never starts and the poster frame stays.
 */
export default function PreviewVideo({ src, poster, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    let observer = null
    let timer = 0

    const stop = () => el.pause()
    const start = () => {
      const played = el.play()
      if (played && typeof played.catch === 'function') played.catch(() => {})
    }

    // One decision per settle, so a fast flick through the page cannot leave a
    // clip paused after its card has come to rest on screen.
    const schedule = (visible) => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        if (visible) start()
        else stop()
      }, 140)
    }

    if (reduce.matches) {
      stop()
    } else if (typeof IntersectionObserver === 'undefined') {
      start()
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => schedule(entry.isIntersecting))
        },
        { threshold: 0.35, rootMargin: '0px 0px -5% 0px' },
      )
      observer.observe(el)
    }

    const onChange = () => {
      if (reduce.matches) stop()
    }
    if (typeof reduce.addEventListener === 'function') reduce.addEventListener('change', onChange)
    else if (typeof reduce.addListener === 'function') reduce.addListener(onChange)

    return () => {
      clearTimeout(timer)
      if (observer) observer.disconnect()
      if (typeof reduce.removeEventListener === 'function') reduce.removeEventListener('change', onChange)
      else if (typeof reduce.removeListener === 'function') reduce.removeListener(onChange)
    }
  }, [])

  return (
    <video
      ref={ref}
      className={className}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      aria-hidden="true"
      tabIndex={-1}
    />
  )
}
