window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB2-Q8',
  unit: 'QB-2',
  code: 'QB2-Q8',
  marks: 7,
  title: 'Rotameter (Variable-Area Flow Meter)',
  keywords: 'Rotameter variable area constant pressure drop delta p tapered glass tube float grooves annulus Aa drag buoyancy weight 10:1 density correction magnetic follower',
  diagrams: [
    {
      title: 'Rotameter Construction, Force Equilibrium & Plan Section View',
      caption: 'Fig. 2.8: Vertical tapered-tube Rotameter showing float grooves, annular flow area Aa, stoppers, balanced forces, and plan section view',
      drawSteps: [
        'Draw the vertical tapered glass metering tube (narrower at bottom inlet, wider at top outlet) mounted between end stoppers.',
        'Place the grooved float centrally inside the tube and shade the variable annular clearance Aa between float and glass wall.',
        'Add bottom inlet flow arrows, top outlet arrow, and the direct linear flow scale alongside the glass tube.',
        'Draw the right-hand force equilibrium inset (Weight W downward vs Buoyancy Fb + Drag Fd upward) and horizontal plan section view.',
        'Add all 10+ clear textbook labels with leader lines and equations.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb208-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <marker id="qb208-farr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
          </marker>
          <pattern id="qb208-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">ROTAMETER (VARIABLE-AREA FLOW METER)</text>

        <!-- Step 1: Vertical Tapered Tube + End Flanges/Stoppers -->
        <g data-step="1">
          <!-- Bottom Inlet Pipe & Flange -->
          <rect x="336" y="458" width="48" height="54" fill="#ccfbf1" fill-opacity="0.4" stroke="#0f172a" stroke-width="2"/>
          <rect x="302" y="446" width="116" height="14" fill="url(#qb208-hatch)" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Lower Float Stopper -->
          <path d="M 332 430 L 388 430 L 384 446 L 336 446 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>

          <!-- Top Outlet Pipe & Flange -->
          <rect x="322" y="50" width="76" height="44" fill="#ccfbf1" fill-opacity="0.4" stroke="#0f172a" stroke-width="2"/>
          <rect x="272" y="94" width="176" height="14" fill="url(#qb208-hatch)" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Upper Float Stopper -->
          <path d="M 314 108 L 406 108 L 398 122 L 322 122 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>

          <!-- Tapered Glass Metering Tube Outer Wall -->
          <polygon points="282,108 438,108 408,446 312,446" fill="#f0fdfa" fill-opacity="0.35" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="292,108 428,108 400,446 320,446" fill="#ffffff" fill-opacity="0.55" stroke="#0F766E" stroke-width="1.4"/>
        </g>

        <!-- Step 2: Grooved Spinning Float & Variable Annular Clearance Aa -->
        <g data-step="2">
          <!-- Conical Plumb-bob Float positioned around y=240..308 -->
          <polygon points="326,252 394,252 384,316 336,316" fill="#d97706" fill-opacity="0.82" stroke="#0f172a" stroke-width="2"/>
          <!-- Slanted Grooves on Upper Rim -->
          <line x1="334" y1="252" x2="342" y2="268" stroke="#ffffff" stroke-width="2"/>
          <line x1="348" y1="252" x2="356" y2="268" stroke="#ffffff" stroke-width="2"/>
          <line x1="362" y1="252" x2="370" y2="268" stroke="#ffffff" stroke-width="2"/>
          <line x1="376" y1="252" x2="384" y2="268" stroke="#ffffff" stroke-width="2"/>
          <!-- Float Rotation Arrow -->
          <path d="M 342 328 Q 360 338 378 328" fill="none" stroke="#b45309" stroke-width="1.8" marker-end="url(#qb208-farr)"/>
          <!-- Annular Clearance Highlight Aa -->
          <polygon points="304,252 326,252 336,316 310,316" fill="#ccfbf1" fill-opacity="0.75" stroke="#0F766E" stroke-width="1.2" stroke-dasharray="3,2"/>
          <polygon points="394,252 416,252 410,316 384,316" fill="#ccfbf1" fill-opacity="0.75" stroke="#0F766E" stroke-width="1.2" stroke-dasharray="3,2"/>
        </g>

        <!-- Step 3: Upward Flow Arrows & Graduated Linear Flow Scale -->
        <g data-step="3">
          <line x1="360" y1="534" x2="360" y2="462" stroke="#0F766E" stroke-width="2.6" marker-end="url(#qb208-arr)"/>
          <line x1="360" y1="422" x2="360" y2="348" stroke="#0F766E" stroke-width="2.4" marker-end="url(#qb208-arr)"/>
          <path d="M 328 336 Q 312 292 315 240" fill="none" stroke="#0F766E" stroke-width="2" marker-end="url(#qb208-arr)"/>
          <path d="M 392 336 Q 408 292 405 240" fill="none" stroke="#0F766E" stroke-width="2" marker-end="url(#qb208-arr)"/>
          <line x1="360" y1="196" x2="360" y2="48" stroke="#0F766E" stroke-width="2.6" marker-end="url(#qb208-arr)"/>

          <!-- Graduated Flow Scale on Tube Wall -->
          <rect x="444" y="128" width="44" height="296" rx="4" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>
          <line x1="444" y1="150" x2="462" y2="150" stroke="#0f172a" stroke-width="1.5"/>
          <text x="466" y="154" font-size="10" font-weight="700">10</text>
          <line x1="444" y1="205" x2="462" y2="205" stroke="#0f172a" stroke-width="1.5"/>
          <text x="466" y="209" font-size="10" font-weight="700">8</text>
          <line x1="444" y1="252" x2="468" y2="252" stroke="#dc2626" stroke-width="2"/>
          <text x="470" y="256" font-size="10" font-weight="700" fill="#dc2626">6</text>
          <line x1="444" y1="312" x2="462" y2="312" stroke="#0f172a" stroke-width="1.5"/>
          <text x="466" y="316" font-size="10" font-weight="700">4</text>
          <line x1="444" y1="368" x2="462" y2="368" stroke="#0f172a" stroke-width="1.5"/>
          <text x="466" y="372" font-size="10" font-weight="700">2</text>
          <line x1="444" y1="414" x2="462" y2="414" stroke="#0f172a" stroke-width="1.5"/>
          <text x="466" y="418" font-size="10" font-weight="700">0</text>
        </g>

        <!-- Step 4: Right-Side Insets: Force Balance + Section View + Equations -->
        <g data-step="4">
          <!-- Force Balance Inset -->
          <rect x="548" y="54" width="330" height="176" rx="10" fill="#f8fafc" stroke="#0F766E" stroke-width="1.8"/>
          <text x="713" y="76" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Float Force Equilibrium (&Delta;p = Constant)</text>
          <!-- Mini float FBD -->
          <polygon points="622,124 666,124 658,158 630,158" fill="#d97706" fill-opacity="0.82" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Upward Forces -->
          <line x1="636" y1="124" x2="636" y2="92" stroke="#0F766E" stroke-width="2.4" marker-end="url(#qb208-arr)"/>
          <text x="614" y="106" text-anchor="end" font-size="11" font-weight="700" fill="#0F766E">Buoyancy Fb</text>
          <line x1="654" y1="124" x2="654" y2="92" stroke="#0F766E" stroke-width="2.4" marker-end="url(#qb208-arr)"/>
          <text x="668" y="106" font-size="11" font-weight="700" fill="#0F766E">Drag Fd (&Delta;p·Af)</text>
          <!-- Downward Weight -->
          <line x1="644" y1="158" x2="644" y2="196" stroke="#dc2626" stroke-width="2.4" marker-end="url(#qb208-farr)"/>
          <text x="656" y="190" font-size="11" font-weight="700" fill="#dc2626">Weight W = Vf·&rho;f·g</text>
          <text x="713" y="218" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Fd + Fb = W &rArr; Vf(&rho;f &minus; &rho;)g = &Delta;p&middot;Af</text>

          <!-- Plan Section View Inset -->
          <rect x="548" y="246" width="330" height="148" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
          <text x="713" y="268" text-anchor="middle" font-size="12.5" font-weight="700" fill="#115E59">Horizontal Plan Section View</text>
          <circle cx="644" cy="332" r="46" fill="#ccfbf1" fill-opacity="0.5" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="644" cy="332" r="24" fill="#d97706" fill-opacity="0.82" stroke="#0f172a" stroke-width="2"/>
          <text x="644" y="336" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Af</text>
          <text x="706" y="320" font-size="11" font-weight="600" fill="#0F766E">Shaded Ring =</text>
          <text x="706" y="336" font-size="11" font-weight="700" fill="#0F766E">Annular Area Aa</text>
          <text x="706" y="356" font-size="10.5" fill="#475569">Aa &prop; float height y</text>

          <!-- Master Flow Equation Box -->
          <rect x="548" y="408" width="330" height="114" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="713" y="432" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">Q = Cd &middot; Aa &middot; &radic;[2gVf(&rho;f &minus; &rho;) / (Af &middot; &rho;)]</text>
          <text x="713" y="458" text-anchor="middle" font-size="11.2">Rangeability: ~10:1 | Vertical Tube Only</text>
          <text x="713" y="482" text-anchor="middle" font-size="10.8" fill="#475569">Density correction: Q2/Q1 = &radic;[(&rho;f &minus; &rho;)/&rho;]</text>
          <text x="713" y="504" text-anchor="middle" font-size="10.5" fill="#b45309">Opaque/HP: Metal tube + Magnetic follower</text>
        </g>

        <!-- Step 5: Clean Non-Overlapping Labels (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="150" y1="68" x2="322" y2="68" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="18" y="56" width="132" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="84" y="72" text-anchor="middle" fill="#0F766E">Fluid Outlet (Top)</text>
          </g>
          <g class="svg-label-item">
            <line x1="150" y1="112" x2="316" y2="114" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="18" y="100" width="132" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="84" y="116" text-anchor="middle">Upper Float Stopper</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="166" x2="296" y2="166" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="18" y="154" width="146" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="91" y="170" text-anchor="middle">Tapered Glass Tube</text>
          </g>
          <g class="svg-label-item">
            <line x1="168" y1="236" x2="306" y2="274" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="18" y="224" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="93" y="240" text-anchor="middle" fill="#0F766E">Annular Flow Area Aa</text>
          </g>
          <g class="svg-label-item">
            <line x1="170" y1="296" x2="342" y2="262" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="18" y="284" width="152" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="94" y="300" text-anchor="middle" fill="#b45309">Float &amp; Spin Grooves</text>
          </g>
          <g class="svg-label-item">
            <line x1="158" y1="364" x2="322" y2="438" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="18" y="352" width="140" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="88" y="368" text-anchor="middle">Lower Float Stopper</text>
          </g>
          <g class="svg-label-item">
            <line x1="150" y1="490" x2="336" y2="490" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="18" y="478" width="132" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="84" y="494" text-anchor="middle" fill="#0F766E">Fluid Inlet (Bottom)</text>
          </g>
          <g class="svg-label-item">
            <line x1="488" y1="340" x2="516" y2="340" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="424" y="468" width="114" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="481" y="484" text-anchor="middle">Linear Flow Scale</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">EXAM SKETCH: ROTAMETER &amp; FLOAT FORCE EQUILIBRIUM</text>
        <polygon points="240,100 410,100 370,450 280,450" fill="none" stroke="#0f172a" stroke-width="2.5"/>
        <rect x="295" y="450" width="60" height="55" fill="none" stroke="#0f172a" stroke-width="2"/>
        <rect x="275" y="50" width="100" height="50" fill="none" stroke="#0f172a" stroke-width="2"/>
        <polygon points="292,240 358,240 348,300 302,300" fill="#fef3c7" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="325" y1="530" x2="325" y2="460" stroke="#0F766E" stroke-width="2.5"/>
        <line x1="325" y1="90" x2="325" y2="30" stroke="#0F766E" stroke-width="2.5"/>
        <line x1="422" y1="120" x2="422" y2="430" stroke="#0f172a" stroke-width="1.8"/>
        <text x="435" y="280" font-size="13" font-weight="600">Scale (Q)</text>
        <text x="150" y="275" font-size="13" font-weight="600">Tapered Tube</text>
        <text x="245" y="535" font-size="13" font-weight="600">Inlet (Bottom)</text>
        <text x="385" y="75" font-size="13" font-weight="600">Outlet (Top)</text>
        <rect x="520" y="130" width="330" height="290" fill="none" stroke="#0f172a" stroke-width="2"/>
        <polygon points="640,240 700,240 690,290 650,290" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
        <line x1="670" y1="240" x2="670" y2="170" stroke="#0F766E" stroke-width="2.5"/>
        <line x1="670" y1="290" x2="670" y2="360" stroke="#dc2626" stroke-width="2.5"/>
        <text x="685" y="185" font-size="13" font-weight="700" fill="#0F766E">Fb + Fd (&Delta;p·Af)</text>
        <text x="685" y="355" font-size="13" font-weight="700" fill="#dc2626">Weight W = Vf·&rho;f·g</text>
        <text x="685" y="398" text-anchor="middle" font-size="13" font-weight="700">Vf(&rho;f &minus; &rho;)g = &Delta;p&middot;Af = const.</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Construction & Float Materials',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle (Variable-Area Metering):</strong> Unlike orifice and venturi meters where flow area stays fixed and pressure drop varies with <em>Q<sup>2</sup></em>, a <strong>Rotameter</strong> keeps the pressure drop <strong>&Delta;p</strong> across a suspended float nearly constant and allows the annular flow area <strong>A<sub>a</sub></strong> around the float to change smoothly with flow rate.
        </div>
        <h4>Construction</h4>
        <ul>
          <li><strong>Vertical Tapered Glass Tube:</strong> Precision-moulded borosilicate tube positioned vertically with its narrowest diameter at the bottom inlet and widest diameter at the top outlet.</li>
          <li><strong>Float with Slanted Grooves:</strong> Conical/plumb-bob float freely guided vertically; oblique notches/grooves milled on its top rim catch fluid jets so the float spins gently, keeping it centered and friction-free.</li>
          <li><strong>End Stoppers, Graduated Scale &amp; Connections:</strong> Upper and lower retainer stops limit travel; a graduated scale etched or clipped along the tube gives direct visual flow readings.</li>
          <li><strong>Float &amp; Tube Materials:</strong> Floats are machined from <strong>stainless steel, aluminium, glass, or plastic</strong> selected according to fluid density and corrosiveness. For high-pressure, high-temperature, or opaque fluids, armoured <strong>metal metering tubes with magnetic followers</strong> transmit float height outside safely.</li>
        </ul>
      `
    },
    {
      heading: '2. Working, Force Equilibrium & Calibration Equations',
      icon: '&#129518;',
      html: `
        <ol>
          <li>Fluid enters at the bottom inlet and flows vertically upward through the annular gap between the float and tapered wall.</li>
          <li>Rising flow lifts the float until upward <strong>fluid drag (F<sub>d</sub>)</strong> plus <strong>buoyancy (F<sub>b</sub>)</strong> exactly balance the downward <strong>float weight (W)</strong>.</li>
          <li>Higher flow increases temporary drag, pushing the float higher into a wider cross-section until enlarged annular area <strong>A<sub>a</sub></strong> brings velocity and pressure drop back to equilibrium.</li>
        </ol>
        <div class="me-eq">
          Force balance: &nbsp; F<sub>d</sub> + F<sub>b</sub> = W &nbsp;&rArr;&nbsp; &Delta;p&middot;A<sub>f</sub> + V<sub>f</sub>&rho;g = V<sub>f</sub>&rho;<sub>f</sub>g<br>
          Constant pressure drop: &nbsp; <strong>V<sub>f</sub>(&rho;<sub>f</sub> &minus; &rho;)g = &Delta;p &middot; A<sub>f</sub> = constant</strong><br>
          Volumetric Flow Rate: &nbsp; <strong>Q = C<sub>d</sub> &middot; A<sub>a</sub> &middot; <span class="me-sqrt"><span class="me-rad-sym">&radic;</span><span class="me-rad"><span class="me-frac"><span class="me-num">2 g V<sub>f</sub>(&rho;<sub>f</sub> &minus; &rho;)</span><span class="me-den">A<sub>f</sub> &middot; &rho;</span></span></span></span></strong>
        </div>
        <ul>
          <li><strong>Linearity &amp; Rangeability:</strong> Because <em>A<sub>a</sub></em> is nearly proportional to float elevation and the square-root factor stays constant for a given fluid, the scale is essentially <strong>linear</strong> with a typical <strong>rangeability of ~10:1</strong>.</li>
          <li><strong>Density Calibration Correction:</strong> When metering a fluid with density <em>&rho;</em> different from the calibration fluid, apply a density correction proportional to <strong>&radic;[(&rho;<sub>f</sub> &minus; &rho;) / &rho;]</strong>.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Direct visual linear scale reading without square-root extraction, low and nearly constant pressure loss across the entire range, requires no external power supply, and handles corrosive fluids when built with glass/PTFE/titanium internals.</div>
        <div class="block-lim"><strong>Limitations:</strong> Must be installed strictly <strong>vertical</strong>, glass tubes can shatter under shock or water hammer, calibration shifts with fluid <strong>density and viscosity</strong>, pressure/temperature limits on glass designs, and gives <strong>no remote electrical output</strong> unless fitted with a magnetic/inductive transmitter.</div>
        <p><strong>Applications:</strong> Laboratory gas and liquid flow measurement, instrument purge lines, chemical dosing streams, and hospital <strong>medical oxygen</strong> therapy regulators.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Variable-Area Principle:</strong> Constant &Delta;p across float; annular area Aa increases linearly with height.',
      '<strong>Spinning Grooves:</strong> Oblique rim slots rotate and self-centre float inside tapered glass tube.',
      '<strong>Materials:</strong> SS, Al, glass, plastic floats; armoured metal tube + magnetic follower for opaque/HP fluids.'
    ],
    equations: 'Vf(ρf - ρ)g = Δp·Af = const | Q = Cd·Aa·√[2gVf(ρf - ρ)/(Af·ρ)] | Correction ∝ √[(ρf - ρ)/ρ]',
    bullets: [
      'Linear scale, ~10:1 rangeability, low constant loss, no external power needed.',
      'Must stay vertical; sensitive to density/viscosity; glass fragile unless metal-armoured.'
    ]
  },
  memory: {
    mnemonic: 'Area varies, Δp stays.',
    expansion: [
      'Area Aa widens as float climbs the tapered vertical glass tube',
      'Pressure drop Δp stays constant because Vf(ρf − ρ)g = Δp·Af balances weight',
      'Direct linear scale with 10:1 rangeability; density factor √[(ρf − ρ)/ρ]'
    ],
    story: 'Imagine wind holding a Ping-Pong ball steady inside an inverted traffic cone: blow harder and it climbs to a wider ring where the same pressure difference holds its weight!',
    flow: 'Upward Flow -> Drag + Buoyancy > Weight -> Float Rises -> Larger Aa -> Equilibrium Q',
    revise30s: [
      'Q = Cd·Aa·√[2gVf(ρf - ρ)/(Af·ρ)] (linear with Aa).',
      'Float materials: SS, Al, glass, plastic; metal tube + magnetic follower for HP/opaque.',
      'Uses: lab gases/liquids, purge flows, medical oxygen.'
    ]
  },
  flashcards: [
    { front: 'Why does a Rotameter have a nearly linear scale unlike an Orifice meter?', back: 'In a Rotameter Δp is constant and annular area Aa increases almost linearly with float height, so Q is directly proportional to Aa rather than √Δp.' },
    { front: 'Why are slanted grooves cut on a Rotameter float and when are metal tubes used?', back: 'Slanted grooves impart gentle rotation to keep the float centered without rubbing the glass wall. Metal tubes with magnetic followers handle opaque or high-pressure fluids.' },
    { front: 'What density correction factor applies when changing metered fluid?', back: 'Calibration shifts proportionally to √[(ρf − ρ)/ρ], where ρf is float density and ρ is the new fluid density.' }
  ],
  quiz: [
    {
      q: 'Which statement accurately contrasts a Rotameter with an Orifice meter?',
      options: ['Both pressure drop and area stay constant', 'Pressure drop stays nearly constant while annular area Aa varies', 'It operates purely horizontally', 'Rangeability is below 2:1'],
      answer: 1,
      explain: 'A Rotameter is a variable-area meter balancing constant Δp·Af against net submerged float weight.'
    },
    {
      q: 'What is the typical rangeability and density-correction scaling of a standard Rotameter?',
      options: ['3:1 and ρ²', '10:1 and √[(ρf − ρ)/ρ]', '100:1 and ρ/ρf', '2:1 and 1/μ'],
      answer: 1,
      explain: 'Rotameters typically offer ~10:1 rangeability and scale with √[(ρf − ρ)/ρ] for fluid density changes.'
    }
  ],
  selfTest: [
    { q: 'Derive the constant pressure drop relation and volumetric flow equation Q for a Rotameter.', a: 'At equilibrium Fb + Fd = W, so Δp·Af + Vfρg = Vfρfg giving Δp·Af = Vf(ρf−ρ)g = constant. From continuity across the annulus, Q = Cd·Aa·√[2gVf(ρf−ρ)/(Af·ρ)].' },
    { q: 'Explain float materials, metal-tube designs, and density correction.', a: 'Floats use SS, Al, glass, or plastic matched to fluid density. Armoured metal tubes with magnetic followers handle high pressure or opaque liquids. Fluid density changes require scaling by √[(ρf−ρ)/ρ].' },
    { q: 'List four advantages, four limitations, and three industrial/medical applications of a Rotameter.', a: 'Merits: linear scale, constant low Δp, no power needed, direct visual readout. Limits: strictly vertical mounting, fragile glass, viscosity/density sensitive, no electrical signal without follower. Uses: lab gases/liquids, purge lines, medical O2.' }
  ],
  commonMistakes: [
    'Writing Δp varies with Q² as in an orifice meter instead of Δp staying constant.',
    'Installing or sketching a Rotameter horizontally instead of strictly vertically with bottom inlet.',
    'Forgetting the √[(ρf − ρ)/ρ] density correction and metal-tube magnetic follower option.'
  ]
});
