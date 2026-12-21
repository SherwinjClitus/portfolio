import { useEffect, useState } from 'react'
import './App.css'

const bootLog = [
  { at: 300, text: 'initializing secure connection . . .' },
  { at: 1450, text: 'routing through an unlisted relay' },
  { at: 2850, text: 'checking signal integrity ............ OK' },
  { at: 4200, text: 'searching for subject: SHERWIN J CLITUS' },
  { at: 5600, text: 'identity record located' },
  { at: 6900, text: 'decrypting portfolio files ........... ' },
  { at: 8200, text: 'access key accepted' },
  { at: 9500, text: 'one last question remains.' },
]

function App() {
  const [visibleLines, setVisibleLines] = useState(0)
  const [ready, setReady] = useState(false)
  const [answer, setAnswer] = useState('')

  useEffect(() => {
    const timers = bootLog.map((entry, index) => window.setTimeout(() => setVisibleLines(index + 1), entry.at))
    timers.push(window.setTimeout(() => setReady(true), 11200))
    return () => timers.forEach(window.clearTimeout)
  }, [])

  function respond(choice) {
    setAnswer(choice)
  }

  if (answer === 'yes') return <Dossier />

  return (
    <main className="boot-screen">
      <section className="boot-terminal" aria-live="polite">
        <div className="boot-terminal__body">
          <p className="boot-line">&gt; establish_connection --anonymous</p>
          {bootLog.slice(0, visibleLines).map((entry, index) => (
            <p className="boot-line boot-line--system" key={entry.text} style={{ '--line-index': index }}>{`> ${entry.text}`}</p>
          ))}
          {!ready && <p className="boot-line boot-line--cursor">&gt; <span className="riddler-cursor">?</span></p>}
          {ready && !answer && (
            <div className="boot-question">
              <p className="boot-question__prompt">&gt; want to view the portfolio?</p>
              <div className="boot-question__answers">
                <button onClick={() => respond('yes')}><span>[Y]</span> YES</button>
                <button onClick={() => respond('no')}><span>[N]</span> NO</button>
              </div>
            </div>
          )}
          {answer === 'yes' && <div className="boot-response"><p>&gt; response received: YES</p><p>&gt; portfolio access requested <span className="riddler-cursor">?</span></p></div>}
          {answer === 'no' && <div className="boot-response"><p>&gt; response received: NO</p><p>&gt; connection remains open. Think it over.</p><button className="retry" onClick={() => setAnswer('')}>&gt; RETURN TO QUESTION</button></div>}
        </div>
      </section>
    </main>
  )
}

function Dossier() {
  return (
    <main className="dossier">
      <div className="dossier__paper">
        <header className="dossier__masthead"><span>PERSONAL ARCHIVE / SUBJECT FILE 001</span><span>STATUS: OPEN</span></header>
        <div className="dossier__stamp">FOR<br />REVIEW</div>
        <section className="dossier__hero">
          <div className="dossier__meta">NAME FOUND IN THE MARGIN: <b>SHERWIN J CLITUS</b></div>
          <p className="dossier__overline">A PORTFOLIO, DISGUISED AS EVIDENCE</p>
          <h1>Who is<br /><span>Sherwin?</span></h1>
          <p className="dossier__scribble">Everyone leaves a trail.<br />This one starts here. <b>↙</b></p>
          <div className="dossier__question">?</div>
          <div className="dossier__tape dossier__tape--top" />
        </section>

        <section className="dossier__note">
          <div className="dossier__section-title"><span>01 / SUBJECT NOTES</span><span>READ CAREFULLY</span></div>
          <div className="dossier__note-copy"><p className="dossier__hand">A person is more than a list of titles.<br />Start with what they notice.</p><p className="dossier__small">THIS FILE IS ABOUT SHERWIN.<br />THE REST OF THE STORY IS STILL BEING PUT TOGETHER.</p></div>
          <span className="dossier__margin-question">? ? ?</span>
        </section>

        <section className="dossier__work">
          <div className="dossier__section-title"><span>02 / OBJECTS OF INTEREST</span><span>WORK FILES →</span></div>
          <div className="dossier__work-grid">
            <article className="evidence evidence--one"><span className="evidence__code">FILE 001</span><div className="evidence__art evidence__art--one"><span>THE<br />WORK</span><b>?</b></div><p>SELECTED WORK<br /><i>Details to be added</i></p></article>
            <article className="evidence evidence--two"><span className="evidence__code">FILE 002</span><div className="evidence__art evidence__art--two"><span>IN<br />PROGRESS</span><b>↗</b></div><p>ANOTHER CLUE<br /><i>Details to be added</i></p></article>
            <article className="evidence evidence--three"><span className="evidence__code">FILE 003</span><div className="evidence__art evidence__art--three"><span>UNDER<br />REVIEW</span><b>✳</b></div><p>MORE EVIDENCE<br /><i>Details to be added</i></p></article>
          </div>
          <p className="dossier__hand dossier__work-note">There is more here than meets the eye.</p>
        </section>

        <section className="dossier__contact"><span>03 / ESTABLISH CONTACT</span><p className="dossier__hand">Have a question for the subject?</p><a href="mailto:hello@example.com">LEAVE A MESSAGE ↗</a><span className="dossier__contact-mark">?</span></section>
        <footer className="dossier__footer"><span>END OF CURRENT FILE</span><span>THE INVESTIGATION CONTINUES</span><a href="#top">↑ TOP</a></footer>
      </div>
    </main>
  )
}

export default App
