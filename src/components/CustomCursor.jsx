import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!cursor || !finePointer || reduceMotion) return undefined

    const onMove = (event) => {
      cursor.style.transform = `translate3d(${event.clientX - 18}px, ${event.clientY - 18}px, 0)`
      cursor.classList.add('active')
    }
    const onLeave = () => cursor.classList.remove('active')

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return <div ref={cursorRef} className="cursor-probe" aria-hidden="true" />
}
