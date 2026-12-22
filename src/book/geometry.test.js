import { describe, expect, it } from 'vitest'
import { constrainCursor, fold, polygonArea, snapAnchor } from './geometry.js'

const W = 1000
const H = 700

function isInside(point, polygon) {
  let inside = false
  for (let index = 0, previous = polygon.length - 1; index < polygon.length; previous = index, index += 1) {
    const a = polygon[index]
    const b = polygon[previous]
    const crosses = (a.y > point.y) !== (b.y > point.y) && point.x < (b.x - a.x) * (point.y - a.y) / (b.y - a.y) + a.x
    if (crosses) inside = !inside
  }
  return inside
}

describe('book fold geometry', () => {
  it('keeps the whole page flat when cursor and anchor match', () => {
    const result = fold({ side: 'right', anchor: { x: W, y: H / 2 }, cursor: { x: W, y: H / 2 }, W, H })
    expect(polygonArea(result.flatPolygon)).toBe((W / 2) * H)
    expect(result.flapPolygon).toEqual([])
  })

  it('places a straight middle-edge fold halfway across the spread', () => {
    const result = fold({ side: 'right', anchor: { x: W, y: H / 2 }, cursor: { x: 0, y: H / 2 }, W, H })
    expect(result.foldLine).toHaveLength(2)
    expect(result.foldLine[0].x).toBeCloseTo(W / 2)
    expect(result.foldLine[1].x).toBeCloseTo(W / 2)
    expect(result.foldLine.map((point) => point.y).sort((a, b) => a - b)).toEqual([0, H])
    expect(polygonArea(result.flatPolygon)).toBeCloseTo(0)
    expect(polygonArea(result.flapPolygon)).toBeCloseTo((W / 2) * H)
    expect(result.visibleFlapPolygon.every((point) => point.x >= -1e-6 && point.x <= W + 1e-6 && point.y >= -1e-6 && point.y <= H + 1e-6)).toBe(true)
  })

  it('keeps flat and flap areas equal to the turning page for random cursor points', () => {
    let seed = 4187
    const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 }
    for (let index = 0; index < 50; index += 1) {
      const result = fold({
        side: 'right',
        anchor: { x: W, y: random() * H },
        cursor: { x: random() * W * 0.9, y: random() * H },
        W,
        H,
      })
      const all = [...result.flatPolygon, ...result.flapPolygon]
      expect(all.every((point) => point.x >= W / 2 - 1e-6 && point.x <= W + 1e-6 && point.y >= -1e-6 && point.y <= H + 1e-6)).toBe(true)
      expect(result.visibleFlapPolygon.every((point) => point.x >= -1e-6 && point.x <= W + 1e-6 && point.y >= -1e-6 && point.y <= H + 1e-6)).toBe(true)
      expect(polygonArea(result.flatPolygon) + polygonArea(result.flapPolygon)).toBeCloseTo((W / 2) * H, 5)
    }
  })

  it('keeps three points along the right spine inside the flat page for 500 constrained drags', () => {
    let seed = 84721
    const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646 }
    const spineX = W / 2
    for (let index = 0; index < 500; index += 1) {
      const anchor = snapAnchor({ side: 'right', point: { x: W / 2 + random() * W / 2, y: random() * H }, W, H })
      const cursor = { x: random() * W, y: random() * H }
      const constrained = constrainCursor({ side: 'right', anchor, cursor, W, H })
      const result = fold({ side: 'right', anchor, cursor: constrained, W, H })
      for (const y of [1, H / 2, H - 1]) expect(isInside({ x: spineX + 0.5, y }, result.flatPolygon)).toBe(true)
    }
  })

  it('is idempotent for constrained cursor positions', () => {
    let seed = 293
    const random = () => { seed = (seed * 48271) % 2147483647; return (seed - 1) / 2147483646 }
    for (let index = 0; index < 120; index += 1) {
      const side = index % 2 ? 'right' : 'left'
      const pagePoint = side === 'right' ? { x: W / 2 + random() * W / 2, y: random() * H } : { x: random() * W / 2, y: random() * H }
      const anchor = snapAnchor({ side, point: pagePoint, W, H })
      const cursor = { x: random() * W, y: random() * H }
      const once = constrainCursor({ side, anchor, cursor, W, H })
      const twice = constrainCursor({ side, anchor, cursor: once, W, H })
      expect(twice.x).toBeCloseTo(once.x, 7)
      expect(twice.y).toBeCloseTo(once.y, 7)
    }
  })

  it('does not move the straight finish target', () => {
    const anchor = { x: W, y: 321 }
    const target = { x: 0, y: anchor.y }
    expect(constrainCursor({ side: 'right', anchor, cursor: target, W, H })).toEqual(target)
  })

  it('allows the mobile full-peel finish points beyond the book edge', () => {
    const rightAnchor = { x: W, y: H / 2 }
    const leftAnchor = { x: 0, y: H / 2 }
    expect(constrainCursor({ side: 'right', anchor: rightAnchor, cursor: { x: -W, y: H / 2 }, W, H, singlePage: true })).toEqual({ x: -W, y: H / 2 })
    expect(constrainCursor({ side: 'left', anchor: leftAnchor, cursor: { x: 2 * W, y: H / 2 }, W, H, singlePage: true })).toEqual({ x: 2 * W, y: H / 2 })
    expect(fold({ side: 'right', anchor: rightAnchor, cursor: { x: -W, y: H / 2 }, W, H, singlePage: true }).foldLine.every((point) => point.x === 0)).toBe(true)
    expect(fold({ side: 'left', anchor: leftAnchor, cursor: { x: 2 * W, y: H / 2 }, W, H, singlePage: true }).foldLine.every((point) => point.x === W)).toBe(true)
  })
})
