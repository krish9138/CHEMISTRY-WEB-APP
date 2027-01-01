window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB1-Q11',
  unit: 'QB-1',
  code: 'QB1-Q11',
  marks: 7,
  title: 'Bridgman High-Pressure Gauge',
  keywords: 'Bridgman hydrostatic pressure resistance wire manganin gold-chrome kerosene bellows thick steel chamber 1000 MPa Carey-Foster 0.25%',
  diagrams: [
    {
      title: 'Bridgman High-Pressure Manganin Coil Gauge & Bridge',
      caption: 'Fig. 1.11: Heavy steel chamber with flexible bellows, kerosene insulating bath, loosely wound manganin coil, high-pressure insulated seals, and Wheatstone/Carey-Foster bridge',
      drawSteps: [
        'Draw the heavy cross-hatched thick steel pressure vessel with bottom pressure inlet port and top sealed bulkhead.',
        'Draw the corrugated flexible bellows separating process fluid from the inner kerosene-filled insulating chamber.',
        'Insert the cylindrical insulating former wound loosely with the manganin sensing coil and insulated high-pressure lead seals.',
        'Connect the coil leads externally to a Wheatstone / Carey-Foster bridge with DC supply and sensitive galvanometer.',
        'Add pressure flow arrows and label all 10+ components cleanly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb111-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb111-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#475569" stroke-width="1.5"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">BRIDGMAN HIGH-PRESSURE GAUGE (UP TO 1000+ MPa)</text>

        <!-- Step 1: Heavy Steel Chamber & Inlet -->
        <g data-step="1">
          <path d="M 120 98 L 392 98 L 392 436 L 288 436 L 288 494 L 224 494 L 224 436 L 120 436 Z" fill="url(#qb111-hatch)" stroke="#0f172a" stroke-width="2.6"/>
          <!-- Inner cavity -->
          <rect x="162" y="138" width="188" height="260" rx="6" fill="#fef3c7" fill-opacity="0.55" stroke="#0f172a" stroke-width="2"/>
          <!-- Inlet bore -->
          <rect x="240" y="398" width="32" height="96" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="256" y1="538" x2="256" y2="496" stroke="#0F766E" stroke-width="2.8" marker-end="url(#qb111-arr)"/>
        </g>

        <!-- Step 2: Flexible Bellows & Kerosene -->
        <g data-step="2">
          <!-- Bellows separating bottom port fluid from kerosene -->
          <path d="M 206 398 L 206 378 L 194 368 L 206 358 L 194 348 L 206 338 L 306 338 L 318 348 L 306 358 L 318 368 L 306 378 L 306 398 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <line x1="256" y1="392" x2="256" y2="346" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb111-arr)"/>
        </g>

        <!-- Step 3: Former, Manganin Coil & Sealed Leads -->
        <g data-step="3">
          <rect x="218" y="188" width="76" height="122" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <!-- Loose manganin coil turns -->
          <path d="M 214 202 H 298 M 214 218 H 298 M 214 234 H 298 M 214 250 H 298 M 214 266 H 298 M 214 282 H 298 M 214 298 H 298" stroke="#d97706" stroke-width="3.2" stroke-linecap="round"/>
          <!-- High-pressure insulated seals in top wall -->
          <rect x="218" y="92" width="20" height="52" fill="#0284C7" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="274" y="92" width="20" height="52" fill="#0284C7" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="228" y1="202" x2="228" y2="92" stroke="#d97706" stroke-width="2.4"/>
          <line x1="284" y1="298" x2="284" y2="92" stroke="#d97706" stroke-width="2.4"/>
        </g>

        <!-- Step 4: Wheatstone / Carey-Foster Bridge -->
        <g data-step="4">
          <polyline points="228,92 228,68 536,68 536,248" fill="none" stroke="#0f172a" stroke-width="2"/>
          <polyline points="284,92 284,80 518,80 518,224 536,224" fill="none" stroke="#0f172a" stroke-width="2"/>
          <!-- Diamond Bridge -->
          <line x1="680" y1="118" x2="550" y2="248" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="680" y1="118" x2="810" y2="248" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="550" y1="248" x2="680" y2="378" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="810" y1="248" x2="680" y2="378" stroke="#0f172a" stroke-width="2.2"/>
          <rect x="592" y="164" width="54" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2" transform="rotate(-45 619 178)"/>
          <text x="580" y="156" font-size="11.5" font-weight="700" fill="#b45309">Rm (Coil)</text>
          <rect x="716" y="164" width="54" height="28" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" transform="rotate(45 743 178)"/>
          <rect x="592" y="298" width="54" height="28" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" transform="rotate(45 619 312)"/>
          <rect x="716" y="298" width="54" height="28" rx="5" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" transform="rotate(-45 743 312)"/>
          <!-- Galvanometer -->
          <line x1="550" y1="248" x2="652" y2="248" stroke="#0F766E" stroke-width="2.2"/>
          <line x1="708" y1="248" x2="810" y2="248" stroke="#0F766E" stroke-width="2.2"/>
          <circle cx="680" cy="248" r="24" fill="#ffffff" stroke="#0F766E" stroke-width="2.2"/>
          <text x="680" y="254" text-anchor="middle" font-size="14" font-weight="700" fill="#0F766E">G</text>
          <!-- Supply -->
          <polyline points="680,118 680,90 854,90 854,406 680,406 680,378" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="854" cy="248" r="18" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <text x="854" y="253" text-anchor="middle" font-size="11.5" font-weight="700">Vs</text>

          <rect x="498" y="438" width="374" height="62" rx="8" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.6"/>
          <text x="685" y="464" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">R = R0(1 + b·&Delta;P) &nbsp;|&nbsp; b(Manganin) &asymp; 2.5&times;10<sup>&minus;11</sup> / Pa</text>
          <text x="685" y="486" text-anchor="middle" font-size="11" fill="#475569">For 100 MPa: &Delta;R/R &asymp; 0.25% (Carey-Foster / sensitive bridge)</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="120" y1="186" x2="90" y2="186" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="10" y="168" width="96" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="58" y="183" text-anchor="middle">Heavy Steel</text>
            <text x="58" y="197" text-anchor="middle">Chamber</text>
          </g>
          <g class="svg-label-item">
            <line x1="182" y1="226" x2="104" y2="238" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="8" y="222" width="98" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="57" y="237" text-anchor="middle">Kerosene</text>
            <text x="57" y="251" text-anchor="middle">(Insulating)</text>
          </g>
          <g class="svg-label-item">
            <line x1="214" y1="252" x2="112" y2="294" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="8" y="280" width="104" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="60" y="295" text-anchor="middle" fill="#b45309">Manganin Coil</text>
            <text x="60" y="309" text-anchor="middle">on Former</text>
          </g>
          <g class="svg-label-item">
            <line x1="196" y1="364" x2="112" y2="364" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="12" y="350" width="98" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="61" y="366" text-anchor="middle">Bellows</text>
          </g>
          <g class="svg-label-item">
            <line x1="218" y1="114" x2="118" y2="114" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="10" y="96" width="106" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="63" y="111" text-anchor="middle" fill="#0284C7">High-Pressure</text>
            <text x="63" y="125" text-anchor="middle" fill="#0284C7">Insulated Seal</text>
          </g>
          <g class="svg-label-item">
            <line x1="392" y1="416" x2="432" y2="416" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="342" y="458" width="136" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="410" y="474" text-anchor="middle" fill="#0F766E">Pressure Inlet (&Delta;P)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="352" y="48" width="134" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="419" y="63" text-anchor="middle">Lead Connections</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="608" y="394" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="680" y="410" text-anchor="middle">Carey-Foster Bridge</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: BRIDGMAN HIGH-PRESSURE GAUGE</text>
        <rect x="90" y="120" width="230" height="290" fill="none" stroke="#0f172a" stroke-width="4"/>
        <rect x="155" y="175" width="100" height="105" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <text x="205" y="232" text-anchor="middle" font-weight="700">Manganin Coil</text>
        <path d="M 155 345 L 145 335 L 155 325 L 255 325 L 265 335 L 255 345 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
        <text x="205" y="370" text-anchor="middle" font-size="11" font-weight="700">Kerosene + Bellows</text>
        <line x1="205" y1="455" x2="205" y2="412" stroke="#0F766E" stroke-width="3"/><text x="205" y="476" text-anchor="middle" font-weight="700">Pressure Port</text>
        <polyline points="180,175 180,85 520,85" fill="none" stroke="#0f172a" stroke-width="2"/>
        <polyline points="230,175 230,100 520,100" fill="none" stroke="#0f172a" stroke-width="2"/>
        <polygon points="680,120 550,250 680,380 810,250" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="550" y1="250" x2="810" y2="250" stroke="#0F766E" stroke-width="2"/>
        <circle cx="680" cy="250" r="20" fill="#ffffff" stroke="#0F766E" stroke-width="2"/><text x="680" y="255" text-anchor="middle" font-weight="700">G</text>
        <text x="680" y="440" text-anchor="middle" font-size="14" font-weight="700">R = R0(1 + b·&Delta;P) &nbsp;|&nbsp; b &asymp; 2.5&times;10<sup>&minus;11</sup> / Pa</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Relation & Construction',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> The electrical resistance of certain metal alloys changes linearly when subjected to uniform hydrostatic pressure.
        </div>
        <div class="me-eq">
          R = R<sub>0</sub>(1 + b&middot;&Delta;P) &nbsp;&nbsp;&rArr;&nbsp;&nbsp;
          <strong>&Delta;P = <span class="me-frac"><span class="me-num">R &minus; R<sub>0</sub></span><span class="me-den">R<sub>0</sub>&middot;b</span></span></strong><br>
          For <strong>manganin</strong>: pressure coefficient <strong>b &asymp; 2.5 &times; 10<sup>&minus;11</sup> Pa<sup>&minus;1</sup></strong>
        </div>
        <h4>Construction</h4>
        <ul>
          <li>A loosely wound coil of fine <strong>manganin wire</strong> (gold-chrome is also used) mounted strain-free on an insulating former.</li>
          <li>Enclosed inside a heavy thick-walled steel high-pressure chamber filled with an insulating liquid (<strong>kerosene</strong>).</li>
          <li>A flexible metallic <strong>bellows</strong> separates the aggressive process fluid at the inlet port from the kerosene chamber while transmitting full hydrostatic pressure.</li>
          <li>High-pressure insulated ceramic/cone seals pass electrical leads outward to a sensitive <strong>Carey-Foster or Wheatstone bridge</strong> and galvanometer.</li>
        </ul>
      `
    },
    {
      heading: '2. Working, Manganin Choice, Calibration & Uses',
      icon: '&#9881;',
      html: `
        <ol>
          <li>Process fluid pressure compresses the flexible bellows, elevating pressure uniformly inside the kerosene bath around the manganin coil.</li>
          <li>Wait briefly for thermal equilibrium (since sudden liquid compression heats the kerosene temporarily).</li>
          <li>The sensitive Wheatstone / Carey-Foster bridge detects the tiny change in coil resistance, calibrated directly in MPa.</li>
        </ol>
        <ul>
          <li><strong>Why Manganin?</strong> Manganin has a <em>very low temperature coefficient of resistance</em> and a <em>nearly linear response</em> to hydrostatic pressure.</li>
          <li><strong>Small-Change Example:</strong> Even at <strong>100 MPa</strong> (10<sup>8</sup> Pa), fractional change <strong>&Delta;R/R<sub>0</sub> = b&middot;&Delta;P = 2.5 &times; 10<sup>&minus;11</sup> &times; 10<sup>8</sup> = 0.0025 (only 0.25%)</strong>, hence the need for a Carey-Foster or ultra-sensitive bridge.</li>
          <li><strong>Calibration:</strong> Calibrated against known primary high pressures generated by a high-pressure <strong>dead-weight (pressure balance) standard</strong>.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Uses',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Measures extreme pressures (<strong>up to 1000 MPa and beyond</strong>), fast response, simple sensing element.</div>
        <div class="block-lim"><strong>Limitations:</strong> Very small percentage resistance change, requires careful calibration and temperature stabilization, expensive high-pressure insulated lead seals.</div>
        <p><strong>Uses:</strong> High-pressure physics/materials research, secondary calibration standard, hydrostatic extrusion presses, and synthesis autoclaves.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Material:</strong> Manganin coil (or gold-chrome) in kerosene inside thick steel bomb + flexible bellows.',
      '<strong>Why Manganin:</strong> Ultra-low temp coefficient + nearly linear pressure curve.',
      '<strong>Range:</strong> To <strong>1000 MPa</strong> and beyond; read by Carey-Foster / sensitive Wheatstone bridge.'
    ],
    equations: 'R = R0(1 + b·ΔP) | b ≈ 2.5 × 10⁻¹¹ / Pa | At 100 MPa: ΔR/R ≈ 0.25%',
    bullets: [
      'Wait after compression so transient kerosene compression heat equilibrates.',
      'Calibrate against a dead-weight pressure balance standard.'
    ]
  },
  memory: {
    mnemonic: 'Bridgman: Big pressure, manganin Bridge.',
    expansion: [
      'Big pressure — Thick steel chamber up to 1000+ MPa',
      'Manganin — Coil in kerosene with bellows (low temp coeff)',
      'Bridge — Carey-Foster / Wheatstone detects tiny 0.25% per 100 MPa shift'
    ],
    story: 'Think of squeezing a coil of manganin under an ocean of kerosene inside a cannon barrel — wait for the heat to settle, then weigh that 0.25% resistance nudge on a bridge!',
    flow: 'High Pressure -> Bellows -> Kerosene -> Manganin Coil ΔR -> Carey-Foster Bridge -> ΔP',
    revise30s: [
      'ΔP = (R - R0)/(R0·b), b ≈ 2.5 × 10⁻¹¹ Pa⁻¹.',
      'Wait for temperature equilibrium after fluid compression.',
      'Carey-Foster bridge resolves 0.25% change at 100 MPa.'
    ]
  },
  flashcards: [
    { front: 'Why is manganin chosen for the Bridgman gauge coil?', back: 'Manganin has a very low temperature coefficient of resistance and a nearly linear resistance-pressure response.' },
    { front: 'What is the fractional resistance change ΔR/R0 of manganin at 100 MPa?', back: 'ΔR/R0 = (2.5 × 10⁻¹¹)(10⁸ Pa) = 0.0025 = 0.25%, requiring a Carey-Foster or sensitive Wheatstone bridge.' },
    { front: 'Why wait before reading a Bridgman gauge after pressure rises?', back: 'Rapid compression of the insulating kerosene briefly heats the liquid; waiting ensures thermal equilibrium.' }
  ],
  quiz: [
    {
      q: 'What insulating liquid transmits hydrostatic pressure from the bellows to the manganin coil in a Bridgman gauge?',
      options: ['Mercury', 'Kerosene', 'Dilute H2SO4', 'Liquid nitrogen'],
      answer: 1,
      explain: 'Kerosene provides electrical insulation around the manganin coil while transmitting hydrostatic pressure uniformly.'
    },
    {
      q: 'What pressure range is the Bridgman gauge especially suited for?',
      options: ['Vacuum (10⁻⁶ torr)', 'Low draft (0–100 Pa)', 'Very high pressures up to 1000 MPa and beyond', 'Atmospheric pressure only'],
      answer: 2,
      explain: 'Bridgman manganin gauges operate smoothly into the 1000+ MPa range.'
    }
  ],
  selfTest: [
    { q: 'Write the resistance-pressure formula and compute ΔR/R for 100 MPa.', a: 'R = R0(1 + bΔP); with b = 2.5×10⁻¹¹/Pa and ΔP = 10⁸ Pa, ΔR/R = 0.0025 (0.25%).' },
    { q: 'Explain the role of the bellows, kerosene, and sealed leads in a Bridgman gauge.', a: 'Bellows isolates corrosive/process media; kerosene insulates and transmits hydrostatic pressure to the coil; sealed leads extract resistance signals safely under ultra-high pressure.' },
    { q: 'List three applications of the Bridgman gauge.', a: 'High-pressure research, secondary calibration, and metal extrusion.' }
  ],
  commonMistakes: [
    'Writing b = 2.5×10⁻¹¹ per MPa instead of per Pa (check units carefully!).',
    'Forgetting the bellows separating process fluid from kerosene.',
    'Not mentioning waiting for compression heat equilibrium or Carey-Foster bridge.'
  ]
});
