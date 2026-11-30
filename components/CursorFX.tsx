'use client'

import { useState, useEffect } from 'react'

export default function CursorFX() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('a, button, input, textarea, .card')) setHovering(true)
    }
    const onOut = (e: MouseEvent) => {
      const t = e.target as HTMLElement
      if (t.closest('a, button, input, textarea, .card')) setHovering(false)
    }
    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [])

  const visible = pos.x !== 0
  return (
    <>
      <div className={`cursor ${hovering ? 'hovering' : ''}`} style={{ left: pos.x, top: pos.y, opacity: visible ? 1 : 0 }} />
      <div className="cursor-glow" style={{ left: pos.x, top: pos.y, opacity: visible ? 1 : 0 }} />
    </>
  )
}
