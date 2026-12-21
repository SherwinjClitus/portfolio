import { useEffect, useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import rough from 'roughjs/bundled/rough.esm.js'
import { cipherGlyphs } from '../assets.js'
import './NotebookParts.css'

function stableHash(value) {
  return [...String(value)].reduce((seed, character) => ((seed * 31) + character.charCodeAt(0)) >>> 0, 17)
}

export function RoughFilter() {
  return (
    <svg className="shared-filters" aria-hidden="true">
      <filter id="paper-ink-rough" x="-10%" y="-10%" width="120%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.055" numOctaves="2" seed="9" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.7" />
      </filter>
    </svg>
  )
}

export function PaperBackground({ children }) {
  return <div className="paper-background"><div className="paper-ledger" /><div className="paper-stains" /><div className="paper-grain" />{children}</div>
}

export function Tape({ rotate = -3, width = '24%', color = '#d0b94f', className = '' }) {
  return <span className={`tape ${className}`} aria-hidden="true" style={{ '--tape-rotate': `${rotate}deg`, '--tape-width': width, '--tape-color': color }} />
}

export function Label({ color = 'red', children, className = '', rotate }) {
  const rotation = rotate ?? (stableHash(children) % 17) - 8
  return <span className={`strip-label strip-label--${color} ${className}`} style={{ '--label-rotation': `${rotation}deg` }}>{children}</span>
}

export function Scrawl({ children, size = 'md', className = '' }) {
  const reduceMotion = useReducedMotion()
  const letters = String(children).split('')
  const seed = stableHash(children)
  return <motion.span className={`scrawl scrawl--${size} ${className}`} initial={reduceMotion ? false : { clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 0.55, ease: 'easeOut' }}>{letters.map((letter, index) => {
    const value = (seed + index * 47) % 101
    if (letter === ' ') return <span key={index} className="scrawl__space">&nbsp;</span>
    return <span key={index} className="scrawl__letter" style={{ '--letter-angle': `${(value % 11) - 5}deg`, '--letter-lift': `${((value * 3) % 9) - 4}px`, '--letter-scale': `${85 + ((value * 7) % 46)}%` }}>{letter}</span>
  })}</motion.span>
}

export function Handwriting({ children, className = '', startIndex = 0 }) {
  const lines = Array.isArray(children) ? children : String(children).split('\n')
  const reduceMotion = useReducedMotion()
  const words = lines.flatMap((line) => String(line).trim().split(/\s+/).filter(Boolean))
  const seed = stableHash(words.join(' ') + startIndex)
  const crossed = new Set(words.length > 3 ? [Math.floor(words.length * 0.34), ...(words.length > 11 ? [Math.floor(words.length * 0.71)] : [])] : [])
  const blacked = words.length > 6 ? Math.floor(words.length * 0.54) : -1
  const rewritten = words.length > 8 ? words.length - 2 : -1
  let cursor = 0
  return <div className={`handwriting ${className}`}>{lines.map((line, lineIndex) => <motion.span className="handwriting__line" key={`${lineIndex}-${line}`} initial={reduceMotion ? false : { clipPath: 'inset(0 100% 0 0)' }} whileInView={{ clipPath: 'inset(0 0% 0 0)' }} viewport={{ once: true }} transition={{ duration: 0.48, delay: lineIndex * 0.08 }}>{String(line).split(/(\s+)/).map((part, partIndex) => {
    if (/^\s+$/.test(part)) return <span key={partIndex} className="handwriting__space">{part}</span>
    const index = cursor++
    const value = (seed + index * 37) % 101
    const pen = index % 3
    const isBlack = index === blacked
    const isRewrite = index === rewritten
    return <span key={partIndex} aria-label={isBlack ? `${part}, marked out` : undefined} className={`handwriting__word handwriting__word--pen-${pen}${crossed.has(index) ? ' handwriting__word--crossed' : ''}${isBlack ? ' handwriting__word--blacked' : ''}${isRewrite ? ' handwriting__word--rewritten' : ''}`} style={{ '--word-angle': `${(value % 11) - 5}deg`, '--word-lift': `${((value * 3) % 9) - 4}px`, '--word-size': `${85 + ((value * 7) % 46)}%` }}>
      {isRewrite && <i className="handwriting__rewrite">{part}</i>}{part}{isBlack && <i className="handwriting__ink" aria-hidden="true" />}
    </span>
  })}</motion.span>)}</div>
}

export function Redact({ width = '32%', className = '' }) {
  return <span className={`redact ${className}`} style={{ '--redact-width': width }} aria-label="redacted"><i /><i /><i /></span>
}

function RoughMark({ type = 'ellipse', children, className = '', color = '#171713' }) {
  const hostRef = useRef(null)
  const svgRef = useRef(null)
  const isInView = useInView(hostRef, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!isInView || !hostRef.current || !svgRef.current) return
    const host = hostRef.current
    const svg = svgRef.current
    const width = Math.max(host.clientWidth, 40)
    const height = Math.max(host.clientHeight, 28)
    svg.setAttribute('viewBox', `0 0 ${width} ${height}`)
    svg.replaceChildren()
    const drawing = rough.svg(svg)
    const options = { stroke: color, strokeWidth: 2.3, roughness: 1.45, bowing: 1.8, seed: 15, disableMultiStroke: false }
    let node
    if (type === 'ellipse') node = drawing.ellipse(width * 0.51, height * 0.52, width * 0.9, height * 0.78, options)
    else if (type === 'underline') node = drawing.line(width * 0.04, height * 0.72, width * 0.95, height * 0.48, options)
    else {
      const group = drawing.linearPath([[width * 0.08, height * 0.7], [width * 0.86, height * 0.32]], options)
      const headA = drawing.line(width * 0.86, height * 0.32, width * 0.68, height * 0.3, options)
      const headB = drawing.line(width * 0.86, height * 0.32, width * 0.76, height * 0.5, options)
      group.append(headA, headB)
      node = group
    }
    svg.append(node)
    if (!reduceMotion) svg.classList.add('rough-mark--drawn')
  }, [color, isInView, reduceMotion, type])

  return <span className={`rough-mark rough-mark--${type} ${className}`} ref={hostRef}><span className="rough-mark__content">{children}</span><svg ref={svgRef} className="rough-mark__svg" aria-hidden="true" /></span>
}

export function HandCircle(props) { return <RoughMark type="ellipse" {...props} /> }
export function HandArrow(props) { return <RoughMark type="arrow" {...props} /> }
export function HandUnderline(props) { return <RoughMark type="underline" {...props} /> }

export function Polaroid({ art, caption, className = '' }) {
  return <figure className={`polaroid ${className}`}><div className="polaroid__art" dangerouslySetInnerHTML={{ __html: art }} /><figcaption>{caption}</figcaption></figure>
}

export function ChatBox({ lines, className = '' }) {
  const reduceMotion = useReducedMotion()
  return <div className={`chat-box ${className}`}>
    <div className="chat-box__bar"><i /><i /><i /><span>SESSION LOG / LOCAL</span></div>
    {lines.map((line, index) => <motion.p key={`${line.user}-${index}`} initial={reduceMotion ? false : { opacity: 0.35, x: 2 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.06, duration: 0.2 }}><b>{line.user}</b><span>{line.text}</span></motion.p>)}
  </div>
}

export function CipherColumn({ side = 'left' }) {
  return <div className={`cipher-column cipher-column--${side}`} aria-hidden="true">{Array.from({ length: 32 }, (_, index) => <svg key={index} viewBox="0 0 18 18"><path d={cipherGlyphs[(index + (side === 'right' ? 8 : 0)) % cipherGlyphs.length]} /></svg>)}</div>
}
