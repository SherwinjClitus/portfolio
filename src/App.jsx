import { useEffect, useState } from 'react'
import './App.css'

const bootLog = [
  { at: 300, text: 'initializing secure connection . . .' },
  { at: 1450, text: 'routing through gotham underground network' },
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

  return (
    <main className="boot-screen">
      <div className="boot-screen__grain" aria-hidden="true" />
      <header className="boot-header"><span>SHERWINJCLITUS.COM</span><span>SECURE SHELL // SESSION 001</span></header>

      <section className="boot-terminal" aria-live="polite">
        <div className="boot-terminal__head"><span><i /> GOTHAM RELAY / TERMINAL 01</span><span>ENCRYPTED</span></div>
        <div className="boot-terminal__body">
          <p className="boot-line">&gt; establish_connection --anonymous</p>
          {bootLog.slice(0, visibleLines).map((entry, index) => (
            <p className="boot-line boot-line--system" key={entry.text} style={{ '--line-index': index }}>{`> ${entry.text}`}</p>
          ))}
          {!ready && <p className="boot-line boot-line--cursor">&gt; <span>█</span></p>}
          {ready && !answer && (
            <div className="boot-question">
              <p className="boot-question__prompt">&gt; want to view the portfolio in riddler style?</p>
              <div className="boot-question__answers">
                <button onClick={() => respond('yes')}><span>[Y]</span> YES</button>
                <button onClick={() => respond('no')}><span>[N]</span> NO</button>
              </div>
            </div>
          )}
          {answer === 'yes' && <div className="boot-response"><p>&gt; response received: YES</p><p>&gt; portfolio access requested <span className="cursor-block">█</span></p></div>}
          {answer === 'no' && <div className="boot-response"><p>&gt; response received: NO</p><p>&gt; connection remains open. Think it over.</p><button className="retry" onClick={() => setAnswer('')}>&gt; RETURN TO QUESTION</button></div>}
        </div>
        <div className="boot-terminal__foot"><span>INCOMING TRANSMISSION</span><span>{ready ? 'AWAITING RESPONSE' : 'HANDSHAKE IN PROGRESS'}</span></div>
      </section>

      <footer className="boot-footer"><span>YOU ARE EL.</span><span>{ready ? 'THE NEXT MOVE IS YOURS.' : 'PLEASE WAIT WHILE THE SIGNAL IS TRACED.'}</span></footer>
    </main>
  )
}

export default App
