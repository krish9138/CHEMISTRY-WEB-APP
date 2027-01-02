window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 5,
  unit: 'Unit 1',
  code: 'U1-Q5',
  marks: 6,
  title: 'Boiler Feed Water and Boiler Troubles',
  keywords: 'boiler feed water troubles scale sludge blow-down corrosion oxygen hydrazine N2H4 sodium sulphite CO2 MgCl2 chain reaction caustic embrittlement sodium ferroate Na2FeO2 priming foaming',
  diagrams: [
    {
      title: 'Boiler Drum (Scale & Sludge) and Priming & Foaming',
      caption: 'Fig. 1.6: (A) Boiler Drum with Scale, Sludge & Blow-Down Valve; (B) Priming (Wet Steam) & Foaming Bubbles',
      drawSteps: [
        'Draw the left Boiler Drum shell with Steam Outlet valve, water level, and Furnace flames underneath.',
        'Add hard Scale crust on the heated lower walls and loose Sludge settled at the bottom above the Blow-Down Valve.',
        'On the right panel, draw a boiler drum experiencing Priming (droplets carried into steam pipe) and persistent Foaming bubbles.',
        'Add flow arrows for steam carryover, blow-down discharge, and heat flames.',
        'Label every part clearly using straight leader lines.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="q5v2a-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7"/>
          </marker>
          <pattern id="q5v2a-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
          <pattern id="q5v2a-sludge" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="#475569"/>
            <circle cx="6" cy="6" r="1.3" fill="#334155"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="26" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">BOILER TROUBLES: (A) SCALE &amp; SLUDGE vs. (B) PRIMING &amp; FOAMING</text>
        <line x1="450" y1="42" x2="450" y2="540" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6,4"/>

        <!-- PANEL A: BOILER DRUM -->
        <text x="225" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">(A) Boiler Drum: Scale &amp; Sludge</text>
        <g data-step="1">
          <rect x="82" y="120" width="286" height="266" rx="48" fill="url(#q5v2a-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="94" y="132" width="262" height="242" rx="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M 94 214 Q 126 208 158 214 T 222 214 T 286 214 T 356 214 L 356 336 Q 356 374 318 374 L 132 374 Q 94 374 94 336 Z" fill="#eff6ff" stroke="#0284C7" stroke-width="1.4"/>
          <line x1="225" y1="74" x2="225" y2="120" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="218,88 232,102 232,88 218,102" fill="#fff" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="225" y1="95" x2="242" y2="95" stroke="#0f172a" stroke-width="1.4"/><line x1="242" y1="88" x2="242" y2="102" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Furnace Flames -->
          <path d="M 120 434 Q 130 398 140 434 Q 150 396 160 434 Q 170 398 180 434" fill="none" stroke="#dc2626" stroke-width="2"/>
          <path d="M 270 434 Q 280 398 290 434 Q 300 396 310 434 Q 320 398 330 434" fill="none" stroke="#dc2626" stroke-width="2"/>
        </g>

        <g data-step="2">
          <!-- Hard Rough Scale Crust -->
          <path d="M 94 246 L 106 258 L 99 278 L 110 296 L 102 320 L 116 350 L 146 374 L 132 374 Q 94 374 94 336 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.4"/>
          <path d="M 356 246 L 344 258 L 351 278 L 340 296 L 348 320 L 334 350 L 304 374 L 318 374 Q 356 374 356 336 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.4"/>
          <!-- Loose Sludge -->
          <path d="M 164 374 Q 192 332 225 335 Q 258 332 286 374 Z" fill="url(#q5v2a-sludge)" stroke="#334155" stroke-width="1.3"/>
          <!-- Blow-Down Valve -->
          <line x1="225" y1="386" x2="225" y2="452" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="218,408 232,422 232,408 218,422" fill="#fff" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="225" y1="415" x2="241" y2="415" stroke="#0f172a" stroke-width="1.4"/><line x1="241" y1="408" x2="241" y2="422" stroke="#0f172a" stroke-width="1.8"/>
        </g>

        <!-- PANEL B: PRIMING & FOAMING -->
        <text x="675" y="54" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">(B) Priming (Wet Steam) &amp; Foaming</text>
        <g data-step="3">
          <rect x="532" y="120" width="286" height="266" rx="48" fill="url(#q5v2a-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="544" y="132" width="262" height="242" rx="38" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <path d="M 544 244 Q 576 236 608 244 T 672 244 T 736 244 T 806 244 L 806 336 Q 806 374 768 374 L 582 374 Q 544 374 544 336 Z" fill="#eff6ff" stroke="#0284C7" stroke-width="1.4"/>
          <!-- Persistent Foam Bubbles Layer -->
          <circle cx="570" cy="232" r="10" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
          <circle cx="592" cy="226" r="12" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
          <circle cx="618" cy="230" r="11" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
          <circle cx="645" cy="224" r="13" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
          <circle cx="674" cy="228" r="11" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
          <circle cx="702" cy="224" r="12" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
          <circle cx="730" cy="230" r="11" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
          <circle cx="758" cy="226" r="12" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
          <circle cx="784" cy="232" r="10" fill="#fef3c7" stroke="#b45309" stroke-width="1.3"/>
          <!-- Wet Steam Carryover Droplets rising into Steam Outlet -->
          <polyline points="675,120 675,78 748,78" fill="none" stroke="#0f172a" stroke-width="2.4"/>
          <circle cx="655" cy="184" r="4" fill="#0284C7"/><circle cx="675" cy="162" r="4.5" fill="#0284C7"/>
          <circle cx="696" cy="188" r="4" fill="#0284C7"/><circle cx="675" cy="134" r="4" fill="#0284C7"/>
          <circle cx="704" cy="78" r="3.5" fill="#0284C7"/>
          <text x="675" y="420" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">High surface-tension foam + rapid boiling</text>
          <text x="675" y="438" text-anchor="middle" font-size="10.5" fill="#dc2626">carries salt-laden water droplets into turbine</text>
        </g>

        <g data-step="4">
          <line x1="225" y1="86" x2="225" y2="62" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q5v2a-arr)"/>
          <line x1="225" y1="436" x2="225" y2="466" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q5v2a-arr)"/>
          <line x1="675" y1="205" x2="675" y2="100" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q5v2a-arr)"/>
          <line x1="690" y1="78" x2="742" y2="78" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q5v2a-arr)"/>
        </g>

        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><line x1="242" y1="68" x2="262" y2="68" stroke="#475569" stroke-width="1"/><circle cx="225" cy="68" r="2.6" fill="#0284C7"/><rect class="label-bg" x="266" y="54" width="110" height="24" rx="4" fill="#fff" fill-opacity="0.92"/><text x="270" y="70">Steam Outlet</text></g>
          <g class="svg-label-item"><line x1="160" y1="168" x2="72" y2="152" stroke="#475569" stroke-width="1"/><circle cx="160" cy="168" r="2.6" fill="#0f172a"/><rect class="label-bg" x="12" y="138" width="60" height="26" rx="4" fill="#fff" fill-opacity="0.92"/><text x="68" y="155" text-anchor="end">Shell</text></g>
          <g class="svg-label-item"><line x1="225" y1="176" x2="365" y2="162" stroke="#475569" stroke-width="1"/><circle cx="225" cy="176" r="2.6" fill="#475569"/><rect class="label-bg" x="368" y="148" width="76" height="26" rx="4" fill="#fff" fill-opacity="0.92"/><text x="372" y="165">Steam Space</text></g>
          <g class="svg-label-item"><line x1="104" y1="296" x2="70" y2="296" stroke="#475569" stroke-width="1"/><circle cx="104" cy="296" r="2.6" fill="#0f172a"/><rect class="label-bg" x="10" y="278" width="58" height="32" rx="4" fill="#fff" fill-opacity="0.92"/><text x="64" y="294" text-anchor="end">Hard</text><text x="64" y="308" text-anchor="end">Scale</text></g>
          <g class="svg-label-item"><line x1="225" y1="354" x2="352" y2="354" stroke="#475569" stroke-width="1"/><circle cx="225" cy="354" r="2.6" fill="#0f172a"/><rect class="label-bg" x="355" y="340" width="88" height="26" rx="4" fill="#fff" fill-opacity="0.92"/><text x="359" y="357">Loose Sludge</text></g>
          <g class="svg-label-item"><line x1="225" y1="472" x2="225" y2="492" stroke="#475569" stroke-width="1"/><circle cx="225" cy="472" r="2.6" fill="#0f172a"/><rect class="label-bg" x="148" y="494" width="154" height="26" rx="4" fill="#fff" fill-opacity="0.92"/><text x="225" y="511" text-anchor="middle">Blow-Down Valve</text></g>
          <g class="svg-label-item"><line x1="150" y1="434" x2="108" y2="454" stroke="#dc2626" stroke-width="1"/><circle cx="150" cy="434" r="2.6" fill="#dc2626"/><rect class="label-bg" x="28" y="446" width="76" height="24" rx="4" fill="#fff" fill-opacity="0.92"/><text x="66" y="462" text-anchor="middle" fill="#dc2626">Furnace Heat</text></g>
          <g class="svg-label-item"><line x1="748" y1="78" x2="778" y2="78" stroke="#0284C7" stroke-width="1"/><circle cx="748" cy="78" r="2.6" fill="#0284C7"/><rect class="label-bg" x="782" y="62" width="106" height="32" rx="4" fill="#fff" fill-opacity="0.92"/><text x="786" y="77" fill="#0284C7">Wet Steam</text><text x="786" y="91" font-size="10.5" fill="#dc2626">(Priming)</text></g>
          <g class="svg-label-item"><line x1="784" y1="226" x2="824" y2="210" stroke="#b45309" stroke-width="1"/><circle cx="784" cy="226" r="2.6" fill="#b45309"/><rect class="label-bg" x="826" y="194" width="66" height="32" rx="4" fill="#fff" fill-opacity="0.92"/><text x="830" y="209" fill="#b45309">Foaming</text><text x="830" y="223" font-size="10.5" fill="#475569">Bubbles</text></g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="q5v2as-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="30" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0f172a">3-MIN EXAM SKETCH: BOILER DRUM &amp; PRIMING/FOAMING</text>
        <g data-step="1"><rect x="85" y="120" width="270" height="250" rx="35" fill="none" stroke="#0f172a" stroke-width="2.2"/><line x1="85" y1="215" x2="355" y2="215" stroke="#0f172a" stroke-width="1.5"/><line x1="220" y1="120" x2="220" y2="68" stroke="#0f172a" stroke-width="2" marker-end="url(#q5v2as-arr)"/></g>
        <g data-step="2"><polyline points="85,260 102,285 95,330 130,370" fill="none" stroke="#0f172a" stroke-width="2"/><path d="M 165 370 Q 220 330 275 370" fill="none" stroke="#0f172a" stroke-width="2" stroke-dasharray="4,2"/><line x1="220" y1="370" x2="220" y2="445" stroke="#0f172a" stroke-width="2" marker-end="url(#q5v2as-arr)"/></g>
        <g data-step="3"><rect x="535" y="120" width="270" height="250" rx="35" fill="none" stroke="#0f172a" stroke-width="2.2"/><line x1="535" y1="245" x2="805" y2="245" stroke="#0f172a" stroke-width="1.5"/><circle cx="600" cy="232" r="10" fill="none" stroke="#0f172a"/><circle cx="650" cy="230" r="10" fill="none" stroke="#0f172a"/><circle cx="700" cy="232" r="10" fill="none" stroke="#0f172a"/><polyline points="670,120 670,75 745,75" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#q5v2as-arr)"/></g>
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><rect class="label-bg" x="240" y="60" width="100" height="24" fill="#fff"/><text x="244" y="76">Steam Outlet</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="12" y="290" width="65" height="24" fill="#fff"/><text x="72" y="306" text-anchor="end">Scale</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="200" y="330" width="80" height="22" fill="#fff"/><text x="240" y="346">Sludge</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="150" y="454" width="140" height="24" fill="#fff"/><text x="220" y="470" text-anchor="middle">Blow-Down Valve</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="752" y="62" width="130" height="24" fill="#fff"/><text x="756" y="78">Wet Steam (Priming)</text></g>
        </g>
      </svg>`
    },
    {
      title: 'Riveted Boiler Joint Concentration Cell (Caustic Embrittlement)',
      caption: 'Fig. 1.7: Riveted Boiler Plate Concentration Cell Showing Concentrated NaOH Crack (Anode) & Grain-Boundary Cracking Inset',
      drawSteps: [
        'Draw two overlapping hatched steel boiler plates joined together by a heavy central rivet.',
        'Draw the hairline capillary crack in the stressed lower plate filled with concentrated NaOH (Anode).',
        'Mark the unstressed outer plate in dilute boiler water as Cathode, with electron flow arrows.',
        'Draw the circular magnified grain-boundary inset showing intergranular cracking along iron grains.',
        'Label all parts and add the sodium ferroate (Na2FeO2) reaction.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="q5v2b-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7"/>
          </marker>
          <pattern id="q5v2b-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.4"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">CAUSTIC EMBRITTLEMENT: RIVETED JOINT CONCENTRATION CELL</text>

        <g data-step="1">
          <rect x="92" y="210" width="330" height="66" fill="url(#q5v2b-hatch)" stroke="#0f172a" stroke-width="2"/>
          <rect x="190" y="276" width="420" height="66" fill="url(#q5v2b-hatch)" stroke="#0f172a" stroke-width="2"/>
          <!-- Rivet -->
          <path d="M 248 210 C 248 176, 322 176, 322 210 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
          <rect x="262" y="210" width="46" height="132" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M 248 342 C 248 376, 322 376, 322 342 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
        </g>

        <g data-step="2">
          <!-- Stress Lines + Hairline Crack -->
          <path d="M 240 226 Q 226 244 240 260" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
          <path d="M 332 292 Q 346 310 332 328" fill="none" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3,2"/>
          <polyline points="354,276 368,296 358,318 374,340" fill="none" stroke="#dc2626" stroke-width="3.2"/>
          <ellipse cx="364" cy="306" rx="16" ry="28" fill="#dc2626" fill-opacity="0.16"/>
        </g>

        <g data-step="3">
          <path d="M 378 308 Q 450 326 520 308" fill="none" class="flow-anim" stroke="#0284C7" stroke-width="2.2" marker-end="url(#q5v2b-arr)"/>
        </g>

        <g data-step="4">
          <line x1="370" y1="298" x2="544" y2="178" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,3"/>
          <circle cx="670" cy="170" r="105" fill="#ffffff" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="598,140 648,105 680,148 634,180" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
          <polygon points="648,105 724,112 742,162 680,148" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
          <polygon points="594,195 634,180 662,238 614,242" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
          <polygon points="680,148 742,162 728,228 662,238" fill="#f1f5f9" stroke="#64748b" stroke-width="1.4"/>
          <polyline points="648,105 680,148 662,238" fill="none" stroke="#dc2626" stroke-width="3.2"/>
        </g>

        <g data-step="5">
          <rect x="82" y="424" width="736" height="96" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
          <text x="450" y="452" text-anchor="middle" font-size="13" font-weight="700" fill="#991b1b">Na<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">CO</tspan><tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%"> + H</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">O &rarr; 2NaOH + CO</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%"></tspan></text>
          <text x="450" y="480" text-anchor="middle" font-size="13.5" font-weight="700" fill="#0f172a">Fe (Anode) + 2NaOH (Conc.) &rarr; Na<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">FeO</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%"> (Sodium ferroate) + H</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%"></tspan></text>
          <text x="450" y="505" text-anchor="middle" font-size="11.5" fill="#475569">Concentrated NaOH in stressed hairline crack = Anode | Unstressed plate = Cathode</text>
        </g>

        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><line x1="150" y1="210" x2="150" y2="176" stroke="#475569" stroke-width="1"/><circle cx="150" cy="210" r="2.6" fill="#0f172a"/><rect class="label-bg" x="72" y="148" width="156" height="26" rx="4" fill="#fff" fill-opacity="0.92"/><text x="150" y="166" text-anchor="middle">Upper Boiler Plate</text></g>
          <g class="svg-label-item"><line x1="285" y1="184" x2="345" y2="130" stroke="#475569" stroke-width="1"/><circle cx="285" cy="184" r="2.6" fill="#0f172a"/><rect class="label-bg" x="348" y="114" width="90" height="26" rx="4" fill="#fff" fill-opacity="0.92"/><text x="354" y="132">Steel Rivet</text></g>
          <g class="svg-label-item"><line x1="364" y1="340" x2="364" y2="378" stroke="#dc2626" stroke-width="1"/><circle cx="364" cy="340" r="2.6" fill="#dc2626"/><rect class="label-bg" x="260" y="380" width="210" height="32" rx="4" fill="#fff" fill-opacity="0.92"/><text x="365" y="395" text-anchor="middle" fill="#dc2626">Hairline Crack = ANODE</text><text x="365" y="408" text-anchor="middle" font-size="10.5" fill="#475569">(Concentrated NaOH)</text></g>
          <g class="svg-label-item"><line x1="540" y1="342" x2="590" y2="378" stroke="#0284C7" stroke-width="1"/><circle cx="540" cy="342" r="2.6" fill="#0284C7"/><rect class="label-bg" x="510" y="380" width="180" height="32" rx="4" fill="#fff" fill-opacity="0.92"/><text x="600" y="395" text-anchor="middle" fill="#0284C7">Unstressed Plate = CATHODE</text><text x="600" y="408" text-anchor="middle" font-size="10.5" fill="#475569">(Dilute solution)</text></g>
          <g class="svg-label-item"><line x1="670" y1="65" x2="670" y2="54" stroke="#dc2626" stroke-width="1"/><circle cx="670" cy="65" r="2.6" fill="#dc2626"/><rect class="label-bg" x="556" y="34" width="228" height="22" rx="4" fill="#fff" fill-opacity="0.92"/><text x="670" y="50" text-anchor="middle" fill="#dc2626">Grain-Boundary Cracking Inset</text></g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="q5v2bs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="30" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0f172a">3-MIN EXAM SKETCH: CAUSTIC EMBRITTLEMENT CELL</text>
        <g data-step="1"><rect x="110" y="210" width="300" height="60" fill="none" stroke="#0f172a" stroke-width="2"/><rect x="200" y="270" width="390" height="60" fill="none" stroke="#0f172a" stroke-width="2"/><rect x="260" y="190" width="40" height="160" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/></g>
        <g data-step="2"><polyline points="350,270 362,295 352,325" fill="none" stroke="#dc2626" stroke-width="3"/></g>
        <g data-step="3"><line x1="365" y1="300" x2="510" y2="300" stroke="#0f172a" stroke-width="1.8" marker-end="url(#q5v2bs-arr)"/></g>
        <g data-step="4"><circle cx="670" cy="175" r="85" fill="none" stroke="#0f172a" stroke-width="2"/><polyline points="630,120 675,170 655,245" fill="none" stroke="#dc2626" stroke-width="2.5"/></g>
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><rect class="label-bg" x="230" y="150" width="90" height="22" fill="#fff"/><text x="275" y="166" text-anchor="middle">Rivet</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="270" y="365" width="180" height="24" fill="#fff"/><text x="360" y="382" text-anchor="middle">Crack = Anode (NaOH)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="480" y="365" width="150" height="24" fill="#fff"/><text x="555" y="382" text-anchor="middle">Plate = Cathode</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="560" y="55" width="220" height="24" fill="#fff"/><text x="670" y="72" text-anchor="middle">Grain-Boundary Inset</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="180" y="445" width="540" height="28" fill="#fff"/><text x="450" y="464" text-anchor="middle">Fe + 2NaOH -> Na2FeO2 (Sodium ferroate) + H2</text></g>
        </g>
      </svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Boiler Feed Water & Troubles)',
      icon: '&#128221;',
      html: `<p><strong>Boiler feed water:</strong> water used in a boiler to generate steam; it should be free from suspended and dissolved objectionable matter. Feeding hard water directly causes boiler troubles: (1) scale and sludge, (2) boiler corrosion, (3) priming and foaming, (4) caustic embrittlement.</p>
      <h4>1. Scale and sludge</h4>
      <p>As steam forms, dissolved salts concentrate; on reaching saturation they precipitate on the inner walls.</p>
      <p><em>Sludge:</em> soft, muddy deposit that can be flushed out easily; being loose and slimy it can be scraped with a wire brush. Disadvantages: poor conductor of heat; excess disturbs boiler working; settles in and chokes pipes. Prevention: well-softened water; frequently replacing concentrated water with fresh water (blow-down).</p>
      <p><em>Scale:</em> hard, sticky, coherent crust firmly stuck to the inner wall; difficult to remove. Causes: (a) decomposition of calcium bicarbonate into CaCO<sub>3</sub>; (b) calcium sulphate: solubility decreases with temperature, so it deposits as hard scale on heated parts; (c) hydrolysis of Mg salts at high temperature giving Mg(OH)<sub>2</sub> soft scale; (d) silica depositing as calcium or magnesium silicate, very difficult to remove.</p>
      <p>Disadvantages: fuel wastage (low thermal conductivity); overheating needed, metal weakens and becomes unsafe for high pressure; efficiency falls due to deposits in valves and condenser; explosion danger when thick scale cracks, water suddenly touches overheated plates and much steam forms. Removal: thermal shock; chemicals; frequent blow-down if loosely adhering. Prevention: external or internal treatment.</p>
      <h4>2. Boiler corrosion</h4>
      <p>Destruction of boiler material by chemical or electrochemical attack of its environment.</p>
      <ul>
        <li><strong>Dissolved O<sub>2</sub></strong> attacks at high temperature. Remove by hydrazine or sodium sulphide/sulphite, or mechanical deaeration: Na<sub>2</sub>S + 2O<sub>2</sub> &rarr; Na<sub>2</sub>SO<sub>4</sub>; N<sub>2</sub>H<sub>4</sub> + O<sub>2</sub> &rarr; N<sub>2</sub> + 2H<sub>2</sub>O</li>
        <li><strong>Dissolved CO<sub>2</sub>:</strong> CO<sub>2</sub> + H<sub>2</sub>O &rarr; H<sub>2</sub>CO<sub>3</sub> (slow corrosion); also released from Mg(HCO<sub>3</sub>)<sub>2</sub> &rarr; MgCO<sub>3</sub> + H<sub>2</sub>O + CO<sub>2</sub>. Remove by ammonia: 2NH<sub>4</sub>OH + CO<sub>2</sub> &rarr; (NH<sub>4</sub>)<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O, or mechanical deaeration along with O<sub>2</sub>.</li>
        <li><strong>Acid from dissolved salts:</strong> MgCl<sub>2</sub> + 2H<sub>2</sub>O &rarr; Mg(OH)<sub>2</sub>&darr; + 2HCl; Fe + 2HCl &rarr; FeCl<sub>2</sub> + H<sub>2</sub>; FeCl<sub>2</sub> + 2H<sub>2</sub>O &rarr; Fe(OH)<sub>2</sub> + 2HCl. Acid is regenerated, so a little MgCl<sub>2</sub> corrodes to a large extent.</li>
      </ul>
      <h4>3. Priming &amp; Foaming</h4>
      <p><strong>Priming:</strong> when a boiler steams rapidly, droplets of liquid water are carried with steam (wet steam). Causes: much dissolved salt and solids; sudden boiling; high steam velocity; unsuitable boiler design; sudden increase in steam production.</p>
      <p><strong>Foaming:</strong> persistent foam or bubbles that do not break easily, due to substances such as oil which lower surface tension.</p>
      <h4>4. Caustic embrittlement</h4>
      <div class="eq">Na<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O &rarr; 2NaOH + CO<sub>2</sub></div>
      <p>The caustic soda attacks the boiler surface. Prevention: NaNO<sub>3</sub> to neutralise excess alkali; Na<sub>3</sub>PO<sub>4</sub> instead of Na<sub>2</sub>CO<sub>3</sub> for softening; tannin or lignin to block minute cracks.</p>`
    },
    {
      heading: 'Additional points — Requirements of Boiler Feed Water',
      icon: '&#128167;',
      html: `
        <div class="block-def">
          <strong>Boiler Feed Water:</strong> Water supplied to a steam-generating boiler to raise steam. Because water evaporates continuously while salts stay behind, feed water must meet strict limits: <strong>hardness below 0.2 ppm</strong>, <strong>caustic alkalinity 0.15–0.45 ppm</strong>, <strong>soda alkalinity 0.45–1.0 ppm</strong>, and must be <strong>free from suspended matter, dissolved O<sub>2</sub> and CO<sub>2</sub>, and oil</strong>.
        </div>
      `
    },
    {
      heading: 'Additional points — Sludge and Scale Formation',
      icon: '&#9888;',
      html: `
        <p><strong>1. Sludge:</strong> Soft, loose, slimy precipitate formed in colder parts of the boiler by salts whose solubility increases with temperature (<code>MgCO<sub>3</sub>, MgCl<sub>2</sub>, CaCl<sub>2</sub>, MgSO<sub>4</sub></code>). Sludge is a poor conductor too, wastes heat, and may choke pipes, but it is easily flushed out by regular <strong>blow-down</strong>.</p>
        <p><strong>2. Scale:</strong> Hard, dense adherent crust deposited tightly on heated boiler walls (Fig. 1.6A). <strong>Causes:</strong> (a) Decomposition of <code>Ca(HCO<sub>3</sub>)<sub>2</sub> &rarr; CaCO<sub>3</sub> + H<sub>2</sub>O + CO<sub>2</sub></code>; (b) Lower solubility of <code>CaSO<sub>4</sub></code> at high temperature; (c) Hydrolysis of <code>MgCl<sub>2</sub> + 2H<sub>2</sub>O &rarr; Mg(OH)<sub>2</sub> + 2HCl</code>; (d) Dissolved silica forming hard <code>CaSiO<sub>3</sub></code>.</p>
        <p><strong>Effects of Scale:</strong> Fuel wastage (insulating crust), overheating and weakening of boiler metal, lower efficiency, and <strong>explosion risk</strong> if cracked scale suddenly exposes red-hot steel to water.</p>
        <p><strong>Removal &amp; Prevention:</strong> Wire brush or scraper when loose; heating then sudden cooling (thermal shock) when brittle; <strong>5–10% HCl</strong> for CaCO<sub>3</sub>; <strong>EDTA</strong> for CaSO<sub>4</sub>; regular blow-down. Prevent via external softening and internal conditioning.</p>
      `
    },
    {
      heading: 'Additional points — Boiler Corrosion (O2, CO2 & MgCl2 Hydrolysis)',
      icon: '&#9883;',
      html: `
        <p>Decay of boiler iron shell and tubes by chemical or electrochemical attack from three agents:</p>
        <ul>
          <li><strong>Dissolved O<sub>2</sub>:</strong> Oxidizes iron to rust. Remove via mechanical <strong>deaeration</strong>, <strong>hydrazine (N<sub>2</sub>H<sub>4</sub>)</strong>, or sodium sulphite:
            <div class="eq">
              4Fe + 6H<sub>2</sub>O + 3O<sub>2</sub> &rarr; 4Fe(OH)<sub>3</sub><br>
              N<sub>2</sub>H<sub>4</sub> + O<sub>2</sub> &rarr; N<sub>2</sub> + 2H<sub>2</sub>O &nbsp; | &nbsp; 2Na<sub>2</sub>SO<sub>3</sub> + O<sub>2</sub> &rarr; 2Na<sub>2</sub>SO<sub>4</sub>
            </div>
          </li>
          <li><strong>Dissolved CO<sub>2</sub>:</strong> Forms corrosive carbonic acid. Remove via deaeration or calculated ammonium hydroxide:
            <div class="eq">CO<sub>2</sub> + H<sub>2</sub>O &rarr; H<sub>2</sub>CO<sub>3</sub> &nbsp; | &nbsp; 2NH<sub>4</sub>OH + CO<sub>2</sub> &rarr; (NH<sub>4</sub>)<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O</div>
          </li>
          <li><strong>Acid from MgCl<sub>2</sub> (Autocatalytic Chain Reaction):</strong> Even trace MgCl<sub>2</sub> generates HCl which regenerates repeatedly:
            <div class="eq">
              MgCl<sub>2</sub> + 2H<sub>2</sub>O &rarr; Mg(OH)<sub>2</sub> + 2HCl<br>
              Fe + 2HCl &rarr; FeCl<sub>2</sub> + H<sub>2</sub> &nbsp; | &nbsp; FeCl<sub>2</sub> + 2H<sub>2</sub>O &rarr; Fe(OH)<sub>2</sub> + 2HCl (regenerated!)
            </div>
          </li>
        </ul>
      `
    },
    {
      heading: 'Additional points — Caustic Embrittlement, Priming & Foaming',
      icon: '&#128295;',
      html: `
        <p><strong>3. Caustic Embrittlement:</strong> Intergranular brittle cracking at stressed rivets and bends (Fig. 1.7). Residual <code>Na<sub>2</sub>CO<sub>3</sub></code> hydrolyzes inside high-pressure boilers:</p>
        <div class="eq">Na<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O &rarr; 2NaOH + CO<sub>2</sub></div>
        <p><strong>Why Embrittlement Occurs at Joints:</strong> Capillary action draws boiler water into hairline crevices, water evaporates, and NaOH concentrates at places already under mechanical stress. The concentrated stressed crack becomes <strong>anodic</strong> and the unstressed plate in dilute water becomes <strong>cathodic</strong>, dissolving iron as <strong>sodium ferroate (Na<sub>2</sub>FeO<sub>2</sub>)</strong>:</p>
        <div class="eq">Fe + 2NaOH &rarr; Na<sub>2</sub>FeO<sub>2</sub> (<strong>sodium ferroate</strong>) + H<sub>2</sub></div>
        <p><strong>Prevention:</strong> Use <strong>Na<sub>3</sub>PO<sub>4</sub></strong> instead of Na<sub>2</sub>CO<sub>3</sub>; add <strong>tannin or lignin</strong> to block hairline cracks; add <strong>Na<sub>2</sub>SO<sub>4</sub></strong> (maintain Na<sub>2</sub>SO<sub>4</sub>/NaOH ratio).</p>
        <p><strong>4. Priming &amp; Foaming (Fig. 1.6B):</strong></p>
        <ul>
          <li><strong>Priming:</strong> Water droplets carried mechanically with steam (<strong>wet steam</strong>), caused by high steam velocity, sudden boiling, high water level, or poor boiler design. Prevent by steam purifiers and controlled water level.</li>
          <li><strong>Foaming:</strong> Persistent foam bubbles on the water surface caused by oils and alkalis lowering surface tension. Prevent with <strong>castor oil</strong> anti-foam agent and prior oil removal.</li>
          <li><strong>Effects of Priming &amp; Foaming:</strong> Dissolved salts carried with wet steam deposit on superheater and turbine blades, actual water level becomes hard to judge, and thermal efficiency drops sharply.</li>
        </ul>
        <p><strong>Conclusion:</strong> Controlling feed-water hardness (&lt;0.2 ppm), scavenging O<sub>2</sub>/CO<sub>2</sub>, eliminating free NaOH, and skimming oil prevent all four boiler troubles and ensure safe, efficient steam generation.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Feed Water Limits:</strong> Hardness &lt;0.2 ppm; Caustic alkalinity 0.15–0.45 ppm; Soda 0.45–1.0 ppm.',
      '<strong>4 Troubles (S-C-C-P):</strong> Scale/Sludge, Corrosion, Caustic Embrittlement, Priming &amp; Foaming.',
      '<strong>Sodium ferroate:</strong> Fe + 2NaOH &rarr; Na<sub>2</sub>FeO<sub>2</sub> + H<sub>2</sub> at stressed rivet cracks (Anode).'
    ],
    equations: 'N2H4 + O2 -> N2 + 2H2O | FeCl2 + 2H2O -> Fe(OH)2 + 2HCl | Na2CO3 + H2O -> 2NaOH + CO2 | Fe + 2NaOH -> Na2FeO2 + H2',
    bullets: [
      'Sludge = soft/loose (blow-down); Scale = hard crust (5–10% HCl / EDTA / thermal shock).',
      'O2 removed by N2H4 or Na2SO3; CO2 by NH4OH; MgCl2 causes HCl chain corrosion.',
      'Embrittlement prevented by Na3PO4, tannin/lignin, or Na2SO4.',
      'Priming = wet steam carryover; Foaming = oil/alkali bubbles (prevent with castor oil).'
    ]
  },
  memory: {
    mnemonic: 'SCPC',
    expansion: [
      'Sludge soft (flush) / Scale hard (causes B-S-H-S: bicarbonate, sulphate, hydrolysis, silica; harms Fuel, Safety, Efficiency, Explosion)',
      'Corrosion O-C-A (oxygen, CO₂, acid)',
      'Priming + foaming (wet steam, oil)',
      'Caustic (cure N-P-T: nitrate, phosphate, tannin)'
    ],
    story: 'Picture an old iron steamship boiler: mud settles at the bottom (Sludge) while concrete bakes onto the firebox walls (Scale); acid eats holes in the hull (Corrosion); salty caustic soda sneaks into stressed rivet cracks turning iron into sodium ferroate (Caustic Embrittlement); and soapy waves splash wet droplets straight up the smokestack (Priming & Foaming)!',
    flow: 'Impure Feed Water -> Scale/Sludge + O2/CO2/MgCl2 Corrosion + Rivet Na2FeO2 Cracks + Wet Steam Priming/Foaming',
    revise30s: [
      'Hardness < 0.2 ppm; Caustic alk. 0.15–0.45 ppm; Soda alk. 0.45–1.0 ppm.',
      'Scale removal: scraper, thermal shock, 5–10% HCl (CaCO3), EDTA (CaSO4).',
      'Hydrazine (N2H4) scavenges O2 cleanly; MgCl2 triggers cyclic HCl corrosion.',
      'Na2FeO2 = sodium ferroate; prevent with Na3PO4, tannin/lignin, Na2SO4.'
    ]
  },
  flashcards: [
    { front: 'State the three target water-quality limits for boiler feed water.', back: 'Hardness < 0.2 ppm; Caustic alkalinity 0.15–0.45 ppm; Soda alkalinity 0.45–1.0 ppm; free of O2, CO2, suspended solids, and oil.' },
    { front: 'How is brittle or stubborn boiler scale removed chemically?', back: '5–10% HCl dissolves CaCO3 scale; EDTA dissolves stubborn CaSO4 scale; thermal shock or scrapers remove loose/brittle scale.' },
    { front: 'Why does a trace of MgCl2 cause massive boiler corrosion?', back: 'MgCl2 hydrolyzes to HCl, which forms FeCl2 that hydrolyzes again to regenerate HCl in a repeating chain reaction.' },
    { front: 'What is sodium ferroate and how is caustic embrittlement prevented?', back: 'Na2FeO2 formed by Fe + 2NaOH -> Na2FeO2 + H2 at stressed rivet cracks. Prevent with Na3PO4, tannin/lignin, or Na2SO4.' },
    { front: 'Distinguish Priming from Foaming and name their prevention methods.', back: 'Priming is wet steam carryover (prevent with steam purifiers & controlled level); Foaming is persistent oil/alkali bubbles (prevent with castor oil).' }
  ],
  quiz: [
    {
      q: 'What is the chemical name of Na2FeO2 formed during caustic embrittlement?',
      options: ['Sodium ferrite', 'Sodium ferroate', 'Ferric hydroxide', 'Ferrous carbonate'],
      answer: 1,
      explain: 'Fe + 2NaOH -> Na2FeO2 (sodium ferroate) + H2.'
    },
    {
      q: 'Which chemical removes dissolved oxygen without increasing dissolved solids in boiler water?',
      options: ['Sodium carbonate', 'Hydrazine (N2H4)', 'Magnesium chloride', 'Castor oil'],
      answer: 1,
      explain: 'N2H4 + O2 -> N2↑ + 2H2O leaves only nitrogen gas and pure water.'
    },
    {
      q: 'Which reagent is added specifically as an anti-foaming agent in boilers?',
      options: ['Tannin', 'EDTA', 'Castor oil', 'Ammonium hydroxide'],
      answer: 2,
      explain: 'Castor oil suppresses persistent foam bubbles caused by oil and alkalis.'
    }
  ],
  selfTest: [
    { q: 'State the hardness and alkalinity limits required for good boiler feed water.', a: 'Hardness below 0.2 ppm, caustic alkalinity 0.15–0.45 ppm, soda alkalinity 0.45–1.0 ppm, free of suspended solids, O2, CO2, and oil.' },
    { q: 'Contrast sludge and scale and give two chemical scale-removal methods.', a: 'Sludge is soft/loose in colder parts (removed by blow-down). Scale is hard adherent crust on heated walls (removed by 5–10% HCl for CaCO3 or EDTA for CaSO4).' },
    { q: 'Write equations showing how dissolved O2, dissolved CO2, and MgCl2 cause boiler corrosion.', a: '4Fe + 6H2O + 3O2 -> 4Fe(OH)3; CO2 + H2O -> H2CO3; MgCl2 + 2H2O -> Mg(OH)2 + 2HCl, Fe + 2HCl -> FeCl2 + H2, FeCl2 + 2H2O -> Fe(OH)2 + 2HCl.' },
    { q: 'Explain why caustic embrittlement localizes at riveted joints and write the reaction forming sodium ferroate.', a: 'Capillary action concentrates NaOH inside stressed crevices; stressed crack = anode, plate = cathode. Fe + 2NaOH -> Na2FeO2 (sodium ferroate) + H2.' },
    { q: 'Distinguish Priming and Foaming, their harmful effects, and prevention methods.', a: 'Priming carries water droplets with steam; foaming forms persistent bubbles from oils/alkalis. Both deposit salts on superheaters/turbines and obscure water level. Prevent via purifiers, level control, oil removal, and castor oil.' }
  ],
  commonMistakes: [
    'Calling Na2FeO2 "sodium ferrate" instead of sodium ferroate.',
    'Writing only O2 corrosion and forgetting the MgCl2 cyclic HCl regeneration reactions.',
    'Confusing Priming (wet steam carryover) with Foaming (persistent surface bubbles).'
  ]
});
