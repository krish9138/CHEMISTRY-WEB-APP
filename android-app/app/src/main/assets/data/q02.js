window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 2,
  unit: 'Unit 1',
  code: 'U1-Q2',
  marks: 6,
  title: 'Zeolite (Permutit) Water Softening Process',
  keywords: 'zeolite permutit natrolite Na2O Al2O3 xSiO2 yH2O Na2Ze CaZe MgZe brine 10% NaCl injector backwash service regeneration turbid acidic hot NaHCO3',
  diagrams: [
    {
      title: 'Zeolite (Permutit) Softener with Brine Tank & Control Valves',
      caption: 'Fig. 1.3: Zeolite Water Softener with Brine Tank, Injector, Numbered Operating Valves & Flow Paths',
      drawSteps: [
        'Draw the vertical pressure cylinder supported at the bottom with a perforated support plate.',
        'Pack the lower gravel support layer and thick middle Sodium Zeolite (Na2Ze) bed, plus top spray distributor.',
        'Draw the side Brine Tank (10% NaCl) and brine injector connected to the top inlet.',
        'Draw numbered valves (V1 Hard Water Inlet, V2 Backwash/Drain, V3 Brine Regeneration, V4 Soft Water Outlet) and bottom drain.',
        'Add service (downward) and regeneration/backwash arrows and clean leader-line labels.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="q2v2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7"/>
          </marker>
          <pattern id="q2v2-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
          <pattern id="q2v2-zeo" width="12" height="12" patternUnits="userSpaceOnUse">
            <rect width="12" height="12" fill="#ffedd5"/>
            <circle cx="3" cy="3" r="1.8" fill="#ea580c" fill-opacity="0.45" stroke="#9a3412" stroke-width="0.9"/>
            <circle cx="9" cy="9" r="1.8" fill="#ea580c" fill-opacity="0.45" stroke="#9a3412" stroke-width="0.9"/>
          </pattern>
          <pattern id="q2v2-grav" width="16" height="12" patternUnits="userSpaceOnUse">
            <rect width="16" height="12" fill="#e2e8f0"/>
            <ellipse cx="5" cy="4" rx="3.5" ry="2.1" fill="#cbd5e1" stroke="#334155" stroke-width="1"/>
            <ellipse cx="12" cy="9" rx="3.2" ry="2" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">ZEOLITE (PERMUTIT) WATER SOFTENING &amp; REGENERATION PLANT</text>

        <g data-step="1">
          <rect x="330" y="102" width="260" height="352" rx="22" fill="url(#q2v2-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="338" y="110" width="244" height="336" rx="16" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M 338 164 Q 370 159 402 164 T 466 164 T 530 164 T 582 164 L 582 430 Q 582 446 566 446 L 354 446 Q 338 446 338 430 Z" fill="#eff6ff" stroke="#0284C7" stroke-width="1.3"/>
        </g>

        <g data-step="2">
          <rect x="339" y="180" width="242" height="156" fill="url(#q2v2-zeo)" stroke="#0f172a" stroke-width="1.4"/>
          <rect x="339" y="336" width="242" height="62" fill="url(#q2v2-grav)" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="339" y1="398" x2="581" y2="398" stroke="#0f172a" stroke-width="2.6" stroke-dasharray="10,4"/>
          <!-- Spray Distributor -->
          <line x1="390" y1="138" x2="530" y2="138" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="402,138 397,147 407,147" fill="#0284C7"/>
          <polygon points="460,138 455,147 465,147" fill="#0284C7"/>
          <polygon points="518,138 513,147 523,147" fill="#0284C7"/>
        </g>

        <g data-step="3">
          <!-- Side Brine Tank on Legs -->
          <rect x="64" y="176" width="144" height="118" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
          <path d="M 66 206 Q 94 201 122 206 T 178 206 T 206 206 L 206 292 L 66 292 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
          <line x1="82" y1="294" x2="82" y2="416" stroke="#0f172a" stroke-width="3"/>
          <line x1="190" y1="294" x2="190" y2="416" stroke="#0f172a" stroke-width="3"/>
          <line x1="54" y1="416" x2="218" y2="416" stroke="#475569" stroke-width="2"/>
          <!-- Brine Pipe & Injector -->
          <polyline points="208,244 268,244 268,122 330,122" fill="none" stroke="#0f172a" stroke-width="2.2"/>
          <polygon points="268,142 260,162 276,162" fill="#fde68a" stroke="#0f172a" stroke-width="1.5"/>
        </g>

        <g data-step="4">
          <!-- V1 Hard Water Inlet -->
          <polyline points="200,72 460,72 460,138" fill="none" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="295,65 313,79 313,65 295,79" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="304" cy="52" r="10" fill="#0284C7"/><text x="304" y="56" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">V1</text>
          <!-- V3 Brine Valve -->
          <polygon points="224,237 242,251 242,237 224,251" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="233" cy="222" r="10" fill="#b45309"/><text x="233" y="226" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">V3</text>
          <!-- V4 Soft Water Outlet -->
          <line x1="590" y1="424" x2="736" y2="424" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="642,417 660,431 660,417 642,431" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="651" cy="402" r="10" fill="#15803D"/><text x="651" y="406" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">V4</text>
          <!-- V2 Drain / Backwash -->
          <line x1="460" y1="454" x2="460" y2="520" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="453,474 467,488 467,474 453,488" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <circle cx="482" cy="481" r="10" fill="#dc2626"/><text x="482" y="485" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">V2</text>
        </g>

        <g data-step="5">
          <line x1="210" y1="72" x2="270" y2="72" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q2v2-arr)"/>
          <line x1="268" y1="215" x2="268" y2="175" class="flow-anim" stroke="#b45309" stroke-width="2" marker-end="url(#q2v2-arr)"/>
          <line x1="364" y1="210" x2="364" y2="305" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q2v2-arr)"/>
          <line x1="556" y1="210" x2="556" y2="305" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q2v2-arr)"/>
          <line x1="460" y1="305" x2="460" y2="210" stroke="#b45309" stroke-width="1.8" stroke-dasharray="4,3" marker-end="url(#q2v2-arr)"/>
          <line x1="680" y1="424" x2="730" y2="424" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q2v2-arr)"/>
          <line x1="460" y1="500" x2="460" y2="528" class="flow-anim" stroke="#dc2626" stroke-width="2" marker-end="url(#q2v2-arr)"/>
        </g>

        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="200" y1="72" x2="175" y2="72" stroke="#475569" stroke-width="1.2"/><circle cx="200" cy="72" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="18" y="54" width="154" height="32" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="166" y="69" text-anchor="end">Hard Water Inlet (V1)</text>
            <text x="166" y="83" text-anchor="end" font-size="10.5" fill="#475569">(Service cycle)</text>
          </g>
          <g class="svg-label-item">
            <line x1="530" y1="138" x2="618" y2="112" stroke="#475569" stroke-width="1.2"/><circle cx="530" cy="138" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="622" y="96" width="210" height="28" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="628" y="115">Spray Distributor</text>
          </g>
          <g class="svg-label-item">
            <line x1="590" y1="176" x2="618" y2="168" stroke="#475569" stroke-width="1.2"/><circle cx="590" cy="176" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="622" y="152" width="190" height="28" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="628" y="170">Closed Steel Shell</text>
          </g>
          <g class="svg-label-item">
            <line x1="581" y1="252" x2="618" y2="252" stroke="#475569" stroke-width="1.2"/><circle cx="581" cy="252" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="622" y="234" width="260" height="34" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="628" y="249">Zeolite Bed (Na<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">Ze)</tspan></text>
            <text x="628" y="263" font-size="10.5" fill="#475569">(Regeneration arrow &uarr; / Service &darr;)</text>
          </g>
          <g class="svg-label-item">
            <line x1="581" y1="362" x2="618" y2="352" stroke="#475569" stroke-width="1.2"/><circle cx="581" cy="362" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="622" y="338" width="220" height="26" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="628" y="356">Gravel Bed &amp; Perforated Support</text>
          </g>
          <g class="svg-label-item">
            <line x1="136" y1="176" x2="136" y2="146" stroke="#475569" stroke-width="1.2"/><circle cx="136" cy="176" r="2.8" fill="#b45309"/>
            <rect class="label-bg" x="34" y="114" width="206" height="30" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="137" y="133" text-anchor="middle">10% Brine (NaCl) Tank &amp; V3</text>
          </g>
          <g class="svg-label-item">
            <line x1="268" y1="152" x2="215" y2="160" stroke="#475569" stroke-width="1.2"/><circle cx="268" cy="152" r="2.8" fill="#b45309"/>
            <rect class="label-bg" x="218" y="150" width="106" height="24" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="271" y="166" text-anchor="middle">Brine Injector</text>
          </g>
          <g class="svg-label-item">
            <line x1="736" y1="424" x2="736" y2="452" stroke="#475569" stroke-width="1.2"/><circle cx="736" cy="424" r="2.8" fill="#15803D"/>
            <rect class="label-bg" x="646" y="454" width="234" height="34" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="763" y="469" text-anchor="middle" fill="#15803D">Soft Water Outlet (V4)</text>
            <text x="763" y="483" text-anchor="middle" font-size="10.5" fill="#475569">(Residual Hardness ~10 ppm)</text>
          </g>
          <g class="svg-label-item">
            <line x1="460" y1="530" x2="518" y2="530" stroke="#475569" stroke-width="1.2"/><circle cx="460" cy="530" r="2.8" fill="#dc2626"/>
            <rect class="label-bg" x="522" y="514" width="246" height="30" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="528" y="534">Drain Valve (V2 — Backwash/Waste)</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="q2v2s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="30" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0f172a">3-MIN EXAM SKETCH: ZEOLITE WATER SOFTENER</text>
        <g data-step="1"><rect x="330" y="100" width="240" height="350" rx="18" fill="none" stroke="#0f172a" stroke-width="2.2"/></g>
        <g data-step="2"><rect x="330" y="185" width="240" height="145" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,3"/><rect x="330" y="330" width="240" height="65" fill="none" stroke="#0f172a" stroke-width="1.6"/><line x1="330" y1="395" x2="570" y2="395" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="8,4"/><line x1="395" y1="140" x2="505" y2="140" stroke="#0f172a" stroke-width="2"/></g>
        <g data-step="3"><rect x="70" y="180" width="130" height="110" fill="none" stroke="#0f172a" stroke-width="2"/><polyline points="200,235 265,235 265,120 330,120" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#q2v2s-arr)"/></g>
        <g data-step="4"><polyline points="180,75 450,75 450,140" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#q2v2s-arr)"/><line x1="570" y1="420" x2="720" y2="420" stroke="#0f172a" stroke-width="2" marker-end="url(#q2v2s-arr)"/><line x1="450" y1="450" x2="450" y2="515" stroke="#0f172a" stroke-width="2" marker-end="url(#q2v2s-arr)"/></g>
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><rect class="label-bg" x="30" y="60" width="145" height="24" fill="#fff"/><text x="170" y="77" text-anchor="end">Hard Water Inlet (V1)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="58" y="220" width="150" height="24" fill="#fff"/><text x="135" y="238" text-anchor="middle">10% NaCl Brine (V3)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="380" y="245" width="140" height="24" fill="#fff"/><text x="450" y="262" text-anchor="middle">Zeolite Bed (Na2Ze)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="390" y="350" width="120" height="24" fill="#fff"/><text x="450" y="367" text-anchor="middle">Gravel + Plate</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="726" y="406" width="150" height="24" fill="#fff"/><text x="730" y="423">Soft Water (V4)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="466" y="490" width="140" height="24" fill="#fff"/><text x="470" y="507">Drain Valve (V2)</text></g>
        </g>
      </svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Zeolite Process & 3 Numericals)',
      icon: '&#128221;',
      html: `<p><strong>Name:</strong> from Greek <em>zein</em> (boil) + <em>lithos</em> (stone): boiling stone. Sodium zeolite Na<sub>2</sub>O&middot;Al<sub>2</sub>O<sub>3</sub>&middot;xSiO<sub>2</sub>&middot;yH<sub>2</sub>O exchanges its sodium ions with cations such as Ca<sup>2+</sup> and Mg<sup>2+</sup>, so it is used for softening.</p>
      <p><strong>Natural zeolites:</strong> non-porous, e.g. green sands, treated by washing, heating and NaOH; natrolite is an important one. <strong>Synthetic zeolites:</strong> porous with gel structure, prepared from solutions of sodium silicate and aluminium hydroxide, or by heating china clay, feldspar and soda ash, cooling and granulating. Natural zeolites are more durable than synthetic.</p>
      <p><strong>Process:</strong> hard water passes through a bed of granulated sodium zeolite in a long cylinder; Ca<sup>2+</sup> and Mg<sup>2+</sup> are taken up in exchange for Na<sup>+</sup>.</p>
      <div class="eq">CaCl<sub>2</sub> + Na<sub>2</sub>Ze &rarr; CaZe + 2NaCl<br>MgSO<sub>4</sub> + Na<sub>2</sub>Ze &rarr; MgZe + Na<sub>2</sub>SO<sub>4</sub><br>Ca(HCO<sub>3</sub>)<sub>2</sub> + Na<sub>2</sub>Ze &rarr; CaZe + 2NaHCO<sub>3</sub></div>
      <div class="eq"><strong>Regeneration (10% NaCl brine):</strong> CaZe + 2NaCl &rarr; CaCl<sub>2</sub> + Na<sub>2</sub>Ze</div>
      <div class="block-adv"><strong>Advantages:</strong> removes hardness down to about 10 ppm <em>(CHECK: note says &ldquo;completely&rdquo;; see VERIFY.md)</em>; compact, less space; adjusts itself to different hardness; no sludge or precipitate.</div>
      <div class="block-lim"><strong>Limitations:</strong> acid radicals are not removed; excess acidity or alkalinity attacks zeolite (pH about 7 preferred); turbid water should not be fed; hot water cannot be used as zeolite tends to dissolve; treated water has about 25% more dissolved solids than lime-soda water.</div>
      <h4>Numericals (CaCO<sub>3</sub> equivalent of NaCl = mass &times; 50/58.5)</h4>
      <ol>
        <li>15,000 L of water of 256.5 ppm hardness is softened; regeneration needs 100 L NaCl solution. NaCl = 256.5 &times; 15000 &times; 58.5/50 mg = <strong>4501.6 g</strong>; strength = <strong>45.02 g/L</strong>.</li>
        <li>Softener regenerated by 150 L of NaCl solution of 150 g/L. NaCl = 22,500 g = 19,231 g CaCO<sub>3</sub>. Water of 600 ppm (0.6 g/L) softened = <strong>32,051 L</strong>.</li>
        <li>1000 L of water softened; regeneration used 30 L NaCl of 1500 mg/L. NaCl = 45 g; hardness = 45 &times; 50/58.5 &times; 1000/1000 = <strong>38.46 ppm</strong>.</li>
      </ol>`
    },
    {
      heading: 'Additional points — Definition, Origin & Why It Works',
      icon: '&#128167;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> <strong>Zeolite</strong> (from Greek <em>zein</em> = boil, <em>lithos</em> = stone) is a hydrated <strong>sodium aluminosilicate</strong> with the general formula <code>Na<sub>2</sub>O&middot;Al<sub>2</sub>O<sub>3</sub>&middot;xSiO<sub>2</sub>&middot;yH<sub>2</sub>O</code> (where x = 2–10 and y = 2–6), conveniently represented as <strong>Na<sub>2</sub>Ze</strong>. It exchanges its loosely held <strong>Na<sup>+</sup></strong> ions reversibly for hardness-causing <strong>Ca<sup>2+</sup></strong> and <strong>Mg<sup>2+</sup></strong> ions in water.
        </div>
        <p><strong>Introduction &amp; Principle:</strong> The zeolite (or <em>Permutit</em>) process is an <strong>external, ion-exchange type softening method</strong>. Unlike the lime-soda process, it adds no precipitating chemical to the water being softened and produces <strong>no sludge</strong>.</p>
        <p><strong>Why It Works:</strong> The porous aluminosilicate framework carries a permanent negative charge balanced by mobile Na<sup>+</sup> cations. Divalent <strong>Ca<sup>2+</sup></strong> and <strong>Mg<sup>2+</sup></strong> ions are held much more strongly by the negatively charged lattice, so they readily displace Na<sup>+</sup> during softening. Conversely, passing a high concentration of <strong>NaCl (10% brine)</strong> reverses this chemical equilibrium by mass action during regeneration.</p>
      `
    },
    {
      heading: 'Additional points — Types of Zeolites & Construction',
      icon: '&#9881;',
      html: `
        <p><strong>Two Types of Zeolites:</strong></p>
        <ul>
          <li><strong>Natural Zeolites:</strong> Naturally occurring green minerals such as <strong>natrolite</strong> (<code>Na<sub>2</sub>O&middot;Al<sub>2</sub>O<sub>3</sub>&middot;4SiO<sub>2</sub>&middot;2H<sub>2</sub>O</code>). They are <strong>non-porous, rigid, and mechanically durable</strong>, though lower in exchange capacity.</li>
          <li><strong>Synthetic Zeolites (Permutit):</strong> Prepared artificially by fusing sodium carbonate, alumina, and silica into a <strong>porous, gel-like</strong> granular structure with much higher surface area and <strong>higher exchange capacity</strong> per unit mass.</li>
        </ul>
        <p><strong>Construction (Fig. 1.3):</strong> The plant consists of a <strong>closed cylindrical steel shell</strong> packed with a thick active <strong>zeolite bed</strong> supported on a graded <strong>gravel bed</strong> above a <strong>perforated support plate</strong>. It is fitted with a top <strong>hard water inlet with spray distributor (V1)</strong>, a bottom <strong>soft water outlet (V4)</strong>, a side-mounted <strong>10% NaCl brine tank with valve (V3) and brine injector</strong>, and a bottom <strong>drain / backwash valve (V2)</strong>.</p>
      `
    },
    {
      heading: 'Additional points — Working, Balanced Equations & Operating Cycle',
      icon: '&#9883;',
      html: `
        <p><strong>Operating Cycle (4 Stages):</strong></p>
        <ol>
          <li><strong>Service (Softening):</strong> Hard water enters through valve <strong>V1</strong> via the spray distributor and percolates downward through the zeolite bed at a controlled rate. <strong>Ca<sup>2+</sup> and Mg<sup>2+</sup> are held by the bed</strong> as insoluble <code>CaZe</code> and <code>MgZe</code> while an equivalent amount of harmless Na<sup>+</sup> enters the softened water:
            <div class="eq">
              Ca(HCO<sub>3</sub>)<sub>2</sub> + Na<sub>2</sub>Ze &rarr; CaZe + 2NaHCO<sub>3</sub><br>
              Mg(HCO<sub>3</sub>)<sub>2</sub> + Na<sub>2</sub>Ze &rarr; MgZe + 2NaHCO<sub>3</sub><br>
              CaCl<sub>2</sub> + Na<sub>2</sub>Ze &rarr; CaZe + 2NaCl &nbsp; | &nbsp; MgCl<sub>2</sub> + Na<sub>2</sub>Ze &rarr; MgZe + 2NaCl<br>
              CaSO<sub>4</sub> + Na<sub>2</sub>Ze &rarr; CaZe + Na<sub>2</sub>SO<sub>4</sub> &nbsp; | &nbsp; MgSO<sub>4</sub> + Na<sub>2</sub>Ze &rarr; MgZe + Na<sub>2</sub>SO<sub>4</sub>
            </div>
          </li>
          <li><strong>Exhaustion &amp; Backwash:</strong> Once all Na<sup>+</sup> ions are replaced (bed becomes <code>CaZe/MgZe</code>), hardness appears in the outlet. Supply is stopped and an upward <strong>backwash</strong> flow loosens the compacted bed and flushes out trapped dirt via drain <strong>V2</strong>.</li>
          <li><strong>Brining (Regeneration):</strong> Valve <strong>V3</strong> opens and <strong>10% NaCl brine</strong> is injected slowly through the exhausted bed to restore active <code>Na<sub>2</sub>Ze</code>:
            <div class="eq">
              CaZe + 2NaCl (10% brine) &rarr; Na<sub>2</sub>Ze + CaCl<sub>2</sub>&darr; (to drain)<br>
              MgZe + 2NaCl (10% brine) &rarr; Na<sub>2</sub>Ze + MgCl<sub>2</sub>&darr; (to drain)
            </div>
          </li>
          <li><strong>Rinse:</strong> Soluble CaCl<sub>2</sub>, MgCl<sub>2</sub>, and excess brine are washed out through drain <strong>V2</strong> and rinsed with clean water before resuming service.</li>
        </ol>
      `
    },
    {
      heading: 'Additional points — Pre-Treatment, Advantages, Limitations & Conclusion',
      icon: '&#9878;',
      html: `
        <p><strong>Required Pre-Treatment:</strong> Filter or coagulate <strong>turbid water</strong>, neutralise <strong>acidic/strongly alkaline water</strong> to ~pH 7, and cool <strong>hot water</strong> before feeding to the softener.</p>
        <div class="block-adv">
          <strong>Advantages:</strong> (1) Low residual hardness of <strong>about 10 ppm</strong>; (2) <strong>Compact equipment</strong> with zero sludge formation; (3) <strong>Automatically adjusts</strong> to varying raw-water hardness; (4) Simple to operate requiring less technical skill.
        </div>
        <div class="block-lim">
          <strong>Limitations:</strong> (1) <strong>Turbid water</strong> clogs zeolite pores; (2) <strong>Acidic water destroys</strong> the bed and strongly alkaline water harms it; (3) <strong>Hot water</strong> tends to dissolve the zeolite gel; (4) <strong>Fe<sup>2+</sup> and Mn<sup>2+</sup></strong> form zeolites that are very hard to regenerate; (5) <strong>Anions remain</strong> untouched; (6) <strong>NaHCO<sub>3</sub></strong> in softened water decomposes inside boilers to give corrosive CO<sub>2</sub> and NaOH causing <strong>caustic embrittlement</strong>.
        </div>
        <p><strong>Applications &amp; Conclusion:</strong> Ideal for clear, nearly neutral water in laundries, households, textile mills, and low- or medium-pressure boilers, though unsuitable where completely demineralized water is needed for high-pressure boilers.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Zeolite (Na<sub>2</sub>Ze):</strong> Hydrated sodium aluminosilicate (Na<sub>2</sub>O&middot;Al<sub>2</sub>O<sub>3</sub>&middot;xSiO<sub>2</sub>&middot;yH<sub>2</sub>O).',
      '<strong>Types:</strong> Natural (natrolite, non-porous) vs. Synthetic (permutit, porous gel, higher capacity).',
      '<strong>Operating Cycle:</strong> Service &rarr; Backwash &rarr; Brining (10% NaCl) &rarr; Rinse.',
      '<strong>Residual Hardness:</strong> ~10 ppm; zero sludge; avoid <strong>T-A-H</strong> (Turbid, Acidic, Hot) water.'
    ],
    equations: 'CaCl2 + Na2Ze -> CaZe + 2NaCl | Ca(HCO3)2 + Na2Ze -> CaZe + 2NaHCO3 | CaZe + 2NaCl (10% brine) -> Na2Ze + CaCl2',
    bullets: [
      'Removes all Ca2+ and Mg2+ hardness without precipitation.',
      'Leaves Na+ salts (NaHCO3 causes caustic embrittlement in high-P boilers).',
      'Fe and Mn foul the bed permanently; anions are not removed.'
    ]
  },
  memory: {
    mnemonic: 'BOIL-STONE SWAPS',
    expansion: [
      'Stone name (Greek zein + lithos)',
      'Two types (natural non-porous, synthetic porous)',
      'Swap Ca/Mg for Na',
      'Brine 10% recharges',
      'Merits: 10-ppm, small, self-adjusting, no sludge',
      'Limits A-A-T-H-25 (acid radicals, acidity/alkali, turbid, hot, 25% more solids)'
    ],
    story: 'Think of a sponge holding friendly sodium guests (Na+). When hard water passes through, heavy calcium and magnesium guests push sodium out and take their seats. Once every seat is full, flushing the sponge with a crowded 10% salt (NaCl) bath forces sodium back into every seat while dirty CaCl2 washes down the drain!',
    flow: 'Service (Hard Water -> V1 -> Na2Ze -> V4 Soft Water) -> Backwash (V2) -> Brining (10% NaCl V3) -> Rinse -> Service',
    revise30s: [
      'Formula: Na2O·Al2O3·xSiO2·yH2O (Na2Ze).',
      'Natural (natrolite, non-porous) vs. Synthetic (permutit, porous).',
      'Cycle: Service -> Backwash -> 10% NaCl Brine Regeneration -> Rinse.',
      'Residual ~10 ppm; zero sludge; avoid Turbid, Acidic, Hot, Fe/Mn water.'
    ]
  },
  flashcards: [
    { front: 'Write the chemical formula and Greek origin of Zeolite.', back: 'Greek zein (boil) + lithos (stone); Na2O·Al2O3·xSiO2·yH2O (written Na2Ze).' },
    { front: 'How is an exhausted zeolite bed regenerated?', back: 'By passing 10% NaCl brine solution: CaZe + 2NaCl -> Na2Ze + CaCl2 (washed to drain).' },
    { front: 'List the 4 steps of the Zeolite operating cycle in order.', back: '1. Service (softening), 2. Backwash, 3. Brining (10% NaCl), 4. Rinse.' },
    { front: 'Why should zeolite-softened water containing temporary hardness not be fed to high-pressure boilers?', back: 'Temporary hardness converts to NaHCO3, which decomposes in boilers to CO2 (corrosion) and NaOH (caustic embrittlement).' },
    { front: 'What are the 3 water conditions (T-A-H) that damage a zeolite bed?', back: 'Turbid water (clogs pores), Acidic/strongly alkaline water (destroys bed), Hot water (dissolves bed).' }
  ],
  quiz: [
    {
      q: 'Which solution concentration is used to regenerate an exhausted zeolite bed?',
      options: ['10% CaCl2', '10% NaCl brine', '2% HCl', '5% NaOH'],
      answer: 1,
      explain: '10% NaCl brine supplies high Na+ concentration to displace Ca2+/Mg2+ and restore Na2Ze.'
    },
    {
      q: 'What is the typical residual hardness of zeolite-softened water?',
      options: ['0–2 ppm', 'About 10 ppm', '50–60 ppm', '100 ppm'],
      answer: 1,
      explain: 'Zeolite softening lowers hardness to about 10 ppm without forming sludge.'
    },
    {
      q: 'Which salt formed during zeolite softening of Ca(HCO3)2 causes caustic embrittlement in boilers?',
      options: ['NaCl', 'Na2SO4', 'NaHCO3', 'CaCO3'],
      answer: 2,
      explain: 'Ca(HCO3)2 + Na2Ze -> CaZe + 2NaHCO3; NaHCO3 hydrolyzes to NaOH in boilers.'
    }
  ],
  selfTest: [
    { q: 'State the chemical composition of zeolite and differentiate natural vs. synthetic zeolites.', a: 'Hydrated sodium aluminosilicate Na2O·Al2O3·xSiO2·yH2O (Na2Ze). Natural (e.g., natrolite) is non-porous and durable; synthetic (permutit) is porous, gel-like, with higher exchange capacity.' },
    { q: 'Write balanced equations for softening Ca(HCO3)2, MgCl2, and CaSO4 with Na2Ze.', a: 'Ca(HCO3)2 + Na2Ze -> CaZe + 2NaHCO3; MgCl2 + Na2Ze -> MgZe + 2NaCl; CaSO4 + Na2Ze -> CaZe + Na2SO4.' },
    { q: 'Describe the four stages of the zeolite operating cycle.', a: '1. Service (downward softening), 2. Backwash (upward cleaning), 3. Brining (10% NaCl regeneration), 4. Rinse (flushing CaCl2/MgCl2).' },
    { q: 'Explain why turbid, acidic, hot, and Fe/Mn-bearing waters must be pre-treated before zeolite softening.', a: 'Turbidity clogs pores, acids/alkalis destroy the bed, hot water dissolves it, and Fe/Mn form hard-to-regenerate zeolites.' },
    { q: 'List four advantages and four limitations of the zeolite process.', a: 'Advantages: ~10 ppm hardness, compact, no sludge, auto-adjusts to hardness. Limitations: T-A-H sensitivity, Fe/Mn fouling, anions remain, NaHCO3 causes boiler corrosion/embrittlement.' }
  ],
  commonMistakes: [
    'Writing that zeolite removes anions (it only exchanges Ca2+ and Mg2+ cations for Na+, leaving Cl-, SO4^2-, and HCO3-).',
    'Forgetting the Backwash and Rinse steps around 10% NaCl brining during regeneration.',
    'Confusing zeolite regeneration (10% NaCl brine) with ion-exchange resin regeneration (dilute HCl and NaOH).'
  ]
});
