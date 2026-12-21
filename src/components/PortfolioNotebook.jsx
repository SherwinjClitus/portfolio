import { mapArt, mailArt, schoolArt } from '../assets.js'
import { ChatBox, CipherColumn, HandArrow, HandCircle, HandUnderline, Handwriting, Label, PaperBackground, Polaroid, Redact, RoughFilter, Scrawl, Tape } from './NotebookParts.jsx'
import './PortfolioNotebook.css'
import './PortfolioNotebookRough.css'

export default function PortfolioNotebook() {
  return <main className="notebook-scroll">
    <article className="casebook-sheet" aria-label="Sherwin J Clitus personal notebook">
      <PaperBackground>
        <RoughFilter /><CipherColumn side="left" /><CipherColumn side="right" />
        <div className="casebook__fileline">SUBJECT FILE / 001 <span>CHENNAI · INDIA</span></div>
        <div className="casebook__printlines"><span>TOTAL THIS WEEK</span><span>CASH</span><span>PAYROLL</span><span>ACCOUNT NO.</span></div>
        <Label color="teal" className="casebook__subject">SHERWIN J CLITUS</Label>
        <Scrawl size="lg" className="casebook__title">THE BUILDER</Scrawl>
        <div className="casebook__question">?</div>
        <Tape rotate={-5} width="19%" color="#cdb94c" className="casebook__tape-a" />
        <Handwriting className="casebook__bio">{['Aspiring full stack developer. Chennai.', 'JavaScript / React / Node / Express / MongoDB / SQL.', 'I like responsive interfaces, secure APIs,', 'and finding how all the separate parts connect.']}</Handwriting>
        <HandCircle className="casebook__coordinates">13.08° N</HandCircle>
        <Tape rotate={6} width="12%" color="#bfa947" className="casebook__tape-b" />
        <Polaroid art={mapArt} caption="routes between an idea and a working system" className="casebook__map" />
        <Tape rotate={-8} width="11%" color="#cdb94c" className="casebook__tape-c" />
        <HandArrow className="casebook__map-arrow" />
        <p className="casebook__margin-note">follow the<br />connections →</p>
        <div className="casebook__doodle casebook__doodle--question">???</div>
        <div className="casebook__doodle casebook__doodle--face">: /</div>

        <Label color="red" className="casebook__projects-label">PROJECTS / 02 FOUND</Label>
        <Tape rotate={4} width="13%" color="#c5af49" className="casebook__tape-d" />
        <div className="casebook__project-scribble"><Scrawl size="md">LOOK CLOSER</Scrawl><HandUnderline>details matter</HandUnderline></div>
        <Polaroid art={schoolArt} caption="teacher / student / learning" className="casebook__school-art" />
        <Tape rotate={-7} width="10%" color="#d1bd68" className="casebook__tape-e" />
        <div className="project-note project-note--school">
          <Tape rotate={-4} width="30%" color="#c5af49" />
          <span className="project-note__id">FILE 01 / NOV 2026</span>
          <h2>Smart School Connect</h2>
          <p className="project-note__type">AI SCHOOL MANAGEMENT / REACT · NODE · MONGODB</p>
          <Handwriting>{['role-based teacher + student dashboards', 'JWT / bcrypt / secure REST APIs', 'homework, submissions, feedback, marks', 'deadlines + Ask School AI + chatbot']}</Handwriting>
          <Redact width="29%" />
        </div>
        <Polaroid art={mailArt} caption="queue / deliver / recover" className="casebook__mail-art" />
        <div className="project-note project-note--mail">
          <Tape rotate={5} width="27%" color="#ceb95f" />
          <span className="project-note__id">FILE 02 / DEC 2026</span>
          <h2>MailFlow</h2>
          <p className="project-note__type">BULK EMAIL / REACT · NODE · MONGODB ATLAS · BREVO</p>
          <Handwriting>{['contacts / campaigns / audience segments', 'persistent queues / batches / rate limits', 'delivery tracking + restart recovery', 'consent checks + campaign scheduling']}</Handwriting>
        </div>
        <div className="casebook__strike">NO SHORTCUTS</div>

        <Tape rotate={-5} width="13%" color="#c2ae4c" className="casebook__tape-f" />
        <Label color="mustard" className="casebook__tools-label">TOOLS LEFT BEHIND</Label>
        <div className="casebook__skills">
          <div><b>LANG</b><Handwriting>Java · JavaScript · SQL · Python · C++</Handwriting></div>
          <div><b>FRONT</b><Handwriting>React · HTML5 · CSS3 · Tailwind · Material UI · Vite</Handwriting></div>
          <div><b>BACK</b><Handwriting>Node · Express · REST · JWT</Handwriting></div>
          <div><b>DATA</b><Handwriting>MongoDB · Mongoose · MySQL · Git · GitHub · Postman · Axios · Nodemailer</Handwriting></div>
          <div className="casebook__core">DSA / OOP / DBMS / AUTH / STATE MANAGEMENT</div>
        </div>
        <HandCircle className="casebook__sixhundred">600+<small>problems solved</small></HandCircle>
        <div className="casebook__doodle casebook__doodle--tally">|||| / |||</div>

        <Tape rotate={6} width="11%" color="#cdb94c" className="casebook__tape-g" />
        <Label color="green" className="casebook__trail-label">DATES / PLACES / PROOF</Label>
        <div className="casebook__trail">
          <p><b>JUN 2025</b> Software Development Intern / Aptitude Guru Hem <i>Responsive pages · HTML · CSS · JavaScript</i></p>
          <p><b>MAR 2024</b> Intern / ISRO Propulsion Complex, Mahendragiri <i>Telemetry · sensors · automation · instrumentation · rocket engine testing</i></p>
          <p><b>2022—2026</b> B.E. Electronics &amp; Communication / St. Joseph’s Institute of Technology, Chennai <i>CGPA 8.18 / 10</i></p>
          <p><b>2021—2022</b> Higher Secondary / The Rajas International School <i>76 percent</i></p>
        </div>
        <div className="casebook__awards"><Label color="red">EVIDENCE</Label><Handwriting>{['₹15,000 prize / functional prosthetic arm', 'DSA Java · Infosys / Java · NPTEL', 'Cambridge English / Elite in 3 NPTEL courses']}</Handwriting></div>
        <Tape rotate={-4} width="12%" color="#c9b44e" className="casebook__tape-h" />
        <div className="casebook__doodle casebook__doodle--star">✳</div>
        <div className="casebook__doodle casebook__doodle--boxes">□ × □</div>
        <ChatBox lines={[
          { user: 'SJC', text: '600+ programming problems logged.' },
          { user: 'NOTE', text: 'prosthetic arm / inter-college / ₹15,000.' },
        ]} className="casebook__chat" />
        <div className="casebook__banner">YOU FOUND THE RIGHT PLACE.</div>
        <div className="casebook__contact"><span>FIND ME / SAY HELLO</span><div><a href="mailto:sherwinjclitus@gmail.com">EMAIL</a><a href="tel:+916385900845">+91 63859 00845</a><a href="https://www.linkedin.com/in/sherwin-j-c-053578341/" target="_blank" rel="noreferrer">LINKEDIN</a><a href="https://github.com/SherwinjClitus" target="_blank" rel="noreferrer">GITHUB</a><a href="https://leetcode.com/u/sherwinj/" target="_blank" rel="noreferrer">LEETCODE</a></div></div>
        <span className="casebook__end">END OF FILE / NOT THE END OF THE STORY</span>
      </PaperBackground>
    </article>
  </main>
}
