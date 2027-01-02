window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 14,
  unit: 'Unit 2',
  code: 'U2-Q14',
  marks: 6,
  title: 'Structural Composites: Laminar and Sandwich',
  keywords: 'structural composites laminar sandwich honeycomb plywood CFRP alclad laminated glass I-beam bending stiffness symmetry core',
  diagrams: [
    {
      title: 'Fig. 2.10: Exploded 4-Ply Laminate (0 deg, 90 deg, +45 deg, -45 deg) & Exploded Honeycomb Sandwich Panel',
      caption: 'Draw the left multi-angle symmetric 4-ply laminate stack and the right honeycomb sandwich panel under bending load showing faces, adhesive, and core.',
      drawSteps: [
        'Draw Left Panel: 4 exploded isometric plies oriented at 0 deg, 90 deg, +45 deg, and -45 deg stacked with resin/adhesive.',
        'Add vertical assembly alignment lines showing balanced symmetric lay-up resisting warping and twisting.',
        'Draw Right Panel: Applied Bending Load arrow pressing downward on Top Face Sheet, structural adhesive film, Hexagonal Honeycomb Core, and Bottom Face Sheet.',
        'Annotate Compression (top face), Tension (bottom face), Shear in core, and the I-beam stiffness analogy.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Exploded 4-ply laminate and honeycomb sandwich panel">
  <defs>
    <marker id="q14d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
    </marker>
    <pattern id="q14d1-p0" width="12" height="12" patternUnits="userSpaceOnUse">
      <line x1="0" y1="6" x2="12" y2="6" stroke="#0369a1" stroke-width="1.8"/>
    </pattern>
    <pattern id="q14d1-p90" width="12" height="12" patternUnits="userSpaceOnUse">
      <line x1="6" y1="0" x2="6" y2="12" stroke="#0f172a" stroke-width="1.8"/>
    </pattern>
    <pattern id="q14d1-p45" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="6" x2="12" y2="6" stroke="#c2410c" stroke-width="1.8"/>
    </pattern>
    <pattern id="q14d1-pm45" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
      <line x1="0" y1="6" x2="12" y2="6" stroke="#15803d" stroke-width="1.8"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">STRUCTURAL COMPOSITES: LAMINAR STACK &amp; HONEYCOMB SANDWICH PANEL</text>

  <!-- Step 1 & 2: Exploded 4-Ply Laminar Composite -->
  <g data-step="1">
    <rect x="26" y="48" width="405" height="478" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
    <text x="228" y="74" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0369a1">1. EXPLODED 4-PLY LAMINAR COMPOSITE</text>

    <!-- Vertical dashed assembly guides -->
    <line x1="95" y1="115" x2="95" y2="395" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 4"/>
    <line x1="335" y1="115" x2="335" y2="395" stroke="#64748b" stroke-width="1.3" stroke-dasharray="4 4"/>

    <!-- Ply 1: 0 deg -->
    <polygon points="95,115 275,92 335,125 155,148" fill="url(#q14d1-p0)" stroke="#0369a1" stroke-width="2"/>
    <rect x="342" y="108" width="76" height="22" rx="4" fill="#ffffff" stroke="#0369a1"/>
    <text x="380" y="123" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Ply 1: 0&deg;</text>

    <!-- Ply 2: 90 deg -->
    <polygon points="95,190 275,167 335,200 155,223" fill="url(#q14d1-p90)" stroke="#0f172a" stroke-width="2"/>
    <rect x="342" y="183" width="76" height="22" rx="4" fill="#ffffff" stroke="#0f172a"/>
    <text x="380" y="198" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Ply 2: 90&deg;</text>

    <!-- Ply 3: +45 deg -->
    <polygon points="95,265 275,242 335,275 155,298" fill="url(#q14d1-p45)" stroke="#c2410c" stroke-width="2"/>
    <rect x="342" y="258" width="76" height="22" rx="4" fill="#ffffff" stroke="#c2410c"/>
    <text x="380" y="273" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c2410c">Ply 3: +45&deg;</text>

    <!-- Ply 4: -45 deg -->
    <polygon points="95,340 275,317 335,350 155,373" fill="url(#q14d1-pm45)" stroke="#15803d" stroke-width="2"/>
    <rect x="342" y="333" width="76" height="22" rx="4" fill="#ffffff" stroke="#15803d"/>
    <text x="380" y="348" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">Ply 4: -45&deg;</text>
  </g>
  <g data-step="2">
    <rect x="48" y="405" width="360" height="102" rx="6" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.5"/>
    <text x="62" y="428" font-size="12" font-weight="800" fill="#0369a1">Why Multi-Angle &amp; Symmetric Stacking?</text>
    <text x="62" y="450" font-size="11" fill="#334155">&bull; Plies cured with resin under heat &amp; pressure.</text>
    <text x="62" y="470" font-size="11" fill="#334155">&bull; 0&deg;/90&deg;/&plusmn;45&deg; yields multidirectional strength.</text>
    <text x="62" y="490" font-size="11" fill="#334155">&bull; Symmetric stack stops twisting/warping.</text>
  </g>

  <!-- Step 3 & 4: Exploded Honeycomb Sandwich Panel -->
  <g data-step="3">
    <rect x="452" y="48" width="424" height="478" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
    <text x="664" y="74" text-anchor="middle" font-size="13.5" font-weight="800" fill="#9a3412">2. EXPLODED SANDWICH PANEL (I-BEAM ACTION)</text>

    <!-- Applied Bending Load -->
    <line x1="664" y1="88" x2="664" y2="128" stroke="#c2410c" stroke-width="3.2" marker-end="url(#q14d1-arr)"/>
    <text x="742" y="110" font-size="11.5" font-weight="800" fill="#b91c1c">Bending Load</text>

    <!-- Top Face Sheet (Compression) -->
    <rect x="505" y="135" width="235" height="24" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    <text x="622" y="151" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">Top Face Sheet (Compression)</text>

    <!-- Top Adhesive -->
    <rect x="505" y="170" width="235" height="11" fill="#fde047" stroke="#854d0e" stroke-width="1.4" stroke-dasharray="5 3"/>

    <!-- Honeycomb Core -->
    <rect x="505" y="192" width="235" height="112" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
    <path d="M 520 192 L 542 228 L 520 264 L 542 304 M 542 228 L 575 228 L 597 192 M 575 228 L 597 264 L 575 304 M 597 264 L 630 264 L 652 228 L 630 192 M 652 228 L 685 228 L 707 264 L 685 304 M 652 228 L 674 192 M 707 264 L 728 228" fill="none" stroke="#c2410c" stroke-width="2"/>
    <text x="622" y="252" text-anchor="middle" font-size="11.5" font-weight="800" fill="#7c2d12">HONEYCOMB CORE (Shear)</text>

    <!-- Bottom Adhesive -->
    <rect x="505" y="315" width="235" height="11" fill="#fde047" stroke="#854d0e" stroke-width="1.4" stroke-dasharray="5 3"/>

    <!-- Bottom Face Sheet (Tension) -->
    <rect x="505" y="337" width="235" height="24" fill="#334155" stroke="#0f172a" stroke-width="2"/>
    <text x="622" y="353" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">Bottom Face Sheet (Tension)</text>
  </g>

  <g data-step="4">
    <rect x="475" y="405" width="380" height="102" rx="6" fill="#ffffff" stroke="#fdba74" stroke-width="1.5"/>
    <text x="490" y="428" font-size="12" font-weight="800" fill="#9a3412">I-Beam Stiffness &amp; Core Selection:</text>
    <text x="490" y="450" font-size="11" fill="#334155">&bull; Wide separation multiplies bending stiffness.</text>
    <text x="490" y="470" font-size="11" fill="#334155">&bull; <tspan font-weight="800">Honeycomb:</tspan> max stiffness/mass | <tspan font-weight="800">Foam:</tspan> insulation</text>
    <text x="490" y="490" font-size="11" fill="#334155">&bull; <tspan font-weight="800">Balsa wood:</tspan> marine hulls &amp; decks.</text>
  </g>

  <g class="svg-labels">
    <g class="svg-label-item">
      <line x1="740" y1="147" x2="770" y2="147" stroke="#0f172a" stroke-width="1.3"/>
      <rect class="label-bg" x="758" y="133" width="110" height="26" rx="4" fill="#ffffff" stroke="#0f172a"/>
      <text x="813" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Stiff Face Sheet</text>
    </g>
    <g class="svg-label-item">
      <line x1="740" y1="176" x2="770" y2="188" stroke="#854d0e" stroke-width="1.3"/>
      <rect class="label-bg" x="758" y="176" width="110" height="26" rx="4" fill="#ffffff" stroke="#eab308"/>
      <text x="813" y="193" text-anchor="middle" font-size="10.5" font-weight="700" fill="#854d0e">Adhesive Film</text>
    </g>
    <g class="svg-label-item">
      <line x1="740" y1="248" x2="770" y2="248" stroke="#c2410c" stroke-width="1.3"/>
      <rect class="label-bg" x="758" y="235" width="110" height="26" rx="4" fill="#ffffff" stroke="#c2410c"/>
      <text x="813" y="252" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9a3412">Light Core</text>
    </g>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of laminar and sandwich composites">
  <defs>
    <marker id="q14d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: LAMINAR STACK &amp; SANDWICH PANEL</text>
  <g data-step="1">
    <rect x="45" y="75" width="380" height="430" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="235" y="108" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">1. EXPLODED 4-PLY LAMINATE</text>
    <polygon points="105,155 285,135 335,162 155,182" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="355" y="165" font-size="12" font-weight="800" fill="#000000">0&deg;</text>
    <polygon points="105,225 285,205 335,232 155,252" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="355" y="235" font-size="12" font-weight="800" fill="#000000">90&deg;</text>
    <polygon points="105,295 285,275 335,302 155,322" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="355" y="305" font-size="12" font-weight="800" fill="#000000">+45&deg;</text>
    <polygon points="105,365 285,345 335,372 155,392" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="355" y="375" font-size="12" font-weight="800" fill="#000000">-45&deg;</text>
    <text x="235" y="455" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">Symmetric plies &rarr; No twisting</text>
  </g>
  <g data-step="2">
    <rect x="470" y="75" width="385" height="430" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="662" y="108" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">2. SANDWICH PANEL</text>
    <line x1="662" y1="125" x2="662" y2="170" stroke="#000000" stroke-width="2.5" marker-end="url(#q14d1s-arr)"/>
    <text x="720" y="152" font-size="12" font-weight="700" fill="#000000">Load</text>
    <rect x="520" y="178" width="285" height="26" fill="#cbd5e1" stroke="#000000" stroke-width="2"/>
    <text x="662" y="195" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">Top Face (Compression)</text>
    <line x1="520" y1="212" x2="805" y2="212" stroke="#000000" stroke-width="1.5" stroke-dasharray="5 3"/>
    <rect x="520" y="220" width="285" height="105" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="662" y="278" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">Honeycomb / Foam Core (Shear)</text>
    <line x1="520" y1="333" x2="805" y2="333" stroke="#000000" stroke-width="1.5" stroke-dasharray="5 3"/>
    <rect x="520" y="341" width="285" height="26" fill="#cbd5e1" stroke="#000000" stroke-width="2"/>
    <text x="662" y="358" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">Bottom Face (Tension)</text>
    <text x="662" y="455" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">Acts like I-Beam (High stiffness/weight)</text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Structural Composites)',
      icon: '&#128221;',
      html: `<div class="block-def"><strong>Definition:</strong> consist of both homogeneous and composite materials; properties depend on constituents and also on geometrical design. Types: laminar composites and sandwich panels.</div>
      <p><strong>Laminar:</strong> two-dimensional sheets or panels with a preferred high-strength direction (as in wood and aligned fibre plastics), stacked with successive orientations and bonded.</p>
      <p><strong>Sandwich panel:</strong> two strong outer sheets (faces) separated by a less dense core of lower strength and stiffness. Faces: plywood, titanium, steel, aluminium alloys. Cores: synthetic rubber, foamed polymer, balsa wood, inorganic cements.</p>`
    },
    {
      heading: 'Additional points — Definition & Geometrical Principle of Structural Composites',
      icon: '&#128736;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> <strong>Structural Composites</strong> are multilayer engineered composites whose mechanical strength, flexural rigidity, and dimensional stability depend not merely on the intrinsic properties of the matrix and reinforcement, but critically on the <strong>geometrical arrangement, orientation, and stacking sequence of their individual layers</strong>.
        </div>
        <p><strong>Engineering Rationale:</strong> Ordinary single-layer sheets bend easily under transverse forces or split perpendicular to fibres. By cross-stacking thin high-strength plies (<strong>Laminar Composites</strong>) or placing strong thin skins on opposite sides of a thick ultra-light core (<strong>Sandwich Panels</strong>), structural designers achieve extraordinary load-carrying capacity while minimizing structural dead weight.</p>
      `
    },
    {
      heading: 'Additional points — Type 1 — Laminar Composites & Type 2 — Sandwich Panels (Fig. 2.10)',
      icon: '&#9881;',
      html: `
        <p><strong>1. Laminar Composites (Multi-Angle Laminates):</strong> Constructed by stacking thin 2D fibre sheets or veneers impregnated with resin adhesive while alternating principal fibre directions across successive layers—commonly <strong>0&deg;, 90&deg;, +45&deg;, and &minus;45&deg;</strong> (Fig. 2.10, left). Because each unidirectional ply resists tension cleanly only parallel to its fibres, cross-orienting multiple plies builds uniform <strong>multidirectional strength</strong> and stops cupping or warping.</p>
        <ul>
          <li><strong>Manufacture:</strong> Resin-impregnated fibre plies (prepregs) are laid up in the required angular sequence over a mould and consolidated under controlled heat and autoclave pressure into a void-free solid laminate.</li>
          <li><strong>Importance of Symmetry:</strong> Stacking plies <strong>symmetrically about the mid-plane</strong> (for example, <code>[0&deg;/+45&deg;/&minus;45&deg;/90&deg;]<sub>s</sub></code>) ensures upper and lower halves expand and contract identically, so the finished panel never twists during curing or mechanical loading.</li>
          <li><strong>Industrial Examples:</strong> <strong>Plywood</strong> (odd-number cross-grained wood veneers), <strong>CFRP aircraft skins</strong>, <strong>laminated safety/bulletproof glass</strong> (glass sheets bonded with tough PVB plastic interlayer), and <strong>Alclad</strong> (Duralumin strength core clad with pure corrosion-resistant aluminium).</li>
        </ul>
        <p><strong>2. Sandwich Panel Composites (Three-Layer Structural Beam):</strong> Designed directly on the mechanical principle of an <strong>I-beam</strong> using three bonded components (Fig. 2.10, right):</p>
        <ul>
          <li><strong>Two Thin, Strong, Stiff Face Sheets</strong> (aluminium, titanium, steel, or CFRP/GFRP) forming top and bottom outer flanges: carry high in-plane <strong>bending compression and tension</strong> forces cleanly.</li>
          <li><strong>One Thick, Ultra-Light Core</strong> bonded between the faces: carries <strong>transverse shear stress</strong>, prevents buckling, and separates the two skins. <strong>Core Selection:</strong> <strong>Hexagonal Honeycomb</strong> (Al or Nomex) yields maximum stiffness-to-mass for aerospace structures; <strong>Rigid Polymer Foam</strong> provides superior thermal and acoustic insulation; <strong>Balsa Wood</strong> supplies high local compression strength in marine hulls and decks.</li>
          <li><strong>Structural Adhesive Film:</strong> Epoxy or phenolic adhesive film glues faces permanently to core walls to transmit shear safely.</li>
        </ul>
        <p><strong>Why Sandwich Panels Are So Stiff:</strong> Flexural stiffness rises rapidly with the separation distance between the two outer face sheets; widening that spacing with a near-weightless honeycomb or foam core boosts bending rigidity dramatically with negligible mass gain.</p>
      `
    },
    {
      heading: 'Additional points — Comparison Table, Advantages, Limitations & Applications',
      icon: '&#9878;',
      html: `
        <div class="table-wrap">
          <table>
            <tr><th>Feature</th><th>Laminar Composite</th><th>Sandwich Panel Composite</th></tr>
            <tr><td><strong>Physical Architecture</strong></td><td>Thin 2D plies stacked at varied angles (0&deg;, 90&deg;, &plusmn;45&deg;)</td><td>Two thin stiff face sheets + thick lightweight core</td></tr>
            <tr><td><strong>Primary Mechanical Goal</strong></td><td><strong>Multidirectional in-plane strength</strong> &amp; anti-warping</td><td>Extreme <strong>bending stiffness-to-weight</strong> + insulation</td></tr>
            <tr><td><strong>Load Distribution</strong></td><td>Each ply carries tension/compression along its angle</td><td>Faces carry tension &amp; compression; core carries shear</td></tr>
            <tr><td><strong>Typical Examples</strong></td><td>Plywood, CFRP skins, Safety glass, Alclad</td><td>Honeycomb aircraft wings/floors, railcars, ship decks</td></tr>
          </table>
        </div>
        <div class="block-adv">
          <strong>Advantages:</strong> (1) Exceptional bending stiffness and flexural strength at minimal mass (following the I-beam separation effect); (2) Built-in thermal and sound insulation across foam/honeycomb cores; (3) Superior vibration damping and energy absorption; (4) Aerodynamically smooth, corrosion-resistant exterior skins.
        </div>
        <div class="block-lim">
          <strong>Limitations:</strong> (1) Interlaminar or face&ndash;core <strong>delamination</strong> from low-velocity hail/tool impact or cyclic thermal stress; (2) Local <strong>core crushing</strong> around fasteners unless potted inserts are fitted; (3) Hidden moisture ingress inside damaged honeycomb cells; (4) Difficult non-destructive ultrasonic inspection and field patching.
        </div>
        <p><strong>Engineering Applications:</strong> <strong>Aerospace:</strong> aircraft wing box skins, control surfaces, cabin floors, rocket payload fairings, and satellite solar-array panels; <strong>Rail &amp; Marine:</strong> high-speed train nose/body panels, ship superstructures, yacht hulls, and bulkheads; <strong>Building &amp; Architecture:</strong> lightweight insulated curtain-wall cladding, refrigerated truck walls, and clean-room modular partitions. <strong>Conclusion:</strong> Laminar stacks deliver multidirectional planar strength while honeycomb/foam sandwich panels maximize flexural rigidity and insulation per kilogram.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Geometrical arrangement', 'Laminar (0/90/+45/-45 plies)', 'Symmetric lay-up stops twist', 'Sandwich (stiff faces + light core)', 'I-beam principle', 'Honeycomb / Foam / Balsa', 'Delamination & core crushing'],
    equations: 'Laminar: Balanced 0&deg;/90&deg;/+45&deg;/&minus;45&deg; plies | Sandwich: Stiff Faces (Tension/Compression) + Light Core (Shear) &rarr; I-beam Stiffness',
    bullets: [
      'Laminar: multi-angle stacked plies cured under heat & pressure; mid-plane symmetry prevents twist (plywood, CFRP, Alclad).',
      'Sandwich: thin stiff faces (Al/Ti/FRP) glued to thick light core; bending stiffness climbs sharply with face separation.',
      'Core choice: Honeycomb = max stiffness/mass, Foam = insulation, Balsa = marine hulls/decks.'
    ]
  },
  memory: {
    mnemonic: 'Stack or Sandwich',
    expansion: [
      'Property = material + geometry',
      'Laminate = oriented sheets',
      'Sandwich = faces PTSA (plywood, titanium, steel, aluminium) + core RFBC (rubber, foam, balsa, cement)'
    ],
    story: 'Compare a multi-layer stack of plywood (Laminar: crossed grains stop cracking in any direction) with an ice-cream sandwich acting like a steel I-beam (Sandwich: tough outer skins separated by a light core resist bending effortlessly).',
    flow: 'Lay Plies / Faces + Core &rarr; Structural Adhesive &amp; Cure &rarr; High Stiffness + Low Weight',
    revise30s: [
      'Draw both diagrams cleanly: 4-ply angles (0°, 90°, +45°, -45°) + bending-load sandwich panel.',
      'Always mention mid-plane symmetry (prevents twisting) and I-beam analogy for sandwich.',
      'State 3 core materials + uses: honeycomb, foam, balsa.'
    ]
  },
  flashcards: [
    { front: 'Why are plies stacked at 0 deg, 90 deg, +45 deg, and -45 deg in a laminate?', back: 'To provide multidirectional in-plane strength, prevent warping, and balance curing stresses when stacked symmetrically about the mid-plane.' },
    { front: 'Why does a thick lightweight core dramatically increase sandwich bending stiffness?', back: 'Just like an I-beam, bending stiffness rises sharply with separation distance between the outer tension/compression face sheets, adding high stiffness for tiny extra mass.' },
    { front: 'Match the three sandwich core materials (honeycomb, foam, balsa) to their best uses.', back: 'Honeycomb for highest stiffness/mass (aircraft), foam for thermal/acoustic insulation, and balsa wood for marine structures.' },
    { front: 'What are the four main limitations of structural sandwich/laminar composites?', back: 'Delamination, local core crushing under point loads, moisture entry into core cells, and difficult damage inspection/repair.' }
  ],
  quiz: [
    {
      q: 'In a sandwich composite panel subjected to bending, which component primarily carries transverse shear while keeping faces separated?',
      options: ['Structural paint', 'The thick lightweight core', 'The top aluminium face only', 'Stainless rivets'],
      answer: 1,
      explain: 'Thin stiff faces carry tension and compression, while the thick core resists shear and separates the faces.'
    },
    {
      q: 'Why must a laminar composite generally be stacked symmetrically about its mid-plane?',
      options: ['To make the surface porous', 'To prevent twisting or warping during curing and loading', 'To lower strength along 0 degrees', 'To convert PMC into CMC'],
      answer: 1,
      explain: 'Mid-plane symmetry balances curing and thermal expansion stresses so the laminate stays flat.'
    },
    {
      q: 'Which core material offers the highest stiffness-to-mass ratio for aircraft wing and satellite panels?',
      options: ['Wet sand', 'Honeycomb core', 'Solid lead plate', 'Porous gypsum'],
      answer: 1,
      explain: 'Honeycomb (Al or Nomex) yields maximum stiffness per unit mass.'
    }
  ],
  selfTest: [
    { q: 'Define structural composites and name their two principal classes.', a: 'Composites whose properties depend on both constituents and layer geometry; the two classes are Laminar and Sandwich composites.' },
    { q: 'Explain why plywood and CFRP skins cross ply orientations (0, 90, +45, -45 deg) symmetrically.', a: 'Crossing angles gives strength in all directions and stops warping; mid-plane symmetry stops curing/loading twist.' },
    { q: 'Explain the I-beam principle behind high stiffness of a sandwich composite.', a: 'Stiff faces take compression and tension while the thick light core maximizes separation distance, multiplying bending stiffness with minimal mass.' },
    { q: 'Compare Laminar and Sandwich composites in a clean table.', a: 'Laminar = stacked plies for multidirectional strength; Sandwich = thin faces + thick core for maximum bending stiffness.' },
    { q: 'State the ideal core choices for aerospace, insulation, and marine use plus three limitations.', a: 'Honeycomb (aerospace), foam (insulation), balsa (marine); limitations are delamination, core crushing, moisture ingress, difficult repair.' }
  ],
  commonMistakes: [
    'Calling a simple uncoated aluminium plate a sandwich composite — a sandwich requires two outer faces bonded to a distinct thick lightweight core.',
    'Forgetting the adhesive film layer and the I-beam / mid-plane symmetry explanations.',
    'Leaving out core choices (honeycomb, foam, balsa).'
  ]
});
