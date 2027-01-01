window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q6',
  unit: 'QB-3',
  code: 'QB3-Q6',
  marks: 7,
  title: 'Comparison: Thermocouple vs. RTD',
  keywords: 'Thermocouple versus RTD Seebeck active passive Pt100 0.385 ohm/C linearity response self heating cold junction 2 3 4 wire bridge drift stability',
  diagrams: [
    {
      title: 'Thermocouple Circuit vs. 3-Wire RTD Wheatstone Bridge Comparison',
      caption: 'Fig. 3.6: Side-by-side comparison of (a) Active Thermocouple loop with CJC/ice bath vs (b) Passive RTD inside a 3-wire Wheatstone bridge with lead compensation',
      drawSteps: [
        'Draw Circuit (a) on top-left: Active Thermocouple A/B generating emf directly from T1 − T2 into mV meter with zero external power supply.',
        'Draw Circuit (b) on top-right: Passive RTD in a 3-wire Wheatstone bridge excited by DC supply Vs, showing galvanometer G and matched lead wires r1, r2 cancelling in adjacent arms.',
        'Add the crisp 10-point comparison matrix panel across the lower half.',
        'Add 9+ non-overlapping labels clearly.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb306-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">THERMOCOUPLE (ACTIVE) VERSUS RTD (PASSIVE BRIDGE)</text>

        <!-- Step 1: Active Thermocouple Circuit (Top Left) -->
        <g data-step="1">
          <rect x="180" y="50" width="286" height="224" rx="10" fill="#fef3c7" fill-opacity="0.35" stroke="#d97706" stroke-width="1.8"/>
          <text x="323" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">(a) Thermocouple (Active)</text>

          <circle cx="222" cy="144" r="7" fill="#dc2626"/>
          <text x="222" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">T1</text>
          <polyline points="222,144 334,114 414,114 414,132" fill="none" stroke="#d97706" stroke-width="2.8"/>
          <polyline points="222,144 320,176" fill="none" stroke="#0284C7" stroke-width="2.8" stroke-dasharray="5,2"/>
          <rect x="298" y="162" width="44" height="32" fill="#e0f2fe" stroke="#0284C7"/>
          <text x="320" y="206" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Ref Jct T2</text>
          <polyline points="320,176 414,176 414,160" fill="none" stroke="#0f172a" stroke-width="2"/>
          <circle cx="414" cy="146" r="18" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
          <text x="414" y="151" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">mV</text>

          <text x="323" y="234" text-anchor="middle" font-size="10.5" font-weight="700">Self-generating (&Delta;T &rarr; tens &mu;V/&deg;C)</text>
          <text x="323" y="254" text-anchor="middle" font-size="10" fill="#475569">No external power; reads T1 &minus; T2</text>
        </g>

        <!-- Step 2: Passive 3-Wire RTD Wheatstone Bridge (Top Right) -->
        <g data-step="2">
          <rect x="480" y="50" width="398" height="224" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="679" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">(b) RTD in 3-Wire Wheatstone Bridge (Passive)</text>

          <!-- Diamond Bridge Nodes: Top(612,92), Left(552,148), Bottom(612,204), Right(672,148) -->
          <polygon points="612,92 672,148 612,204 552,148" fill="none" stroke="#0f172a" stroke-width="2"/>
          <!-- Resistors R1, R2, R3 on left/top-right -->
          <rect x="570" y="106" width="22" height="10" transform="rotate(-43 581 111)" fill="#ffffff" stroke="#0f172a"/>
          <text x="560" y="106" font-size="10" font-weight="700">R1</text>
          <rect x="630" y="106" width="22" height="10" transform="rotate(43 641 111)" fill="#ffffff" stroke="#0f172a"/>
          <text x="656" y="106" font-size="10" font-weight="700">R2</text>
          <rect x="570" y="172" width="22" height="10" transform="rotate(43 581 177)" fill="#ffffff" stroke="#0f172a"/>
          <text x="556" y="192" font-size="10" font-weight="700">R3</text>

          <!-- Galvanometer G across middle (552 to 672) -->
          <line x1="552" y1="148" x2="672" y2="148" stroke="#0f172a" stroke-width="1.6"/>
          <circle cx="612" cy="148" r="14" fill="#ffffff" stroke="#0F766E" stroke-width="2"/>
          <text x="612" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">G</text>

          <!-- Supply Vs on top & bottom -->
          <polyline points="612,92 508,92 508,136" fill="none" stroke="#0f172a" stroke-width="1.6"/>
          <polyline points="612,204 508,204 508,162" fill="none" stroke="#0f172a" stroke-width="1.6"/>
          <circle cx="508" cy="149" r="14" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <text x="508" y="153" text-anchor="middle" font-size="10.5" font-weight="700">Vs</text>

          <!-- 3 Leads out to Remote RTD Sensor Bulb at x=780..850 -->
          <line x1="672" y1="148" x2="778" y2="132" stroke="#b45309" stroke-width="2"/>
          <line x1="612" y1="204" x2="778" y2="174" stroke="#0284C7" stroke-width="2"/>
          <polyline points="672,148 730,188 778,190" fill="none" stroke="#475569" stroke-width="1.8" stroke-dasharray="3,2"/>
          <rect x="778" y="124" width="66" height="72" rx="8" fill="#ccfbf1" stroke="#0F766E" stroke-width="2"/>
          <text x="811" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">Pt100</text>
          <text x="811" y="172" text-anchor="middle" font-size="9.5">R(t)</text>

          <text x="679" y="236" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">Leads r1, r2 in opposite arms cancel!</text>
          <text x="679" y="254" text-anchor="middle" font-size="10" fill="#475569">Needs excitation; reads absolute element T</text>
        </g>

        <!-- Step 3: 10-Point Comparison Summary Card (Bottom) -->
        <g data-step="3">
          <rect x="180" y="292" width="698" height="236" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
          <text x="529" y="316" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Key Selection &amp; Comparison Summary (Thermocouple vs RTD)</text>
          <text x="198" y="346" font-size="11" font-weight="700" fill="#b45309">&bull; Principle &amp; Excitation: Seebeck active vs R=R0(1+&alpha;&Delta;t) passive</text>
          <text x="198" y="370" font-size="11">&bull; Range: TC (&minus;200 to 1600 &deg;C+) vs RTD (&minus;200 to 850 &deg;C)</text>
          <text x="198" y="394" font-size="11">&bull; Accuracy &amp; Linearity: RTD high &amp; good linearity vs TC moderate/non-linear</text>
          <text x="198" y="418" font-size="11">&bull; Reference &amp; Self-Heating: TC needs CJC (zero self-heat) vs RTD no CJC (has I&sup2;R heat)</text>
          <text x="198" y="442" font-size="11">&bull; Drift &amp; Response: TC faster, drifts via oxidation vs Pt RTD slower, ultra-stable</text>
          <text x="198" y="466" font-size="11">&bull; Cost &amp; Wiring: TC cheap/rugged (extension wire) vs RTD costlier/delicate (2/3/4 wire)</text>
          <text x="198" y="494" font-size="11.2" font-weight="700" fill="#0F766E">&bull; Rule: TC &rarr; Furnaces/Exhausts (&gt;850 &deg;C, fast) | RTD &rarr; Labs/Pharma/Food (Precision)</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels (Left Column x=16..164) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="164" y1="86" x2="222" y2="140" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="74" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="90" text-anchor="middle" fill="#dc2626">TC Measuring Jct T1</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="138" x2="310" y2="174" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="126" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="142" text-anchor="middle" fill="#0284C7">Reference Junction T2</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="190" x2="398" y2="152" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="178" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="194" text-anchor="middle" fill="#b45309">TC Millivoltmeter (mV)</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="242" x2="494" y2="152" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="230" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="246" text-anchor="middle">RTD Bridge Supply Vs</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="306" x2="612" y2="162" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="294" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="310" text-anchor="middle" fill="#0F766E">Bridge Galvanometer G</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="364" x2="728" y2="146" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="352" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="368" text-anchor="middle">3-Wire Lead Balance</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="420" x2="780" y2="174" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="408" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="424" text-anchor="middle" fill="#0F766E">Passive Pt100 Element</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="478" x2="196" y2="478" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="466" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="482" text-anchor="middle">10-Point Selection Guide</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: THERMOCOUPLE vs 3-WIRE RTD BRIDGE</text>
        <rect x="60" y="70" width="350" height="220" fill="none" stroke="#0f172a" stroke-width="2"/><text x="235" y="96" text-anchor="middle" font-weight="700">Thermocouple Circuit (Active)</text>
        <circle cx="110" cy="180" r="6" fill="#dc2626"/>
        <polyline points="110,180 240,145 340,145 340,215 240,215 110,180" fill="none" stroke="#0f172a" stroke-width="2"/>
        <circle cx="340" cy="180" r="18" fill="#ffffff" stroke="#0f172a" stroke-width="2"/><text x="340" y="185" text-anchor="middle" font-weight="700">mV</text>
        <text x="235" y="264" text-anchor="middle">Cold Ref Needed | Fast | -200..1600+&deg;C</text>
        <rect x="450" y="70" width="390" height="220" fill="none" stroke="#0f172a" stroke-width="2"/><text x="645" y="96" text-anchor="middle" font-weight="700">3-Wire RTD Bridge (Passive)</text>
        <polygon points="590,115 650,175 590,235 530,175" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="530" y1="175" x2="650" y2="175" stroke="#0f172a" stroke-width="1.6"/>
        <circle cx="590" cy="175" r="12" fill="#ffffff" stroke="#0f172a"/><text x="590" y="179" text-anchor="middle" font-weight="700">G</text>
        <line x1="650" y1="175" x2="770" y2="155" stroke="#0f172a" stroke-width="2"/>
        <line x1="650" y1="175" x2="770" y2="175" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,2"/>
        <line x1="590" y1="235" x2="770" y2="195" stroke="#0f172a" stroke-width="2"/>
        <rect x="770" y="145" width="46" height="60" fill="#ccfbf1" stroke="#0F766E"/><text x="793" y="180" text-anchor="middle" font-weight="700">RTD</text>
        <text x="645" y="264" text-anchor="middle">Needs Excitation | Accurate | -200..850&deg;C</text>
        <text x="450" y="385" text-anchor="middle" font-size="14" font-weight="700">TC: Cheap, rugged, microvolts, oxidises/drifts | RTD: Pt100 0.385 &Omega;/&deg;C, linear, stable, 2/3/4 wires</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Fundamental Difference & 10-Point Comparison Table',
      icon: '&#128202;',
      html: `
        <div class="block-def">
          <strong>Core Contrast:</strong> A <strong>Thermocouple</strong> is an <em>active</em> sensor that generates its own voltage from a junction temperature difference (<em>T<sub>1</sub> &minus; T<sub>2</sub></em>), whereas an <strong>RTD</strong> is a <em>passive</em> sensor whose electrical resistance rises linearly with absolute element temperature and requires an external bridge supply.
        </div>
        <table>
          <thead><tr><th>Comparison Point</th><th>Thermocouple</th><th>RTD (Resistance Temp. Detector)</th></tr></thead>
          <tbody>
            <tr><td><strong>Principle</strong></td><td>Seebeck effect (emf from &Delta;T)</td><td><em>R = R<sub>0</sub>(1 + &alpha;&Delta;t)</em></td></tr>
            <tr><td><strong>Sensor Type</strong></td><td>Active (self-generating)</td><td>Passive (needs external excitation)</td></tr>
            <tr><td><strong>Temperature Range</strong></td><td>&minus;200 to +1600 &deg;C+</td><td>&minus;200 to +850 &deg;C</td></tr>
            <tr><td><strong>Accuracy &amp; Stability</strong></td><td>Moderate accuracy; oxidises/drifts</td><td>Very high accuracy and long-term stability</td></tr>
            <tr><td><strong>Sensitivity</strong></td><td>Tens of &mu;V/&deg;C (low signal)</td><td>~0.385 &Omega;/&deg;C (for Pt100)</td></tr>
            <tr><td><strong>Linearity</strong></td><td>Poorer (curved)</td><td>Good (nearly linear)</td></tr>
            <tr><td><strong>Speed of Response</strong></td><td>Very fast (tiny bead junction)</td><td>Slower (sheathed coil mass)</td></tr>
            <tr><td><strong>Reference Junction</strong></td><td>Strictly required (ice bath / CJC)</td><td>Not required</td></tr>
            <tr><td><strong>Self-Heating Error</strong></td><td>None (zero bias current)</td><td>Present due to <em>I<sup>2</sup>R</em> bridge current</td></tr>
            <tr><td><strong>Cost &amp; Ruggedness</strong></td><td>Cheap, mechanically rugged</td><td>Costlier, delicate against heavy vibration</td></tr>
          </tbody>
        </table>
      `
    },
    {
      heading: '2. Wiring, Drift & Selection Criteria',
      icon: '&#129518;',
      html: `
        <ul>
          <li><strong>Wiring Configurations:</strong> Thermocouples require matched <strong>compensating extension wire</strong> right back to the reference terminals; RTDs employ <strong>2-wire, 3-wire, or 4-wire</strong> bridges—4-wire provides complete cancellation of lead resistance errors.</li>
          <li><strong>Absolute vs. Differential Reading:</strong> A thermocouple measures only temperature difference relative to its reference junction, while an RTD senses absolute temperature directly at the platinum winding.</li>
          <li><strong>Long-Term Drift:</strong> Thermocouples suffer gradual calibration drift through oxidation and chemical contamination; platinum RTDs remain remarkably stable over years.</li>
          <li><strong>How to Choose:</strong> Pick a <strong>Thermocouple</strong> for extreme temperatures (&gt;850 &deg;C), high shock, and rapid response (furnaces, turbine exhausts); pick an <strong>RTD</strong> when precision, repeatability, and stability dominate (laboratories, pharmaceuticals, food processing).</li>
        </ul>
      `
    },
    {
      heading: '3. Practical Circuit Notes',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>3-Wire RTD Bridge Advantage:</strong> Placing one equal extension lead in each of two adjacent bridge arms automatically balances out lead resistance variations caused by ambient cable temperature swings.</div>
        <div class="block-lim"><strong>Thermocouple Trap:</strong> Extending thermocouple runs with ordinary copper wire introduces an uncompensated secondary thermocouple junction at the splice, corrupting the reading.</div>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Active vs Passive:</strong> TC generates own μV/°C emf (needs CJC); Pt100 RTD changes ~0.385 Ω/°C (needs power).',
      '<strong>Wiring:</strong> TC uses matched extension leads; RTD uses 2, 3, or 4 wires (4-wire cancels leads completely).',
      '<strong>Drift vs Stability:</strong> TC drifts via oxidation; Pt RTD stays highly stable and linear.'
    ],
    equations: 'TC: Tens μV/°C (-200..1600+ °C) | Pt100 RTD: ~0.385 Ω/°C (-200..850 °C)',
    bullets: [
      'Choose TC for high temp, fast response, low cost (furnaces, exhausts).',
      'Choose RTD for accuracy, linearity, stability (labs, pharma, food).'
    ]
  },
  memory: {
    mnemonic: 'TC: Tough and Hot; RTD: Right and Steady.',
    expansion: [
      'TC = Tough and Hot (rugged, cheap, fast, measures up to 1600 °C+ in furnaces)',
      'RTD = Right and Steady (accurate, linear, low drift in labs/pharma/food up to 850 °C)',
      'TC needs cold junction compensation (zero self-heat); RTD needs 3/4-wire bridge supply (has self-heat)'
    ],
    story: 'Think of a Thermocouple as a tough desert sprinter (fast & handles extreme fire, needs reference water) and an RTD as a precision lab scientist (steady, honest, zero drift)!',
    flow: 'High Temp / Shock -> Thermocouple (Active) | Precision / Stability -> RTD (Passive Bridge)',
    revise30s: [
      'TC measures T1 − T2; RTD measures absolute winding temperature.',
      'RTD uses 2/3/4-wire compensation; TC uses matched extension wire.',
      'TC has no self-heating; RTD needs low bridge current to limit I²R self-heat.'
    ]
  },
  flashcards: [
    { front: 'Compare Thermocouple and RTD across Sensitivity, Reference Junction, Self-Heating, and Wiring.', back: 'TC: tens of μV/°C, CJC required, zero self-heating, matched extension wire. RTD: ~0.385 Ω/°C (Pt100), no CJC, self-heating present, 2/3/4-wire bridge.' },
    { front: 'When should you select a Thermocouple vs an RTD in an engineering plant?', back: 'Select Thermocouple above 850 °C, under vibration, or for fast response (furnaces, exhausts). Select RTD for highest accuracy, linearity, and stability (labs, pharma, food).' },
    { front: 'Why do thermocouples drift faster than platinum RTDs?', back: 'Base-metal thermocouple junctions undergo high-temperature oxidation and chemical contamination, whereas encapsulated platinum RTDs remain inert and stable.' }
  ],
  quiz: [
    {
      q: 'Which statement accurately describes self-heating and cold-junction compensation (CJC)?',
      options: ['Thermocouple has self-heating and needs no CJC', 'RTD needs CJC and generates its own voltage', 'Thermocouple needs CJC with zero self-heating; RTD needs no CJC but exhibits I²R self-heating', 'Neither requires CJC or power'],
      answer: 2,
      explain: 'A thermocouple is passive-free (active emf) requiring CJC, while an excited RTD dissipates I²R self-heating with no CJC.'
    },
    {
      q: 'Which wire configuration provides the best lead-resistance cancellation for an industrial RTD?',
      options: ['Single-wire', '2-wire', '4-wire Kelvin connection', 'Ordinary bare copper thermocouple wire'],
      answer: 2,
      explain: 'A 4-wire RTD separates current excitation from voltage sense leads, completely eliminating lead error.'
    }
  ],
  selfTest: [
    { q: 'Present all 10 comparison points contrasting a Thermocouple and an RTD.', a: 'Principle (Seebeck vs R0(1+αΔt)), active vs passive, range (-200..1600+ vs -200..850 °C), accuracy, sensitivity (μV/°C vs 0.385 Ω/°C), linearity, response, CJC, self-heating, cost/ruggedness.' },
    { q: 'Compare wiring, drift, absolute vs differential sensing, and industrial applications.', a: 'TC uses extension wire, drifts via oxidation, reads ΔT (furnaces/exhausts). RTD uses 2/3/4 wires, stays stable, reads absolute T (labs/pharma/food).' },
    { q: 'Explain how a 3-wire Wheatstone bridge compensates RTD lead wire resistance.', a: 'Equal extension leads sit in adjacent bridge arms so ambient lead resistance shifts cancel out across the galvanometer.' }
  ],
  commonMistakes: [
    'Writing that an RTD requires cold-junction compensation or is self-generating.',
    'Writing 0.385 mV/°C for Pt100 instead of 0.385 Ω/°C.',
    'Drawing a 2-wire RTD bridge instead of showing 3-wire lead cancellation.'
  ]
});
