window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q12',
  unit: 'QB-3',
  code: 'QB3-Q12',
  marks: 8,
  title: 'Displacer (Torque Tube) & Load Cell Level Measurement Systems',
  keywords: 'Displacer Archimedes apparent weight torque tube transmitter 19.6 N 0.005 m2 load cell h = m/(rho A) tare junction box flexible pipe couplings corrosive sticky',
  diagrams: [
    {
      title: 'Side-by-Side Comparison: Displacer Torque-Tube Level vs. Load-Cell Weighing Tank',
      caption: 'Fig. 3.12: (a) Side-chamber heavy Displacer driving a twistable Torque Tube & Transmitter; (b) Vessel supported on 3–4 Load Cells with flexible pipes, junction box & tare/level readout',
      drawSteps: [
        'Draw System (a) on left: Process tank connected to a side displacer chamber containing a heavy cylindrical displacer suspended from a lever arm and torque tube into a transmitter.',
        'Draw the free-body force arrows on the displacer: downward weight W vs upward buoyancy ρgAL (submerged length L) and net apparent pull F.',
        'Draw System (b) on right: Process vessel fitted with flexible pipe couplings standing on Load Cells wired into a summing Junction Box and Digital Level Indicator.',
        'Add the F = W − ρgAL, h = m/(ρA) equations, 19.6 N numerical example, and comparison box, plus 9+ crisp labels.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb312-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb312-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">DISPLACER (TORQUE TUBE) &amp; LOAD CELL LEVEL SYSTEMS</text>

        <!-- Step 1: Displacer Torque Tube System (Left Card x=176..524) -->
        <g data-step="1">
          <rect x="176" y="52" width="348" height="340" rx="10" fill="#f8fafc" stroke="#0F766E" stroke-width="1.8"/>
          <text x="350" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">(a) Displacer Level Transmitter (In-Tank / Side Chamber)</text>

          <!-- Main Tank & Connecting Nozzles to Side Displacer Cage -->
          <rect x="196" y="138" width="94" height="202" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <rect x="198" y="226" width="90" height="112" fill="#ccfbf1" fill-opacity="0.7"/>
          <rect x="290" y="156" width="30" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="290" y="310" width="30" height="16" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.8"/>

          <!-- Side Displacer Chamber Cage -->
          <rect x="320" y="138" width="76" height="202" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <rect x="322" y="226" width="72" height="112" fill="#ccfbf1" fill-opacity="0.7"/>

          <!-- Heavy Cylindrical Displacer (Submerged length L) -->
          <rect x="342" y="180" width="32" height="128" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
          <!-- Submerged length bracket L -->
          <line x1="382" y1="226" x2="382" y2="308" stroke="#0F766E" stroke-width="2" marker-start="url(#qb312-arr)" marker-end="url(#qb312-arr)"/>
          <text x="387" y="272" font-size="11" font-weight="700" fill="#0F766E">L</text>

          <!-- Force arrows W down vs Buoyancy Fb up -->
          <line x1="358" y1="308" x2="358" y2="336" stroke="#dc2626" stroke-width="2.2" marker-end="url(#qb312-arr)"/>
          <line x1="358" y1="226" x2="358" y2="196" stroke="#0284C7" stroke-width="2.2" marker-end="url(#qb312-arr)"/>

          <!-- Lever Arm + Hollow Torque Tube + Pneumatic/Electronic Transmitter -->
          <line x1="358" y1="180" x2="358" y2="112" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="358" y1="112" x2="438" y2="112" stroke="#0f172a" stroke-width="3.2"/>
          <rect x="424" y="102" width="34" height="20" rx="4" fill="#d97706" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="458" y="88" width="54" height="50" rx="6" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <text x="485" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Trans-</text>
          <text x="485" y="126" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">mitter</text>

          <text x="350" y="366" text-anchor="middle" font-size="11.2" font-weight="700">F = W &minus; &rho;&middot;g&middot;A&middot;L (Heavier than liquid; stays put)</text>
          <text x="350" y="382" text-anchor="middle" font-size="10.2" fill="#475569">Twists torque tube via Archimedes upward buoyancy</text>
        </g>

        <!-- Step 2: Load Cell Tank Weighing System (Right Card x=540..880) -->
        <g data-step="2">
          <rect x="540" y="52" width="340" height="340" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="710" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">(b) Load Cell Level System (Non-Contact)</text>

          <!-- Process Silo / Vessel with Flexible Pipe Bellows -->
          <path d="M 610 120 L 790 120 L 790 250 L 700 288 L 610 250 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <path d="M 613 184 L 787 184 L 787 248 L 700 284 L 613 248 Z" fill="#ccfbf1"/>
          <!-- Flexible Pipe Bellows Couplings at top/bottom -->
          <polyline points="562,138 574,132 586,144 598,132 610,138" fill="none" stroke="#d97706" stroke-width="2.8"/>
          <polyline points="790,138 802,132 814,144 826,132 838,138" fill="none" stroke="#d97706" stroke-width="2.8"/>
          <text x="700" y="108" text-anchor="middle" font-size="10.2" font-weight="700" fill="#b45309">Flexible Pipe Couplings (No False Load)</text>

          <!-- Support Legs resting on Strain-Gauge Load Cells + Floor Base -->
          <line x1="628" y1="258" x2="628" y2="294" stroke="#0f172a" stroke-width="5"/>
          <line x1="772" y1="258" x2="772" y2="294" stroke="#0f172a" stroke-width="5"/>
          <rect x="608" y="294" width="40" height="20" rx="3" fill="#d97706" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="752" y="294" width="40" height="20" rx="3" fill="#d97706" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="594" y="314" width="212" height="10" fill="url(#qb312-hatch)" stroke="#0f172a" stroke-width="1.6"/>

          <!-- Summing Junction Box + Digital Indicator -->
          <polyline points="628,314 628,348 666,348" fill="none" stroke="#0f172a" stroke-width="1.6"/>
          <polyline points="772,314 772,348 734,348" fill="none" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="666" y="336" width="68" height="24" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <text x="700" y="352" text-anchor="middle" font-size="10" font-weight="700">Jct Box</text>
          <line x1="734" y1="348" x2="788" y2="348" stroke="#0F766E" stroke-width="2" marker-end="url(#qb312-arr)"/>
          <rect x="790" y="334" width="76" height="28" rx="4" fill="#0F766E"/>
          <text x="828" y="352" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">Level h</text>

          <text x="710" y="378" text-anchor="middle" font-size="11.2" font-weight="700" fill="#115E59">m = Total &minus; Tare | h = m / (&rho;&middot;A)</text>
        </g>

        <!-- Step 3: Numerical Example & Summary Box (Bottom) -->
        <g data-step="3">
          <rect x="176" y="406" width="704" height="120" rx="10" fill="#fef3c7" fill-opacity="0.38" stroke="#d97706" stroke-width="1.8"/>
          <text x="528" y="430" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Comparison Notes &amp; Displacer Worked Numerical</text>
          <text x="196" y="454" font-size="11" font-weight="700" fill="#0F766E">&bull; Displacer Example: Area A = 0.005 m&sup2;, submerged L = 0.4 m in water (&rho;=1000):</text>
          <text x="210" y="472" font-size="11" font-weight="700" fill="#0f172a">Buoyancy Upthrust = &rho;gAL = 1000 &times; 9.81 &times; 0.005 &times; 0.4 = 19.6 N (Net weight loss)</text>
          <text x="196" y="494" font-size="10.8">&bull; Both systems depend on density &rho; | Displacer suits interface/HP; Load cell (3–4 cells) suits corrosive/sticky/silos</text>
          <text x="196" y="514" font-size="10.8" fill="#475569">&bull; Displacer is NOT a float: it sinks if unsupported and barely moves (force transducer)</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="158" y1="84" x2="458" y2="104" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="72" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="88" text-anchor="middle" fill="#b45309">Arm &amp; Torque Tube</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="138" x2="490" y2="124" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="126" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="142" text-anchor="middle" fill="#0F766E">Angle Transmitter</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="196" x2="320" y2="196" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="184" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="200" text-anchor="middle">Side Displacer Chamber</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="254" x2="342" y2="254" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="242" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="258" text-anchor="middle">Heavy Displacer Cylinder</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="314" x2="356" y2="322" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="302" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="318" text-anchor="middle" fill="#dc2626">Force Arrows (W vs Fb)</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="376" x2="606" y2="146" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="364" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="380" text-anchor="middle" fill="#b45309">Flexible Pipe Couplings</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="436" x2="608" y2="304" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="424" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="440" text-anchor="middle" fill="#0F766E">3–4 Tank Load Cells</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="494" x2="666" y2="352" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="482" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="86" y="498" text-anchor="middle">Junction Box &amp; Display</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: DISPLACER &amp; LOAD CELL LEVEL SYSTEMS</text>
        <rect x="65" y="130" width="90" height="210" fill="none" stroke="#0f172a" stroke-width="2"/>
        <rect x="190" y="130" width="80" height="210" fill="none" stroke="#0f172a" stroke-width="2"/>
        <rect x="215" y="170" width="30" height="130" fill="#64748b" stroke="#0f172a"/>
        <polyline points="230,170 230,100 320,100" fill="none" stroke="#0f172a" stroke-width="3"/>
        <rect x="320" y="80" width="80" height="44" fill="#fef3c7" stroke="#0f172a"/><text x="360" y="106" text-anchor="middle" font-size="11" font-weight="700">Torque Tube</text>
        <text x="230" y="366" text-anchor="middle" font-weight="700">Displacer: F = W &minus; &rho;gAL</text>
        <path d="M 520 120 L 720 120 L 720 260 L 520 260 Z" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="540" y="260" width="36" height="24" fill="#d97706" stroke="#0f172a"/>
        <rect x="664" y="260" width="36" height="24" fill="#d97706" stroke="#0f172a"/>
        <line x1="558" y1="284" x2="600" y2="330" stroke="#0f172a"/><line x1="682" y1="284" x2="640" y2="330" stroke="#0f172a"/>
        <rect x="570" y="330" width="100" height="28" fill="none" stroke="#0f172a"/><text x="620" y="348" text-anchor="middle" font-size="11" font-weight="700">Jct Box + Readout</text>
        <text x="620" y="388" text-anchor="middle" font-weight="700">Load Cell: h = m / (&rho;&middot;A)</text>
        <text x="450" y="458" text-anchor="middle" font-size="14" font-weight="700">Example: A=0.005 m&sup2;, L=0.4 m water &rArr; Buoyancy = 1000 &times; 9.81 &times; 0.005 &times; 0.4 = 19.6 N</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Displacer Principle (Archimedes), Torque Tube & Numerical',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Displacer Principle (Archimedes):</strong> Unlike a buoyant float, a <strong>displacer is heavier than the liquid</strong> and sinks if unsupported; it stays nearly stationary while losing apparent weight proportionally to submerged length <em>L</em> as rising liquid pushes up with Archimedes buoyancy.
        </div>
        <ul>
          <li><strong>Construction &amp; Working:</strong> Cylindrical displacer hangs inside a tank or external side cage from a lever arm connected to a sealed hollow <strong>torque tube</strong>. As level rises, reduced apparent tension twists the torque tube proportionally, driving a pneumatic or 4–20 mA angle transmitter.</li>
        </ul>
        <div class="me-eq">
          Apparent Displacer Force: &nbsp; <strong>F = W &minus; &rho; &middot; g &middot; A &middot; L</strong> &nbsp;&nbsp;(<em>L</em> = submerged length, <em>A</em> = cross-section)<br>
          <strong>Worked Example:</strong> If <em>A = 0.005 m<sup>2</sup></em> and submerged length <em>L = 0.4 m</em> in water (&rho; = 1000 kg/m<sup>3</sup>):<br>
          Buoyancy Upthrust = 1000 &times; 9.81 &times; 0.005 &times; 0.4 = <strong>19.6 N</strong>
        </div>
      `
    },
    {
      heading: '2. Load Cell Weighing Method & Comparison Table',
      icon: '&#128202;',
      html: `
        <p><strong>Load Cell Method:</strong> The entire storage tank or silo sits on <strong>three or four strain-gauge load cells</strong> wired to a summing junction box. Connected piping uses <strong>flexible pipe couplings</strong> to eliminate false pipe reaction loads. Subtracting empty tank tare mass leaves net liquid mass <em>m</em>:</p>
        <div class="me-eq">
          Net Liquid Mass: &nbsp; <strong>m = Total Mass &minus; Tare</strong> &nbsp;&nbsp;|&nbsp;&nbsp; Uniform Tank Level: &nbsp; <strong>h = <span class="me-frac"><span class="me-num">m</span><span class="me-den">&rho; &middot; A</span></span></strong>
        </div>
        <table>
          <thead><tr><th>Comparison Point</th><th>Displacer Level Instrument</th><th>Load Cell Level System</th></tr></thead>
          <tbody>
            <tr><td><strong>Liquid contact</strong></td><td>Yes (cylinder immersed inside vessel/cage)</td><td>No (mounted completely externally under vessel feet)</td></tr>
            <tr><td><strong>Density sensitivity</strong></td><td>Yes (upthrust = &rho;gAL)</td><td>Yes, when converting weighed mass <em>m</em> to height <em>h</em></td></tr>
            <tr><td><strong>Installation</strong></td><td>Mounted in tank nozzle or external side cage</td><td>Under vessel supports; requires flexible pipe isolation</td></tr>
          </tbody>
        </table>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Displacers handle high pressure/temperature and liquid–liquid interface levels accurately; load cells handle ultra-corrosive, abrasive, or sticky slurries and dry bulk solids with zero tank penetration.</div>
        <div class="block-lim"><strong>Limitations:</strong> Displacers suffer solids buildup and have limited length span; load cells carry high civil/structural cost and pick up external wind or rigid pipe tension errors if improperly isolated.</div>
        <p><strong>Applications:</strong> Displacers in power-plant boilers &amp; petrochemical refinery separators; Load cells under bulk powder silos &amp; corrosive chemical reactor vessels.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Displacer ≠ Float:</strong> Heavier than liquid; stays put and outputs force drop via torque tube.',
      '<strong>Load Cell Setup:</strong> 3–4 cells summed in junction box; flexible pipe couplings isolate false pipe loads.',
      '<strong>Common Dependence:</strong> Both need density ρ cleanly known (displacer directly; load cell to convert m -> h).'
    ],
    equations: 'Displacer: F = W − ρ·g·A·L (Ex: 19.6 N) | Load Cell: h = m / (ρ·A)',
    bullets: [
      'Displacer: contacts liquid, great for HP & interface (boilers, refineries).',
      'Load cell: zero liquid contact, best for sticky/corrosive vessels & silos.'
    ]
  },
  memory: {
    mnemonic: 'Displacer stays and weighs less; load cell weighs all.',
    expansion: [
      'Displacer hangs heavier than fluid, stays nearly motionless, and weighs less by ρgAL as fluid rises',
      'Load cell sits underneath vessel feet and weighs whole vessel minus tare mass (h = m / ρA)',
      'Always fit flexible pipe bellows on load-cell tanks so pipes do not falsify weight'
    ],
    story: 'Hang a heavy brick from a luggage scale into a bathtub (Displacer loses weight = 19.6 N for 0.4 m water) vs put the entire bathtub on bathroom scales (Load Cell)!',
    flow: 'Displacer: Upthrust ρgAL -> Torque Tube -> Transmitter | Load Cell: Vessel -> 3/4 Cells -> Jct Box -> h=m/(ρA)',
    revise30s: [
      '19.6 N water buoyancy for A = 0.005 m² and L = 0.4 m.',
      'Displacer handles interface levels; Load cell handles corrosive/sticky media.',
      'Load cell reads mass directly without fluid contact.'
    ]
  },
  flashcards: [
    { front: 'How does a Displacer fundamentally differ from a buoyant Float?', back: 'A float is lighter than the liquid and rises/falls over the full height. A displacer is heavier than the liquid, sinks if unsupported, barely moves, and signals force change F = W − ρgAL via a torque tube.' },
    { front: 'Solve: A displacer of area A = 0.005 m² is submerged L = 0.4 m in water (ρ = 1000 kg/m³). Find buoyancy loss.', back: 'Buoyancy upthrust = ρ·g·A·L = 1000 × 9.81 × 0.005 × 0.4 = 19.6 N.' },
    { front: 'Why do load-cell weighing tanks use 3–4 summed cells and flexible pipe couplings?', back: 'Multiple cells in a junction box capture total uneven vessel load evenly; flexible pipe couplings isolate stiff pipeline bending forces that would corrupt mass accuracy.' }
  ],
  quiz: [
    {
      q: 'What is the buoyancy force reducing apparent weight when a cylindrical displacer of area A = 0.005 m² is submerged by L = 0.4 m in water?',
      options: ['1.96 N', '19.6 N', '39.2 N', '196 N'],
      answer: 1,
      explain: 'Fb = 1000 × 9.81 × 0.005 × 0.4 = 19.62 ≈ 19.6 N.'
    },
    {
      q: 'Which vessel application strongly favours external Load Cells over an immersed Displacer?',
      options: ['High-pressure hydrocarbon-water interface separator', 'Corrosive, sticky slurry reactor or dry powder silo', 'Clean atmospheric open canal', 'Glass laboratory thermometer bath'],
      answer: 1,
      explain: 'Load cells make zero fluid contact, making them immune to sticky deposits and corrosive chemical attack.'
    }
  ],
  selfTest: [
    { q: 'Explain displacer torque-tube operation, F = W − ρgAL, and work out the 19.6 N water example.', a: 'Heavy cylinder hangs on torque tube; rising liquid reduces tension F = W − ρgAL twisting tube to transmitter. For A=0.005 m², L=0.4 m in water: 1000×9.81×0.005×0.4 = 19.6 N.' },
    { q: 'Describe load cell weighing installation (3–4 cells, tare, flexible pipes) and formula h = m/(ρA).', a: 'Vessel rests on 3–4 cells summed in junction box with flexible pipe couplings. m = Total − Tare; h = m/(ρA).' },
    { q: 'Tabulate Displacer vs Load Cell comparison across liquid contact, density dependence, installation, and uses.', a: 'Displacer: in-fluid contact, density-dependent, tank/cage (boilers/refineries). Load cell: non-contact, density only for h, under feet (silos/corrosive tanks).' }
  ],
  commonMistakes: [
    'Calling a displacer a light float that travels all the way from bottom to top.',
    'Forgetting tare subtraction or flexible pipe isolation on load-cell tanks.',
    'Writing h = m·ρ·A instead of m / (ρ·A).'
  ]
});
