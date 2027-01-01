window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB1-Q9',
  unit: 'QB-1',
  code: 'QB1-Q9',
  marks: 7,
  title: 'Strain Gauge Pressure Cell',
  keywords: 'diaphragm pressure port T1 T2 centre tension C1 C2 edge compression full bridge Vo Vs K epsilon 3PR4 clamped thin cylinder hoop dummy',
  diagrams: [
    {
      title: 'Diaphragm Strain Gauge Pressure Cell & Full Wheatstone Bridge',
      caption: 'Fig. 1.9: Cross-section of a clamped circular diaphragm pressure cell (left) with centre tensile gauges T1/T2 and edge compressive gauges C1/C2 wired in a full bridge (right)',
      drawSteps: [
        'Draw the pressure cell body housing, threaded pressure inlet port, vent hole, and terminals.',
        'Draw the clamped circular diaphragm bowing inward under applied pressure P (showing dashed deflected profile).',
        'Place two tensile gauges (T1, T2) near the centre and two compressive gauges (C1, C2) near the outer clamped edge.',
        'Draw the full Wheatstone bridge circuit placing T1 and T2 in opposite arms and C1 and C2 in opposite arms.',
        'Connect excitation Vs, bridge output Vo = Vs·K·ε, and label all 12 parts cleanly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb109-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb109-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">DIAPHRAGM STRAIN GAUGE PRESSURE CELL (FULL BRIDGE)</text>
        <line x1="472" y1="48" x2="472" y2="532" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6,4"/>

        <!-- Left: Cell Cutaway -->
        <text x="236" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">(a) Clamped Diaphragm Pressure Cell</text>
        <g data-step="1">
          <!-- Outer Body -->
          <path d="M 102 108 L 370 108 L 370 434 L 266 434 L 266 488 L 206 488 L 206 434 L 102 434 Z" fill="url(#qb109-hatch)" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Pressure chamber & Rear Chamber -->
          <rect x="136" y="282" width="200" height="120" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="220" y="402" width="32" height="86" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="136" y="138" width="200" height="134" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Vent port & Terminals -->
          <rect x="336" y="164" width="44" height="14" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
          <circle cx="196" cy="108" r="7" fill="#d97706" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="226" cy="108" r="7" fill="#d97706" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="256" cy="108" r="7" fill="#d97706" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="286" cy="108" r="7" fill="#d97706" stroke="#0f172a" stroke-width="1.5"/>
          <!-- Pressure P arrows -->
          <line x1="236" y1="532" x2="236" y2="492" stroke="#0F766E" stroke-width="2.8" marker-end="url(#qb109-arr)"/>
          <line x1="176" y1="322" x2="176" y2="288" stroke="#0F766E" stroke-width="2" marker-end="url(#qb109-arr)"/>
          <line x1="236" y1="322" x2="236" y2="288" stroke="#0F766E" stroke-width="2" marker-end="url(#qb109-arr)"/>
          <line x1="296" y1="322" x2="296" y2="288" stroke="#0F766E" stroke-width="2" marker-end="url(#qb109-arr)"/>
        </g>

        <g data-step="2">
          <!-- Clamped Diaphragm (flat + bowed curve) -->
          <rect x="128" y="272" width="216" height="10" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <path d="M 136 272 Q 236 244 336 272" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3"/>
        </g>

        <g data-step="3">
          <!-- Gauges T1, T2 (centre) and C1, C2 (edge) -->
          <rect x="142" y="264" width="24" height="8" fill="#0284C7" stroke="#0f172a" stroke-width="1.4"/>
          <rect x="206" y="253" width="24" height="8" fill="#d97706" stroke="#0f172a" stroke-width="1.4"/>
          <rect x="242" y="253" width="24" height="8" fill="#d97706" stroke="#0f172a" stroke-width="1.4"/>
          <rect x="306" y="264" width="24" height="8" fill="#0284C7" stroke="#0f172a" stroke-width="1.4"/>
          <!-- Lead wires to terminals -->
          <line x1="154" y1="264" x2="196" y2="115" stroke="#0284C7" stroke-width="1.4"/>
          <line x1="218" y1="253" x2="226" y2="115" stroke="#d97706" stroke-width="1.4"/>
          <line x1="254" y1="253" x2="256" y2="115" stroke="#d97706" stroke-width="1.4"/>
          <line x1="318" y1="264" x2="286" y2="115" stroke="#0284C7" stroke-width="1.4"/>
        </g>

        <!-- Right: Full Bridge -->
        <text x="686" y="54" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">(b) Full Wheatstone Bridge (4&times; Output)</text>
        <g data-step="4">
          <line x1="686" y1="138" x2="556" y2="268" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="686" y1="138" x2="816" y2="268" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="556" y1="268" x2="686" y2="398" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="816" y1="268" x2="686" y2="398" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Opposite Tension T1, T2 and Opposite Compression C1, C2 -->
          <rect x="598" y="184" width="54" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2" transform="rotate(-45 625 198)"/>
          <text x="566" y="180" font-size="12" font-weight="700" fill="#b45309">T1 (+&Delta;R)</text>
          <rect x="722" y="184" width="54" height="28" rx="5" fill="#e0f2fe" stroke="#0284C7" stroke-width="2" transform="rotate(45 749 198)"/>
          <text x="774" y="180" font-size="12" font-weight="700" fill="#075985">C1 (&minus;&Delta;R)</text>
          <rect x="598" y="318" width="54" height="28" rx="5" fill="#e0f2fe" stroke="#0284C7" stroke-width="2" transform="rotate(45 625 332)"/>
          <text x="556" y="366" font-size="12" font-weight="700" fill="#075985">C2 (&minus;&Delta;R)</text>
          <rect x="722" y="318" width="54" height="28" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="2" transform="rotate(-45 749 332)"/>
          <text x="774" y="366" font-size="12" font-weight="700" fill="#b45309">T2 (+&Delta;R)</text>

          <!-- Vs & Vo -->
          <line x1="686" y1="138" x2="686" y2="104" stroke="#0f172a" stroke-width="2"/>
          <line x1="686" y1="398" x2="686" y2="434" stroke="#0f172a" stroke-width="2"/>
          <polyline points="686,104 868,104 868,434 686,434" fill="none" stroke="#0f172a" stroke-width="2"/>
          <circle cx="868" cy="268" r="22" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <text x="868" y="273" text-anchor="middle" font-size="12" font-weight="700">Vs</text>

          <line x1="556" y1="268" x2="658" y2="268" stroke="#0F766E" stroke-width="2.2"/>
          <line x1="714" y1="268" x2="816" y2="268" stroke="#0F766E" stroke-width="2.2"/>
          <circle cx="686" cy="268" r="26" fill="#ffffff" stroke="#0F766E" stroke-width="2.2"/>
          <text x="686" y="273" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">Vo</text>

          <text x="686" y="480" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Vo = Vs·K·&epsilon; &nbsp;|&nbsp; y = 3PR<sup>4</sup>(1&minus;&nu;&sup2;) / (16Et&sup3;)</text>
        </g>

        <!-- Labels (Non-overlapping) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="256" y1="100" x2="256" y2="76" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="190" y="64" width="134" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="257" y="79" text-anchor="middle">Electrical Terminals</text>
          </g>
          <g class="svg-label-item">
            <line x1="380" y1="171" x2="404" y2="171" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="394" y="158" width="66" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="427" y="174" text-anchor="middle">Vent</text>
          </g>
          <g class="svg-label-item">
            <line x1="102" y1="180" x2="72" y2="180" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="10" y="166" width="60" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="40" y="182" text-anchor="middle">Body</text>
          </g>
          <g class="svg-label-item">
            <line x1="142" y1="268" x2="80" y2="238" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="8" y="218" width="84" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="50" y="233" text-anchor="middle" fill="#075985">C1, C2 Edge</text>
            <text x="50" y="247" text-anchor="middle" font-size="9.5">(Compression)</text>
          </g>
          <g class="svg-label-item">
            <line x1="212" y1="252" x2="88" y2="294" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="8" y="280" width="86" height="34" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="51" y="295" text-anchor="middle" fill="#b45309">T1, T2 Centre</text>
            <text x="51" y="309" text-anchor="middle" font-size="9.5">(Tension)</text>
          </g>
          <g class="svg-label-item">
            <line x1="344" y1="277" x2="394" y2="277" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="394" y="264" width="72" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="430" y="280" text-anchor="middle">Diaphragm</text>
          </g>
          <g class="svg-label-item">
            <line x1="266" y1="464" x2="364" y2="464" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="366" y="450" width="96" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="414" y="466" text-anchor="middle" fill="#0F766E">Pressure Port</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="490" y="218" width="98" height="22" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="539" y="233" text-anchor="middle" fill="#0F766E">Output Vo</text>
          </g>
          <g class="svg-label-item">
            <rect class="label-bg" x="720" y="402" width="136" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="788" y="418" text-anchor="middle">Excitation (Vs)</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="34" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="16" font-weight="700">EXAM SKETCH: STRAIN GAUGE PRESSURE CELL</text>
        <rect x="80" y="130" width="240" height="280" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <line x1="80" y1="270" x2="320" y2="270" stroke="#0f172a" stroke-width="3"/>
        <path d="M 80 270 Q 200 242 320 270" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="200" y="242" text-anchor="middle" font-size="12" font-weight="700" fill="#d97706">T1, T2 (Centre Tension)</text>
        <text x="200" y="294" text-anchor="middle" font-size="12" font-weight="700" fill="#0284C7">C1  &lt;-- Diaphragm --&gt;  C2</text>
        <line x1="200" y1="455" x2="200" y2="410" stroke="#0F766E" stroke-width="3"/><text x="200" y="476" text-anchor="middle" font-weight="700">Pressure Port P</text>
        <polygon points="670,120 530,260 670,400 810,260" fill="none" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="530" y1="260" x2="810" y2="260" stroke="#0F766E" stroke-width="2"/>
        <text x="580" y="175" font-weight="700">T1</text><text x="745" y="175" font-weight="700">C1</text>
        <text x="580" y="360" font-weight="700">C2</text><text x="745" y="360" font-weight="700">T2</text>
        <text x="670" y="254" text-anchor="middle" font-weight="700">Vo = Vs·K·ε</text>
        <text x="670" y="458" text-anchor="middle" font-size="13" font-weight="700">y = 3PR^4(1 - ν²) / (16Et³)</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Construction & Working',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> Applied fluid pressure elastically deflects a clamped member (diaphragm or thin cylinder), and bonded strain gauges convert that surface strain into a proportional change in electrical resistance.
        </div>
        <h4>Construction</h4>
        <ul>
          <li>A rigid pressure-cell body with a bottom <strong>pressure inlet port</strong>, atmospheric reference <strong>vent</strong>, protective cover, and electrical terminals.</li>
          <li>A circular clamped metallic <strong>diaphragm</strong> separating the pressure chamber from the dry gauge compartment.</li>
          <li><strong>Four strain gauges</strong> bonded on the dry side: two near the centre (<strong>T<sub>1</sub>, T<sub>2</sub></strong> in radial/tangential tension) and two near the clamped edge (<strong>C<sub>1</sub>, C<sub>2</sub></strong> in radial compression), wired in a full Wheatstone bridge.</li>
        </ul>
        <h4>Working &amp; Output Equations</h4>
        <ol>
          <li>Fluid pressure bows the clamped diaphragm outward; the centre stretches (tensile strain <em>+&epsilon;</em>) while the clamped periphery bends in reverse curvature and squeezes (compressive strain <em>&minus;&epsilon;</em>).</li>
          <li>Wiring T<sub>1</sub>, T<sub>2</sub> in opposite arms and C<sub>1</sub>, C<sub>2</sub> in the remaining opposite arms sums all four gauge signals constructively while cancelling uniform temperature expansion.</li>
        </ol>
        <div class="me-eq">
          <strong>Full-Bridge Output:</strong> &nbsp; V<sub>o</sub> = V<sub>s</sub>&middot;K&middot;&epsilon; &nbsp; (<strong>4&times;</strong> output of a quarter bridge)<br>
          <strong>Clamped Diaphragm Centre Deflection (y &ll; t):</strong> &nbsp;
          y = <span class="me-frac"><span class="me-num">3 P R<sup>4</sup> (1 &minus; &nu;&sup2;)</span><span class="me-den">16 E t<sup>3</sup></span></span>
        </div>
      `
    },
    {
      heading: '2. High-Pressure Variant, Design Note, Calibration & Uses',
      icon: '&#9881;',
      html: `
        <ul>
          <li><strong>High-Pressure Variant (Thin-Walled Cylinder):</strong> For very high pressures, a thin-walled closed cylinder replaces the diaphragm—two active gauges measure circumferential (hoop) strain on the pressurised barrel while two dummy gauges sit on the unpressurised solid end for temperature compensation.</li>
          <li><strong>Calibration:</strong> Connect to a <strong>dead-weight tester</strong>, balance bridge zero at zero pressure, and record V<sub>o</sub> at known pressure steps.</li>
          <li><strong>Design Trade-off Note:</strong> Decreasing diaphragm thickness <em>t</em> raises pressure sensitivity strongly (<em>y &prop; 1/t&sup3;</em>), but lowers both maximum safe pressure rating and natural frequency.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Very compact, good accuracy, handles both static and dynamic pressures, convenient remote electrical readout.</div>
        <div class="block-lim"><strong>Limitations:</strong> Requires stable excitation supply and amplification, subject to temperature/creep drift, damaged by pressure overloads.</div>
        <p><strong>Uses:</strong> IC engine cylinder/manifold pressure, hydraulic circuits, and chemical process pipelines.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Diaphragm Strain:</strong> Centre stretches (T1, T2 in opposite arms) | Edge squeezes (C1, C2 in opposite arms).',
      '<strong>Full Bridge:</strong> Vo = Vs·K·ε (4× quarter bridge, temp compensated).',
      '<strong>High-P Variant:</strong> Thin cylinder (2 hoop active gauges + 2 dummy gauges on solid end).'
    ],
    equations: 'Vo = Vs·K·ε | Clamped diaphragm: y = 3PR⁴(1 - ν²)/(16Et³)',
    bullets: [
      'Thinner diaphragm t -> higher sensitivity (1/t³) but lower max P and lower natural frequency.',
      'Calibrate using a dead-weight tester; balance zero first.'
    ]
  },
  memory: {
    mnemonic: 'Centre stretches, edge squeezes.',
    expansion: [
      'Centre of bowed clamped diaphragm -> Tensile gauges T1, T2 (+ε)',
      'Clamped outer edge -> Compressive gauges C1, C2 (-ε)',
      'Opposite arms double and double again -> 4× output (Vo = Vs·K·ε)'
    ],
    story: 'Push upward on a drum skin from underneath: the middle stretches outward tight (Tension T1, T2) while the clamped rim bends inward (Compression C1, C2)!',
    flow: 'Pressure P -> Clamped Diaphragm y = 3PR⁴(1-ν²)/(16Et³) -> T1,T2 (+ε) & C1,C2 (-ε) -> Full Bridge Vo = Vs·K·ε',
    revise30s: [
      '4× quarter bridge gain + automatic temperature cancellation.',
      'Cylinder cell variant handles ultra-high pressures.',
      'Merits: compact, static & dynamic, remote signal.'
    ]
  },
  flashcards: [
    { front: 'Where are the 4 strain gauges bonded on a clamped diaphragm pressure cell?', back: 'Two near the centre (T1, T2 in tension) and two near the clamped edge (C1, C2 in compression), placed in alternating bridge arms.' },
    { front: 'State the clamped circular diaphragm deflection equation (for y << t).', back: 'y = 3PR⁴(1 - ν²) / (16Et³).' },
    { front: 'What happens when diaphragm thickness t is reduced?', back: 'Sensitivity rises sharply (as 1/t³), but maximum pressure limit and natural frequency drop.' }
  ],
  quiz: [
    {
      q: 'With equal-magnitude strain ε across all 4 gauges in a diaphragm pressure cell, full-bridge output Vo equals:',
      options: ['Vs·K·ε / 4', 'Vs·K·ε / 2', 'Vs·K·ε', '2·Vs·K·ε'],
      answer: 2,
      explain: 'Four active gauges give 4 × (Vs·K·ε/4) = Vs·K·ε.'
    },
    {
      q: 'For very high fluid pressures, what replaces the circular diaphragm?',
      options: ['Cantilever wood beam', 'Thin-walled cylinder with 2 hoop gauges + 2 solid-end dummy gauges', 'Glass capillary', 'Rotary paddle'],
      answer: 1,
      explain: 'Hoop gauges on a pressurised thin cylinder + dummy gauges on the solid end withstand higher pressures safely.'
    }
  ],
  selfTest: [
    { q: 'Explain why wiring T1, T2 and C1, C2 in alternating arms increases output 4×.', a: 'T1, T2 see +ΔR and C1, C2 see -ΔR, so adjacent bridge arms subtract opposite signs cleanly, giving 4× output while equal temperature drift cancels.' },
    { q: 'Describe the cylinder pressure cell alternative.', a: 'A thin-walled cylinder carries two circumferential hoop-strain gauges on the pressurised section and two dummy gauges on the unpressurised solid end.' },
    { q: 'State two advantages and two limitations of strain gauge pressure cells.', a: 'Advantages: compact, static & dynamic response, remote reading. Limitations: requires excitation & amplifier, vulnerable to creep and overload.' }
  ],
  commonMistakes: [
    'Putting T1 and T2 in adjacent arms instead of opposite arms (which cancels the signal!).',
    'Missing exponent (16Et³) or (1 - ν²) in y = 3PR⁴(1 - ν²)/(16Et³).',
    'Forgetting the thin-walled cylinder variant for high pressures.'
  ]
});
