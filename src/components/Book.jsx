import { useCallback, useEffect, useRef, useState } from 'react'
import { animated, to, useSpring } from '@react-spring/web'
import { useDrag } from '@use-gesture/react'
import { useReducedMotion } from 'framer-motion'
import './Book.css'

const pages = [
  { hash: '', label: 'COVER' },
  { hash: 'info', label: 'INFO' },
  { hash: 'projects', label: 'PROJECTS' },
  { hash: 'smart-school-connect', label: 'CASE 001' },
  { hash: 'mailflow', label: 'CASE 002' },
  { hash: 'proof', label: 'PROOF' },
  { hash: 'contact', label: 'CONTACT' },
]

const fullPageClip = 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

function pagePairStart(page) {
  return page === 0 ? 0 : page % 2 === 0 ? page - 1 : page
}

function pageFoldGeometry(width, height, side, pointer, startY) {
  const outerX = side === 'right' ? width : 0
  const p1 = { x: outerX, y: startY }
  const p2 = { x: clamp(pointer.x, 0, width), y: clamp(pointer.y, 0, height) }
  const dx = p2.x - p1.x
  const dy = p2.y - p1.y
  if (Math.hypot(dx, dy) < 2) return { innerClip: fullPageClip, outerClip: fullPageClip, axis: 0, originX: side === 'right' ? 0 : width, originY: height / 2 }

  const mx = (p1.x + p2.x) / 2
  const my = (p1.y + p2.y) / 2
  const valueAt = (x, y) => dx * (x - mx) + dy * (y - my)
  const spineX = side === 'right' ? 0 : width
  const spineSign = Math.sign(valueAt(spineX, height / 2)) || 1
  const corners = [{ x: 0, y: 0 }, { x: width, y: 0 }, { x: width, y: height }, { x: 0, y: height }]
  const intersections = []
  const add = (x, y) => {
    if (x >= -0.1 && x <= width + 0.1 && y >= -0.1 && y <= height + 0.1 && !intersections.some((point) => Math.hypot(point.x - x, point.y - y) < 1)) intersections.push({ x: clamp(x, 0, width), y: clamp(y, 0, height) })
  }
  if (Math.abs(dx) > 0.001) { add(mx - dy * (0 - my) / dx, 0); add(mx - dy * (height - my) / dx, height) }
  if (Math.abs(dy) > 0.001) { add(0, my - dx * (0 - mx) / dy); add(width, my - dx * (width - mx) / dy) }
  const polygonForSide = (sign) => {
    const points = corners.filter((point) => valueAt(point.x, point.y) * sign >= 0)
    points.push(...intersections)
    if (points.length < 3) return fullPageClip
    const center = points.reduce((sum, point) => ({ x: sum.x + point.x / points.length, y: sum.y + point.y / points.length }), { x: 0, y: 0 })
    points.sort((a, b) => Math.atan2(a.y - center.y, a.x - center.x) - Math.atan2(b.y - center.y, b.x - center.x))
    return `polygon(${points.map((point) => `${(point.x / width) * 100}% ${(point.y / height) * 100}%`).join(', ')})`
  }
  const middleX = (p1.x + p2.x) / 2
  const middleY = (p1.y + p2.y) / 2
  return { innerClip: polygonForSide(spineSign), outerClip: polygonForSide(-spineSign), axis: Math.atan2(dx, -dy) * (180 / Math.PI), originX: middleX, originY: middleY }
}

function pageFromHash() {
  const hash = window.location.hash.slice(1)
  return Math.max(0, pages.findIndex((page) => page.hash === hash))
}

function PaperPage({ label, cover = false, onOpen, style, className = '' }) {
  if (cover) return <section className="case-book__cover" aria-label="Closed case file cover">
    <span className="case-book__cover-kicker">SUBJECT FILE</span>
    <div className="case-book__cover-stamp">CASE FILE 001<br /><strong>THE BUILDER</strong></div>
    <span className="case-book__cover-note">S. J. CLITUS / CHENNAI</span>
    <span className="case-book__ring" aria-hidden="true" />
    <span className="case-book__cover-tape" aria-hidden="true" />
    <button className="case-book__open" onClick={onOpen}>OPEN FILE</button>
  </section>

  return <section className={`case-book__page ${className}`} style={style} aria-label={`${label} blank page`}>
    <div className="case-book__paper-lines" aria-hidden="true" />
    <span className="case-book__page-mark">SUBJECT FILE / 001</span>
    <span className="case-book__blank-index">{String(pages.findIndex((page) => page.label === label)).padStart(2, '0')}</span>
  </section>
}

function Spread({ activePage, desktopSpread, onOpen }) {
  const isCover = activePage === 0
  const firstPage = isCover ? 1 : (activePage % 2 === 0 ? activePage - 1 : activePage)
  const secondPage = Math.min(firstPage + 1, pages.length - 1)
  const pageContent = isCover ? [<PaperPage key="cover" cover onOpen={onOpen} />]
    : desktopSpread
      ? [<PaperPage key={pages[firstPage].hash} label={pages[firstPage].label} />, <PaperPage key={pages[secondPage].hash} label={pages[secondPage].label} />]
      : [<PaperPage key={pages[activePage].hash} label={pages[activePage].label} />]
  return <div className="case-book__spread">{pageContent}</div>
}

function TurnUnderlay({ from, direction, desktopSpread, innerClip, opacity }) {
  if (from === 0) return null
  const first = pagePairStart(from)
  const leftLabel = pages[first].label
  const rightLabel = pages[Math.min(first + 1, pages.length - 1)].label
  if (!desktopSpread) return <animated.div className="case-book__piece case-book__piece--mobile" style={{ opacity }}><PaperPage label={pages[from].label} style={{ clipPath: innerClip }} /></animated.div>
  if (direction > 0) return <>
    <animated.div className="case-book__piece case-book__piece--left" style={{ opacity }}><PaperPage label={leftLabel} /></animated.div>
    <animated.div className="case-book__piece case-book__piece--right" style={{ opacity }}><PaperPage label={rightLabel} style={{ clipPath: innerClip }} /></animated.div>
  </>
  return <>
    <animated.div className="case-book__piece case-book__piece--right" style={{ opacity }}><PaperPage label={rightLabel} /></animated.div>
    <animated.div className="case-book__piece case-book__piece--left" style={{ opacity }}><PaperPage label={leftLabel} style={{ clipPath: innerClip }} /></animated.div>
  </>
}

function TurningLeaf({ direction, frontLabel, backLabel, desktopSpread, spring, curlStyle, dragging }) {
  return <>
    <animated.div className={`case-book__leaf ${direction > 0 ? 'case-book__leaf--forward' : 'case-book__leaf--backward'} ${desktopSpread ? '' : 'case-book__leaf--mobile'}`} style={{ transform: to([spring.axis, spring.rotation], (axis, angle) => `rotateZ(${axis}deg) rotateY(${angle}deg) rotateZ(${-axis}deg)`), transformOrigin: to([spring.originX, spring.originY], (x, y) => `${x}px ${y}px`), opacity: spring.opacity }} aria-hidden="true">
      <div className="case-book__leaf-face case-book__leaf-front" style={dragging ? { clipPath: curlStyle.outerClip } : undefined}>{frontLabel === 'COVER' ? <PaperPage cover onOpen={() => {}} /> : <PaperPage label={frontLabel} />}</div>
      <div className="case-book__leaf-face case-book__leaf-back" style={dragging ? { clipPath: curlStyle.outerClip } : undefined}><PaperPage label={backLabel} /></div>
    </animated.div>
  </>
}

function QuickView({ onClose }) {
  return <main className="case-book__quick-view">
    <header><span>SUBJECT FILE / 001</span><button onClick={onClose}>RETURN TO BOOK</button></header>
    {pages.slice(1).map((page) => <section className="case-book__quick-sheet" key={page.hash} aria-label={`${page.label} blank page`}><span>{page.label}</span></section>)}
  </main>
}

export default function Book() {
  const [activePage, setActivePage] = useState(pageFromHash)
  const [quickView, setQuickView] = useState(false)
  const [desktopSpread, setDesktopSpread] = useState(() => window.matchMedia('(min-width: 901px)').matches)
  const [turn, setTurn] = useState(null)
  const [curlStyle, setCurlStyle] = useState({ innerClip: fullPageClip, outerClip: fullPageClip, axis: 0, originX: 0, originY: 0 })
  const reducedMotion = useReducedMotion()
  const bookRef = useRef(null)
  const dragRef = useRef(null)
  const [flipSpring, flipApi] = useSpring(() => ({ rotation: 0, axis: 0, originX: 0, originY: 0, opacity: 1 }))

  useEffect(() => {
    const media = window.matchMedia('(min-width: 901px)')
    const update = () => setDesktopSpread(media.matches)
    media.addEventListener('change', update)
    const updateFromHash = () => setActivePage(pageFromHash())
    window.addEventListener('hashchange', updateFromHash)
    return () => {
      media.removeEventListener('change', update)
      window.removeEventListener('hashchange', updateFromHash)
    }
  }, [])

  useEffect(() => {
    const hash = pages[activePage]?.hash
    const nextUrl = `${window.location.pathname}${window.location.search}${hash ? `#${hash}` : ''}`
    window.history.replaceState(null, '', nextUrl)
  }, [activePage])

  const finishTurn = useCallback((nextPage) => {
    setActivePage(nextPage)
    setTurn(null)
    setCurlStyle({ innerClip: fullPageClip, outerClip: fullPageClip, axis: 0, originX: 0, originY: 0 })
    flipApi.set({ rotation: 0, axis: 0, originX: 0, originY: 0, opacity: 1 })
  }, [flipApi])

  const setPage = useCallback((index) => {
    const next = Math.max(0, Math.min(pages.length - 1, index))
    if (turn || next === activePage) return
    const currentSpread = pagePairStart(activePage)
    const nextSpread = pagePairStart(next)
    if (desktopSpread && currentSpread === nextSpread) {
      setActivePage(next)
      return
    }
    const direction = next > activePage ? 1 : -1
    const bounds = bookRef.current?.getBoundingClientRect()
    const leafWidth = bounds ? (desktopSpread ? bounds.width / 2 : bounds.width) : 0
    setCurlStyle({ innerClip: fullPageClip, outerClip: fullPageClip, axis: 0, originX: direction > 0 ? 0 : leafWidth, originY: bounds ? bounds.height / 2 : 0 })
    setTurn({ from: activePage, to: next, direction, dragging: false })
    flipApi.set({ rotation: 0, axis: 0, originX: direction > 0 ? 0 : leafWidth, originY: bounds ? bounds.height / 2 : 0, opacity: 1 })
    flipApi.start({ rotation: reducedMotion ? 0 : direction > 0 ? -180 : 180, axis: 0, originX: direction > 0 ? 0 : leafWidth, originY: bounds ? bounds.height / 2 : 0, opacity: reducedMotion ? 0 : 1, immediate: false, config: reducedMotion ? { duration: 160 } : { mass: 0.82, tension: 145, friction: 22 }, onRest: (result) => { if (result.finished) finishTurn(next) } })
  }, [activePage, desktopSpread, finishTurn, flipApi, reducedMotion, turn])

  const move = useCallback((amount) => {
    const step = desktopSpread ? 2 : 1
    if (turn) return
    if (activePage === 0 && amount > 0) return setPage(1)
    if (activePage === 0) return
    if (desktopSpread && amount < 0 && activePage <= 2) return setPage(0)
    const first = activePage % 2 === 0 ? activePage - 1 : activePage
    const next = Math.max(1, Math.min(5, first + amount * step))
    setPage(next)
  }, [activePage, desktopSpread, setPage, turn])

  const bindDrag = useDrag(({ first, last, down, movement: [moveX], velocity: [velocityX], xy: [x, y], initial: [startClientX, startClientY] }) => {
    if (reducedMotion) return
    const book = bookRef.current
    if (!book) return
    const rect = book.getBoundingClientRect()
    if (first) {
      if (turn) return
      const direction = startClientX >= rect.left + rect.width / 2 ? 1 : -1
      if (activePage === 0 && direction < 0) return
      const edgeZone = desktopSpread ? 0.68 : 0.72
      if (direction > 0 && startClientX < rect.left + rect.width * edgeZone) return
      if (direction < 0 && startClientX > rect.left + rect.width * (1 - edgeZone)) return
      const pair = pagePairStart(activePage)
      let target
      if (activePage === 0) target = 1
      else if (desktopSpread && direction < 0 && pair <= 1) target = 0
      else target = desktopSpread ? clamp(pair + direction * 2, 1, 5) : clamp(activePage + direction, 0, 6)
      if (target === activePage || (desktopSpread && pagePairStart(target) === pair)) return
      const leafWidth = desktopSpread ? rect.width / 2 : rect.width
      const pageLeft = desktopSpread && direction > 0 ? rect.width / 2 : 0
      dragRef.current = { from: activePage, to: target, direction, rect, leafWidth, pageLeft }
      setTurn({ from: activePage, to: target, direction, dragging: true })
    }

    const drag = dragRef.current
    if (!drag) return
    const validDirection = drag.direction > 0 ? moveX < 0 : moveX > 0
    const localX = x - rect.left - drag.pageLeft
    const localY = y - rect.top
    const startY = clamp(startClientY - rect.top, 0, rect.height)
    const hasFold = validDirection && Math.abs(moveX) >= 4
    const fold = !hasFold
      ? { innerClip: fullPageClip, outerClip: fullPageClip, axis: 0, originX: drag.direction > 0 ? 0 : drag.leafWidth, originY: rect.height / 2 }
      : pageFoldGeometry(drag.leafWidth, rect.height, drag.direction > 0 ? 'right' : 'left', { x: localX, y: localY }, startY)
    drag.fold = fold
    setCurlStyle(fold)
    flipApi.start({ rotation: hasFold ? (drag.direction > 0 ? -180 : 180) : 0, axis: fold.axis, originX: fold.originX, originY: fold.originY, opacity: 1, immediate: down })

    if (last) {
      dragRef.current = null
      const shouldTurn = validDirection && (Math.abs(moveX) > drag.leafWidth * 0.22 || velocityX > 0.55)
      if (shouldTurn) {
        setTurn({ from: drag.from, to: drag.to, direction: drag.direction, dragging: false })
        const fold = drag.fold ?? { axis: 0, originX: drag.direction > 0 ? 0 : drag.leafWidth, originY: rect.height / 2 }
        flipApi.start({ rotation: drag.direction > 0 ? -180 : 180, axis: fold.axis, originX: fold.originX, originY: fold.originY, opacity: 0, immediate: false, config: { mass: 0.82, tension: 145, friction: 22 }, onRest: (result) => { if (result.finished) finishTurn(drag.to) } })
      } else {
        flipApi.start({ rotation: 0, axis: 0, originX: drag.direction > 0 ? 0 : drag.leafWidth, originY: rect.height / 2, opacity: 1, immediate: false, config: { mass: 0.65, tension: 180, friction: 20 }, onRest: (result) => { if (result.finished) { setTurn(null); setCurlStyle({ innerClip: fullPageClip, outerClip: fullPageClip, axis: 0, originX: drag.direction > 0 ? 0 : drag.leafWidth, originY: rect.height / 2 }) } } })
      }
    }
  }, { filterTaps: true, threshold: 6 })

  useEffect(() => {
    function onKeyDown(event) {
      if (quickView || event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [move, quickView])

  if (quickView) return <QuickView onClose={() => setQuickView(false)} />

  return <main className="case-book">
    <div className="case-book__desk">
      <div className="case-book__book-wrap">
        <div ref={bookRef} {...bindDrag()} className={`case-book__book ${desktopSpread ? 'case-book__book--spread' : 'case-book__book--single'}`}>
          <div className="case-book__spine" aria-hidden="true" />
          <Spread activePage={turn?.to ?? activePage} desktopSpread={desktopSpread} onOpen={() => setPage(1)} />
          {turn && <TurnUnderlay from={turn.from} direction={turn.direction} desktopSpread={desktopSpread} innerClip={curlStyle.innerClip} opacity={flipSpring.opacity} />}
          {turn && <TurningLeaf
            key={`${turn.from}-${turn.to}`}
            direction={turn.direction}
            frontLabel={turn.from === 0 ? 'COVER' : desktopSpread ? pages[turn.direction > 0 ? (turn.from % 2 === 0 ? turn.from : turn.from + 1) : (turn.from % 2 === 0 ? turn.from - 1 : turn.from)].label : pages[turn.from].label}
            backLabel={turn.to === 0 ? 'COVER' : desktopSpread ? pages[turn.direction > 0 ? (turn.to % 2 === 0 ? turn.to - 1 : turn.to) : (turn.to % 2 === 0 ? turn.to : turn.to + 1)].label : pages[turn.to].label}
            desktopSpread={desktopSpread}
            spring={flipSpring}
            curlStyle={curlStyle}
            dragging={turn.dragging}
          />}
        </div>
      </div>
      <div className="case-book__controls">
        <button onClick={() => move(-1)} disabled={activePage === 0}>← PREV</button>
        <span>{activePage === 0 ? 'CLOSED FILE' : `PAGE ${String(activePage).padStart(2, '0')} / 06`}</span>
        <button onClick={() => move(1)} disabled={desktopSpread ? activePage >= 5 : activePage >= 6}>{activePage === 0 ? 'OPEN FILE →' : 'NEXT →'}</button>
      </div>
      <button className="case-book__quick-button" onClick={() => setQuickView(true)}>QUICK VIEW</button>
      <p className="case-book__hint">DRAG A PAGE CORNER TO TURN</p>
    </div>
  </main>
}
