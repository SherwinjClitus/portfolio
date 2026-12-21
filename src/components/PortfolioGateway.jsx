import { useState } from 'react'
import PortfolioNotebook from './PortfolioNotebook.jsx'
import './PortfolioGateway.css'

export default function PortfolioGateway() {
  const [opened, setOpened] = useState(false)

  return <main className="file-gateway">
    {opened ? <div className="file-gateway__opened">
      <button className="file-gateway__back" onClick={() => setOpened(false)}>← BACK TO FILE</button>
      <PortfolioNotebook />
    </div> : <div className="file-gateway__desktop">
        <button className="archive-folder" onClick={() => setOpened(true)} aria-label="Open Sherwin's portfolio folder">
          <svg className="archive-folder__icon" viewBox="0 0 116 92" aria-hidden="true">
            <path className="archive-folder__back" d="M5 19 13 10 48 12 58 24 104 22 111 29 107 79 100 87 13 84 6 77Z" />
            <path className="archive-folder__front" d="M5 38 13 31 108 32 112 39 106 81 98 88 12 84 5 77Z" />
            <path className="archive-folder__scratch" d="M10 40 103 35M17 77 44 80M94 82 105 72M26 49l-7 8m82-4-8 8m-47 6 8-8" />
            <path className="archive-folder__crease" d="M17 41 97 39" />
            <text x="57" y="70" textAnchor="middle">?</text>
          </svg>
          <span className="archive-folder__name">SHERWIN / PORTFOLIO</span>
          <span className="archive-folder__meta">PERSONAL FILE · 001</span>
        </button>
      </div>}
  </main>
}
