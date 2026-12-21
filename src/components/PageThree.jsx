import { CipherColumn, HandArrow, HandCircle, HandUnderline, Handwriting, Label, PaperBackground, Redact, RoughFilter, Scrawl, Tape } from './NotebookParts.jsx'
import './PageThree.css'

export default function PageThree() {
  return <div className="notebook-page notebook-page--three" aria-label="Notebook page three: experience, education, and contact">
    <PaperBackground>
      <RoughFilter /><CipherColumn side="left" /><CipherColumn side="right" />
      <div className="page-three__paper-head"><span>PERSONAL NOTES / CONTINUED</span><span>KEEP THIS PAGE</span></div>
      <Label color="mustard" className="page-three__label">DRAFT / FIRST INTRODUCTION</Label>
      <Scrawl size="lg" className="page-three__title">A FEW FACTS</Scrawl>
      <Tape rotate={-6} width="24%" color="#c6b34e" className="page-three__tape" />
      <div className="page-three__letter">
        <Handwriting startIndex={1}>{['I’m Sherwin J Clitus, an aspiring full stack', 'developer in Chennai. I build web applications', 'with JavaScript, React, Node.js, Express,', 'MongoDB and SQL. I like solving the parts', 'that are not obvious at first.']}</Handwriting>
        <div className="page-three__redaction"><span>From the notes:</span> <Redact width="25%" /> <span>work it through.</span></div>
      </div>
      <HandCircle className="page-three__cgpa">8.18 / 10</HandCircle>
      <HandArrow className="page-three__arrow" />
      <section className="page-three__experience">
        <Label color="teal">FIELD RECORD / EXPERIENCE</Label>
        <article><b>JUN 2025</b><p>Software Development Intern / Aptitude Guru Hem</p><small>Responsive web pages · HTML · CSS · JavaScript</small></article>
        <article><b>MAR 2024</b><p>Intern / ISRO Propulsion Complex, Mahendragiri</p><small>Telemetry · sensors · automation · instrumentation · rocket engine testing</small></article>
      </section>
      <section className="page-three__education">
        <Label color="red">EDUCATION / RECORD CHECK</Label>
        <p>B.E. Electronics &amp; Communication Engineering</p><small>St. Joseph’s Institute of Technology, Chennai / 2022–2026</small>
        <p>Higher Secondary (12th) / 76%</p><small>The Rajas International School / 2021–2022</small>
      </section>
      <section className="page-three__awards">
        <Label color="green">OTHER EVIDENCE</Label>
        <Handwriting>{['₹15,000 prize — functional prosthetic arm', '600+ programming problems on SkillRack', 'DSA with Java / Infosys Springboard', 'Java / NPTEL · Cambridge English', 'Elite in 3 NPTEL courses']}</Handwriting>
      </section>
      <div className="page-three__banner">YOU FOUND THE RIGHT PLACE.</div>
      <HandUnderline className="page-three__contact-line">Find me / say hello</HandUnderline>
      <div className="page-three__contact"><a href="mailto:sherwinjclitus@gmail.com">sherwinjclitus@gmail.com</a><a href="https://www.linkedin.com/in/sherwin-j-c-053578341/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://github.com/SherwinjClitus" target="_blank" rel="noreferrer">GitHub</a><a href="https://leetcode.com/u/sherwinj/" target="_blank" rel="noreferrer">LeetCode</a><a href="tel:+916385900845">+91 63859 00845</a></div>
      <div className="page-three__page-number">3 / 3</div>
    </PaperBackground>
  </div>
}
