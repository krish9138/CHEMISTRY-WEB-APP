window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB2-Q3',
  unit: 'QB-2',
  code: 'QB2-Q3',
  marks: 8,
  title: 'Strain Gauge Load Cell (Axial & Circumferential Bridge)',
  keywords: 'steel cylinder R1 R3 axial R2 R4 circumferential Poisson nu 2(1+nu) 2.6x bending cancel load button cantilever S-beam shear web zero span balance',
  diagrams: [
    {
      title: 'Column Strain Gauge Load Cell & Four-Gauge Bridge',
      caption: 'Fig. 2.3: Short alloy-steel cylinder inside protective housing with load button, axial gauges (R1, R3), circumferential gauges (R2, R4), and full-bridge wiring giving 2(1+ν) gain',
      drawSteps: [
        'Draw the sturdy outer protective housing, base plate, spherical load button, and compressive load F arrow.',
        'Draw the central elastic steel cylinder column compressed axially (ε) and expanding laterally (+νε).',
        'Bond two axial gauges (R1, R3) vertically and two circumferential gauges (R2, R4) horizontally on the column.',
        'Wire R1, R3 in opposite arms and R2, R4 in opposite arms of a full Wheatstone bridge (Vs, output dVo).',
        'Label all 11 components and show the gain factor 2(1+ν) ≈ 2.6.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb203-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb203-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">STRAIN GAUGE LOAD CELL (AXIAL &amp; POISSON CIRCUMFERENTIAL BRIDGE)</text>
        <line x1="466" y1="48" x2="466" y2="532" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6,4"/>

        <!-- Left: Column Load Cell Cutaway -->
        <text x="233" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">(a) Column Load Cell Construction</text>
        <g data-step="1">
          <!-- Load F arrow & Spherical Load Button -->
          <line x1="233" y1="68" x2="233" y2="112" stroke="#0F766E" stroke-width="3.6" marker-end="url(#qb203-arr)"/>
          <path d="M 205 130 A 28 20 0 0 1 261 130 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="195" y="130" width="76" height="24" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <!-- Outer Protective Housing & Base -->
          <path d="M 116 154 L 195 154 L 195 170 L 136 170 L 136 418 L 330 418 L 330 170 L 271 170 L 271 154 L 350 154 L 350 438 L 116 438 Z" fill="url(#qb203-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="94" y="438" width="278" height="28" rx="4" fill="#475569" stroke="#0f172a" stroke-width="2"/>
        </g>

        <g data-step="2">
          <!-- Elastic Steel Cylinder Column -->
          <rect x="186" y="154" width="94" height="264" fill="#f0fdfa" stroke="#0f172a" stroke-width="2.4"/>
          <!-- Lateral expansion arrows (+nu*epsilon) -->
          <line x1="184" y1="360" x2="156" y2="360" stroke="#0284C7" stroke-width="2" marker-end="url(#qb203-arr)"/>
          <line x1="282" y1="360" x2="310" y2="360" stroke="#0284C7" stroke-width="2" marker-end="url(#qb203-arr)"/>
        </g>

        <g data-step="3">
          <!-- Axial Gauges R1 (front/left), R3 (back/right) -->
          <rect x="198" y="218" width="16" height="58" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="206" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">R1</text>
          <rect x="252" y="218" width="16" height="58" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="260" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">R3</text>
          <!-- Circumferential Gauges R2, R4 -->
          <rect x="194" y="302" width="78" height="16" rx="3" fill="#e0f2fe" stroke="#0284C7" stroke-width="2"/>
          <text x="233" y="314" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">R2 (Hoop)</text>
          <rect x="194" y="328" width="78" height="16" rx="3" fill="#e0f2fe" stroke="#0284C7" stroke-width="2"/>
          <text x="233" y="340" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">R4 (Hoop)</text>
        </g>

        <!-- Right: Bridge Schematic -->
        <text x="684" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">(b) Four-Gauge Wheatstone Bridge</text>
        <g data-step="4">
          <line x1="684" y1="138" x2="554" y2="268" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="684" y1="138" x2="814" y2="268" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="554" y1="268" x2="684" y2="398" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="814" y1="268" x2="684" y2="398" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Opposite Arms: R1, R3 axial (-dR); R2, R4 hoop (+nu*dR) -->
          <rect x="596" y="184" width="54" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2" transform="rotate(-45 623 198)"/>
          <text x="562" y="180" font-size="11.5" font-weight="700" fill="#b45309">R1 (&minus;dR)</text>
          <rect x="720" y="184" width="54" height="28" rx="5" fill="#e0f2fe" stroke="#0284C7" stroke-width="2" transform="rotate(45 747 198)"/>
          <text x="772" y="180" font-size="11.5" font-weight="700" fill="#075985">R2 (+&nu;dR)</text>
          <rect x="596" y="318" width="54" height="28" rx="5" fill="#e0f2fe" stroke="#0284C7" stroke-width="2" transform="rotate(45 623 332)"/>
          <text x="554" y="366" font-size="11.5" font-weight="700" fill="#075985">R4 (+&nu;dR)</text>
          <rect x="720" y="318" width="54" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2" transform="rotate(-45 747 332)"/>
          <text x="772" y="366" font-size="11.5" font-weight="700" fill="#b45309">R3 (&minus;dR)</text>

          <line x1="684" y1="138" x2="684" y2="104" stroke="#0f172a" stroke-width="2"/>
          <line x1="684" y1="398" x2="684" y2="434" stroke="#0f172a" stroke-width="2"/>
          <polyline points="684,104 868,104 868,434 684,434" fill="none" stroke="#0f172a" stroke-width="2"/>
          <circle cx="868" cy="268" r="22" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <text x="868" y="273" text-anchor="middle" font-size="12" font-weight="700">Vs</text>

          <line x1="554" y1="268" x2="656" y2="268" stroke="#0F766E" stroke-width="2.2"/>
          <line x1="712" y1="268" x2="814" y2="268" stroke="#0F766E" stroke-width="2.2"/>
          <circle cx="684" cy="268" r="26" fill="#ffffff" stroke="#0F766E" stroke-width="2.2"/>
          <text x="684" y="273" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">dVo</text>

          <text x="684" y="476" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">dVo = (1 + &nu;)·K·&epsilon;·Vs / 2 &nbsp;|&nbsp; Gain = 2(1+&nu;) &asymp; 2.6&times;</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="248" y="68" width="128" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="312" y="84" text-anchor="middle" fill="#0F766E">Compressive Load F</text>
          </g>
          <g class="svg-label-item">
            <line x1="260" y1="126" x2="342" y2="114" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="344" y="102" width="102" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="395" y="118" text-anchor="middle">Load Button</text>
          </g>
          <g class="svg-label-item">
            <line x1="116" y1="202" x2="90" y2="202" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="8" y="182" width="84" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="50" y="197" text-anchor="middle">Protective</text>
            <text x="50" y="211" text-anchor="middle">Housing</text>
          </g>
          <g class="svg-label-item">
            <line x1="196" y1="248" x2="102" y2="248" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="8" y="232" width="96" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="56" y="247" text-anchor="middle" fill="#b45309">Axial Gauges</text>
            <text x="56" y="261" text-anchor="middle" fill="#b45309">(R1, R3)</text>
          </g>
          <g class="svg-label-item">
            <line x1="192" y1="316" x2="102" y2="316" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="6" y="298" width="98" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="55" y="313" text-anchor="middle" fill="#075985">Hoop Gauges</text>
            <text x="55" y="327" text-anchor="middle" fill="#075985">(R2, R4)</text>
          </g>
          <g class="svg-label-item">
            <line x1="280" y1="202" x2="352" y2="202" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="354" y="184" width="102" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="405" y="199" text-anchor="middle">Alloy-Steel</text>
            <text x="405" y="213" text-anchor="middle">Cylinder</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="150" y="476" width="166" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="233" y="492" text-anchor="middle">Mounting Base</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="492" y="218" width="106" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="545" y="233" text-anchor="middle" fill="#0F766E">Output dVo</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="720" y="402" width="136" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="788" y="418" text-anchor="middle">Excitation (Vs)</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: STRAIN GAUGE LOAD CELL</text>
        <line x1="220" y1="65" x2="220" y2="115" stroke="#0F766E" stroke-width="3"/><text x="242" y="95" font-weight="700">Load F</text>
        <rect x="175" y="115" width="90" height="25" fill="#cbd5e1" stroke="#0f172a"/>
        <rect x="125" y="140" width="190" height="260" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="175" y="140" width="90" height="260" fill="#f0fdfa" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="184" y="200" width="14" height="50" fill="#fef3c7" stroke="#d97706"/><text x="148" y="230" font-size="11" font-weight="700">R1</text>
        <rect x="242" y="200" width="14" height="50" fill="#fef3c7" stroke="#d97706"/><text x="275" y="230" font-size="11" font-weight="700">R3</text>
        <rect x="182" y="285" width="76" height="14" fill="#e0f2fe" stroke="#0284C7"/><text x="132" y="297" font-size="11" font-weight="700">R2</text>
        <rect x="182" y="315" width="76" height="14" fill="#e0f2fe" stroke="#0284C7"/><text x="132" y="327" font-size="11" font-weight="700">R4</text>
        <polygon points="670,120 530,260 670,400 810,260" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="530" y1="260" x2="810" y2="260" stroke="#0F766E" stroke-width="2"/>
        <text x="580" y="175" font-weight="700">R1</text><text x="745" y="175" font-weight="700">R2</text>
        <text x="580" y="360" font-weight="700">R4</text><text x="745" y="360" font-weight="700">R3</text>
        <text x="670" y="254" text-anchor="middle" font-weight="700">dVo</text>
        <text x="670" y="458" text-anchor="middle" font-size="13" font-weight="700">dVo = 2(1+&nu;)(dR/R)(Vs/4) = (1+&nu;)K&epsilon;Vs/2</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle & Cylinder Construction',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Applied force creates elastic strain in a precision metallic column or beam; bonded electrical strain gauges convert that strain into a proportional resistance change read via a Wheatstone bridge.
        </div>
        <h4>Construction</h4>
        <ul>
          <li>A short elastic cylinder inside a protective housing topped with a spherical/hardened <strong>load button</strong>.</li>
          <li><strong>Four identical strain gauges</strong> bonded symmetrically: two vertical <strong>axial gauges (R<sub>1</sub>, R<sub>3</sub>)</strong> and two horizontal <strong>circumferential (hoop) gauges (R<sub>2</sub>, R<sub>4</sub>)</strong>.</li>
          <li>Wired in a full Wheatstone bridge with <strong>R<sub>1</sub> and R<sub>3</sub> placed in opposite arms</strong> and <strong>R<sub>2</sub> and R<sub>4</sub> in the remaining opposite arms</strong>.</li>
        </ul>
        <p><strong>Materials &amp; Other Element Shapes:</strong> Elastic elements use high-linearity, low-hysteresis <strong>alloy steel, stainless steel, or aluminium alloy</strong>. Beyond cylinders, load cells employ <em>cantilever beams, S-beams, shear webs,</em> and <em>proving rings</em>.</p>
      `
    },
    {
      heading: '2. Working & Output Derivation (2(1 + ν) Gain)',
      icon: '&#129518;',
      html: `
        <ol>
          <li>Compressive load <em>F</em> produces compressive axial strain <strong>&epsilon; = F / (A&middot;E)</strong> along the axis and lateral tensile Poisson strain <strong>+&nu;&middot;&epsilon;</strong> around the circumference.</li>
          <li>Axial gauges R<sub>1</sub>, R<sub>3</sub> shorten and lose resistance by <strong>&minus;dR</strong>; circumferential gauges R<sub>2</sub>, R<sub>4</sub> stretch and gain resistance by <strong>+&nu;&middot;dR</strong>.</li>
          <li>At zero load all resistances match (R<sub>1</sub> = R<sub>2</sub> = R<sub>3</sub> = R<sub>4</sub>), giving zero bridge output; zero and span potentiometers fine-tune calibration in the signal conditioner.</li>
        </ol>
        <div class="me-eq">
          dV<sub>o</sub> = <span class="me-frac"><span class="me-num">V<sub>s</sub></span><span class="me-den">4</span></span>
          (<span class="me-frac"><span class="me-num">dR</span><span class="me-den">R</span></span>)(1 + &nu; + 1 + &nu;)
          = <strong>2(1 + &nu;) (<span class="me-frac"><span class="me-num">dR</span><span class="me-den">R</span></span>) (<span class="me-frac"><span class="me-num">V<sub>s</sub></span><span class="me-den">4</span></span>)</strong><br>
          Since <span class="me-frac"><span class="me-num">dR</span><span class="me-den">R</span></span> = K&middot;&epsilon;: &nbsp;&nbsp;
          <strong>dV<sub>o</sub> = <span class="me-frac"><span class="me-num">(1 + &nu;)&middot;K&middot;&epsilon;&middot;V<sub>s</sub></span><span class="me-den">2</span></span></strong>
          &nbsp;&nbsp;(and F = A&middot;E&middot;&epsilon; &prop; dV<sub>o</sub>)
        </div>
        <h4>Three Major Benefits of Four Gauges</h4>
        <ul>
          <li><strong>Higher Sensitivity:</strong> Signal amplified by <strong>2(1 + &nu;)</strong>—roughly <strong>2.6&times;</strong> a single quarter-bridge gauge for steel (&nu; &asymp; 0.3).</li>
          <li><strong>Temperature Compensation:</strong> Ambient temperature alters all four gauges equally, keeping bridge ratio balanced automatically.</li>
          <li><strong>Bending Cancellation:</strong> Symmetrical opposite-side gauge pairs cancel eccentric bending strains.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> High accuracy and linearity, suitable for both static and dynamic loads, compact size, and easy digital display/PLC interfacing.</div>
        <div class="block-lim"><strong>Limitations:</strong> Requires stable electrical excitation and high-gain amplification, sensitive to moisture and adhesive creep over time, and can suffer permanent damage from severe overload.</div>
        <p><strong>Applications:</strong> Truck/rail weighbridges, universal material testing machines, crane scales, industrial hoppers, and precision electronic balances.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Cylinder Arrangement:</strong> R1, R3 axial (&minus;dR, opposite arms); R2, R4 circumferential (+&nu;dR, opposite arms).',
      '<strong>4-Gauge Gain:</strong> 2(1 + &nu;) &asymp; 2.6&times; (for steel &nu; &asymp; 0.3) + temp compensation + bending cancellation.',
      '<strong>Other Elements:</strong> Cantilever beam, S-beam, shear web, ring (alloy steel / SS / Al alloy).'
    ],
    equations: 'dVo = 2(1+ν)(dR/R)(Vs/4) = (1+ν)·K·ε·Vs / 2 | ε = F/(AE) ⇒ F ∝ dVo',
    bullets: [
      'No-load balance: R1 = R2 = R3 = R4 -> dVo = 0; zero/span adjusted in signal conditioner.',
      'Limits: needs stable excitation & amplifier, creep/moisture, overload risk.'
    ]
  },
  memory: {
    mnemonic: 'Two along, two around: gain 2(1 + ν).',
    expansion: [
      'Two along (R1, R3 axial) give 1 + 1 = 2',
      'Two around (R2, R4 hoop) add +ν + ν = 2ν via Poisson expansion',
      'Total multiplier = 2(1 + ν) ≈ 2.6× single gauge!'
    ],
    story: 'Press down on a marshmallow cylinder: two vertical stripes get squished (-dR) while two belly belts stretch outward (+νdR) — giving 2(1+ν) gain and zero temp drift!',
    flow: 'Load F -> Load Button -> Cylinder Strain ε = F/(AE) -> R1,R3 (-dR) & R2,R4 (+νdR) -> Bridge dVo = (1+ν)KεVs/2',
    revise30s: [
      'Steel ν ≈ 0.3 -> 2(1 + 0.3) = 2.6× single-gauge output.',
      'Temperature shifts all 4 equally -> cancels cleanly.',
      'Also cancels eccentric off-centre bending.'
    ]
  },
  flashcards: [
    { front: 'Derive the output boost factor 2(1 + ν) in a 4-gauge column load cell.', back: 'Axial gauges give -1 each (sum 2), circumferential gauges give +ν each (sum 2ν). Total relative output = (Vs/4)(dR/R)(1 + ν + 1 + ν) = 2(1 + ν)(dR/R)(Vs/4).' },
    { front: 'Why do all 4 gauges cancel uniform temperature drift?', back: 'Equal thermal expansion changes resistance of R1, R2, R3, and R4 equally, leaving bridge arm ratios unchanged.' },
    { front: 'Name four elastic shapes used for strain gauge load cells besides the cylinder.', back: 'Cantilever beam, S-beam, shear web, and proving ring.' }
  ],
  quiz: [
    {
      q: 'Under compressive load F on a steel column (ν = 0.3), the 4-gauge bridge yields roughly how much output compared to a single axial gauge?',
      options: ['1.3 times', '2.0 times', '2.6 times', '4.0 times'],
      answer: 2,
      explain: 'Sensitivity factor is 2(1 + ν) = 2(1 + 0.3) = 2.6 times one axial gauge.'
    },
    {
      q: 'How are the two axial gauges R1 and R3 connected inside the Wheatstone bridge?',
      options: ['In adjacent arms', 'In opposite arms', 'In series on one arm', 'Disconnected from bridge'],
      answer: 1,
      explain: 'Opposite arms carry like-sign changes (R1 & R3 axial; R2 & R4 circumferential) so signals add constructively.'
    }
  ],
  selfTest: [
    { q: 'State the three major advantages of using 4 gauges instead of 1 on a load cell column.', a: 'Output amplified 2(1+ν) ≈ 2.6×, automatic temperature compensation, and cancellation of bending loads.' },
    { q: 'Write both dVo formulas and show how force F relates to dVo.', a: 'dVo = 2(1+ν)(dR/R)(Vs/4) = (1+ν)KεVs/2; since ε = F/(AE), F is directly proportional to dVo.' },
    { q: 'List materials and alternative elastic shapes for strain gauge load cells.', a: 'Materials: alloy steel, stainless steel, aluminium alloy. Shapes: cantilever beam, S-beam, shear web, ring.' }
  ],
  commonMistakes: [
    'Writing 4× instead of 2(1+ν) ≈ 2.6× for the axial+Poisson cylinder load cell (4× only applies when all 4 gauges feel equal magnitude ε as in a bending diaphragm!).',
    'Putting axial gauges in adjacent arms instead of opposite arms.',
    'Forgetting the load button and outer protective housing.'
  ]
});
