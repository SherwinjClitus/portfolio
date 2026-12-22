import { describe, expect, it } from 'vitest'
import { fold, polygonArea } from './geometry.js'

const W = 1000
const H = 700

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
})
