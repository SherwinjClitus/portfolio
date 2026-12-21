export const mapArt = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" role="img" aria-label="Hand-drawn project relationship map">
  <defs>
    <filter id="ink"><feTurbulence baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2"/></filter>
    <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0v28" fill="none" stroke="#79b49a" stroke-width="1" opacity=".6"/></pattern>
  </defs>
  <rect width="640" height="420" fill="#28332c"/><rect width="640" height="420" fill="url(#grid)"/>
  <g fill="none" stroke="#d5dbbf" stroke-width="3" filter="url(#ink)">
    <path d="M38 348 94 250 159 285 201 151 277 183 331 80 395 116 461 62 562 106"/>
    <path d="M52 84 118 132 184 110 245 224 322 213 399 279 487 228 582 302" stroke-dasharray="8 6"/>
    <path d="M83 374 181 333 266 358 350 302 452 344 560 359" stroke="#b8ca62"/>
  </g>
  <g fill="#a63f32" stroke="#ede8cf" stroke-width="3" font-family="monospace" font-size="17" text-anchor="middle">
    <circle cx="94" cy="250" r="17"/><text x="94" y="256" fill="#fff" stroke="none">01</text>
    <circle cx="331" cy="80" r="17"/><text x="331" y="86" fill="#fff" stroke="none">02</text>
    <circle cx="487" cy="228" r="17"/><text x="487" y="234" fill="#fff" stroke="none">03</text>
  </g>
  <g fill="#e7e2ca" font-family="monospace" font-size="12" letter-spacing="1"><text x="30" y="36">SYSTEMS / ROUTES / CONNECTIONS</text><text x="395" y="399">CHENNAI · 13.08°N</text></g>
  <path d="M23 21 620 19 623 400 26 403Z" fill="none" stroke="#e5dfca" stroke-width="2" opacity=".7"/>
</svg>`

export const mailArt = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" role="img" aria-label="MailFlow inbox sketch">
  <rect width="400" height="270" fill="#eee8d2"/>
  <path d="M18 21 383 18 380 247 20 250Z" fill="#d6ddc3" stroke="#233128" stroke-width="3"/>
  <path d="M19 65h362M19 110h362M19 155h362M19 200h362" stroke="#78ac8d" stroke-width="2"/>
  <g fill="#27332b" font-family="monospace" font-size="15"><text x="35" y="49">OUTBOX / DELIVERY TRACE</text><text x="34" y="96">01  campaign queued</text><text x="34" y="141">02  batch processed</text><text x="34" y="186">03  consent checked</text><text x="34" y="232">04  message delivered</text></g>
  <path d="m312 78 25 18-27 14m-1 34 25 18-27 14m-7 33 25 18-27 14" fill="none" stroke="#a64032" stroke-width="5"/>
</svg>`

export const schoolArt = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 270" role="img" aria-label="School Connect dashboard sketch">
  <rect width="400" height="270" fill="#e8e3ce"/>
  <path d="M18 19 382 21 378 251 21 248Z" fill="#c9d8c0" stroke="#25352a" stroke-width="3"/>
  <path d="M18 57h364M105 57v193M20 114h360M20 174h360" stroke="#72a485" stroke-width="2"/>
  <g fill="#26352b" font-family="monospace" font-size="14"><text x="31" y="45">SCHOOL / DASHBOARD</text><text x="31" y="93">TEACHER</text><text x="125" y="93">ASSIGNMENTS</text><text x="31" y="151">STUDENT</text><text x="125" y="151">SUBMISSIONS</text><text x="31" y="211">AI ASSISTANT</text><text x="125" y="211">FEEDBACK / MARKS</text></g>
  <g fill="#a64032"><circle cx="350" cy="91" r="10"/><circle cx="350" cy="150" r="10"/><circle cx="350" cy="209" r="10"/></g>
</svg>`

export const cipherGlyphs = [
  'M3 3h12v2H7v4h7v2H7v4h8v2H3z', 'M3 15 14 3M4 6l10 9', 'M3 4h11M8 4v11m-4 0h10',
  'M4 3v12h10M4 9h8', 'M3 4q6-3 11 0v9q-5-3-11 0z', 'M3 3l6 6-6 6m6-12 6 6-6 6',
  'M4 4h10v10H4zM6 6v6m3-6v6m3-6v6', 'M4 4q9 0 9 5t-9 5', 'M3 5h11M8 5v10m-5-3 5-3 6 3',
  'M4 4l10 10M14 4 4 14M8 2v14', 'M3 4h12v10H3zM5 7h8M5 10h5', 'M8 3v12M3 6h10M4 12h9',
  'M4 3v12m0-6h9m0-6v12', 'M3 3q11 0 11 6t-11 6', 'M3 4l5 5-5 5m6-10 5 5-5 5',
  'M4 4h10v10H4zM2 7h14M7 2v14', 'M3 4h12M3 9h8M3 14h12', 'M4 3 8 8l6-5M8 8v7m-5 0h11',
  'M3 3h11v12H3zM6 6h5M6 9h5M6 12h3', 'M3 4q5 7 11 0M3 13q5-7 11 0',
]
