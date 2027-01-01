window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB2-Q2',
  unit: 'QB-2',
  code: 'QB2-Q2',
  marks: 7,
  title: 'Load Cell and Hydraulic Load Cell',
  keywords: 'load cell transducer Pascal law P=F/A F=PA piston diaphragm oil chamber preload bleed screw bridge ring Bourdon totaliser glycerine 20 kN',
  diagrams: [
    {
      title: 'Hydraulic Load Cell & Bourdon Gauge Readout',
      caption: 'Fig. 2.2: Preloaded hydraulic load cell showing loading platform, axial piston, guide bridge ring, flexible diaphragm, seal, bleed screw, oil chamber, connecting pipe, Bourdon gauge, and base',
      drawSteps: [
        'Draw the sturdy heavy base housing, oil-filled chamber, and axial guide bridge ring.',
        'Add the thin flexible diaphragm, elastomeric seal, loading piston, and upper loading platform carrying load F.',
        'Add the air bleed screw/valve on the chamber side and connecting hydraulic pipe leading rightward.',
        'Connect the Bourdon pressure gauge (calibrated directly in kN force) at the pipe end.',
        'Label all 11 components cleanly without overlap.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb202-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb202-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">HYDRAULIC LOAD CELL (PASCAL'S LAW: F = P · A)</text>

        <!-- Step 1: Base Housing & Guide Bridge Ring -->
        <g data-step="1">
          <!-- Rigid Base -->
          <rect x="114" y="424" width="320" height="44" rx="4" fill="url(#qb202-hatch)" stroke="#0f172a" stroke-width="2.4"/>
          <!-- Outer Steel Chamber Body -->
          <path d="M 134 256 L 134 424 L 414 424 L 414 256 L 378 256 L 378 394 L 170 394 L 170 256 Z" fill="url(#qb202-hatch)" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Oil Chamber -->
          <rect x="170" y="310" width="208" height="84" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
          <!-- Guide Bridge Ring -->
          <rect x="150" y="226" width="34" height="30" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="364" y="226" width="34" height="30" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
        </g>

        <!-- Step 2: Platform, Piston, Diaphragm & Seal -->
        <g data-step="2">
          <!-- Diaphragm & O-ring Seals -->
          <path d="M 164 302 Q 274 316 384 302 L 384 310 Q 274 324 164 310 Z" fill="#0284C7" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="166" cy="300" r="6" fill="#0f172a"/>
          <circle cx="382" cy="300" r="6" fill="#0f172a"/>
          <!-- Piston -->
          <rect x="188" y="170" width="172" height="132" rx="4" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Loading Platform -->
          <rect x="154" y="138" width="240" height="32" rx="6" fill="#ccfbf1" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Load Arrow F -->
          <line x1="274" y1="62" x2="274" y2="132" stroke="#0F766E" stroke-width="4" marker-end="url(#qb202-arr)"/>
        </g>

        <!-- Step 3: Bleed Screw & Hydraulic Pipe -->
        <g data-step="3">
          <!-- Bleed Screw on left wall -->
          <rect x="92" y="330" width="42" height="18" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="78" y="324" width="14" height="30" rx="2" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="134" y1="339" x2="170" y2="339" stroke="#0f172a" stroke-width="2"/>
          <!-- Pipe out right -->
          <polyline points="378,348 596,348 596,262" fill="none" stroke="#0f172a" stroke-width="10"/>
          <polyline points="378,348 596,348 596,262" fill="none" stroke="#fef3c7" stroke-width="5"/>
          <line x1="454" y1="348" x2="520" y2="348" stroke="#d97706" stroke-width="2" marker-end="url(#qb202-arr)"/>
        </g>

        <!-- Step 4: Bourdon Gauge Calibrated in Force -->
        <g data-step="4">
          <circle cx="596" cy="186" r="78" fill="#f8fafc" stroke="#0f172a" stroke-width="2.6"/>
          <circle cx="596" cy="186" r="64" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
          <path d="M 552 216 A 52 52 0 1 1 640 216" fill="none" stroke="#334155" stroke-width="2"/>
          <circle cx="596" cy="186" r="6" fill="#0f172a"/>
          <line x1="596" y1="186" x2="634" y2="148" stroke="#d97706" stroke-width="3"/>
          <text x="596" y="232" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">kN Force Scale</text>

          <rect x="498" y="424" width="370" height="72" rx="8" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="683" y="452" text-anchor="middle" font-size="13" font-weight="700" fill="#115E59">P = F / A &nbsp;&rArr;&nbsp; F = P &middot; A</text>
          <text x="683" y="476" text-anchor="middle" font-size="11.5" fill="#475569">Example: A = 0.01 m&sup2;, P = 2 MPa &rarr; F = 20 kN</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <rect class="label-bg" x="288" y="70" width="128" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="352" y="86" text-anchor="middle" fill="#0F766E">Applied Load F</text>
          </g>
          <g class="svg-label-item">
            <line x1="394" y1="150" x2="432" y2="142" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="424" y="128" width="84" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="466" y="144" text-anchor="middle">Platform</text>
          </g>
          <g class="svg-label-item">
            <line x1="188" y1="192" x2="108" y2="180" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="14" y="166" width="96" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="62" y="182" text-anchor="middle">Axial Piston</text>
          </g>
          <g class="svg-label-item">
            <line x1="150" y1="240" x2="106" y2="232" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="8" y="218" width="102" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="59" y="234" text-anchor="middle">Bridge Ring</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="306" x2="108" y2="278" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="8" y="264" width="104" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="60" y="280" text-anchor="middle" fill="#0284C7">Diaphragm &amp; Seal</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="6" y="362" width="110" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="61" y="378" text-anchor="middle">Bleed Screw</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="206" y="344" width="136" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="274" y="360" text-anchor="middle" fill="#b45309">Preloaded Oil Chamber</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="148" y="476" width="130" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="213" y="492" text-anchor="middle">Rigid Housing Base</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="434" y="364" width="128" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="498" y="380" text-anchor="middle">Hydraulic Pipe</text>
          </g>
          <g class="svg-label-item">
            <line x1="674" y1="180" x2="710" y2="180" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="712" y="162" width="150" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="787" y="177" text-anchor="middle">Bourdon Gauge</text>
            <text x="787" y="191" text-anchor="middle" font-size="10">(Calibrated in Force)</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: HYDRAULIC LOAD CELL</text>
        <line x1="250" y1="60" x2="250" y2="120" stroke="#0F766E" stroke-width="3"/><text x="275" y="95" font-weight="700">Load F</text>
        <rect x="140" y="120" width="220" height="25" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="175" y="145" width="150" height="125" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="120" y="230" width="260" height="170" fill="none" stroke="#0f172a" stroke-width="2.6"/>
        <line x1="150" y1="275" x2="350" y2="275" stroke="#0284C7" stroke-width="3"/>
        <rect x="150" y="280" width="200" height="90" fill="#fef3c7" stroke="#0f172a"/>
        <polyline points="350,330 600,330 600,245" fill="none" stroke="#0f172a" stroke-width="4"/>
        <circle cx="600" cy="175" r="70" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <line x1="600" y1="175" x2="640" y2="140" stroke="#d97706" stroke-width="3"/>
        <text x="250" y="330" text-anchor="middle" font-weight="700">Oil + Preload</text>
        <text x="80" y="330" font-size="11" font-weight="700">Bleed Screw</text>
        <text x="600" y="275" text-anchor="middle" font-weight="700">Bourdon Gauge</text>
        <text x="450" y="470" text-anchor="middle" font-size="14" font-weight="700">P = F/A  |  Example: A = 0.01 m², P = 2 MPa -&gt; F = 20 kN</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Load Cell Types, Uses & Pascal\'s Law Principle',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Load Cell:</strong> A force transducer that converts mechanical force/load into a proportional measurable physical or electrical signal. Main classes: <strong>hydraulic, pneumatic, strain-gauge, piezoelectric,</strong> and <strong>capacitive</strong>.
        </div>
        <p><strong>General Industrial Uses:</strong> Truck weighbridges, overhead cranes, storage hoppers and tanks, universal testing machines, rocket/jet engine thrust beds, and machine-tool cutting force monitoring.</p>
        <p><strong>Hydraulic Load Cell Principle (Pascal's Law):</strong> Force applied to a confined liquid raises its hydrostatic pressure uniformly across the chamber area:</p>
        <div class="me-eq">
          P = <span class="me-frac"><span class="me-num">F</span><span class="me-den">A</span></span> &nbsp;&rArr;&nbsp; <strong>F = P &middot; A</strong>
        </div>
        <div class="block-def">
          <strong>Worked Example:</strong> With effective piston area <strong>A = 0.01 m&sup2;</strong> and gauge pressure <strong>P = 2 MPa (2 &times; 10<sup>6</sup> Pa)</strong>:<br>
          <strong>F = P &middot; A = 2 &times; 10<sup>6</sup> &times; 0.01 = 20,000 N = 20 kN</strong>.
        </div>
      `
    },
    {
      heading: '2. Construction, Working & Installation Rules',
      icon: '&#9881;',
      html: `
        <h4>Construction</h4>
        <ul>
          <li>Rigid base and steel chamber filled with preloaded <strong>working liquid</strong> (mineral oil, or occasionally water or glycerine) to eliminate entrapped air and mechanical play.</li>
          <li><strong>Loading platform &amp; axial piston</strong> resting on a thin flexible <strong>diaphragm</strong> with elastomeric <strong>seals</strong>.</li>
          <li>A guiding <strong>bridge ring</strong> centering the piston against lateral shear forces.</li>
          <li>A side <strong>bleed screw/valve</strong> for purging air, a hydraulic tube, and a <strong>Bourdon pressure gauge</strong> (or pressure transducer) graduated directly in force units.</li>
        </ul>
        <h4>Working &amp; Installation</h4>
        <ol>
          <li>Load <em>F</em> pushes the piston onto the diaphragm, pressurising the confined oil chamber linearly with almost zero fluid movement (high stiffness).</li>
          <li>Pressure reaches the Bourdon gauge calibrated directly in force units. When multiple cells support a tank/platform, their pressures are summed by a <strong>hydraulic totaliser</strong>.</li>
          <li><strong>Installation Precautions:</strong> Load must act strictly axially using the guide/bridge ring to restrain side loads, and the chamber must be bled completely free of air (otherwise response becomes spongy/soft).</li>
        </ol>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Requires zero electricity (intrinsically safe in explosive/hazardous plants), ultra-rugged, supports giant capacities up to several meganewtons (MN), and offers high mechanical stiffness.</div>
        <div class="block-lim"><strong>Limitations:</strong> Viscosity/thermal expansion of oil responds to ambient temperature shifts, risk of hydraulic fluid leakage, lower precision than strain-gauge cells, and requires periodic zeroing.</div>
        <p><strong>Applications:</strong> Silo and chemical tank weighing, crane overload scales, heavy rolling-mill stands, and hazardous petrochemical weighing bays.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>5 Load Cell Types:</strong> Hydraulic, Pneumatic, Strain-gauge, Piezoelectric, Capacitive.',
      '<strong>Working Fluid:</strong> Oil (or water/glycerine) with initial preload + air bleed screw.',
      '<strong>Install:</strong> Axial load + guide bridge ring + bleed all air.'
    ],
    equations: 'P = F / A → F = P · A | Example: A = 0.01 m², P = 2 MPa → F = 20 kN',
    bullets: [
      'No electricity -> ideal for explosive hazardous environments (high stiffness, up to MN capacities).',
      'Multiple cells summed by a totaliser; avoid side loads and trapped air.'
    ]
  },
  memory: {
    mnemonic: 'F = P × A: push oil, read pressure.',
    expansion: [
      'Push piston axially onto diaphragm (guided by bridge ring)',
      'Oil chamber pressure jumps with almost no flow (bleed air cleanly)',
      'Bourdon gauge converts P into force F = P·A'
    ],
    story: 'Think of a hydraulic car jack backwards: push down F on the platform, oil pressure shoots down the tube to spin a Bourdon needle directly in tonnes!',
    flow: 'Load F -> Platform -> Piston (+Bridge Ring) -> Diaphragm -> Preloaded Oil -> Bourdon Gauge (F = PA)',
    revise30s: [
      '20 kN example: 0.01 m² × 2 MPa = 20,000 N.',
      'Safe in explosive areas; multiple cells use a totaliser.',
      'Limits: oil temp drift, leaks, periodic zeroing.'
    ]
  },
  flashcards: [
    { front: 'Why is the oil chamber of a hydraulic load cell initially preloaded and bled of air?', back: 'Preloading removes mechanical play/deadband, and bleeding air eliminates compressibility so the cell keeps high stiffness and fast response.' },
    { front: 'Calculate force if piston area A = 0.01 m² and pressure gauge reads 2 MPa.', back: 'F = P × A = (2 × 10⁶ Pa) × 0.01 m² = 20,000 N = 20 kN.' },
    { front: 'What combines outputs when multiple hydraulic load cells support one tank?', back: 'A hydraulic totaliser sums pressures from all cells.' }
  ],
  quiz: [
    {
      q: 'Why are hydraulic load cells frequently chosen inside explosive chemical plants?',
      options: ['Cheaper than wood', 'Contain no electrical excitation or sparks', 'Cannot leak fluid', 'Independent of temperature'],
      answer: 1,
      explain: 'Hydraulic load cells operate purely mechanically via oil pressure without electricity or sparking hazards.'
    },
    {
      q: 'What happens if air remains trapped in a hydraulic load cell chamber?',
      options: ['Stiffness drops and response becomes soft/spongy', 'Capacity doubles', 'Zero electrical drift occurs', 'Oil freezes'],
      answer: 0,
      explain: 'Compressible air bubbles absorb piston displacement and degrade response stiffness.'
    }
  ],
  selfTest: [
    { q: 'List five types of load cells and five industrial applications.', a: 'Types: hydraulic, pneumatic, strain gauge, piezoelectric, capacitive. Uses: weighbridges, cranes, hoppers/tanks, testing machines, engine thrust/tool force.' },
    { q: 'Solve: Piston area A = 0.01 m², gauge pressure P = 2 MPa. Find F.', a: 'F = P·A = 2×10⁶ × 0.01 = 20 kN.' },
    { q: 'Explain installation precautions for a hydraulic load cell.', a: 'Ensure strictly axial loading using a guide/bridge ring against side forces, and thoroughly bleed air via the bleed valve.' }
  ],
  commonMistakes: [
    'Forgetting the guide bridge ring and bleed valve on the hydraulic load cell drawing.',
    'Writing F = P/A instead of F = P·A.',
    'Omitting the working fluids (oil, water, glycerine) and totaliser for multi-cell platforms.'
  ]
});
