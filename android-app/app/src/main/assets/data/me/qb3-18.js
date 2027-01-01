window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q18',
  unit: 'QB-3',
  code: 'QB3-Q18',
  marks: 7,
  title: 'Centrifugal (Flyball) Tachometer',
  keywords: 'Centrifugal tachometer flyball F = m omega squared r spring sliding sleeve lever sector pinion pointer non-uniform scale 40000 rpm gearbox calibration',
  diagrams: [
    {
      title: 'Centrifugal Flyball Tachometer Mechanism & Scale Dial',
      caption: 'Fig. 3.18: Driven shaft & spindle spinning two hinged flyballs against a helical compression spring, raising a sliding sleeve and lever-sector-pinion pointer over a dial (range up to ~40,000 rpm)',
      drawSteps: [
        'Draw the vertical central Spindle coupled to the Driven Shaft at bottom (optionally via range-changing gearbox), topped by a rotating Pivot head.',
        'Draw the two hinged Flyballs on pivoted links (bottom collar attached to a Sliding Sleeve guided around the spindle) compressed by a Helical Return Spring.',
        'Couple the sliding sleeve groove via a bellcrank Lever, toothed Sector gear, and Pinion driving the Pointer across the calibrated rpm scale.',
        'Add the right-hand force equilibrium inset (F = mω²r -> ω² non-uniformity, range gearing to 40,000 rpm, strobe calibration) plus 10+ crisp labels.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb318-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb318-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">CENTRIFUGAL (FLYBALL) TACHOMETER MECHANISM</text>

        <!-- Step 1: Input Shaft, Vertical Rotating Spindle & Pivot Crown -->
        <g data-step="1">
          <!-- Input Driven Shaft + Range Gearbox Block at Bottom -->
          <rect x="296" y="454" width="60" height="34" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <text x="326" y="476" text-anchor="middle" font-size="10" font-weight="700">Gearbox</text>
          <rect x="316" y="488" width="20" height="34" fill="url(#qb318-hatch)" stroke="#0f172a" stroke-width="2"/>
          <!-- Rotation Arrow on Input Shaft -->
          <path d="M 300 506 Q 326 520 352 506" fill="none" stroke="#0F766E" stroke-width="2" marker-end="url(#qb318-arr)"/>

          <!-- Main Vertical Rotating Spindle -->
          <rect x="318" y="96" width="16" height="358" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <!-- Top Pivot Collar -->
          <rect x="304" y="92" width="44" height="18" rx="4" fill="#475569" stroke="#0f172a" stroke-width="1.8"/>
        </g>

        <!-- Step 2: Flyballs, Hinged Links, Helical Spring & Sliding Sleeve -->
        <g data-step="2">
          <!-- Helical Spring coiled around upper spindle -->
          <polyline points="310,120 342,130 310,140 342,150 310,160 342,170 310,180 342,190" fill="none" stroke="#b45309" stroke-width="2.6"/>

          <!-- Two Hinged Flyball Links opening outward -->
          <line x1="304" y1="101" x2="236" y2="210" stroke="#0f172a" stroke-width="3.2"/>
          <line x1="348" y1="101" x2="416" y2="210" stroke="#0f172a" stroke-width="3.2"/>
          <line x1="236" y1="210" x2="310" y2="296" stroke="#0f172a" stroke-width="3"/>
          <line x1="416" y1="210" x2="342" y2="296" stroke="#0f172a" stroke-width="3"/>

          <!-- Left & Right Heavy Flyballs -->
          <circle cx="236" cy="210" r="20" fill="#d97706" fill-opacity="0.88" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="416" cy="210" r="20" fill="#d97706" fill-opacity="0.88" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Centrifugal Outward Force Arrows F = mω²r -->
          <line x1="216" y1="210" x2="184" y2="210" stroke="#dc2626" stroke-width="2.2" marker-end="url(#qb318-arr)"/>
          <line x1="436" y1="210" x2="468" y2="210" stroke="#dc2626" stroke-width="2.2" marker-end="url(#qb318-arr)"/>

          <!-- Sliding Sleeve Collar around Spindle -->
          <rect x="298" y="290" width="56" height="36" rx="4" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
          <rect x="292" y="302" width="68" height="12" fill="#475569" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="282" y1="322" x2="282" y2="282" stroke="#0F766E" stroke-width="2" marker-end="url(#qb318-arr)"/>
        </g>

        <!-- Step 3: Lever, Toothed Sector, Pinion, Pointer & Scale Dial (Right of Spindle) -->
        <g data-step="3">
          <!-- Bellcrank / Lever engaged in Sleeve Collar Groove -->
          <circle cx="434" cy="308" r="6" fill="#0f172a"/>
          <polyline points="360,308 434,308 476,254" fill="none" stroke="#0f172a" stroke-width="3.2"/>

          <!-- Toothed Sector Gear & Meshed Pinion -->
          <path d="M 476 254 A 46 46 0 0 1 512 290 L 468 290 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="526" cy="272" r="14" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <circle cx="526" cy="272" r="4" fill="#0f172a"/>

          <!-- Graduated Dial Scale & Pointer -->
          <path d="M 464 166 A 92 92 0 0 1 598 166" fill="none" stroke="#0f172a" stroke-width="3"/>
          <text x="468" y="154" font-size="9.5" font-weight="700">0</text>
          <text x="530" y="130" text-anchor="middle" font-size="9.5" font-weight="700">2000</text>
          <text x="598" y="154" font-size="9.5" font-weight="700" fill="#dc2626">4000 (rpm)</text>
          <polygon points="522,274 530,274 568,162" fill="#dc2626"/>
          <text x="530" y="218" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">Scale (&omega;&sup2;)</text>
        </g>

        <!-- Step 4: Right-Side Formulas, Characteristics & Calibration Card -->
        <g data-step="4">
          <rect x="618" y="64" width="262" height="456" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="749" y="92" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Theory &amp; Operating Specs</text>
          <text x="749" y="122" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">F = m &middot; &omega;&sup2; &middot; r</text>
          <text x="749" y="144" text-anchor="middle" font-size="10.5" fill="#475569">Spring force balances radial pull</text>

          <line x1="636" y1="164" x2="862" y2="164" stroke="#cbd5e1"/>
          <text x="632" y="190" font-size="10.8" font-weight="700" fill="#dc2626">&bull; Non-Uniform Scale (&omega;&sup2;):</text>
          <text x="640" y="208" font-size="10.2">Crowded at low speeds unless</text>
          <text x="640" y="224" font-size="10.2">linearised via cam/profile spring.</text>

          <text x="632" y="254" font-size="10.8" font-weight="700" fill="#0F766E">&bull; Direction &amp; Range:</text>
          <text x="640" y="272" font-size="10.2">Reads either CW or CCW spin,</text>
          <text x="640" y="288" font-size="10.2">but cannot tell direction!</text>
          <text x="640" y="306" font-size="10.2">Multi-range gearbox &rarr; ~40,000 rpm.</text>

          <text x="632" y="336" font-size="10.8" font-weight="700" fill="#b45309">&bull; Calibration:</text>
          <text x="640" y="354" font-size="10.2">Compare against standard digital</text>
          <text x="640" y="370" font-size="10.2">tachometer or stroboscope.</text>

          <rect x="634" y="400" width="230" height="98" rx="6" fill="#ffffff" stroke="#0F766E"/>
          <text x="749" y="424" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">Summary</text>
          <text x="749" y="446" text-anchor="middle" font-size="10.2">Merits: No power, rugged, continuous</text>
          <text x="749" y="464" text-anchor="middle" font-size="10.2">Limits: Shaft load, low-speed sluggish</text>
          <text x="749" y="482" text-anchor="middle" font-size="10.2">Uses: Engines, turbines, governors</text>
        </g>

        <!-- Step 5: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="168" y1="84" x2="304" y2="98" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="72" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="88" text-anchor="middle">Top Pivot Collar</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="138" x2="310" y2="146" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="126" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="142" text-anchor="middle" fill="#b45309">Helical Control Spring</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="194" x2="218" y2="206" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="182" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="198" text-anchor="middle" fill="#b45309">2 Rotating Flyballs</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="252" x2="256" y2="232" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="240" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="256" text-anchor="middle">Hinged Links &amp; Spindle</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="312" x2="298" y2="310" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="300" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="316" text-anchor="middle" fill="#0F766E">Sliding Sleeve Collar</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="368" x2="424" y2="312" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="356" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="372" text-anchor="middle">Lever, Sector &amp; Pinion</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="424" x2="548" y2="178" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="412" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="428" text-anchor="middle" fill="#dc2626">Pointer &amp; RPM Scale</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="482" x2="316" y2="496" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="470" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="486" text-anchor="middle" fill="#0F766E">Input Shaft &amp; Gearbox</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: CENTRIFUGAL FLYBALL TACHOMETER</text>
        <rect x="242" y="90" width="16" height="360" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
        <line x1="250" y1="100" x2="170" y2="200" stroke="#0f172a" stroke-width="3"/><line x1="250" y1="100" x2="330" y2="200" stroke="#0f172a" stroke-width="3"/>
        <line x1="170" y1="200" x2="235" y2="290" stroke="#0f172a" stroke-width="2.5"/><line x1="330" y1="200" x2="265" y2="290" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="170" cy="200" r="18" fill="#d97706" stroke="#0f172a"/><circle cx="330" cy="200" r="18" fill="#d97706" stroke="#0f172a"/>
        <polyline points="238,125 262,140 238,155 262,170 238,185 262,200" fill="none" stroke="#b45309" stroke-width="2.5"/>
        <rect x="225" y="282" width="50" height="28" fill="#94a3b8" stroke="#0f172a"/>
        <polyline points="275,296 390,296 440,245" fill="none" stroke="#0f172a" stroke-width="3"/>
        <circle cx="465" cy="230" r="14" fill="#fef3c7" stroke="#0f172a"/>
        <path d="M 410 150 A 75 75 0 0 1 540 150" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <line x1="465" y1="230" x2="505" y2="145" stroke="#dc2626" stroke-width="3"/>
        <text x="480" y="122" text-anchor="middle" font-weight="700">Pointer &amp; Scale</text>
        <text x="340" y="275" font-weight="600">Lever + Sector + Pinion</text>
        <text x="250" y="476" text-anchor="middle" font-weight="700">Driven Shaft + Gearbox</text>
        <text x="690" y="210" text-anchor="middle" font-size="15" font-weight="700">F = m &middot; &omega;&sup2; &middot; r</text>
        <text x="690" y="245" text-anchor="middle" font-size="12">Non-uniform &omega;&sup2; scale</text>
        <text x="690" y="275" text-anchor="middle" font-size="12">Range up to ~40,000 rpm</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Construction & Working Equilibrium',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Rotating masses attached to a driven spindle experience outward centrifugal force proportional to angular speed squared (<strong>F = m &middot; &omega;&sup2; &middot; r</strong>), balanced against an axial helical spring.
        </div>
        <ul>
          <li><strong>Construction:</strong> Driven shaft coupled through an optional multi-range gearbox to a vertical rotating spindle carrying two <strong>flyballs</strong> on hinged links pivoting from a top collar, a coaxial <strong>helical compression spring</strong>, a <strong>sliding sleeve</strong>, and a bellcrank lever driving a toothed sector, pinion, and pointer across an rpm dial.</li>
          <li><strong>Working &amp; Equilibrium:</strong> Faster shaft rotation flings the flyballs outward radially; the hinged links pull the sliding sleeve upward, compressing the spring until the axial component of centrifugal force balances spring compression. Lever–sector–pinion gearing swings the pointer proportionally to sleeve travel.</li>
        </ul>
        <div class="me-eq">
          Centrifugal Radial Force: &nbsp; <strong>F = m &middot; &omega;&sup2; &middot; r</strong>
        </div>
      `
    },
    {
      heading: '2. Scale Non-Uniformity, Gearbox Range & Calibration',
      icon: '&#129518;',
      html: `
        <ul>
          <li><strong>Why Non-Uniform Scale?</strong> Because <em>F &prop; &omega;&sup2;</em>, pointer deflection grows quadratically rather than linearly—cramped near zero unless linearised by variable-stiffness springs or cam linkages.</li>
          <li><strong>Range Changing &amp; Span:</strong> A mechanical selector <strong>gearbox</strong> between input shaft and spindle gives multiple selectable ranges, extending operation up to <strong>~40,000 rpm</strong>.</li>
          <li><strong>Calibration:</strong> Calibrate against a standard digital tachometer or optical stroboscope across several steady test speeds.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Needs zero external electrical power, rugged industrial build, continuous instantaneous indication, and operates equally regardless of CW or CCW rotation direction.</div>
        <div class="block-lim"><strong>Limitations:</strong> Directly loads small low-torque shafts, displays very low sensitivity at low rpm (&omega;&sup2; law), mechanical pivots/gears suffer wear, and does <strong>not</strong> indicate direction of rotation.</div>
        <p><strong>Applications:</strong> Heavy diesel engines, steam/gas turbines, and mechanical governor speed-control assemblies.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Working:</strong> Flyballs fling out -> sliding sleeve lifts & compresses helical spring -> lever/sector/pinion turns pointer.',
      '<strong>Scale Rule:</strong> F ∝ ω² makes scale non-uniform; gearbox multiplies ranges up to ~40,000 rpm.',
      '<strong>Direction Trait:</strong> Reads speed in either spin direction but cannot tell CW vs CCW.'
    ],
    equations: 'F = m · ω² · r | Calibrate vs digital tachometer / stroboscope | Max ~40,000 rpm with gearing',
    bullets: [
      'No power needed, rugged, continuous reading.',
      'Mechanical shaft loading, low-speed poor sensitivity, mechanical wear.'
    ]
  },
  memory: {
    mnemonic: 'Balls fly out, sleeve slides, ω squared.',
    expansion: [
      'Flyballs fling outward with centrifugal force F = mω²r',
      'Sliding sleeve rises along spindle compressing spring and rotating lever–sector–pinion pointer',
      'ω squared makes scale non-uniform; gearbox scales up to 40,000 rpm without power'
    ],
    story: 'Spin two heavy keys tied to strings: spin faster and they fly wide outward (mω²r), pulling the bottom sliding ring upward to swing the speedometer needle!',
    flow: 'Shaft Spin -> Flyballs Flung Out (mω²r) -> Sleeve vs Spring -> Sector/Pinion -> Dial',
    revise30s: [
      'Reads CW or CCW equally (cannot show rotation direction).',
      'Calibrate against standard digital tachometer or stroboscope.',
      'Uses: engines, turbines, mechanical speed governors.'
    ]
  },
  flashcards: [
    { front: 'Why is an uncorrected centrifugal tachometer dial non-uniform and insensitive at low speed?', back: 'Centrifugal force varies with the square of speed (F = mω²r), producing tiny forces and crowded scale divisions near low rpm.' },
    { front: 'How does a centrifugal tachometer read up to ~40,000 rpm and what about rotation direction?', back: 'A multi-ratio gearbox between the driven shaft and spindle multiplies range spans to ~40,000 rpm. Flyballs respond identically to CW or CCW rotation so it measures either direction without showing which way.' },
    { front: 'List parts in the mechanical linkage from sleeve to dial pointer and how it is calibrated.', back: 'Sliding sleeve -> lever -> toothed sector -> pinion -> pointer on rpm scale. Calibrate against a standard digital tachometer or stroboscope.' }
  ],
  quiz: [
    {
      q: 'If shaft speed doubles (ω → 2ω) at constant flyball radius, what happens to centrifugal outward force F?',
      options: ['Doubles (2F)', 'Halves (F/2)', 'Quadruples (4F)', 'Remains constant'],
      answer: 2,
      explain: 'Since F = mω²r, doubling ω increases F by a factor of 2² = 4.'
    },
    {
      q: 'Which statement correctly describes direction sensing in a mechanical centrifugal flyball tachometer?',
      options: ['Cannot run backward', 'Reads magnitude in both CW and CCW directions but does not indicate rotation direction', 'Only works with DC excitation', 'Uses eddy currents in an Al cup'],
      answer: 1,
      explain: 'ω² is positive for both forward and reverse spin, so flyballs lift equally either way.'
    }
  ],
  selfTest: [
    { q: 'Explain principle F = mω²r, construction (flyballs, spring, sleeve, sector/pinion), and equilibrium.', a: 'Flyballs on hinged links swing out with F=mω²r, lifting sliding sleeve against helical spring until force balances; lever/sector/pinion turns pointer.' },
    { q: 'Explain scale non-uniformity, range gearbox (~40,000 rpm), and calibration.', a: 'ω² makes deflection non-linear unless cam-corrected. Gearbox changes range up to ~40,000 rpm. Calibrated vs digital tacho or stroboscope.' },
    { q: 'List advantages, limitations, and applications of centrifugal tachometers.', a: 'Merits: no power, rugged, continuous, bi-directional. Limits: shaft load, poor low-rpm sensitivity, wear, no direction readout. Uses: engines, turbines, governors.' }
  ],
  commonMistakes: [
    'Drawing the flyball scale as uniform without mentioning ω² non-linearity.',
    'Writing that a centrifugal tachometer indicates clockwise vs counter-clockwise direction.',
    'Omitting the sliding sleeve, helical spring, or sector-pinion linkage.'
  ]
});
