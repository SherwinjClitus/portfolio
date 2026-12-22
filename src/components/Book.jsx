import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { constrainCursor, fold, snapAnchor } from '../book/geometry.js'
import GeometryDebug from '../book/GeometryDebug.jsx'
import './Book.css'

const pages = [
  { hash: '', label: 'COVER', cover: 'front' },
  { hash: 'info', label: 'INFO' },
  { hash: 'projects', label: 'PROJECTS' },
  { hash: 'smart-school-connect', label: 'CASE 001' },
  { hash: 'mailflow', label: 'CASE 002' },
  { hash: 'proof', label: 'PROOF' },
  { hash: 'contact', label: 'CONTACT' },
  { hash: 'back-cover', label: 'BACK COVER', cover: 'back' },
]

const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
const toCssPolygon = (points) => points.length ? `polygon(${points.map(({ x, y }) => `${x}px ${y}px`).join(', ')})` : 'polygon(0 0, 0 0, 0 0)'

function pageFromHash(singlePage = false) {
  const index = pages.findIndex((page) => page.hash === window.location.hash.slice(1))
  if (index <= 0) return 0
  return singlePage ? index : clamp(Math.ceil(index / 2), 1, 4)
}

function PaperPage({ page, onOpen }) {
  if (!page || page.blank) return <section className="case-book__page case-book__page--blank" aria-hidden="true" />
  if (page.cover === 'front') return <section className="case-book__cover" aria-label="Closed case file cover">
    <span className="case-book__cover-kicker">SUBJECT FILE</span>
    <div className="case-book__cover-stamp">CASE FILE 001<br /><strong>THE BUILDER</strong></div>
    <span className="case-book__cover-note">S. J. CLITUS / CHENNAI</span>
    <span className="case-book__ring" aria-hidden="true" />
    <span className="case-book__cover-tape" aria-hidden="true" />
    <button className="case-book__open" onClick={onOpen}>OPEN FILE</button>
  </section>
  if (page.cover === 'back') return <section className="case-book__cover case-book__cover--back" aria-label="Back cover"><span>SUBJECT FILE / 001</span></section>
  return <section className="case-book__page" aria-label={`${page.label} page`}>
    <div className="case-book__page-decoration">
      <div className="case-book__paper-lines" aria-hidden="true" />
      <span className="case-book__page-mark">SUBJECT FILE / 001</span>
      <span className="case-book__blank-index">{String(pages.indexOf(page)).padStart(2, '0')}</span>
      <span className="case-book__page-label">{page.label}</span>
    </div>
  </section>
}

function pagePair(spread) {
  if (spread <= 0) return [null, pages[0]]
  if (spread >= 4) return [pages[7], null]
  return [pages[spread * 2 - 1], pages[spread * 2]]
}

function PagePosition({ side, children, className = '', style }) {
  return <div className={`case-book__page-position case-book__page-position--${side} ${className}`} style={style}>{children}</div>
}

function StaticSpread({ spread, singlePage, onOpen }) {
  if (singlePage) {
    const page = spread === 0 ? pages[0] : pages[Math.min(spread * 2, 7)]
    return <div className="case-book__static-spread"><PaperPage page={page} onOpen={onOpen} /></div>
  }
  const [left, right] = pagePair(spread)
  return <div className={`case-book__static-spread ${spread === 0 ? 'case-book__static-spread--closed' : ''}`}>
    <PagePosition side="left"><PaperPage page={left} /></PagePosition>
    <PagePosition side="right"><PaperPage page={right} onOpen={onOpen} /></PagePosition>
  </div>
}

function QuickView({ onClose }) {
  return <main className="case-book__quick-view">
    <header><span>SUBJECT FILE / 001</span><button onClick={onClose}>RETURN TO BOOK</button></header>
    {pages.slice(1, -1).map((page) => <section className="case-book__quick-sheet" key={page.hash} aria-label={`${page.label} page`}><span>{page.label}</span></section>)}
  </main>
}

function BookExperience() {
  const [bookState, setBookState] = useState(() => {
    const mobile = window.matchMedia('(max-width: 699px)').matches
    return { spread: pageFromHash(mobile), side: null, anchor: { x: 0, y: 0 }, cursor: { x: 0, y: 0 }, dragging: false }
  })
  const [quickView, setQuickView] = useState(false)
  const [singlePage, setSinglePage] = useState(() => window.matchMedia('(max-width: 699px)').matches)
  const bookRef = useRef(null)
  const flatRef = useRef(null)
  const flapRef = useRef(null)
  const flatShadowRef = useRef(null)
  const underShadowRef = useRef(null)
  const measurementRef = useRef({ width: 0, height: 0 })
  const currentRef = useRef(bookState)
  const rafRef = useRef(0)
  const gestureRef = useRef(null)
  const lastPointRef = useRef({ x: 0, y: 0, time: 0, speed: 0 })

  const updateState = useCallback((next) => {
    currentRef.current = next
    setBookState(next)
  }, [])

  const paintFold = useCallback((cursor) => {
    const active = gestureRef.current
    const size = measurementRef.current
    if (!active || !size.width || !size.height) return
    const constrained = constrainCursor({ side: active.side, anchor: active.anchor, cursor, W: size.width, H: size.height, singlePage })
    currentRef.current = { ...currentRef.current, cursor: constrained }
    const result = fold({ side: active.side, anchor: active.anchor, cursor: constrained, W: size.width, H: size.height, singlePage })
    if (flatRef.current) flatRef.current.style.clipPath = toCssPolygon(result.flatPolygon)
    if (flapRef.current) {
      flapRef.current.style.clipPath = toCssPolygon(result.flapSourcePolygon)
      flapRef.current.style.transform = result.flapTransform
      flapRef.current.style.visibility = 'visible'
    }
    if (flatShadowRef.current) {
      flatShadowRef.current.style.background = result.shadowFlap
      flatShadowRef.current.style.clipPath = toCssPolygon(result.flapSourcePolygon)
    }
    if (underShadowRef.current) {
      underShadowRef.current.style.background = result.shadowFlat
      underShadowRef.current.style.clipPath = toCssPolygon(result.flatPolygon)
    }
  }, [singlePage])

  const stopAnimation = useCallback(() => {
    cancelAnimationFrame(rafRef.current)
    rafRef.current = 0
  }, [])

  const commitTurn = useCallback((direction) => {
    const previous = currentRef.current
    const spread = clamp(previous.spread + direction, 0, singlePage ? 7 : 4)
    gestureRef.current = null
    updateState({ ...previous, spread, side: null, dragging: false })
  }, [singlePage, updateState])

  const animateCursor = useCallback((from, target, direction, reducedMotion = false) => {
    stopAnimation()
    if (reducedMotion) {
      const element = bookRef.current
      if (element) { element.style.transition = 'opacity 75ms linear'; element.style.opacity = '0' }
      window.setTimeout(() => {
        currentRef.current = { ...currentRef.current, cursor: target }
        paintFold(target)
        if (direction) commitTurn(direction)
        else {
          gestureRef.current = null
          updateState({ ...currentRef.current, side: null, dragging: false })
        }
        requestAnimationFrame(() => {
          if (element) { element.style.opacity = '1'; window.setTimeout(() => { element.style.transition = ''; }, 80) }
        })
      }, 75)
      return
    }
    const started = performance.now()
    const duration = 700
    const tick = (now) => {
      const progress = clamp((now - started) / duration, 0, 1)
      const eased = 1 - (1 - progress) ** 3
      const cursor = { x: from.x + (target.x - from.x) * eased, y: from.y + (target.y - from.y) * eased }
      currentRef.current = { ...currentRef.current, cursor }
      paintFold(cursor)
      if (progress < 1) rafRef.current = requestAnimationFrame(tick)
      else {
        rafRef.current = 0
        if (direction) commitTurn(direction)
        else {
          gestureRef.current = null
          const next = { ...currentRef.current, side: null, dragging: false }
          updateState(next)
        }
      }
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [commitTurn, paintFold, stopAnimation, updateState])

  const startAutoTurn = useCallback((direction) => {
    if (gestureRef.current) return
    const size = measurementRef.current
    if (!size.width || !size.height) return
    const state = currentRef.current
    if ((direction < 0 && state.spread === 0) || (direction > 0 && state.spread >= (singlePage ? 7 : 4))) return
    const side = direction > 0 ? 'right' : 'left'
    const anchor = { x: direction > 0 ? size.width : 0, y: size.height * 0.5 }
    const cursor = { x: anchor.x, y: anchor.y }
    gestureRef.current = { side, anchor, initial: cursor }
    updateState({ ...state, side, anchor, cursor, dragging: true })
    requestAnimationFrame(() => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      animateCursor(anchor, { x: singlePage ? (direction > 0 ? -size.width : size.width * 2) : (direction > 0 ? 0 : size.width), y: anchor.y }, direction, reduced)
    })
  }, [animateCursor, singlePage, updateState])

  useLayoutEffect(() => {
    if (bookState.dragging) paintFold(bookState.cursor)
  }, [bookState.dragging, bookState.cursor, paintFold])

  const jumpToSpread = (desktopSpread) => {
    if (gestureRef.current) return
    const target = singlePage ? desktopSpread === 0 ? 0 : desktopSpread === 4 ? 7 : desktopSpread * 2 : desktopSpread
    const distance = target - currentRef.current.spread
    if (!distance) return
    if (Math.abs(distance) === 1) { startAutoTurn(Math.sign(distance)); return }
    const element = bookRef.current
    if (element) {
      element.style.transition = 'opacity 150ms ease'
      element.style.opacity = '.15'
    }
    window.setTimeout(() => {
      gestureRef.current = null
      updateState({ ...currentRef.current, spread: target, side: null, dragging: false })
      if (element) requestAnimationFrame(() => { element.style.opacity = '1' })
    }, 75)
  }

  useEffect(() => {
    const element = bookRef.current
    if (!element) return undefined
    const observer = new ResizeObserver(([entry]) => {
      measurementRef.current = { width: entry.contentRect.width, height: entry.contentRect.height }
      paintFold(currentRef.current.cursor)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [paintFold])

  useEffect(() => {
    const media = window.matchMedia('(max-width: 699px)')
    const onChange = () => {
      const nextSingle = media.matches
      const current = currentRef.current
      if (nextSingle === singlePage) return
      const spread = nextSingle
        ? current.spread === 0 ? 0 : current.spread >= 4 ? 7 : current.spread * 2
        : current.spread === 0 ? 0 : current.spread >= 7 ? 4 : Math.ceil(current.spread / 2)
      gestureRef.current = null
      stopAnimation()
      updateState({ spread, side: null, anchor: current.anchor, cursor: current.cursor, dragging: false })
      setSinglePage(nextSingle)
    }
    media.addEventListener('change', onChange)
    const onHashChange = () => {
      const target = pageFromHash(singlePage)
      const distance = target - currentRef.current.spread
      if (Math.abs(distance) === 1) startAutoTurn(Math.sign(distance))
      else if (distance) { gestureRef.current = null; updateState({ ...currentRef.current, spread: target, side: null, dragging: false }) }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => { media.removeEventListener('change', onChange); window.removeEventListener('hashchange', onHashChange) }
  }, [startAutoTurn, singlePage, stopAnimation, updateState])

  useEffect(() => {
    const spread = currentRef.current.spread
    const activePage = singlePage ? spread : spread === 0 ? 0 : spread >= 4 ? 7 : spread * 2
    const hash = pages[activePage]?.hash ?? ''
    const nextUrl = `${window.location.pathname}${window.location.search}${hash ? `#${hash}` : ''}`
    window.history.replaceState(null, '', nextUrl)
  }, [bookState.spread, singlePage])

  useEffect(() => {
    function onKeyDown(event) {
      if (quickView || event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'ArrowRight') { event.preventDefault(); startAutoTurn(1) }
      if (event.key === 'ArrowLeft') { event.preventDefault(); startAutoTurn(-1) }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [quickView, startAutoTurn])

  useEffect(() => () => stopAnimation(), [stopAnimation])

  const pointerDown = (event) => {
    if (gestureRef.current || event.button > 0 || event.target.closest('a,button,input,textarea,select,[contenteditable="true"]')) return
    const size = measurementRef.current
    if (!size.width || !size.height) return
    const rect = bookRef.current.getBoundingClientRect()
    const x = clamp(event.clientX - rect.left, 0, size.width)
    const y = clamp(event.clientY - rect.top, 0, size.height)
    const side = singlePage ? (x >= size.width / 2 ? 'right' : 'left') : (x >= size.width / 2 ? 'right' : 'left')
    const active = currentRef.current
    const direction = side === 'right' ? 1 : -1
    if ((direction < 0 && active.spread === 0) || (direction > 0 && active.spread >= (singlePage ? 7 : 4))) return
    const pageLeft = singlePage ? 0 : side === 'right' ? size.width / 2 : 0
    const pageRight = singlePage ? size.width : side === 'right' ? size.width : size.width / 2
    const edgeDistance = side === 'right' ? pageRight - x : x - pageLeft
    const edgeGrab = edgeDistance < (pageRight - pageLeft) * 0.14 || y < size.height * 0.12 || y > size.height * 0.88
    if (!edgeGrab) return
    const anchor = snapAnchor({ side, point: { x, y }, W: size.width, H: size.height, singlePage })
    gestureRef.current = { side, anchor, initial: { x, y } }
    lastPointRef.current = { x, y, time: performance.now(), speed: 0 }
    bookRef.current.setPointerCapture(event.pointerId)
    updateState({ ...active, side, anchor, cursor: { x, y }, dragging: true })
    event.preventDefault()
  }

  const pointerMove = (event) => {
    if (!gestureRef.current) return
    const rect = bookRef.current.getBoundingClientRect()
    const cursor = { x: clamp(event.clientX - rect.left, 0, measurementRef.current.width), y: clamp(event.clientY - rect.top, 0, measurementRef.current.height) }
    const now = performance.now()
    const previous = lastPointRef.current
    const elapsed = Math.max(1, now - previous.time)
    const speed = Math.abs(cursor.x - previous.x) / elapsed
    lastPointRef.current = { ...cursor, time: now, speed }
    currentRef.current = { ...currentRef.current, cursor }
    if (!rafRef.current) rafRef.current = requestAnimationFrame(() => { rafRef.current = 0; paintFold(currentRef.current.cursor) })
    event.preventDefault()
  }

  const pointerUp = (event, cancelled = false) => {
    const active = gestureRef.current
    if (!active) return
    if (bookRef.current.hasPointerCapture(event.pointerId)) bookRef.current.releasePointerCapture(event.pointerId)
    const current = currentRef.current
    const direction = active.side === 'right' ? 1 : -1
    const pageWidth = singlePage ? measurementRef.current.width : measurementRef.current.width / 2
    const distance = Math.abs(current.cursor.x - active.anchor.x)
    const movedForward = direction > 0 ? current.cursor.x < active.anchor.x : current.cursor.x > active.anchor.x
    const finish = !cancelled && movedForward && (distance > pageWidth / 6 || lastPointRef.current.speed > 0.55)
    const target = finish ? { x: singlePage ? (direction > 0 ? -measurementRef.current.width : measurementRef.current.width * 2) : (direction > 0 ? 0 : measurementRef.current.width), y: active.anchor.y } : active.anchor
    animateCursor(current.cursor, target, finish ? direction : 0, window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }

  if (quickView) return <QuickView onClose={() => setQuickView(false)} />

  const spread = bookState.spread
  const direction = bookState.side === 'right' ? 1 : -1
  const targetSpread = bookState.dragging ? clamp(spread + direction, 0, singlePage ? 7 : 4) : spread
  const [targetLeft, targetRight] = pagePair(targetSpread)
  const [currentLeft, currentRight] = pagePair(spread)
  const turningFront = singlePage ? pages[spread] : bookState.side === 'right' ? (spread === 0 ? pages[0] : currentRight) : currentLeft
  const turningBack = singlePage ? { label: 'PAPER BACK', blank: true } : bookState.side === 'right' ? (spread === 0 ? pages[1] : pages[Math.min(spread * 2 + 1, 7)]) : (spread <= 1 ? pages[0] : pages[spread * 2 - 2])
  const stationaryPage = bookState.side === 'right' ? currentLeft : currentRight
  const turningSide = bookState.side ?? 'right'
  const stationarySide = bookState.side === 'right' ? 'left' : 'right'
  const singleCurrent = pages[spread]
  const leftStackWidth = `${0.2 + spread * 0.25}%`
  const rightStackWidth = `${1.2 - spread * 0.25}%`

  return <main className="case-book">
    <div className="case-book__desk">
      <div className={`case-book__book-wrap ${singlePage ? 'case-book__book-wrap--single' : ''}`}>
        <div ref={bookRef} className={`case-book__book ${singlePage ? 'case-book__book--single' : 'case-book__book--spread'} ${!singlePage && !bookState.dragging && spread === 0 ? 'case-book__book--closed-front' : ''} ${!singlePage && !bookState.dragging && spread === 4 ? 'case-book__book--closed-back' : ''}`} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={(event) => pointerUp(event)} onPointerCancel={(event) => pointerUp(event, true)}>
          <div className="case-book__board" aria-hidden="true" />
          <div className="case-book__pages">
            {bookState.dragging ? <>
            <div className="case-book__static-spread case-book__static-spread--target">
              {!singlePage && bookState.side === 'right' && targetRight && <PagePosition side="right"><PaperPage page={targetRight} onOpen={() => startAutoTurn(1)} /></PagePosition>}
              {!singlePage && bookState.side === 'left' && targetLeft && <PagePosition side="left"><PaperPage page={targetLeft} onOpen={() => startAutoTurn(1)} /></PagePosition>}
              {singlePage && <PaperPage page={pages[targetSpread]} onOpen={() => startAutoTurn(1)} />}
            </div>
            {!singlePage && stationaryPage && <PagePosition side={stationarySide} className="case-book__stationary"><PaperPage page={stationaryPage} /></PagePosition>}
            <div ref={flatRef} className={`case-book__turn-layer case-book__turn-layer--flat case-book__turn-layer--${turningSide}`}><PagePosition side={turningSide}><PaperPage page={turningFront} onOpen={() => startAutoTurn(1)} /></PagePosition></div>
            <div ref={flapRef} className={`case-book__turn-layer case-book__turn-layer--flap case-book__turn-layer--${turningSide}`} style={{ clipPath: 'polygon(0 0, 0 0, 0 0)', visibility: 'hidden' }}><PagePosition side={turningSide}><PaperPage page={turningBack} /></PagePosition></div>
            <div ref={flatShadowRef} className="case-book__fold-shadow case-book__fold-shadow--flap" aria-hidden="true" />
            <div ref={underShadowRef} className="case-book__fold-shadow case-book__fold-shadow--under" aria-hidden="true" />
          </> : singlePage ? <div className="case-book__static-spread"><PaperPage page={singleCurrent} onOpen={() => startAutoTurn(1)} /></div> : <StaticSpread spread={spread} singlePage={false} onOpen={() => startAutoTurn(1)} />}
            {!singlePage && <>
              <div className="case-book__gutter-shadow" aria-hidden="true" />
              <div className="case-book__gutter-crease" aria-hidden="true" />
              <div className="case-book__page-stack case-book__page-stack--left" style={{ width: leftStackWidth }} aria-hidden="true" />
              <div className="case-book__page-stack case-book__page-stack--right" style={{ width: rightStackWidth }} aria-hidden="true" />
            </>}
          </div>
        </div>
      </div>
      {!singlePage && <nav className="case-book__edge-tabs" aria-label="Jump to a book spread">{[
        { spread: 1, label: 'INFO' }, { spread: 2, label: 'WORK' }, { spread: 3, label: 'PROOF' }, { spread: 4, label: 'END' },
      ].map((tab) => <button key={tab.spread} className={spread === tab.spread ? 'is-active' : ''} onClick={() => jumpToSpread(tab.spread)}>{tab.label}</button>)}</nav>}
      <div className="case-book__controls">
        <button onClick={() => startAutoTurn(-1)} disabled={spread === 0 || bookState.dragging}>← PREV</button>
        <span>{spread === 0 ? 'CLOSED FILE' : `SPREAD ${spread} / 04`}</span>
        <button onClick={() => startAutoTurn(1)} disabled={spread >= (singlePage ? 7 : 4) || bookState.dragging}>{spread === 0 ? 'OPEN FILE →' : 'NEXT →'}</button>
      </div>
      <button className="case-book__quick-button" onClick={() => setQuickView(true)}>QUICK VIEW</button>
      <p className="case-book__hint">DRAG A PAGE CORNER TO TURN</p>
    </div>
  </main>
}

export default function Book() {
  return new URLSearchParams(window.location.search).has('book-debug') ? <GeometryDebug /> : <BookExperience />
}
