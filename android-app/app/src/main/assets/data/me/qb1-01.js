window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB1-Q1',
  unit: 'QB-1',
  code: 'QB1-Q1',
  marks: 7,
  title: 'Significance of Measurement and Classification of Instruments',
  keywords: 'measurand standard active passive Bourdon potentiometer deflection null analog digital indicating recording integrating controlling absolute secondary SI units gross systematic random Morris',
  diagrams: [
    {
      title: 'Active (Bourdon Pressure Gauge) vs. Passive (Float-Potentiometer) Instruments',
      caption: 'Fig. 1.1: (a) Active Bourdon pressure gauge powered by fluid energy; (b) Passive float-potentiometer level indicator requiring external battery excitation',
      drawSteps: [
        'Draw panel (a) showing the outer Bourdon gauge casing, pressure inlet socket, and curved oval-section C-tube.',
        'Add the internal link, pivoted sector gear, pinion gear, pointer, and graduated dial in panel (a).',
        'Draw panel (b) with the hatched liquid tank, liquid level wave, hollow float, lever arm, and fixed pivot.',
        'Connect the potentiometer resistor coil, sliding wiper, external battery supply, and ammeter/voltmeter circuit.',
        'Label all 12+ components cleanly without overlap.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb101-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb101-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">CLASSIFICATION EXAMPLE: (a) ACTIVE BOURDON GAUGE vs. (b) PASSIVE FLOAT-POTENTIOMETER</text>
        <line x1="450" y1="45" x2="450" y2="540" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6,4"/>

        <!-- Panel (a): Active Bourdon Gauge -->
        <text x="225" y="56" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#0F766E">(a) Active (Self-Generating) Bourdon Gauge</text>
        <g data-step="1">
          <circle cx="235" cy="255" r="142" fill="#f8fafc" stroke="#0f172a" stroke-width="2.4"/>
          <circle cx="235" cy="255" r="126" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.4"/>
          <!-- Pressure Inlet & Socket -->
          <rect x="217" y="395" width="36" height="56" fill="url(#qb101-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="227" y="365" width="16" height="32" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="235" y1="490" x2="235" y2="454" stroke="#0F766E" stroke-width="2.4" marker-end="url(#qb101-arr)"/>
          <!-- Curved C-Tube -->
          <path d="M 229 366 C 140 352, 122 225, 178 164 C 215 124, 286 126, 326 168 L 312 182 C 280 148, 224 146, 192 178 C 146 226, 160 334, 232 350 Z" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
        </g>

        <g data-step="2">
          <!-- Free End -> Link -> Sector -> Pinion -> Pointer -> Dial -->
          <circle cx="319" cy="175" r="4.5" fill="#0f172a"/>
          <line x1="319" y1="175" x2="288" y2="275" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Sector Gear -->
          <path d="M 244 295 L 288 275 A 36 36 0 0 1 285 318 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="248" cy="296" r="4" fill="#0F766E"/>
          <!-- Pinion & Pointer -->
          <circle cx="235" cy="255" r="10" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="235" y1="255" x2="178" y2="205" stroke="#d97706" stroke-width="3"/>
          <polygon points="172,200 185,204 179,213" fill="#d97706"/>
          <!-- Dial Ticks -->
          <path d="M 142 308 A 104 104 0 1 1 328 308" fill="none" stroke="#334155" stroke-width="1.8"/>
          <line x1="154" y1="255" x2="136" y2="255" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="235" y1="174" x2="235" y2="156" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="316" y1="255" x2="334" y2="255" stroke="#0f172a" stroke-width="1.8"/>
        </g>

        <!-- Panel (b): Passive Float-Potentiometer -->
        <text x="675" y="56" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="700" fill="#0F766E">(b) Passive Float-Potentiometer Indicator</text>
        <g data-step="3">
          <!-- Tank walls -->
          <path d="M 488 185 L 488 430 L 668 430 L 668 185 L 656 185 L 656 418 L 500 418 L 500 185 Z" fill="url(#qb101-hatch)" stroke="#0f172a" stroke-width="2"/>
          <!-- Liquid level -->
          <path d="M 500 300 Q 526 293 552 300 T 604 300 T 656 300 L 656 418 L 500 418 Z" fill="#ccfbf1" stroke="#0F766E" stroke-width="1.6"/>
          <!-- Hollow Float & Lever & Pivot -->
          <rect x="524" y="278" width="54" height="36" rx="12" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="578" y1="296" x2="722" y2="236" stroke="#0f172a" stroke-width="3"/>
          <polygon points="656,262 674,274 674,254" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.6"/>
          <circle cx="662" cy="261" r="4.5" fill="#0F766E"/>
        </g>

        <g data-step="4">
          <!-- Potentiometer Coil & Wiper -->
          <rect x="728" y="182" width="22" height="114" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <path d="M 732 194 L 746 202 L 732 210 L 746 218 L 732 226 L 746 234 L 732 242 L 746 250 L 732 258 L 746 266 L 732 274 L 746 282" fill="none" stroke="#0f172a" stroke-width="1.6"/>
          <polygon points="716,236 728,230 728,242" fill="#d97706" stroke="#0f172a" stroke-width="1.2"/>
          <!-- Battery Supply -->
          <polyline points="739,182 739,138 824,138 824,205" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="810" y1="205" x2="838" y2="205" stroke="#0f172a" stroke-width="2.6"/>
          <line x1="817" y1="214" x2="831" y2="214" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="810" y1="223" x2="838" y2="223" stroke="#0f172a" stroke-width="2.6"/>
          <line x1="817" y1="232" x2="831" y2="232" stroke="#0f172a" stroke-width="1.8"/>
          <polyline points="824,232 824,296 739,296" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Meter Circuit -->
          <polyline points="716,236 704,236 704,358 765,358" fill="none" stroke="#0F766E" stroke-width="2"/>
          <polyline points="795,358 824,358 824,296" fill="none" stroke="#0F766E" stroke-width="2"/>
          <circle cx="780" cy="358" r="20" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <text x="780" y="363" text-anchor="middle" font-size="14" font-weight="700" fill="#0F766E">V</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="235" y1="490" x2="176" y2="508" stroke="#475569" stroke-width="1.2"/>
            <circle cx="235" cy="488" r="2.6" fill="#0F766E"/>
            <rect class="label-bg" x="24" y="494" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="168" y="510" text-anchor="end">Pressure Inlet (Fluid)</text>
          </g>
          <g class="svg-label-item">
            <line x1="150" y1="215" x2="104" y2="175" stroke="#475569" stroke-width="1.2"/>
            <circle cx="150" cy="215" r="2.6" fill="#0f172a"/>
            <rect class="label-bg" x="14" y="158" width="90" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="100" y="174" text-anchor="end">Bourdon Tube</text>
          </g>
          <g class="svg-label-item">
            <line x1="192" y1="220" x2="104" y2="232" stroke="#475569" stroke-width="1.2"/>
            <circle cx="192" cy="220" r="2.6" fill="#d97706"/>
            <rect class="label-bg" x="18" y="218" width="84" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="98" y="234" text-anchor="end">Pointer</text>
          </g>
          <g class="svg-label-item">
            <line x1="252" y1="125" x2="252" y2="96" stroke="#475569" stroke-width="1.2"/>
            <circle cx="252" cy="125" r="2.6" fill="#0f172a"/>
            <rect class="label-bg" x="200" y="72" width="110" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="255" y="88" text-anchor="middle">Calibrated Dial</text>
          </g>
          <g class="svg-label-item">
            <line x1="306" y1="224" x2="352" y2="205" stroke="#475569" stroke-width="1.2"/>
            <circle cx="306" cy="224" r="2.6" fill="#0f172a"/>
            <rect class="label-bg" x="354" y="192" width="82" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="360" y="208">Link</text>
          </g>
          <g class="svg-label-item">
            <line x1="286" y1="296" x2="348" y2="306" stroke="#475569" stroke-width="1.2"/>
            <circle cx="286" cy="296" r="2.6" fill="#0f172a"/>
            <rect class="label-bg" x="350" y="294" width="88" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="356" y="310">Sector Gear</text>
          </g>
          <g class="svg-label-item">
            <line x1="235" y1="262" x2="270" y2="355" stroke="#475569" stroke-width="1.2"/>
            <circle cx="235" cy="262" r="2.6" fill="#0f172a"/>
            <rect class="label-bg" x="272" y="344" width="76" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="278" y="360">Pinion</text>
          </g>
          <g class="svg-label-item">
            <line x1="500" y1="360" x2="472" y2="360" stroke="#475569" stroke-width="1.2"/>
            <circle cx="500" cy="360" r="2.6" fill="#0f172a"/>
            <rect class="label-bg" x="456" y="376" width="82" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="462" y="392">Liquid Tank</text>
          </g>
          <g class="svg-label-item">
            <line x1="548" y1="278" x2="548" y2="176" stroke="#475569" stroke-width="1.2"/>
            <circle cx="548" cy="278" r="2.6" fill="#0f172a"/>
            <rect class="label-bg" x="504" y="150" width="88" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="548" y="166" text-anchor="middle">Hollow Float</text>
          </g>
          <g class="svg-label-item">
            <line x1="628" y1="272" x2="620" y2="128" stroke="#475569" stroke-width="1.2"/>
            <circle cx="628" cy="272" r="2.6" fill="#0f172a"/>
            <rect class="label-bg" x="572" y="102" width="110" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="627" y="118" text-anchor="middle">Lever &amp; Pivot</text>
          </g>
          <g class="svg-label-item">
            <line x1="744" y1="196" x2="718" y2="104" stroke="#475569" stroke-width="1.2"/>
            <circle cx="744" cy="196" r="2.6" fill="#0f172a"/>
            <rect class="label-bg" x="692" y="78" width="118" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="751" y="94" text-anchor="middle">Potentiometer</text>
          </g>
          <g class="svg-label-item">
            <line x1="718" y1="236" x2="664" y2="212" stroke="#475569" stroke-width="1.2"/>
            <circle cx="718" cy="236" r="2.6" fill="#d97706"/>
            <rect class="label-bg" x="614" y="198" width="52" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="640" y="213" text-anchor="middle">Wiper</text>
          </g>
          <g class="svg-label-item">
            <line x1="836" y1="215" x2="852" y2="175" stroke="#475569" stroke-width="1.2"/>
            <circle cx="836" cy="215" r="2.6" fill="#0f172a"/>
            <rect class="label-bg" x="802" y="148" width="84" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="844" y="164" text-anchor="middle">Battery (Aux.)</text>
          </g>
          <g class="svg-label-item">
            <line x1="780" y1="378" x2="780" y2="430" stroke="#475569" stroke-width="1.2"/>
            <circle cx="780" cy="378" r="2.6" fill="#0F766E"/>
            <rect class="label-bg" x="724" y="432" width="112" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="780" y="448" text-anchor="middle">Output Meter</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700" fill="#0f172a">EXAM SKETCH: ACTIVE (BOURDON) vs. PASSIVE (POTENTIOMETER)</text>
        <line x1="450" y1="55" x2="450" y2="520" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6,4"/>
        <text x="225" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#0F766E">(a) Active Bourdon Gauge</text>
        <circle cx="225" cy="260" r="120" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <path d="M 225 360 A 95 95 0 1 1 300 205" fill="none" stroke="#0f172a" stroke-width="7"/>
        <line x1="225" y1="380" x2="225" y2="450" stroke="#0f172a" stroke-width="3"/>
        <line x1="300" y1="205" x2="265" y2="285" stroke="#0f172a" stroke-width="2"/>
        <circle cx="225" cy="260" r="8" fill="#0f172a"/>
        <line x1="225" y1="260" x2="155" y2="215" stroke="#d97706" stroke-width="3"/>
        <text x="225" y="476" text-anchor="middle" font-size="12" font-weight="600">Inlet -> C-Tube -> Link -> Sector/Pinion -> Pointer</text>
        <text x="675" y="75" text-anchor="middle" font-size="14" font-weight="700" fill="#0F766E">(b) Passive Float-Potentiometer</text>
        <polyline points="500,200 500,410 640,410 640,200" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <line x1="500" y1="295" x2="640" y2="295" stroke="#0F766E" stroke-width="2" stroke-dasharray="5,3"/>
        <rect x="530" y="275" width="44" height="32" rx="6" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="574" y1="291" x2="710" y2="235" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="716" y="190" width="20" height="100" fill="none" stroke="#0f172a" stroke-width="2"/>
        <polyline points="726,190 726,145 815,145 815,290 726,290" fill="none" stroke="#0f172a" stroke-width="2"/>
        <circle cx="775" cy="360" r="18" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <text x="775" y="365" text-anchor="middle" font-size="13" font-weight="700">V</text>
        <polyline points="710,235 710,360 757,360" fill="none" stroke="#0F766E" stroke-width="2"/>
        <polyline points="793,360 815,360 815,290" fill="none" stroke="#0F766E" stroke-width="2"/>
        <text x="675" y="476" text-anchor="middle" font-size="12" font-weight="600">Tank + Float + Lever + Potentiometer + Battery + Meter</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Definition & Key Terminology',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Measurement:</strong> Measurement is the quantitative comparison of an unknown physical quantity (the <em>measurand</em>) with a predefined standard of the same kind. To yield meaningful results, the standard must be accurate and universally accepted, and the measurement method must be provable.
        </div>
        <ul>
          <li><strong>Measurand:</strong> The physical quantity being measured (e.g., shaft diameter, boiler pressure, engine torque).</li>
          <li><strong>Instrument:</strong> The physical device used to determine the magnitude of the measurand.</li>
          <li><strong>Standard:</strong> The accepted reference unit. The seven SI base units are <strong>metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol),</strong> and <strong>candela (cd)</strong>.</li>
        </ul>
      `
    },
    {
      heading: '2. Significance, Methods & Requirements',
      icon: '&#127919;',
      html: `
        <h4>Significance of Engineering Measurement</h4>
        <ol>
          <li><strong>Design Data:</strong> Experimental verification yields empirical stress, flow, and thermal properties for safe engineering design.</li>
          <li><strong>Quality Control &amp; Interchangeability:</strong> Dimensional tolerances guarantee mass-produced components fit interchangeably.</li>
          <li><strong>Process Monitoring:</strong> Tracks critical variables such as boiler steam pressure and vessel temperatures.</li>
          <li><strong>Automatic Control:</strong> A quantity that cannot be measured cannot be controlled—sensors close every feedback loop.</li>
          <li><strong>Safety &amp; Fault Diagnosis:</strong> Early detection of overspeed, vibration, or overpressure prevents equipment failure.</li>
          <li><strong>Research &amp; Validation of Theory:</strong> Tests analytical models against real physical prototypes.</li>
          <li><strong>Cost &amp; Energy Accounting:</strong> Meters fuel, steam, water, and electrical consumption accurately.</li>
        </ol>
        <p><strong>Methods of Measurement:</strong> (a) <em>Direct method</em> (comparing directly with a scale, e.g. rule for length); (b) <em>Indirect method</em> (computing from related measurements, e.g. shaft power <em>P = 2&pi;NT/60</em> from speed <em>N</em> and torque <em>T</em>).</p>
        <p><strong>Requirements of a Good Measurement:</strong> (1) Known accurate standard, (2) calibrated instrument, (3) suitable measurement method, (4) controlled environment, and (5) skilled observer.</p>
      `
    },
    {
      heading: '3. Classification of Instruments & Convention Note',
      icon: '&#128202;',
      html: `
        <div class="table-wrap">
          <table>
            <tr><th>Classification Basis</th><th>Types &amp; Examples</th></tr>
            <tr><td><strong>1. Energy Source</strong></td><td><strong>Active (Self-generating):</strong> thermocouple, Bourdon gauge<br><strong>Passive (Externally powered):</strong> strain gauge, capacitance probe</td></tr>
            <tr><td><strong>2. Output Method</strong></td><td><strong>Deflection type:</strong> spring balance<br><strong>Null type:</strong> beam balance, potentiometer</td></tr>
            <tr><td><strong>3. Signal Form</strong></td><td><strong>Analog:</strong> dial pressure gauge<br><strong>Digital:</strong> digital tachometer</td></tr>
            <tr><td><strong>4. Function</strong></td><td><strong>Indicating</strong> (panel dial), <strong>Recording</strong> (strip chart), <strong>Integrating</strong> (energy meter), <strong>Controlling</strong> (thermostat)</td></tr>
            <tr><td><strong>5. Contact</strong></td><td><strong>Contacting:</strong> liquid thermometer<br><strong>Non-contacting:</strong> optical pyrometer</td></tr>
            <tr><td><strong>6. Nature</strong></td><td><strong>Absolute:</strong> tangent galvanometer (uses physical constants)<br><strong>Secondary:</strong> calibrated voltmeter</td></tr>
          </table>
        </div>
        <h4>Key Comparisons</h4>
        <ul>
          <li><strong>Active vs. Passive:</strong> Passive instruments use auxiliary power, delivering high sensitivity and remote readout at higher cost; active instruments draw energy from the measured medium, remaining simple and cheap but potentially loading the system.</li>
          <li><strong>Null vs. Deflection:</strong> Null-type instruments balance the input against a known reference, giving high accuracy with almost zero loading, though slower; deflection instruments respond rapidly to dynamic signals but are slightly less accurate.</li>
        </ul>
        <div class="examiner-box">
          <strong>Textbook Convention Note:</strong> Textbooks differ on "active" vs. "passive". This portal follows <strong>active = self-generating</strong> (energy taken from the measurand); note that some textbooks (such as Alan S. Morris) invert the terminology.
        </div>
      `
    },
    {
      heading: '4. Errors, Practical Examples & Conclusion',
      icon: '&#9888;',
      html: `
        <h4>Major Categories of Measurement Errors</h4>
        <ul>
          <li><strong>Gross Errors:</strong> Human blunders in reading scales, computing values, or recording data.</li>
          <li><strong>Systematic Errors:</strong> Consistent, repeatable biases arising from instrument defects, environmental changes, or observational parallax.</li>
          <li><strong>Random Errors:</strong> Unpredictable scatter remaining after known systematic biases are removed.</li>
        </ul>
        <p><strong>Examples in Mechanical Practice:</strong> Diameter of a machined shaft, steam pressure in a boiler, braking torque of an IC engine, furnace temperature, and rotational speed of a steam turbine.</p>
        <p><strong>Conclusion:</strong> Measurement converts physical machine behaviour into reliable numbers upon which engineering design, automatic control, safety, and product quality depend.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Measurand:</strong> Unknown quantity compared against accepted SI standard.',
      '<strong>6 Bases (E-O-S-F-C-N):</strong> Energy, Output, Signal, Function, Contact, Nature.',
      '<strong>Active vs. Passive:</strong> Self-generating (Bourdon/thermocouple) vs. External power (strain gauge/potentiometer).',
      '<strong>Null vs. Deflection:</strong> Higher accuracy/no loading (beam balance) vs. fast dynamic response (spring scale).'
    ],
    equations: 'Methods: Direct (scale) | Indirect (P = 2&pi;NT / 60) &bull; Errors: Gross, Systematic, Random',
    bullets: [
      '7 Significances: Design data, QC, monitoring, automatic control, safety, research validation, energy accounting.',
      '5 Good Measurement Needs: Known standard, calibrated instrument, suitable method, controlled environment, skilled observer.'
    ]
  },
  memory: {
    mnemonic: 'E-O-S-F-C-N',
    expansion: [
      'E — Energy source: Active (self-generating) vs. Passive (auxiliary power)',
      'O — Output method: Deflection vs. Null',
      'S — Signal form: Analog vs. Digital',
      'F — Function: Indicating, Recording, Integrating, Controlling',
      'C — Contact: Contacting vs. Non-contacting',
      'N — Nature: Absolute vs. Secondary'
    ],
    story: 'To classify any sensor in seconds, imagine checking a student badge: Energy -> Output -> Signal -> Function -> Contact -> Nature!',
    flow: 'Measurand -> Standard Comparison -> Instrument (E-O-S-F-C-N) -> Validated Number',
    revise30s: [
      'Direct = compare with scale directly; Indirect = compute from measured components.',
      'Null gives high accuracy & zero loading; Deflection is fast.',
      'Check gross, systematic, and random errors.'
    ]
  },
  flashcards: [
    { front: 'List the 6 classification bases in "E-O-S-F-C-N".', back: 'Energy source, Output method, Signal form, Function, Contact, and Nature.' },
    { front: 'Why are null instruments more accurate than deflection instruments?', back: 'At balance there is practically zero energy draw (loading) from the measured medium, reducing loading error, though response is slower.' },
    { front: 'Name the 7 SI base units.', back: 'Metre (m), kilogram (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd).' }
  ],
  quiz: [
    {
      q: 'Which of the following is an active (self-generating) instrument under the standard self-generating convention?',
      options: ['Strain gauge bridge', 'Bourdon tube pressure gauge', 'LVDT sensor', 'Resistance temperature detector (RTD)'],
      answer: 1,
      explain: 'A Bourdon tube pressure gauge uses energy directly from the pressurized fluid with no external electrical power supply.'
    },
    {
      q: 'Which error category covers human mistakes such as misreading a scale?',
      options: ['Random error', 'Gross error', 'Hysteresis error', 'Zero drift'],
      answer: 1,
      explain: 'Gross errors originate from human mistakes during reading, recording, or calculation.'
    },
    {
      q: 'Which measurement type offers minimal loading and higher accuracy but responds more slowly?',
      options: ['Deflection instrument', 'Null instrument', 'Non-contacting analog meter', 'Integrating counter'],
      answer: 1,
      explain: 'Null instruments balance the unknown input against a known reference so net loading approaches zero.'
    }
  ],
  selfTest: [
    { q: 'Define measurement, measurand, and standard.', a: 'Measurement compares an unknown quantity (measurand) with an accepted predefined reference of the same kind (standard).' },
    { q: 'Compare Active vs. Passive and Null vs. Deflection instruments.', a: 'Active draws energy from the medium (simple, may load system); Passive uses auxiliary power (sensitive, remote output). Null balances to zero (high accuracy, slow); Deflection responds fast to dynamic inputs.' },
    { q: 'List five engineering examples where measurement is essential.', a: 'Shaft diameter, boiler steam pressure, engine braking torque, furnace temperature, and turbine rotational speed.' }
  ],
  commonMistakes: [
    'Omitting the textbook convention note on active vs. passive instruments.',
    'Confusing systematic error (repeatable bias) with random error (unpredictable scatter).',
    'Leaving out the auxiliary battery/meter on the passive float-potentiometer diagram.'
  ]
});
