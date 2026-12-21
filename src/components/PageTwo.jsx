import { mailArt } from '../assets.js'
import { CipherColumn, HandArrow, HandCircle, HandUnderline, Handwriting, Label, PaperBackground, Polaroid, Redact, RoughFilter, Scrawl, Tape } from './NotebookParts.jsx'
import './PageTwo.css'

const skillGroups = [
  { label: 'LANGUAGES', items: 'Java · JavaScript · SQL · Python · C++', color: 'red' },
  { label: 'FRONT END', items: 'React.js · HTML5 · CSS3 · Tailwind CSS · Material UI · Vite · responsive design', color: 'teal' },
  { label: 'BACK END', items: 'Node.js · Express.js · REST APIs · JWT authentication', color: 'green' },
  { label: 'DATA / TOOLS', items: 'MongoDB · Mongoose · MySQL · Git · GitHub · VS Code · npm · Postman · Axios · Nodemailer', color: 'mustard' },
]

export default function PageTwo() {
  return <div className="notebook-page notebook-page--two" aria-label="Notebook page two: skills and tools">
    <PaperBackground>
      <RoughFilter /><CipherColumn side="left" /><CipherColumn side="right" />
      <div className="page-two__ledger-head"><span>WEEK ENDED _________</span><span>ACCOUNT NO. / 001</span></div>
      <Label color="red" className="page-two__label">TECHNICAL FINGERPRINT</Label>
      <Scrawl size="lg" className="page-two__title">WHAT I USE</Scrawl>
      <Handwriting className="page-two__question">{['What does the tool know?', 'What can it help you make?']}</Handwriting>
      <HandCircle className="page-two__circle">start with a problem</HandCircle>
      <div className="page-two__groups">{skillGroups.map((group, index) => <article className={`skill-slip skill-slip--${index + 1}`} key={group.label}>
        <Tape rotate={index % 2 ? 3 : -2} width="35%" color={index % 2 ? '#c9b34d' : '#d2c37c'} />
        <Label color={group.color}>{group.label}</Label>
        <Handwriting startIndex={index + 1}>{group.items}</Handwriting>
        {index === 1 && <Redact width="21%" className="skill-slip__redact" />}
      </article>)}</div>
      <Polaroid art={mailArt} caption="small pieces, connected" className="page-two__polaroid" />
      <Label color="teal" className="page-two__core-label">CORE CONCEPTS</Label>
      <Handwriting className="page-two__core">{['Data structures + algorithms', 'OOP / DBMS / state', 'Authentication / APIs']}</Handwriting>
      <HandArrow className="page-two__arrow" />
      <HandUnderline className="page-two__underline">learn it / build it / make it work</HandUnderline>
      <div className="page-two__scribble">600+<br /><span>problems solved</span></div>
      <div className="page-two__page-number">2 / 3</div>
    </PaperBackground>
  </div>
}
