import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { animated, useSpring } from '@react-spring/web'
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

const tabs = [
  { label: 'INFO', page: 1 },
  { label: 'PROJECTS', page: 2 },
  { label: 'DETAILS', page: 3 },
  { label: 'PROOF', page: 5 },
  { label: 'CONTACT', page: 6 },
]

function pageFromHash() {
  const hash = window.location.hash.slice(1)
  return Math.max(0, pages.findIndex((page) => page.hash === hash))
}

function PaperPage({ label, cover = false, onOpen }) {
  if (cover) return <section className="case-book__cover" aria-label="Closed case file cover">
    <span className="case-book__cover-kicker">SUBJECT FILE</span>
    <div className="case-book__cover-stamp">CASE FILE 001<br /><strong>THE BUILDER</strong></div>
    <span className="case-book__cover-note">S. J. CLITUS / CHENNAI</span>
    <span className="case-book__ring" aria-hidden="true" />
    <span className="case-book__cover-tape" aria-hidden="true" />
    <button className="case-book__open" onClick={onOpen}>OPEN FILE</button>
  </section>

  return <section className="case-book__page" aria-label={`${label} blank page`}>
    <div className="case-book__paper-lines" aria-hidden="true" />
    <span className="case-book__page-mark">SUBJECT FILE / 001</span>
    <span className="case-book__blank-index">{String(pages.findIndex((page) => page.label === label)).padStart(2, '0')}</span>
  </section>
}

function Spread({ activePage, desktopSpread }) {
  const isCover = activePage === 0
  const firstPage = isCover ? 1 : (activePage % 2 === 0 ? activePage - 1 : activePage)
  const secondPage = Math.min(firstPage + 1, pages.length - 1)
  const pageContent = isCover ? [<PaperPage key="cover" cover onOpen={onOpen} />]
    : desktopSpread
      ? [<PaperPage key={pages[firstPage].hash} label={pages[firstPage].label} />, <PaperPage key={pages[secondPage].hash} label={pages[secondPage].label} />]
      : [<PaperPage key={pages[activePage].hash} label={pages[activePage].label} />]
  return <div className="case-book__spread">{pageContent}</div>
}

function TurningLeaf({ direction, frontLabel, backLabel, oldOppositeLabel, desktopSpread, reducedMotion, onRest }) {
  const [spring] = useSpring(() => ({
    from: { rotation: 0 },
    to: { rotation: direction > 0 ? -180 : 180 },
    config: reducedMotion ? { duration: 150 } : { mass: 0.82, tension: 145, friction: 22 },
    onRest: (result) => { if (result.finished) onRest() },
  }), [])

  const fade = spring.rotation.to((angle) => Math.max(0, 1 - (Math.abs(angle) / 180)))
  return <>
    {desktopSpread && oldOppositeLabel && <animated.div className={`case-book__leaf-under ${direction > 0 ? 'case-book__leaf-under--left' : 'case-book__leaf-under--right'}`} style={{ opacity: fade }} aria-hidden="true"><PaperPage label={oldOppositeLabel} /></animated.div>}
    <animated.div className={`case-book__leaf ${direction > 0 ? 'case-book__leaf--forward' : 'case-book__leaf--backward'} ${desktopSpread ? '' : 'case-book__leaf--mobile'}`} style={{ transform: spring.rotation.to((angle) => `rotateY(${angle}deg)`) }} aria-hidden="true">
      <div className="case-book__leaf-face case-book__leaf-front">{frontLabel === 'COVER' ? <PaperPage cover onOpen={() => {}} /> : <PaperPage label={frontLabel} />}</div>
      <div className="case-book__leaf-face case-book__leaf-back"><PaperPage label={backLabel} /></div>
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
  const reducedMotion = useReducedMotion()
  const touchStart = useRef(null)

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

  const setPage = useCallback((index) => {
    const next = Math.max(0, Math.min(pages.length - 1, index))
    if (turn || next === activePage) return
    const currentSpread = activePage === 0 ? 0 : (activePage % 2 === 0 ? activePage - 1 : activePage)
    const nextSpread = next === 0 ? 0 : (next % 2 === 0 ? next - 1 : next)
    if (desktopSpread && currentSpread === nextSpread) {
      setActivePage(next)
      return
    }
    const direction = next > activePage ? 1 : -1
    setTurn({ from: activePage, to: next, direction })
  }, [activePage, desktopSpread, turn])

  const finishTurn = useCallback((nextPage) => {
    setActivePage(nextPage)
    setTurn(null)
  }, [])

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

  useEffect(() => {
    function onKeyDown(event) {
      if (quickView || event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [move, quickView])

  const activeTab = useMemo(() => {
    if (activePage === 0) return -1
    return tabs.findIndex((tab) => activePage === tab.page || (tab.label === 'DETAILS' && activePage === 4))
  }, [activePage])

  if (quickView) return <QuickView onClose={() => setQuickView(false)} />

  return <main className="case-book" onTouchStart={(event) => { touchStart.current = event.touches[0].clientX }} onTouchEnd={(event) => {
    if (touchStart.current == null) return
    const distance = event.changedTouches[0].clientX - touchStart.current
    if (Math.abs(distance) > 55) move(distance < 0 ? 1 : -1)
    touchStart.current = null
  }}>
    <div className="case-book__desk">
      <div className="case-book__book-wrap">
        <div className={`case-book__book ${desktopSpread ? 'case-book__book--spread' : 'case-book__book--single'}`}>
          <div className="case-book__spine" aria-hidden="true" />
          <Spread activePage={turn?.to ?? activePage} desktopSpread={desktopSpread} />
          {turn && <TurningLeaf
            key={`${turn.from}-${turn.to}`}
            direction={turn.direction}
            frontLabel={turn.from === 0 ? 'COVER' : desktopSpread ? pages[turn.direction > 0 ? (turn.from % 2 === 0 ? turn.from : turn.from + 1) : (turn.from % 2 === 0 ? turn.from - 1 : turn.from)].label : pages[turn.from].label}
            backLabel={turn.to === 0 ? 'COVER' : desktopSpread ? pages[turn.direction > 0 ? (turn.to % 2 === 0 ? turn.to - 1 : turn.to) : (turn.to % 2 === 0 ? turn.to : turn.to + 1)].label : pages[turn.to].label}
            oldOppositeLabel={desktopSpread && turn.from > 0 ? pages[turn.direction > 0 ? (turn.from % 2 === 0 ? turn.from - 1 : turn.from) : (turn.from % 2 === 0 ? turn.from : turn.from + 1)].label : null}
            desktopSpread={desktopSpread}
            reducedMotion={Boolean(reducedMotion)}
            onRest={() => finishTurn(turn.to)}
          />}
        </div>
      </div>
      <nav className="case-book__tabs" aria-label="Jump to a file section">
        {tabs.map((tab, index) => <button key={tab.label} className={activeTab === index ? 'is-active' : ''} onClick={() => setPage(tab.page)}>{tab.label}</button>)}
      </nav>
      <div className="case-book__controls">
        <button onClick={() => move(-1)} disabled={activePage === 0}>← PREV</button>
        <span>{activePage === 0 ? 'CLOSED FILE' : `PAGE ${String(activePage).padStart(2, '0')} / 06`}</span>
        <button onClick={() => move(1)} disabled={desktopSpread ? activePage >= 5 : activePage >= 6}>{activePage === 0 ? 'OPEN FILE →' : 'NEXT →'}</button>
      </div>
      <button className="case-book__quick-button" onClick={() => setQuickView(true)}>QUICK VIEW</button>
      <p className="case-book__hint">USE THE ARROW KEYS OR FOLLOW THE FILE TABS</p>
    </div>
  </main>
}
