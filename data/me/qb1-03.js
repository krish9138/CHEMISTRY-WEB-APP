window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB1-Q3',
  unit: 'QB-1',
  code: 'QB1-Q3',
  marks: 7,
  title: 'Types of Inputs: Desired, Interfering and Modifying Inputs',
  keywords: 'desired iD interfering iI modifying iM FD FI additive multiplicative zero drift shift span slope manometer strain gauge experimental',
  diagrams: [
    {
      title: 'Measurement Input Model & Calibration Curve Shifts',
      caption: 'Fig. 1.3: Generalized input block diagram (top) with calibration graphs distinguishing Interfering zero shift (bottom left) from Modifying span drift (bottom right)',
      drawSteps: [
        'Draw the top block diagram showing Desired Input (iD -> FD) and Interfering Input (iI -> FI) feeding a summing junction (+).',
        'Add Modifying Input (iM) arrows modifying both FD(iM) and FI(iM) transfer blocks, leading to Output y.',
        'Plot the bottom-left graph showing parallel vertical offset (Zero Shift) caused by interfering input iI.',
        'Plot the bottom-right graph showing slope/sensitivity change (Span Drift) caused by modifying input iM.',
        'Label inputs, transfer functions, equations, and curve shifts cleanly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb103-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <marker id="qb103-mod" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">DESIRED, INTERFERING &amp; MODIFYING INPUTS MODEL</text>

        <!-- Block Diagram -->
        <g data-step="1">
          <!-- Desired Input -->
          <rect x="30" y="102" width="142" height="44" rx="8" fill="#ccfbf1" stroke="#0f172a" stroke-width="2"/>
          <text x="101" y="128" text-anchor="middle" font-size="12" font-weight="700">Desired Input iD</text>
          <line x1="172" y1="124" x2="294" y2="124" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb103-arr)"/>

          <!-- FD(iM) -->
          <rect x="296" y="100" width="146" height="48" rx="8" fill="#f0fdfa" stroke="#0f172a" stroke-width="2.2"/>
          <text x="369" y="129" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">FD(iM)</text>
          <polyline points="442,124 548,124 548,158" fill="none" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb103-arr)"/>

          <!-- Interfering Input -->
          <rect x="30" y="200" width="142" height="44" rx="8" fill="#fee2e2" stroke="#0f172a" stroke-width="2"/>
          <text x="101" y="226" text-anchor="middle" font-size="12" font-weight="700" fill="#7f1d1d">Interfering iI</text>
          <line x1="172" y1="222" x2="294" y2="222" stroke="#dc2626" stroke-width="2.2" marker-end="url(#qb103-arr)"/>

          <!-- FI(iM) -->
          <rect x="296" y="198" width="146" height="48" rx="8" fill="#fef2f2" stroke="#0f172a" stroke-width="2.2"/>
          <text x="369" y="227" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">FI(iM)</text>
          <polyline points="442,222 548,222 548,190" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#qb103-arr)"/>

          <!-- Summing Junction -->
          <circle cx="548" cy="174" r="16" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="540" y1="174" x2="556" y2="174" stroke="#0f172a" stroke-width="2"/>
          <line x1="548" y1="166" x2="548" y2="182" stroke="#0f172a" stroke-width="2"/>
        </g>

        <g data-step="2">
          <!-- Modifying Input iM -->
          <rect x="296" y="42" width="146" height="36" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="369" y="64" text-anchor="middle" font-size="12" font-weight="700" fill="#78350f">Modifying Input iM</text>
          <line x1="369" y1="78" x2="369" y2="98" stroke="#d97706" stroke-width="2" marker-end="url(#qb103-mod)"/>
          <polyline points="442,60 472,60 472,222 444,222" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="5,3"/>

          <!-- Output -->
          <line x1="564" y1="174" x2="646" y2="174" stroke="#0F766E" stroke-width="2.4" marker-end="url(#qb103-arr)"/>
          <rect x="648" y="146" width="224" height="56" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
          <text x="760" y="169" text-anchor="middle" font-size="12" font-weight="700">Total Output (y)</text>
          <text x="760" y="188" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">y = FD(iM)·iD + FI(iM)·iI</text>
        </g>

        <!-- Graphs Divider -->
        <line x1="30" y1="278" x2="870" y2="278" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6,4"/>

        <!-- Graph 1: Interfering Zero Shift -->
        <g data-step="3">
          <text x="235" y="302" text-anchor="middle" font-size="13" font-weight="700" fill="#dc2626">Calibration Shift from Interfering Input (iI)</text>
          <line x1="90" y1="490" x2="395" y2="490" stroke="#0f172a" stroke-width="2" marker-end="url(#qb103-arr)"/>
          <line x1="90" y1="490" x2="90" y2="322" stroke="#0f172a" stroke-width="2" marker-end="url(#qb103-arr)"/>
          <!-- Ideal line -->
          <line x1="90" y1="490" x2="355" y2="355" stroke="#0F766E" stroke-width="2.6"/>
          <!-- Shifted parallel line -->
          <line x1="90" y1="435" x2="355" y2="300" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="6,4"/>
          <line x1="90" y1="490" x2="90" y2="438" stroke="#dc2626" stroke-width="3"/>
          <text x="240" y="514" text-anchor="middle" font-size="11.5" font-weight="600">Desired Input iD</text>
          <text x="70" y="408" text-anchor="middle" transform="rotate(-90 70 408)" font-size="11.5" font-weight="600">Output</text>
        </g>

        <!-- Graph 2: Modifying Span Drift -->
        <g data-step="4">
          <text x="670" y="302" text-anchor="middle" font-size="13" font-weight="700" fill="#d97706">Calibration Shift from Modifying Input (iM)</text>
          <line x1="510" y1="490" x2="825" y2="490" stroke="#0f172a" stroke-width="2" marker-end="url(#qb103-arr)"/>
          <line x1="510" y1="490" x2="510" y2="322" stroke="#0f172a" stroke-width="2" marker-end="url(#qb103-arr)"/>
          <!-- Ideal line -->
          <line x1="510" y1="490" x2="795" y2="365" stroke="#0F766E" stroke-width="2.6"/>
          <!-- Steep slope line -->
          <line x1="510" y1="490" x2="755" y2="320" stroke="#d97706" stroke-width="2.4" stroke-dasharray="6,4"/>
          <path d="M 650 429 A 145 145 0 0 0 638 395" fill="none" stroke="#d97706" stroke-width="2"/>
          <text x="665" y="514" text-anchor="middle" font-size="11.5" font-weight="600">Desired Input iD</text>
          <text x="490" y="408" text-anchor="middle" transform="rotate(-90 490 408)" font-size="11.5" font-weight="600">Output</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="176" y="88" width="106" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="229" y="103" text-anchor="middle">True Measurand</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="176" y="232" width="110" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="231" y="247" text-anchor="middle" fill="#dc2626">Spurious Input</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="480" y="84" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="552" y="100" text-anchor="middle" fill="#b45309">Alters FD &amp; FI Slope</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="568" y="196" width="96" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="616" y="211" text-anchor="middle">Summing Point</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="106" y="424" width="128" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="170" y="439" text-anchor="middle" fill="#dc2626">Zero Shift = FI·iI</text>
            <text x="170" y="453" text-anchor="middle" font-size="10">(Present at iD = 0)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="262" y="380" width="128" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="326" y="396" text-anchor="middle" fill="#0F766E">Ideal Curve (iI = 0)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="242" y="318" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="314" y="334" text-anchor="middle" fill="#dc2626">Shifted Curve (Same Slope)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="668" y="328" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="742" y="344" text-anchor="middle" fill="#b45309">Span / Sensitivity Change</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="688" y="410" width="136" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="756" y="426" text-anchor="middle" fill="#0F766E">Nominal Slope FD</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="526" y="370" width="106" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="579" y="385" text-anchor="middle" fill="#b45309">Zero at iD = 0</text>
            <text x="579" y="399" text-anchor="middle" font-size="10">(Multiplicative)</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: iD, iI, iM BLOCK &amp; CALIBRATION SHIFTS</text>
        <text x="120" y="120" font-size="13" font-weight="700">iD ---&gt; [ FD(iM) ] ---+</text>
        <text x="120" y="210" font-size="13" font-weight="700">iI ---&gt; [ FI(iM) ] ---+---&gt; Output y = FD(iM)·iD + FI(iM)·iI</text>
        <text x="240" y="75" font-size="13" font-weight="700" fill="#d97706">iM (alters both FD &amp; FI)</text>
        <line x1="275" y1="82" x2="275" y2="105" stroke="#d97706" stroke-width="2"/>
        <line x1="90" y1="480" x2="380" y2="480" stroke="#0f172a" stroke-width="2"/>
        <line x1="90" y1="480" x2="90" y2="300" stroke="#0f172a" stroke-width="2"/>
        <line x1="90" y1="480" x2="340" y2="360" stroke="#0F766E" stroke-width="2.4"/>
        <line x1="90" y1="430" x2="340" y2="310" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3"/>
        <text x="235" y="510" text-anchor="middle" font-size="13" font-weight="700">Zero Drift (Parallel Shift from iI)</text>
        <line x1="510" y1="480" x2="800" y2="480" stroke="#0f172a" stroke-width="2"/>
        <line x1="510" y1="480" x2="510" y2="300" stroke="#0f172a" stroke-width="2"/>
        <line x1="510" y1="480" x2="770" y2="375" stroke="#0F766E" stroke-width="2.4"/>
        <line x1="510" y1="480" x2="740" y2="315" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5,3"/>
        <text x="655" y="510" text-anchor="middle" font-size="13" font-weight="700">Span Drift (Slope Change from iM)</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Input Types & Mathematical Model',
      icon: '&#128218;',
      html: `
        <ul>
          <li><strong>Desired Input (i<sub>D</sub>):</strong> The true physical quantity the instrument is intended to measure, passing through desired transfer function <strong>F<sub>D</sub></strong>.</li>
          <li><strong>Interfering Input (i<sub>I</sub>):</strong> An unwanted quantity to which the instrument is unintentionally sensitive; it adds its own spurious output through transfer function <strong>F<sub>I</sub></strong>.</li>
          <li><strong>Modifying Input (i<sub>M</sub>):</strong> An input that alters the input–output relationship (<strong>F<sub>D</sub></strong> or <strong>F<sub>I</sub></strong>)—that is, it changes the instrument's <strong>sensitivity</strong>.</li>
        </ul>
        <div class="me-eq">
          output = F<sub>D</sub>(i<sub>M</sub>)&middot;i<sub>D</sub> + F<sub>I</sub>(i<sub>M</sub>)&middot;i<sub>I</sub>
        </div>
      `
    },
    {
      heading: '2. Engineering Examples & Numerical Idea',
      icon: '&#9881;',
      html: `
        <ul>
          <li><strong>U-Tube Manometer on an Accelerating Vehicle:</strong> Vehicle acceleration produces a liquid level difference even when both pressure ports experience equal pressure (<strong>interfering</strong>); instrument tilt is also <strong>interfering</strong>. Meanwhile, ambient temperature alters the manometric liquid density and therefore changes the scale factor (<strong>modifying</strong>).</li>
          <li><strong>Strain Gauge Circuit:</strong> Temperature change alters lead/gauge resistance directly (<strong>interfering</strong>) and changes gauge factor (<strong>modifying</strong>). Bridge supply voltage is <strong>modifying</strong>, whereas 50 Hz mains pickup is <strong>interfering</strong>.</li>
        </ul>
        <div class="block-def">
          <strong>Numerical Idea:</strong> If a strain gauge bridge displays a non-zero reading under zero load when the room warms up, that zero offset is an <strong>interfering</strong> effect (zero shift). If the same applied load yields a larger readout when the bridge supply voltage increases, that scale multiplication is a <strong>modifying</strong> effect (slope change).
        </div>
      `
    },
    {
      heading: '3. Comparison Table & Experimental Identification',
      icon: '&#128202;',
      html: `
        <div class="table-wrap">
          <table>
            <tr><th>Point</th><th>Interfering Input (i<sub>I</sub>)</th><th>Modifying Input (i<sub>M</sub>)</th></tr>
            <tr><td><strong>Effect</strong></td><td>Adds spurious output</td><td>Alters sensitivity (F<sub>D</sub> or F<sub>I</sub>)</td></tr>
            <tr><td><strong>Present at zero i<sub>D</sub></strong></td><td>Spurious output appears</td><td>No output by itself</td></tr>
            <tr><td><strong>Calibration Curve</strong></td><td>Zero shift (parallel intercept shift)</td><td>Slope change (span drift)</td></tr>
            <tr><td><strong>Nature</strong></td><td>Additive</td><td>Multiplicative</td></tr>
          </table>
        </div>
        <p><strong>Note:</strong> A single environmental variable (such as temperature) can act as <strong>both</strong> an interfering and a modifying input simultaneously.</p>
        <h4>How to Identify Experimentally &amp; Importance</h4>
        <ol>
          <li>Hold the desired input at <strong>zero (i<sub>D</sub> = 0)</strong> and vary the suspect quantity: a changing output confirms an <strong>interfering input</strong>.</li>
          <li>Apply a fixed non-zero desired input (<strong>i<sub>D</sub> &ne; 0</strong>) and vary the suspect quantity again: any extra change beyond the zero shift indicates a <strong>modifying input</strong>.</li>
        </ol>
        <p><strong>Importance:</strong> Correct classification directly determines whether zeroing/shielding or gain/sensitivity compensation is needed.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>i<sub>D</sub>:</strong> Desired measurand (via F<sub>D</sub>).',
      '<strong>i<sub>I</sub> (Interfering):</strong> Additive spurious output (zero shift even when i<sub>D</sub> = 0).',
      '<strong>i<sub>M</sub> (Modifying):</strong> Multiplicative sensitivity/slope change (zero output alone).'
    ],
    equations: 'output = F<sub>D</sub>(i<sub>M</sub>)&middot;i<sub>D</sub> + F<sub>I</sub>(i<sub>M</sub>)&middot;i<sub>I</sub>',
    bullets: [
      'Test at iD = 0 -> output varies = Interfering; vary at fixed iD != 0 -> extra slope change = Modifying.',
      'Manometer: acceleration & tilt = interfering; temp changing density = modifying.'
    ]
  },
  memory: {
    mnemonic: 'Interfering Inserts output; Modifying Multiplies.',
    expansion: [
      'Interfering (iI) -> Inserts an additive spurious offset (y-intercept shifts at zero input)',
      'Modifying (iM) -> Multiplies sensitivity FD/FI (slope tilts up or down)'
    ],
    story: 'Think of weighing yourself: standing with heavy boots Inserts extra weight even on zero error (Interfering), while tampering with the scale spring tension Multiplies every kilogram on the dial (Modifying).',
    flow: 'Hold iD=0 & vary suspect -> Shift = Interfering | Fix iD>0 & vary suspect -> Extra slope change = Modifying',
    revise30s: [
      'Equation: y = FD(iM)·iD + FI(iM)·iI.',
      'Strain gauge: 50 Hz pickup = interfering; supply voltage = modifying; temperature = both.',
      'Always plot both Zero Drift and Span Drift graphs.'
    ]
  },
  flashcards: [
    { front: 'Write the input-output equation relating iD, iI, and iM.', back: 'output = FD(iM)·iD + FI(iM)·iI.' },
    { front: 'In a vehicle manometer, classify acceleration, tilt, and ambient temperature changing fluid density.', back: 'Acceleration and tilt = Interfering inputs; temperature altering fluid density = Modifying input.' },
    { front: 'How do you separate interfering from modifying effects experimentally?', back: 'Set iD = 0 and vary the suspect quantity to measure interfering zero shift; then hold fixed iD != 0 to detect additional modifying slope change.' }
  ],
  quiz: [
    {
      q: 'Which input causes a parallel shift of the calibration curve (non-zero reading when desired input is zero)?',
      options: ['Desired input iD', 'Interfering input iI', 'Modifying input iM', 'Reference input'],
      answer: 1,
      explain: 'Interfering input adds FI·iI directly to the output, producing a zero shift even when iD = 0.'
    },
    {
      q: 'If changing bridge supply voltage changes the slope of a strain gauge output curve, supply voltage acts as a:',
      options: ['Desired input', 'Modifying input', 'Zero-shift interfering input only', 'Feedback constant'],
      answer: 1,
      explain: 'Supply voltage alters sensitivity (slope) without producing an output when bridge strain is zero.'
    }
  ],
  selfTest: [
    { q: 'Distinguish interfering and modifying inputs in tabular form.', a: 'Interfering is additive, active at iD = 0, and causes zero shift; Modifying is multiplicative, zero alone at iD = 0, and causes slope/span change.' },
    { q: 'Classify temperature and 50 Hz pickup in a strain gauge circuit.', a: '50 Hz pickup is interfering; bridge supply voltage is modifying; temperature is both interfering (zero resistance drift) and modifying (gauge factor).' },
    { q: 'Why does identifying the input type matter in design?', a: 'Because additive zero shift and multiplicative sensitivity changes require completely different compensation methods.' }
  ],
  commonMistakes: [
    'Omitting iM inside BOTH FD(iM) and FI(iM) in the general output formula.',
    'Drawing zero shift as a slope tilt instead of a parallel vertical line shift.',
    'Forgetting the two-step experimental test at iD = 0 and fixed iD != 0.'
  ]
});
