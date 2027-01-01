window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB2-Q5',
  unit: 'QB-2',
  code: 'QB2-Q5',
  marks: 7,
  title: 'Pneumatic Load Cell (Nozzle-Flapper Force Balance)',
  keywords: 'pneumatic load cell force balance nozzle flapper diaphragm air supply regulator restriction bleed vent manometer tare 25 30 kN hunting hazardous food',
  diagrams: [
    {
      title: 'Pneumatic Force-Balance Load Cell with Nozzle-Flapper & Manometer',
      caption: 'Fig. 2.5: Pneumatic load cell showing load platform, flexible diaphragm, air chamber, nozzle-flapper bleed, regulated air supply through restriction, and manometer readout',
      drawSteps: [
        'Draw the sturdy rigid housing base, compressed air supply inlet, pressure regulator, and damping flow restriction.',
        'Draw the central air chamber, top flexible sealing diaphragm, loading platform, and applied load arrow F.',
        'Add the vertical flapper stem attached below the diaphragm facing the internal bleed nozzle with exhaust vent.',
        'Branch the chamber pressure line out to the U-tube manometer / pressure gauge reading balanced pressure p.',
        'Label all 11+ parts cleanly without overlap.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb205-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb205-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">PNEUMATIC LOAD CELL (NOZZLE-FLAPPER FORCE BALANCE)</text>

        <!-- Step 1: Air Supply, Regulator, Restriction & Housing Base -->
        <g data-step="1">
          <!-- Regulated Air Supply on left -->
          <rect x="28" y="286" width="88" height="44" rx="6" fill="#e0f2fe" stroke="#0284C7" stroke-width="2"/>
          <text x="72" y="312" text-anchor="middle" font-size="11.5" font-weight="700" fill="#075985">Clean Dry Air</text>
          <line x1="116" y1="308" x2="152" y2="308" stroke="#0284C7" stroke-width="2.4" marker-end="url(#qb205-arr)"/>

          <!-- Regulator -->
          <rect x="154" y="282" width="68" height="52" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <text x="188" y="312" text-anchor="middle" font-size="10.5" font-weight="700">Regulator</text>
          <line x1="222" y1="308" x2="262" y2="308" stroke="#0284C7" stroke-width="2.4"/>

          <!-- Orifice Restriction -->
          <rect x="262" y="294" width="24" height="28" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <line x1="262" y1="300" x2="272" y2="305" stroke="#0f172a" stroke-width="2"/>
          <line x1="262" y1="316" x2="272" y2="311" stroke="#0f172a" stroke-width="2"/>
          <line x1="286" y1="308" x2="338" y2="308" stroke="#0284C7" stroke-width="2.4" marker-end="url(#qb205-arr)"/>

          <!-- Housing Walls & Base -->
          <path d="M 332 214 L 332 414 L 598 414 L 598 214 L 570 214 L 570 388 L 360 388 L 360 214 Z" fill="url(#qb205-hatch)" stroke="#0f172a" stroke-width="2.2"/>
          <rect x="312" y="414" width="306" height="26" rx="4" fill="#475569" stroke="#0f172a" stroke-width="2"/>
        </g>

        <!-- Step 2: Chamber, Diaphragm, Platform & Load F -->
        <g data-step="2">
          <!-- Pressurized Chamber -->
          <rect x="360" y="232" width="210" height="156" fill="#ccfbf1" fill-opacity="0.65" stroke="#0F766E" stroke-width="1.5"/>
          <!-- Flexible Diaphragm -->
          <path d="M 352 224 Q 465 240 578 224 L 578 234 Q 465 250 352 234 Z" fill="#0284C7" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Platform & Load Stem -->
          <rect x="448" y="160" width="34" height="68" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="344" y="130" width="242" height="30" rx="6" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Load Arrow F -->
          <line x1="465" y1="62" x2="465" y2="124" stroke="#0F766E" stroke-width="3.6" marker-end="url(#qb205-arr)"/>
        </g>

        <!-- Step 3: Flapper, Nozzle & Vent -->
        <g data-step="3">
          <!-- Flapper stem + flat disc -->
          <rect x="457" y="236" width="16" height="62" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="430" y="298" width="70" height="12" rx="2" fill="#d97706" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Bleed Nozzle pointing up from bottom -->
          <polygon points="448,388 482,388 474,322 456,322" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <!-- Air escape arrows & vent down -->
          <line x1="465" y1="322" x2="465" y2="468" stroke="#dc2626" stroke-width="2.4" marker-end="url(#qb205-arr)"/>
          <path d="M 455 316 Q 442 316 436 330" fill="none" stroke="#dc2626" stroke-width="1.6"/>
          <path d="M 475 316 Q 488 316 494 330" fill="none" stroke="#dc2626" stroke-width="1.6"/>
        </g>

        <!-- Step 4: Manometer Readout + Equations -->
        <g data-step="4">
          <polyline points="570,276 664,276 664,218" fill="none" stroke="#0f172a" stroke-width="2.4"/>
          <!-- U-tube Manometer -->
          <path d="M 664 218 L 664 402 A 28 28 0 0 0 720 402 L 720 182" fill="none" stroke="#0f172a" stroke-width="6"/>
          <path d="M 664 218 L 664 402 A 28 28 0 0 0 720 402 L 720 182" fill="none" stroke="#ffffff" stroke-width="2.5"/>
          <!-- Liquid columns showing differential pressure -->
          <path d="M 664 356 L 664 402 A 28 28 0 0 0 720 402 L 720 220" fill="none" stroke="#0F766E" stroke-width="3.6"/>
          <line x1="726" y1="220" x2="778" y2="220" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="3,2"/>
          <line x1="670" y1="356" x2="778" y2="356" stroke="#0f172a" stroke-width="1.2" stroke-dasharray="3,2"/>
          <line x1="770" y1="224" x2="770" y2="352" stroke="#d97706" stroke-width="2.2" marker-start="url(#qb205-arr)" marker-end="url(#qb205-arr)"/>
          <text x="782" y="294" font-size="12" font-weight="700" fill="#b45309">Pressure p</text>

          <rect x="46" y="484" width="808" height="44" rx="8" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.6"/>
          <text x="450" y="511" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Equilibrium Force Balance: F = p &middot; A (effective area) &nbsp;|&nbsp; Tare air adjusts zero &nbsp;|&nbsp; Range: ~25–30 kN</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="480" y="70" width="128" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="544" y="86" text-anchor="middle" fill="#0F766E">Applied Load F</text>
          </g>
          <g class="svg-label-item">
            <line x1="344" y1="145" x2="274" y2="145" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="148" y="132" width="124" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="210" y="148" text-anchor="middle">Loading Platform</text>
          </g>
          <g class="svg-label-item">
            <line x1="352" y1="226" x2="272" y2="206" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="136" y="192" width="134" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="203" y="208" text-anchor="middle" fill="#0284C7">Flexible Diaphragm</text>
          </g>
          <g class="svg-label-item">
            <line x1="430" y1="304" x2="380" y2="262" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="370" y="242" width="76" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="408" y="257" text-anchor="middle" fill="#b45309">Flapper</text>
          </g>
          <g class="svg-label-item">
            <line x1="482" y1="340" x2="528" y2="340" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="492" y="328" width="74" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="529" y="344" text-anchor="middle">Nozzle</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="228" y="342" width="96" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="276" y="358" text-anchor="middle">Restriction</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="492" y="264" width="74" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="529" y="279" text-anchor="middle" fill="#0F766E">Chamber</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="394" y="448" width="142" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="465" y="464" text-anchor="middle" fill="#dc2626">Bleed Air Vent</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="626" y="442" width="136" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="694" y="458" text-anchor="middle">Manometer / Gauge</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: PNEUMATIC LOAD CELL</text>
        <line x1="420" y1="65" x2="420" y2="120" stroke="#0F766E" stroke-width="3"/><text x="444" y="96" font-weight="700">Load F</text>
        <rect x="300" y="120" width="240" height="24" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <line x1="300" y1="205" x2="540" y2="205" stroke="#0284C7" stroke-width="4"/>
        <rect x="300" y="190" width="240" height="175" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="390" y="255" width="60" height="12" fill="#d97706" stroke="#0f172a"/>
        <polygon points="408,365 432,365 426,280 414,280" fill="#cbd5e1" stroke="#0f172a"/>
        <line x1="420" y1="365" x2="420" y2="415" stroke="#dc2626" stroke-width="2"/><text x="420" y="434" text-anchor="middle" font-size="12" font-weight="700">Vent</text>
        <line x1="70" y1="275" x2="300" y2="275" stroke="#0284C7" stroke-width="2.4"/>
        <rect x="130" y="255" width="75" height="40" fill="#ffffff" stroke="#0f172a"/><text x="167" y="280" text-anchor="middle" font-size="11">Regulator</text>
        <rect x="225" y="263" width="40" height="24" fill="#fef3c7" stroke="#0f172a"/><text x="245" y="246" text-anchor="middle" font-size="11">Restriction</text>
        <polyline points="540,260 660,260 660,360 720,360 720,210" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <text x="690" y="395" text-anchor="middle" font-weight="700">Manometer</text>
        <text x="450" y="485" text-anchor="middle" font-size="14" font-weight="700">Force Balance: F = p &middot; A (effective area) &nbsp;|&nbsp; ~25–30 kN</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle & Construction',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle (Force Balance):</strong> The downward applied force <em>F</em> is counterbalanced automatically by regulated compressed air pressure <em>p</em> acting upward over an effective diaphragm area <em>A</em>, throttled by a sensitive <strong>nozzle-flapper</strong> valve.
        </div>
        <h4>Construction</h4>
        <ul>
          <li>A rigid bottom base and sealed cylindrical air chamber.</li>
          <li>An upper <strong>loading platform</strong> coupled through a stem to a flexible <strong>diaphragm</strong>.</li>
          <li>A flat <strong>flapper</strong> stem projecting downward inside the chamber just above an exhaust/bleed <strong>nozzle</strong>.</li>
          <li>A clean dry <strong>air supply</strong> passing through a precision <strong>pressure regulator</strong> and fixed flow <strong>restriction</strong> into the chamber.</li>
          <li>A side tap connecting chamber pressure to a U-tube <strong>manometer</strong> or pressure gauge (with optional <em>tare pressure</em> input to zero dead weight).</li>
        </ul>
      `
    },
    {
      heading: '2. Self-Regulating Working, Damping & Accuracy Factors',
      icon: '&#9881;',
      html: `
        <ol>
          <li>When downward load <em>F</em> presses on the platform, the diaphragm lowers the flapper closer to the bleed nozzle.</li>
          <li>Restricting the nozzle gap reduces escaping vent air, causing internal chamber air pressure <em>p</em> to build up rapidly through the supply restriction.</li>
          <li>Pressure rises until the upward pneumatic restoring force <strong>p &middot; A</strong> balances applied load <strong>F</strong>, settling the flapper at a stable equilibrium gap.</li>
          <li>Reading on the manometer or gauge is proportional to force:
            <div class="me-eq"><strong>F = p &middot; A</strong> &nbsp; (where <em>A</em> = effective diaphragm area; tare air zeros initial dead weight)</div>
          </li>
        </ol>
        <ul>
          <li><strong>Self-Regulation:</strong> If load increases, the nozzle gap narrows, less air bleeds, and pressure climbs to match; if load decreases, the gap widens and pressure drops automatically to a new balance.</li>
          <li><strong>Damping &amp; Stability:</strong> Sizing the supply restriction orifice and air chamber volume controls response speed and prevents oscillation (<em>hunting</em>).</li>
          <li><strong>Accuracy Factors:</strong> Constant regulated supply pressure, constant effective diaphragm area <em>A</em>, and a clean, clog-free bleed nozzle.</li>
        </ul>
      `
    },
    {
      heading: '3. Range, Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <p><strong>Typical Capacity Range:</strong> Up to about <strong>25–30 kN</strong> in standard units (larger custom industrial designs also exist).</p>
        <div class="block-adv"><strong>Advantages:</strong> Intrinsically safe in explosive/hazardous zones (no electric spark), clean operation (air leaks pose no fluid contamination), minimal temperature sensitivity, self-balancing, and high overload tolerance (platform hits mechanical stops harmlessly).</div>
        <div class="block-lim"><strong>Limitations:</strong> Slower dynamic response compared with strain gauges, requires continuous clean dry regulated compressed air, and limited upper force capacity compared with hydraulic load cells.</div>
        <p><strong>Applications:</strong> Food processing hoppers, pharmaceutical batching, chemical reactors, and explosive-atmosphere weighing.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Principle:</strong> Nozzle-flapper force balance (downward F balanced by upward p·A).',
      '<strong>Damping:</strong> Fixed restriction + chamber volume prevent hunting.',
      '<strong>Accuracy Factors:</strong> Steady supply pressure, constant effective area A, clean nozzle.'
    ],
    equations: 'F = p · A (effective area) | Range: typically up to 25–30 kN | Tare pressure zeros dead weight',
    bullets: [
      'No electricity & no liquid leakage -> ideal for food, pharma & explosive areas.',
      'Limits: slower response, needs clean dry regulated air.'
    ]
  },
  memory: {
    mnemonic: 'Flapper closes, pressure rises, forces balance.',
    expansion: [
      'Load F pushes diaphragm down -> Flapper approaches bleed nozzle',
      'Air bleed drops -> Chamber pressure p rises through restriction',
      'Equilibrium reached cleanly at F = p·A'
    ],
    story: 'Hold a spoon near a running air hose tip: push the spoon closer (load F), air squeezes back harder (pressure p) until upward air cushion holds your spoon steady!',
    flow: 'Load F -> Diaphragm + Flapper -> Gap Narrows -> Less Bleed -> p Rises -> F = p·A on Manometer',
    revise30s: [
      'Tare air zeros out empty hopper/platform weight.',
      'Restriction + chamber volume prevent hunting.',
      'Limits: slow response, requires clean dry air.'
    ]
  },
  flashcards: [
    { front: 'How does a pneumatic load cell automatically regulate itself when load increases?', back: 'Increased load narrows the nozzle-flapper gap, reducing bleed air and raising chamber pressure until p·A matches the new F.' },
    { front: 'Which design parameters prevent pneumatic load cell hunting (oscillation)?', back: 'Proper sizing of the supply air restriction and internal chamber volume provides damping.' },
    { front: 'List three factors critical for pneumatic load cell accuracy.', back: 'Constant regulated air supply pressure, constant effective diaphragm area A, and a clean bleed nozzle.' }
  ],
  quiz: [
    {
      q: 'Why is a pneumatic load cell preferred over a hydraulic load cell inside food and pharma batching plants?',
      options: ['Much faster response', 'Zero risk of hydraulic oil contamination from leaks', 'Handles 50 MN loads', 'Works without air supply'],
      answer: 1,
      explain: 'Pneumatic cells use clean dry compressed air, avoiding any oil/fluid contamination in food or pharma processes.'
    },
    {
      q: 'In a pneumatic load cell, if the applied load decreases, the nozzle-flapper gap:',
      options: ['Closes completely', 'Opens wider so more air bleeds and chamber pressure drops', 'Stays frozen', 'Reverses air flow into supply'],
      answer: 1,
      explain: 'Reduced downward load allows pressure to lift the flapper, increasing bleed until equilibrium pressure falls to F/A.'
    }
  ],
  selfTest: [
    { q: 'Explain step-by-step how a nozzle-flapper pneumatic load cell reaches balance.', a: 'Load F lowers diaphragm and flapper toward nozzle; bleed decreases, chamber pressure p builds through restriction until upward p·A balances downward F.' },
    { q: 'State typical force capacity, advantages, and limitations.', a: 'Typically up to 25–30 kN. Advantages: explosion-safe, clean, low temp sensitivity, self-balancing, overload tolerant. Limitations: slow, needs clean dry air.' },
    { q: 'What is the purpose of tare pressure and air restriction?', a: 'Tare pressure balances empty platform dead weight (zeroing); restriction and chamber volume damp oscillations (prevent hunting).' }
  ],
  commonMistakes: [
    'Omitting the fixed flow restriction before the chamber (without it, pressure would stay constant at regulator pressure!).',
    'Drawing the nozzle closed permanently instead of maintaining a controlled bleed vent.',
    'Forgetting the damping / hunting explanation.'
  ]
});
