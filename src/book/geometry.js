const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

const rectPolygon = (left, top, right, bottom) => [
  { x: left, y: top },
  { x: right, y: top },
  { x: right, y: bottom },
  { x: left, y: bottom },
]

function polygonArea(points) {
  if (points.length < 3) return 0
  return Math.abs(points.reduce((sum, point, index) => {
    const next = points[(index + 1) % points.length]
    return sum + point.x * next.y - next.x * point.y
  }, 0)) / 2
}

function clipHalfPlane(points, valueAt, keepPositive) {
  const result = []
  const inside = (point) => keepPositive ? valueAt(point) >= -1e-7 : valueAt(point) <= 1e-7
  for (let index = 0; index < points.length; index += 1) {
    const start = points[index]
    const end = points[(index + 1) % points.length]
    const startInside = inside(start)
    const endInside = inside(end)
    if (startInside) result.push(start)
    if (startInside !== endInside) {
      const startValue = valueAt(start)
      const endValue = valueAt(end)
      const t = startValue / (startValue - endValue)
      result.push({ x: start.x + (end.x - start.x) * t, y: start.y + (end.y - start.y) * t })
    }
  }
  return result
}

function clipToBook(points, width, height) {
  let clipped = points
  const edges = [
    { inside: (point) => point.x >= 0, intersect: (a, b) => ({ x: 0, y: a.y + (b.y - a.y) * (0 - a.x) / (b.x - a.x) }) },
    { inside: (point) => point.x <= width, intersect: (a, b) => ({ x: width, y: a.y + (b.y - a.y) * (width - a.x) / (b.x - a.x) }) },
    { inside: (point) => point.y >= 0, intersect: (a, b) => ({ x: a.x + (b.x - a.x) * (0 - a.y) / (b.y - a.y), y: 0 }) },
    { inside: (point) => point.y <= height, intersect: (a, b) => ({ x: a.x + (b.x - a.x) * (height - a.y) / (b.y - a.y), y: height }) },
  ]
  for (const edge of edges) {
    const output = []
    for (let index = 0; index < clipped.length; index += 1) {
      const start = clipped[index]
      const end = clipped[(index + 1) % clipped.length]
      const startInside = edge.inside(start)
      const endInside = edge.inside(end)
      if (startInside) output.push(start)
      if (startInside !== endInside) output.push(edge.intersect(start, end))
    }
    clipped = output
    if (!clipped.length) break
  }
  return clipped
}

function lineIntersections(left, top, right, bottom, a, b, c) {
  const points = []
  const add = (x, y) => {
    if (x < left - 1e-7 || x > right + 1e-7 || y < top - 1e-7 || y > bottom + 1e-7) return
    if (!points.some((point) => Math.hypot(point.x - x, point.y - y) < 1e-5)) points.push({ x: clamp(x, left, right), y: clamp(y, top, bottom) })
  }
  if (Math.abs(b) > 1e-9) { add(left, -(a * left + c) / b); add(right, -(a * right + c) / b) }
  if (Math.abs(a) > 1e-9) { add(-(b * top + c) / a, top); add(-(b * bottom + c) / a, bottom) }
  return points.slice(0, 2)
}

export function snapAnchor({ side, point, W, H, singlePage = false }) {
  const pageLeft = singlePage ? 0 : side === 'right' ? W / 2 : 0
  const pageRight = singlePage ? W : side === 'right' ? W : W / 2
  const x = clamp(point.x, pageLeft, pageRight)
  const y = clamp(point.y, 0, H)
  const distanceToOuter = side === 'right' ? pageRight - x : x - pageLeft
  const distanceToTop = y
  const distanceToBottom = H - y
  if (distanceToTop < distanceToOuter && distanceToTop <= distanceToBottom) return { x, y: 0 }
  if (distanceToBottom < distanceToOuter) return { x, y: H }
  return { x: side === 'right' ? pageRight : pageLeft, y }
}

export function constrainCursor({ side, anchor, cursor, W, H, singlePage = false }) {
  const spineX = singlePage ? (side === 'right' ? 0 : W) : W / 2
  const safeAnchor = { x: clamp(anchor.x, 0, W), y: clamp(anchor.y, 0, H) }
  const safeCursor = { x: cursor.x, y: clamp(cursor.y, 0, H) }
  const terminalPeel = singlePage && (side === 'right' ? safeCursor.x < 0 : safeCursor.x > W)
  if (terminalPeel) return { x: clamp(safeCursor.x, -W, 2 * W), y: safeCursor.y }
  const straightFinish = !singlePage && safeCursor.y === safeAnchor.y && (side === 'right' ? safeCursor.x === 0 : safeCursor.x === W)
  if (straightFinish) return { x: safeCursor.x, y: safeCursor.y }

  let point = { x: clamp(safeCursor.x, 0, W), y: safeCursor.y }
  if (point.x === safeAnchor.x && point.y === safeAnchor.y) return point
  const spinePoints = [{ x: spineX, y: 0 }, { x: spineX, y: H }, { x: spineX, y: safeAnchor.y }]
  // Keep a half-pixel inside the page as well, so rasterized spine pixels never split.
  const insideX = spineX + (side === 'right' ? 1 : -1) * 0.5
  const safetyPoints = [1, H / 2, H - 1].map((y) => ({ x: insideX, y }))
  const constraintPoints = [...spinePoints, ...safetyPoints]
  for (let pass = 0; pass < 4; pass += 1) {
    for (const spine of constraintPoints) {
      const radius = Math.hypot(safeAnchor.x - spine.x, safeAnchor.y - spine.y)
      const dx = point.x - spine.x
      const dy = point.y - spine.y
      const distance = Math.hypot(dx, dy)
      if (distance > radius && distance > 0) {
        const scale = (radius * 0.999) / distance
        point = { x: spine.x + dx * scale, y: spine.y + dy * scale }
        point.x = clamp(point.x, 0, W)
        point.y = clamp(point.y, 0, H)
      }
    }
  }
  return point
}

export function fold({ side, anchor, cursor, W, H, singlePage = false }) {
  const pageLeft = singlePage ? 0 : side === 'right' ? W / 2 : 0
  const pageRight = singlePage ? W : side === 'right' ? W : W / 2
  const width = Math.max(1, pageRight - pageLeft)
  const height = Math.max(1, H)
  const bounds = { left: pageLeft, top: 0, right: pageRight, bottom: height }
  const page = rectPolygon(bounds.left, bounds.top, bounds.right, bounds.bottom)
  const isTerminalPeel = singlePage && (side === 'right' ? cursor.x < 0 : cursor.x > W)
  const safeCursor = { x: isTerminalPeel ? clamp(cursor.x, -W, 2 * W) : clamp(cursor.x, 0, W), y: clamp(cursor.y, 0, height) }
  let safeAnchor = { x: clamp(anchor.x, pageLeft, pageRight), y: clamp(anchor.y, 0, height) }
  if (Math.hypot(safeCursor.x - safeAnchor.x, safeCursor.y - safeAnchor.y) < 1e-5) {
    return {
      flatPolygon: page,
      flapPolygon: [],
      visibleFlapPolygon: [],
      flapSourcePolygon: [],
      flapTransform: 'matrix(1, 0, 0, 1, 0, 0)',
      foldAngle: 0,
      foldLine: [],
      shadowFlat: 'none',
      shadowFlap: 'none',
      bounds,
    }
  }
  if (Math.abs(safeCursor.x - safeAnchor.x) < 1) safeAnchor = { ...safeAnchor, x: safeCursor.x + (side === 'right' ? 1 : -1) }

  const dx = safeCursor.x - safeAnchor.x
  const dy = safeCursor.y - safeAnchor.y
  // The perpendicular bisector of anchor -> cursor is A*x + B*y + C = 0.
  const A = dx
  const B = dy
  const middleX = (safeAnchor.x + safeCursor.x) / 2
  const middleY = (safeAnchor.y + safeCursor.y) / 2
  const C = -(A * middleX + B * middleY)
  const evaluate = (point) => A * point.x + B * point.y + C
  const spinePoint = { x: side === 'right' ? pageLeft - 1 : pageRight + 1, y: height / 2 }
  const spineSign = Math.sign(evaluate(spinePoint)) || (side === 'right' ? -1 : 1)
  const flatPolygon = clipHalfPlane(page, evaluate, spineSign > 0)
  const flapSourcePolygon = clipHalfPlane(page, evaluate, spineSign < 0)
  const foldLine = lineIntersections(bounds.left, 0, bounds.right, height, A, B, C)
  const lineAngle = Math.atan2(-A, B)
  const cos2 = Math.cos(2 * lineAngle)
  const sin2 = Math.sin(2 * lineAngle)
  const tx = middleX - cos2 * middleX - sin2 * middleY
  const ty = middleY - sin2 * middleX + cos2 * middleY
  const visibleFlapPolygon = clipToBook(flapSourcePolygon.map((point) => ({
    x: cos2 * point.x + sin2 * point.y + tx,
    y: sin2 * point.x - cos2 * point.y + ty,
  })), W, height)
  const foldAngle = lineAngle * 180 / Math.PI
  const gradientAngle = foldAngle + 90

  return {
    flatPolygon,
    flapPolygon: flapSourcePolygon,
    flapSourcePolygon,
    visibleFlapPolygon,
    flapTransform: `matrix(${cos2}, ${sin2}, ${sin2}, ${-cos2}, ${tx}, ${ty})`,
    foldAngle,
    foldLine,
    shadowFlat: `linear-gradient(${gradientAngle}deg, rgba(20, 14, 9, .34), transparent 34%)`,
    shadowFlap: `linear-gradient(${gradientAngle}deg, rgba(20, 14, 9, .36), transparent 48%)`,
    bounds,
    pageWidth: width,
  }
}

export { polygonArea }
