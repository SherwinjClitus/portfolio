import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { animated, useTransition } from '@react-spring/web'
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

function Spread({ activePage, direction, onOpen, reducedMotion, desktopSpread }) {
  const isCover = activePage === 0
  const firstPage = isCover ? 1 : (activePage % 2 === 0 ? activePage - 1 : activePage)
  const secondPage = Math.min(firstPage + 1, pages.length - 1)
  const pageContent = isCover ? [<PaperPage key="cover" cover onOpen={onOpen} />, <PaperPage key="blank" label="INFO" />]
    : desktopSpread
      ? [<PaperPage key={pages[firstPage].hash} label={pages[firstPage].label} />, <PaperPage key={pages[secondPage].hash} label={pages[secondPage].label} />]
      : [<PaperPage key={pages[activePage].hash} label={pages[activePage].label} />]

  const spreadKey = isCover ? 0 : desktopSpread ? firstPage : activePage
  const transitions = useTransition([spreadKey], {
    keys: (item) => item,
    from: reducedMotion ? { transform: 'rotateY(0deg)', opacity: 0 } : { transform: `rotateY(${direction > 0 ? -105 : 105}deg)`, opacity: 0.55 },
    initial: { transform: 'rotateY(0deg)', opacity: 1 },
    enter: { transform: 'rotateY(0deg)', opacity: 1 },
    leave: reducedMotion ? { opacity: 0 } : { transform: `rotateY(${direction > 0 ? 105 : -105}deg)`, opacity: 0.55 },
    config: reducedMotion ? { duration: 140 } : { mass: 1.12, tension: 150, friction: 23 },
    exitBeforeEnter: true,
  })

  return transitions((style) => <animated.div
    className="case-book__spread"
    style={{ ...style, transformOrigin: direction > 0 ? 'left center' : 'right center' }}
  >{pageContent}</animated.div>)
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
  const [direction, setDirection] = useState(1)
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
    setDirection(next >= activePage ? 1 : -1)
    setActivePage(next)
  }, [activePage])

  const move = useCallback((amount) => {
    const step = desktopSpread ? 2 : 1
    if (activePage === 0 && amount > 0) return setPage(1)
    if (activePage === 0) return
    if (desktopSpread && amount < 0 && activePage <= 2) return setPage(0)
    const first = activePage % 2 === 0 ? activePage - 1 : activePage
    const next = Math.max(1, Math.min(5, first + amount * step))
    setPage(next)
  }, [activePage, desktopSpread, setPage])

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
          <Spread activePage={activePage} direction={direction} onOpen={() => setPage(1)} reducedMotion={Boolean(reducedMotion)} desktopSpread={desktopSpread} />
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
