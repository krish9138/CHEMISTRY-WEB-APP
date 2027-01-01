window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB1-Q8',
  unit: 'QB-1',
  code: 'QB1-Q8',
  marks: 7,
  title: 'Pressure Measurement Methods and Bourdon Tube Pressure Gauge',
  keywords: 'absolute gauge vacuum gravitational elastic electrical Bridgman McLeod Pirani Knudsen ionization Bourdon oval circular phosphor bronze sector pinion hairspring siphon snubber',
  diagrams: [
    {
      title: 'C-Type Bourdon Tube Pressure Gauge & Oval Cross-Section Principle',
      caption: 'Fig. 1.8: Detailed C-type Bourdon pressure gauge showing fixed socket, oval-to-circular tube cross-section inset, link, pivoted sector gear, pinion, hairspring, and dial',
      drawSteps: [
        'Draw the circular instrument casing, bottom threaded pressure inlet, fixed socket block, and oval-to-circular cross-section inset.',
        'Draw the C-shaped hollow curved Bourdon tube anchored in the fixed socket with its sealed free tip.',
        'Add the connecting link, pivoted sector gear, central pinion gear, and spiral hairspring.',
        'Draw the calibrated scale arc, central pointer needle, and fluid flow arrows entering the socket.',
        'Label all 12 components clearly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb108-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb108-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">BOURDON TUBE PRESSURE GAUGE (C-TYPE)</text>

        <!-- Step 1: Outer Case, Fixed Socket & Oval Section Inset -->
        <g data-step="1">
          <circle cx="420" cy="252" r="192" fill="#f8fafc" stroke="#0f172a" stroke-width="2.8"/>
          <circle cx="420" cy="252" r="172" fill="#ffffff" stroke="#94a3b8" stroke-width="1.4"/>
          <!-- Socket & Threaded Pressure Inlet -->
          <rect x="394" y="408" width="52" height="72" fill="url(#qb108-hatch)" stroke="#0f172a" stroke-width="2.2"/>
          <rect x="408" y="392" width="24" height="88" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="420" y1="534" x2="420" y2="484" stroke="#0F766E" stroke-width="2.8" marker-end="url(#qb108-arr)"/>

          <!-- Cross-section inset box on left -->
          <rect x="28" y="230" width="160" height="122" rx="8" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.6"/>
          <text x="108" y="250" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">Tube Cross-Section</text>
          <ellipse cx="108" cy="294" rx="44" ry="18" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
          <ellipse cx="108" cy="294" rx="34" ry="26" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
          <text x="108" y="338" text-anchor="middle" font-size="10" fill="#475569">Oval &rarr; Circular under P</text>
        </g>

        <!-- Step 2: C-Tube -->
        <g data-step="2">
          <path d="M 412 396 C 282 378, 250 184, 342 110 C 402 62, 502 66, 558 128 L 538 148 C 492 98, 408 94, 360 134 C 282 198, 308 358, 416 374 Z" fill="#fef3c7" stroke="#0f172a" stroke-width="2.4"/>
          <!-- Dotted straightened position -->
          <path d="M 548 138 Q 572 118 584 108" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4,3"/>
          <!-- Sealed free tip & end cap -->
          <rect x="536" y="124" width="22" height="24" rx="4" transform="rotate(-40 547 136)" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <circle cx="552" cy="142" r="4.5" fill="#0f172a"/>
        </g>

        <!-- Step 3: Link, Sector, Pinion & Hairspring -->
        <g data-step="3">
          <!-- Link rod -->
          <line x1="552" y1="142" x2="508" y2="288" stroke="#0f172a" stroke-width="2.6"/>
          <circle cx="508" cy="288" r="4.5" fill="#0f172a"/>
          <!-- Sector Pivot & Gear -->
          <path d="M 442 320 L 508 288 A 54 54 0 0 1 504 348 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <line x1="507" y1="296" x2="512" y2="302" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="509" y1="312" x2="514" y2="316" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="508" y1="328" x2="513" y2="332" stroke="#0f172a" stroke-width="1.6"/>
          <circle cx="448" cy="322" r="5" fill="#0F766E"/>
          <!-- Central Pinion + Hairspring -->
          <circle cx="420" cy="252" r="14" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <path d="M 420 252 m 8 0 a 8 8 0 1 0 -16 0 a 11 11 0 1 0 22 0 a 15 15 0 1 0 -30 0" fill="none" stroke="#0284C7" stroke-width="1.6"/>
        </g>

        <!-- Step 4: Scale & Pointer -->
        <g data-step="4">
          <path d="M 294 326 A 144 144 0 1 1 546 326" fill="none" stroke="#334155" stroke-width="1.8" stroke-dasharray="3,8"/>
          <line x1="420" y1="252" x2="318" y2="168" stroke="#d97706" stroke-width="3.6"/>
          <polygon points="310,162 325,166 318,176" fill="#d97706"/>
          <circle cx="420" cy="252" r="6" fill="#0f172a"/>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="312" y1="158" x2="180" y2="122" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="30" y="106" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="172" y="122" text-anchor="end">Bourdon Tube (C-Type)</text>
          </g>
          <g class="svg-label-item">
            <line x1="340" y1="186" x2="180" y2="174" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="80" y="160" width="98" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="172" y="176" text-anchor="end" fill="#b45309">Pointer</text>
          </g>
          <g class="svg-label-item">
            <line x1="440" y1="90" x2="626" y2="68" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="630" y="54" width="160" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="636" y="70">Graduated Dial Scale</text>
          </g>
          <g class="svg-label-item">
            <line x1="556" y1="138" x2="646" y2="120" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="650" y="106" width="160" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="656" y="122">Sealed Free End</text>
          </g>
          <g class="svg-label-item">
            <line x1="534" y1="210" x2="650" y2="202" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="654" y="188" width="136" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="660" y="204">Connecting Link</text>
          </g>
          <g class="svg-label-item">
            <line x1="432" y1="252" x2="650" y2="250" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="654" y="236" width="160" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="660" y="252" fill="#0284C7">Pinion &amp; Hairspring</text>
          </g>
          <g class="svg-label-item">
            <line x1="508" y1="316" x2="650" y2="306" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="654" y="292" width="132" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="660" y="308">Sector Gear</text>
          </g>
          <g class="svg-label-item">
            <line x1="448" y1="322" x2="650" y2="358" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="654" y="344" width="132" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="660" y="360">Sector Pivot</text>
          </g>
          <g class="svg-label-item">
            <line x1="444" y1="432" x2="636" y2="432" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="640" y="418" width="124" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="646" y="434">Fixed Socket</text>
          </g>
          <g class="svg-label-item">
            <line x1="420" y1="510" x2="544" y2="510" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="548" y="496" width="166" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="554" y="512" fill="#0F766E">Pressure Inlet (Fluid)</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="28" y="370" width="160" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="108" y="386" text-anchor="middle">Oval Section Principle</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: C-TYPE BOURDON GAUGE</text>
        <circle cx="450" cy="255" r="165" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <path d="M 450 385 C 335 370, 315 190, 390 128 C 440 86, 520 92, 560 142" fill="none" stroke="#0f172a" stroke-width="10"/>
        <rect x="430" y="385" width="40" height="75" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="560" y1="142" x2="520" y2="290" stroke="#0f172a" stroke-width="2"/>
        <polygon points="465,315 520,290 518,332" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="450" cy="255" r="9" fill="#0f172a"/>
        <line x1="450" y1="255" x2="360" y2="180" stroke="#d97706" stroke-width="3"/>
        <ellipse cx="145" cy="260" rx="45" ry="18" fill="none" stroke="#0f172a" stroke-width="2"/>
        <ellipse cx="145" cy="260" rx="34" ry="26" fill="none" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,3"/>
        <text x="145" y="308" text-anchor="middle" font-size="12" font-weight="700">Oval -&gt; Circular</text>
        <text x="450" y="492" text-anchor="middle" font-size="13" font-weight="700">Inlet -&gt; Fixed Socket -&gt; C-Tube -&gt; Link -&gt; Sector -&gt; Pinion+Hairspring -&gt; Pointer/Dial</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Pressure Definitions & Classification of Pressure Methods',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Pressure:</strong> Force exerted per unit area (<em>P = F / A</em>). <strong>Absolute pressure</strong> = atmospheric + gauge pressure; <strong>vacuum pressure</strong> lies below local atmospheric pressure.
        </div>
        <div class="table-wrap">
          <table>
            <tr><th>Category</th><th>Representative Instruments</th></tr>
            <tr><td><strong>Gravitational</strong></td><td>Manometers (U-tube, well, inclined), Dead-weight tester</td></tr>
            <tr><td><strong>Elastic</strong></td><td>Bourdon tube gauge, Diaphragm gauge, Bellows gauge</td></tr>
            <tr><td><strong>Electrical</strong></td><td>Strain-gauge cell, Capacitance transducer, Piezoelectric sensor, LVDT</td></tr>
            <tr><td><strong>High Pressure</strong></td><td>Bridgman manganin-coil gauge</td></tr>
            <tr><td><strong>Vacuum</strong></td><td>McLeod gauge, Pirani gauge, Thermocouple gauge, Knudsen gauge, Ionization gauge</td></tr>
          </table>
        </div>
      `
    },
    {
      heading: '2. Bourdon Gauge: Principle, Construction & Working',
      icon: '&#9881;',
      html: `
        <p><strong>Principle:</strong> When internal fluid pressure enters a curved hollow tube of <strong>oval (elliptical) cross-section</strong>, the cross-section tends to become circular, which causes the curved tube to uncoil/straighten outward.</p>
        <h4>Construction</h4>
        <ul>
          <li>A C-shaped tube fabricated from phosphor bronze, beryllium copper, or alloy steel.</li>
          <li>One end is held stationary in a threaded <strong>fixed socket</strong> (pressure inlet); the opposite end is sealed and free to move.</li>
          <li>A connecting <strong>link</strong> joins the free tip to a pivoted toothed <strong>sector</strong> meshing with a central <strong>pinion</strong>, loaded by a light <strong>hairspring</strong> (to remove gear backlash).</li>
          <li>A pointer mounted on the pinion spindle sweeps over a calibrated dial inside a protective case.</li>
        </ul>
        <h4>Step-by-Step Working &amp; Other Forms</h4>
        <ol>
          <li>Fluid under pressure enters through the fixed socket into the oval C-tube.</li>
          <li>Internal pressure rounds the oval section, uncoiling the free tip slightly.</li>
          <li>Tip displacement pulls the link, pivoting the toothed sector gear.</li>
          <li>The sector rotates the pinion and pointer smoothly across the dial; tip movement is proportional to gauge pressure within the elastic limit.</li>
        </ol>
        <p><strong>Other Bourdon Forms:</strong> <em>Spiral</em> and <em>helical</em> Bourdon tubes provide larger tip travel without needing high gear ratios.</p>
      `
    },
    {
      heading: '3. Materials, Sensitivity, Protection, Merits & Uses',
      icon: '&#128736;',
      html: `
        <ul>
          <li><strong>Material Choice:</strong> <em>Phosphor bronze</em> for low pressures; <em>alloy or stainless steel</em> for high pressures and corrosive fluids.</li>
          <li><strong>Factors Affecting Sensitivity:</strong> Tube length, wall thickness, cross-section shape/flattening ratio, and radius of curvature.</li>
          <li><strong>Protection &amp; Calibration:</strong> Use a <em>pigtail siphon</em> (steam), <em>pulsation snubber</em> (shock/pressure spikes), and <em>diaphragm seal</em> (corrosive/viscous media). Calibrate against a <strong>dead-weight tester</strong> by adjusting pointer zero and link length.</li>
        </ul>
        <div class="block-adv"><strong>Advantages:</strong> Simple, inexpensive, wide pressure range, and completely self-contained (requires no electrical power).</div>
        <div class="block-lim"><strong>Limitations:</strong> Mechanical hysteresis, sensitive to shock and vibration, temperature error, and too slow for very rapid pressure transients.</div>
        <p><strong>Uses:</strong> Steam boilers, air compressors, gas cylinders, and hydraulic power plants.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Relations:</strong> P<sub>abs</sub> = P<sub>atm</sub> + P<sub>gauge</sub> | Oval cross-section rounds &rarr; C-tube uncoils.',
      '<strong>Chain:</strong> Inlet &rarr; Fixed Socket &rarr; C-Tube &rarr; Free Tip &rarr; Link &rarr; Sector &rarr; Pinion (+Hairspring) &rarr; Pointer.',
      '<strong>Materials &amp; Protectors:</strong> Phosphor bronze (low-P), SS (high-P); Siphon (steam), Snubber (pulsations), Diaphragm seal (corrosive).'
    ],
    equations: 'P = F / A | P_abs = P_atm + P_gauge | Tip travel proportional to gauge pressure within elastic limit',
    bullets: [
      'Hairspring eliminates gear backlash between sector and pinion.',
      'Spiral & helical shapes give larger angular tip displacement.'
    ]
  },
  memory: {
    mnemonic: 'Oval wants to be round, so C wants to be straight.',
    expansion: [
      'Oval tube swells toward a circle under internal pressure',
      'Straightening uncoils the free end outward',
      'Link -> Sector -> Pinion + Hairspring spins the pointer cleanly'
    ],
    story: 'Think of blowing into a curled party horn: the flattened oval paper rounds out with air and straightens the curl immediately!',
    flow: 'Fluid Inlet -> Fixed Socket -> Oval C-Tube -> Free End -> Link -> Sector -> Pinion + Hairspring -> Pointer',
    revise30s: [
      '5 pressure classes: Gravitational, Elastic, Electrical, High-P (Bridgman), Vacuum.',
      'Calibrate on Dead Weight Tester (adjust zero + link length).',
      'Merits: simple, cheap, no power; Limits: hysteresis, vibration, slow.'
    ]
  },
  flashcards: [
    { front: 'Why does a C-type Bourdon tube straighten when pressurized?', back: 'Pressurizing the oval cross-section tends to deform it toward circular, creating radial straightening displacement at the free end.' },
    { front: 'What is the function of the hairspring in a Bourdon gauge?', back: 'To take up gear backlash between the toothed sector and pinion.' },
    { front: 'How is a Bourdon gauge protected from steam, pulsations, and corrosive fluids?', back: 'Steam: siphon tube; Pulsations: snubber; Corrosive fluids: diaphragm seal.' }
  ],
  quiz: [
    {
      q: 'What cross-section must a Bourdon tube have so internal pressure produces tip motion?',
      options: ['True circular', 'Oval / elliptical', 'Solid rod', 'Triangular'],
      answer: 1,
      explain: 'An oval cross-section tries to become circular under internal pressure, forcing the curved tube to uncoil.'
    },
    {
      q: 'Which standard instrument is used to calibrate a Bourdon pressure gauge?',
      options: ['McLeod gauge', 'Dead weight tester', 'Rotameter', 'Stroboscope'],
      answer: 1,
      explain: 'A dead weight tester generates accurately known static fluid pressures for gauge calibration.'
    }
  ],
  selfTest: [
    { q: 'Classify pressure measuring instruments with examples.', a: 'Gravitational (manometers, dead weight tester), Elastic (Bourdon, diaphragm, bellows), Electrical (strain gauge, piezoelectric, LVDT), High-P (Bridgman), Vacuum (McLeod, Pirani, Knudsen, ionization).' },
    { q: 'Describe the construction and working of a C-type Bourdon gauge.', a: 'Oval C-tube fixed at inlet socket, sealed free end linked to pivoted sector, pinion with hairspring, pointer over dial; pressure rounds oval tube -> free end uncoils -> turns pointer.' },
    { q: 'List four factors affecting Bourdon sensitivity.', a: 'Tube length, wall thickness, cross-section shape, and radius of curvature.' }
  ],
  commonMistakes: [
    'Drawing the Bourdon tube with both ends clamped instead of one fixed socket and one sealed free end.',
    'Leaving out the oval cross-section inset or hairspring.',
    'Forgetting spiral/helical variants and calibration using a dead-weight tester.'
  ]
});
