import { mapArt, mailArt, schoolArt } from '../assets.js'
import { ChatBox, CipherColumn, HandArrow, HandCircle, HandUnderline, Handwriting, Label, PaperBackground, Polaroid, Redact, RoughFilter, Scrawl, Tape } from './NotebookParts.jsx'
import './PortfolioNotebook.css'

const traces = [
  ['JUN 2025', 'Software Development Intern / Aptitude Guru Hem', 'Responsive web pages · HTML · CSS · JavaScript'],
  ['MAR 2024', 'Intern / ISRO Propulsion Complex, Mahendragiri', 'Telemetry · sensors · automation · instrumentation · rocket engine testing'],
  ['2022—2026', 'B.E. Electronics & Communication Engineering / St. Joseph’s Institute of Technology, Chennai', 'CGPA 8.18 / 10'],
  ['2021—2022', 'Higher Secondary (12th) / The Rajas International School', '76 percent'],
]

export default function PortfolioNotebook() {
  return <main className="notebook-scroll">
    <div className="notebook-scroll__hint">OPEN CASE FILE / <span>SHERWIN J CLITUS</span></div>
    <article className="casebook-sheet" aria-label="Sherwin J Clitus personal notebook">
      <PaperBackground>
        <RoughFilter /><CipherColumn side="left" /><CipherColumn side="right" />
        <Label color="teal" className="casebook__subject">SUBJECT / SHERWIN J CLITUS</Label>
        <Tape rotate={-5} width="19%" color="#cdb94c" className="casebook__tape-a" />
        <Scrawl size="lg" className="casebook__title">THE BUILDER</Scrawl>
        <Handwriting className="casebook__bio">{['Aspiring full stack developer.', 'Chennai, India.', 'Builds web apps with JavaScript, React, Node.js,', 'Express, MongoDB and SQL. Interested in responsive', 'interfaces, secure APIs and how all the parts connect.']}</Handwriting>
        <HandCircle className="casebook__coordinates">13.08° N</HandCircle>
        <Polaroid art={mapArt} caption="routes between an idea and a working system" className="casebook__map" />
        <HandArrow className="casebook__map-arrow" />
        <p className="casebook__margin-note">follow the<br />connections →</p>

        <div className="casebook__project-label"><Label color="red">OBJECTS OF INTEREST / PROJECTS</Label><Scrawl size="md">TWO BUILDS. MANY MOVING PARTS.</Scrawl></div>
        <section className="case-project case-project--school">
          <Tape rotate={-4} width="28%" color="#c4b04b" />
          <span className="case-project__id">FILE 001 / NOVEMBER 2026</span>
          <Polaroid art={schoolArt} caption="role-based school dashboard" className="case-project__image" />
          <h2>Smart School Connect</h2><p className="case-project__type">AI-POWERED SCHOOL MANAGEMENT</p>
          <p className="case-project__stack">React · Vite · Node · Express · MongoDB · Mongoose · JWT · Axios</p>
          <Handwriting className="case-project__details">{['Teacher + student dashboards / JWT + bcrypt', 'Homework, submissions, feedback, marks, deadlines', 'Ask School AI / Homework Assistant / chatbot', 'REST APIs for registration and authorization']}</Handwriting>
          <Redact width="27%" className="case-project__redact" />
        </section>
        <section className="case-project case-project--mail">
          <Tape rotate={5} width="24%" color="#ceb95f" />
          <span className="case-project__id">FILE 002 / DECEMBER 2026</span>
          <Polaroid art={mailArt} caption="small pieces, connected" className="case-project__image" />
          <h2>MailFlow</h2><p className="case-project__type">CAMPAIGN-BASED BULK EMAIL SYSTEM</p>
          <p className="case-project__stack">React · Vite · Material UI · Node · MongoDB Atlas · Brevo · Axios</p>
          <Handwriting className="case-project__details">{['Contacts / campaigns / recipient segments', 'Persistent queues / batch processing / rate limits', 'Delivery tracking / recovery after restarts', 'Brevo / consent checks / campaign scheduling']}</Handwriting>
          <HandCircle className="case-project__circle">sent</HandCircle>
        </section>
        <ChatBox lines={[
          { user: 'SJC', text: 'auth verified / roles assigned' },
          { user: 'MAILFLOW', text: 'queue persistent / delivery tracked' },
          { user: 'NOTE', text: 'recovery after restart confirmed' },
        ]} className="casebook__chat" />
        <Label color="mustard" className="casebook__project-count">2 PROJECT FILES / BOTH OPEN</Label>

        <div className="casebook__skills-title"><Label color="green">TOOLS LEFT BEHIND</Label><Scrawl size="md">TECHNICAL FINGERPRINT</Scrawl></div>
        <div className="casebook__skills">
          <div><Label color="red">LANGUAGES</Label><Handwriting>Java · JavaScript · SQL · Python · C++</Handwriting></div>
          <div><Label color="teal">FRONT END</Label><Handwriting>React · HTML5 · CSS3 · Tailwind · Material UI · Vite · responsive design</Handwriting></div>
          <div><Label color="green">BACK END</Label><Handwriting>Node.js · Express.js · REST APIs · JWT authentication</Handwriting></div>
          <div><Label color="mustard">DATA / TOOLS</Label><Handwriting>MongoDB · Mongoose · MySQL · Git · GitHub · VS Code · npm · Postman · Axios · Nodemailer</Handwriting></div>
          <div className="casebook__foundation"><b>CORE:</b> data structures · algorithms · OOP · DBMS · authentication · state management</div>
        </div>
        <HandUnderline className="casebook__learn-note">learn it / build it / make it work</HandUnderline>

        <div className="casebook__history-title"><Label color="red">WHERE THE TRAIL GOES</Label><Scrawl size="md">DATES / PLACES / PROOF</Scrawl></div>
        <section className="casebook__timeline">{traces.map(([date, title, detail], index) => <article className={`trace trace--${index + 1}`} key={date}><span>{date}</span><div><h3>{title}</h3><p>{detail}</p></div></article>)}</section>

        <section className="casebook__proof"><Label color="mustard">OTHER EVIDENCE / NOTED</Label><Handwriting>{['₹15,000 cash prize — functional prosthetic arm at an inter-college event', '600+ programming problems solved on SkillRack', 'DSA Using Java — Infosys Springboard', 'Programming in Java — NPTEL / Cambridge English', 'Elite in 3 NPTEL courses']}</Handwriting></section>
        <div className="casebook__banner">YOU FOUND THE RIGHT PLACE.</div>
        <div className="casebook__contact"><span>HAVE A QUESTION FOR THE SUBJECT?</span><div><a href="mailto:sherwinjclitus@gmail.com">sherwinjclitus@gmail.com</a><a href="tel:+916385900845">+91 63859 00845</a><a href="https://www.linkedin.com/in/sherwin-j-c-053578341/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/SherwinjClitus" target="_blank" rel="noreferrer">GitHub</a><a href="https://leetcode.com/u/sherwinj/" target="_blank" rel="noreferrer">LeetCode</a></div></div>
        <span className="casebook__end">END OF CURRENT FILE / INVESTIGATION CONTINUES</span>
      </PaperBackground>
    </article>
  </main>
}
