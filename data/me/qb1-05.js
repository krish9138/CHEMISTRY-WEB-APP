window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB1-Q5',
  unit: 'QB-1',
  code: 'QB1-Q5',
  marks: 8,
  title: 'Static Characteristics of Measurement Instruments',
  keywords: 'static calibration accuracy precision sensitivity deflection factor linearity hysteresis repeatability reproducibility drift zero span zonal dead zone threshold resolution range',
  diagrams: [
    {
      title: 'Static Characteristics & Accuracy vs. Precision Visual Atlas',
      caption: 'Fig. 1.5: Multi-panel static characteristics: (1) Sensitivity & Linearity, (2) Hysteresis loop, (3) Threshold & Dead zone, (4) Zero/Span drift + Target accuracy/precision',
      drawSteps: [
        'Draw Panel 1 showing calibration points, straight best-fit line, slope (Sensitivity = dy/dx), and maximum deviation (Non-linearity).',
        'Draw Panel 2 showing distinct ascending (upscale) and descending (downscale) paths forming a Hysteresis loop.',
        'Draw Panel 3 showing Threshold (minimum input from zero) and Dead Zone (input reversals giving zero output change).',
        'Draw Panel 4 showing Zero Drift and Span Drift curves plus 4 bullseye targets comparing Accuracy vs. Precision.',
        'Verify all 12 labels sit neatly without overlapping.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb105-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="26" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">STATIC CHARACTERISTICS OF INSTRUMENTS</text>

        <!-- Panel 1: Sensitivity & Linearity -->
        <g data-step="1">
          <rect x="20" y="42" width="275" height="225" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="157" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">1. Sensitivity &amp; Linearity</text>
          <line x1="56" y1="228" x2="270" y2="228" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb105-arr)"/>
          <line x1="56" y1="228" x2="56" y2="80" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb105-arr)"/>
          <line x1="56" y1="228" x2="254" y2="96" stroke="#0F766E" stroke-width="2" stroke-dasharray="5,3"/>
          <path d="M 56 228 Q 146 196 254 96" fill="none" stroke="#d97706" stroke-width="2.4"/>
          <line x1="158" y1="160" x2="158" y2="177" stroke="#dc2626" stroke-width="2.2"/>
          <polyline points="194,136 224,136 224,116" fill="none" stroke="#0F766E" stroke-width="1.6"/>
        </g>

        <!-- Panel 2: Hysteresis -->
        <g data-step="2">
          <rect x="312" y="42" width="275" height="225" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="449" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">2. Hysteresis Loop</text>
          <line x1="348" y1="228" x2="562" y2="228" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb105-arr)"/>
          <line x1="348" y1="228" x2="348" y2="80" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb105-arr)"/>
          <path d="M 352 225 C 420 205, 495 162, 548 96" fill="none" stroke="#0F766E" stroke-width="2.4"/>
          <path d="M 548 96 C 482 118, 412 162, 352 225" fill="none" stroke="#d97706" stroke-width="2.4"/>
          <polygon points="468,168 456,170 462,179" fill="#0F766E"/>
          <polygon points="424,158 436,156 430,147" fill="#d97706"/>
          <line x1="450" y1="138" x2="450" y2="177" stroke="#dc2626" stroke-width="2"/>
        </g>

        <!-- Panel 3: Dead Zone & Threshold -->
        <g data-step="3">
          <rect x="604" y="42" width="276" height="225" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="742" y="62" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">3. Threshold &amp; Dead Zone</text>
          <line x1="638" y1="228" x2="858" y2="228" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb105-arr)"/>
          <line x1="638" y1="228" x2="638" y2="80" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb105-arr)"/>
          <!-- Threshold flat then climb -->
          <line x1="638" y1="226" x2="682" y2="226" stroke="#dc2626" stroke-width="3"/>
          <line x1="682" y1="226" x2="735" y2="162" stroke="#0F766E" stroke-width="2.4"/>
          <!-- Dead zone flat segment mid-range -->
          <line x1="735" y1="162" x2="778" y2="162" stroke="#d97706" stroke-width="3"/>
          <line x1="778" y1="162" x2="840" y2="96" stroke="#0F766E" stroke-width="2.4"/>
        </g>

        <!-- Panel 4: Drift (Left Bottom) & Target Sketch (Right Bottom) -->
        <g data-step="4">
          <rect x="20" y="284" width="420" height="252" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="230" y="304" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">4. Drift (Zero, Span &amp; Zonal Drift)</text>
          <line x1="68" y1="504" x2="404" y2="504" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb105-arr)"/>
          <line x1="68" y1="504" x2="68" y2="328" stroke="#0f172a" stroke-width="1.8" marker-end="url(#qb105-arr)"/>
          <line x1="68" y1="504" x2="365" y2="386" stroke="#0F766E" stroke-width="2.4"/>
          <line x1="68" y1="470" x2="365" y2="352" stroke="#0284C7" stroke-width="2" stroke-dasharray="5,3"/>
          <line x1="68" y1="504" x2="345" y2="332" stroke="#d97706" stroke-width="2" stroke-dasharray="6,3"/>

          <!-- Bullseye Targets -->
          <rect x="458" y="284" width="422" height="252" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="669" y="304" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">5. Accuracy vs. Precision Target Sketch</text>

          <!-- Target A: Accurate & Precise -->
          <circle cx="540" cy="396" r="46" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <circle cx="540" cy="396" r="26" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <circle cx="540" cy="396" r="7" fill="#ccfbf1" stroke="#0F766E" stroke-width="1.5"/>
          <circle cx="538" cy="394" r="3" fill="#0f172a"/><circle cx="543" cy="397" r="3" fill="#0f172a"/><circle cx="539" cy="400" r="3" fill="#0f172a"/>
          <text x="540" y="460" text-anchor="middle" font-size="10.5" font-weight="700">Accurate &amp; Precise</text>

          <!-- Target B: Precise Not Accurate -->
          <circle cx="670" cy="396" r="46" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <circle cx="670" cy="396" r="26" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <circle cx="670" cy="396" r="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
          <circle cx="690" cy="372" r="3" fill="#d97706"/><circle cx="695" cy="376" r="3" fill="#d97706"/><circle cx="688" cy="379" r="3" fill="#d97706"/>
          <text x="670" y="460" text-anchor="middle" font-size="10.5" font-weight="700">Precise, Not Accurate</text>

          <!-- Target C: Neither -->
          <circle cx="800" cy="396" r="46" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <circle cx="800" cy="396" r="26" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
          <circle cx="800" cy="396" r="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
          <circle cx="776" cy="374" r="3" fill="#dc2626"/><circle cx="820" cy="414" r="3" fill="#dc2626"/><circle cx="812" cy="368" r="3" fill="#dc2626"/>
          <text x="800" y="460" text-anchor="middle" font-size="10.5" font-weight="700">Neither (High Scatter)</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="10.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="68" y="88" width="100" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="118" y="103" text-anchor="middle" fill="#0F766E">Best-Fit Line</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="68" y="148" width="84" height="26" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="110" y="165" text-anchor="middle" fill="#dc2626">Non-Linearity</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="192" y="142" width="96" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="240" y="158" text-anchor="middle">Slope = &Delta;y/&Delta;x</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="358" y="92" width="84" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="400" y="107" text-anchor="middle" fill="#b45309">Downscale</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="486" y="180" width="92" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="532" y="195" text-anchor="middle" fill="#0F766E">Upscale</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="392" y="188" width="90" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="437" y="203" text-anchor="middle" fill="#dc2626">Max Hysteresis</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="620" y="232" width="88" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="664" y="247" text-anchor="middle" fill="#dc2626">Threshold</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="720" y="132" width="86" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="763" y="147" text-anchor="middle" fill="#b45309">Dead Zone</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="80" y="424" width="92" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="126" y="440" text-anchor="middle" fill="#0284C7">Zero Drift</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="282" y="318" width="118" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="341" y="333" text-anchor="middle" fill="#b45309">Span Drift (Slope)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="286" y="422" width="112" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="342" y="437" text-anchor="middle" fill="#0F766E">Nominal Curve</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: STATIC CHARACTERISTICS SUMMARY</text>
        <text x="220" y="75" text-anchor="middle" font-size="13" font-weight="700">Linearity &amp; Hysteresis</text>
        <line x1="80" y1="250" x2="380" y2="250" stroke="#0f172a" stroke-width="2"/><line x1="80" y1="250" x2="80" y2="90" stroke="#0f172a" stroke-width="2"/>
        <line x1="80" y1="250" x2="360" y2="105" stroke="#0F766E" stroke-width="2" stroke-dasharray="4,3"/>
        <path d="M 85 248 Q 220 215 355 110" fill="none" stroke="#0f172a" stroke-width="2"/>
        <path d="M 355 110 Q 210 140 85 248" fill="none" stroke="#d97706" stroke-width="2"/>
        <text x="670" y="75" text-anchor="middle" font-size="13" font-weight="700">Threshold &amp; Dead Zone</text>
        <line x1="510" y1="250" x2="820" y2="250" stroke="#0f172a" stroke-width="2"/><line x1="510" y1="250" x2="510" y2="90" stroke="#0f172a" stroke-width="2"/>
        <polyline points="510,248 565,248 635,180 690,180 790,105" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <text x="220" y="310" text-anchor="middle" font-size="13" font-weight="700">Zero &amp; Span Drift</text>
        <line x1="80" y1="490" x2="380" y2="490" stroke="#0f172a" stroke-width="2"/><line x1="80" y1="490" x2="80" y2="330" stroke="#0f172a" stroke-width="2"/>
        <line x1="80" y1="490" x2="350" y2="380" stroke="#0F766E" stroke-width="2"/><line x1="80" y1="455" x2="350" y2="345" stroke="#0284C7" stroke-width="2" stroke-dasharray="4,3"/>
        <line x1="80" y1="490" x2="330" y2="335" stroke="#d97706" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="670" y="310" text-anchor="middle" font-size="13" font-weight="700">Targets: Accurate+Precise | Precise only | Scatter</text>
        <circle cx="560" cy="410" r="35" fill="none" stroke="#0f172a" stroke-width="1.8"/><circle cx="560" cy="410" r="4" fill="#0F766E"/>
        <circle cx="670" cy="410" r="35" fill="none" stroke="#0f172a" stroke-width="1.8"/><circle cx="690" cy="390" r="4" fill="#d97706"/>
        <circle cx="780" cy="410" r="35" fill="none" stroke="#0f172a" stroke-width="1.8"/><circle cx="760" cy="395" r="3" fill="#dc2626"/><circle cx="802" cy="422" r="3" fill="#dc2626"/>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Definition & Core Static Characteristics',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Static Characteristics:</strong> Performance attributes of an instrument when measuring quantities that are constant or vary only slowly with time. They are determined experimentally through <strong>static calibration</strong>.
        </div>
        <ul>
          <li><strong>Accuracy:</strong> Closeness of the measured reading to the true value. Static error = <em>A<sub>m</sub> &minus; A<sub>t</sub></em>, often expressed as a percentage of reading or full scale.</li>
          <li><strong>Precision:</strong> Closeness/reproducibility among repeated readings of the same input; high precision alone does <em>not</em> guarantee accuracy.</li>
          <li><strong>Sensitivity:</strong> Ratio <strong>&Delta;output / &Delta;input</strong> (slope of calibration curve). <em>Deflection factor</em> is its inverse (&Delta;input / &Delta;output).</li>
          <li><strong>Linearity:</strong> Closeness of the calibration curve to a straight line; non-linearity % = <em>(maximum deviation &times; 100) / full scale</em>.</li>
          <li><strong>Hysteresis:</strong> Difference between upscale (increasing) and downscale (decreasing) readings at the same input, caused by friction, backlash, or elastic effects.</li>
          <li><strong>Repeatability &amp; Reproducibility:</strong> Repeatability is agreement under identical operating conditions/observer; reproducibility is agreement when conditions, location, or observer change.</li>
          <li><strong>Drift:</strong> Slow, undesired change of output for a constant input over time—classified as <em>zero drift</em> (shift of intercept), <em>span drift</em> (change of slope), and <em>zonal drift</em>.</li>
          <li><strong>Dead Zone:</strong> Largest range through which the input can vary without producing any detectable output change.</li>
          <li><strong>Threshold:</strong> Minimum input starting from zero needed to produce a first detectable output change.</li>
          <li><strong>Resolution:</strong> Smallest detectable increment in input starting from a non-zero value.</li>
          <li><strong>Range &amp; Span:</strong> Range specifies the minimum and maximum measurable limits (e.g., 0–20 bar); span is their algebraic difference (Upper limit &minus; Lower limit).</li>
        </ul>
      `
    },
    {
      heading: '2. Causes, Static Calibration Procedure & Worked Example',
      icon: '&#129518;',
      html: `
        <p><strong>Causes &amp; Remedies:</strong> Static imperfections commonly arise from mechanical friction, gear backlash, and ambient temperature drift. Remedies include jewelled/low-friction bearings, periodic calibration, and temperature compensation.</p>
        <h4>Static Calibration Procedure</h4>
        <ol>
          <li>Keep all environmental/modifying inputs constant.</li>
          <li>Apply known standard inputs in rising steps across the range, then in falling steps.</li>
          <li>Record corresponding outputs, plot the calibration curve, and fit a reference straight line.</li>
        </ol>
        <div class="me-eq">
          <strong>Worked Example:</strong> True pressure A<sub>t</sub> = 10 bar, gauge reads A<sub>m</sub> = 10.2 bar.<br>
          Static Error = A<sub>m</sub> &minus; A<sub>t</sub> = +0.2 bar &nbsp;|&nbsp; Static Correction = &minus;0.2 bar.<br>
          On a 0–20 bar scale (Span = 20 bar): % Full-Scale Error = <span class="me-frac"><span class="me-num">0.2</span><span class="me-den">20</span></span> &times; 100 = <strong>1% of full scale</strong>.
        </div>
      `
    },
    {
      heading: '3. Desirable vs. Undesirable Characteristics',
      icon: '&#128202;',
      html: `
        <div class="table-wrap">
          <table>
            <tr><th>Desirable Static Characteristics</th><th>Undesirable Static Characteristics</th></tr>
            <tr><td>Accuracy, Precision, Sensitivity, Linearity, Repeatability, High Resolution</td><td>Static Error, Drift (Zero/Span/Zonal), Hysteresis, Dead Zone, Large Threshold</td></tr>
          </table>
        </div>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>A-P-S-L-H-R:</strong> Accuracy, Precision, Sensitivity, Linearity, Hysteresis, Repeatability.',
      '<strong>Threshold vs Resolution:</strong> From zero vs. from a non-zero value.',
      '<strong>Drift types:</strong> Zero (intercept), Span (slope), Zonal.',
      '<strong>Desirable:</strong> Accuracy, precision, sensitivity, linearity, repeatability | <strong>Undesirable:</strong> Drift, hysteresis, dead zone, error.'
    ],
    equations: 'Static error = Am - At | Sensitivity = Δy / Δx | Non-linearity % = (Max dev × 100) / FS',
    bullets: [
      '10.2 bar on true 10 bar (0-20 bar scale) = +0.2 bar error, -0.2 bar correction, 1% FS error.',
      'Precision does not guarantee accuracy.'
    ]
  },
  memory: {
    mnemonic: 'A-P-S-L-H-R | Threshold from zero, Resolution on the go',
    expansion: [
      'A — Accuracy (closeness to true value)',
      'P — Precision (repeat clustering)',
      'S — Sensitivity (slope Δout/Δin)',
      'L — Linearity (straight-line fit)',
      'H — Hysteresis (up vs. down gap)',
      'R — Repeatability & Reproducibility + Range/Span/Resolution'
    ],
    story: 'Think of waking up: Threshold is the nudge from sleep (zero) to open your eyes; Resolution is the smallest whisper you notice while already awake (on the go)!',
    flow: 'Apply Standard Steps (Up then Down) -> Plot Curve -> Evaluate Slope, Hysteresis, Drift & Error',
    revise30s: [
      'Error = Am - At; Correction = -(Error).',
      'Deflection factor = 1 / Sensitivity.',
      'Remedies: low-friction bearings, calibration, compensation.'
    ]
  },
  flashcards: [
    { front: 'Differentiate Threshold and Resolution.', back: 'Threshold is the minimum input from zero to give a detectable output; Resolution is the smallest detectable input change from a non-zero value.' },
    { front: 'What is Deflection Factor?', back: 'The reciprocal of static sensitivity: Δinput / Δoutput.' },
    { front: 'If true pressure is 10 bar and gauge reads 10.2 bar (range 0-20 bar), find error, correction, and % FS error.', back: 'Static error = +0.2 bar, Static correction = -0.2 bar, % FS error = (0.2/20)×100 = 1%.' }
  ],
  quiz: [
    {
      q: 'What causes upscale and downscale readings to differ for the same steady input?',
      options: ['Resolution', 'Hysteresis', 'Static correction', 'Linearity'],
      answer: 1,
      explain: 'Friction, backlash, and internal elastic lag produce hysteresis between rising and falling passes.'
    },
    {
      q: 'Which statement correctly relates precision and accuracy?',
      options: ['High precision guarantees high accuracy', 'Precision never requires calibration', 'High precision shows tight clustering, even if biased from true value', 'Precision equals full scale divided by threshold'],
      answer: 2,
      explain: 'An uncalibrated meter can cluster repeated readings tightly (high precision) around a wrong offset value (low accuracy).'
    }
  ],
  selfTest: [
    { q: 'Classify static characteristics into desirable and undesirable groups.', a: 'Desirable: accuracy, precision, sensitivity, linearity, repeatability. Undesirable: drift, hysteresis, dead zone, static error.' },
    { q: 'Write formulas for sensitivity, non-linearity %, and static error.', a: 'Sensitivity = Δoutput/Δinput; Non-linearity % = (Max deviation × 100)/Full scale; Static error = Am - At.' },
    { q: 'Outline static calibration steps.', a: 'Apply known standard inputs in rising and falling steps while holding other inputs constant; record outputs and fit calibration curve.' }
  ],
  commonMistakes: [
    'Confusing Threshold (measured from zero) with Resolution (measured from a non-zero value).',
    'Drawing only the hysteresis graph instead of showing sensitivity/linearity, drift, dead zone, and target sketches.',
    'Writing Correction with the wrong sign (Correction = -Error = At - Am).'
  ]
});
