window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q8',
  unit: 'QB-3',
  code: 'QB3-Q8',
  marks: 7,
  title: 'Thermistors: NTC & PTC Types, Equations & Characteristics',
  keywords: 'Thermistor sintered semiconductor NTC PTC negative positive temperature coefficient Mn Ni Co Cu barium titanate beta exponential linearisation bead probe disc rod',
  diagrams: [
    {
      title: 'Thermistor Package Forms & Characteristic R–T Curves (NTC, PTC, Platinum)',
      caption: 'Fig. 3.8: (a) Four physical thermistor shapes (Bead, Probe, Disc, Rod); (b) Comparative Resistance vs Temperature curves highlighting NTC drop, PTC switching jump, and linear Pt RTD',
      drawSteps: [
        'Draw the 4 physical forms on the top-left: glass-coated Bead, tubular Metal/Glass Probe, pressed Disc, and axial Rod with leads.',
        'Draw the Resistance vs Temperature (R vs T) graph on the right showing three distinct curves: steep exponential NTC fall, sharp vertical PTC switching rise above Tc, and gentle positive slope of Platinum.',
        'Draw the Linearisation & Equations card on the bottom (NTC formula, α = −β/T², parallel/series resistor network).',
        'Place 9+ non-overlapping labels cleanly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb308-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">THERMISTORS: PHYSICAL FORMS &amp; NTC / PTC R–T CURVES</text>

        <!-- Step 1: Four Physical Forms (Left Column inside Box x=180..480) -->
        <g data-step="1">
          <rect x="180" y="54" width="290" height="276" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
          <text x="325" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">(a) Common Thermistor Forms</text>

          <!-- 1. Glass-Coated Bead -->
          <ellipse cx="268" cy="116" rx="18" ry="12" fill="#ccfbf1" stroke="#0F766E" stroke-width="2"/>
          <circle cx="268" cy="116" r="5" fill="#0f172a"/>
          <line x1="214" y1="112" x2="262" y2="115" stroke="#475569" stroke-width="1.8"/>
          <line x1="214" y1="120" x2="262" y2="118" stroke="#475569" stroke-width="1.8"/>
          <text x="378" y="120" text-anchor="middle" font-size="11" font-weight="700">Bead (Glass Coat)</text>

          <!-- 2. Metal/Glass Probe -->
          <path d="M 226 160 L 306 160 A 9 9 0 0 1 306 178 L 226 178 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="196" y1="166" x2="226" y2="166" stroke="#d97706" stroke-width="2"/>
          <line x1="196" y1="173" x2="226" y2="173" stroke="#0284C7" stroke-width="2"/>
          <text x="382" y="174" text-anchor="middle" font-size="11" font-weight="700">Protected Probe</text>

          <!-- 3. Pressed Disc -->
          <circle cx="268" cy="230" r="22" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/>
          <line x1="258" y1="250" x2="258" y2="270" stroke="#0f172a" stroke-width="2"/>
          <line x1="278" y1="250" x2="278" y2="270" stroke="#0f172a" stroke-width="2"/>
          <text x="382" y="234" text-anchor="middle" font-size="11" font-weight="700">Pressed Disc</text>

          <!-- 4. Cylindrical Rod -->
          <rect x="234" y="288" width="68" height="20" rx="5" fill="#d97706" fill-opacity="0.7" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="202" y1="298" x2="234" y2="298" stroke="#0f172a" stroke-width="2"/>
          <line x1="302" y1="298" x2="334" y2="298" stroke="#0f172a" stroke-width="2"/>
          <text x="394" y="302" text-anchor="middle" font-size="11" font-weight="700">Sintered Rod</text>
        </g>

        <!-- Step 2: R vs T Characteristic Plot (Top Right) -->
        <g data-step="2">
          <rect x="488" y="54" width="390" height="276" rx="10" fill="#ffffff" stroke="#0F766E" stroke-width="1.8"/>
          <text x="683" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">(b) R–T Curves: NTC vs PTC vs Platinum</text>

          <!-- Plot Axes -->
          <line x1="538" y1="286" x2="852" y2="286" stroke="#0f172a" stroke-width="2" marker-end="url(#qb308-arr)"/>
          <line x1="538" y1="286" x2="538" y2="96" stroke="#0f172a" stroke-width="2" marker-end="url(#qb308-arr)"/>
          <text x="526" y="110" text-anchor="end" font-size="10.5" font-weight="700">R (&Omega;)</text>
          <text x="844" y="304" text-anchor="end" font-size="10.5" font-weight="700">Temperature (T)</text>

          <!-- NTC Curve: steep exponential drop -->
          <path d="M 552 106 Q 584 220 670 258 T 832 278" fill="none" stroke="#dc2626" stroke-width="3"/>
          <text x="596" y="138" font-size="11" font-weight="700" fill="#dc2626">NTC (&minus;3 to &minus;5%/&deg;C)</text>

          <!-- PTC Curve: flat then sharp switching step at Tc -->
          <path d="M 552 268 L 702 266 Q 730 264 744 190 L 764 106 L 832 102" fill="none" stroke="#0284C7" stroke-width="3"/>
          <line x1="734" y1="286" x2="734" y2="112" stroke="#0284C7" stroke-width="1.2" stroke-dasharray="4,2"/>
          <text x="734" y="300" text-anchor="middle" font-size="10" font-weight="700" fill="#0284C7">Tc (Switch)</text>
          <text x="794" y="128" font-size="11" font-weight="700" fill="#0284C7">PTC</text>

          <!-- Platinum RTD reference: gentle linear slope -->
          <line x1="552" y1="252" x2="832" y2="212" stroke="#0F766E" stroke-width="2.4" stroke-dasharray="6,3"/>
          <text x="802" y="204" text-anchor="end" font-size="10.5" font-weight="700" fill="#0F766E">Pt RTD (Linear)</text>
        </g>

        <!-- Step 3: Governing Equations & Linearisation Panel (Bottom Half) -->
        <g data-step="3">
          <rect x="180" y="346" width="698" height="178" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="529" y="370" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Governing NTC Equation, Manufacture &amp; Linearisation</text>
          <text x="529" y="396" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">R = R0 &middot; exp[ &beta;(1/T &minus; 1/T0) ] &nbsp;|&nbsp; &alpha; = &minus;&beta; / T&sup2; (T in Kelvin)</text>
          <text x="200" y="424" font-size="11" font-weight="700" fill="#dc2626">&bull; NTC Materials: Sintered Mn, Ni, Co, Cu oxides (Measurement, compensation, inrush limit)</text>
          <text x="200" y="446" font-size="11" font-weight="700" fill="#0284C7">&bull; PTC Materials: Doped Barium Titanate (Motor overload &amp; self-regulating heaters)</text>
          <text x="200" y="468" font-size="10.8">&bull; Linearisation: Shunt parallel resistor / series divider resistor, or microcontroller lookup table</text>
          <text x="200" y="490" font-size="10.8" fill="#475569">&bull; High base resistance (k&Omega;) makes wire lead resistance negligible; &minus;50 to +150 &deg;C typical span</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="162" y1="84" x2="250" y2="112" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="72" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="88" text-anchor="middle" fill="#0F766E">Glass-Coated Bead</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="142" x2="226" y2="168" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="130" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="146" text-anchor="middle">Probe Assembly</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="204" x2="246" y2="228" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="192" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="208" text-anchor="middle" fill="#b45309">Pressed Disc Form</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="274" x2="234" y2="298" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="262" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="278" text-anchor="middle">Sintered Rod &amp; Leads</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="338" x2="554" y2="122" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="326" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="342" text-anchor="middle" fill="#dc2626">NTC Exponential Curve</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="394" x2="736" y2="180" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="382" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="398" text-anchor="middle" fill="#0284C7">PTC Switching Jump</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="450" x2="640" y2="238" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="438" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="454" text-anchor="middle" fill="#0F766E">Linear Pt Reference</text>
          </g>
          <g class="svg-label-item">
            <line x1="162" y1="504" x2="210" y2="472" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="492" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="89" y="508" text-anchor="middle">Linearisation Network</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: THERMISTOR FORMS &amp; R–T CURVES</text>
        <rect x="60" y="80" width="290" height="280" fill="none" stroke="#0f172a" stroke-width="2"/><text x="205" y="106" text-anchor="middle" font-weight="700">4 Sintered Forms (Glass/Epoxy)</text>
        <circle cx="130" cy="145" r="10" fill="#ccfbf1" stroke="#0f172a"/><text x="165" y="150">Bead</text>
        <rect x="105" y="185" width="54" height="16" rx="6" fill="#cbd5e1" stroke="#0f172a"/><text x="175" y="198">Probe</text>
        <circle cx="130" cy="242" r="18" fill="#fef3c7" stroke="#0f172a"/><text x="165" y="247">Disc</text>
        <rect x="105" y="290" width="54" height="16" fill="#d97706" stroke="#0f172a"/><text x="175" y="303">Rod</text>
        <line x1="450" y1="350" x2="820" y2="350" stroke="#0f172a" stroke-width="2"/>
        <line x1="450" y1="350" x2="450" y2="85" stroke="#0f172a" stroke-width="2"/>
        <path d="M 465 95 Q 510 260 800 340" fill="none" stroke="#dc2626" stroke-width="3"/><text x="530" y="140" fill="#dc2626" font-weight="700">NTC (-3 to -5%/&deg;C)</text>
        <path d="M 465 335 L 650 332 L 690 105 L 800 100" fill="none" stroke="#0284C7" stroke-width="3"/><text x="720" y="135" fill="#0284C7" font-weight="700">PTC (Switch)</text>
        <line x1="465" y1="315" x2="800" y2="275" stroke="#0F766E" stroke-width="2" stroke-dasharray="5,3"/><text x="735" y="268" fill="#0F766E" font-weight="700">Pt RTD</text>
        <text x="450" y="438" text-anchor="middle" font-size="14" font-weight="700">R = R0 &middot; exp[&beta;(1/T &minus; 1/T0)] &nbsp;|&nbsp; &alpha; = &minus;&beta;/T&sup2; (T in K)</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Definition, Forms, Manufacture & Sensitivity',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Thermistor:</strong> A thermally sensitive semiconductor resistor fabricated from sintered metal-oxide powders whose resistance changes dramatically over small temperature swings.
        </div>
        <ul>
          <li><strong>Common Forms:</strong> Micro <strong>Bead</strong> (fastest), stainless <strong>Probe</strong>, pressed <strong>Disc</strong>, and cylindrical <strong>Rod</strong>.</li>
          <li><strong>Manufacture:</strong> Metal-oxide powders are blended, pressed or shaped around alloy leads, <strong>sintered</strong> at high kiln temperatures into a dense ceramic, and sealed inside a protective glass or epoxy coating.</li>
          <li><strong>NTC Sensitivity:</strong> Exhibits a steep negative temperature coefficient around <strong>&minus;3 to &minus;5% per &deg;C</strong>—many times larger than platinum (&alpha;<sub>Pt</sub> &asymp; +0.385%/&deg;C), enabling millikelvin resolution with negligible cable-lead error because base resistance is in k&Omega;.</li>
        </ul>
        <div class="me-eq">
          NTC Characteristic Equation: &nbsp; <strong>R = R<sub>0</sub> &middot; exp[ &beta; ( <span class="me-frac"><span class="me-num">1</span><span class="me-den">T</span></span> &minus; <span class="me-frac"><span class="me-num">1</span><span class="me-den">T<sub>0</sub></span></span> ) ]</strong> &nbsp;&nbsp;|&nbsp;&nbsp; Sensitivity Coefficient: &nbsp; <strong>&alpha; = <span class="me-frac"><span class="me-num">&minus;&beta;</span><span class="me-den">T&sup2;</span></span></strong> &nbsp;(T in Kelvin)
        </div>
      `
    },
    {
      heading: '2. NTC vs. PTC Comparison Table & Linearisation',
      icon: '&#128202;',
      html: `
        <table>
          <thead><tr><th>Point</th><th>NTC (Negative Temp. Coefficient)</th><th>PTC (Positive Temp. Coefficient)</th></tr></thead>
          <tbody>
            <tr><td><strong>Resistance vs. Temp</strong></td><td>Falls smoothly and exponentially with temperature rise</td><td>Rises abruptly (switches steeply) above a Curie switching point</td></tr>
            <tr><td><strong>Semiconductor Material</strong></td><td>Sintered oxides of <strong>Mn, Ni, Co, Cu</strong></td><td>Doped <strong>barium titanate (BaTiO<sub>3</sub>)</strong></td></tr>
            <tr><td><strong>Key Uses</strong></td><td>Precision temperature sensing, cold-junction compensation, inrush current limiting</td><td>Motor/transformer over-current protection, self-regulating heaters</td></tr>
          </tbody>
        </table>
        <p><strong>Linearisation Methods:</strong> Because the raw NTC curve is strongly exponential, linearity over moderate windows is achieved using a precision <strong>shunt parallel resistor or series resistor</strong> divider, or digitally via a microcontroller <strong>lookup table</strong>.</p>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Extremely high sensitivity (&minus;3 to &minus;5%/&deg;C), tiny bead size and fast response, low cost, and large base resistance makes lead-wire resistance negligible.</div>
        <div class="block-lim"><strong>Limitations:</strong> Strongly non-linear <em>R–T</em> curve, narrow useful temperature span (&minus;50 to 150 &deg;C typical), self-heating error at high bridge current, and slow resistance ageing unless pre-stabilised.</div>
        <p><strong>Applications:</strong> Automotive coolant/intake sensors, household appliances, clinical digital medical thermometers, and lithium-ion battery pack thermal protection.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Forms & Manufacture:</strong> Bead, probe, disc, rod; pressed metal oxides sintered & coated in glass/epoxy.',
      '<strong>NTC vs PTC:</strong> NTC falls (-3 to -5%/°C, Mn/Ni/Co/Cu oxides); PTC jumps at Tc (doped BaTiO3).',
      '<strong>Linearisation:</strong> Parallel/series padding resistor or software lookup table.'
    ],
    equations: 'NTC: R = R0 · exp[β(1/T − 1/T0)] | α = −β/T² (T in Kelvin)',
    bullets: [
      'Typical span -50 to 150 °C; huge kΩ sensitivity ignores cable lead resistance.',
      'NTC: sensing/compensation/inrush; PTC: motor protection/self-regulating heaters.'
    ]
  },
  memory: {
    mnemonic: 'N goes down, P goes up.',
    expansion: [
      'N (NTC) goes DOWN exponentially (-3 to -5%/°C) from Mn/Ni/Co/Cu oxides',
      'P (PTC) shoots UP sharply above switching point from doped BaTiO3 for heater/motor protection',
      'R = R0·exp[β(1/T − 1/T0)] and α = −β/T² with Kelvin temperature'
    ],
    story: 'Think of N and P as an elevator vs a safety barrier: NTC glides DOWN smoothly like a slide as it gets warmer, while PTC snaps UP like an electric breaker when things get too hot!',
    flow: 'Oxide Powder -> Sintered Bead/Disc -> R = R0 exp[β(1/T−1/T0)] -> Parallel R Linearisation',
    revise30s: [
      'Bead = fastest; high kΩ R makes 2-wire leads negligible.',
      'Sensitivity ~10× Pt RTD; range typical −50 to 150 °C.',
      'Uses: medical thermometers, battery packs, cars, appliances.'
    ]
  },
  flashcards: [
    { front: 'Compare NTC and PTC thermistors by R–T curve, materials, and applications.', back: 'NTC falls exponentially (Mn/Ni/Co/Cu oxides; temperature sensing, CJC, inrush limiting). PTC jumps steeply above switching T (doped BaTiO3; motor overload, self-regulating heaters).' },
    { front: 'State the NTC equation, sensitivity α, and typical sensitivity magnitude.', back: 'R = R0·exp[β(1/T − 1/T0)] and α = −β/T² (T in K), giving −3 to −5% per °C.' },
    { front: 'How are thermistors manufactured and how is an NTC thermistor linearised?', back: 'Oxide powders are pressed with leads, sintered at high temperature, and sealed in glass/epoxy. Linearisation uses a parallel/series resistor or a software lookup table.' }
  ],
  quiz: [
    {
      q: 'What is the temperature coefficient α of an NTC thermistor having β = 3600 K at T = 300 K?',
      options: ['+4.0% / °C', '-4.0% / °C', '-0.385% / °C', '+12% / °C'],
      answer: 1,
      explain: 'α = −β/T² = −3600 / (300²) = −3600 / 90,000 = −0.04 /K = −4.0% per °C.'
    },
    {
      q: 'Which ceramic material is sintered to produce a switching PTC thermistor?',
      options: ['Mn–Ni–Co–Cu oxides', 'Doped barium titanate (BaTiO3)', 'Pure platinum foil', 'Invar alloy'],
      answer: 1,
      explain: 'Doped barium titanate shows a sharp Curie-point resistance rise for motor protection and self-regulating heaters.'
    }
  ],
  selfTest: [
    { q: 'Give thermistor formula R(T), α = −β/T², 4 physical forms, manufacture steps, and linearisation.', a: 'R = R0·exp[β(1/T−1/T0)]; α = −β/T². Forms: bead, probe, disc, rod. Pressed oxides sintered & coated in glass/epoxy. Linearised with parallel/series resistor or lookup table.' },
    { q: 'Tabulate NTC vs PTC thermistors across R-T behaviour, materials, and uses.', a: 'NTC drops (-3 to -5%/°C, Mn/Ni/Co/Cu oxides; sensing/inrush) vs PTC jumps sharply at switch T (doped BaTiO3; motor protection/heaters).' },
    { q: 'Explain why thermistor lead resistance error is small and list limitations/uses.', a: 'High nominal kΩ resistance swamps small lead wire ohms. Limits: non-linear, -50..150 °C range, self-heating, ageing. Uses: cars, appliances, medical thermometers, batteries.' }
  ],
  commonMistakes: [
    'Substituting Celsius instead of Kelvin into R = R0·exp[β(1/T − 1/T0)] and α = −β/T².',
    'Confusing NTC (sensing oxides) with PTC (doped barium titanate switching ceramic).',
    'Claiming thermistors tolerate +1000 °C furnace temperatures like thermocouples.'
  ]
});
