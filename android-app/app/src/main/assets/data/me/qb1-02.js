window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB1-Q2',
  unit: 'QB-1',
  code: 'QB1-Q2',
  marks: 7,
  title: 'Generalized Measurement System',
  keywords: 'primary sensing conversion manipulation transmission processing presentation storage calibration noise weighing machine spring electronic balance Bourdon stage',
  diagrams: [
    {
      title: 'Generalized Measurement System & Weighing Machine Mapping',
      caption: 'Fig. 1.2: Functional block chain of a generalized measurement system (top) mapped directly to a spring weighing machine (bottom)',
      drawSteps: [
        'Draw the top functional chain: Measurand -> Primary Sensor -> Variable Conversion -> Variable Manipulation -> Data Transmission.',
        'Extend the top row with Data Processing -> Data Presentation -> Observer, plus Storage/Playback branch, Calibration Input, and Noise Input.',
        'Draw the bottom row illustrating a practical Spring Weighing Machine: Platform -> Helical Spring -> Rack & Pinion / Lever.',
        'Complete the bottom row with Transmission Shaft/Linkage -> Pointer & Calibrated Dial, linked with dashed mapping lines.',
        'Verify all 12+ clear labels and signal flow arrows.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb102-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <marker id="qb102-noise" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
          <pattern id="qb102-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">GENERALIZED MEASUREMENT SYSTEM &amp; SPRING WEIGHING MACHINE EXAMPLE</text>

        <!-- Stage Brackets -->
        <rect x="132" y="48" width="248" height="22" rx="4" fill="#ccfbf1" stroke="#0F766E" stroke-width="1.2"/>
        <text x="256" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="#115E59">Stage 1: Detector–Transducer</text>
        <rect x="392" y="48" width="268" height="22" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
        <text x="526" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350f">Stage 2: Intermediate Modifying</text>
        <rect x="672" y="48" width="128" height="22" rx="4" fill="#e0f2fe" stroke="#0284C7" stroke-width="1.2"/>
        <text x="736" y="63" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">Stage 3: Terminating</text>

        <!-- Row 1: Block Chain -->
        <g data-step="1">
          <!-- Measurand -->
          <rect x="18" y="128" width="90" height="54" rx="8" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
          <text x="63" y="159" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Measurand</text>
          <line x1="108" y1="155" x2="132" y2="155" stroke="#0F766E" stroke-width="2" marker-end="url(#qb102-arr)"/>

          <!-- Primary Sensor -->
          <rect x="134" y="124" width="114" height="62" rx="8" fill="#f0fdfa" stroke="#0f172a" stroke-width="2"/>
          <text x="191" y="150" text-anchor="middle" font-size="11" font-weight="700">1. Primary</text>
          <text x="191" y="166" text-anchor="middle" font-size="11" font-weight="700">Sensing Element</text>
          <line x1="248" y1="155" x2="266" y2="155" stroke="#0F766E" stroke-width="2" marker-end="url(#qb102-arr)"/>

          <!-- Variable Conversion -->
          <rect x="268" y="124" width="112" height="62" rx="8" fill="#f0fdfa" stroke="#0f172a" stroke-width="2"/>
          <text x="324" y="150" text-anchor="middle" font-size="11" font-weight="700">2. Variable</text>
          <text x="324" y="166" text-anchor="middle" font-size="11" font-weight="700">Conversion</text>
          <line x1="380" y1="155" x2="394" y2="155" stroke="#0F766E" stroke-width="2" marker-end="url(#qb102-arr)"/>

          <!-- Variable Manipulation -->
          <rect x="396" y="124" width="114" height="62" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <text x="453" y="150" text-anchor="middle" font-size="11" font-weight="700">3. Variable</text>
          <text x="453" y="166" text-anchor="middle" font-size="11" font-weight="700">Manipulation</text>
          <line x1="510" y1="155" x2="524" y2="155" stroke="#0F766E" stroke-width="2" marker-end="url(#qb102-arr)"/>
        </g>

        <g data-step="2">
          <!-- Data Transmission -->
          <rect x="526" y="124" width="112" height="62" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <text x="582" y="150" text-anchor="middle" font-size="11" font-weight="700">4. Data</text>
          <text x="582" y="166" text-anchor="middle" font-size="11" font-weight="700">Transmission</text>
          <line x1="638" y1="155" x2="652" y2="155" stroke="#0F766E" stroke-width="2" marker-end="url(#qb102-arr)"/>

          <!-- Data Processing + Presentation -->
          <rect x="654" y="96" width="144" height="50" rx="8" fill="#eff6ff" stroke="#0f172a" stroke-width="2"/>
          <text x="726" y="118" text-anchor="middle" font-size="11" font-weight="700">5. Data Processing</text>
          <text x="726" y="134" text-anchor="middle" font-size="10" fill="#475569">(Filter / Compensate)</text>
          <line x1="726" y1="146" x2="726" y2="162" stroke="#0F766E" stroke-width="2" marker-end="url(#qb102-arr)"/>

          <rect x="654" y="164" width="144" height="52" rx="8" fill="#eff6ff" stroke="#0f172a" stroke-width="2"/>
          <text x="726" y="186" text-anchor="middle" font-size="11" font-weight="700">6. Data Presentation</text>
          <text x="726" y="202" text-anchor="middle" font-size="10" fill="#475569">(Pointer / Display)</text>

          <!-- Observer -->
          <line x1="798" y1="190" x2="818" y2="190" stroke="#0F766E" stroke-width="2" marker-end="url(#qb102-arr)"/>
          <circle cx="852" cy="182" r="14" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M 832 222 Q 852 198 872 222" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
          <text x="852" y="238" text-anchor="middle" font-size="11" font-weight="700">Observer</text>

          <!-- Storage / Playback -->
          <polyline points="638,168 638,246 654,246" fill="none" stroke="#0F766E" stroke-width="1.8" marker-end="url(#qb102-arr)"/>
          <rect x="656" y="226" width="140" height="40" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="5,3"/>
          <text x="726" y="250" text-anchor="middle" font-size="10.5" font-weight="700">7. Storage / Playback</text>

          <!-- Calibration & Noise Inputs -->
          <line x1="162" y1="230" x2="162" y2="188" stroke="#d97706" stroke-width="2.2" marker-end="url(#qb102-arr)"/>
          <line x1="453" y1="226" x2="453" y2="188" stroke="#dc2626" stroke-width="2.2" marker-end="url(#qb102-noise)"/>
        </g>

        <!-- Divider -->
        <line x1="20" y1="296" x2="880" y2="296" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="7,5"/>
        <text x="450" y="320" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#0F766E">ROW 2: APPLICATION TO A SPRING WEIGHING MACHINE</text>

        <!-- Row 2: Weighing Machine Parts -->
        <g data-step="3">
          <!-- Load & Platform -->
          <rect x="52" y="365" width="44" height="30" fill="url(#qb102-hatch)" stroke="#0f172a" stroke-width="1.8"/>
          <text x="74" y="384" text-anchor="middle" font-size="11" font-weight="700">W</text>
          <line x1="74" y1="342" x2="74" y2="363" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb102-arr)"/>
          <rect x="34" y="395" width="80" height="12" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <line x1="74" y1="407" x2="74" y2="440" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="114" y1="401" x2="178" y2="401" stroke="#0F766E" stroke-width="2" marker-end="url(#qb102-arr)"/>

          <!-- Helical Spring -->
          <path d="M 218 355 L 218 370 L 236 378 L 200 390 L 236 402 L 200 414 L 236 426 L 200 438 L 218 446 L 218 462" fill="none" stroke="#0f172a" stroke-width="2.4"/>
          <rect x="192" y="462" width="52" height="12" fill="url(#qb102-hatch)" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="248" y1="401" x2="316" y2="401" stroke="#0F766E" stroke-width="2" marker-end="url(#qb102-arr)"/>

          <!-- Rack & Pinion / Lever -->
          <rect x="330" y="365" width="16" height="82" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="346" y1="378" x2="352" y2="378" stroke="#0f172a" stroke-width="2"/>
          <line x1="346" y1="392" x2="352" y2="392" stroke="#0f172a" stroke-width="2"/>
          <line x1="346" y1="406" x2="352" y2="406" stroke="#0f172a" stroke-width="2"/>
          <line x1="346" y1="420" x2="352" y2="420" stroke="#0f172a" stroke-width="2"/>
          <circle cx="370" cy="400" r="18" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
          <circle cx="370" cy="400" r="4" fill="#0f172a"/>
        </g>

        <g data-step="4">
          <!-- Transmission Linkage -> Dial & Pointer -->
          <line x1="388" y1="400" x2="554" y2="400" stroke="#0f172a" stroke-width="2.6"/>
          <line x1="470" y1="400" x2="510" y2="400" stroke="#0F766E" stroke-width="2" marker-end="url(#qb102-arr)"/>

          <!-- Calibrated Dial -->
          <circle cx="670" cy="410" r="56" fill="#ffffff" stroke="#0f172a" stroke-width="2.4"/>
          <path d="M 628 432 A 48 48 0 1 1 712 432" fill="none" stroke="#475569" stroke-width="1.6"/>
          <circle cx="670" cy="410" r="5" fill="#0f172a"/>
          <line x1="670" y1="410" x2="704" y2="380" stroke="#d97706" stroke-width="3"/>
          <polygon points="709,375 696,378 703,387" fill="#d97706"/>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="98" y="232" width="128" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="162" y="248" text-anchor="middle" fill="#b45309">Calibration Input</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="388" y="228" width="132" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="454" y="244" text-anchor="middle" fill="#dc2626">Noise / Interference</text>
          </g>
          <g class="svg-label-item">
            <line x1="74" y1="412" x2="74" y2="478" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="480" width="124" height="36" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="76" y="496" text-anchor="middle">Weighing Platform</text>
            <text x="76" y="510" text-anchor="middle" font-size="10" fill="#0F766E">(Primary Sensor)</text>
          </g>
          <g class="svg-label-item">
            <line x1="218" y1="474" x2="218" y2="492" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="154" y="480" width="128" height="36" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="218" y="496" text-anchor="middle">Helical Spring</text>
            <text x="218" y="510" text-anchor="middle" font-size="10" fill="#0F766E">(Force &rarr; Deflection)</text>
          </g>
          <g class="svg-label-item">
            <line x1="360" y1="422" x2="360" y2="478" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="296" y="480" width="136" height="36" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="364" y="496" text-anchor="middle">Rack &amp; Pinion / Lever</text>
            <text x="364" y="510" text-anchor="middle" font-size="10" fill="#0F766E">(Manipulation)</text>
          </g>
          <g class="svg-label-item">
            <line x1="490" y1="406" x2="490" y2="478" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="444" y="480" width="120" height="36" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="504" y="496" text-anchor="middle">Shaft / Linkage</text>
            <text x="504" y="510" text-anchor="middle" font-size="10" fill="#0F766E">(Transmission)</text>
          </g>
          <g class="svg-label-item">
            <line x1="670" y1="466" x2="670" y2="478" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="598" y="480" width="148" height="36" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="672" y="496" text-anchor="middle">Pointer &amp; Dial</text>
            <text x="672" y="510" text-anchor="middle" font-size="10" fill="#0F766E">(Data Presentation)</text>
          </g>
          <g class="svg-label-item">
            <line x1="726" y1="410" x2="778" y2="410" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="780" y="388" width="108" height="40" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="834" y="405" text-anchor="middle">Scale Reading</text>
            <text x="834" y="420" text-anchor="middle" font-size="10" fill="#475569">(Observer)</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: GENERALIZED MEASUREMENT SYSTEM</text>
        <rect x="20" y="135" width="90" height="50" fill="none" stroke="#0f172a" stroke-width="2"/><text x="65" y="165" text-anchor="middle" font-size="12" font-weight="700">Measurand</text>
        <line x1="110" y1="160" x2="140" y2="160" stroke="#0f172a" stroke-width="2"/>
        <rect x="140" y="135" width="110" height="50" fill="none" stroke="#0f172a" stroke-width="2"/><text x="195" y="165" text-anchor="middle" font-size="12" font-weight="700">1. Sensor</text>
        <line x1="250" y1="160" x2="275" y2="160" stroke="#0f172a" stroke-width="2"/>
        <rect x="275" y="135" width="110" height="50" fill="none" stroke="#0f172a" stroke-width="2"/><text x="330" y="165" text-anchor="middle" font-size="12" font-weight="700">2. Conversion</text>
        <line x1="385" y1="160" x2="410" y2="160" stroke="#0f172a" stroke-width="2"/>
        <rect x="410" y="135" width="115" height="50" fill="none" stroke="#0f172a" stroke-width="2"/><text x="467" y="165" text-anchor="middle" font-size="12" font-weight="700">3. Manipulate</text>
        <line x1="525" y1="160" x2="550" y2="160" stroke="#0f172a" stroke-width="2"/>
        <rect x="550" y="135" width="115" height="50" fill="none" stroke="#0f172a" stroke-width="2"/><text x="607" y="165" text-anchor="middle" font-size="12" font-weight="700">4. Transmit</text>
        <line x1="665" y1="160" x2="690" y2="160" stroke="#0f172a" stroke-width="2"/>
        <rect x="690" y="110" width="130" height="42" fill="none" stroke="#0f172a" stroke-width="2"/><text x="755" y="136" text-anchor="middle" font-size="12" font-weight="700">5. Process</text>
        <rect x="690" y="168" width="130" height="42" fill="none" stroke="#0f172a" stroke-width="2"/><text x="755" y="194" text-anchor="middle" font-size="12" font-weight="700">6. Present</text>
        <rect x="690" y="232" width="130" height="42" fill="none" stroke="#0f172a" stroke-width="2" stroke-dasharray="4,3"/><text x="755" y="258" text-anchor="middle" font-size="12" font-weight="700">7. Storage</text>
        <text x="860" y="194" text-anchor="middle" font-size="12" font-weight="700">Observer</text>
        <line x1="175" y1="225" x2="175" y2="188" stroke="#d97706" stroke-width="2"/><text x="175" y="244" text-anchor="middle" font-size="11">Calibration In</text>
        <line x1="467" y1="225" x2="467" y2="188" stroke="#dc2626" stroke-width="2"/><text x="467" y="244" text-anchor="middle" font-size="11">Noise In</text>
        <text x="450" y="340" text-anchor="middle" font-size="14" font-weight="700" fill="#0F766E">Example: Spring Balance &mdash; Platform -&gt; Spring -&gt; Rack/Pinion -&gt; Linkage -&gt; Dial</text>
        <text x="450" y="380" text-anchor="middle" font-size="13">Electronic Balance: Load Cell -&gt; Bridge -&gt; Amplifier -&gt; ADC -&gt; Microcontroller -&gt; Display</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Definition & Seven Functional Elements',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Generalized Measurement System:</strong> Any measuring instrument can be modelled as a chain of functional elements through which measurement information flows from the physical medium to the human observer or controller.
        </div>
        <ol>
          <li><strong>Primary Sensing Element:</strong> First contacts the measurand and extracts initial energy (sensing the signal).</li>
          <li><strong>Variable Conversion Element:</strong> Converts the physical variable into another, more convenient physical form (e.g., pressure into mechanical displacement).</li>
          <li><strong>Variable Manipulation Element:</strong> Changes the magnitude of the signal while preserving its physical nature (e.g., mechanical lever, gear train, or electronic amplifier).</li>
          <li><strong>Data Transmission Element:</strong> Carries information between physically separated stages (e.g., rotating shaft, electrical cable, telemetry radio).</li>
          <li><strong>Data Processing Element:</strong> Conditions the signal by filtering noise, computing values, or applying temperature/density compensation.</li>
          <li><strong>Data Presentation Element:</strong> Displays the processed output to a user via pointer/dial, digital readout, or chart recorder.</li>
          <li><strong>Data Storage or Playback Element (when needed):</strong> Records data in memory or strip charts for later analysis.</li>
        </ol>
        <p><strong>Three Overall Stages:</strong> (1) <em>Detector–Transducer Stage</em>, (2) <em>Intermediate Modifying Stage</em>, and (3) <em>Terminating Stage</em>. Note that the order and number of elements vary per instrument, and a single physical component can perform multiple functions.</p>
      `
    },
    {
      heading: '2. Worked Examples (Weighing Machine & Bourdon Gauge)',
      icon: '&#9881;',
      html: `
        <h4>Spring Weighing Machine (Mechanical Chain)</h4>
        <ul>
          <li><strong>Platform:</strong> Primary sensing element receiving downward weight force.</li>
          <li><strong>Spring:</strong> Variable conversion element turning force into proportional deflection.</li>
          <li><strong>Levers / Rack &amp; Pinion:</strong> Variable manipulation element magnifying small displacement.</li>
          <li><strong>Linkage:</strong> Data transmission element carrying rotation to the gauge dial.</li>
          <li><strong>Pointer &amp; Calibrated Dial:</strong> Data presentation element displaying mass.</li>
        </ul>
        <p><strong>Electronic Balance Chain:</strong> Load cell (sensor/conversion) &rarr; Wheatstone bridge (manipulation/conversion) &rarr; Amplifier &rarr; ADC &rarr; Microcontroller (processing) &rarr; Digital display (presentation).</p>
        <p><strong>Bourdon Gauge Illustration:</strong> The curved C-tube acts simultaneously as both <em>primary sensing element</em> and <em>variable conversion element</em> (pressure &rarr; tip displacement); the link, sector, and pinion <em>manipulate and transmit</em> motion; the pointer over the dial <em>presents</em> pressure.</p>
      `
    },
    {
      heading: '3. Applications, Utility, Desirable Features & Calibration',
      icon: '&#128161;',
      html: `
        <p><strong>Applications &amp; Why the Model Is Useful:</strong> Used in systematic instrument design, error tracing across stages, and fair comparison between competing instrument architectures. Separating functions lets engineers pinpoint exactly where error, lag, or nonlinearity enters.</p>
        <h4>Desirable Features of Elements</h4>
        <ul>
          <li>The primary sensor should draw <strong>minimum energy</strong> from the medium (minimal loading).</li>
          <li>Conversion must <strong>preserve signal information</strong> faithfully.</li>
          <li>Manipulation should amplify signal <strong>without adding noise or distortion</strong>.</li>
          <li>Presentation must be clear, unambiguous, and parallax-free.</li>
        </ul>
        <div class="block-def">
          <strong>Calibration:</strong> A known standard input is applied at the sensor input across its operating span so output readings correlate accurately with true measurand values.
        </div>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Chain:</strong> Primary Sensor -> Conversion -> Manipulation -> Transmission -> Processing -> Presentation (+ Storage).',
      '<strong>3 Stages:</strong> Detector-Transducer | Intermediate Modifying | Terminating.',
      '<strong>Spring Scale:</strong> Platform (sense) -> Spring (convert) -> Lever/Rack-Pinion (manipulate) -> Link (transmit) -> Dial (present).',
      '<strong>Electronic Balance:</strong> Load Cell -> Bridge -> Amplifier -> ADC -> Microcontroller -> Display.'
    ],
    equations: 'Stages: [Sensor + Conversion] -> [Manipulation + Transmission] -> [Processing + Presentation + Storage]',
    bullets: [
      'One physical part (like Bourdon C-tube) can serve multiple functional elements.',
      'Model helps in design, error tracing, and comparing instruments.'
    ]
  },
  memory: {
    mnemonic: 'Sense, Convert, Magnify, Send, Process, Show',
    expansion: [
      'Sense — Primary sensing element touches measurand',
      'Convert — Variable conversion changes physical nature',
      'Magnify — Variable manipulation scales magnitude',
      'Send — Data transmission bridges distance',
      'Process — Filtering/computation removes bias',
      'Show — Presentation (and optional Storage) displays value'
    ],
    story: 'Think of weighing apples: the pan feels weight (Sense), the spring stretches (Convert), gears blow it up (Magnify), a shaft turns the front dial (Send + Show)!',
    flow: 'Measurand -> Sense -> Convert -> Manipulate -> Transmit -> Process -> Present / Store',
    revise30s: [
      '3 macro stages: Detector-Transducer, Intermediate Modifying, Terminating.',
      'Bourdon tube = Sensor + Conversion together.',
      'Calibration injects known reference at input; Noise enters intermediate stages.'
    ]
  },
  flashcards: [
    { front: 'State the 7 functional elements in order.', back: '1. Primary sensing, 2. Variable conversion, 3. Variable manipulation, 4. Data transmission, 5. Data processing, 6. Data presentation, 7. Storage/playback.' },
    { front: 'In a Bourdon gauge, which functional roles does the curved tube perform?', back: 'Both Primary Sensing and Variable Conversion (fluid pressure into mechanical tip displacement).' },
    { front: 'List the stages in an electronic weighing balance.', back: 'Load cell -> Wheatstone bridge -> Amplifier -> ADC -> Microcontroller -> Digital display.' }
  ],
  quiz: [
    {
      q: 'Which element changes the amplitude of a signal without altering its physical form?',
      options: ['Variable conversion element', 'Variable manipulation element', 'Primary sensing element', 'Terminating stage'],
      answer: 1,
      explain: 'Manipulation alters magnitude (e.g., lever ratio, gear train, amplifier gain) while keeping the signal form unchanged.'
    },
    {
      q: 'In a spring weighing machine, what acts as the variable conversion element?',
      options: ['Dial scale', 'Rack and pinion', 'Helical spring', 'Weighing platform'],
      answer: 2,
      explain: 'The spring converts applied weight force into proportional displacement.'
    }
  ],
  selfTest: [
    { q: 'Name the three overall stages of a generalized measurement system.', a: 'Detector-transducer stage, intermediate modifying stage, and terminating stage.' },
    { q: 'Trace the generalized elements for an electronic balance.', a: 'Load cell (sensing/conversion), bridge & amplifier (manipulation), ADC & microcontroller (processing), display (presentation).' },
    { q: 'List four desirable features across the measurement chain.', a: 'Minimal energy draw by sensor, faithful information preservation in conversion, low noise addition during manipulation, and clear presentation.' }
  ],
  commonMistakes: [
    'Mixing up Variable Conversion (changes physical nature) with Variable Manipulation (changes magnitude only).',
    'Omitting Storage/Playback, Calibration Input, or Noise Input on the generalized block diagram.',
    'Forgetting the second practical mapping row (weighing machine components).'
  ]
});
