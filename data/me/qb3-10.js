window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q10',
  unit: 'QB-3',
  code: 'QB3-Q10',
  marks: 7,
  title: 'Liquid Level Measurement: Classification & Applications',
  keywords: 'Liquid level measurement direct dipstick sight glass hook float indirect hydrostatic bubbler displacer load cell capacitance resistance ultrasonic radar radiation boiler drum',
  diagrams: [
    {
      title: 'Classification Tree of Liquid Level Methods with Miniature Principle Icons',
      caption: 'Fig. 3.10: Hierarchical breakdown into Direct (Dipstick, Sight Glass, Hook, Float) and Indirect (Hydrostatic, Bubbler, Displacer, Load Cell, Capacitance, Resistance, Ultrasonic, Radar, Radiation)',
      drawSteps: [
        'Draw top root node "Liquid Level Measurement" splitting left into DIRECT methods and right into INDIRECT methods (and Continuous vs Point sensing tag).',
        'Sketch 4 mini Direct icons on the left: Dipstick, Sight Glass, Hook Gauge, and Float-Pulley.',
        'Sketch 9 mini Indirect icons on the right: Hydrostatic DP, Bubbler, Displacer, Load Cell, Capacitance, Stepped Resistance, Ultrasonic (c·t/2), Radar, and Gamma Radiation.',
        'Add Boiler Drum safety example + units card at bottom, and 9+ non-overlapping labels.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb310-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">LIQUID LEVEL MEASUREMENT: CLASSIFICATION &amp; MINI-ICONS</text>

        <!-- Step 1: Root Tree Split -->
        <g data-step="1">
          <rect x="295" y="46" width="310" height="36" rx="8" fill="#0F766E" stroke="#0f172a" stroke-width="1.8"/>
          <text x="450" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">LIQUID LEVEL MEASUREMENT</text>
          <line x1="450" y1="82" x2="450" y2="100" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="256" y1="100" x2="670" y2="100" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="256" y1="100" x2="256" y2="116" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="670" y1="100" x2="670" y2="116" stroke="#0f172a" stroke-width="1.8"/>

          <rect x="176" y="116" width="160" height="30" rx="6" fill="#dbeafe" stroke="#0284C7" stroke-width="1.6"/>
          <text x="256" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">DIRECT (Local / Simple)</text>

          <rect x="540" y="116" width="260" height="30" rx="6" fill="#ccfbf1" stroke="#0F766E" stroke-width="1.6"/>
          <text x="670" y="136" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">INDIRECT (Inferential / Remote)</text>
        </g>

        <!-- Step 2: 4 Direct Mini Icons (Left Panel) -->
        <g data-step="2">
          <rect x="176" y="156" width="234" height="276" rx="10" fill="#f8fafc" stroke="#0284C7" stroke-width="1.8"/>
          <!-- Dipstick -->
          <rect x="192" y="170" width="96" height="54" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
          <line x1="210" y1="178" x2="210" y2="218" stroke="#0f172a" stroke-width="3"/>
          <line x1="198" y1="202" x2="224" y2="202" stroke="#0284C7" stroke-width="2"/>
          <text x="240" y="218" font-size="10.2" font-weight="700">Dipstick</text>

          <!-- Sight Glass -->
          <rect x="298" y="170" width="98" height="54" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
          <rect x="310" y="180" width="24" height="36" fill="#e0f2fe" stroke="#0f172a"/>
          <line x1="334" y1="186" x2="346" y2="186" stroke="#0f172a"/><line x1="334" y1="210" x2="346" y2="210" stroke="#0f172a"/>
          <rect x="346" y="180" width="7" height="36" fill="#0284C7"/>
          <text x="360" y="202" font-size="10.2" font-weight="700">Sight Glass</text>

          <!-- Hook Gauge -->
          <rect x="192" y="236" width="96" height="54" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
          <path d="M 212 246 L 212 276 A 6 6 0 0 0 222 276 L 222 270" fill="none" stroke="#dc2626" stroke-width="2"/>
          <line x1="198" y1="270" x2="232" y2="270" stroke="#0284C7" stroke-width="1.6"/>
          <text x="256" y="268" text-anchor="middle" font-size="10.2" font-weight="700">Hook</text>

          <!-- Float Gauge -->
          <rect x="298" y="236" width="98" height="54" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
          <circle cx="322" cy="270" r="8" fill="#d97706" stroke="#0f172a"/>
          <polyline points="322,262 322,244 352,244 352,276" fill="none" stroke="#0f172a" stroke-width="1.6"/>
          <text x="372" y="268" text-anchor="middle" font-size="10.2" font-weight="700">Float</text>

          <!-- Selection & Modes Note inside Left Card -->
          <line x1="192" y1="304" x2="394" y2="304" stroke="#cbd5e1"/>
          <text x="293" y="324" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Continuous vs Point Switch</text>
          <text x="192" y="346" font-size="10.2">&bull; Mechanical: simple, local readout</text>
          <text x="192" y="366" font-size="10.2">&bull; Electrical: remote PLC control</text>
          <text x="192" y="386" font-size="10.2">&bull; Non-Contact: sticky/corrosive fluids</text>
          <text x="192" y="408" font-size="10.2" fill="#0F766E">&bull; Units: m, %, Volume, Mass</text>
        </g>

        <!-- Step 3: 9 Indirect Mini Icons (Right Panel) -->
        <g data-step="3">
          <rect x="424" y="156" width="454" height="276" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>

          <!-- 1. Hydrostatic -->
          <rect x="438" y="168" width="136" height="68" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <rect x="448" y="180" width="24" height="44" fill="#ccfbf1" stroke="#0f172a"/><circle cx="484" cy="216" r="8" fill="#fef3c7" stroke="#0f172a"/>
          <text x="530" y="196" text-anchor="middle" font-size="10.5" font-weight="700">Hydrostatic</text>
          <text x="530" y="214" text-anchor="middle" font-size="9.5">P = &rho;gh</text>

          <!-- 2. Bubbler -->
          <rect x="582" y="168" width="138" height="68" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <rect x="592" y="180" width="24" height="44" fill="#ccfbf1" stroke="#0f172a"/><line x1="604" y1="172" x2="604" y2="220" stroke="#0f172a" stroke-width="2"/>
          <text x="668" y="196" text-anchor="middle" font-size="10.5" font-weight="700">Bubbler Purge</text>
          <text x="668" y="214" text-anchor="middle" font-size="9.5">Air p = &rho;gh</text>

          <!-- 3. Displacer -->
          <rect x="728" y="168" width="136" height="68" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <rect x="738" y="180" width="24" height="44" fill="#ccfbf1" stroke="#0f172a"/><rect x="744" y="190" width="12" height="26" fill="#64748b"/>
          <text x="814" y="196" text-anchor="middle" font-size="10.5" font-weight="700">Displacer</text>
          <text x="814" y="214" text-anchor="middle" font-size="9.5">F = W&minus;&rho;gAL</text>

          <!-- 4. Load Cell -->
          <rect x="438" y="246" width="136" height="68" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <rect x="448" y="256" width="30" height="32" fill="#e0f2fe" stroke="#0f172a"/><polygon points="452,296 474,296 463,288" fill="#d97706"/>
          <text x="526" y="276" text-anchor="middle" font-size="10.5" font-weight="700">Load Cell</text>
          <text x="526" y="294" text-anchor="middle" font-size="9.5">h = m/(&rho;A)</text>

          <!-- 5. Capacitance -->
          <rect x="582" y="246" width="138" height="68" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <line x1="598" y1="256" x2="598" y2="304" stroke="#d97706" stroke-width="3"/><line x1="612" y1="256" x2="612" y2="304" stroke="#0f172a" stroke-width="2"/>
          <text x="668" y="276" text-anchor="middle" font-size="10.5" font-weight="700">Capacitance</text>
          <text x="668" y="294" text-anchor="middle" font-size="9.5">Dielectric / PTFE</text>

          <!-- 6. Resistance -->
          <rect x="728" y="246" width="136" height="68" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
          <line x1="742" y1="256" x2="742" y2="300" stroke="#0f172a" stroke-width="2"/><line x1="752" y1="256" x2="752" y2="288" stroke="#0f172a" stroke-width="2"/><line x1="762" y1="256" x2="762" y2="276" stroke="#0f172a" stroke-width="2"/>
          <text x="814" y="276" text-anchor="middle" font-size="10.5" font-weight="700">Resistance</text>
          <text x="814" y="294" text-anchor="middle" font-size="9.5">Stepped 1/Req</text>

          <!-- 7. Ultrasonic (Non-Contact) -->
          <rect x="438" y="324" width="136" height="92" rx="5" fill="#fef3c7" fill-opacity="0.45" stroke="#d97706"/>
          <path d="M 454 344 Q 466 356 478 344" fill="none" stroke="#d97706" stroke-width="2"/>
          <path d="M 458 358 Q 466 368 474 358" fill="none" stroke="#d97706" stroke-width="2"/>
          <text x="506" y="388" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Ultrasonic</text>
          <text x="506" y="404" text-anchor="middle" font-size="10" font-weight="700">d = c &middot; t / 2</text>

          <!-- 8. Radar (Non-Contact) -->
          <rect x="582" y="324" width="138" height="92" rx="5" fill="#fef3c7" fill-opacity="0.45" stroke="#d97706"/>
          <polygon points="600,340 618,340 609,356" fill="#0f172a"/>
          <text x="651" y="388" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Microwave Radar</text>
          <text x="651" y="404" text-anchor="middle" font-size="9.8">HT/HP vapour safe</text>

          <!-- 9. Radiation (Gamma Non-Contact) -->
          <rect x="728" y="324" width="136" height="92" rx="5" fill="#fef3c7" fill-opacity="0.45" stroke="#d97706"/>
          <circle cx="752" cy="348" r="8" fill="#dc2626"/><line x1="762" y1="348" x2="808" y2="348" stroke="#dc2626" stroke-dasharray="3,2"/>
          <text x="796" y="388" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Gamma Radiation</text>
          <text x="796" y="404" text-anchor="middle" font-size="9.8">Outside tank wall</text>
        </g>

        <!-- Step 4: Bottom Boiler Drum Safety & Need Box -->
        <g data-step="4">
          <rect x="176" y="446" width="702" height="78" rx="10" fill="#f8fafc" stroke="#0F766E" stroke-width="1.8"/>
          <text x="527" y="470" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">Need, Selection &amp; Boiler Drum Example</text>
          <text x="527" y="492" text-anchor="middle" font-size="10.8">&bull; Need: Inventory, process balance, safety (overflow / dry run) | Boiler Drum: must stop dry tubes &amp; steam carry-over</text>
          <text x="527" y="510" text-anchor="middle" font-size="10.5" fill="#475569">&bull; Select by: Fluid properties, corrosiveness, P, T, accuracy, contact allowed, &amp; cost</text>
        </g>

        <!-- Step 5: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="158" y1="84" x2="295" y2="64" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="72" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="88" text-anchor="middle" fill="#0F766E">Need: Safety / Inventory</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="138" x2="176" y2="132" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="126" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="142" text-anchor="middle" fill="#0284C7">Direct Visual Methods</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="196" x2="192" y2="196" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="184" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="200" text-anchor="middle">Dipstick &amp; Sight Glass</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="258" x2="192" y2="262" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="246" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="262" text-anchor="middle" fill="#b45309">Hook Gauge &amp; Float</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="322" x2="438" y2="202" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="310" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="326" text-anchor="middle" fill="#0F766E">Pressure &amp; Weight</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="378" x2="582" y2="280" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="366" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="382" text-anchor="middle" fill="#0284C7">Capacitance / Resistance</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="436" x2="438" y2="378" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="424" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="440" text-anchor="middle" fill="#b45309">Non-Contact Waves</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="494" x2="176" y2="486" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="482" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="498" text-anchor="middle" fill="#dc2626">Boiler Drum Case Study</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: LIQUID LEVEL CLASSIFICATION TREE</text>
        <rect x="300" y="54" width="300" height="40" fill="none" stroke="#0f172a" stroke-width="2"/><text x="450" y="79" text-anchor="middle" font-weight="700">Liquid Level Measurement</text>
        <line x1="450" y1="94" x2="450" y2="120" stroke="#0f172a" stroke-width="2"/>
        <line x1="220" y1="120" x2="680" y2="120" stroke="#0f172a" stroke-width="2"/>
        <rect x="80" y="135" width="280" height="190" fill="none" stroke="#0284C7" stroke-width="2"/>
        <text x="220" y="160" text-anchor="middle" font-weight="700" fill="#0284C7">DIRECT (Local / See Level)</text>
        <text x="220" y="195" text-anchor="middle">1. Dipstick | 2. Sight Glass</text>
        <text x="220" y="225" text-anchor="middle">3. Hook Gauge | 4. Float Gauge</text>
        <text x="220" y="275" text-anchor="middle" font-size="11.5">Simple, mechanical, low cost</text>
        <rect x="440" y="135" width="400" height="190" fill="none" stroke="#0F766E" stroke-width="2"/>
        <text x="640" y="160" text-anchor="middle" font-weight="700" fill="#0F766E">INDIRECT (Inferential / Remote)</text>
        <text x="640" y="195" text-anchor="middle">Hydrostatic DP, Bubbler, Displacer, Load Cell</text>
        <text x="640" y="225" text-anchor="middle">Capacitance, Stepped Resistance</text>
        <text x="640" y="255" text-anchor="middle" font-weight="700">Non-Contact: Ultrasonic (d=ct/2), Radar, Radiation</text>
        <text x="450" y="388" text-anchor="middle" font-size="14" font-weight="700">Continuous vs Point (Switch) | Units: m, %, Vol, Mass | Boiler Drum Example</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Need for Level Measurement & Direct vs. Indirect Classes',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Need:</strong> Accurate liquid-level measurement is vital for <strong>inventory tracking</strong>, continuous <strong>process mass balance control</strong>, and <strong>plant safety</strong> (preventing hazardous tank overflow or pump dry-running).
        </div>
        <ul>
          <li><strong>Direct Methods:</strong> Measure true surface elevation mechanically or visually: <strong>dipstick, sight glass, hook gauge, and float</strong> gauge.</li>
          <li><strong>Indirect (Inferential) Methods:</strong> Infer level from pressure, weight, capacitance, conductivity, or wave time-of-flight: <strong>hydrostatic pressure, bubbler, displacer, load cell, capacitance, stepped resistance, ultrasonic, microwave radar, and gamma radiation</strong>.</li>
          <li><strong>Continuous vs. Point:</strong> <em>Continuous</em> instruments read the full 0–100% height smoothly, whereas <em>point</em> level switches trigger alarms or pump relays at fixed high/low thresholds.</li>
        </ul>
        <div class="me-eq">
          Ultrasonic Non-Contact Echo Formula: &nbsp; <strong>d = <span class="me-frac"><span class="me-num">c &middot; t</span><span class="me-den">2</span></span></strong> &nbsp;&nbsp; (Units reported as <strong>height (m), %, volume, or mass</strong>)
        </div>
      `
    },
    {
      heading: '2. Method Comparison & Selection Criteria',
      icon: '&#128202;',
      html: `
        <ul>
          <li><strong>Mechanical Methods:</strong> Simple, rugged, zero power, ideal for local reading.</li>
          <li><strong>Electrical Methods:</strong> Produce 4–20 mA / digital signals ideal for remote PLC monitoring and closed-loop control.</li>
          <li><strong>Non-Contact Methods (Ultrasonic, Radar, Radiation):</strong> Ideal for sticky, corrosive, abrasive slurries, or high-pressure sterile tanks where sensor wetting is prohibited.</li>
          <li><strong>Selection Factors:</strong> Fluid density/viscosity/conductivity, corrosiveness, tank pressure &amp; temperature, required accuracy, whether probe contact is allowed, and total cost.</li>
        </ul>
      `
    },
    {
      heading: '3. Industrial Applications & Boiler Drum Case Example',
      icon: '&#128295;',
      html: `
        <p><strong>Applications:</strong> Refinery fuel storage tanks, power-plant <strong>boiler drums</strong>, chemical &amp; dairy food reactors, open water reservoirs, and sewage treatment sumps.</p>
        <div class="block-lim"><strong>Industrial Boiler Drum Example:</strong> Water level inside a steam boiler drum must be held strictly between safe high and low limits—dropping too low exposes dry furnace tubes to catastrophic overheating/rupture, while flooding too high causes wet water carry-over that damages downstream steam turbine blades.</div>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Need:</strong> Inventory management, closed-loop control, safety (no overflow / no dry-run).',
      '<strong>Direct vs Indirect:</strong> Direct = dipstick, sight glass, hook, float | Indirect = DP, bubbler, displacer, load cell, C, R, ultrasonic, radar, gamma.',
      '<strong>Boiler Drum:</strong> Prevent dry tube overheating (low) and turbine water carry-over (high).'
    ],
    equations: 'Ultrasonic Echo Distance: d = c·t / 2 | Output Units: Height (m), %, Volume, Mass',
    bullets: [
      'Continuous (full span) vs Point (fixed alarm/pump switch).',
      'Non-contact (ultrasonic/radar/radiation) handle sticky/corrosive media cleanly.'
    ]
  },
  memory: {
    mnemonic: 'Direct you see, indirect you infer.',
    expansion: [
      'Direct lets you see or touch the surface itself (dipstick, sight glass, hook, float)',
      'Indirect infers height from P, F, m, C, R, sound d = ct/2, radar, or gamma rays',
      'Continuous tracks entire tank; Point triggers high/low alarm or boiler drum protection'
    ],
    story: 'Peek through a glass teapot spout (Direct) vs weighing the closed kettle or timing an echo inside a dark well (Indirect)!',
    flow: 'Need -> Direct vs Indirect -> Continuous vs Point -> Match Fluid/P/T/Contact -> Safe Control',
    revise30s: [
      'Units: height (m), percentage (%), volume, or mass.',
      'Select by fluid traits, P, T, accuracy, corrosiveness, contact rule, cost.',
      'Uses: fuel tanks, boiler drums, chemical/food tanks, reservoirs, sewage.'
    ]
  },
  flashcards: [
    { front: 'List 4 Direct and 9 Indirect liquid level measurement techniques.', back: 'Direct: dipstick, sight glass, hook gauge, float. Indirect: hydrostatic DP, bubbler, displacer, load cell, capacitance, resistance, ultrasonic, radar, radiation.' },
    { front: 'Why is boiler drum level control critical in thermal power plants?', back: 'Too low uncovers dry tubes causing overheating and burst risk; too high causes liquid water carry-over that erodes steam turbine blades.' },
    { front: 'State the ultrasonic level equation and differentiate continuous vs point measurement.', back: 'Distance d = c·t/2. Continuous measures full tank span continuously; point detects fixed high/low threshold levels for switches/alarms.' }
  ],
  quiz: [
    {
      q: 'An ultrasonic sensor mounted above an empty tank receives a surface echo t = 6 ms later (speed of sound c = 340 m/s). What is the sensor-to-liquid distance d?',
      options: ['2.04 m', '1.02 m', '0.51 m', '3.40 m'],
      answer: 1,
      explain: 'd = c·t / 2 = (340 × 0.006) / 2 = 1.02 m.'
    },
    {
      q: 'Which group contains ONLY Indirect non-contact level techniques suitable for sticky slurries?',
      options: ['Dipstick and hook gauge', 'Sight glass and float', 'Ultrasonic, microwave radar, and gamma radiation', 'Bubbler and float'],
      answer: 2,
      explain: 'Ultrasonic, radar, and radiation measure surface level remotely without touching sticky media.'
    }
  ],
  selfTest: [
    { q: 'Classify liquid level instruments into Direct and Indirect, plus Continuous vs Point.', a: 'Direct: dipstick, sight glass, hook, float. Indirect: hydrostatic, bubbler, displacer, load cell, C, R, ultrasonic, radar, radiation. Continuous reads whole span; point triggers switches.' },
    { q: 'Compare mechanical, electrical, and non-contact level methods and give selection factors.', a: 'Mech=local/no power; Elec=remote PLC; Non-contact=sticky/corrosive. Select by liquid props, P, T, accuracy, contact, cost.' },
    { q: 'Explain ultrasonic echo formula, reported units, applications, and the boiler drum case.', a: 'd = c·t/2; units m, %, vol, mass. Uses: fuel, boiler drum, chemical/food, reservoirs, sewage. Boiler drum prevents dry tubes & carry-over.' }
  ],
  commonMistakes: [
    'Writing d = c·t instead of c·t/2 for pulse-echo ultrasonic distance.',
    'Misclassifying float or sight glass as indirect methods.',
    'Omitting continuous vs point distinction or industrial boiler drum example.'
  ]
});
