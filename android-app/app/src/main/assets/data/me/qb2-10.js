window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB2-Q10',
  unit: 'QB-2',
  code: 'QB2-Q10',
  marks: 7,
  title: 'Turbine Flow Meter (K-Factor & Pulse Output)',
  keywords: 'Turbine flow meter rotor blades straighteners swirl low friction bearings magnetic pick up coil reluctance pulse waveform Kflow Q = f/Kflow total volume N/Kflow',
  diagrams: [
    {
      title: 'Turbine Flow Meter Cutaway, Pick-Up Assembly & Pulse Readout',
      caption: 'Fig. 2.10: Axial housing with flanges, upstream/downstream flow straighteners, multi-blade rotor on bearings, magnetic pick-up coil, pulse waveform, and counter',
      drawSteps: [
        'Draw the flanged cylindrical meter housing with fluid flowing left to right.',
        'Place upstream and downstream honeycombed flow straightener vanes inside the ends to eliminate fluid swirl.',
        'Draw the central coaxial shaft on low-friction bearings carrying the angled multi-blade turbine rotor.',
        'Mount the external permanent magnet + magnetic pick-up coil directly above a rotor blade tip, connected to the right-side pulse waveform & digital counter panel.',
        'Label all 10+ specified elements cleanly with non-overlapping leader lines.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb210-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <pattern id="qb210-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">TURBINE FLOW METER (MAGNETIC PICK-UP &amp; K-FACTOR)</text>

        <!-- Step 1: Meter Housing & Pipe Flanges -->
        <g data-step="1">
          <rect x="164" y="182" width="16" height="202" fill="url(#qb210-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="528" y="182" width="16" height="202" fill="url(#qb210-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="180" y="210" width="348" height="16" fill="url(#qb210-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="180" y="340" width="348" height="16" fill="url(#qb210-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="180" y="226" width="348" height="114" fill="#ccfbf1" fill-opacity="0.45"/>
          <!-- Main Flow Arrows -->
          <line x1="112" y1="283" x2="178" y2="283" stroke="#0F766E" stroke-width="2.8" marker-end="url(#qb210-arr)"/>
          <line x1="532" y1="283" x2="588" y2="283" stroke="#0F766E" stroke-width="2.8" marker-end="url(#qb210-arr)"/>
        </g>

        <!-- Step 2: Upstream & Downstream Flow Straighteners -->
        <g data-step="2">
          <!-- Upstream Straightener Cone + Vanes -->
          <rect x="206" y="228" width="52" height="110" fill="#e2e8f0" fill-opacity="0.85" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="206" y1="252" x2="258" y2="252" stroke="#475569" stroke-width="1.8"/>
          <line x1="206" y1="283" x2="258" y2="283" stroke="#475569" stroke-width="1.8"/>
          <line x1="206" y1="314" x2="258" y2="314" stroke="#475569" stroke-width="1.8"/>

          <!-- Downstream Straightener Cone + Vanes -->
          <rect x="448" y="228" width="52" height="110" fill="#e2e8f0" fill-opacity="0.85" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="448" y1="252" x2="500" y2="252" stroke="#475569" stroke-width="1.8"/>
          <line x1="448" y1="283" x2="500" y2="283" stroke="#475569" stroke-width="1.8"/>
          <line x1="448" y1="314" x2="500" y2="314" stroke="#475569" stroke-width="1.8"/>
        </g>

        <!-- Step 3: Shaft, Low-Friction Bearings & Multi-Blade Rotor -->
        <g data-step="3">
          <!-- Central Shaft -->
          <rect x="284" y="275" width="138" height="16" rx="6" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Nose Cones / Bearing Housings -->
          <path d="M 284 268 Q 266 283 284 298 Z" fill="#64748b" stroke="#0f172a" stroke-width="1.6"/>
          <path d="M 422 268 Q 440 283 422 298 Z" fill="#64748b" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Jewel / Ball Bearings -->
          <circle cx="298" cy="283" r="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="408" cy="283" r="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Hub + Helical Rotor Blades -->
          <rect x="330" y="264" width="46" height="38" rx="4" fill="#d97706" fill-opacity="0.85" stroke="#0f172a" stroke-width="2"/>
          <polygon points="344,264 362,264 374,230 356,230" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
          <polygon points="344,302 362,302 374,336 356,336" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
          <line x1="336" y1="283" x2="370" y2="283" stroke="#78350f" stroke-width="2"/>
        </g>

        <!-- Step 4: Magnetic Pick-up Coil, Magnet, Pulse Waveform & Counter Panel -->
        <g data-step="4">
          <!-- Pick-up Boss on top of housing -->
          <rect x="336" y="138" width="42" height="72" rx="4" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <!-- Permanent Magnet core -->
          <rect x="348" y="142" width="18" height="34" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
          <text x="357" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">N</text>
          <text x="357" y="170" text-anchor="middle" font-size="10" font-weight="700" fill="#0284C7">S</text>
          <!-- Pick-up Coil windings -->
          <rect x="342" y="176" width="30" height="28" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
          <line x1="342" y1="184" x2="372" y2="184" stroke="#b45309" stroke-width="1.5"/>
          <line x1="342" y1="192" x2="372" y2="192" stroke="#b45309" stroke-width="1.5"/>
          <line x1="342" y1="200" x2="372" y2="200" stroke="#b45309" stroke-width="1.5"/>
          <!-- Wire from Coil to Signal/Counter Right Box -->
          <polyline points="378,162 460,162 460,136 606,136" fill="none" stroke="#0f172a" stroke-width="1.8"/>

          <!-- Right Panel: Pulse Waveform + Digital Counter + Equations -->
          <rect x="606" y="96" width="272" height="148" rx="10" fill="#f8fafc" stroke="#0F766E" stroke-width="1.8"/>
          <text x="742" y="118" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">Induced AC Pulse Waveform</text>
          <!-- Pulse train -->
          <line x1="624" y1="164" x2="860" y2="164" stroke="#94a3b8" stroke-width="1.2"/>
          <path d="M 628 164 L 642 134 L 652 192 L 664 164 L 690 164 L 704 134 L 714 192 L 726 164 L 752 164 L 766 134 L 776 192 L 788 164 L 814 164 L 828 134 L 838 192 L 850 164" fill="none" stroke="#0F766E" stroke-width="2.4"/>
          <text x="742" y="216" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Frequency f = Kflow &middot; Q</text>
          <text x="742" y="233" text-anchor="middle" font-size="10.5" fill="#475569">Each passing blade induces 1 pulse</text>

          <!-- Counter & Equations Box Bottom Right -->
          <rect x="606" y="264" width="272" height="236" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <rect x="626" y="282" width="232" height="54" rx="6" fill="#0f172a"/>
          <text x="742" y="305" text-anchor="middle" font-family="Consolas, monospace" font-size="13" font-weight="700" fill="#4ade80">RATE Q: f / Kflow</text>
          <text x="742" y="325" text-anchor="middle" font-family="Consolas, monospace" font-size="12" fill="#fde047">TOTAL VOL: N / Kflow</text>

          <text x="742" y="362" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">Pulse Counter &amp; K-Factor</text>
          <text x="742" y="388" text-anchor="middle" font-size="11.2">f = Kflow &middot; Q &rArr; Q = f / Kflow</text>
          <text x="742" y="410" text-anchor="middle" font-size="11.2">Total Volume = N / Kflow</text>
          <text x="742" y="438" text-anchor="middle" font-size="10.8" fill="#475569">Straighteners eliminate swirl error</text>
          <text x="742" y="460" text-anchor="middle" font-size="10.8" fill="#475569">Low-flow non-linearity due to</text>
          <text x="742" y="476" text-anchor="middle" font-size="10.8" fill="#475569">bearing friction &amp; magnetic drag</text>
        </g>

        <!-- Step 5: Non-Overlapping Labels (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="142" y1="98" x2="172" y2="184" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="86" width="126" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="79" y="102" text-anchor="middle">Housing &amp; Flanges</text>
          </g>
          <g class="svg-label-item">
            <line x1="142" y1="152" x2="218" y2="230" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="140" width="126" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="79" y="156" text-anchor="middle" fill="#0F766E">Upstream Straightener</text>
          </g>
          <g class="svg-label-item">
            <line x1="142" y1="242" x2="352" y2="246" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="230" width="126" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="79" y="246" text-anchor="middle" fill="#b45309">Rotor &amp; Blades</text>
          </g>
          <g class="svg-label-item">
            <line x1="142" y1="342" x2="298" y2="288" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="330" width="126" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="79" y="346" text-anchor="middle">Shaft &amp; Bearings</text>
          </g>
          <g class="svg-label-item">
            <line x1="150" y1="422" x2="470" y2="338" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="410" width="134" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="83" y="426" text-anchor="middle" fill="#0F766E">Downstream Straightener</text>
          </g>
          <g class="svg-label-item">
            <line x1="252" y1="110" x2="348" y2="150" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="166" y="86" width="126" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="229" y="102" text-anchor="middle" fill="#dc2626">Permanent Magnet</text>
          </g>
          <g class="svg-label-item">
            <line x1="366" y1="110" x2="358" y2="180" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="306" y="86" width="120" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="366" y="102" text-anchor="middle" fill="#b45309">Pick-Up Coil</text>
          </g>
          <g class="svg-label-item">
            <line x1="502" y1="110" x2="640" y2="136" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="440" y="86" width="124" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="502" y="102" text-anchor="middle" fill="#0F766E">Pulse Waveform</text>
          </g>
          <g class="svg-label-item">
            <line x1="742" y1="86" x2="742" y2="282" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="676" y="54" width="132" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="742" y="70" text-anchor="middle" fill="#0F766E">Pulse Counter (f, N)</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">EXAM SKETCH: TURBINE FLOW METER</text>
        <rect x="90" y="210" width="460" height="140" fill="none" stroke="#0f172a" stroke-width="2.5"/>
        <rect x="120" y="220" width="60" height="120" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="460" y="220" width="60" height="120" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
        <line x1="220" y1="280" x2="420" y2="280" stroke="#0f172a" stroke-width="4"/>
        <rect x="295" y="260" width="50" height="40" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <polygon points="310,260 330,260 340,220 320,220" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <polygon points="310,300 330,300 340,340 320,340" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <rect x="302" y="128" width="36" height="82" fill="#fee2e2" stroke="#0f172a" stroke-width="2"/>
        <polyline points="338,160 610,160" fill="none" stroke="#0f172a" stroke-width="2"/>
        <rect x="610" y="130" width="210" height="90" fill="none" stroke="#0f172a" stroke-width="2"/>
        <text x="715" y="180" text-anchor="middle" font-size="14" font-weight="700">Pulse Counter</text>
        <text x="320" y="112" text-anchor="middle" font-size="13" font-weight="700">Pick-Up Coil + Magnet</text>
        <text x="150" y="380" text-anchor="middle" font-size="13" font-weight="600">Straighteners</text>
        <text x="320" y="395" text-anchor="middle" font-size="13" font-weight="600">Rotor &amp; Low-Friction Bearings</text>
        <text x="715" y="280" text-anchor="middle" font-size="15" font-weight="700">f = Kflow &middot; Q | Q = f / Kflow</text>
        <text x="715" y="310" text-anchor="middle" font-size="14" font-weight="600">Total Volume = N / Kflow</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Construction & Role of Straighteners',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle (Angular Velocity Proportional to Flow):</strong> Fluid flowing axially through a meter housing strikes an angled multi-blade rotor mounted freely on low-friction bearings, spinning the rotor at an angular speed directly proportional to average fluid velocity (and thus volumetric flow rate <em>Q</em>).
        </div>
        <h4>Construction</h4>
        <ul>
          <li><strong>Pipe Housing &amp; Flanges:</strong> Non-magnetic stainless-steel tubular body bolted directly between pipeline flanges.</li>
          <li><strong>Upstream &amp; Downstream Flow Straighteners:</strong> Multi-vane guide grids fitted before and after the rotor to <strong>remove swirl and rotation</strong> from incoming flow (swirl would otherwise add to or subtract from true rotor speed) and straighten exit flow.</li>
          <li><strong>Multi-Blade Rotor &amp; Bearings:</strong> Helically pitched ferromagnetic stainless blades spinning on tungsten-carbide or jewel ball bearings.</li>
          <li><strong>Magnetic Pick-up Coil &amp; Pulse Counter:</strong> External permanent magnet + sensing coil mounted through the housing wall directly above the blade tips, wired to an electronic frequency/totaliser counter.</li>
        </ul>
      `
    },
    {
      heading: '2. Working, Pulse Equations, K-Factor & Low-Flow Limit',
      icon: '&#129518;',
      html: `
        <ol>
          <li>Straightened fluid spins the turbine rotor; each ferromagnetic blade tip sweeps past the magnetic pick-up coil, momentarily altering the magnetic circuit reluctance.</li>
          <li>The sudden flux change induces one sharp voltage pulse per blade passage.</li>
          <li>Counting <strong>pulse frequency f</strong> yields instantaneous flow rate, while counting <strong>total pulses N</strong> yields cumulative batch volume.</li>
        </ol>
        <div class="me-eq">
          Pulse Frequency: &nbsp; <strong>f = K<sub>flow</sub> &middot; Q</strong> &nbsp;&rArr;&nbsp; Volumetric Rate: &nbsp; <strong>Q = <span class="me-frac"><span class="me-num">f</span><span class="me-den">K<sub>flow</sub></span></span></strong><br>
          Total Batch Volume: &nbsp; <strong>Total Volume = <span class="me-frac"><span class="me-num">N</span><span class="me-den">K<sub>flow</sub></span></span></strong>
        </div>
        <ul>
          <li><strong>K-Factor Calibration:</strong> Every turbine meter carries a unique calibration constant <strong>K<sub>flow</sub></strong> (pulses per unit volume, e.g., pulses/litre), determined experimentally by passing a known metered volume; it stays constant across the linear operating range.</li>
          <li><strong>Low-Flow Non-Linear Limit:</strong> At very small flow rates, mechanical <strong>bearing friction and magnetic drag</strong> from the pick-up retard rotor speed, making the <em>Q vs. f</em> response non-linear below minimum rated flow.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Very high accuracy and repeatability, fast dynamic response to flow transients, wide linear flow range, and direct noise-immune <strong>digital pulse output</strong> ready for PLCs and batch counters.</div>
        <div class="block-lim"><strong>Limitations:</strong> Rotating bearings suffer wear over time (overspeeding on gas pockets ruins bearings), requires clean filtered fluids, calibration depends on fluid viscosity, contains moving parts, introduces moderate pressure drop, and carries higher initial cost.</div>
        <p><strong>Applications:</strong> Aircraft fuel management systems, petroleum/oil <strong>custody transfer</strong> pipelines, industrial water batching, and precision natural gas metering.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Working:</strong> Rotor speed &prop; fluid velocity; each blade alters reluctance -> induces 1 electrical pulse.',
      '<strong>Straighteners:</strong> Eliminate incoming swirl that would artificially speed up or slow down the rotor.',
      '<strong>Low-Flow Limit:</strong> Bearing friction + magnetic drag cause non-linearity at very small flow rates.'
    ],
    equations: 'f = Kflow·Q | Flow Rate Q = f / Kflow | Total Volume = N / Kflow',
    bullets: [
      'High accuracy, fast response, digital output; Kflow calibrated per meter with known volume.',
      'Clean fluids only; bearings wear; sensitive to viscosity changes.'
    ]
  },
  memory: {
    mnemonic: 'Spin, pulse, count: Q = f/K.',
    expansion: [
      'Spin: straightened fluid spins low-friction rotor proportional to velocity',
      'Pulse: each blade cutting the pick-up reluctance generates 1 pulse (frequency f)',
      'Count: divide frequency by meter Kflow for Q, or total N by Kflow for batch volume'
    ],
    story: 'Think of a bicycle speedometer magnet clicking past a fork sensor every wheel turn—faster flow spins the blades faster, sending more clicks per second (f = Kflow·Q)!',
    flow: 'Straighteners (no swirl) -> Rotor Spins -> Reluctance Pulse f -> Q = f/Kflow',
    revise30s: [
      'Total Volume = N / Kflow; Kflow calibrated per meter.',
      'Low-flow non-linearity comes from bearing friction + magnetic drag.',
      'Uses: aircraft fuel, oil custody transfer, water/gas metering.'
    ]
  },
  flashcards: [
    { front: 'State the turbine meter formulas for flow rate Q and total batch volume.', back: 'f = Kflow·Q so Q = f / Kflow; Total Volume = N / Kflow where N is total pulses and Kflow is pulses per unit volume.' },
    { front: 'Why are upstream flow straighteners essential in a turbine flow meter?', back: 'They remove fluid swirl/vortex rotation, which would otherwise add to or subtract from rotor speed and corrupt the K-factor.' },
    { front: 'What causes a turbine flow meter to become non-linear at very low flows?', back: 'Mechanical bearing friction and magnetic drag from the pick-up become large relative to weak fluid torque.' }
  ],
  quiz: [
    {
      q: 'If a turbine flow meter has Kflow = 200 pulses/L and counts N = 10,000 pulses in a batch, what volume passed?',
      options: ['20 L', '50 L', '200 L', '500 L'],
      answer: 1,
      explain: 'Total Volume = N / Kflow = 10,000 / 200 = 50 L.'
    },
    {
      q: 'How does each rotor blade generate a signal in a magnetic pick-up turbine meter?',
      options: ['Via thermal cooling of a hot wire', 'By changing magnetic circuit reluctance to induce a voltage pulse', 'By varying orifice pressure drop', 'By changing electrolyte conductivity'],
      answer: 1,
      explain: 'Passing ferromagnetic blade tips vary reluctance past the coil, inducing a pulse per blade.'
    }
  ],
  selfTest: [
    { q: 'Explain the construction and reluctance-pulse principle of a turbine flow meter.', a: 'A flanged housing holds upstream/downstream straighteners and a multi-blade rotor on low-friction bearings under a magnetic pick-up coil. Each passing blade changes reluctance, inducing frequency f = Kflow·Q.' },
    { q: 'Explain flow straighteners, K-factor calibration, and low-flow non-linearity.', a: 'Straighteners remove swirl; Kflow is pulses/volume calibrated by passing a known volume; at very low flows bearing friction and magnetic drag make output non-linear.' },
    { q: 'List four advantages, four limitations, and three applications of turbine flow meters.', a: 'Merits: high accuracy/repeatability, fast response, wide range, digital pulse output. Limits: bearing wear, clean fluid needed, viscosity sensitive, moving parts/cost. Uses: aircraft fuel, oil custody transfer, water/gas metering.' }
  ],
  commonMistakes: [
    'Omitting upstream/downstream flow straighteners from the sketch and explanation.',
    'Confusing Kflow (pulses per unit volume) with orifice discharge coefficient Cd.',
    'Forgetting why low-flow accuracy degrades (bearing friction + magnetic drag).'
  ]
});
