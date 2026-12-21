import { useEffect, useState } from 'react'
import './App.css'

const transmission = [
  'GOTHAM CITY // SECURE CHANNEL',
  'IDENTITY: UNKNOWN',
  'SIGNAL FOUND.',
  'THE TRUTH IS IN HERE.',
]

function App() {
  const [line, setLine] = useState(0)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const timers = transmission.map((_, index) =>
      window.setTimeout(() => setLine(index + 1), 450 + index * 680),
    )
    timers.push(window.setTimeout(() => setRevealed(true), 4100))
    return () => timers.forEach(window.clearTimeout)
  }, [])

  return (
    <main>
      <div className={`transmission ${revealed ? 'transmission--gone' : ''}`} aria-hidden={revealed}>
        <div className="terminal">
          <div className="terminal__top"><span>R̸</span><span>INCOMING TRANSMISSION&nbsp; · &nbsp;ENCRYPTED</span><span>00:00:••</span></div>
          <div className="terminal__body">
            <div className="terminal__mark">?</div>
            <div className="terminal__lines">
              {transmission.slice(0, line).map((item, index) => <p key={item} className={index === line - 1 ? 'typing' : ''}>{item}</p>)}
              <span className="cursor">█</span>
            </div>
            <div className="terminal__status"><span>TRACE</span><span className="signal"><i /><i /><i /><i /><i /></span><span>UNSTABLE</span></div>
          </div>
          <div className="terminal__bottom"><span>IF YOU ARE WATCHING THIS, YOU ARE PART OF THE STORY.</span><span>01 / 04</span></div>
        </div>
        <button className="skip" onClick={() => setRevealed(true)}>SKIP INTRO <span>↗</span></button>
      </div>

      <div className={`site ${revealed ? 'site--visible' : ''}`}>
        <header className="nav"><a className="wordmark" href="#top"><span className="wordmark__glyph">R</span> PORTFOLIO<span className="wordmark__dot">.</span></a><nav><a href="#work">SELECTED WORK</a><a href="#about">ABOUT</a><a className="nav__contact" href="mailto:hello@example.com">LET’S TALK <span>↗</span></a></nav></header>
        <section className="hero" id="top">
          <div className="hero__meta"><span>INDEPENDENT CREATIVE / 2025—26</span><span>AVAILABLE FOR SELECT PROJECTS <b className="live-dot" /></span></div>
          <div className="hero__main"><div className="hero__copy"><p className="eyebrow"><span>01</span> — A DIGITAL CALLING CARD</p><h1>Making<br />meaning<span className="green">ful</span><br />things<span className="period">.</span></h1><p className="hero__intro">I’m <strong>Your Name</strong> — a designer and developer turning big ideas into sharp, thoughtful digital experiences.</p><a className="round-link" href="#work"><span>EXPLORE<br />THE WORK</span><b>↓</b></a></div><div className="hero__visual"><div className="orb"><span className="orb__question">?</span><span className="orb__ring orb__ring--one"/><span className="orb__ring orb__ring--two"/><span className="orb__cross">✳</span></div><div className="visual-note visual-note--top">FIG. 001<br />A SIGNAL IN THE NOISE</div><div className="visual-note visual-note--bottom">DESIGN / CODE / CURIOSITY<br /><span>51°30'26.4"N &nbsp; 00°07'39.0"W</span></div><span className="visual-index">R—01</span></div></div>
          <div className="hero__footer"><span>SCROLL TO UNCOVER</span><span className="scroll-line"/><span>NO. 001 — THE BEGINNING</span></div>
        </section>
        <section className="work" id="work"><div className="section-head"><p className="eyebrow"><span>02</span> — EVIDENCE OF WORK</p><span className="section-count">A FEW THINGS I’VE MADE &nbsp; (03)</span></div><h2>Selected <span>work</span></h2><div className="projects">
          <a href="mailto:hello@example.com" className="project project--one"><div className="project__art art--one"><div className="art-one__sun"/><span>FORM<br/>FOLLOWS<br/>FEELING.</span><small>IDENTITY / 2025</small></div><div className="project__info"><div><span className="project__number">01 / BRAND & DIGITAL</span><h3>Good Things Studio</h3></div><span className="project__arrow">↗</span></div></a>
          <a href="mailto:hello@example.com" className="project project--two"><div className="project__art art--two"><span className="art-two__word">NORTH<br/><i>STAR</i></span><div className="art-two__star">✳</div><small>PRODUCT / 2024</small></div><div className="project__info"><div><span className="project__number">02 / PRODUCT DESIGN</span><h3>Northstar Finance</h3></div><span className="project__arrow">↗</span></div></a>
          <a href="mailto:hello@example.com" className="project project--three"><div className="project__art art--three"><div className="art-three__frame"><span>FIELD<br/>NOTES</span><b>✳</b></div><small>EDITORIAL / 2024</small></div><div className="project__info"><div><span className="project__number">03 / DIGITAL EXPERIENCE</span><h3>Field Notes Journal</h3></div><span className="project__arrow">↗</span></div></a>
        </div></section>
        <section className="about" id="about"><div className="about__label"><p className="eyebrow"><span>03</span> — BEHIND THE SIGNAL</p><span className="about__asterisk">✳</span></div><div><h2>Good work starts<br />with a <em>good question.</em></h2><p>I work at the intersection of design, technology, and storytelling. Curious by default, detail obsessed by choice. Currently building things that make the internet feel a little more human.</p><a className="text-link" href="mailto:hello@example.com">A LITTLE MORE ABOUT ME <span>↗</span></a></div></section>
        <footer><span>© 2025 YOUR NAME — MADE WITH INTENTION</span><span>BACK TO TOP <a href="#top">↑</a></span><span>GOOD THINGS TAKE CURIOSITY.</span></footer>
      </div>
    </main>
  )
}

export default App
