window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q11',
  unit: 'QB-3',
  code: 'QB3-Q11',
  marks: 7,
  title: 'Single-Float Liquid Level Instrument (Tape, Pulley & Inverted Scale)',
  keywords: 'Float level instrument buoyancy guide wires tape two pulleys counterweight pointer inverted scale roof seal potentiometer encoder stretch density friction',
  diagrams: [
    {
      title: 'Single-Float & Counterweight Liquid Level Gauge with Inverted External Scale',
      caption: 'Fig. 3.11: Storage tank cutaway showing guided hollow float, roof stuffing seal, twin pulleys, taut steel tape, counterweight pointer riding down an inverted outside scale, and optional pot/encoder',
      drawSteps: [
        'Draw the large vertical storage tank containing liquid up to height H, with top roof vapour seal / pulley housing.',
        'Draw the hollow float riding at the liquid surface constrained horizontally by two taut vertical guide wires.',
        'Route the flexible stainless steel tape up through the roof seal, across two overhead guide pulleys, down the outside tank wall to the weighted counterweight + pointer.',
        'Draw the outside graduated scale INVERTED (0 / Empty at top, Full at bottom) and show optional pulley potentiometer / encoder for remote readout.',
        'Label all 10 specified components cleanly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb311-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb311-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">SINGLE-FLOAT LIQUID LEVEL INSTRUMENT (INVERTED SCALE)</text>

        <!-- Step 1: Tank Body & Liquid -->
        <g data-step="1">
          <!-- Roof & Wall Hatching -->
          <rect x="232" y="138" width="290" height="368" fill="#ffffff" stroke="#0f172a" stroke-width="2.6"/>
          <!-- Liquid inside Tank rising to y=268 -->
          <rect x="235" y="268" width="284" height="236" fill="#ccfbf1" fill-opacity="0.7"/>
          <path d="M 235 268 Q 280 262 325 268 T 415 268 T 519 268" fill="none" stroke="#0F766E" stroke-width="2.2"/>
          <!-- Tank Bottom Anchor Bar for Guide Wires -->
          <line x1="252" y1="498" x2="502" y2="498" stroke="#0f172a" stroke-width="2"/>
        </g>

        <!-- Step 2: Guide Wires & Hollow Float -->
        <g data-step="2">
          <!-- Vertical Guide Wires -->
          <line x1="340" y1="138" x2="340" y2="498" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,2"/>
          <line x1="414" y1="138" x2="414" y2="498" stroke="#64748b" stroke-width="1.6" stroke-dasharray="5,2"/>

          <!-- Hollow Buoyant Float straddling surface -->
          <rect x="330" y="250" width="94" height="34" rx="14" fill="#d97706" fill-opacity="0.88" stroke="#0f172a" stroke-width="2.2"/>
          <text x="377" y="272" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">Hollow Float</text>
          <!-- Motion Arrow Up -->
          <line x1="444" y1="296" x2="444" y2="236" stroke="#0F766E" stroke-width="2.4" marker-end="url(#qb311-arr)"/>
          <text x="454" y="256" font-size="11" font-weight="700" fill="#0F766E">&uarr; Level</text>
        </g>

        <!-- Step 3: Roof Seal, Twin Pulleys, Steel Tape, Counterweight & Inverted Scale -->
        <g data-step="3">
          <!-- Roof Seal Gland -->
          <rect x="364" y="122" width="26" height="22" fill="url(#qb311-hatch)" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Pulley Pipe Hood -->
          <polyline points="377,122 377,78 584,78 584,122" fill="none" stroke="#94a3b8" stroke-width="14" stroke-opacity="0.4"/>
          <!-- Steel Tape / Cable -->
          <polyline points="377,250 377,78 584,78 584,334" fill="none" stroke="#0f172a" stroke-width="2.2"/>

          <!-- Two Overhead Pulleys -->
          <circle cx="377" cy="96" r="18" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <circle cx="377" cy="96" r="4" fill="#0f172a"/>
          <circle cx="584" cy="96" r="18" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <circle cx="584" cy="96" r="4" fill="#0f172a"/>

          <!-- Optional Potentiometer / Encoder on Outer Pulley -->
          <rect x="612" y="76" width="84" height="40" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
          <line x1="602" y1="96" x2="612" y2="96" stroke="#0f172a" stroke-width="2"/>
          <text x="654" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Pot / Encoder</text>
          <text x="654" y="108" text-anchor="middle" font-size="9.5" fill="#78350f">(Remote Signal)</text>

          <!-- Counterweight & Pointer Sliding Along Outside Scale -->
          <rect x="570" y="334" width="28" height="42" rx="4" fill="#475569" stroke="#0f172a" stroke-width="2"/>
          <polygon points="598,355 620,348 620,362" fill="#dc2626"/>
          <!-- Downward Motion Arrow on Counterweight -->
          <line x1="550" y1="322" x2="550" y2="386" stroke="#dc2626" stroke-width="2.2" marker-end="url(#qb311-arr)"/>
          <text x="536" y="358" text-anchor="end" font-size="10.5" font-weight="700" fill="#dc2626">&darr; CW</text>

          <!-- Outside Graduated Inverted Scale (Empty 0 at top, Full at bottom) -->
          <rect x="622" y="156" width="60" height="330" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
          <text x="652" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">0 (Empty)</text>
          <line x1="622" y1="192" x2="642" y2="192" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="622" y1="264" x2="642" y2="264" stroke="#0f172a" stroke-width="1.6"/><text x="650" y="268" font-size="10">25%</text>
          <line x1="622" y1="355" x2="646" y2="355" stroke="#0F766E" stroke-width="2.2"/><text x="650" y="359" font-size="10.5" font-weight="700" fill="#0F766E">60%</text>
          <line x1="622" y1="454" x2="642" y2="454" stroke="#0f172a" stroke-width="1.6"/>
          <text x="652" y="476" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">100% (Full)</text>
        </g>

        <!-- Step 4: Right-Side Design, Forces & Errors Box -->
        <g data-step="4">
          <rect x="706" y="144" width="174" height="342" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="793" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">Design &amp; Physics</text>
          <text x="716" y="202" font-size="10.5" font-weight="700" fill="#0F766E">Float Design:</text>
          <text x="716" y="218" font-size="10">Large area, small mass</text>
          <text x="716" y="234" font-size="10">for high sensitivity;</text>
          <text x="716" y="250" font-size="10">corrosion resistant.</text>

          <text x="716" y="280" font-size="10.5" font-weight="700" fill="#b45309">Forces:</text>
          <text x="716" y="296" font-size="10">Buoyancy supports weight;</text>
          <text x="716" y="312" font-size="10">Counterweight keeps tape</text>
          <text x="716" y="328" font-size="10">taut without lifting float.</text>

          <text x="716" y="358" font-size="10.5" font-weight="700" fill="#dc2626">Main Errors:</text>
          <text x="716" y="376" font-size="10">&bull; Tape weight &amp; stretch</text>
          <text x="716" y="394" font-size="10">&bull; Pulley bearing friction</text>
          <text x="716" y="412" font-size="10">&bull; Density change alters</text>
          <text x="724" y="428" font-size="10">float immersion depth</text>
        </g>

        <!-- Step 5: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="168" y1="84" x2="359" y2="96" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="72" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="88" text-anchor="middle">Two Guide Pulleys</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="134" x2="364" y2="132" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="122" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="138" text-anchor="middle">Tank Roof Seal</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="186" x2="377" y2="186" stroke="#0f172a" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="174" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="190" text-anchor="middle">Steel Tape / Cable</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="242" x2="340" y2="218" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="230" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="246" text-anchor="middle">Guide Wires</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="296" x2="330" y2="270" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="284" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="300" text-anchor="middle" fill="#b45309">Hollow Float</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="354" x2="272" y2="354" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="342" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="358" text-anchor="middle" fill="#0F766E">Tank &amp; Liquid</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="414" x2="570" y2="355" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="402" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="418" text-anchor="middle" fill="#dc2626">Counterweight &amp; Pointer</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="474" x2="622" y2="430" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="462" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="478" text-anchor="middle" fill="#0F766E">Inverted Scale (Full Bot.)</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: SINGLE-FLOAT LEVEL INSTRUMENT</text>
        <rect x="160" y="130" width="280" height="330" fill="none" stroke="#0f172a" stroke-width="2.5"/>
        <rect x="162" y="250" width="276" height="208" fill="#ccfbf1"/>
        <line x1="270" y1="130" x2="270" y2="460" stroke="#64748b" stroke-dasharray="4,2"/>
        <line x1="330" y1="130" x2="330" y2="460" stroke="#64748b" stroke-dasharray="4,2"/>
        <rect x="260" y="236" width="80" height="28" rx="10" fill="#d97706" stroke="#0f172a" stroke-width="2"/><text x="300" y="255" text-anchor="middle" fill="#fff" font-weight="700">Float</text>
        <polyline points="300,236 300,80 510,80 510,330" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="300" cy="95" r="14" fill="#e2e8f0" stroke="#0f172a"/>
        <circle cx="510" cy="95" r="14" fill="#e2e8f0" stroke="#0f172a"/>
        <rect x="495" y="330" width="30" height="40" fill="#475569" stroke="#0f172a"/>
        <rect x="545" y="150" width="56" height="290" fill="none" stroke="#0f172a" stroke-width="2"/>
        <text x="573" y="170" text-anchor="middle" font-weight="700">0</text>
        <text x="573" y="425" text-anchor="middle" font-weight="700">FULL</text>
        <text x="365" y="116" font-weight="700">Seal + 2 Pulleys + Optional Encoder</text>
        <text x="640" y="300" font-size="13" font-weight="700">Inverted Scale</text>
        <text x="640" y="330" font-size="12">Float &uarr; , Pointer &darr;</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Construction & Float Design',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle (Buoyancy Surface Tracking):</strong> A hollow sealed float rides freely at the air–liquid interface, moving vertically as liquid level changes and translating elevation outside via a taut cable–pulley system.
        </div>
        <ul>
          <li><strong>Construction:</strong> Hollow corrosion-resistant float guided between two vertical guide wires inside the tank, flexible stainless steel tape passing through a <strong>roof seal</strong> over <strong>two overhead pulleys</strong>, external <strong>counterweight with pointer</strong>, and an external graduated <strong>inverted scale</strong>. Fitting a <strong>potentiometer or digital encoder</strong> on a pulley provides remote electrical readout.</li>
          <li><strong>Float Design &amp; Forces:</strong> Built with a <strong>large cross-sectional area and small mass</strong> for sensitive response while staying lighter than displaced liquid. Upward buoyancy carries most float weight while the small counterweight keeps the steel tape taut without hoisting the float off the liquid.</li>
        </ul>
      `
    },
    {
      heading: '2. Working & Inverted Scale Reading',
      icon: '&#129518;',
      html: `
        <ol>
          <li>When liquid enters the tank, buoyancy pushes the guided float upward.</li>
          <li>Slackened tape allows the external counterweight and pointer to travel <strong>downward</strong> along the external gauge board.</li>
          <li>Consequently, the external scale is graduated <strong>inverted</strong> (<em>0 / Empty</em> near the tank roof, <em>100% / Full</em> at the bottom), so liquid level equals the downward change in pointer position.</li>
        </ol>
        <div class="me-eq">
          <strong>Float Up &rArr; Counterweight &amp; Pointer Down</strong> &nbsp;&nbsp;|&nbsp;&nbsp; <strong>Liquid Level = Change in Pointer Position</strong>
        </div>
      `
    },
    {
      heading: '3. Errors, Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <ul>
          <li><strong>Measurement Errors:</strong> Tape self-weight and elastic stretch in deep tanks, bearing friction across pulleys/roof seal, and liquid <strong>density shift</strong> altering how deeply the float sits submerged.</li>
        </ul>
        <div class="block-adv"><strong>Advantages:</strong> Very simple, inexpensive, needs zero external electrical power for local indication, and provides direct readout.</div>
        <div class="block-lim"><strong>Limitations:</strong> Moving cables/guides can jam with scale or solids, unstable in turbulent boiling liquids or dirty viscous oils, and suited mainly to open or low-pressure atmospheric storage tanks.</div>
        <p><strong>Applications:</strong> Bulk atmospheric water storage tanks and petroleum/oil depot tanks.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Working:</strong> Float rises with liquid -> counterweight + pointer drop -> outside scale is INVERTED (Full at bottom).',
      '<strong>Float + Forces:</strong> Large area, light mass; buoyancy holds float; counterweight only keeps tape taut.',
      '<strong>Errors:</strong> Tape weight/stretch, pulley friction, liquid density changing float immersion.'
    ],
    equations: 'Level = Downward Displacement of Pointer | Optional Pulley Potentiometer / Encoder for Remote Signal',
    bullets: [
      'Simple, cheap, direct, no power; mainly open or low-pressure tanks.',
      'Jams with dirty/viscous fluids or turbulent boiling surfaces.'
    ]
  },
  memory: {
    mnemonic: 'Float up, pointer down.',
    expansion: [
      'Float rides upward on rising liquid inside guide wires',
      'Counterweight and pointer slide downward outside across two overhead pulleys',
      'Inverted outside scale reads 0 at the top and Full at the bottom'
    ],
    story: 'Think of an old well bucket on two pulleys: when the inside bucket (float) goes up to the roof, your outside handle (pointer) drops straight down toward the ground!',
    flow: 'Liquid Rises -> Float Rises -> Tape Moves -> Counterweight Drops -> Inverted Scale (Full @ Bottom)',
    revise30s: [
      'Remote signal: couple potentiometer or rotary encoder to pulley shaft.',
      'Errors: tape weight/stretch, pulley friction, fluid density change.',
      'Uses: open/low-pressure water and oil storage tanks.'
    ]
  },
  flashcards: [
    { front: 'Why is the outside scale of a single-float tape gauge numbered inverted (Full at the bottom)?', back: 'As tank level rises, the float moves up and pays out tape over the top pulleys, letting the external counterweight and pointer drop downward.' },
    { front: 'Describe float design requirements and the two forces acting in a single-float level instrument.', back: 'Use a large area and low mass (lighter than displaced fluid, corrosion resistant) for sensitivity. Buoyancy supports the float weight while the counterweight keeps the tape taut.' },
    { front: 'List three error sources and how remote reading is obtained from a single-float instrument.', back: 'Errors: tape weight/stretch, pulley friction, and density variation altering immersion. Remote output: mount a potentiometer or digital encoder onto a pulley shaft.' }
  ],
  quiz: [
    {
      q: 'If the tank storage level drops from Full toward Empty, which way does the external counterweight pointer move?',
      options: ['Downward toward Full', 'Upward toward Empty (0)', 'Remains stationary', 'Spins continuously without stopping'],
      answer: 1,
      explain: 'Falling liquid lowers the float, pulling the tape inward and hauling the counterweight pointer UP toward 0 (Empty).'
    },
    {
      q: 'Why must the counterweight NOT be heavier than the float minus buoyancy?',
      options: ['It would pull the float up out of the liquid instead of riding on the surface', 'It would melt the steel tape', 'It increases ultrasonic velocity', 'It creates eddy currents'],
      answer: 0,
      explain: 'The counterweight should only keep the tape lightly taut while buoyancy holds the float steady at the surface.'
    }
  ],
  selfTest: [
    { q: 'Explain construction, inverted scale working, and remote output of a single-float level gauge.', a: 'Hollow float, guide wires, roof seal, tape, twin pulleys, counterweight pointer, inverted external scale (Full at bottom). Float rises -> pointer drops. Add pot/encoder to pulley for remote signal.' },
    { q: 'Discuss float design criteria, balanced forces, and three systematic errors.', a: 'Large area & light corrosion-resistant mass. Buoyancy supports float; counterweight keeps tape taut. Errors: tape weight/stretch, pulley friction, fluid density altering immersion.' },
    { q: 'State advantages, limitations, and primary applications of float tape gauges.', a: 'Merits: simple, cheap, no power, direct. Limits: jams, turbulence/viscous liquids, open/low-P tanks only. Uses: water and oil storage tanks.' }
  ],
  commonMistakes: [
    'Marking 0 at the bottom and Full at the top of the external counterweight scale (forgetting inversion).',
    'Omitting guide wires or roof vapour seal from the sketch.',
    'Thinking the float moves independently without mentioning density error on immersion depth.'
  ]
});
