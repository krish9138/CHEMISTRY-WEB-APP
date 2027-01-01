window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB2-Q4',
  unit: 'QB-2',
  code: 'QB2-Q4',
  marks: 7,
  title: 'Strain Gauge Torsion Meter (Shaft Torque & Power)',
  keywords: 'torque twist 45 degrees helix principal strain shear stress tau 16T piD3 8T G theta 32TL 2piNT/60 slip rings brushes rotary transformer telemetry bending cancel',
  diagrams: [
    {
      title: 'Shaft Strain Gauge Torsion Meter with 45° Helical Bridge & Slip Rings',
      caption: 'Fig. 2.4: Rotating drive shaft between bearings with ±45° bonded strain gauges, slip rings/brushes (or telemetry), full Wheatstone bridge, supply, and torque output meter',
      drawSteps: [
        'Draw the cylindrical rotating drive shaft supported between two hatched journal bearings with applied torque arrows T.',
        'Draw four strain gauges bonded along ±45° helices on the shaft surface (two in tension +ε, two in compression -ε).',
        'Draw insulated silver-graphite slip rings rotating with the shaft and stationary spring brushes picking off bridge leads.',
        'Wire the 4 gauges in a full Wheatstone bridge with supply Vs and output torque meter Vo.',
        'Label all 10+ components and principal equations cleanly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb204-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb204-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">STRAIN GAUGE TORSION METER (&plusmn;45&deg; PRINCIPAL STRAINS)</text>

        <!-- Step 1: Shaft + Bearings + Torque T -->
        <g data-step="1">
          <!-- Left & Right Bearings -->
          <rect x="116" y="136" width="38" height="168" fill="url(#qb204-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="746" y="136" width="38" height="168" fill="url(#qb204-hatch)" stroke="#0f172a" stroke-width="2"/>
          <!-- Rotating Shaft -->
          <rect x="52" y="182" width="796" height="76" fill="#f8fafc" stroke="#0f172a" stroke-width="2.4"/>
          <line x1="154" y1="220" x2="746" y2="220" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="8,4"/>
          <!-- Torque Arrows T -->
          <path d="M 78 164 Q 58 220 78 276" fill="none" stroke="#0F766E" stroke-width="2.8" marker-end="url(#qb204-arr)"/>
          <path d="M 822 276 Q 842 220 822 164" fill="none" stroke="#0F766E" stroke-width="2.8" marker-end="url(#qb204-arr)"/>
        </g>

        <!-- Step 2: Gauges at +-45 deg helices -->
        <g data-step="2">
          <!-- Tension +45 deg gauges -->
          <rect x="272" y="196" width="44" height="18" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="2" transform="rotate(-45 294 205)"/>
          <text x="294" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">T1</text>
          <rect x="336" y="226" width="44" height="18" rx="3" fill="#fef3c7" stroke="#d97706" stroke-width="2" transform="rotate(-45 358 235)"/>
          <text x="358" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">T2</text>
          <!-- Compression -45 deg gauges -->
          <rect x="272" y="226" width="44" height="18" rx="3" fill="#e0f2fe" stroke="#0284C7" stroke-width="2" transform="rotate(45 294 235)"/>
          <text x="294" y="240" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">C1</text>
          <rect x="336" y="196" width="44" height="18" rx="3" fill="#e0f2fe" stroke="#0284C7" stroke-width="2" transform="rotate(45 358 205)"/>
          <text x="358" y="210" text-anchor="middle" font-size="10.5" font-weight="700" fill="#075985">C2</text>
        </g>

        <!-- Step 3: Slip Rings & Brushes -->
        <g data-step="3">
          <rect x="490" y="176" width="16" height="88" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="524" y="176" width="16" height="88" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="558" y="176" width="16" height="88" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="592" y="176" width="16" height="88" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <!-- Brushes & Leads -->
          <rect x="492" y="266" width="12" height="16" fill="#0f172a"/>
          <rect x="526" y="266" width="12" height="16" fill="#0f172a"/>
          <rect x="560" y="266" width="12" height="16" fill="#0f172a"/>
          <rect x="594" y="266" width="12" height="16" fill="#0f172a"/>
          <polyline points="384,220 498,220" fill="none" stroke="#d97706" stroke-width="1.8"/>
        </g>

        <!-- Step 4: Bridge + Supply + Meter + Equations -->
        <g data-step="4">
          <polyline points="498,282 498,354 316,354 316,406" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <polyline points="532,282 532,370 500,370 500,406" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <polyline points="566,282 566,386 680,386 680,406" fill="none" stroke="#0F766E" stroke-width="1.8"/>
          <polyline points="600,282 600,402 800,402 800,446" fill="none" stroke="#0F766E" stroke-width="1.8"/>

          <!-- Bridge Unit Box -->
          <rect x="266" y="406" width="286" height="82" rx="8" fill="#f0fdfa" stroke="#0F766E" stroke-width="2"/>
          <text x="409" y="432" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Full Wheatstone Bridge (T1, C1, T2, C2)</text>
          <text x="409" y="454" text-anchor="middle" font-size="11.5" font-weight="600">Vo / Vs = K·&epsilon; = 8KT / (&pi;D&sup3;G)</text>
          <text x="409" y="474" text-anchor="middle" font-size="11" fill="#475569">Axial &amp; bending strains drop out automatically</text>

          <!-- Supply Vs & Output Torque Meter -->
          <circle cx="164" cy="447" r="24" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <text x="164" y="452" text-anchor="middle" font-size="12" font-weight="700">Vs</text>
          <line x1="188" y1="447" x2="266" y2="447" stroke="#0f172a" stroke-width="2"/>

          <line x1="552" y1="447" x2="660" y2="447" stroke="#0F766E" stroke-width="2.2" marker-end="url(#qb204-arr)"/>
          <rect x="662" y="414" width="170" height="68" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="747" y="442" text-anchor="middle" font-size="12.5" font-weight="700" fill="#78350f">Torque Meter (Vo)</text>
          <text x="747" y="464" text-anchor="middle" font-size="11" fill="#78350f">P = 2&pi;NT / 60</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="14" y="132" width="108" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="68" y="147" text-anchor="middle" fill="#0F766E">Applied Torque T</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="96" y="96" width="76" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="134" y="111" text-anchor="middle">Bearing</text>
          </g>
          <g class="svg-label-item">
            <line x1="230" y1="182" x2="230" y2="112" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="180" y="88" width="120" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="240" y="104" text-anchor="middle">Drive Shaft (Dia D)</text>
          </g>
          <g class="svg-label-item">
            <line x1="312" y1="194" x2="366" y2="118" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="308" y="84" width="176" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="396" y="99" text-anchor="middle" fill="#b45309">&plusmn;45&deg; Helical Gauges</text>
            <text x="396" y="113" text-anchor="middle" font-size="9.5">(T1, T2 Tension; C1, C2 Comp.)</text>
          </g>
          <g class="svg-label-item">
            <line x1="548" y1="174" x2="548" y2="128" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="492" y="104" width="144" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="564" y="120" text-anchor="middle">Slip Rings / Telemetry</text>
          </g>
          <g class="svg-label-item">
            <line x1="600" y1="276" x2="660" y2="296" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="646" y="294" width="110" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="701" y="309" text-anchor="middle">Silver-Graphite</text>
            <text x="701" y="323" text-anchor="middle">Brushes</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="726" y="102" width="76" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="764" y="118" text-anchor="middle">Bearing</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="108" y="486" width="112" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="164" y="501" text-anchor="middle">Bridge Supply</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: STRAIN GAUGE TORSION METER</text>
        <rect x="110" y="140" width="34" height="150" fill="none" stroke="#0f172a" stroke-width="2"/><rect x="740" y="140" width="34" height="150" fill="none" stroke="#0f172a" stroke-width="2"/>
        <rect x="60" y="180" width="760" height="70" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <line x1="250" y1="225" x2="290" y2="195" stroke="#d97706" stroke-width="3"/>
        <line x1="290" y1="225" x2="250" y2="195" stroke="#0284C7" stroke-width="3"/>
        <text x="270" y="166" text-anchor="middle" font-size="12" font-weight="700">&plusmn;45&deg; Gauges</text>
        <rect x="490" y="170" width="14" height="90" fill="#cbd5e1" stroke="#0f172a"/>
        <rect x="520" y="170" width="14" height="90" fill="#cbd5e1" stroke="#0f172a"/>
        <rect x="550" y="170" width="14" height="90" fill="#cbd5e1" stroke="#0f172a"/>
        <rect x="580" y="170" width="14" height="90" fill="#cbd5e1" stroke="#0f172a"/>
        <text x="542" y="290" text-anchor="middle" font-size="12" font-weight="700">Slip Rings + Brushes</text>
        <rect x="330" y="340" width="240" height="60" fill="none" stroke="#0F766E" stroke-width="2.2"/>
        <text x="450" y="375" text-anchor="middle" font-weight="700">Full Bridge &rarr; Torque Meter</text>
        <text x="450" y="455" text-anchor="middle" font-size="14" font-weight="700">&tau; = 16T/(&pi;D&sup3;) &nbsp;|&nbsp; &epsilon; = 8T/(&pi;D&sup3;G) &nbsp;|&nbsp; P = 2&pi;NT/60</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle & Why ±45° Helical Placement Is Used',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Applying torque <em>T</em> twists a drive shaft, generating maximum principal tensile and compressive strains on its outer surface oriented along helices at <strong>&plusmn;45&deg;</strong> to the shaft axis.
        </div>
        <p><strong>Why 45&deg;?</strong> Under pure torsion, the shear stress <em>&tau;</em> on transverse/axial planes transforms into equal magnitude principal tensile (+&tau;) and principal compressive (&minus;&tau;) stresses inclined at <strong>&plusmn;45&deg;</strong> to the longitudinal axis.</p>
        <h4>Construction &amp; Working</h4>
        <ul>
          <li>Four strain gauges bonded along <strong>&plusmn;45&deg;</strong> helices on the rotating shaft (two oriented for +45&deg; tension, two for &minus;45&deg; compression).</li>
          <li>Wired in a full Wheatstone bridge; leads connect off the spinning shaft via <strong>silver-graphite slip rings and brushes</strong>, a <strong>rotary transformer</strong>, or <strong>wireless radio telemetry</strong> to DC supply V<sub>s</sub> and torque indicator V<sub>o</sub>.</li>
          <li>Under torque, two opposite gauges stretch while the other two compress, giving a linear output proportional to shaft torque.</li>
        </ul>
      `
    },
    {
      heading: '2. Torque, Twist & Power Equations (Solid Shaft)',
      icon: '&#129518;',
      html: `
        <div class="me-eq">
          Max shear stress: &nbsp; &tau; = <span class="me-frac"><span class="me-num">16 T</span><span class="me-den">&pi; D<sup>3</sup></span></span><br>
          Principal strain at &plusmn;45&deg;: &nbsp; &epsilon; = <span class="me-frac"><span class="me-num">&tau;</span><span class="me-den">2 G</span></span> = <span class="me-frac"><span class="me-num">8 T</span><span class="me-den">&pi; D<sup>3</sup> G</span></span><br>
          Full bridge output: &nbsp; <span class="me-frac"><span class="me-num">V<sub>o</sub></span><span class="me-den">V<sub>s</sub></span></span> = K&middot;&epsilon; &nbsp;&rArr;&nbsp;
          <strong>T = <span class="me-frac"><span class="me-num">&pi; D<sup>3</sup> G &middot; V<sub>o</sub></span><span class="me-den">8 K &middot; V<sub>s</sub></span></span></strong><br>
          Angle of twist: &nbsp; &theta; = <span class="me-frac"><span class="me-num">32 T L</span><span class="me-den">&pi; G D<sup>4</sup></span></span> &nbsp;&nbsp;|&nbsp;&nbsp;
          Shaft Power: &nbsp; <strong>P = <span class="me-frac"><span class="me-num">2 &pi; N T</span><span class="me-den">60</span></span></strong>
        </div>
        <p><strong>Symmetry Cancellation:</strong> When gauges are placed symmetrically around the shaft, unwanted axial thrust and shaft bending strain adjacent bridge arms equally and therefore drop out completely alongside temperature drift.</p>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Very high sensitivity (4 active gauges), temperature-compensated, insensitive to axial load and bending when properly aligned, measures both static and dynamic torques.</div>
        <div class="block-lim"><strong>Limitations:</strong> Electrical noise and brush wear when using mechanical slip rings; requires careful 45&deg; gauge alignment and bonding on curved shaft surfaces.</div>
        <p><strong>Applications:</strong> IC engine and electric motor test beds, automotive drive shafts, marine propulsion shafts, and industrial dynamometry.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>45&deg; Helices:</strong> Pure torsion yields equal &plusmn;&tau; principal stresses at &plusmn;45&deg;.',
      '<strong>Cancellation:</strong> Axial load, bending, and temperature cancel via symmetrical 4-gauge full bridge.',
      '<strong>Signal Transfer:</strong> Silver-graphite slip rings/brushes, rotary transformer, or radio telemetry.'
    ],
    equations: 'τ = 16T/(πD³) | ε = 8T/(πD³G) | T = πD³G·Vo/(8K·Vs) | θ = 32TL/(πGD⁴) | P = 2πNT/60',
    bullets: [
      'Two gauges stretch (+45°), two compress (-45°).',
      'Limits: slip-ring noise/wear, precision ±45° bonding alignment.'
    ]
  },
  memory: {
    mnemonic: 'Torque talks at 45 degrees.',
    expansion: [
      '±45° — Exact orientation of maximum tensile and compressive principal strains',
      '8T/(πD³G) — Principal strain magnitude; Vo/Vs = K·ε',
      'Slip rings / telemetry carry signals off the rotating shaft cleanly'
    ],
    story: 'Twist a wet towel — the spiral wrinkles run cleanly at 45 degrees! Glue two gauges along the tight wrinkles (+ε) and two across the squeezed valleys (-ε)!',
    flow: 'Shaft Torque T -> ±45° Strain ε = 8T/(πD³G) -> Slip Rings -> Bridge Vo -> Torque & Power (2πNT/60)',
    revise30s: [
      'τ = 16T/(πD³); ε = τ/(2G).',
      'T = πD³G·Vo/(8K·Vs).',
      'Symmetry kills axial, bending, and temperature interference.'
    ]
  },
  flashcards: [
    { front: 'Why are torsion meter strain gauges bonded at ±45° to the shaft axis?', back: 'In pure torsion, the maximum principal tensile and compressive stresses (equal to τ) occur at ±45° helices to the shaft axis.' },
    { front: 'Write the torque formula T in terms of Vo/Vs, D, G, and K for a solid shaft.', back: 'T = πD³G·Vo / (8K·Vs), using ε = 8T/(πD³G) and Vo/Vs = K·ε.' },
    { front: 'Name three methods to transfer bridge signals off a rotating shaft.', back: 'Silver-graphite slip rings with brushes, rotary transformers, and wireless radio telemetry.' }
  ],
  quiz: [
    {
      q: 'At what angle to the shaft axis are strain gauges bonded in a shaft torsion meter?',
      options: ['0° and 90°', '±45°', '30° and 60°', '15°'],
      answer: 1,
      explain: 'Pure torsional shear creates equal principal tensile and compressive strains along ±45° helices.'
    },
    {
      q: 'Which unwanted loads cancel out automatically in a properly aligned 4-gauge torsion bridge?',
      options: ['Torque only', 'Axial thrust, bending, and uniform temperature', 'Dynamic torque oscillations', 'Speed fluctuations'],
      answer: 1,
      explain: 'Symmetrical placement strains adjacent arms identically under bending, axial load, and temperature.'
    }
  ],
  selfTest: [
    { q: 'Derive the relation between shaft torque T and bridge voltage ratio Vo/Vs.', a: 'τ = 16T/(πD³), principal strain ε = τ/(2G) = 8T/(πD³G); substituting into Vo/Vs = Kε yields T = πD³G·Vo/(8K·Vs).' },
    { q: 'Write formulas for angle of twist θ and transmitted power P.', a: 'θ = 32TL/(πGD⁴) and P = 2πNT/60.' },
    { q: 'State two limitations and three uses of a strain gauge torsion meter.', a: 'Limitations: slip-ring noise/wear, precise ±45° alignment required. Uses: engine/motor testing, drive shafts, dynamometry.' }
  ],
  commonMistakes: [
    'Writing principal strain ε = τ/G instead of ε = τ/(2G) = 8T/(πD³G).',
    'Bonding gauges axially (0°) and transversely (90°), where torsional strain is zero!',
    'Omitting bearings and slip-ring/brush assembly from the shaft sketch.'
  ]
});
