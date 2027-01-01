window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q14',
  unit: 'QB-3',
  code: 'QB3-Q14',
  marks: 7,
  title: 'Bubbler (Air-Purge) Liquid Level System',
  keywords: 'Bubbler air purge dip tube notched rotameter regulator filter back pressure p = rho g h small steady flow friction drop 15 kPa 1.53 m sewage corrosive slurry',
  diagrams: [
    {
      title: 'Bubbler (Air-Purge) Level Measurement System',
      caption: 'Fig. 3.14: Clean compressed air supply through filter, pressure regulator, purge rotameter and notched dip tube bubbling slowly near tank bottom with calibrated back-pressure gauge',
      drawSteps: [
        'Draw the open/vented tank holding corrosive/slurry liquid of height h above the submerged notched tip of the dip tube.',
        'Draw the clean air purge supply train on top: Air Supply -> Filter -> Pressure Regulator -> Rotameter (tiny steady bubble rate).',
        'Connect the dip tube down near the tank bottom with rising air bubbles escaping from its notched V-end, and tee off to the back-pressure gauge calibrated in level.',
        'Add the formula box (p = ρgh, 15 kPa -> 1.53 m example, why small flow stops line friction drop) and closed-tank DP connection note.',
        'Place all 10+ specified labels cleanly without overlaps.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb314-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">BUBBLER (AIR-PURGE) LIQUID LEVEL SYSTEM</text>

        <!-- Step 1: Purge Air Conditioning Train (Top x=185..710) -->
        <g data-step="1">
          <!-- Compressed Air Supply In -->
          <line x1="184" y1="112" x2="232" y2="112" stroke="#0284C7" stroke-width="2.8" marker-end="url(#qb314-arr)"/>
          <text x="208" y="96" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0284C7">Air (&gt;max head)</text>

          <!-- Air Filter -->
          <rect x="234" y="92" width="44" height="40" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <line x1="242" y1="126" x2="270" y2="98" stroke="#64748b" stroke-width="1.6" stroke-dasharray="3,2"/>
          <text x="256" y="148" text-anchor="middle" font-size="10" font-weight="700">Filter</text>

          <!-- Pipe to Pressure Regulator -->
          <line x1="278" y1="112" x2="314" y2="112" stroke="#0284C7" stroke-width="2.4"/>
          <polygon points="314,96 354,96 344,128 324,128" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
          <line x1="334" y1="84" x2="334" y2="96" stroke="#0f172a" stroke-width="2"/>
          <text x="334" y="148" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309">Regulator</text>

          <!-- Pipe to Rotameter / Flow Restrictor -->
          <line x1="354" y1="112" x2="404" y2="112" stroke="#0284C7" stroke-width="2.4"/>
          <polygon points="404,88 432,88 424,136 412,136" fill="#ccfbf1" stroke="#0F766E" stroke-width="2"/>
          <circle cx="418" cy="112" r="5" fill="#d97706"/>
          <text x="418" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#0F766E">Rotameter</text>

          <!-- Pipe onward to Dip Tube Tee & Pressure Gauge -->
          <polyline points="432,112 528,112 528,452" fill="none" stroke="#0284C7" stroke-width="3"/>
          <!-- Tee branch upward to Calibrated Level Pressure Gauge -->
          <line x1="478" y1="112" x2="478" y2="86" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="478" cy="64" r="22" fill="#ffffff" stroke="#dc2626" stroke-width="2.4"/>
          <text x="478" y="68" text-anchor="middle" font-size="11.5" font-weight="700" fill="#dc2626">PG (h)</text>
        </g>

        <!-- Step 2: Tank, Vent, Liquid, Notched Dip Tube & Bubbles -->
        <g data-step="2">
          <!-- Open/Vented Process Tank -->
          <rect x="444" y="180" width="218" height="304" fill="#ffffff" stroke="#0f172a" stroke-width="2.6"/>
          <!-- Top Vent Nozzle -->
          <rect x="614" y="154" width="16" height="26" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <text x="646" y="168" font-size="10.5" font-weight="700" fill="#475569">Vent</text>

          <!-- Liquid filling Tank up to y=264 -->
          <rect x="447" y="264" width="212" height="218" fill="#ccfbf1" fill-opacity="0.72"/>
          <line x1="447" y1="264" x2="659" y2="264" stroke="#0F766E" stroke-width="2"/>

          <!-- Dip Tube plunging near tank bottom with V-notched tip at y=452 -->
          <rect x="523" y="180" width="10" height="272" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>
          <!-- V-Notch Tip -->
          <polygon points="523,452 528,442 533,452" fill="#ffffff" stroke="#0f172a" stroke-width="1.2"/>

          <!-- Rising Gas Bubbles from Notched Tip -->
          <circle cx="528" cy="430" r="4" fill="#ffffff" stroke="#0284C7" stroke-width="1.6"/>
          <circle cx="522" cy="404" r="4.5" fill="#ffffff" stroke="#0284C7" stroke-width="1.6"/>
          <circle cx="534" cy="376" r="5" fill="#ffffff" stroke="#0284C7" stroke-width="1.6"/>
          <circle cx="524" cy="346" r="4.5" fill="#ffffff" stroke="#0284C7" stroke-width="1.6"/>
          <circle cx="532" cy="316" r="5" fill="#ffffff" stroke="#0284C7" stroke-width="1.6"/>
          <circle cx="528" cy="286" r="5.5" fill="#ffffff" stroke="#0284C7" stroke-width="1.6"/>

          <!-- Head Dimension h from Tip to Liquid Surface -->
          <line x1="598" y1="266" x2="598" y2="450" stroke="#dc2626" stroke-width="2.2" marker-start="url(#qb314-arr)" marker-end="url(#qb314-arr)"/>
          <line x1="536" y1="452" x2="612" y2="452" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
          <text x="614" y="366" font-size="13" font-weight="700" fill="#dc2626">h</text>
        </g>

        <!-- Step 3: Physics, Numerical Example & Flow Note Card (Right Panel) -->
        <g data-step="3">
          <rect x="682" y="106" width="198" height="378" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="781" y="132" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">Purge Principles</text>
          <text x="781" y="160" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">p = &rho; &middot; g &middot; h</text>
          <text x="781" y="182" text-anchor="middle" font-size="10.5" fill="#475569">Back-pressure = static head</text>

          <line x1="696" y1="198" x2="866" y2="198" stroke="#cbd5e1"/>
          <text x="694" y="220" font-size="10.5" font-weight="700" fill="#0F766E">Why Slow Bubble Rate?</text>
          <text x="694" y="236" font-size="10">Low steady purge flow keeps</text>
          <text x="694" y="250" font-size="10">tube friction drop negligible,</text>
          <text x="694" y="264" font-size="10">so PG reads pure &rho;gh head.</text>

          <text x="694" y="294" font-size="10.5" font-weight="700" fill="#b45309">Key Design Rules:</text>
          <text x="694" y="310" font-size="10">&bull; Supply P &gt; max tank head</text>
          <text x="694" y="326" font-size="10">&bull; Notched tip = even bubbles</text>
          <text x="694" y="342" font-size="10">&bull; Closed tank &rarr; DP cell</text>

          <rect x="694" y="366" width="174" height="98" rx="6" fill="#ffffff" stroke="#0F766E" stroke-width="1.4"/>
          <text x="781" y="388" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">Worked Example</text>
          <text x="781" y="410" text-anchor="middle" font-size="10.5">Back-pressure p = 15 kPa</text>
          <text x="781" y="428" text-anchor="middle" font-size="10.5">Water (&rho; = 1000 kg/m&sup3;)</text>
          <text x="781" y="448" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">h = 15000/9810 &asymp; 1.53 m</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels Left Column (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="168" y1="74" x2="210" y2="108" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="62" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="78" text-anchor="middle" fill="#0284C7">Clean Air Supply &amp; Filter</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="126" x2="314" y2="116" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="114" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="130" text-anchor="middle" fill="#b45309">Pressure Regulator</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="178" x2="404" y2="122" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="166" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="182" text-anchor="middle" fill="#0F766E">Purge Rotameter</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="230" x2="456" y2="68" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="218" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="234" text-anchor="middle" fill="#dc2626">Back-Pressure Gauge</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="286" x2="523" y2="236" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="274" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="290" text-anchor="middle">Submerged Dip Tube</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="342" x2="444" y2="338" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="330" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="346" text-anchor="middle" fill="#0F766E">Tank, Liquid &amp; Vent</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="398" x2="524" y2="398" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="386" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="402" text-anchor="middle" fill="#0284C7">Slow Escaping Bubbles</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="454" x2="528" y2="452" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="442" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="92" y="458" text-anchor="middle" fill="#dc2626">Notched Tip &amp; Height h</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: BUBBLER (AIR-PURGE) LEVEL SYSTEM</text>
        <line x1="70" y1="120" x2="140" y2="120" stroke="#0f172a" stroke-width="2"/><text x="105" y="106" text-anchor="middle" font-size="11">Air Supply</text>
        <rect x="140" y="100" width="55" height="40" fill="none" stroke="#0f172a"/><text x="167" y="124" text-anchor="middle" font-size="11">Filter</text>
        <rect x="220" y="100" width="75" height="40" fill="none" stroke="#0f172a"/><text x="257" y="124" text-anchor="middle" font-size="11">Regulator</text>
        <polygon points="325,95 360,95 352,145 333,145" fill="#ccfbf1" stroke="#0f172a"/><text x="342" y="165" text-anchor="middle" font-size="11">Rotameter</text>
        <polyline points="195,120 220,120" stroke="#0f172a" stroke-width="2"/><polyline points="295,120 325,120" stroke="#0f172a" stroke-width="2"/>
        <polyline points="360,120 490,120 490,420" fill="none" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="425" cy="70" r="22" fill="none" stroke="#dc2626" stroke-width="2"/><text x="425" y="75" text-anchor="middle" font-weight="700">PG</text>
        <line x1="425" y1="120" x2="425" y2="92" stroke="#0f172a" stroke-width="2"/>
        <rect x="400" y="180" width="240" height="270" fill="none" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="402" y="250" width="236" height="198" fill="#ccfbf1"/>
        <text x="655" y="195" font-weight="700">Vent</text>
        <text x="580" y="340" font-weight="700" fill="#dc2626">Height h</text>
        <text x="520" y="438" font-size="11" font-weight="700">Notched Tip + Bubbles</text>
        <text x="450" y="505" text-anchor="middle" font-size="14" font-weight="700">p = &rho;gh | Slow Flow &rarr; Negligible Friction | Ex: 15 kPa Water &rArr; 1.53 m</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Construction & Why Slow Flow Matters',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle (Purge Back-Pressure):</strong> The clean compressed air pressure required just to push continuous bubbles out of a submerged dip-tube tip equals the exact hydrostatic head of liquid standing above that tip: <strong>p = &rho; &middot; g &middot; h</strong>.
        </div>
        <ul>
          <li><strong>Construction:</strong> Clean compressed air supply (exceeding maximum tank hydrostatic head) feeding a <strong>filter</strong>, <strong>pressure regulator</strong>, purge <strong>rotameter</strong> (or restriction needle valve), a dip tube with a <strong>V-notched lower end</strong> submerged near the tank bottom (kept slightly above sludge), and an elevated pressure gauge or DP transmitter.</li>
          <li><strong>Why Keep Bubble Flow Small?</strong> A slow, steady trickle of escaping bubbles keeps air velocity and <strong>pipe friction pressure drop negligible</strong>, ensuring the gauge reads pure hydrostatic head rather than flow resistance.</li>
          <li><strong>Why Notched Tip?</strong> Cutting V-notches around the bottom edge ensures uniform, quiet bubble formation instead of large intermittent slugs.</li>
        </ul>
      `
    },
    {
      heading: '2. Working, Closed-Tank Adaptation & Numerical Example',
      icon: '&#129518;',
      html: `
        <ol>
          <li>Adjust the regulator and rotameter until slow steady air bubbles emerge gently from the notched dip tube.</li>
          <li>Air back-pressure builds inside the dip tube until it matches <em>&rho;gh</em> and is read remotely on a pressure gauge calibrated directly in tank level.</li>
          <li>For <strong>closed pressurised tanks</strong>, connect a DP transmitter's LP port to the top gas space so vessel gas pressure cancels out.</li>
        </ol>
        <div class="me-eq">
          Hydrostatic Purge Relation: &nbsp; <strong>p = &rho; &middot; g &middot; h</strong> &nbsp;&rArr;&nbsp; <strong>h = <span class="me-frac"><span class="me-num">p</span><span class="me-den">&rho; g</span></span></strong><br>
          <strong>Worked Example:</strong> Measured back-pressure <strong>p = 15 kPa</strong> in water (&rho; = 1000 kg/m<sup>3</sup>):<br>
          <strong>h = <span class="me-frac"><span class="me-num">15,000</span><span class="me-den">1000 &times; 9.81</span></span> &asymp; 1.53 m</strong> above the dip-tube tip.
        </div>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> All delicate gauges/transmitters sit cleanly away from harsh fluid, ideal for hot, viscous, corrosive, and underground tanks (only one cheap replaceable dip tube dips inside), and provides mild agitation near the tip.</div>
        <div class="block-lim"><strong>Limitations:</strong> Requires continuous clean compressed air/purge gas supply, dip tube tip can plug with heavy solids, depends directly on liquid density, introduces small amounts of purge gas into process fluid, and closed tanks require a differential pressure hookup.</div>
        <p><strong>Applications:</strong> Open raw sewage sumps, concentrated acid storage tanks, heavy tar/viscous slurries, and molten/underground vessels.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Supply Chain:</strong> Air (>max head) -> Filter -> Regulator -> Rotameter -> PG + Notched dip tube.',
      '<strong>Slow Flow Rule:</strong> Keeps air friction drop negligible so back-pressure = pure ρgh.',
      '<strong>Closed Tank:</strong> Requires DP connection (LP to tank vapour space) instead of vented gauge.'
    ],
    equations: 'p = ρ·g·h ⇒ h = p/(ρg) | Ex: p = 15 kPa water → 15000/(1000×9.81) ≈ 1.53 m',
    bullets: [
      'Notched tube end produces steady even bubbles; gauge stays safely outside tank.',
      'Needs continuous air/N2 purge; density-dependent; uses: sewage, acids, molten/slurry tanks.'
    ]
  },
  memory: {
    mnemonic: 'Blow bubbles, read the back-pressure.',
    expansion: [
      'Blow clean regulated air slowly through filter -> regulator -> rotameter into notched dip tube',
      'Back-pressure needed to release bubbles equals hydrostatic head p = ρgh',
      '15 kPa water head gives ~1.53 m level while delicate gauge stays far outside harsh tank'
    ],
    story: 'Try blowing air through a straw to the bottom of a tall milkshake vs a short juice glass—the deeper the liquid, the harder you have to blow (p = ρgh)!',
    flow: 'Air -> Filter -> Regulator -> Rotameter -> Slow Bubbles -> Back-Pressure PG = ρgh',
    revise30s: [
      'Supply pressure must exceed max head; slow bubbles keep line friction near 0.',
      'Dip tube tip notched for steady small bubbles.',
      'Uses: sewage, corrosive acids, viscous slurries, underground & molten tanks.'
    ]
  },
  flashcards: [
    { front: 'Why must air purge flow rate be small and steady, and why is the dip tube tip notched?', back: 'Low steady flow ensures air friction drop inside the dip tube is negligible so gauge pressure equals ρgh. Notches release smooth uniform bubbles rather than uneven slugs.' },
    { front: 'Compute water height above dip tube tip when purge back-pressure is 15 kPa.', back: 'h = p/(ρg) = 15,000 / (1000 × 9.81) ≈ 1.53 m.' },
    { front: 'How do you modify a bubbler system for a closed pressurised tank, and what are its limitations?', back: 'Use a DP transmitter with LP piped to the tank vapour space. Limits: needs continuous purge air, tip clogging, density shift, adds gas into liquid.' }
  ],
  quiz: [
    {
      q: 'What water level height above the dip-tube tip corresponds to a bubbler back-pressure of 15 kPa?',
      options: ['0.15 m', '1.53 m', '2.50 m', '15.0 m'],
      answer: 1,
      explain: 'h = 15,000 / (1000 × 9.81) = 1.529 ≈ 1.53 m.'
    },
    {
      q: 'Why does a bubbler purge system NOT blow compressed air at high velocity through the dip tube?',
      options: ['High air speed creates pipe friction loss that falsifies the hydrostatic level reading', 'Air would freeze at the tip', 'Water enters the rotameter', 'Gravity stops acting'],
      answer: 0,
      explain: 'Only a slow trickle guarantees line friction drop stays negligible compared to ρgh.'
    }
  ],
  selfTest: [
    { q: 'Explain bubbler principle, construction train, slow flow reason, and solve p = 15 kPa in water.', a: 'Air filter -> regulator -> rotameter -> dip tube -> slow bubbles read p=ρgh. Slow flow prevents line friction error; notched tip steadies bubbles. Ex: 15000/9810 = 1.53 m.' },
    { q: 'State closed-tank adaptation, advantages, limitations, and 4 industrial applications.', a: 'Closed tank uses DP transmitter to vapour space. Merits: gauge isolated from liquid, simple for corrosive/underground tanks. Limits: air needed, clogging, density shift. Uses: sewage, acids, molten, slurries.' },
    { q: 'What minimum requirement applies to supply air pressure and tip placement?', a: 'Air supply pressure must exceed maximum full-tank hydrostatic head; dip tube ends just above bottom sediment/sludge.' }
  ],
  commonMistakes: [
    'Omitting the filter, regulator, or rotameter in the air-supply piping train.',
    'Forgetting why a small slow bubble rate is essential (prevent line friction drop).',
    'Computing 15 kPa / 9.81 as 1530 m without dividing by water density 1000 kg/m³.'
  ]
});
