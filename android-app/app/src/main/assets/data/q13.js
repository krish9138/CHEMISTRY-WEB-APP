window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 13,
  unit: 'Unit 2',
  code: 'U2-Q13',
  marks: 6,
  title: 'Composite Materials (Constituents, Classification, Properties & Uses)',
  keywords: 'composite materials matrix PMC MMC CMC reinforcement particle fibre structural GFRP CFRP kevlar cermet interface strength to weight',
  diagrams: [
    {
      title: 'Fig. 2.9: Classification Tree & Cross-Sections Labelled Matrix, Reinforcement, Interface',
      caption: 'Draw the Matrix vs Reinforcement classification branches plus detailed cross-sections of Particle, Fibre (continuous/short), and Structural composites.',
      drawSteps: [
        'Draw the top Classification Tree splitting Composites by Matrix (PMC, MMC, CMC) and by Reinforcement (Particle, Fibre, Structural).',
        'Draw Bottom-Left Particle-Reinforced cross-section showing dispersed particles (cermet / concrete), matrix, and distinct interface.',
        'Draw Bottom-Center Fibre-Reinforced cross-section showing aligned continuous fibres and short random fibres inside a polymer matrix.',
        'Draw Bottom-Right Structural composite showing multi-angle laminate & sandwich layers with clearly labelled Matrix, Reinforcement, Interface.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Composite materials classification tree and cross-sections">
  <defs>
    <marker id="q13d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <pattern id="q13d1-mat" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="0.9" fill="#94a3b8"/>
      <circle cx="6" cy="6" r="0.9" fill="#94a3b8"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">COMPOSITE MATERIALS: CLASSIFICATION TREE &amp; MICROSTRUCTURES</text>

  <!-- Step 1: Classification Tree -->
  <g data-step="1">
    <rect x="315" y="42" width="270" height="32" rx="6" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
    <text x="450" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#9a3412">COMPOSITE MATERIALS</text>
    <path d="M 380 74 L 220 100 M 520 74 L 680 100" stroke="#0f172a" stroke-width="1.8" marker-end="url(#q13d1-arr)"/>

    <rect x="35" y="102" width="370" height="120" rx="8" fill="#f8fafc" stroke="#0284c7" stroke-width="1.8"/>
    <text x="220" y="124" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">A. BY MATRIX PHASE (CONTINUOUS)</text>
    <rect x="48" y="138" width="108" height="72" rx="5" fill="#ffffff" stroke="#7dd3fc"/>
    <text x="102" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">PMC</text>
    <text x="102" y="175" text-anchor="middle" font-size="9.5" fill="#334155">Epoxy / Polyester</text>
    <text x="102" y="192" text-anchor="middle" font-size="9.5" fill="#334155">+ Glass / C Fibre</text>

    <rect x="166" y="138" width="108" height="72" rx="5" fill="#ffffff" stroke="#7dd3fc"/>
    <text x="220" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">MMC</text>
    <text x="220" y="175" text-anchor="middle" font-size="9.5" fill="#334155">Al or Ti Matrix</text>
    <text x="220" y="192" text-anchor="middle" font-size="9.5" fill="#334155">+ SiC Whiskers</text>

    <rect x="284" y="138" width="108" height="72" rx="5" fill="#ffffff" stroke="#7dd3fc"/>
    <text x="338" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">CMC</text>
    <text x="338" y="175" text-anchor="middle" font-size="9.5" fill="#334155">SiC / Al<tspan dy="2" font-size="7">2</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="7">3</tspan></text>
    <text x="338" y="192" text-anchor="middle" font-size="9.5" fill="#334155">High-Temp Nose</text>

    <rect x="495" y="102" width="370" height="120" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="1.8"/>
    <text x="680" y="124" text-anchor="middle" font-size="12.5" font-weight="800" fill="#9a3412">B. BY REINFORCEMENT (DISPERSED)</text>
    <rect x="508" y="138" width="108" height="72" rx="5" fill="#ffffff" stroke="#fdba74"/>
    <text x="562" y="158" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Particle</text>
    <text x="562" y="175" text-anchor="middle" font-size="9.5" fill="#334155">Concrete,</text>
    <text x="562" y="192" text-anchor="middle" font-size="9.5" fill="#334155">WC&ndash;Co Cermet</text>

    <rect x="626" y="138" width="108" height="72" rx="5" fill="#ffffff" stroke="#fdba74"/>
    <text x="680" y="158" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Fibre (FRP)</text>
    <text x="680" y="175" text-anchor="middle" font-size="9.5" fill="#334155">GFRP, CFRP,</text>
    <text x="680" y="192" text-anchor="middle" font-size="9.5" fill="#334155">Kevlar (Cont/Short)</text>

    <rect x="744" y="138" width="108" height="72" rx="5" fill="#ffffff" stroke="#fdba74"/>
    <text x="798" y="158" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Structural</text>
    <text x="798" y="175" text-anchor="middle" font-size="9.5" fill="#334155">Laminar Plies,</text>
    <text x="798" y="192" text-anchor="middle" font-size="9.5" fill="#334155">Sandwich Core</text>
  </g>

  <!-- Step 2: Particle Reinforced Cross-Section -->
  <g data-step="2">
    <rect x="35" y="245" width="265" height="245" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <text x="167" y="268" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">1. PARTICLE-REINFORCED</text>
    <rect x="62" y="285" width="210" height="135" fill="url(#q13d1-mat)" stroke="#0f172a" stroke-width="1.8"/>
    <polygon points="85,310 112,302 122,328 96,338" fill="#c2410c" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="168" cy="322" r="16" fill="#c2410c" stroke="#0f172a" stroke-width="1.5"/>
    <polygon points="212,305 245,315 236,342 206,332" fill="#c2410c" stroke="#0f172a" stroke-width="1.5"/>
    <polygon points="105,368 135,362 140,395 108,402" fill="#c2410c" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="198" cy="382" r="17" fill="#c2410c" stroke="#0f172a" stroke-width="1.5"/>
    <text x="167" y="445" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Isotropic Hardness &amp; Wear</text>
    <text x="167" y="465" text-anchor="middle" font-size="10.5" fill="#475569">Ex: WC in Co (Cermet), Concrete</text>
  </g>

  <!-- Step 3: Fibre Reinforced Cross-Section -->
  <g data-step="3">
    <rect x="317" y="245" width="265" height="245" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <text x="449" y="268" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">2. FIBRE-REINFORCED (FRP)</text>
    <!-- Top half: continuous aligned -->
    <rect x="344" y="285" width="210" height="64" fill="url(#q13d1-mat)" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="346" y="295" width="206" height="7" fill="#0284c7"/>
    <rect x="346" y="313" width="206" height="7" fill="#0284c7"/>
    <rect x="346" y="331" width="206" height="7" fill="#0284c7"/>
    <!-- Bottom half: short random -->
    <rect x="344" y="356" width="210" height="64" fill="url(#q13d1-mat)" stroke="#0f172a" stroke-width="1.8"/>
    <line x1="360" y1="372" x2="395" y2="395" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
    <line x1="420" y1="382" x2="462" y2="368" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
    <line x1="482" y1="398" x2="528" y2="372" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
    <line x1="378" y1="408" x2="425" y2="405" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
    <line x1="468" y1="408" x2="512" y2="410" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
    <text x="449" y="445" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Continuous (Directional) &amp; Short</text>
    <text x="449" y="465" text-anchor="middle" font-size="10.5" fill="#475569">Ex: Fibreglass (GFRP), CFRP, Kevlar</text>
  </g>

  <!-- Step 4: Structural Composite Cross-Section -->
  <g data-step="4">
    <rect x="600" y="245" width="265" height="245" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <text x="732" y="268" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">3. STRUCTURAL COMPOSITE</text>
    <!-- Laminate -->
    <rect x="627" y="285" width="210" height="16" fill="#0284c7" stroke="#0f172a"/>
    <rect x="627" y="301" width="210" height="16" fill="#bae6fd" stroke="#0f172a"/>
    <rect x="627" y="317" width="210" height="16" fill="#0284c7" stroke="#0f172a"/>
    <!-- Sandwich -->
    <rect x="627" y="346" width="210" height="14" fill="#334155" stroke="#0f172a"/>
    <rect x="627" y="360" width="210" height="46" fill="#fef3c7" stroke="#0f172a"/>
    <path d="M 627 360 L 652 406 L 677 360 L 702 406 L 727 360 L 752 406 L 777 360 L 802 406 L 837 360" fill="none" stroke="#c2410c" stroke-width="1.8"/>
    <rect x="627" y="406" width="210" height="14" fill="#334155" stroke="#0f172a"/>
    <text x="732" y="445" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Laminar Stack &amp; Sandwich Beam</text>
    <text x="732" y="465" text-anchor="middle" font-size="10.5" fill="#475569">Ex: Plywood, Aircraft Wings</text>
  </g>

  <g class="svg-labels">
    <g class="svg-label-item">
      <line x1="88" y1="360" x2="115" y2="512" stroke="#475569" stroke-width="1.3"/>
      <rect class="label-bg" x="28" y="508" width="210" height="28" rx="4" fill="#ffffff" stroke="#0f172a"/>
      <text x="133" y="526" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Matrix (Continuous Binder)</text>
    </g>
    <g class="svg-label-item">
      <line x1="168" y1="338" x2="365" y2="512" stroke="#c2410c" stroke-width="1.3"/>
      <rect class="label-bg" x="275" y="508" width="245" height="28" rx="4" fill="#ffffff" stroke="#c2410c"/>
      <text x="397" y="526" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">Reinforcement (Load-Bearing Phase)</text>
    </g>
    <g class="svg-label-item">
      <line x1="198" y1="398" x2="640" y2="512" stroke="#0284c7" stroke-width="1.3"/>
      <rect class="label-bg" x="560" y="508" width="285" height="28" rx="4" fill="#ffffff" stroke="#0284c7"/>
      <text x="702" y="526" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Interface (Distinct Phase-Bond Boundary)</text>
    </g>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of composites">
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: COMPOSITES TREE &amp; MICROSTRUCTURES</text>
  <g data-step="1">
    <rect x="55" y="65" width="380" height="115" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="245" y="95" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">BY MATRIX</text>
    <text x="245" y="128" text-anchor="middle" font-size="12" fill="#000000">1. PMC (Epoxy + Glass/C)   2. MMC (Al + SiC)</text>
    <text x="245" y="155" text-anchor="middle" font-size="12" fill="#000000">3. CMC (SiC / Al<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="8">3</tspan><tspan dy="-2">)</tspan></text>
    <rect x="465" y="65" width="380" height="115" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="655" y="95" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">BY REINFORCEMENT</text>
    <text x="655" y="128" text-anchor="middle" font-size="12" fill="#000000">1. Particle   2. Fibre (GFRP/CFRP)</text>
    <text x="655" y="155" text-anchor="middle" font-size="12" fill="#000000">3. Structural (Laminar &amp; Sandwich)</text>
  </g>
  <g data-step="2">
    <rect x="55" y="215" width="245" height="240" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="177" y="245" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">PARTICLE COMPOSITE</text>
    <circle cx="120" cy="310" r="16" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <circle cx="215" cy="335" r="18" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <circle cx="155" cy="390" r="15" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <text x="177" y="438" text-anchor="middle" font-size="11.5" fill="#000000">Matrix + Particles + Interface</text>
  </g>
  <g data-step="3">
    <rect x="327" y="215" width="245" height="240" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="449" y="245" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">FIBRE COMPOSITE</text>
    <line x1="355" y1="295" x2="545" y2="295" stroke="#000000" stroke-width="4"/>
    <line x1="355" y1="330" x2="545" y2="330" stroke="#000000" stroke-width="4"/>
    <line x1="355" y1="365" x2="545" y2="365" stroke="#000000" stroke-width="4"/>
    <text x="449" y="438" text-anchor="middle" font-size="11.5" fill="#000000">Matrix + Continuous Fibres</text>
  </g>
  <g data-step="4">
    <rect x="600" y="215" width="245" height="240" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="722" y="245" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">STRUCTURAL</text>
    <rect x="630" y="280" width="185" height="22" fill="#cbd5e1" stroke="#000000" stroke-width="2"/>
    <rect x="630" y="302" width="185" height="58" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="630" y="360" width="185" height="22" fill="#cbd5e1" stroke="#000000" stroke-width="2"/>
    <text x="722" y="438" text-anchor="middle" font-size="11.5" fill="#000000">Plies / Face + Core + Interface</text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Composite Materials)',
      icon: '&#128221;',
      html: `<div class="block-def"><strong>Definition:</strong> a material system of two or more micro-constituents, mutually insoluble, differing in form and composition and forming distinct phases; the combination usually has properties different in kind and scale from any constituent.</div>
      <p><strong>Classification:</strong> (A) particle reinforced: large particle, dispersion strengthened; (B) fibre: continuous aligned, discontinuous aligned, discontinuous randomly oriented; (C) structural: laminates, sandwich panels.</p>
      <p><strong>Large particle:</strong> particles larger than in dispersion type, a few microns; carry a major portion of load; raise modulus and lower ductility of matrix, e.g. automobile tyre: carbon black in polyisobutylene elastomer.</p>
      <p><strong>Dispersion strengthened:</strong> particles of 10–100 nm make the composite harder and stronger; they resist deformation of the matrix; the matrix is the major load bearer.</p>
      <p><strong>Fibre reinforced:</strong> dispersed phase is fibre; technologically very important: high strength and stiffness on weight basis. <em>Continuous aligned:</em> highly anisotropic; maximum strength along alignment (longitudinal); in transverse direction reinforcement is virtually absent and fracture occurs. <em>Discontinuous:</em> aligned or random; reinforcement efficiency lower than continuous.</p>
      <p><strong>Applications:</strong> glass-fibre resins: automobile fenders, sailboat hulls; glass-fibre plastics: construction, electrical, transportation, agriculture, consumer goods, sports; asbestos-phenolic resins were used for brake linings; carbon fibre composites: military aircraft, spacecraft, sports cars, fishing rods, golf clubs, tennis rackets, skis, boats, yachts, masts, light engine rotors and machinery.</p>`
    },
    {
      heading: 'Additional points — Definition, Constituents & Roles of Matrix, Reinforcement and Interface',
      icon: '&#129518;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> A <strong>Composite Material</strong> is an engineered macroscopic combination of <strong>two or more chemically distinct insoluble phases</strong> separated by a sharp physical <strong>interface</strong>, engineered to achieve superior strength, stiffness, lightness, or thermal properties that neither constituent can produce individually.
        </div>
        <p><strong>Three Essential Constituents &amp; Their Specific Roles (Fig. 2.9):</strong></p>
        <ul>
          <li><strong>1. Matrix Phase (Continuous Binder Phase):</strong> Forms the continuous body surrounding the dispersed reinforcement (organic polymers, ductile metals, or refractory ceramics). It <strong>holds fibres cleanly in their designed spatial orientation</strong>, spreads and transfers applied external shear/tensile stress uniformly across the reinforcing phase, <strong>shields brittle fibres from surface abrasion, chemical corrosion, oxidation, and atmospheric moisture</strong>, and blunts propagating micro-cracks so single fibre breaks never cause catastrophic sudden fracture of the entire component.</li>
          <li><strong>2. Reinforcement / Dispersed Phase (Load-Bearing Phase):</strong> Embedded discontinuously as particles, whiskers, or strong filaments that <strong>supply primary tensile strength, elastic modulus (stiffness), and wear hardness</strong>. Composite performance scales sharply with <strong>reinforcement volume fraction, fibre length above the critical transfer length, fibre alignment relative to load vectors, and surface coupling-agent quality</strong>.</li>
          <li><strong>3. Interface:</strong> The narrow, strongly bonded boundary zone where matrix transfers load cleanly to reinforcement through mechanical interlocking, electrostatic wetting, or chemical silane coupling bonds without premature pull-out or debonding.</li>
        </ul>
      `
    },
    {
      heading: 'Additional points — Detailed Classification (By Matrix & By Reinforcement, Fig. 2.9)',
      icon: '&#9881;',
      html: `
        <div class="table-wrap">
          <table>
            <tr><th>Classification Basis</th><th>Category</th><th>Composition, Subtypes &amp; Real Examples</th></tr>
            <tr><td rowspan="3"><strong>By Matrix Phase</strong></td><td><strong>PMC (Polymer Matrix Composite)</strong></td><td>Thermoset (epoxy, unsaturated polyester, phenolic) or thermoplastic resin carrying glass, carbon, or aramid fibres; widely used in automotive panels, boat hulls, and windmills.</td></tr>
            <tr><td><strong>MMC (Metal Matrix Composite)</strong></td><td>Light ductile metals (Al, Ti, Mg) reinforced with hard SiC whiskers, Al<sub>2</sub>O<sub>3</sub>, or boron fibres for elevated-temperature engine pistons, brake rotors, and aerospace struts.</td></tr>
            <tr><td><strong>CMC (Ceramic Matrix Composite)</strong></td><td>Refractory ceramics (SiC, Al<sub>2</sub>O<sub>3</sub>, Si<sub>3</sub>N<sub>4</sub>) toughened with SiC or carbon fibres so gas-turbine blades and rocket exhaust nozzles withstand &gt;1200 &deg;C without brittle fracture.</td></tr>
            <tr><td rowspan="3"><strong>By Reinforcement Phase</strong></td><td><strong>Particle-Reinforced</strong></td><td>Hard particles scattered evenly for isotropic wear hardness: <strong>Reinforced concrete</strong> (steel bars &amp; stone aggregate in Portland cement) and <strong>Cermets</strong> (tungsten carbide WC particles bound in tough Cobalt metal for high-speed cutting tools).</td></tr>
            <tr><td><strong>Fibre-Reinforced (FRP)</strong></td><td>High-aspect fibres arranged either as <strong>continuous aligned rovings</strong> or <strong>short random mats</strong>: <strong>Fibreglass / GFRP</strong> (glass fibre in polyester), <strong>CFRP</strong> (carbon fibre in epoxy), and <strong>Kevlar (Aramid)</strong>.</td></tr>
            <tr><td><strong>Structural Composites</strong></td><td>Layered architectures governed by geometry: <strong>Laminar</strong> (multi-angle stacked plies like plywood) and <strong>Sandwich</strong> (stiff face skins bonded to a lightweight core).</td></tr>
          </table>
        </div>
      `
    },
    {
      heading: 'Additional points — Why Better Than Alloys, Superior Properties, Limitations & Applications',
      icon: '&#9878;',
      html: `
        <p><strong>Why Composites Outperform Conventional Alloys:</strong> Traditional steels and aluminium alloys are heavy, isotropic, and vulnerable to rusting or fatigue cracking across grain boundaries. Engineering composites deliver <strong>far lower density for comparable or greater tensile strength</strong>, yielding unmatched <strong>strength-to-weight and stiffness-to-weight ratios</strong>. Crucially, engineers can orient continuous carbon or glass fibres strictly along known load trajectories so zero material is wasted carrying unloaded directions.</p>
        <p><strong>Additional Engineering Properties:</strong> Outstanding <strong>fatigue endurance</strong> (fibres deflect cracks rather than snapping catastrophically), high chemical and saltwater <strong>corrosion immunity</strong>, near-zero <strong>coefficient of thermal expansion</strong> (vital for space telescopes and satellites), high internal vibration damping, and non-magnetic electrical insulation in GFRP.</p>
        <div class="block-lim">
          <strong>Limitations:</strong> (1) Higher raw fibre, resin, and autoclave curing costs; (2) Difficult field damage detection and structural repair compared to welding metals; (3) Thermoset polymer matrices cannot be remelted easily for recycling; (4) Vulnerable to interlaminar <strong>delamination</strong> under out-of-plane impact.
        </div>
        <p><strong>Major Engineering Applications:</strong> <strong>Aerospace &amp; Defence:</strong> aircraft wings, fuselage panels, helicopter rotors, rocket motor casings, and satellite reflectors; <strong>Automotive:</strong> lightweight body panels, leaf springs, drive shafts, and ceramic-composite brake discs; <strong>Marine &amp; Civil Infrastructure:</strong> corrosion-free boat hulls, chemical pipelines, storage tanks, reinforced concrete bridges; <strong>Safety &amp; Sports Goods:</strong> Kevlar ballistic body armour, crash helmets, golf shafts, tennis rackets, and wind-turbine blades. <strong>Conclusion:</strong> Combining a stress-transferring matrix with high-modulus reinforcement produces lightweight, tailored, durable materials superior to single-phase alloys.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Two phases + Interface', 'Matrix (binds, transfers load, stops cracks)', 'Reinforcement (carries load)', 'PMC / MMC / CMC', 'Particle / Fibre / Structural', 'Cermet (WC in Co)', 'GFRP / CFRP / Kevlar'],
    equations: 'Composite = Matrix (Continuous Binder) + Reinforcement (Dispersed Load Carrier) + Interface',
    bullets: [
      'Matrix holds fibres, distributes stress, shields from moisture/abrasion, and arrests cracks.',
      'By Matrix: PMC (epoxy+glass), MMC (Al/Ti+SiC), CMC (SiC/Al₂O₃). By Reinforcement: Particle (concrete, WC-Co cermet), Fibre (GFRP, CFRP, Kevlar), Structural.',
      'Beats alloys via much lower density for equal strength and directional strength tailoring.'
    ]
  },
  memory: {
    mnemonic: 'PFS: 2-3-2',
    expansion: [
      'Particle (2: large microns, dispersion 10–100 nm)',
      'Fibre (3: continuous, aligned short, random)',
      'Structural (2: laminate, sandwich)',
      'Uses: Glass = cars/boats, Asbestos = brakes, Carbon = air/space/sport'
    ],
    story: 'Think of Concrete and Fibreglass: soft cement or polyester Matrix hugs strong steel/glass Reinforcement tightly across the Interface so cracks cannot run away.',
    flow: 'Matrix (Protects &amp; Transfers) + Reinforcement (Carries Strength/Stiffness) &rarr; Synergistic Lightweight Composite',
    revise30s: [
      'Remember concrete = steel/stone in concrete, fibreglass = glass fibre in polyester, cermet = tungsten carbide in cobalt.',
      'Always label ALL THREE in diagrams: Matrix, Reinforcement, Interface.',
      'State both continuous and short fibres under FRP.'
    ]
  },
  flashcards: [
    { front: 'State the three key roles of the Matrix phase in a composite.', back: 'Holds fibres in place, spreads/transfers stress among them, shields them from abrasion and moisture, and stops crack propagation.' },
    { front: 'Give examples of Particle-Reinforced composites and a Cermet.', back: 'Concrete (aggregate/steel in cement) and Cermet (tungsten carbide WC particles dispersed in a tough cobalt metal matrix for cutting tools).' },
    { front: 'Classify composites by matrix with one example each.', back: 'PMC (glass/carbon in epoxy/polyester), MMC (SiC in Al or Ti), and CMC (SiC or Al₂O₃ ceramic matrix).' },
    { front: 'Why can composites beat conventional alloys in aerospace structures?', back: 'Much lower density for similar strength, high fatigue/corrosion resistance, and designers can orient fibres directly along primary load paths.' }
  ],
  quiz: [
    {
      q: 'Tungsten carbide (WC) particles embedded in a Cobalt metal matrix for cutting tools is an example of:',
      options: ['Laminar composite', 'Cermet (Particle-reinforced MMC)', 'Thermoplastic FRP', 'Sandwich panel'],
      answer: 1,
      explain: 'Cermets combine hard ceramic particles (WC) inside a tough metallic binder (Co).'
    },
    {
      q: 'Which statement accurately describes Fibreglass (GFRP)?',
      options: ['Carbon fibres in aluminium', 'Glass fibres reinforced in a polyester or epoxy polymer matrix', 'Silica bricks in steel', 'Honeycomb core with titanium faces'],
      answer: 1,
      explain: 'Fibreglass consists of strong glass fibres dispersed in a polymer resin matrix (PMC).'
    },
    {
      q: 'Which property of composite materials allows designers to place stiffness strictly where loads act?',
      options: ['Isotropic melting', 'Direction-dependent (anisotropic) fibre orientation', 'High liquid solubility', 'Volatile oxide scaling'],
      answer: 1,
      explain: 'Aligning continuous fibres along load vectors creates tailored directional strength and stiffness.'
    }
  ],
  selfTest: [
    { q: 'Define a composite material and name its three essential parts.', a: 'A combination of two or more chemically distinct phases with a distinct interface yielding superior properties; parts are Matrix, Reinforcement, and Interface.' },
    { q: 'List four roles played by the matrix and four factors governing reinforcement performance.', a: 'Matrix holds fibres, transfers load, shields from moisture/abrasion, stops cracks. Reinforcement depends on volume fraction, length, orientation, bonding.' },
    { q: 'Distinguish PMC, MMC, and CMC with materials.', a: 'PMC: epoxy/polyester + glass/C; MMC: Al/Ti + SiC; CMC: SiC or Al₂O₃ ceramic systems for extreme heat.' },
    { q: 'Give real examples of fibre-glass, concrete, and cermet composites.', a: 'Fibreglass = glass fibre in polyester; Reinforced concrete = steel in concrete; Cermet = tungsten carbide in cobalt.' },
    { q: 'Mention three major advantages and three limitations of composites.', a: 'Advantages: high strength/stiffness-to-weight, corrosion/fatigue resistance, tailorable properties. Limitations: high cost, hard to repair/recycle, delamination.' }
  ],
  commonMistakes: [
    'Calling alloys "composites" — alloys are homogeneous solid solutions or intermetallics, whereas composites keep distinct insoluble phases separated by an interface.',
    'Omitting Interface labels when sketching particle, fibre, and structural cross-sections.',
    'Forgetting cermets or continuous vs short fibres in the classification tree.'
  ]
});
