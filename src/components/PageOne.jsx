import { mapArt, schoolArt } from '../assets.js'
import { CipherColumn, ChatBox, HandArrow, HandCircle, HandUnderline, Handwriting, Label, PaperBackground, Polaroid, Redact, RoughFilter, Scrawl, Tape } from './NotebookParts.jsx'
import './PageOne.css'

export default function PageOne() {
  return <div className="notebook-page notebook-page--one" aria-label="Notebook page one: profile and project map">
    <PaperBackground>
      <RoughFilter />
      <CipherColumn side="left" /><CipherColumn side="right" />
      <div className="page-one__topnote"><span>FILE 001</span><span>WHO LEFT THIS HERE?</span></div>
      <Tape rotate={-4} width="22%" color="#cfbd55" className="page-one__tape-top" />
      <Label color="teal" className="page-one__label">SUBJECT / SHERWIN J CLITUS</Label>
      <Scrawl size="lg" className="page-one__title">THE BUILDER</Scrawl>
      <Handwriting className="page-one__intro" startIndex={2}>{['Aspiring full stack developer.', 'Chennai, India.']}</Handwriting>
      <HandCircle className="page-one__circle">13.08° N</HandCircle>
      <HandArrow className="page-one__arrow" />
      <p className="page-one__side-note">follows the<br />connections →</p>

      <Polaroid art={mapArt} caption="routes between an idea and a working system" className="page-one__map" />
      <Label color="red" className="page-one__marker page-one__marker--a">01 / SCHOOL CONNECT</Label>
      <Label color="red" className="page-one__marker page-one__marker--b">02 / MAILFLOW</Label>
      <HandCircle className="page-one__map-circle">the work leaves a trail</HandCircle>
      <Tape rotate={7} width="18%" color="#c6a949" className="page-one__tape-middle" />

      <Polaroid art={schoolArt} caption="smart school connect / access + learning" className="page-one__school" />
      <ChatBox lines={[
        { user: 'SJC', text: 'role-based access, teacher to student.' },
        { user: 'NOTE', text: 'assignments / feedback / deadlines.' },
        { user: 'TRACE', text: 'AI helper joined the conversation.' },
      ]} className="page-one__chat" />
      <Label color="mustard" className="page-one__evidence">PROJECT FILES / 2 FOUND</Label>
      <Handwriting className="page-one__bottom-note">{['React on the surface.', 'systems underneath.']}</Handwriting>
      <Redact width="31%" className="page-one__redact" />
      <div className="page-one__page-number">1 / 3</div>
    </PaperBackground>
  </div>
}
