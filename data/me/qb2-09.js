window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB2-Q9',
  unit: 'QB-2',
  code: 'QB2-Q9',
  marks: 7,
  title: 'Electromagnetic Flow Meter (Magmeter)',
  keywords: 'Electromagnetic flow meter magmeter Faraday law E = BDV Q = KE conductivity 5 uS/cm insulating liner non-magnetic pipe pulsed DC AC polarisation earthing rings',
  diagrams: [
    {
      title: 'Electromagnetic Flow Meter (3D Conduit & Cross-Sectional View)',
      caption: 'Fig. 2.9: Non-magnetic pipe with insulating liner, N-S excitation coils (field B), fluid velocity V, orthogonal flush electrodes inducing emf E, and mV readout',
      drawSteps: [
        'Draw the 3D non-magnetic pipe section on top-left lined internally with an insulating sleeve and fitted with top N and bottom S field coils.',
        'Insert the two flush electrodes perpendicular to both magnetic flux B and liquid velocity V, wired to a millivoltmeter/amplifier.',
        'Add the circular pipe cross-section on the bottom-left clearly showing mutually orthogonal B (vertical), V (into/along axis), and E (horizontal across D).',
        'Include earthing rings at the flange ends and the right-hand derivation + worked example panel.',
        'Place all 10+ clear labels cleanly with leader lines.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb209-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
          <marker id="qb209-barr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
          <pattern id="qb209-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">ELECTROMAGNETIC FLOW METER (FARADAY'S LAW)</text>

        <!-- Step 1: 3D Conduit, Flanges, Earthing Rings, Liner & Field Coils -->
        <g data-step="1">
          <!-- Left & Right Earthing Rings / Flanges -->
          <rect x="180" y="136" width="14" height="92" fill="url(#qb209-hatch)" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="506" y="136" width="14" height="92" fill="url(#qb209-hatch)" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Outer Non-Magnetic Pipe Wall -->
          <rect x="194" y="148" width="312" height="68" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <!-- Insulating Liner (PTFE/Rubber) -->
          <rect x="194" y="158" width="312" height="48" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
          <!-- Conducting Liquid Core -->
          <rect x="194" y="164" width="312" height="36" fill="#ccfbf1"/>

          <!-- Top N Pole & Field Coil -->
          <rect x="292" y="96" width="116" height="48" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
          <path d="M 304 106 Q 316 98 328 106 Q 340 114 352 106 Q 364 98 376 106 Q 388 114 396 106" fill="none" stroke="#991b1b" stroke-width="2"/>
          <text x="350" y="134" text-anchor="middle" font-size="14" font-weight="800" fill="#dc2626">N</text>

          <!-- Bottom S Pole & Field Coil -->
          <rect x="292" y="220" width="116" height="48" rx="4" fill="#dbeafe" stroke="#0284C7" stroke-width="2"/>
          <path d="M 304 252 Q 316 244 328 252 Q 340 260 352 252 Q 364 244 376 252 Q 388 260 396 252" fill="none" stroke="#0369a1" stroke-width="2"/>
          <text x="350" y="240" text-anchor="middle" font-size="14" font-weight="800" fill="#0284C7">S</text>
        </g>

        <!-- Step 2: Flush Electrodes + Flow Arrows V + Magnetic Flux B + mV Meter -->
        <g data-step="2">
          <!-- Flow Velocity Arrows V through conduit -->
          <line x1="208" y1="182" x2="296" y2="182" stroke="#0F766E" stroke-width="2.6" marker-end="url(#qb209-arr)"/>
          <line x1="400" y1="182" x2="488" y2="182" stroke="#0F766E" stroke-width="2.6" marker-end="url(#qb209-arr)"/>
          <text x="252" y="177" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">V</text>

          <!-- Magnetic Flux lines B from N to S -->
          <line x1="330" y1="146" x2="330" y2="216" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,2" marker-end="url(#qb209-barr)"/>
          <line x1="350" y1="146" x2="350" y2="216" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="4,2" marker-end="url(#qb209-barr)"/>
          <line x1="370" y1="146" x2="370" y2="216" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,2" marker-end="url(#qb209-barr)"/>

          <!-- Front/Rear Electrodes shown via side leads on 3D view & Millivoltmeter -->
          <circle cx="350" cy="182" r="6" fill="#f59e0b" stroke="#0f172a" stroke-width="1.8"/>
          <polyline points="356,182 470,182 470,104 590,104" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="634" cy="104" r="34" fill="#ffffff" stroke="#0F766E" stroke-width="2.4"/>
          <text x="634" y="102" text-anchor="middle" font-size="14" font-weight="700" fill="#0F766E">mV</text>
          <text x="634" y="118" text-anchor="middle" font-size="9.5" fill="#475569">Amp / Readout</text>
        </g>

        <!-- Step 3: Cross-Sectional End View Showing Orthogonal B, D, V, E -->
        <g data-step="3">
          <rect x="190" y="294" width="320" height="232" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
          <text x="350" y="316" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">Pipe Cross-Section (Orthogonal B, V, E)</text>
          <!-- N & S poles in cross-section -->
          <rect x="308" y="324" width="84" height="24" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
          <text x="350" y="340" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">N Pole (+)</text>
          <rect x="308" y="486" width="84" height="24" rx="4" fill="#dbeafe" stroke="#0284C7" stroke-width="1.8"/>
          <text x="350" y="502" text-anchor="middle" font-size="12" font-weight="700" fill="#0284C7">S Pole</text>

          <!-- Circular Non-Magnetic Pipe + Liner + Fluid -->
          <circle cx="350" cy="416" r="64" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="350" cy="416" r="54" fill="#fef3c7" stroke="#b45309" stroke-width="1.6"/>
          <circle cx="350" cy="416" r="46" fill="#ccfbf1" stroke="#0F766E" stroke-width="1.6"/>

          <!-- Vertical B arrow across pipe -->
          <line x1="350" y1="352" x2="350" y2="482" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3" marker-end="url(#qb209-barr)"/>
          <text x="364" y="382" font-size="12" font-weight="700" fill="#dc2626">B</text>

          <!-- Fluid Flow Out-of-Page Dot V -->
          <circle cx="350" cy="416" r="10" fill="#ffffff" stroke="#0F766E" stroke-width="2"/>
          <circle cx="350" cy="416" r="3.5" fill="#0F766E"/>
          <text x="366" y="434" font-size="11.5" font-weight="700" fill="#0F766E">V (flow)</text>

          <!-- Horizontal Electrodes e1 & e2 separated by Diameter D -->
          <rect x="276" y="408" width="28" height="16" fill="#f59e0b" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="396" y="408" width="28" height="16" fill="#f59e0b" stroke="#0f172a" stroke-width="1.8"/>
          <text x="262" y="420" text-anchor="end" font-size="11.5" font-weight="700">e1(&minus;)</text>
          <text x="434" y="420" font-size="11.5" font-weight="700">e2(+)</text>
        </g>

        <!-- Step 4: Equations, Conditions & Worked Example Panel -->
        <g data-step="4">
          <rect x="546" y="162" width="332" height="364" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="712" y="190" text-anchor="middle" font-size="13" font-weight="700" fill="#115E59">Faraday Equations &amp; Conditions</text>
          <text x="712" y="220" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">E = B &middot; D &middot; V</text>
          <text x="712" y="248" text-anchor="middle" font-size="12">Q = (&pi;D&sup2; / 4) &middot; V = (&pi;D / 4B) &middot; E</text>
          <text x="712" y="276" text-anchor="middle" font-size="13" font-weight="700" fill="#0F766E">Q = K &middot; E &nbsp; (K = &pi;D / 4B)</text>

          <line x1="566" y1="296" x2="858" y2="296" stroke="#cbd5e1" stroke-width="1.4"/>
          <text x="712" y="320" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">Key Operating Conditions</text>
          <text x="712" y="344" text-anchor="middle" font-size="11">&bull; Conductivity &gt; 5 &mu;S/cm (no oil/gas)</text>
          <text x="712" y="364" text-anchor="middle" font-size="11">&bull; Pipe must remain 100% FULL</text>
          <text x="712" y="384" text-anchor="middle" font-size="11">&bull; Pulsed DC / AC stops polarisation</text>
          <text x="712" y="404" text-anchor="middle" font-size="11">&bull; Earthing rings ground stray noise</text>

          <rect x="564" y="424" width="296" height="86" rx="6" fill="#ffffff" stroke="#0F766E" stroke-width="1.4"/>
          <text x="712" y="446" text-anchor="middle" font-size="11.5" font-weight="700" fill="#115E59">Numerical Example</text>
          <text x="712" y="468" text-anchor="middle" font-size="11.2">Given: B = 0.5 T, D = 0.1 m, V = 2 m/s</text>
          <text x="712" y="490" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">E = 0.5 &times; 0.1 &times; 2 = 0.1 V (100 mV)</text>
        </g>

        <!-- Step 5: Non-Overlapping Labels (>= 8) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="154" y1="84" x2="292" y2="112" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="72" width="138" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="85" y="88" text-anchor="middle" fill="#dc2626">N Pole &amp; Field Coil</text>
          </g>
          <g class="svg-label-item">
            <line x1="154" y1="132" x2="220" y2="152" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="120" width="138" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="85" y="136" text-anchor="middle">Non-Magnetic Pipe</text>
          </g>
          <g class="svg-label-item">
            <line x1="154" y1="178" x2="210" y2="162" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="166" width="138" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="85" y="182" text-anchor="middle" fill="#b45309">Insulating Liner</text>
          </g>
          <g class="svg-label-item">
            <line x1="154" y1="226" x2="216" y2="188" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="214" width="138" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="85" y="230" text-anchor="middle" fill="#0F766E">Fluid Velocity V</text>
          </g>
          <g class="svg-label-item">
            <line x1="154" y1="274" x2="292" y2="248" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="262" width="138" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="85" y="278" text-anchor="middle" fill="#0284C7">S Pole &amp; Field Coil</text>
          </g>
          <g class="svg-label-item">
            <line x1="154" y1="354" x2="348" y2="372" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="342" width="138" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="85" y="358" text-anchor="middle" fill="#dc2626">Magnetic Field B</text>
          </g>
          <g class="svg-label-item">
            <line x1="154" y1="414" x2="276" y2="416" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="402" width="138" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="85" y="418" text-anchor="middle" fill="#b45309">Flush Electrodes (e1, e2)</text>
          </g>
          <g class="svg-label-item">
            <line x1="154" y1="474" x2="262" y2="424" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="462" width="138" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="85" y="478" text-anchor="middle" fill="#0F766E">Induced EMF (E)</text>
          </g>
          <g class="svg-label-item">
            <line x1="513" y1="136" x2="554" y2="76" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="554" y="64" width="142" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="625" y="80" text-anchor="middle">Earthing Flanges/Rings</text>
          </g>
          <g class="svg-label-item">
            <line x1="668" y1="104" x2="720" y2="76" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="720" y="64" width="154" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="797" y="80" text-anchor="middle" fill="#0F766E">Millivoltmeter / Amp</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="30" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">EXAM SKETCH: ELECTROMAGNETIC FLOW METER</text>
        <rect x="80" y="150" width="360" height="100" fill="none" stroke="#0f172a" stroke-width="2.5"/>
        <rect x="80" y="164" width="360" height="72" fill="#fef3c7" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="210" y="86" width="100" height="58" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="260" y="122" text-anchor="middle" font-size="16" font-weight="700" fill="#dc2626">N</text>
        <rect x="210" y="256" width="100" height="58" fill="#dbeafe" stroke="#0284C7" stroke-width="2"/>
        <text x="260" y="292" text-anchor="middle" font-size="16" font-weight="700" fill="#0284C7">S</text>
        <line x1="260" y1="144" x2="260" y2="256" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3"/>
        <line x1="100" y1="200" x2="420" y2="200" stroke="#0F766E" stroke-width="2.5"/>
        <text x="150" y="190" font-size="13" font-weight="700" fill="#0F766E">Velocity V</text>
        <circle cx="670" cy="240" r="85" fill="none" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="670" cy="240" r="74" fill="#fef3c7" stroke="#0f172a" stroke-width="1.5"/>
        <rect x="570" y="232" width="30" height="16" fill="#f59e0b" stroke="#0f172a" stroke-width="2"/>
        <rect x="740" y="232" width="30" height="16" fill="#f59e0b" stroke="#0f172a" stroke-width="2"/>
        <text x="670" y="135" text-anchor="middle" font-size="14" font-weight="700" fill="#dc2626">N &rarr; B &darr; S</text>
        <text x="670" y="420" text-anchor="middle" font-size="15" font-weight="700">E = B &middot; D &middot; V &nbsp;&rArr;&nbsp; Q = (&pi;D/4B) &middot; E</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Principle, Construction & Why Liner is Essential',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Principle (Faraday's Law):</strong> Whenever an electrically conducting liquid flows at velocity <em>V</em> perpendicular to a transverse magnetic field <em>B</em>, an electromotive force (<em>emf</em>) is induced mutually perpendicular to both field and flow velocity—here the conducting liquid acts as the moving conductor.
        </div>
        <h4>Construction</h4>
        <ul>
          <li><strong>Non-Magnetic Pipe with Insulating Liner:</strong> Austenitic stainless steel or composite pipe lined internally with PTFE/neoprene rubber.</li>
          <li><strong>Why Non-Magnetic Pipe &amp; Liner?</strong> The pipe must be <strong>non-magnetic</strong> so the magnetic flux passes cleanly into the liquid rather than shunting through the pipe wall, and the <strong>insulating liner</strong> stops the metal wall from short-circuiting the microvolt-level induced emf.</li>
          <li><strong>Field Coils &amp; Flush Electrodes:</strong> External saddle/toroidal coils produce North–South poles; two opposing flush metal electrodes sense potential across pipe diameter <em>D</em> and feed a high-impedance millivoltmeter/amplifier.</li>
        </ul>
      `
    },
    {
      heading: '2. Derivation, Operating Conditions & Worked Example',
      icon: '&#129518;',
      html: `
        <p>By Faraday's law for a liquid column of length equal to pipe internal diameter <strong>D</strong> moving at velocity <strong>V</strong> through flux density <strong>B</strong>:</p>
        <div class="me-eq">
          Induced EMF: &nbsp; <strong>E = B &middot; D &middot; V</strong><br>
          Flow Rate: &nbsp; Q = <span class="me-frac"><span class="me-num">&pi; D&sup2;</span><span class="me-den">4</span></span> &middot; V = <span class="me-frac"><span class="me-num">&pi; D</span><span class="me-den">4 B</span></span> &middot; E<br>
          Meter Relation: &nbsp; <strong>Q = K &middot; E</strong> &nbsp; where &nbsp; K = <span class="me-frac"><span class="me-num">&pi; D</span><span class="me-den">4 B</span></span>
        </div>
        <ul>
          <li><strong>Key Conditions:</strong> Liquid electrical conductivity must exceed roughly <strong>5 &mu;S/cm</strong> and the pipe must stay completely <strong>full</strong>.</li>
          <li><strong>Excitation Mode:</strong> Uses <strong>pulsed DC</strong> (or AC) coil excitation rather than steady DC to eliminate electrochemical electrode polarisation and allow zero-drift rejection.</li>
          <li><strong>Installation:</strong> Maintain full pipe section, fit metallic <strong>earthing rings</strong> at flanges to establish a clean fluid reference potential, and keep the meter away from strong stray external magnetic fields.</li>
        </ul>
        <div class="block-def">
          <strong>Worked Example:</strong> If B = 0.5 T, D = 0.1 m, and V = 2 m/s:<br>
          <strong>E = B &middot; D &middot; V = 0.5 &times; 0.1 &times; 2 = 0.1 V (100 mV)</strong>.
        </div>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Zero flow obstruction and zero permanent pressure loss, no moving parts, strictly linear output, meters slurries and corrosive fluids smoothly, bidirectional measurement, and readings are <strong>independent of density and viscosity</strong>.</div>
        <div class="block-lim"><strong>Limitations:</strong> Cannot measure non-conducting fluids (gases, oils, pure hydrocarbons), relatively expensive, requires external electrical power, electrodes suffer fouling/coating in greasy fluids, and sensitive to electrical noise if poorly earthed.</div>
        <p><strong>Applications:</strong> Municipal water and sewage treatment plants, paper pulp slurries, food/dairy beverages, corrosive chemical lines, and biomedical <strong>blood flow</strong> measurement.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Faraday Law:</strong> Conducting liquid = moving conductor across transverse N-S magnetic field B.',
      '<strong>Pipe + Liner:</strong> Non-magnetic pipe lets flux enter; insulating liner prevents emf short-circuiting.',
      '<strong>Conditions:</strong> Conductivity > 5 µS/cm, pipe 100% full, pulsed DC/AC stops polarisation.'
    ],
    equations: 'E = B·D·V | Q = (πD²/4)·V = (πD/4B)·E = K·E | Ex: 0.5×0.1×2 = 0.1 V',
    bullets: [
      'Zero pressure drop, bidirectional, handles slurries, independent of ρ and μ.',
      'No oils/gases; install earthing rings, full pipe, avoid strong stray fields.'
    ]
  },
  memory: {
    mnemonic: 'B-D-V: Fleming\'s right hand, emf across the pipe.',
    expansion: [
      'B = Magnetic flux density across pipe, D = Pipe diameter (conductor length), V = Liquid velocity',
      'Right-hand rule puts induced voltage E perpendicular to both B and V across the flush electrodes',
      'Volumetric flow Q = (πD/4B)·E = K·E directly linear once B stays constant'
    ],
    story: 'Picture salty water racing like a copper rod between two fridge magnets N and S—Fleming\'s right-hand rule pushes a voltage straight out to the left and right pipe walls!',
    flow: 'Conductive Fluid (>5 µS/cm) -> Transverse Field B -> Induced E = BDV -> Q = K·E',
    revise30s: [
      'Why liner? Stops metal pipe from short-circuiting E; non-magnetic lets B enter.',
      'Example: B = 0.5 T, D = 0.1 m, V = 2 m/s -> E = 0.1 V.',
      'Uses: water/sewage, pulp, food, corrosive chemicals, blood flow.'
    ]
  },
  flashcards: [
    { front: 'Why does an electromagnetic flow meter need a non-magnetic pipe and an insulating liner?', back: 'The non-magnetic wall lets magnetic flux pass into the fluid instead of shunting through steel, while the insulating liner stops the metal wall from shorting out the induced emf.' },
    { front: 'Calculate induced emf when B = 0.5 T, D = 0.1 m, and V = 2 m/s, and state minimum conductivity.', back: 'E = B·D·V = 0.5 × 0.1 × 2 = 0.1 V. Liquid conductivity must exceed ~5 µS/cm.' },
    { front: 'Why is pulsed DC (or AC) used instead of steady DC excitation?', back: 'Pulsed DC/AC prevents electrochemical polarisation and gas bubbling on the electrodes while rejecting DC galvanic offsets.' }
  ],
  quiz: [
    {
      q: 'What is the induced emf in an electromagnetic flow meter with B = 0.5 T, pipe diameter D = 0.1 m, and liquid velocity V = 2 m/s?',
      options: ['0.01 V', '0.1 V', '1.0 V', '10 V'],
      answer: 1,
      explain: 'E = B·D·V = 0.5 × 0.1 × 2 = 0.1 V.'
    },
    {
      q: 'Which fluid CANNOT be measured by a standard electromagnetic flow meter?',
      options: ['Raw river water', 'Paper pulp slurry', 'Mineral lubricating oil / dry air', 'Dilute acid stream'],
      answer: 2,
      explain: 'Oils and gases have conductivity well below 5 µS/cm and induce no measurable Faraday emf.'
    }
  ],
  selfTest: [
    { q: 'Derive Q = K·E from Faraday\'s law E = B·D·V and work out B = 0.5 T, D = 0.1 m, V = 2 m/s.', a: 'Q = (πD²/4)·V; substituting V = E/(BD) gives Q = (πD/4B)·E = K·E. Numerical: E = 0.5×0.1×2 = 0.1 V.' },
    { q: 'Explain why non-magnetic pipe, insulating liner, pulsed DC/AC, and earthing rings are used.', a: 'Non-magnetic pipe admits flux B; liner stops wall short-circuit; pulsed DC/AC stops polarisation; earthing rings ground the liquid against electrical noise.' },
    { q: 'State four advantages/limitations and four applications of Magmeters.', a: 'Merits: zero head loss, no moving parts, handles slurries, viscosity independent. Limits: needs conductivity >5 µS/cm, expensive, power needed, electrode fouling. Uses: sewage, pulp, food, chemicals, blood flow.' }
  ],
  commonMistakes: [
    'Writing E = B·A·V instead of conductor length D (E = B·D·V).',
    'Forgetting why both non-magnetic pipe AND insulating liner are necessary.',
    'Assuming Magmeters work on hydrocarbon oils, steam, or dry compressed air.'
  ]
});
