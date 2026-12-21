import './App.css'

const clues = [
  { id: '01', title: 'GOOD THINGS STUDIO', type: 'IDENTITY / 2025', note: 'A mark left where the light gets in.' },
  { id: '02', title: 'NORTHSTAR FINANCE', type: 'PRODUCT / 2024', note: 'Follow the numbers. They always point somewhere.' },
  { id: '03', title: 'FIELD NOTES JOURNAL', type: 'DIGITAL / 2024', note: 'Evidence gathered from the outside world.' },
]

function App() {
  return (
    <main className="rataalada">
      <header className="masthead">
        <a href="#top" className="site-id">SHERWINJCLITUS<span>.COM</span></a>
        <div className="connection"><i /> CONNECTION ESTABLISHED <span>— 02:47:16</span></div>
      </header>

      <section className="landing" id="top">
        <div className="landing__top"><span>INDEPENDENT DESIGNER / DEVELOPER</span><span>GOTHAM CITY, EARTH</span></div>
        <div className="question-mark" aria-hidden="true">?</div>
        <div className="landing__message">
          <p className="prompt">A QUESTION FOR YOU:</p>
          <h1>WHO IS<br /><span>SHERWIN</span><b>?</b></h1>
          <p className="riddle">I make things for people who are tired of looking at the same things.<br />What am I?</p>
          <a className="answer-link" href="#evidence"><span>[</span> LOOK CLOSER <span>↓</span></a>
        </div>
        <div className="landing__bottom"><span>THE TRUTH IS IN HERE.</span><span>SCROLL IF YOU DARE&nbsp; ↓</span></div>
      </section>

      <section className="evidence" id="evidence">
        <div className="evidence__heading"><span>CASE FILES / 001—003</span><span>UNSEALED BY SUBJECT</span></div>
        <h2>Evidence of <span>work</span></h2>
        <div className="clues">
          {clues.map((clue) => (
            <a className="clue" href="mailto:hello@example.com" key={clue.id}>
              <span className="clue__id">[{clue.id}]</span>
              <div className="clue__main"><span className="clue__type">{clue.type}</span><h3>{clue.title}</h3><p>{clue.note}</p></div>
              <span className="clue__open">OPEN FILE ↗</span>
            </a>
          ))}
        </div>
        <p className="evidence__footnote">THREE OBJECTS. ONE PATTERN. YOU DECIDE WHAT IT MEANS.</p>
      </section>

      <section className="statement" id="about"><span className="statement__index">[ THE SUBJECT ]</span><div><p>DESIGN. CODE. CURIOSITY.</p><h2>Not here to fit in.<br />Here to <span>make you look.</span></h2><p className="statement__copy">I’m Sherwin, an independent designer and developer. I turn questions into identities, websites, and digital experiences that refuse to disappear into the background.</p></div><a href="mailto:hello@example.com" className="contact-link">IF YOU HAVE A QUESTION, ASK IT. ↗</a></section>

      <footer className="footer"><span>SHERWINJCLITUS.COM // END OF TRANSMISSION</span><a href="#top">RETURN TO THE BEGINNING ↑</a><span>YOU ARE EL.</span></footer>
    </main>
  )
}

export default App
