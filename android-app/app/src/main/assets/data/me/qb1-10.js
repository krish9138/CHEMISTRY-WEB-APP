window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB1-Q10',
  unit: 'QB-1',
  code: 'QB1-Q10',
  marks: 8,
  title: 'McLeod Vacuum Gauge (Derivation & Numerical)',
  keywords: 'Boyles law isothermal compression cut-off point bulb V measuring capillary reference capillary zero line mercury reservoir plunger trap torr square law 0.002 mm Hg',
  diagrams: [
    {
      title: 'McLeod Gauge Construction & Compression Measurement Principle',
      caption: 'Fig. 1.10: McLeod absolute vacuum gauge showing vacuum trap, cut-off junction, bulb V, measuring & reference capillaries aligned to the zero line, mercury reservoir, and plunger',
      drawSteps: [
        'Draw the bottom Mercury Reservoir, adjustable Plunger/Piston, and vertical mercury stem rising toward the cut-off point.',
        'Draw the spherical/oval Glass Bulb B (volume V) branching upward into the sealed Measuring Capillary (bore area a).',
        'Draw the parallel Reference Capillary of identical bore connected to the main Vacuum System Port and Cold Trap.',
        'Shade the raised Mercury Column aligned with the Zero Line in the reference arm and depressed by height h in the measuring capillary.',
        'Label all 12 components and the non-linear equation P1 = ah² / V.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb110-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb110-hg" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#cbd5e1"/>
            <circle cx="2" cy="2" r="0.9" fill="#475569"/>
            <circle cx="6" cy="6" r="0.9" fill="#475569"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">McLEOD ABSOLUTE VACUUM GAUGE (BOYLE'S LAW COMPRESSION)</text>

        <!-- Step 1: Mercury Reservoir & Plunger -->
        <g data-step="1">
          <rect x="292" y="424" width="128" height="92" rx="10" fill="url(#qb110-hg)" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Plunger -->
          <rect x="218" y="454" width="96" height="32" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <rect x="172" y="464" width="46" height="12" fill="#475569" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="252" y1="444" x2="292" y2="444" stroke="#0F766E" stroke-width="2" marker-end="url(#qb110-arr)"/>
          <!-- Lower stem -->
          <rect x="346" y="318" width="20" height="106" fill="url(#qb110-hg)" stroke="#0f172a" stroke-width="2"/>
        </g>

        <!-- Step 2: Bulb B & Measuring Capillary -->
        <g data-step="2">
          <!-- Reference branch off at cut-off y=318 -->
          <ellipse cx="445" cy="252" rx="52" ry="64" fill="#ccfbf1" fill-opacity="0.35" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Measuring capillary top sealed -->
          <path d="M 437 188 L 437 86 A 8 8 0 0 1 453 86 L 453 188" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Mercury inside bulb & lower capillary up to y=166 -->
          <path d="M 402 284 Q 445 318 488 284 Q 496 250 486 218 L 404 218 Q 394 250 402 284 Z" fill="url(#qb110-hg)" stroke="#0f172a" stroke-width="1.2"/>
          <rect x="437" y="166" width="16" height="54" fill="url(#qb110-hg)" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Compressed trapped gas in closed capillary: y=86 to y=166 -->
          <circle cx="445" cy="116" r="2.2" fill="#d97706"/><circle cx="442" cy="136" r="2.2" fill="#d97706"/><circle cx="448" cy="150" r="2.2" fill="#d97706"/>
          <!-- Cut-off point -->
          <circle cx="356" cy="318" r="5" fill="#dc2626"/>
          <line x1="356" y1="318" x2="404" y2="288" stroke="#0f172a" stroke-width="2"/>
        </g>

        <!-- Step 3: Reference Capillary, Vacuum Port & Trap -->
        <g data-step="3">
          <polyline points="356,318 356,86 266,86 266,118" fill="none" stroke="#0f172a" stroke-width="2.2"/>
          <rect x="348" y="86" width="16" height="232" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <!-- Mercury at Zero Line (y=86) inside reference capillary -->
          <rect x="348" y="86" width="16" height="232" fill="url(#qb110-hg)" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Zero Reference Line -->
          <line x1="330" y1="86" x2="480" y2="86" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3"/>
          <!-- Cold Trap & Vacuum inlet -->
          <rect x="240" y="118" width="52" height="72" rx="14" fill="#e0f2fe" stroke="#0284C7" stroke-width="2"/>
          <line x1="168" y1="142" x2="240" y2="142" stroke="#0f172a" stroke-width="2.4"/>
          <line x1="210" y1="142" x2="174" y2="142" stroke="#0F766E" stroke-width="2.4" marker-end="url(#qb110-arr)"/>
        </g>

        <!-- Step 4: Height h Dimension & Equation Card -->
        <g data-step="4">
          <line x1="484" y1="86" x2="540" y2="86" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,2"/>
          <line x1="454" y1="166" x2="540" y2="166" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="3,2"/>
          <line x1="532" y1="88" x2="532" y2="164" stroke="#d97706" stroke-width="2.4" marker-start="url(#qb110-arr)" marker-end="url(#qb110-arr)"/>
          <text x="546" y="130" font-size="14" font-weight="700" fill="#b45309">h (mm Hg)</text>

          <rect x="556" y="218" width="314" height="122" rx="8" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="713" y="244" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Isothermal Boyle's Law Derivation</text>
          <text x="713" y="268" text-anchor="middle" font-size="12" font-weight="600">P1·V = (P1 + h)·a·h</text>
          <text x="713" y="292" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0F766E">P1 = a·h&sup2; / (V &minus; a·h) &asymp; a·h&sup2; / V</text>
          <text x="713" y="318" text-anchor="middle" font-size="11" fill="#475569">Non-linear square-law scale (P &prop; h&sup2;)</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="28" y="128" width="138" height="28" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="160" y="146" text-anchor="end" fill="#0F766E">To Vacuum System (P1)</text>
          </g>
          <g class="svg-label-item">
            <line x1="266" y1="190" x2="220" y2="218" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="122" y="216" width="124" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="184" y="232" text-anchor="middle" fill="#0284C7">Moisture / Cold Trap</text>
          </g>
          <g class="svg-label-item">
            <line x1="348" y1="165" x2="294" y2="274" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="120" y="264" width="172" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="206" y="280" text-anchor="middle">Reference Capillary (area a)</text>
          </g>
          <g class="svg-label-item">
            <line x1="354" y1="86" x2="354" y2="54" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="304" y="40" width="150" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="379" y="55" text-anchor="middle" fill="#dc2626">Zero Reference Line</text>
          </g>
          <g class="svg-label-item">
            <line x1="454" y1="100" x2="528" y2="62" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="530" y="48" width="212" height="26" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="536" y="65">Closed Measuring Capillary (area a)</text>
          </g>
          <g class="svg-label-item">
            <line x1="496" y1="242" x2="528" y2="196" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="530" y="180" width="164" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="612" y="196" text-anchor="middle">Bulb B (Volume V)</text>
          </g>
          <g class="svg-label-item">
            <line x1="352" y1="318" x2="278" y2="338" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="150" y="326" width="126" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="213" y="342" text-anchor="middle" fill="#dc2626">Cut-Off Point</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="148" y="492" width="102" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="199" y="508" text-anchor="middle">Plunger</text>
          </g>
          <g class="svg-label-item">
            <line x1="420" y1="470" x2="490" y2="470" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="492" y="456" width="164" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="574" y="472" text-anchor="middle">Mercury Reservoir</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: McLEOD VACUUM GAUGE</text>
        <polyline points="200,120 330,120 330,360" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="330" y1="320" x2="430" y2="270" stroke="#0f172a" stroke-width="2.2"/>
        <ellipse cx="430" cy="230" rx="45" ry="50" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="422" y="95" width="16" height="85" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="305" y1="95" x2="540" y2="95" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
        <line x1="422" y1="150" x2="540" y2="150" stroke="#0f172a" stroke-width="1.4" stroke-dasharray="4,3"/>
        <text x="550" y="128" font-size="13" font-weight="700" fill="#d97706">h (mm Hg)</text>
        <rect x="280" y="360" width="100" height="75" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
        <text x="200" y="106" font-size="12" font-weight="700">Vacuum + Trap</text>
        <text x="495" y="230" font-size="12" font-weight="700">Bulb V &amp; Cut-off</text>
        <text x="450" y="485" text-anchor="middle" font-size="14" font-weight="700">P1 = ah² / (V - ah) &asymp; ah² / V</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Construction & Operating Steps',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle (Boyle's Law):</strong> A known large volume <em>V</em> of low-pressure gas is trapped and compressed isothermally into a very small volume <em>a&middot;h</em> so that its pressure rises high enough to be measured as a mercury column difference <em>h</em>.
        </div>
        <h4>Construction</h4>
        <ul>
          <li><strong>Glass Bulb (B)</strong> of known volume <strong>V</strong> measured down to the cut-off point, ending upward in a sealed <strong>measuring capillary</strong> of small uniform bore area <strong>a</strong>.</li>
          <li><strong>Reference Capillary</strong> of identical bore (so surface-tension capillary depression cancels equally on both limbs) connected to the vacuum system through a cold/moisture trap.</li>
          <li><strong>Mercury Reservoir and Plunger</strong> below the cut-off point to raise and lower the mercury level smoothly.</li>
        </ul>
        <h4>Step-by-Step Procedure to Read</h4>
        <ol>
          <li>Connect the gauge through the trap to the vacuum system at unknown pressure P<sub>1</sub>.</li>
          <li>Lower mercury below the cut-off point and wait for pressure equalisation throughout bulb B and capillaries.</li>
          <li>Raise mercury slowly (keeping compression isothermal) past the cut-off point to isolate the fixed gas sample V.</li>
          <li>Continue raising mercury until the column in the reference capillary reaches the <strong>zero mark</strong> aligned with the sealed top of the measuring capillary.</li>
          <li>Read the vertical height difference <strong>h</strong> (mm Hg) between the two mercury menisci, then lower mercury gently back.</li>
        </ol>
      `
    },
    {
      heading: '2. Boyle\'s Law Derivation & Numerical Example',
      icon: '&#129518;',
      html: `
        <div class="me-eq">
          Initial state in bulb B: Volume = V, &nbsp; Pressure = P<sub>1</sub><br>
          Final compressed state: Volume = a&middot;h, &nbsp; Pressure P<sub>2</sub> = P<sub>1</sub> + h (in mm Hg)<br>
          Applying Boyle's Law (P<sub>1</sub>V = P<sub>2</sub>V<sub>2</sub>): &nbsp; P<sub>1</sub>V = (P<sub>1</sub> + h) a&middot;h = P<sub>1</sub>ah + ah&sup2;<br>
          &rArr; P<sub>1</sub>(V &minus; ah) = ah&sup2; &nbsp;&rArr;&nbsp;
          <strong>P<sub>1</sub> = <span class="me-frac"><span class="me-num">a&middot;h&sup2;</span><span class="me-den">V &minus; a&middot;h</span></span></strong><br>
          Since a&middot;h &ll; V: &nbsp; <strong>P<sub>1</sub> &asymp; <span class="me-frac"><span class="me-num">a&middot;h&sup2;</span><span class="me-den">V</span></span></strong> &nbsp; (Scale is non-linear / square-law: P &prop; h&sup2;)
        </div>
        <div class="block-def">
          <strong>Numerical Example:</strong> Given bulb volume <strong>V = 200 cm&sup3; = 200,000 mm&sup3;</strong>, measuring capillary area <strong>a = 1 mm&sup2;</strong>, and reading <strong>h = 20 mm</strong>:<br>
          <strong>P<sub>1</sub> = (1 &times; 20&sup2;) / 200,000 = 400 / 200,000 = 0.002 mm Hg</strong> (2 &times; 10<sup>&minus;3</sup> torr).
        </div>
      `
    },
    {
      heading: '3. Range, Merits, Limitations & Calibration Use',
      icon: '&#128295;',
      html: `
        <p><strong>Typical Range:</strong> About <strong>10<sup>&minus;6</sup> torr up to a few torr</strong>, depending on the geometry (ratio <em>a / V</em>).</p>
        <div class="block-adv"><strong>Advantages:</strong> Primary <strong>absolute vacuum gauge</strong> requiring no prior vacuum calibration; readings are independent of gas composition (follows ideal gas/Boyle's law); widely used as the reference standard to calibrate secondary gauges (Pirani, thermocouple, ionization).</div>
        <div class="block-lim"><strong>Limitations:</strong> Cannot measure condensable vapours accurately (condensation violates Boyle's law during compression); gives intermittent discrete readings rather than continuous monitoring; involves toxic mercury contamination/hazard.</div>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Principle:</strong> Isothermal Boyle\'s Law compression of large volume V into tiny volume a·h.',
      '<strong>Scale:</strong> Non-linear square law (P &prop; h&sup2;); ~10<sup>&minus;6</sup> to few torr.',
      '<strong>Limits:</strong> Intermittent only, fails for condensable vapours, mercury hazard.'
    ],
    equations: 'P1·V = (P1 + h)·ah → P1 = ah²/(V - ah) ≈ ah²/V | Example: V=200 cm³, a=1 mm², h=20 mm → P1 = 0.002 mm Hg',
    bullets: [
      'Same-bore reference capillary eliminates capillary depression error.',
      'Absolute gauge: independent of gas species; used to calibrate Pirani/ionization gauges.'
    ]
  },
  memory: {
    mnemonic: 'Squeeze to see: P = ah²/V.',
    expansion: [
      'Squeeze — Trap gas of volume V at cut-off and compress slowly (isothermal)',
      'Zero mark — Bring reference capillary mercury level to sealed capillary top',
      'Square law — Read height h; pressure P1 ≈ a·h² / V'
    ],
    story: 'To see a faint whisper pressure, trap a huge bulb of gas V and Squeeze it upward into a hairline straw of area a — its pressure shoots up h² times so mercury shows it!',
    flow: 'Lower Hg (Equalise V) -> Raise Slowly (Cut-off) -> Align Ref to Zero -> Read h -> P1 = ah²/V',
    revise30s: [
      'P2 = P1 + h in mm Hg; V2 = a·h.',
      'Not for condensable vapours; intermittent; mercury hazard.',
      'Example: (1 × 20²) / 200000 = 0.002 mm Hg.'
    ]
  },
  flashcards: [
    { front: 'Derive the simplified McLeod gauge equation P1 ≈ ah²/V.', back: 'P1V = P2·ah = (P1 + h)ah => P1 = ah²/(V - ah). Since ah << V, P1 ≈ ah²/V.' },
    { front: 'Why does the McLeod gauge fail on condensable vapours?', back: 'Compressing a vapour raises its partial pressure above saturation, condensing it to liquid and violating Boyle\'s law.' },
    { front: 'Calculate P1 if V = 200 cm³, a = 1 mm², and h = 20 mm.', back: 'V = 200,000 mm³ => P1 = (1 × 400) / 200,000 = 0.002 mm Hg.' }
  ],
  quiz: [
    {
      q: 'Why must the reference capillary in a McLeod gauge have the exact same internal bore as the measuring capillary?',
      options: ['To trap extra mercury', 'To cancel out surface-tension capillary depression errors', 'To condense vapours faster', 'To make the scale linear'],
      answer: 1,
      explain: 'Identical bore diameters ensure equal capillary depression in both arms, cancelling out error.'
    },
    {
      q: 'How does indicated pressure P1 depend on measured column height h in a McLeod gauge?',
      options: ['Linear (P ∝ h)', 'Square law (P ∝ h²)', 'Inverse (P ∝ 1/h)', 'Logarithmic'],
      answer: 1,
      explain: 'From P1 ≈ (a/V)h², pressure varies with h², giving a non-linear square-law scale.'
    }
  ],
  selfTest: [
    { q: 'Write the 6 operating steps to take a McLeod gauge reading.', a: 'Connect to vacuum, lower Hg for equalisation, raise Hg slowly past cut-off (isothermal), align reference column to zero mark, read h, and lower Hg back.' },
    { q: 'Solve: V = 200 cm³, a = 1 mm², h = 20 mm.', a: 'V = 200,000 mm³, P1 = 1 × 20² / 200,000 = 0.002 mm Hg.' },
    { q: 'State two advantages and three limitations of a McLeod gauge.', a: 'Advantages: absolute primary standard, gas-independent. Limitations: fails with condensable vapours, intermittent reading, mercury toxicity.' }
  ],
  commonMistakes: [
    'Forgetting unit conversion from cm³ to mm³ (1 cm³ = 1000 mm³) in numericals.',
    'Writing P2 = h instead of P2 = P1 + h during Boyle\'s law derivation.',
    'Omitting the reference capillary and zero line on the diagram.'
  ]
});
