window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q4',
  unit: 'QB-3',
  code: 'QB3-Q4',
  marks: 7,
  title: 'Filled-System Pressure Thermometers (Liquid, Gas & Vapour)',
  keywords: 'Pressure thermometer filled system liquid mercury xylene gas nitrogen helium p1/T1=p2/T2 vapour pressure methyl chloride ether Bourdon capillary full compensation case compensation',
  diagrams: [
    {
      title: 'Filled-System Pressure Thermometer & Ambient Compensation Layout',
      caption: 'Fig. 3.4: Sealed sensing bulb inside protective thermowell, armoured long capillary, C-type Bourdon tube, link-sector gear, pointer/°C dial, and comparison table',
      drawSteps: [
        'Draw the process thermowell holding the cylindrical sensing bulb filled with thermometric fluid on the left.',
        'Route the long fine armoured capillary tube from the bulb to the remote circular pressure-gauge case.',
        'Inside the dial case draw the C-shaped Bourdon tube, adjustable link, toothed sector & pinion gear, and pointer over a calibrated °C dial.',
        'Add the ambient error compensation inset (Full dual-capillary vs Case bimetal link) and Liquid/Gas/Vapour summary table on the bottom-right.',
        'Label all 10+ specified elements cleanly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb304-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb304-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">PRESSURE THERMOMETER (FILLED-SYSTEM BOURDON GAUGE)</text>

        <!-- Step 1: Process Vessel Wall, Protective Thermowell & Sensing Bulb -->
        <g data-step="1">
          <!-- Process Pipe/Vessel Hatching -->
          <rect x="190" y="220" width="16" height="296" fill="url(#qb304-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="206" y="246" width="160" height="250" fill="#fef3c7" fill-opacity="0.35" stroke="#cbd5e1" stroke-width="1.2"/>
          <!-- Protective Well inserted through wall -->
          <rect x="200" y="346" width="122" height="44" rx="10" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <!-- Sensing Bulb inside Well -->
          <rect x="216" y="356" width="96" height="24" rx="8" fill="#0284C7" fill-opacity="0.45" stroke="#0f172a" stroke-width="1.8"/>
          <text x="264" y="372" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Filling Fluid</text>
        </g>

        <!-- Step 2: Armoured Long Capillary + Remote Bourdon Gauge Case -->
        <g data-step="2">
          <!-- Protective Armour outer coil sheath around capillary -->
          <path d="M 216 368 L 194 368 L 194 140 L 478 140" fill="none" stroke="#94a3b8" stroke-width="7.5" stroke-dasharray="4,2"/>
          <path d="M 216 368 L 194 368 L 194 140 L 478 140" fill="none" stroke="#0F766E" stroke-width="2.5"/>

          <!-- Remote Indicator Circular Dial Case -->
          <circle cx="534" cy="180" r="108" fill="#f8fafc" stroke="#0f172a" stroke-width="2.6"/>
          <circle cx="534" cy="180" r="96" fill="#ffffff" stroke="#0F766E" stroke-width="1.4"/>
          <!-- C-Shaped Bourdon Tube inside case -->
          <path d="M 478 140 C 482 104 548 96 584 128 C 608 152 606 196 580 218" fill="none" stroke="#d97706" stroke-width="11" stroke-linecap="round"/>
          <path d="M 478 140 C 482 104 548 96 584 128 C 608 152 606 196 580 218" fill="none" stroke="#fef3c7" stroke-width="5" stroke-linecap="round"/>
          <!-- Adjustable Link + Sector Gear + Pinion + Pointer -->
          <line x1="580" y1="218" x2="554" y2="232" stroke="#0f172a" stroke-width="2.2"/>
          <path d="M 554 232 A 24 24 0 0 1 536 206 L 552 214 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.6"/>
          <circle cx="534" cy="180" r="9" fill="#475569" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="534" y1="180" x2="504" y2="230" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Pointer Tip to Scale in deg C -->
          <polygon points="530,184 538,184 568,124" fill="#dc2626"/>
          <circle cx="534" cy="180" r="5" fill="#0f172a"/>
          <text x="534" y="256" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">Dial in &deg;C</text>
        </g>

        <!-- Step 3: Classes Comparison & Ambient Compensation Panel (Right/Bottom) -->
        <g data-step="3">
          <rect x="664" y="54" width="216" height="236" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="772" y="78" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">3 Filled-System Types</text>
          <text x="676" y="106" font-size="11" font-weight="700" fill="#0284C7">1. Liquid (Hg / Xylene):</text>
          <text x="676" y="122" font-size="10.2">Linear; small bulb; ambient</text>
          <text x="676" y="136" font-size="10.2">&amp; head compensation needed</text>

          <text x="676" y="164" font-size="11" font-weight="700" fill="#0F766E">2. Gas (N2 / Helium):</text>
          <text x="676" y="180" font-size="10.2">Linear (p1/T1 = p2/T2); wide</text>
          <text x="676" y="194" font-size="10.2">range; large sensing bulb</text>

          <text x="676" y="222" font-size="11" font-weight="700" fill="#b45309">3. Vapour (CH3Cl / Ether):</text>
          <text x="676" y="238" font-size="10.2">Non-linear; fast/sensitive;</text>
          <text x="676" y="252" font-size="10.2">reads free-surface temp only</text>

          <!-- Compensation Box Bottom Right -->
          <rect x="394" y="314" width="486" height="206" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
          <text x="637" y="338" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Ambient Error Compensation &amp; Operating Notes</text>
          <text x="637" y="366" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Gas Law at Constant Volume: &nbsp; p1 / T1 = p2 / T2</text>
          <text x="412" y="394" font-size="11" font-weight="700" fill="#0F766E">&bull; Full Compensation:</text>
          <text x="424" y="412" font-size="10.8">Second blind capillary + opposing Bourdon tube cancels capillary &amp; case errors.</text>
          <text x="412" y="438" font-size="11" font-weight="700" fill="#b45309">&bull; Case Compensation:</text>
          <text x="424" y="456" font-size="10.8">Bimetal link inside gauge case corrects local case ambient drift only.</text>
          <text x="412" y="484" font-size="10.8" fill="#dc2626">&bull; Error sources: capillary ambient temp, bulb-gauge head Δh, barometric P.</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="158" y1="86" x2="290" y2="140" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="74" width="142" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="87" y="90" text-anchor="middle">Armoured Capillary</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="138" x2="496" y2="112" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="126" width="142" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="87" y="142" text-anchor="middle" fill="#b45309">C-Shaped Bourdon Tube</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="190" x2="556" y2="136" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="178" width="142" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="87" y="194" text-anchor="middle" fill="#dc2626">Pointer &amp; &deg;C Dial</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="242" x2="544" y2="218" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="230" width="142" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="87" y="246" text-anchor="middle">Link &amp; Sector Gear</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="306" x2="226" y2="346" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="294" width="142" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="87" y="310" text-anchor="middle">Protective Well</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="368" x2="216" y2="368" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="356" width="142" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="87" y="372" text-anchor="middle" fill="#0284C7">Sensing Bulb (Fluid)</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="422" x2="194" y2="422" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="410" width="142" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="87" y="426" text-anchor="middle">Process Vessel Wall</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="478" x2="280" y2="380" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="466" width="142" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="87" y="482" text-anchor="middle" fill="#0F766E">Head / Immersion Check</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: FILLED-SYSTEM PRESSURE THERMOMETER</text>
        <rect x="80" y="300" width="140" height="46" rx="8" fill="#bae6fd" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="65" y="288" width="170" height="70" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,2"/>
        <text x="150" y="380" text-anchor="middle" font-weight="700">Bulb inside Protective Well</text>
        <polyline points="150,300 150,150 420,150" fill="none" stroke="#0f172a" stroke-width="3"/>
        <text x="275" y="136" text-anchor="middle" font-weight="700">Armoured Capillary</text>
        <circle cx="510" cy="200" r="100" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <path d="M 420 150 C 440 100 540 100 570 165" fill="none" stroke="#d97706" stroke-width="8"/>
        <line x1="570" y1="165" x2="530" y2="230" stroke="#0f172a" stroke-width="2"/>
        <line x1="510" y1="200" x2="565" y2="145" stroke="#dc2626" stroke-width="3"/>
        <text x="510" y="275" text-anchor="middle" font-weight="700">Bourdon + Link + Gear + &deg;C Dial</text>
        <text x="450" y="455" text-anchor="middle" font-size="14" font-weight="700">Liquid &amp; Gas (p1/T1 = p2/T2): Linear | Vapour Pressure: Non-Linear Scale</text>
        <text x="450" y="488" text-anchor="middle" font-size="12.5">Compensation: Dual blind capillary (Full) or Bimetal link (Case)</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle & Construction of Filled Systems',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Heating a fluid hermetically sealed inside a constant-volume sensing system alters its internal pressure (or volume expansion force), which uncoils a remote Bourdon pressure gauge calibrated directly in &deg;C.
        </div>
        <ul>
          <li><strong>Construction:</strong> Immersed metal sensing bulb (often seated inside a protective thermowell), long stainless armoured fine-bore capillary tube (several metres), C-type or spiral Bourdon tube, link-and-sector gear mechanism, and pointer moving over a &deg;C dial.</li>
          <li><strong>Working:</strong> Temperature change at the bulb shifts pressure along the capillary into the Bourdon tube; tip deflection drives the link/gear and sweeps the pointer to indicate temperature.</li>
        </ul>
      `
    },
    {
      heading: '2. Classification Table, Gas Law & Error Compensation',
      icon: '&#128202;',
      html: `
        <table>
          <thead><tr><th>Type</th><th>Common Fillings</th><th>Key Scale &amp; Design Features</th></tr></thead>
          <tbody>
            <tr><td><strong>Liquid filled</strong></td><td>Mercury, Xylene</td><td>Uniform <strong>linear scale</strong>, compact bulb; requires both ambient temperature and elevation head compensation.</td></tr>
            <tr><td><strong>Gas filled</strong></td><td>Nitrogen, Helium</td><td>Uniform <strong>linear scale</strong> (<em>p &prop; T</em> at constant volume), wide range, requires a large bulb volume.</td></tr>
            <tr><td><strong>Vapour pressure</strong></td><td>Methyl chloride, Ether</td><td><strong>Non-linear scale</strong> (crowded at low end, open at high end), very sensitive, reading depends only on the free liquid-vapour interface temperature.</td></tr>
          </tbody>
        </table>
        <div class="me-eq">
          Constant-Volume Ideal Gas Relation: &nbsp; <strong><span class="me-frac"><span class="me-num">p<sub>1</sub></span><span class="me-den">T<sub>1</sub></span></span> = <span class="me-frac"><span class="me-num">p<sub>2</sub></span><span class="me-den">T<sub>2</sub></span></span></strong> &nbsp; (with <em>T</em> in Kelvin)
        </div>
        <ul>
          <li><strong>Sources of Error:</strong> Ambient temperature swings along the capillary and Bourdon case, static head error from height difference between bulb and gauge (in liquid-filled units), partial bulb immersion, and barometric pressure shifts.</li>
          <li><strong>Compensation Methods:</strong> <em>Full Compensation</em> uses a duplicate parallel capillary (with no bulb) driving an opposing compensating Bourdon tube; <em>Case Compensation</em> fits a small bimetal link inside the gauge housing to counter case temperature drift alone.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Self-powered (no electricity needed), rugged industrial construction, allows remote dial reading up to tens of metres away, and intrinsically explosion-safe in hazardous solvent plants.</div>
        <div class="block-lim"><strong>Limitations:</strong> Slower dynamic response due to bulb thermal capacity, the entire sealed bulb–capillary–Bourdon unit must be replaced if punctured, and subject to ambient/elevation errors unless compensated.</div>
        <p><strong>Applications:</strong> Heavy automotive/marine engine coolant monitoring, industrial refrigeration cold rooms, and hazardous chemical process vessels (&minus;100 to +600 &deg;C).</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>3 Fill Classes:</strong> Liquid (Hg/xylene, linear, small bulb), Gas (N2/He, linear, large bulb), Vapour (ether/CH3Cl, non-linear).',
      '<strong>Ambient Fixes:</strong> Full compensation (second blind capillary + opposing Bourdon) vs Case compensation (bimetal link).',
      '<strong>Errors:</strong> Capillary/case ambient drift, bulb-gauge elevation head (liquid), immersion depth, barometric P.'
    ],
    equations: 'Gas Law (constant volume): p1 / T1 = p2 / T2 | T in Kelvin | Range: -100 to +600 °C',
    bullets: [
      'Vapour scale is non-linear and governed purely by liquid-vapour free surface temperature.',
      'No power needed, explosion-safe remote readout; if capillary ruptures replace whole assembly.'
    ]
  },
  memory: {
    mnemonic: 'L and G linear, V is not.',
    expansion: [
      'L (Liquid: Hg/xylene) and G (Gas: N2/He) produce evenly spaced linear &deg;C scales',
      'V (Vapour pressure: methyl chloride/ether) follows exponential curve so scale is non-linear',
      'Full compensation = blind second capillary + opposing Bourdon; Case compensation = bimetal link'
    ],
    story: 'Think of three bottles sealed with a gauge: water/oil (L) and air (G) rise smoothly with heat, while fizzy soda vapour (V) bursts faster and non-linearly as it warms!',
    flow: 'Bulb Temp -> Fluid Pressure Change -> Armoured Capillary -> Bourdon Uncoils -> Pointer Dial',
    revise30s: [
      'Gas thermometer relation: p1/T1 = p2/T2 (Kelvin).',
      'Full vs case compensation fights ambient capillary/gauge drift.',
      'Uses: engine coolant, refrigeration, explosion-risk process plants.'
    ]
  },
  flashcards: [
    { front: 'Compare Liquid-filled, Gas-filled, and Vapour-pressure thermometers by scale linearity and bulb size.', back: 'Liquid (Hg/xylene): linear, small bulb. Gas (N2/He): linear (p1/T1=p2/T2), large bulb. Vapour (CH3Cl/ether): non-linear scale, governed only by free surface temp.' },
    { front: 'How do Full Compensation and Case Compensation differ in filled-system thermometers?', back: 'Full compensation runs a second bulb-less capillary to an opposing Bourdon tube to cancel both capillary and case ambient errors; case compensation uses a bimetal link for case drift only.' },
    { front: 'List four errors in filled-system thermometers and why they are safe in explosive plants.', back: 'Errors: capillary/case ambient temp, bulb-gauge height head, immersion depth, barometric pressure. Zero electrical sparks make them intrinsically explosion-safe.' }
  ],
  quiz: [
    {
      q: 'Which filled-system thermometer has a NON-LINEAR scale and depends only on the temperature at the free liquid surface?',
      options: ['Mercury liquid-filled', 'Nitrogen gas-filled', 'Vapour-pressure (ether / methyl chloride)', 'Invar bimetal'],
      answer: 2,
      explain: 'Saturation vapour pressure rises exponentially with temperature, making vapour-pressure scales non-linear.'
    },
    {
      q: 'A nitrogen constant-volume gas thermometer reads 100 kPa at 300 K. What pressure does it indicate at 450 K?',
      options: ['66.7 kPa', '125 kPa', '150 kPa', '200 kPa'],
      answer: 2,
      explain: 'p2 = p1·(T2/T1) = 100 × (450/300) = 150 kPa.'
    }
  ],
  selfTest: [
    { q: 'Tabulate Liquid, Gas, and Vapour-pressure filled thermometers with fillings, linearity, and key traits.', a: 'Liquid (Hg/xylene): linear, small bulb, needs ambient+head comp. Gas (N2/He): linear p1/T1=p2/T2, large bulb. Vapour (CH3Cl/ether): non-linear, fast, free-surface temp only.' },
    { q: 'Explain Full vs Case compensation and list four error sources.', a: 'Errors: capillary/case ambient T, elevation head, immersion, barometric P. Full compensation uses second blind capillary + opposing Bourdon; Case uses bimetal link.' },
    { q: 'Give advantages, limitations, and three industrial applications of pressure thermometers.', a: 'Merits: no power, rugged, remote reading, explosion-safe. Limits: slow, full replacement if damaged, ambient/head errors. Uses: engines, refrigeration, chemical plants.' }
  ],
  commonMistakes: [
    'Substituting °C instead of Kelvin into p1/T1 = p2/T2.',
    'Calling vapour-pressure thermometers linear or claiming liquid-filled systems need no head compensation.',
    'Forgetting protective thermowell and armoured capillary on the diagram.'
  ]
});
