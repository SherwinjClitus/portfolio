import { useEffect, useState } from 'react'
import './App.css'
import './Dossier.css'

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
          <p className="dossier__overline">ASPIRING FULL STACK DEVELOPER / CHENNAI, INDIA</p>
          <h1>Who is<br /><span>Sherwin?</span></h1>
          <p className="dossier__scribble">Builds things for the web.<br />Follows the details. <b>↙</b></p>
          <div className="dossier__question">?</div>
          <div className="dossier__tape dossier__tape--top" />
        </section>

        <section className="dossier__note">
          <div className="dossier__section-title"><span>01 / SUBJECT NOTES</span><span>SUMMARY / VERIFIED</span></div>
          <div className="dossier__note-copy"><p className="dossier__hand">Full stack developer<br />with a systems mind.</p><p className="dossier__small">BUILDS WEB APPS WITH REACT, NODE.JS, EXPRESS, MONGODB AND SQL.<br />INTERESTED IN RESPONSIVE UI, REST APIS, BACKEND SYSTEMS,<br />AND THE SMALL DETAILS THAT MAKE THEM WORK.</p></div>
          <span className="dossier__margin-question">? ? ?</span>
        </section>

        <section className="dossier__work">
          <div className="dossier__section-title"><span>02 / OBJECTS OF INTEREST</span><span>PROJECT FILES →</span></div>
          <div className="dossier__work-grid">
            <article className="evidence evidence--one"><span className="evidence__code">FILE 001 / NOVEMBER 2026</span><div className="evidence__art evidence__art--one"><span>SMART<br />SCHOOL<br />CONNECT</span><b>?</b></div><p>AI-POWERED SCHOOL MANAGEMENT<br /><i>React · Vite · Node · Express · MongoDB · Mongoose · JWT · Axios</i></p><ul><li>Role-based dashboards and secure teacher/student accounts using JWT and bcrypt</li><li>Homework assignment, submission history, status, marks, teacher feedback, and deadlines</li><li>Ask School AI, Homework Assistant, and an interactive chatbot with Markdown rendering</li><li>REST APIs for registration, validation, password verification, and authorization</li></ul></article>
            <article className="evidence evidence--two"><span className="evidence__code">FILE 002 / DECEMBER 2026</span><div className="evidence__art evidence__art--two"><span>MAIL<br />FLOW</span><b>↗</b></div><p>CAMPAIGN-BASED BULK EMAIL<br /><i>React · Vite · Material UI · Node · MongoDB Atlas · Brevo · Axios</i></p><ul><li>Authentication, contact management, campaign creation, and recipient segmentation</li><li>Persistent email queues, batch processing, rate limits, delivery progress, and restart recovery</li><li>Brevo transactional delivery, subscription and consent validation, and campaign scheduling</li></ul></article>
          </div>
          <p className="dossier__hand dossier__work-note">Two builds. A lot of moving parts.</p>
        </section>

        <section className="dossier__skills">
          <div className="dossier__section-title"><span>03 / TECHNICAL FINGERPRINT</span><span>TOOLS LEFT BEHIND</span></div>
          <div className="skills-table">
            <div><b>LANGUAGES</b><span>Java · JavaScript · SQL · Python · C++</span></div>
            <div><b>FRONT END</b><span>React · HTML5 · CSS3 · Tailwind · Material UI · Vite</span></div>
            <div><b>BACK END</b><span>Node.js · Express.js · REST APIs · JWT</span></div>
            <div><b>DATA / TOOLS</b><span>MongoDB · Mongoose · MySQL · Git · GitHub · Postman · Axios · Nodemailer</span></div>
            <div><b>FOUNDATIONS</b><span>Data structures · Algorithms · OOP · DBMS · Authentication · State management</span></div>
          </div>
        </section>

        <section className="dossier__history">
          <div className="dossier__section-title"><span>04 / WHERE THE TRAIL GOES</span><span>EXPERIENCE + EDUCATION</span></div>
          <div className="history-entry"><span className="history-entry__date">JUN 2025</span><div><h3>Software Development Intern <i>/ Aptitude Guru Hem</i></h3><p>Built responsive web pages with HTML, CSS, and JavaScript; optimized layouts for desktop and mobile.</p></div></div>
          <div className="history-entry"><span className="history-entry__date">MAR 2024</span><div><h3>Intern <i>/ ISRO Propulsion Complex, Mahendragiri</i></h3><p>Exposure to telemetry, sensors, automation, instrumentation, and rocket engine testing processes.</p></div></div>
          <div className="history-entry"><span className="history-entry__date">2022 — 2026</span><div><h3>B.E. Electronics and Communication Engineering <i>/ St. Joseph’s Institute of Technology, Chennai</i></h3><p>CGPA: 8.18 / 10</p></div></div>
          <div className="history-entry"><span className="history-entry__date">2021 — 2022</span><div><h3>Higher Secondary (12th) <i>/ The Rajas International School</i></h3><p>76 percent</p></div></div>
        </section>

        <section className="dossier__honors">
          <div><span className="dossier__section-title"><span>05 / MARKS ON RECORD</span><span>ACHIEVEMENTS</span></span><p className="dossier__hand">Not just a hunch.</p><ul><li><b>₹15,000 cash prize</b> for building a functional prosthetic arm at an inter-college event.</li><li><b>600+ programming problems</b> solved on SkillRack.</li></ul></div>
          <aside><span className="dossier__section-title"><span>CERTIFICATIONS</span><span>NOTED</span></span><p>DSA Using Java — Infosys Springboard</p><p>Programming in Java — NPTEL</p><p>Cambridge English</p><p>Elite in 3 NPTEL courses</p></aside>
        </section>

        <section className="dossier__contact"><span>06 / ESTABLISH CONTACT</span><p className="dossier__hand">Have a question for the subject?</p><div className="contact-links"><a href="mailto:sherwinjclitus@gmail.com">EMAIL ↗</a><a href="tel:+916385900845">+91 63859 00845</a><a href="https://www.linkedin.com/in/sherwin-j-c-053578341/" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://github.com/SherwinjClitus" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://leetcode.com/u/sherwinj/" target="_blank" rel="noreferrer">LEETCODE ↗</a></div><span className="dossier__contact-mark">?</span></section>
        <footer className="dossier__footer"><span>END OF CURRENT FILE</span><span>THE INVESTIGATION CONTINUES</span><a href="#top">↑ TOP</a></footer>
      </div>
    </main>
  )
}

export default App
