import { useEffect, useRef } from 'react'
import { constrainCursor, fold, snapAnchor } from './geometry.js'
import './GeometryDebug.css'

const polygon = (points) => points.length ? `polygon(${points.map(({ x, y }) => `${x}px ${y}px`).join(', ')})` : 'polygon(0 0, 0 0, 0 0)'

export default function GeometryDebug() {
  const rectRef = useRef(null)
  const flatRef = useRef(null)
  const flapRef = useRef(null)
  const lineRef = useRef(null)
  const dragRef = useRef(null)

  useEffect(() => {
    const rect = rectRef.current
    if (!rect) return undefined
    const draw = (cursor) => {
      const { width, height } = rect.getBoundingClientRect()
      const { side, anchor } = dragRef.current
      const constrained = constrainCursor({ side, anchor, cursor, W: width, H: height })
      const result = fold({ side, anchor, cursor: constrained, W: width, H: height })
      flatRef.current.style.clipPath = polygon(result.flatPolygon)
      flapRef.current.style.clipPath = polygon(result.flapSourcePolygon)
      flapRef.current.style.transform = result.flapTransform
      if (result.foldLine.length === 2) {
        const [a, b] = result.foldLine
        lineRef.current.style.display = 'block'
        lineRef.current.style.left = `${a.x}px`
        lineRef.current.style.top = `${a.y}px`
        lineRef.current.style.width = `${Math.hypot(b.x - a.x, b.y - a.y)}px`
        lineRef.current.style.transform = `rotate(${Math.atan2(b.y - a.y, b.x - a.x)}rad)`
      }
      else lineRef.current.style.display = 'none'
    }
    const onDown = (event) => {
      const bounds = rect.getBoundingClientRect()
      const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top }
      const side = point.x >= bounds.width / 2 ? 'right' : 'left'
      dragRef.current = { side, anchor: snapAnchor({ side, point, W: bounds.width, H: bounds.height }) }
      rect.setPointerCapture(event.pointerId)
      draw(point)
    }
    const onMove = (event) => {
      if (!dragRef.current) return
      const bounds = rect.getBoundingClientRect()
      draw({ x: event.clientX - bounds.left, y: event.clientY - bounds.top })
    }
    const onUp = () => { dragRef.current = null }
    rect.addEventListener('pointerdown', onDown)
    rect.addEventListener('pointermove', onMove)
    rect.addEventListener('pointerup', onUp)
    rect.addEventListener('pointercancel', onUp)
    return () => {
      rect.removeEventListener('pointerdown', onDown)
      rect.removeEventListener('pointermove', onMove)
      rect.removeEventListener('pointerup', onUp)
      rect.removeEventListener('pointercancel', onUp)
    }
  }, [])

  return <main className="fold-debug">
    <h1>Page fold geometry</h1>
    <p>Drag from the right page edge. Blue is the flat sheet, amber is the reflected flap.</p>
    <div ref={rectRef} className="fold-debug__book">
      <div className="fold-debug__half fold-debug__half--left" />
      <div className="fold-debug__half fold-debug__half--right" />
      <div ref={flatRef} className="fold-debug__shape fold-debug__shape--flat" />
      <div ref={flapRef} className="fold-debug__shape fold-debug__shape--flap" />
      <i ref={lineRef} className="fold-debug__line" />
      <span className="fold-debug__spine" />
    </div>
  </main>
}
