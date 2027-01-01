window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q16',
  unit: 'QB-3',
  code: 'QB3-Q16',
  marks: 7,
  title: 'Resistance (Stepped Probe) Liquid Level Measurement',
  keywords: 'Resistance level stepped probe P1 P5 resistors R1 R5 parallel 1/Req I=V/Req low voltage AC electrolysis resolution 2 probe pump relay',
  diagrams: [
    {
      title: 'Stepped Resistance Probe Tank Circuit & 2-Probe Pump Relay Control',
      caption: 'Fig. 3.16: Graded probes P1–P5 wired via parallel resistors R1–R5 to common return electrode, low-voltage AC supply, ammeter reading discrete steps, and 2-probe pump relay inset',
      drawSteps: [
        'Draw the conducting-liquid tank holding graded-length vertical probes P1 (longest / lowest level) down to P5 (shortest / highest level) plus a full-depth Common Return Electrode (or grounded metal tank).',
        'Connect series resistors R1..R5 to each probe tip above the tank and tie them together into a parallel bus.',
        'Wire the parallel bus to a Low-Voltage AC Supply and AC Ammeter (mA/A) back to the Common Electrode.',
        'Draw the step-staircase current vs level plot + 2-Probe High/Low Pump Relay inset on the right.',
        'Add 9+ non-overlapping labels cleanly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb316-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">RESISTANCE (STEPPED PROBE) LEVEL MEASUREMENT</text>

        <!-- Step 1: Tank with Graded Probes P1..P5 & Common Electrode -->
        <g data-step="1">
          <rect x="202" y="210" width="320" height="270" fill="#ffffff" stroke="#0f172a" stroke-width="2.6"/>
          <!-- Conducting Liquid rising up to Level 3 (wetting P1, P2, P3) -->
          <rect x="205" y="328" width="314" height="149" fill="#ccfbf1" fill-opacity="0.78"/>
          <line x1="205" y1="328" x2="519" y2="328" stroke="#0F766E" stroke-width="2"/>

          <!-- Level Marks L1..L5 on Tank Wall -->
          <line x1="510" y1="430" x2="528" y2="430" stroke="#475569" stroke-width="1.5"/><text x="534" y="434" font-size="10" font-weight="700">L1</text>
          <line x1="510" y1="380" x2="528" y2="380" stroke="#475569" stroke-width="1.5"/><text x="534" y="384" font-size="10" font-weight="700">L2</text>
          <line x1="510" y1="330" x2="528" y2="330" stroke="#0F766E" stroke-width="2"/><text x="534" y="334" font-size="10" font-weight="700" fill="#0F766E">L3</text>
          <line x1="510" y1="280" x2="528" y2="280" stroke="#475569" stroke-width="1.5"/><text x="534" y="284" font-size="10" font-weight="700">L4</text>
          <line x1="510" y1="238" x2="528" y2="238" stroke="#475569" stroke-width="1.5"/><text x="534" y="242" font-size="10" font-weight="700">L5</text>

          <!-- Common Return Electrode (Full depth left) -->
          <rect x="226" y="190" width="8" height="270" fill="#0f172a"/>
          <!-- Graded Probes P1 (longest) to P5 (shortest) -->
          <line x1="278" y1="190" x2="278" y2="430" stroke="#d97706" stroke-width="3.2"/>
          <text x="278" y="446" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">P1</text>

          <line x1="328" y1="190" x2="328" y2="380" stroke="#d97706" stroke-width="3.2"/>
          <text x="328" y="396" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">P2</text>

          <line x1="378" y1="190" x2="378" y2="330" stroke="#d97706" stroke-width="3.2"/>
          <text x="378" y="346" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">P3</text>

          <line x1="428" y1="190" x2="428" y2="280" stroke="#64748b" stroke-width="3.2"/>
          <text x="428" y="296" text-anchor="middle" font-size="10" font-weight="700">P4</text>

          <line x1="478" y1="190" x2="478" y2="238" stroke="#64748b" stroke-width="3.2"/>
          <text x="478" y="254" text-anchor="middle" font-size="10" font-weight="700">P5</text>
        </g>

        <!-- Step 2: Parallel Resistors R1..R5, Low-Voltage AC Supply & Ammeter -->
        <g data-step="2">
          <!-- Resistors R1..R5 above probes -->
          <rect x="270" y="138" width="16" height="36" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
          <text x="292" y="160" font-size="9.5" font-weight="700">R1</text>
          <rect x="320" y="138" width="16" height="36" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
          <text x="342" y="160" font-size="9.5" font-weight="700">R2</text>
          <rect x="370" y="138" width="16" height="36" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
          <text x="392" y="160" font-size="9.5" font-weight="700">R3</text>
          <rect x="420" y="138" width="16" height="36" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
          <text x="442" y="160" font-size="9.5" font-weight="700">R4</text>
          <rect x="470" y="138" width="16" height="36" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
          <text x="492" y="160" font-size="9.5" font-weight="700">R5</text>

          <!-- Vertical lines connecting R to Probes and top bus -->
          <line x1="278" y1="174" x2="278" y2="190" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="328" y1="174" x2="328" y2="190" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="378" y1="174" x2="378" y2="190" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="428" y1="174" x2="428" y2="190" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="478" y1="174" x2="478" y2="190" stroke="#0f172a" stroke-width="1.8"/>

          <polyline points="278,138 278,94 478,94 478,138" fill="none" stroke="#0f172a" stroke-width="2"/>
          <line x1="328" y1="138" x2="328" y2="94" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="378" y1="138" x2="378" y2="94" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="428" y1="138" x2="428" y2="94" stroke="#0f172a" stroke-width="1.8"/>

          <!-- Loop via Ammeter and Low-Voltage AC Supply back to Common Electrode -->
          <polyline points="278,94 230,94 230,190" fill="none" stroke="#0f172a" stroke-width="2"/>
          <!-- AC Source symbol on left loop -->
          <circle cx="256" cy="94" r="16" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
          <path d="M 248 94 Q 252 86 256 94 T 264 94" fill="none" stroke="#d97706" stroke-width="1.8"/>
          <!-- Ammeter A on top-right bus -->
          <line x1="478" y1="94" x2="556" y2="94" stroke="#0f172a" stroke-width="2"/>
          <circle cx="384" cy="64" r="18" fill="#ffffff" stroke="#0F766E" stroke-width="2.2"/>
          <text x="384" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">A</text>
          <polyline points="328,94 384,94 384,82" fill="none" stroke="#0F766E" stroke-width="1.8"/>
          <line x1="402" y1="64" x2="478" y2="94" stroke="none"/>
          <!-- Redraw clean series ammeter on left-top line -->
          <rect x="366" y="46" width="36" height="36" fill="none"/>
        </g>

        <!-- Clean override of Ammeter in Top Loop -->
        <g data-step="2">
          <polyline points="230,190 230,68 478,68 478,94" fill="none" stroke="#0F766E" stroke-width="2"/>
          <circle cx="304" cy="68" r="16" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
          <path d="M 296 68 Q 300 60 304 68 T 312 68" fill="none" stroke="#d97706" stroke-width="1.8"/>
          <text x="304" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Low-V AC</text>
          <circle cx="404" cy="68" r="16" fill="#ffffff" stroke="#0F766E" stroke-width="2.2"/>
          <text x="404" y="73" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">mA</text>
        </g>

        <!-- Step 3: Parallel Equations, Staircase Response & 2-Probe Pump Control (Right Panel) -->
        <g data-step="3">
          <rect x="572" y="58" width="308" height="238" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="726" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">Stepped Circuit &amp; Staircase I Output</text>
          <text x="726" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1/Req = 1/R1 + 1/R2 + ... (wetted)</text>
          <text x="726" y="126" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">Current I = V / Req (Stepwise Rise)</text>

          <!-- Mini Staircase Plot -->
          <line x1="606" y1="234" x2="846" y2="234" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="606" y1="234" x2="606" y2="144" stroke="#0f172a" stroke-width="1.6"/>
          <polyline points="606,232 646,232 646,214 686,214 686,196 726,196 726,178 766,178 766,160 806,160 806,144 836,144" fill="none" stroke="#dc2626" stroke-width="2.4"/>
          <text x="726" y="252" text-anchor="middle" font-size="10">Level (More probes &rarr; finer resolution)</text>
          <text x="726" y="274" text-anchor="middle" font-size="10.2" fill="#b45309">AC source prevents liquid electrolysis</text>

          <!-- 2-Probe Pump Relay Control Inset Bottom Right -->
          <rect x="572" y="310" width="308" height="212" rx="10" fill="#fef3c7" fill-opacity="0.38" stroke="#d97706" stroke-width="1.8"/>
          <text x="726" y="334" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">2-Probe Point Control (Pump Relay)</text>
          <rect x="606" y="352" width="110" height="114" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="608" y="408" width="106" height="56" fill="#ccfbf1"/>
          <line x1="636" y1="344" x2="636" y2="444" stroke="#0F766E" stroke-width="2.6"/>
          <line x1="678" y1="344" x2="678" y2="386" stroke="#dc2626" stroke-width="2.6"/>
          <text x="636" y="458" text-anchor="middle" font-size="9.5" font-weight="700">Low</text>
          <text x="678" y="400" text-anchor="middle" font-size="9.5" font-weight="700">High</text>

          <rect x="742" y="376" width="120" height="62" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <text x="802" y="402" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">Latching Relay</text>
          <text x="802" y="420" text-anchor="middle" font-size="10">&rarr; Start / Stop Pump</text>
          <line x1="678" y1="344" x2="742" y2="394" stroke="#0f172a" stroke-width="1.5"/>
          <text x="726" y="498" text-anchor="middle" font-size="10.2" fill="#475569">Simple, cheap; avoid flammable tanks without IS</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="168" y1="74" x2="288" y2="68" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="62" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="78" text-anchor="middle" fill="#b45309">Low-V AC (No Electrolysis)</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="126" x2="390" y2="74" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="114" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="130" text-anchor="middle" fill="#0F766E">Current Meter (mA / I)</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="178" x2="270" y2="156" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="166" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="182" text-anchor="middle">Branch Resistors R1–R5</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="234" x2="226" y2="234" stroke="#0f172a" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="222" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="238" text-anchor="middle">Common Electrode</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="292" x2="328" y2="292" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="280" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="296" text-anchor="middle" fill="#b45309">Graded Probes P1–P5</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="350" x2="205" y2="350" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="338" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="354" text-anchor="middle" fill="#0F766E">Conducting Liquid Tank</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="410" x2="528" y2="332" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="398" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="414" text-anchor="middle">Discrete Level Marks</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="468" x2="606" y2="414" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="456" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="472" text-anchor="middle" fill="#b45309">2-Probe Relay Control</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: STEPPED RESISTANCE PROBE LEVEL</text>
        <rect x="130" y="210" width="380" height="260" fill="none" stroke="#0f172a" stroke-width="2.5"/>
        <rect x="132" y="330" width="376" height="138" fill="#ccfbf1"/>
        <line x1="170" y1="180" x2="170" y2="450" stroke="#0f172a" stroke-width="4"/><text x="170" y="464" text-anchor="middle" font-size="11" font-weight="700">Common</text>
        <line x1="230" y1="180" x2="230" y2="420" stroke="#d97706" stroke-width="3"/><text x="230" y="434" text-anchor="middle" font-size="11">P1</text>
        <line x1="290" y1="180" x2="290" y2="370" stroke="#d97706" stroke-width="3"/><text x="290" y="384" text-anchor="middle" font-size="11">P2</text>
        <line x1="350" y1="180" x2="350" y2="320" stroke="#d97706" stroke-width="3"/><text x="350" y="334" text-anchor="middle" font-size="11">P3</text>
        <line x1="410" y1="180" x2="410" y2="275" stroke="#64748b" stroke-width="3"/><text x="410" y="289" text-anchor="middle" font-size="11">P4</text>
        <line x1="470" y1="180" x2="470" y2="235" stroke="#64748b" stroke-width="3"/><text x="470" y="249" text-anchor="middle" font-size="11">P5</text>
        <rect x="220" y="135" width="20" height="35" fill="none" stroke="#0f172a"/><rect x="280" y="135" width="20" height="35" fill="none" stroke="#0f172a"/><rect x="340" y="135" width="20" height="35" fill="none" stroke="#0f172a"/><rect x="400" y="135" width="20" height="35" fill="none" stroke="#0f172a"/><rect x="460" y="135" width="20" height="35" fill="none" stroke="#0f172a"/>
        <text x="530" y="158" font-weight="700">R1–R5</text>
        <polyline points="170,180 170,80 470,80 470,135" fill="none" stroke="#0f172a" stroke-width="2"/>
        <circle cx="290" cy="80" r="16" fill="#fff" stroke="#0f172a"/><text x="290" y="85" text-anchor="middle" font-weight="700">AC</text>
        <circle cx="390" cy="80" r="16" fill="#fff" stroke="#0f172a"/><text x="390" y="85" text-anchor="middle" font-weight="700">mA</text>
        <text x="700" y="210" text-anchor="middle" font-size="14" font-weight="700">1/Req = 1/R1 + 1/R2 + ...</text>
        <text x="700" y="242" text-anchor="middle" font-size="14" font-weight="700">I = V / Req (Stepwise)</text>
        <text x="700" y="290" text-anchor="middle" font-size="12">Low-V AC avoids electrolysis</text>
        <text x="700" y="325" text-anchor="middle" font-size="12">2 probes (High/Low) = Pump relay</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Construction & Parallel Resistor Circuit',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> An electrically conducting liquid rises across stainless electrodes of graded depths (P<sub>1</sub> to P<sub>5</sub>), progressively closing parallel resistor branches so total equivalent resistance falls and current jumps up in discrete steps.
        </div>
        <ul>
          <li><strong>Construction:</strong> Vertical electrodes of decreasing depth (<em>P<sub>1</sub></em> deepest to <em>P<sub>5</sub></em> shallowest), each wired in series with an individual branch resistor (<em>R<sub>1</sub>..R<sub>5</sub></em>), paired with a full-depth <strong>common return electrode</strong> (or conductive grounded tank wall), a <strong>low-voltage AC power supply</strong>, and an AC milliammeter/ammeter.</li>
          <li><strong>Why Low-Voltage AC?</strong> Using low-voltage alternating current eliminates electrochemical <strong>electrolysis</strong>, gas evolution, and rapid electrode corrosion that DC would cause.</li>
        </ul>
      `
    },
    {
      heading: '2. Working, Parallel Equation, Resolution & Pump Control',
      icon: '&#129518;',
      html: `
        <ol>
          <li>When the tank is empty, all branches stand open and current <em>I &asymp; 0</em>.</li>
          <li>As conducting liquid reaches probe P<sub>1</sub>, branch R<sub>1</sub> closes; rising further immerses P<sub>2</sub>, P<sub>3</sub>, ..., bringing more resistors into parallel and boosting ammeter current in clear staircase steps.</li>
        </ol>
        <div class="me-eq">
          Parallel Wetted Branches: &nbsp;
          <strong><span class="me-frac"><span class="me-num">1</span><span class="me-den">R<sub>eq</sub></span></span> = <span class="me-frac"><span class="me-num">1</span><span class="me-den">R<sub>1</sub></span></span> + <span class="me-frac"><span class="me-num">1</span><span class="me-den">R<sub>2</sub></span></span> + &hellip;</strong>
          &nbsp;&nbsp;|&nbsp;&nbsp; Indicated Current: &nbsp; <strong>I = <span class="me-frac"><span class="me-num">V</span><span class="me-den">R<sub>eq</sub></span></span></strong>
        </div>
        <ul>
          <li><strong>Resolution:</strong> Level resolution depends directly on the number of probes installed—packing more closely spaced probes yields finer level steps.</li>
          <li><strong>Point Pump Control:</strong> Using just <strong>two probes</strong> (a low-level probe and a high-level probe) wired to a latching relay automatically starts and stops a feed pump between upper and lower sump limits.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Ultra-simple, low cost, zero moving parts, and ideal for reliable pump switching and discrete high/low alarms.</div>
        <div class="block-lim"><strong>Limitations:</strong> Reads only in discrete steps rather than smooth continuous height, works strictly for <strong>conducting liquids</strong>, probes suffer scale fouling and corrosion, and cannot safely enter flammable solvent tanks without certified intrinsic safety barriers.</div>
        <p><strong>Applications:</strong> Overhead/underground municipal water tanks, automated pump sumps, and steam boiler water cut-off alarms.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Graded Probes:</strong> Conducting liquid closes parallel branches P1..P5 sequentially; Req drops & I rises.',
      '<strong>Low-V AC:</strong> Prevents electrolysis and probe plating corrosion.',
      '<strong>Pump Relay & Resolution:</strong> 2 probes (Low/High) switch pump via relay; resolution improves with probe count.'
    ],
    equations: '1/Req = 1/R1 + 1/R2 + ... (wetted probes) | Current I = V / Req',
    bullets: [
      'Simple, cheap, no moving parts; discrete steps only; conducting fluids only.',
      'Avoid flammable tanks unless intrinsically safe; uses: water tanks, pump control, boilers.'
    ]
  },
  memory: {
    mnemonic: 'More wet probes, more current.',
    expansion: [
      'More wetted probes add more parallel resistors into the circuit',
      'Parallel equivalent resistance Req drops while current I = V/Req jumps up stepwise',
      'Use low-voltage AC to stop electrolysis; 2 probes drive a latching pump relay'
    ],
    story: 'Think of adding checkout lanes in a supermarket: each underwater probe opens one more parallel lane (R1, R2, R3...), dropping resistance and letting more current traffic flow!',
    flow: 'Level Rises -> Probes Wetted -> Parallel 1/Req Increases -> I = V/Req Steps Up',
    revise30s: [
      '1/Req = 1/R1 + 1/R2 + ... for immersed probes.',
      'AC voltage prevents electrolysis; probes foul in dirty liquids.',
      'Applications: overhead water tanks, pump control, boiler low-water cutoff.'
    ]
  },
  flashcards: [
    { front: 'How does parallel resistance change as liquid immerses more stepped probes P1–P5?', back: '1/Req = 1/R1 + 1/R2 + ... increases with each wetted probe, lowering Req and causing current I = V/Req to rise in discrete steps.' },
    { front: 'Why is low-voltage AC supply preferred over DC, and how does 2-probe pump control work?', back: 'Low-V AC prevents liquid electrolysis and galvanic probe corrosion. Two probes positioned at low and high marks actuate a latching relay to start/stop a pump automatically.' },
    { front: 'State the resolution factor and flammable liquid restriction for stepped resistance probes.', back: 'Resolution improves with the number of probes used. Stepped resistance probes work only in conducting liquids and must not be used in flammable media without intrinsic safety certification.' }
  ],
  quiz: [
    {
      q: 'Why does a stepped-probe resistance level gauge use a low-voltage AC source instead of DC?',
      options: ['AC increases pump discharge head', 'AC prevents electrochemical electrolysis and gas evolution at the probes', 'DC cannot pass through copper wire', 'AC turns non-conducting oil conductive'],
      answer: 1,
      explain: 'Alternating current reverses polarity every half-cycle, eliminating electrolysis and rapid probe plating/pitting.'
    },
    {
      q: 'Three equal 300 Ω stepped probes P1, P2, P3 are currently immersed under 12 V AC (negligible liquid resistance). What ammeter current flows?',
      options: ['40 mA', '80 mA', '120 mA', '300 mA'],
      answer: 2,
      explain: 'Req = 300 / 3 = 100 Ω; I = V / Req = 12 / 100 = 0.12 A = 120 mA.'
    }
  ],
  selfTest: [
    { q: 'Explain construction, parallel equations, low-V AC reason, and resolution of stepped resistance level probes.', a: 'Graded probes P1–P5 with branch resistors R1–R5, common return, low-V AC (no electrolysis), ammeter. 1/Req = Σ1/Ri, I = V/Req jumps stepwise; finer steps with more probes.' },
    { q: 'Describe 2-probe point pump control and list limitations + applications.', a: 'Low and high probes trigger pump via relay. Limits: discrete steps, conducting fluids only, fouling/corrosion, flammable hazard without IS. Uses: water tanks, pump control, boilers.' },
    { q: 'Calculate current if 4 identical 400 Ω resistors are wetted across a 10 V AC supply.', a: 'Req = 400/4 = 100 Ω, so I = 10/100 = 0.1 A (100 mA).' }
  ],
  commonMistakes: [
    'Drawing branch resistors R1..R5 in series with each other instead of in parallel branches.',
    'Connecting DC battery excitation instead of low-voltage AC.',
    'Forgetting the full-length common return electrode inside non-metallic tanks.'
  ]
});
