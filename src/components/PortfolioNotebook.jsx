import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import PageOne from './PageOne.jsx'
import PageTwo from './PageTwo.jsx'
import PageThree from './PageThree.jsx'
import './PortfolioNotebook.css'

const pages = [PageOne, PageTwo, PageThree]

export default function PortfolioNotebook() {
  const [pageIndex, setPageIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const Page = pages[pageIndex]
  const reduceMotion = useReducedMotion()

  function turnPage(step) {
    setDirection(step)
    setPageIndex((current) => Math.max(0, Math.min(pages.length - 1, current + step)))
  }

  return <main className="notebook-shell">
    <div className="notebook-shell__hint">OPEN CASE FILE / <span>SHERWIN J CLITUS</span></div>
    <div className="notebook-shell__stage">
      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div className="notebook-shell__page" key={pageIndex} custom={direction}
          initial={reduceMotion ? false : { opacity: 0, x: direction * 18, rotateY: direction * 6 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, x: direction * -18, rotateY: direction * -6 }}
          transition={{ duration: reduceMotion ? 0 : 0.38, ease: 'easeOut' }}
        ><Page /></motion.div>
      </AnimatePresence>
    </div>
    <nav className="notebook-nav" aria-label="Notebook pages">
      <button onClick={() => turnPage(-1)} disabled={pageIndex === 0} aria-label="Previous page">← PREV</button>
      <div className="notebook-nav__index">FILE PAGE <b>0{pageIndex + 1}</b> / 03</div>
      <div className="notebook-nav__dots">{pages.map((_, index) => <button key={index} onClick={() => { setDirection(index > pageIndex ? 1 : -1); setPageIndex(index) }} className={index === pageIndex ? 'is-active' : ''} aria-label={`Go to page ${index + 1}`} aria-current={index === pageIndex ? 'page' : undefined} />)}</div>
      <button onClick={() => turnPage(1)} disabled={pageIndex === pages.length - 1} aria-label="Next page">NEXT →</button>
    </nav>
    <p className="notebook-shell__instruction">TURN THE PAGE. FOLLOW THE MARKS.</p>
  </main>
}
