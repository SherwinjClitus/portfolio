import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import PortfolioNotebook from './PortfolioNotebook.jsx'
import './PortfolioGateway.css'

export default function PortfolioGateway() {
  const [opened, setOpened] = useState(false)
  const reduceMotion = useReducedMotion()
  const duration = reduceMotion ? 0 : 0.42

  return <main className="file-gateway">
    <AnimatePresence mode="wait" initial={false}>
      {!opened ? <motion.div className="file-gateway__desktop" key="desktop" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration }}>
        <motion.button className="archive-folder" onClick={() => setOpened(true)} aria-label="Open Sherwin's portfolio folder"
          initial={reduceMotion ? false : { opacity: 0, y: 12, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: -2 }} whileHover={reduceMotion ? {} : { y: -5, rotate: 0 }} whileTap={reduceMotion ? {} : { scale: 0.96 }} transition={{ duration: 0.5, delay: 0.12 }}>
          <svg className="archive-folder__icon" viewBox="0 0 116 92" aria-hidden="true">
            <path className="archive-folder__back" d="M7 18a7 7 0 0 1 7-7h34l10 12h45a7 7 0 0 1 7 7v48a7 7 0 0 1-7 7H14a7 7 0 0 1-7-7z" />
            <path className="archive-folder__front" d="M7 35a7 7 0 0 1 7-7h88a7 7 0 0 1 7 7v43a7 7 0 0 1-7 7H14a7 7 0 0 1-7-7z" />
            <path className="archive-folder__crease" d="M18 42h80" />
            <text x="58" y="67" textAnchor="middle">?</text>
          </svg>
          <span className="archive-folder__name">SHERWIN / PORTFOLIO</span>
          <span className="archive-folder__meta">PERSONAL FILE · 001</span>
        </motion.button>
      </motion.div> : <motion.div className="file-gateway__opened" key="opened" initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration }}>
        <button className="file-gateway__back" onClick={() => setOpened(false)}>← BACK TO FILE</button>
        <PortfolioNotebook />
      </motion.div>}
    </AnimatePresence>
  </main>
}
