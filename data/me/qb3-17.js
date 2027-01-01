window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q17',
  unit: 'QB-3',
  code: 'QB3-Q17',
  marks: 7,
  title: 'Speed Measurement: Classification, Formulas & Selection',
  keywords: 'Speed measurement angular omega = 2 pi N / 60 M-E-C-O mechanical electrical contactless optical stroboscope magnetic pickup N = 60f/T photoelectric',
  diagrams: [
    {
      title: 'Classification Tree of Speed Measurement (M-E-C-O + Frictional/Fluid)',
      caption: 'Fig. 3.17: Hierarchical classification of Speed/Tachometer sensors (Mechanical, Electrical, Contactless Electrical, Optical, Frictional/Fluid) with key formulas ω = 2πN/60 and N = 60f/T',
      drawSteps: [
        'Draw top root node "Speed Measurement (v in m/s | N in rpm, ω = 2πN/60)" and sub-groupings (Contact vs Non-Contact, Analog vs Digital, Average vs Instantaneous).',
        'Branch out the four main M-E-C-O classes plus Frictional/Fluid types cleanly across center-right.',
        'Include mini formula blocks for Magnetic Pick-up (N = 60f/T), Photoelectric slotted disc/reflective mark, and Selection criteria.',
        'Label all 9+ classification nodes cleanly without overlap.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb317-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">SPEED MEASUREMENT: CLASSIFICATION &amp; FUNDAMENTAL FORMULAS</text>

        <!-- Step 1: Root Node & Orthogonal Tags -->
        <g data-step="1">
          <rect x="255" y="48" width="440" height="38" rx="8" fill="#0F766E" stroke="#0f172a" stroke-width="1.8"/>
          <text x="475" y="72" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff">SPEED MEASUREMENT (v m/s | N rpm | &omega; = 2&pi;N/60)</text>

          <line x1="475" y1="86" x2="475" y2="108" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="230" y1="108" x2="795" y2="108" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="230" y1="108" x2="230" y2="128" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="395" y1="108" x2="395" y2="128" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="585" y1="108" x2="585" y2="128" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="795" y1="108" x2="795" y2="128" stroke="#0f172a" stroke-width="1.6"/>
        </g>

        <!-- Step 2: M-E-C-O Branch Boxes -->
        <g data-step="2">
          <!-- M: Mechanical -->
          <rect x="174" y="128" width="144" height="164" rx="8" fill="#f8fafc" stroke="#0284C7" stroke-width="1.8"/>
          <text x="246" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0369a1">1. MECHANICAL</text>
          <text x="246" y="176" text-anchor="middle" font-size="10.8">&bull; Revolution Counter</text>
          <text x="246" y="198" text-anchor="middle" font-size="10.8">&bull; Centrifugal Flyball</text>
          <text x="246" y="220" text-anchor="middle" font-size="10.8">&bull; Vibrating Reed</text>
          <text x="246" y="236" text-anchor="middle" font-size="10.5">(Resonance type)</text>
          <text x="246" y="268" text-anchor="middle" font-size="9.8" fill="#475569">Contact | Self-powered</text>

          <!-- E: Electrical -->
          <rect x="330" y="128" width="154" height="164" rx="8" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="407" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115E59">2. ELECTRICAL</text>
          <text x="407" y="176" text-anchor="middle" font-size="10.8">&bull; Drag-Cup Eddy</text>
          <text x="407" y="198" text-anchor="middle" font-size="10.8">&bull; DC Tachogenerator</text>
          <text x="407" y="220" text-anchor="middle" font-size="10.8">&bull; AC Tachogenerator</text>
          <text x="407" y="268" text-anchor="middle" font-size="9.8" fill="#0F766E">Analog voltage / drag</text>

          <!-- C: Contactless Electrical -->
          <rect x="496" y="128" width="194" height="164" rx="8" fill="#fef3c7" fill-opacity="0.45" stroke="#d97706" stroke-width="1.8"/>
          <text x="593" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">3. CONTACTLESS ELEC.</text>
          <text x="593" y="176" text-anchor="middle" font-size="10.8" font-weight="700">&bull; Magnetic Pick-Up</text>
          <text x="593" y="194" text-anchor="middle" font-size="10.5" fill="#dc2626">N = 60 f / T</text>
          <text x="593" y="222" text-anchor="middle" font-size="10.8" font-weight="700">&bull; Photoelectric</text>
          <text x="593" y="240" text-anchor="middle" font-size="10">Slotted disc / reflector</text>
          <text x="593" y="268" text-anchor="middle" font-size="9.8" fill="#b45509">Digital pulses | 0 shaft load</text>

          <!-- O: Optical + Frictional/Fluid -->
          <rect x="702" y="128" width="176" height="164" rx="8" fill="#f8fafc" stroke="#dc2626" stroke-width="1.8"/>
          <text x="790" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">4. OPTICAL &amp; OTHERS</text>
          <text x="790" y="178" text-anchor="middle" font-size="10.8" font-weight="700">&bull; Stroboscope</text>
          <text x="790" y="196" text-anchor="middle" font-size="10">(N = 60f max single mark)</text>
          <text x="790" y="226" text-anchor="middle" font-size="10.8">&bull; Frictional &amp; Fluid</text>
          <text x="790" y="244" text-anchor="middle" font-size="10">(Pump/hydraulic drag)</text>
          <text x="790" y="268" text-anchor="middle" font-size="9.8" fill="#dc2626">Zero mechanical contact</text>
        </g>

        <!-- Step 3: Contactless Sketches, Cross-Groupings & Selection Criteria (Bottom Panel) -->
        <g data-step="3">
          <rect x="174" y="308" width="704" height="218" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
          <text x="526" y="332" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Contactless Sensing Sketches, Sub-Groupings &amp; Selection Guide</text>

          <!-- Mini Gear Magnetic Pickup -->
          <circle cx="242" cy="404" r="28" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" stroke-dasharray="6,3"/>
          <rect x="278" y="394" width="38" height="20" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
          <text x="266" y="454" text-anchor="middle" font-size="10.5" font-weight="700">Toothed Wheel (T) + Coil &rarr; N = 60f/T</text>

          <!-- Mini Slotted Optical Disc -->
          <circle cx="446" cy="404" r="28" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <line x1="418" y1="404" x2="474" y2="404" stroke="#ffffff" stroke-width="4"/>
          <line x1="446" y1="376" x2="446" y2="432" stroke="#ffffff" stroke-width="4"/>
          <line x1="398" y1="404" x2="416" y2="404" stroke="#dc2626" stroke-width="2.2" marker-end="url(#qb317-arr)"/>
          <text x="446" y="454" text-anchor="middle" font-size="10.5" font-weight="700">Photoelectric Slotted Disc</text>

          <!-- Cross-classifications & Criteria right inside bottom box -->
          <text x="576" y="366" font-size="11" font-weight="700" fill="#0F766E">Alternative Groupings:</text>
          <text x="576" y="384" font-size="10.5">&bull; Contact vs Non-Contact | Analog vs Digital</text>
          <text x="576" y="402" font-size="10.5">&bull; Average (Counter) vs Instantaneous (Tacho)</text>
          <text x="576" y="428" font-size="11" font-weight="700" fill="#b45309">Selection Criteria:</text>
          <text x="576" y="446" font-size="10.5">Range, accuracy, shaft access, loading, remote readout</text>
          <text x="576" y="472" font-size="10.5" fill="#475569">Uses: Vehicles, turbines, motors, machine tools, conveyors, governors</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="158" y1="74" x2="255" y2="66" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="62" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="78" text-anchor="middle" fill="#0F766E">v (m/s) &amp; &omega; = 2&pi;N/60</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="134" x2="174" y2="152" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="122" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="138" text-anchor="middle" fill="#0284C7">Mechanical Class</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="194" x2="330" y2="194" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="182" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="198" text-anchor="middle" fill="#0F766E">Electrical Class</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="252" x2="496" y2="194" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="240" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="256" text-anchor="middle" fill="#b45309">Contactless Electrical</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="312" x2="702" y2="184" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="300" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="316" text-anchor="middle" fill="#dc2626">Optical (Stroboscope)</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="370" x2="220" y2="404" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="358" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="374" text-anchor="middle" fill="#dc2626">Magnetic Pick-Up N=60f/T</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="428" x2="418" y2="404" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="416" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="432" text-anchor="middle">Photoelectric Slotted Disc</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="486" x2="576" y2="438" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="474" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="490" text-anchor="middle">Selection &amp; Applications</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: SPEED MEASUREMENT CLASSIFICATION TREE</text>
        <rect x="290" y="54" width="320" height="40" fill="none" stroke="#0f172a" stroke-width="2"/><text x="450" y="79" text-anchor="middle" font-weight="700">Speed Measurement (&omega; = 2&pi;N/60)</text>
        <line x1="450" y1="94" x2="450" y2="118" stroke="#0f172a" stroke-width="2"/>
        <line x1="115" y1="118" x2="785" y2="118" stroke="#0f172a" stroke-width="2"/>
        <rect x="35" y="135" width="160" height="170" fill="none" stroke="#0284C7"/><text x="115" y="160" text-anchor="middle" font-weight="700">1. Mechanical</text><text x="115" y="195" text-anchor="middle">Rev Counter</text><text x="115" y="220" text-anchor="middle">Centrifugal</text><text x="115" y="245" text-anchor="middle">Resonance Reed</text>
        <rect x="220" y="135" width="160" height="170" fill="none" stroke="#0F766E"/><text x="300" y="160" text-anchor="middle" font-weight="700">2. Electrical</text><text x="300" y="195" text-anchor="middle">Drag Cup</text><text x="300" y="220" text-anchor="middle">DC Tachogen.</text><text x="300" y="245" text-anchor="middle">AC Tachogen.</text>
        <rect x="405" y="135" width="215" height="170" fill="none" stroke="#b45309"/><text x="512" y="160" text-anchor="middle" font-weight="700">3. Contactless Elec.</text><text x="512" y="195" text-anchor="middle">Magnetic Pick-up</text><text x="512" y="218" text-anchor="middle" font-weight="700">N = 60f/T</text><text x="512" y="250" text-anchor="middle">Photoelectric Disc</text>
        <rect x="645" y="135" width="215" height="170" fill="none" stroke="#dc2626"/><text x="752" y="160" text-anchor="middle" font-weight="700">4. Optical &amp; Fluid</text><text x="752" y="195" text-anchor="middle">Stroboscope</text><text x="752" y="225" text-anchor="middle">Frictional / Fluid</text>
        <text x="450" y="385" text-anchor="middle" font-size="14" font-weight="700">Contact vs Non-Contact | Analog vs Digital | Average vs Instantaneous</text>
        <text x="450" y="425" text-anchor="middle" font-size="13">Selection: range, accuracy, shaft access, loading, remote signal | Vehicles, turbines, motors, conveyors</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Quantities, Fundamental Formulas & Main Classification (M-E-C-O)',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Speed Quantities:</strong> Motion is quantified either as <strong>linear velocity v (m/s)</strong> or rotary <strong>angular speed N (rpm)</strong>.
        </div>
        <div class="me-eq">
          Angular Velocity: &nbsp; <strong>&omega; = <span class="me-frac"><span class="me-num">2 &pi; N</span><span class="me-den">60</span></span></strong> &nbsp;(rad/s)
          &nbsp;&nbsp;|&nbsp;&nbsp;
          Magnetic Pick-Up Speed: &nbsp; <strong>N = <span class="me-frac"><span class="me-num">60 f</span><span class="me-den">T</span></span></strong> &nbsp;(<em>f</em> = pulse frequency in Hz, <em>T</em> = gear teeth)
        </div>
        <h4>Primary Classes (M-E-C-O + Frictional/Fluid)</h4>
        <ul>
          <li><strong>Mechanical Tachometers:</strong> Revolution counter, centrifugal flyball, and vibrating-reed resonance tachometer.</li>
          <li><strong>Electrical Tachometers:</strong> Drag-cup eddy current instrument, DC tachogenerator, and AC tachogenerator.</li>
          <li><strong>Contactless Electrical Sensors:</strong> Variable-reluctance <strong>magnetic pick-up</strong> and <strong>photoelectric tachometer</strong> (a reflective mark or slotted disc interrupts a light beam so pulse counts yield speed with zero shaft loading).</li>
          <li><strong>Optical &amp; Frictional/Fluid:</strong> Electronic/mechanical <strong>stroboscope</strong>, plus frictional and fluid drag speed sensors.</li>
        </ul>
      `
    },
    {
      heading: '2. Cross-Groupings & Selection Criteria',
      icon: '&#128202;',
      html: `
        <ul>
          <li><strong>Operational Groupings:</strong> <em>Contact vs. Non-Contact</em>, <em>Analog vs. Digital</em>, and <em>Average Speed</em> (revolution counter) <em>vs. Instantaneous Speed</em> (tachogenerator / centrifugal).</li>
          <li><strong>Selection Criteria:</strong> Expected speed range, desired accuracy, physical access to a free shaft end, allowable mechanical loading (tiny motors need non-contact sensing), and need for a remote control signal.</li>
        </ul>
      `
    },
    {
      heading: '3. Engineering Applications',
      icon: '&#128295;',
      html: `
        <p><strong>Applications:</strong> Automotive road speedometers, steam/gas turbines, industrial AC/DC drive motors, CNC machine-tool spindles, conveyor belt drives, and centrifugal engine speed governors.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>M-E-C-O Classes:</strong> Mechanical (counter, flyball, resonance), Electrical (drag cup, DC/AC tacho), Contactless (mag pick-up, photo), Optical (strobe).',
      '<strong>Photoelectric:</strong> Slotted disc or reflective tape interrupts light -> zero shaft loading.',
      '<strong>Groupings & Criteria:</strong> Contact/non-contact, analog/digital, avg/instant; match range, accuracy, shaft access, loading, remote signal.'
    ],
    equations: 'ω = 2πN / 60 (rad/s) | Magnetic Pick-up: N = 60f / T (rpm)',
    bullets: [
      'Frictional & fluid types complement M-E-C-O classification.',
      'Uses: vehicles, turbines, motors, machine tools, conveyors, governors.'
    ]
  },
  memory: {
    mnemonic: 'M-E-C-O: Mechanical, Electrical, Contactless, Optical.',
    expansion: [
      'M = Mechanical (revolution counter, centrifugal flyball, resonance reed)',
      'E = Electrical (drag cup, DC & AC tachogenerators)',
      'C = Contactless (magnetic pick-up N = 60f/T, photoelectric disc); O = Optical (stroboscope)'
    ],
    story: 'Rate your speedometer toolkit from M-E-C-O: touch the shaft directly (M), wire it electric (E), read gear teeth magnetically/optically without touching (C), or freeze it with flashes (O)!',
    flow: 'Speed (v, N) -> M-E-C-O Class -> Match Range/Access/Loading -> ω=2πN/60 & N=60f/T',
    revise30s: [
      'Magnetic pick-up: N = 60f/T (teeth T, pulse frequency f).',
      'Zero-loading sensing: magnetic pick-up, photoelectric, stroboscope.',
      'Applications: vehicles, turbines, motors, machine tools, conveyors, governors.'
    ]
  },
  flashcards: [
    { front: 'State the four M-E-C-O speed measurement classes with examples plus frictional/fluid types.', back: 'Mechanical (counter, centrifugal, resonance), Electrical (drag cup, DC/AC tachogenerators), Contactless (magnetic pick-up, photoelectric), Optical (stroboscope), plus frictional/fluid.' },
    { front: 'Write the angular velocity ω formula and magnetic pick-up rpm equation.', back: 'ω = 2πN/60 rad/s. Magnetic pick-up: N = 60f / T rpm (f = Hz pulses, T = gear teeth).' },
    { front: 'How does a photoelectric tachometer work and what selection criteria govern speed sensors?', back: 'A reflective mark or slotted disc interrupts light pulses without touching the shaft. Select by range, accuracy, shaft access, permitted loading, and remote signal needs.' }
  ],
  quiz: [
    {
      q: 'A magnetic pick-up counts f = 600 pulses/s from a 30-tooth gear mounted on a turbine shaft. Find shaft speed N in rpm.',
      options: ['600 rpm', '1200 rpm', '1800 rpm', '3000 rpm'],
      answer: 1,
      explain: 'N = 60f / T = (60 × 600) / 30 = 1200 rpm.'
    },
    {
      q: 'Which pair lists ONLY non-contact speed measurement techniques?',
      options: ['Revolution counter and centrifugal flyball', 'Drag cup and DC tachogenerator', 'Photoelectric slotted disc and stroboscope', 'Mechanical counter and resonance reed'],
      answer: 2,
      explain: 'Photoelectric optical encoders and stroboscopes never impose mechanical torque load on the shaft.'
    }
  ],
  selfTest: [
    { q: 'Classify speed measurement instruments using M-E-C-O plus cross-groupings and applications.', a: 'Mechanical (counter, centrifugal, resonance), Electrical (drag cup, DC/AC tachogen.), Contactless (mag pick-up, photoelectric), Optical (stroboscope), plus frictional/fluid. Cross: contact/non-contact, analog/digital, avg/instant. Uses: vehicles, turbines, motors, tools, conveyors, governors.' },
    { q: 'State ω = 2πN/60, N = 60f/T, and explain the photoelectric method.', a: 'ω = 2πN/60 rad/s; N = 60f/T rpm. Photoelectric reflects/interrupts light via slotted disc or reflector mark to count speed digitally.' },
    { q: 'List five selection criteria for choosing a tachometer.', a: 'Speed range, accuracy, shaft end access, permitted mechanical loading, and need for a remote signal.' }
  ],
  commonMistakes: [
    'Writing N = f/60T instead of N = 60f/T for magnetic gear-tooth pick-ups.',
    'Calling a revolution counter an instantaneous tachometer rather than an average-speed counter.',
    'Omitting frictional/fluid types or cross-classifications in the tree.'
  ]
});
