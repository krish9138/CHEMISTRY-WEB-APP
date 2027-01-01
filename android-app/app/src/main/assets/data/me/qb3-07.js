window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q7',
  unit: 'QB-3',
  code: 'QB3-Q7',
  marks: 7,
  title: 'Resistance Temperature Detector (RTD)',
  keywords: 'RTD resistance temperature detector platinum Pt100 0.00385 138.5 ohm bifilar winding mica ceramic cross former protecting sheath insulators terminal head 3 wire bridge',
  diagrams: [
    {
      title: 'RTD Probe Cutaway, Bifilar Cross Former & 3-Wire Wheatstone Bridge',
      caption: 'Fig. 3.7: Industrial RTD probe (metal sheath, ceramic insulators, bifilar Pt winding on mica/cross former, terminal head), cross-former end view, and 3-wire bridge cancellation',
      drawSteps: [
        'Draw the long cylindrical metal protecting sheath on the top-left leading to a cast terminal head at the top.',
        'Inside the tip draw the notched mica/ceramic former carrying strain-free bifilar platinum resistance wire and insulated extension leads.',
        'Draw the enlarged Cross-Shaped Ceramic Former end view on the top-right showing four-notch strain-free winding.',
        'Draw the 3-wire Wheatstone Bridge circuit on the bottom-right cancelling equal extension leads and showing the Pt100 @ 100 °C worked example.',
        'Label all 9+ components cleanly with non-overlapping leader lines.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb307-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb307-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">RESISTANCE TEMPERATURE DETECTOR (RTD / Pt100)</text>

        <!-- Step 1: Vertical Industrial RTD Probe (x=235..345) -->
        <g data-step="1">
          <!-- Weatherproof Terminal Head at Top -->
          <rect x="246" y="54" width="90" height="58" rx="8" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2"/>
          <rect x="266" y="72" width="50" height="22" rx="3" fill="#ffffff" stroke="#475569"/>
          <circle cx="278" cy="83" r="3.5" fill="#d97706"/>
          <circle cx="291" cy="83" r="3.5" fill="#0284C7"/>
          <circle cx="304" cy="83" r="3.5" fill="#0f172a"/>
          <!-- Cable gland -->
          <polyline points="336,83 372,83 372,110" fill="none" stroke="#0f172a" stroke-width="3"/>

          <!-- Metal Protecting Sheath -->
          <path d="M 264 112 L 264 468 A 27 27 0 0 0 318 468 L 318 112 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="2.4"/>
          <line x1="270" y1="112" x2="270" y2="466" stroke="#64748b" stroke-width="1.2"/>
          <line x1="312" y1="112" x2="312" y2="466" stroke="#64748b" stroke-width="1.2"/>
        </g>

        <!-- Step 2: Ceramic Insulators, Leads & Bifilar Pt Winding on Mica Former -->
        <g data-step="2">
          <!-- Twin/Triple Bore Ceramic Bead Insulators -->
          <rect x="276" y="138" width="30" height="34" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
          <rect x="276" y="182" width="30" height="34" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
          <rect x="276" y="226" width="30" height="34" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
          <rect x="276" y="270" width="30" height="34" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>

          <!-- Three Internal Leads down through ceramic beads -->
          <line x1="283" y1="94" x2="283" y2="346" stroke="#d97706" stroke-width="2"/>
          <line x1="291" y1="94" x2="291" y2="346" stroke="#0284C7" stroke-width="2"/>
          <line x1="299" y1="94" x2="299" y2="346" stroke="#0f172a" stroke-width="2"/>

          <!-- Notched Mica Former at Bottom Tip -->
          <rect x="278" y="346" width="26" height="108" fill="#ccfbf1" stroke="#0F766E" stroke-width="1.8"/>
          <!-- Bifilar Platinum Hairpin Loop Winding (Doubled back to cancel inductance) -->
          <path d="M 282 356 L 300 364 L 282 372 L 300 380 L 282 388 L 300 396 L 282 404 L 300 412 L 282 420 L 300 428 L 282 436 L 296 444" fill="none" stroke="#dc2626" stroke-width="2"/>
        </g>

        <!-- Step 3: Cross Former View + Bifilar Detail (Top Right) -->
        <g data-step="3">
          <rect x="404" y="54" width="474" height="196" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
          <text x="641" y="76" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Cross Former End View &amp; Bifilar Detail</text>

          <!-- Cross-shaped Mica/Ceramic Former -->
          <rect x="498" y="100" width="16" height="114" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="449" y="149" width="114" height="16" fill="#ccfbf1" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="506" cy="157" r="40" fill="none" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6,3"/>
          <text x="506" y="232" text-anchor="middle" font-size="10.8" font-weight="600">Cross Former (Strain-Free Support)</text>

          <!-- Bifilar Non-Inductive Winding Explanation -->
          <rect x="614" y="96" width="244" height="136" rx="8" fill="#ffffff" stroke="#0F766E" stroke-width="1.5"/>
          <path d="M 642 132 L 774 132 A 10 10 0 0 1 774 152 L 642 152" fill="none" stroke="#dc2626" stroke-width="2.4"/>
          <line x1="690" y1="124" x2="732" y2="124" stroke="#0F766E" stroke-width="1.8" marker-end="url(#qb307-arr)"/>
          <line x1="732" y1="160" x2="690" y2="160" stroke="#0F766E" stroke-width="1.8" marker-end="url(#qb307-arr)"/>
          <text x="736" y="186" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">Bifilar Winding</text>
          <text x="736" y="204" text-anchor="middle" font-size="10.2" fill="#475569">Doubled-back currents cancel inductance</text>
          <text x="736" y="220" text-anchor="middle" font-size="10.2" fill="#475569">Zero strain errors on thermal expansion</text>
        </g>

        <!-- Step 4: 3-Wire Wheatstone Bridge + Worked Pt100 Example (Bottom Right) -->
        <g data-step="4">
          <rect x="404" y="266" width="474" height="258" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="641" y="290" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">3-Wire Wheatstone Bridge (Lead Compensation)</text>

          <!-- Diamond Bridge -->
          <polygon points="516,314 584,378 516,442 448,378" fill="none" stroke="#0f172a" stroke-width="2"/>
          <line x1="448" y1="378" x2="584" y2="378" stroke="#0f172a" stroke-width="1.6"/>
          <circle cx="516" cy="378" r="15" fill="#ffffff" stroke="#0F766E" stroke-width="2"/>
          <text x="516" y="383" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">G</text>
          <text x="466" y="340" font-size="10.5" font-weight="700">R1</text>
          <text x="554" y="340" font-size="10.5" font-weight="700">R2</text>
          <text x="466" y="424" font-size="10.5" font-weight="700">R3</text>

          <!-- 3 Leads to Remote Pt100 Sensor -->
          <line x1="584" y1="378" x2="664" y2="352" stroke="#d97706" stroke-width="2"/>
          <line x1="584" y1="378" x2="664" y2="378" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="4,2"/>
          <line x1="516" y1="442" x2="664" y2="404" stroke="#0284C7" stroke-width="2"/>
          <rect x="664" y="342" width="54" height="72" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <text x="691" y="382" text-anchor="middle" font-size="11" font-weight="700" fill="#b45309">Pt100</text>

          <!-- Formula & Numerical Box -->
          <rect x="424" y="454" width="434" height="58" rx="6" fill="#ffffff" stroke="#0F766E" stroke-width="1.4"/>
          <text x="641" y="476" text-anchor="middle" font-size="11.8" font-weight="700" fill="#0f172a">Rt = Rref (1 + &alpha;&Delta;t) &nbsp;|&nbsp; Pt &alpha; &asymp; 0.00385 /&deg;C</text>
          <text x="641" y="498" text-anchor="middle" font-size="11.2" font-weight="700" fill="#0F766E">Example: Pt100 at 100 &deg;C = 100(1 + 0.00385&times;100) = 138.5 &Omega;</text>
        </g>

        <!-- Step 5: Non-Overlapping Labels (Left Column x=16..170) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="168" y1="74" x2="246" y2="74" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="62" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="78" text-anchor="middle">Terminal Head &amp; Block</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="126" x2="283" y2="126" stroke="#d97706" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="114" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="130" text-anchor="middle" fill="#b45309">3 Extension Leads</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="194" x2="276" y2="196" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="182" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="198" text-anchor="middle" fill="#b45309">Ceramic Insulators</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="262" x2="264" y2="262" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="250" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="266" text-anchor="middle">Metal Protecting Sheath</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="354" x2="278" y2="354" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="342" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="358" text-anchor="middle" fill="#0F766E">Mica / Ceramic Former</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="406" x2="282" y2="404" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="394" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="410" text-anchor="middle" fill="#dc2626">Bifilar Pt Winding</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="464" x2="462" y2="174" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="452" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="468" text-anchor="middle">Low-Current (&darr; I&sup2;R Heat)</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="510" x2="448" y2="386" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="498" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="514" text-anchor="middle" fill="#0F766E">3-Wire Wheatstone Bridge</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: RTD PROBE, CROSS FORMER &amp; 3-WIRE BRIDGE</text>
        <rect x="90" y="70" width="76" height="50" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/><text x="128" y="100" text-anchor="middle" font-size="11" font-weight="700">Head</text>
        <path d="M 106 120 L 106 440 A 22 22 0 0 0 150 440 L 150 120 Z" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="116" y="320" width="24" height="100" fill="#ccfbf1" stroke="#0F766E"/>
        <polyline points="118,330 138,340 118,350 138,360 118,370 138,380 118,390 138,400 118,410" fill="none" stroke="#dc2626" stroke-width="2"/>
        <text x="172" y="210" font-weight="600">Ceramic Insulators &amp; Leads</text>
        <text x="172" y="370" font-weight="600" fill="#dc2626">Bifilar Pt on Mica Former</text>
        <rect x="490" y="80" width="16" height="100" fill="#ccfbf1" stroke="#0f172a"/><rect x="448" y="122" width="100" height="16" fill="#ccfbf1" stroke="#0f172a"/>
        <text x="500" y="205" text-anchor="middle" font-weight="700">Cross Former View</text>
        <polygon points="560,260 620,320 560,380 500,320" fill="none" stroke="#0f172a" stroke-width="2"/>
        <circle cx="560" cy="320" r="14" fill="#ffffff" stroke="#0f172a"/><text x="560" y="324" text-anchor="middle" font-weight="700">G</text>
        <line x1="620" y1="320" x2="760" y2="295" stroke="#0f172a" stroke-width="2"/>
        <line x1="620" y1="320" x2="760" y2="320" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,2"/>
        <line x1="560" y1="380" x2="760" y2="345" stroke="#0f172a" stroke-width="2"/>
        <rect x="760" y="285" width="54" height="70" fill="#fef3c7" stroke="#0f172a"/><text x="787" y="325" text-anchor="middle" font-weight="700">Pt100</text>
        <text x="640" y="450" text-anchor="middle" font-size="14" font-weight="700">Rt = Rref(1 + &alpha;&Delta;t) | &alpha; &asymp; 0.00385 /&deg;C | Pt100 at 100 &deg;C = 138.5 &Omega;</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Element Metals & Essential Wire Properties',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle (Positive Metal Coefficient):</strong> The electrical resistance of a pure conductor increases predictably and nearly linearly with temperature as rising atomic lattice vibrations impede free electrons.
        </div>
        <div class="me-eq">
          Resistance–Temperature Law: &nbsp; <strong>R<sub>t</sub> = R<sub>ref</sub> (1 + &alpha; &middot; &Delta;t)</strong><br>
          Standard Platinum (&alpha; &asymp; 0.00385 &Omega;/&Omega;/&deg;C): &nbsp; <strong>Pt100 at 0 &deg;C = 100 &Omega;; &nbsp; at 100 &deg;C = 100(1 + 0.00385 &times; 100) &asymp; 138.5 &Omega;</strong>
        </div>
        <ul>
          <li><strong>Metals Used:</strong> <strong>Platinum</strong> (most stable, wide range &minus;200 to 850 &deg;C, inert), <strong>Nickel</strong> (cheaper, narrower span), and <strong>Copper</strong> (very linear, limited &minus;50 to 150 &deg;C).</li>
          <li><strong>Required Element Properties:</strong> High and repeatable temperature coefficient &alpha;, high electrical resistivity (for compact size), linear <em>R–T</em> behaviour, and strong chemical inertness.</li>
        </ul>
      `
    },
    {
      heading: '2. Bifilar Construction & 3-Wire Bridge Action',
      icon: '&#129518;',
      html: `
        <ul>
          <li><strong>Construction:</strong> Very fine platinum wire is wound <strong>bifilarly</strong> (doubled back as a hairpin loop so adjacent opposite currents cancel self-inductance) and loosely supported <strong>strain-free</strong> on a flat notched or <strong>cross-shaped mica or ceramic former</strong>.</li>
          <li><strong>Probe Assembly:</strong> Leads threaded through twin/triple-bore ceramic bead insulators inside a stainless protecting sheath, terminating at a weatherproof <strong>terminal head</strong>.</li>
          <li><strong>Bridge Action &amp; Self-Heating:</strong> The RTD occupies one arm of a Wheatstone bridge. Using a <strong>3-wire (or 4-wire) circuit</strong> places one equal lead wire in each of two adjacent bridge arms so lead resistances cancel regardless of cable temperature. Keep excitation current tiny (~1 mA) to prevent <em>I<sup>2</sup>R</em> self-heating error.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> High accuracy (&plusmn;0.1 &deg;C class), excellent long-term repeatability, nearly linear curve, and requires no cold-junction compensation.</div>
        <div class="block-lim"><strong>Limitations:</strong> Higher cost than thermocouples, slower thermal response due to probe mass, needs external bridge excitation, suffers self-heating if current is excessive, and winding breaks under severe mechanical vibration.</div>
        <p><strong>Applications:</strong> Calibration laboratory standards, chemical &amp; pharmaceutical reactors, food pasteurisers, and industrial process control loops.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Metals:</strong> Platinum (-200..850 °C, α ≈ 0.00385 /°C), Nickel, Copper.',
      '<strong>Bifilar + Cross Former:</strong> Doubled-back winding cancels inductance; strain-free mica/ceramic cross former stops expansion stress.',
      '<strong>3-Wire Bridge:</strong> One lead in each adjacent arm cancels lead R; keep bridge current small to avoid self-heating.'
    ],
    equations: 'Rt = Rref(1 + α·Δt) | Pt α ≈ 0.00385 /°C | Pt100 @ 0 °C = 100 Ω | Pt100 @ 100 °C ≈ 138.5 Ω',
    bullets: [
      'Properties: high/stable α, high ρ, linear R-T, chemical inertness.',
      'Uses: metrology standards, laboratories, pharma, food and process industry.'
    ]
  },
  memory: {
    mnemonic: 'Pt100 = 100 ohm at 0 °C.',
    expansion: [
      'Pt100 starts at exactly 100 Ω at 0 °C and climbs by 0.385 Ω/°C (~138.5 Ω at 100 °C)',
      'Bifilar winding doubled back cancels inductance inside strain-free mica/ceramic cross former',
      '3-wire bridge places one lead per adjacent arm so cable resistance cancels cleanly'
    ],
    story: 'Think of a Platinum ruler: every degree Celsius adds 0.385 Ω like millimeter ticks on a steel tape—100 ticks higher lands cleanly on 138.5 Ω!',
    flow: 'Temperature Δt -> Platinum Bifilar Coil -> 3-Wire Wheatstone Bridge -> Rt = 100(1 + αΔt)',
    revise30s: [
      'Bifilar = doubled-back wire (zero magnetic inductance).',
      'No cold junction needed; use low mA current to avoid I²R self-heat.',
      'Applications: calibration standards, pharma, food, process control.'
    ]
  },
  flashcards: [
    { front: 'Why is an RTD element wound bifilarly on a notched mica or cross former?', back: 'Bifilar (doubled-back) winding cancels magnetic inductance from AC/transient pickup, while a notched strain-free former lets wire expand freely without piezoresistive strain error.' },
    { front: 'Compute Pt100 resistance at 100 °C using α = 0.00385 /°C.', back: 'Rt = 100 × [1 + 0.00385 × 100] = 100 × 1.385 = 138.5 Ω.' },
    { front: 'How does a 3-wire Wheatstone bridge eliminate lead-wire error?', back: 'One lead connects into the RTD arm and a matching return lead connects into the adjacent ratio arm, cancelling equal lead resistance changes.' }
  ],
  quiz: [
    {
      q: 'What is the approximate resistance of a standard Pt100 RTD at 100 °C (α = 0.00385 /°C)?',
      options: ['100.385 Ω', '103.85 Ω', '138.5 Ω', '238.5 Ω'],
      answer: 2,
      explain: 'R(100 °C) = 100(1 + 0.00385 × 100) = 138.5 Ω.'
    },
    {
      q: 'Why is bridge excitation current kept very small in an RTD measuring circuit?',
      options: ['To speed up electromagnetic induction', 'To prevent I²R self-heating error in the fine sensing wire', 'To convert Pt into a thermocouple', 'To prevent mercury vapour loss'],
      answer: 1,
      explain: 'Excess current warms the tiny filament above process temperature (I²R self-heating error).'
    }
  ],
  selfTest: [
    { q: 'State the RTD principle equation, element metals, four wire properties, and Pt100 at 100 °C.', a: 'Rt = Rref(1+αΔt); Pt (α≈0.00385), Ni, Cu. Needs high α, high ρ, linearity, inertness. Pt100 @ 100 °C ≈ 138.5 Ω.' },
    { q: 'Explain bifilar winding, cross-former construction, and 3-wire bridge cancellation.', a: 'Bifilar cancels inductance; strain-free mica/ceramic cross former stops expansion stress inside sheath with insulators/terminal head. 3-wire splits equal leads into adjacent bridge arms.' },
    { q: 'Give advantages, limitations, and industrial uses of RTDs.', a: 'Merits: accurate, repeatable, linear, no CJC. Limits: cost, slower, needs power, self-heating, vibration fragile. Uses: standards, labs, process control.' }
  ],
  commonMistakes: [
    'Drawing an ordinary helical coil instead of showing doubled-back bifilar winding.',
    'Computing Pt100 at 100 °C as 103.85 Ω instead of 138.5 Ω.',
    'Forgetting why a 3-wire bridge needs small current (limit self-heating).'
  ]
});
