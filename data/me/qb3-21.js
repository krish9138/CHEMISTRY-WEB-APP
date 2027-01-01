window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q21',
  unit: 'QB-3',
  code: 'QB3-Q21',
  marks: 7,
  title: 'Comparison: Mechanical vs. Electrical Tachometers',
  keywords: 'Mechanical vs electrical tachometers P-A-R-L flyball revolution counter drag cup tachogenerator magnetic pickup accuracy remote loading range response wear',
  diagrams: [
    {
      title: 'Mechanical Flyball vs. Electromagnetic Drag-Cup Signal Architecture',
      caption: 'Fig. 3.21: Side-by-side schematic comparing purely Mechanical Linkage Sensing (Centrifugal Flyball) against Electromagnetic / Electrical Signal Sensing (Drag Cup + Remote Path)',
      drawSteps: [
        'Draw Panel (a) Left: Mechanical Tachometer (Rotating Shaft -> Flyballs & Spring -> Mechanical Lever/Gear Linkage -> Local Dial Only, higher loading & wear).',
        'Draw Panel (b) Center: Electromagnetic / Electrical Tachometer (Input Magnet / Tachogenerator / Mag Pick-up -> Eddy/Voltage/Pulse Signal -> Long Transmission Wire -> Remote Meter, PLC & Feedback Control).',
        'Draw the 9-Point P-A-R-L Comparison Matrix Panel across the bottom/right (highlighting why drag cup sits in Electrical here).',
        'Place 8+ non-overlapping labels cleanly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb321-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">MECHANICAL VERSUS ELECTRICAL TACHOMETERS</text>

        <!-- Step 1: Mechanical Tachometer Side (Top Left x=176..524) -->
        <g data-step="1">
          <rect x="176" y="54" width="340" height="236" rx="10" fill="#f8fafc" stroke="#0284C7" stroke-width="1.8"/>
          <text x="346" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#0369a1">(a) Mechanical Type (Direct Contact &amp; Force)</text>

          <!-- Mini Flyball + Shaft + Linkage + Local Dial -->
          <rect x="234" y="96" width="12" height="148" fill="#cbd5e1" stroke="#0f172a"/>
          <line x1="240" y1="106" x2="206" y2="150" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="240" y1="106" x2="274" y2="150" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="206" cy="150" r="10" fill="#d97706" stroke="#0f172a"/>
          <circle cx="274" cy="150" r="10" fill="#d97706" stroke="#0f172a"/>
          <rect x="228" y="182" width="24" height="18" fill="#94a3b8" stroke="#0f172a"/>
          <!-- Linkage arrow to local dial -->
          <line x1="252" y1="191" x2="342" y2="191" stroke="#0f172a" stroke-width="2.5" marker-end="url(#qb321-arr)"/>
          <circle cx="384" cy="178" r="34" fill="#ffffff" stroke="#0284C7" stroke-width="2"/>
          <line x1="384" y1="178" x2="404" y2="154" stroke="#dc2626" stroke-width="2.5"/>
          <text x="384" y="226" text-anchor="middle" font-size="10.2" font-weight="700">Local Mechanical Dial</text>

          <text x="346" y="256" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Rev Counter / Flyball &rarr; Zero Power, High Wear</text>
          <text x="346" y="274" text-anchor="middle" font-size="10" fill="#475569">Preferred: Spot checks, power-less &amp; hazardous sites</text>
        </g>

        <!-- Step 2: Electrical / Electromagnetic Side (Top Right x=532..880) -->
        <g data-step="2">
          <rect x="532" y="54" width="348" height="236" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="706" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">(b) Electrical / EM Sensing &amp; Remote Path</text>

          <!-- Drag Cup + Tachogen / Pick-up Icon -->
          <rect x="556" y="136" width="52" height="58" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <text x="582" y="162" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">N / S</text>
          <text x="582" y="178" text-anchor="middle" font-size="9.5">Pick-up</text>
          <!-- Long Signal Transmission Wire -->
          <line x1="608" y1="165" x2="704" y2="165" stroke="#0F766E" stroke-width="2.4" stroke-dasharray="6,3" marker-end="url(#qb321-arr)"/>
          <text x="656" y="152" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0F766E">mV / f Signal</text>

          <!-- Remote Panel / PLC / Recorder / Feedback Control -->
          <rect x="706" y="114" width="154" height="104" rx="8" fill="#ffffff" stroke="#0F766E" stroke-width="2"/>
          <text x="783" y="138" text-anchor="middle" font-size="10.8" font-weight="700" fill="#115E59">Remote Control Room</text>
          <text x="783" y="160" text-anchor="middle" font-size="10">&bull; Digital Display</text>
          <text x="783" y="178" text-anchor="middle" font-size="10">&bull; Data Logger</text>
          <text x="783" y="196" text-anchor="middle" font-size="10">&bull; Feedback PLC Loop</text>

          <text x="706" y="256" text-anchor="middle" font-size="10.5" font-weight="700" fill="#115E59">Drag Cup / Tachogen / Mag Pick-Up &rarr; Wide Span</text>
          <text x="706" y="274" text-anchor="middle" font-size="10" fill="#475569">Note: Drag-cup = mech drive + EM eddy sensing</text>
        </g>

        <!-- Step 3: 9-Point P-A-R-L Matrix Box (Bottom Half) -->
        <g data-step="3">
          <rect x="176" y="306" width="704" height="220" rx="10" fill="#fef3c7" fill-opacity="0.32" stroke="#d97706" stroke-width="1.8"/>
          <text x="528" y="330" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b45309">P-A-R-L Nine-Point Comparison Overview</text>
          <text x="198" y="356" font-size="10.8" font-weight="700" fill="#0F766E">1. Principle: Motion / Counting / Centrifugal vs Induction / Eddy Current / Pulses</text>
          <text x="198" y="376" font-size="10.8">2. Power: Zero power (Mech) vs Self-generated or external excitation (Elec)</text>
          <text x="198" y="396" font-size="10.8">3. Accuracy &amp; Range: Lower &amp; limited (Mech) vs High &amp; wide range (Elec)</text>
          <text x="198" y="416" font-size="10.8">4. Remote &amp; Logging: Difficult locally (Mech) vs Easy wire/telemetry control (Elec)</text>
          <text x="198" y="436" font-size="10.8">5. Shaft Loading &amp; Response: High load &amp; slower (Mech) vs Small/zero load &amp; fast (Elec)</text>
          <text x="198" y="456" font-size="10.8">6. Cost &amp; Maintenance: Cheap with mechanical wear (Mech) vs Costlier with little wear (Elec)</text>
          <text x="198" y="486" font-size="10.8" font-weight="700" fill="#dc2626">Decision: Electrical dominates automation; Mechanical fits quick power-free or Ex spot checks.</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="164" y1="84" x2="234" y2="112" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="72" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="88" text-anchor="middle" fill="#0284C7">Flyball Force Principle</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="138" x2="252" y2="191" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="126" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="142" text-anchor="middle">High Shaft Loading</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="194" x2="350" y2="180" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="182" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="198" text-anchor="middle" fill="#dc2626">Local Direct Dial Only</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="252" x2="556" y2="165" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="240" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="256" text-anchor="middle" fill="#b45309">EM / Electrical Transducer</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="312" x2="656" y2="165" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="300" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="316" text-anchor="middle" fill="#0F766E">Remote Signal Line</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="368" x2="706" y2="178" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="356" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="372" text-anchor="middle" fill="#0F766E">Logging &amp; Feedback PLC</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="424" x2="600" y2="274" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="412" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="428" text-anchor="middle">Drag-Cup Class Note</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="482" x2="220" y2="482" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="470" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="486" text-anchor="middle" fill="#b45309">P-A-R-L Criteria Table</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: MECHANICAL vs ELECTRICAL TACHOMETERS</text>
        <rect x="65" y="90" width="350" height="230" fill="none" stroke="#0284C7" stroke-width="2"/><text x="240" y="118" text-anchor="middle" font-weight="700">Mechanical (Flyball / Counter)</text>
        <line x1="130" y1="150" x2="130" y2="270" stroke="#0f172a" stroke-width="4"/>
        <circle cx="95" cy="195" r="10" fill="#d97706" stroke="#0f172a"/><circle cx="165" cy="195" r="10" fill="#d97706" stroke="#0f172a"/>
        <line x1="145" y1="225" x2="260" y2="225" stroke="#0f172a" stroke-width="2"/>
        <circle cx="295" cy="225" r="32" fill="none" stroke="#0f172a"/><line x1="295" y1="225" x2="315" y2="205" stroke="#dc2626" stroke-width="2.5"/>
        <text x="240" y="295" text-anchor="middle">Local link &rarr; High load &amp; wear | Zero power</text>
        <rect x="465" y="90" width="370" height="230" fill="none" stroke="#0F766E" stroke-width="2"/><text x="650" y="118" text-anchor="middle" font-weight="700">Electrical (Drag Cup / Pick-up / Tachogen.)</text>
        <rect x="495" y="185" width="75" height="60" fill="#fef3c7" stroke="#0f172a"/><text x="532" y="220" text-anchor="middle" font-weight="700">Sensor</text>
        <line x1="570" y1="215" x2="670" y2="215" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="5,3"/>
        <rect x="670" y="175" width="135" height="80" fill="none" stroke="#0F766E" stroke-width="2"/><text x="737" y="212" text-anchor="middle" font-weight="700">Remote Meter</text><text x="737" y="232" text-anchor="middle" font-size="11">+ Logger + PLC</text>
        <text x="650" y="295" text-anchor="middle">Low/Zero load | Fast | High accuracy</text>
        <text x="450" y="405" text-anchor="middle" font-size="14" font-weight="700">P-A-R-L: Principle | Accuracy | Remote Reading | Shaft Loading (+ Range, Power, Response, Cost)</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Core Contrast & Full 9-Point Comparison Table',
      icon: '&#128202;',
      html: `
        <div class="block-def">
          <strong>Overview:</strong> Both measure rotational shaft speed; <strong>mechanical tachometers</strong> rely on physical counting or centrifugal forces, whereas <strong>electrical tachometers</strong> convert speed into electrical signals (eddy currents, induced voltage, or digital pulses). <em>(Note: A drag-cup tachometer uses a mechanical drive shaft yet senses speed electromagnetically via eddy currents, so it is classified under electrical here.)</em>
        </div>
        <table>
          <thead><tr><th>Comparison Point</th><th>Mechanical Tachometers</th><th>Electrical Tachometers</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Principle</strong></td><td>Direct gear counting or centrifugal force</td><td>EM induction, eddy current drag, or digital pulses</td></tr>
            <tr><td><strong>2. Examples</strong></td><td>Revolution counter, centrifugal flyball</td><td>Drag cup, DC/AC tachogenerators, magnetic pick-up</td></tr>
            <tr><td><strong>3. Power Supply</strong></td><td>None (100% self-contained mechanical)</td><td>Self-generated emf/eddy OR low external DC excitation</td></tr>
            <tr><td><strong>4. Accuracy</strong></td><td>Lower (slip, timing &amp; gear backlash)</td><td>High and highly repeatable</td></tr>
            <tr><td><strong>5. Remote Reading &amp; Logging</strong></td><td>Difficult (local shaft/dial readout only)</td><td>Easy transmission, chart recording &amp; PLC feedback</td></tr>
            <tr><td><strong>6. Shaft Loading</strong></td><td>High mechanical friction/inertia load</td><td>Small or zero loading (non-contact pick-up)</td></tr>
            <tr><td><strong>7. Speed Range</strong></td><td>Limited (&lt;2000–3000 counter; ~40k geared flyball)</td><td>Very wide (fractions of rpm to ultra-high speeds)</td></tr>
            <tr><td><strong>8. Dynamic Response</strong></td><td>Slow due to mechanical mass/links</td><td>Very fast response to rapid speed transients</td></tr>
            <tr><td><strong>9. Cost &amp; Maintenance</strong></td><td>Cheap upfront; higher pivot/gear wear</td><td>Higher initial cost; very little wear (brushless)</td></tr>
          </tbody>
        </table>
      `
    },
    {
      heading: '2. Why Electrical Dominates vs. When Mechanical Fits Best',
      icon: '&#129518;',
      html: `
        <ul>
          <li><strong>Why Electrical Dominates Modern Plants:</strong> Electrical signals (voltage, current, frequency pulses) transmit effortlessly over long cables to control rooms, feed automatic digital loggers, and drive closed-loop <strong>feedback speed control</strong> on turbines, drives, and robotics.</li>
          <li><strong>When Mechanical Is Still Preferred:</strong> Quick handheld maintenance spot-checks where no power is available, remote field work, or explosive hazardous atmospheres where sparks/electrical wiring are restricted.</li>
        </ul>
      `
    },
    {
      heading: '3. Applications & Engineering Conclusion',
      icon: '&#128295;',
      html: `
        <p><strong>Applications:</strong> Mechanical counters/flyballs excel in quick <strong>workshop checks</strong> and self-contained engine governors; Electrical tachometers dominate <strong>vehicles and industrial automation</strong>.</p>
        <p><strong>Conclusion:</strong> Final instrument selection always weighs required <strong>accuracy, permissible shaft loading, remote cable distance, and cost</strong>.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Drag-Cup Classification Note:</strong> Mechanically driven shaft + electromagnetic eddy-current sensing -> classed Electrical here.',
      '<strong>Electrical Dominance:</strong> Remote indication, data logging, and closed-loop feedback control.',
      '<strong>Mechanical Niche:</strong> Quick workshop checks, zero battery/power, hazardous explosion zones without sparks.'
    ],
    equations: 'Mnemonic: P-A-R-L (Principle, Accuracy, Remote Reading, Shaft Loading) + Range, Response, Cost',
    bullets: [
      '9 points: Principle, Examples, Power, Accuracy, Remote/Record, Loading, Range, Response, Cost/Wear.',
      'Select by accuracy, shaft loading, remote distance, and total cost.'
    ]
  },
  memory: {
    mnemonic: 'P-A-R-L: Principle, Accuracy, Remote, Loading.',
    expansion: [
      'P = Principle (Counting/Centrifugal vs Induction/Eddy/Pulse) & Power',
      'A = Accuracy (Lower vs High) & Applications (Workshop vs Automation)',
      'R = Remote reading, Range, Response; L = Shaft Loading (High vs Zero/Tiny)'
    ],
    story: 'Think of a mechanical pocket scale vs a smart digital load cell: the pocket spring (Mechanical) needs zero batteries for spot checks in a field, while the digital cell (Electrical) feeds computers remotely!',
    flow: 'Spot Check / Zero Power -> Mechanical | Remote Logging & PLC Control -> Electrical',
    revise30s: [
      'Drag cup = mechanical drive + eddy current sensing (grouped Electrical).',
      '9-row table covers examples, power, range, response, wear.',
      'Select based on accuracy, shaft loading, transmission distance, and cost.'
    ]
  },
  flashcards: [
    { front: 'Why is a drag-cup tachometer classified under Electrical rather than purely Mechanical here?', back: 'Although its input magnet is driven mechanically by the shaft, the speed-sensing torque works via induced electromagnetic eddy currents (Lenz\'s law).' },
    { front: 'Why do electrical tachometers dominate modern automation, and when is mechanical still chosen?', back: 'Electrical outputs can be transmitted long distances, logged, and used in feedback control. Mechanical wins for quick spot checks, zero electrical power, or hazardous environments restricting electrics.' },
    { front: 'List all 9 comparison points contrasting Mechanical and Electrical tachometers.', back: 'Principle, Examples, Power, Accuracy, Remote/Recording, Shaft Loading, Speed Range, Response Speed, and Cost/Maintenance.' }
  ],
  quiz: [
    {
      q: 'In an explosion-risk solvent store with zero electrical outlets where a technician just wants a quick shaft spot-check, which instrument makes sense?',
      options: ['High-voltage AC tachogenerator', 'Mechanical revolution counter / centrifugal tachometer', 'Slotted optical encoder requiring 24V PLC', 'Unshielded high-current commutator'],
      answer: 1,
      explain: 'Mechanical instruments need zero electricity and work cleanly in quick spot checks without electrical hazard.'
    },
    {
      q: 'Which advantage explains why Electrical tachometers dominate modern industrial drives?',
      options: ['Higher shaft friction load', 'Signals can be transmitted remotely, logged, and used for feedback speed control', 'Restricted below 100 rpm', 'Must be held manually against every turbine'],
      answer: 1,
      explain: 'Electrical voltages/pulses integrate effortlessly with remote displays, recorders, and closed-loop controllers.'
    }
  ],
  selfTest: [
    { q: 'Construct the full 9-row table comparing Mechanical and Electrical tachometers.', a: 'Covers Principle, Examples (counter/flyball vs drag cup/tachogen/mag pick-up), Power, Accuracy, Remote/Logging, Loading, Speed range, Response, Cost/Wear.' },
    { q: 'Explain drag-cup classification, why electrical dominates, and when mechanical is preferred.', a: 'Drag cup has mechanical drive + EM eddy sensing. Electrical wins via remote transmission, logging & feedback control. Mechanical fits quick checks, no power, and electrical-restricted zones.' },
    { q: 'Compare applications and decision factors between both classes.', a: 'Uses: workshop checks vs vehicles/automation. Decide by accuracy, loading, remote distance, and cost.' }
  ],
  commonMistakes: [
    'Writing fewer than 6 comparison points when an 8–9 point table is expected.',
    'Omission of why drag-cup is grouped with electrical tachometers.',
    'Forgetting why mechanical types remain handy in power-less or electrically restricted zones.'
  ]
});
