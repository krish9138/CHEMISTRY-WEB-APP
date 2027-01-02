window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 1,
  unit: 'Unit 1',
  code: 'U1-Q1',
  marks: 6,
  title: 'Hardness of Water and Lime-Soda Process (Cold and Hot)',
  keywords: 'hardness soap scum CaCO3 equivalent ppm mg/L Fr Cl temporary permanent boiling lime soda Ca(OH)2 Na2CO3 cold hot coagulant alum NaAlO2 sand filter wood-fibre',
  diagrams: [
    {
      title: 'Hot Continuous Lime-Soda Water Softener',
      caption: 'Fig. 1.1: Continuous Hot Lime-Soda Softener (80–150 °C) — Reaction Tank, Conical Sedimentation Tank & Sand Filter (15–30 ppm)',
      drawSteps: [
        'Draw the Reaction Tank (upper cylinder) tapering into the Conical Sedimentation Tank with a bottom Sludge Outlet Valve.',
        'Add the central mixing funnel, motor-driven stirrer paddles, Raw Water Inlet, Chemical (Lime + Soda) Inlet, and Superheated Steam Inlet.',
        'Draw the connecting pipe carrying clarified hot water from the upper sedimentation zone to the vertical Sand Filter on the right.',
        'Divide the Sand Filter into three graded layers: Fine Sand (top), Coarse Sand (middle), and Gravel (bottom) above a perforated plate, with the Softened Water Outlet.',
        'Add internal circulating flow arrows, settled sludge at the cone apex, and label every component cleanly with straight leader lines.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="q1v2h-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7"/>
          </marker>
          <pattern id="q1v2h-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
          <pattern id="q1v2h-fine" width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="#fef3c7"/>
            <circle cx="2" cy="2" r="0.8" fill="#78350f"/>
            <circle cx="5" cy="5" r="0.8" fill="#92400e"/>
          </pattern>
          <pattern id="q1v2h-coarse" width="10" height="10" patternUnits="userSpaceOnUse">
            <rect width="10" height="10" fill="#fde68a"/>
            <circle cx="3" cy="3" r="1.5" fill="#78350f"/>
            <circle cx="8" cy="8" r="1.5" fill="#451a03"/>
          </pattern>
          <pattern id="q1v2h-gravel" width="16" height="12" patternUnits="userSpaceOnUse">
            <rect width="16" height="12" fill="#e2e8f0"/>
            <ellipse cx="5" cy="4" rx="3.4" ry="2.2" fill="#cbd5e1" stroke="#334155" stroke-width="1"/>
            <ellipse cx="12" cy="9" rx="3.2" ry="2" fill="#94a3b8" stroke="#334155" stroke-width="1"/>
          </pattern>
          <pattern id="q1v2h-sludge" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.3" fill="#475569"/>
            <circle cx="6" cy="6" r="1.3" fill="#334155"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">HOT LIME–SODA WATER SOFTENING PLANT (80–150 °C)</text>

        <!-- Step 1: Main Reaction & Conical Sedimentation Tank -->
        <g data-step="1">
          <path d="M 192 120 L 192 268 L 296 456 L 296 484 L 324 484 L 324 456 L 428 268 L 428 120 L 420 120 L 420 265 L 316 452 L 304 452 L 200 265 L 200 120 Z" fill="url(#q1v2h-hatch)" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M 200 144 Q 230 139 260 144 T 320 144 T 380 144 T 420 144 L 420 265 L 316 452 L 304 452 L 200 265 Z" fill="#eff6ff" stroke="#0284C7" stroke-width="1.3"/>
          <!-- Sludge Outlet Valve -->
          <line x1="310" y1="484" x2="310" y2="532" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="303,496 317,510 317,496 303,510" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="310" y1="503" x2="326" y2="503" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="326" y1="496" x2="326" y2="510" stroke="#0f172a" stroke-width="2"/>
        </g>

        <!-- Step 2: Stirrer, Funnel & Inlets -->
        <g data-step="2">
          <rect x="284" y="54" width="52" height="26" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
          <text x="310" y="71" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">MOTOR</text>
          <line x1="310" y1="80" x2="310" y2="255" stroke="#0f172a" stroke-width="2.8"/>
          <line x1="276" y1="196" x2="344" y2="206" stroke="#0f172a" stroke-width="2.8"/>
          <line x1="276" y1="238" x2="344" y2="248" stroke="#0f172a" stroke-width="2.8"/>
          <path d="M 252 132 L 368 132 L 348 262 L 272 262 Z" fill="#dbeafe" fill-opacity="0.45" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Raw Water Inlet + Valve -->
          <polyline points="148,100 272,100 272,132" fill="none" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="184,93 200,107 200,93 184,107" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="192" y1="100" x2="192" y2="85" stroke="#0f172a" stroke-width="1.5"/><line x1="186" y1="85" x2="198" y2="85" stroke="#0f172a" stroke-width="2"/>
          <!-- Chemical Inlet -->
          <polygon points="344,72 384,72 370,96 358,96" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="364" y1="96" x2="364" y2="132" stroke="#0f172a" stroke-width="2.2"/>
          <!-- Superheated Steam Inlet -->
          <line x1="148" y1="205" x2="256" y2="205" stroke="#475569" stroke-width="2.4"/>
          <polygon points="168,198 184,212 184,198 168,212" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="176" y1="205" x2="176" y2="190" stroke="#0f172a" stroke-width="1.5"/><line x1="170" y1="190" x2="182" y2="190" stroke="#0f172a" stroke-width="2"/>
          <polygon points="256,199 266,205 256,211" fill="#64748b"/>
          <!-- Thermometer -->
          <rect x="400" y="76" width="8" height="58" rx="4" fill="#ffffff" stroke="#0f172a" stroke-width="1.4"/>
          <circle cx="404" cy="136" r="5.5" fill="#dc2626" stroke="#0f172a" stroke-width="1.3"/>
          <line x1="404" y1="92" x2="404" y2="132" stroke="#dc2626" stroke-width="2.4"/>
        </g>

        <!-- Step 3: Connecting Pipe to Sand Filter Shell -->
        <g data-step="3">
          <polyline points="428,154 635,154 635,178" fill="none" stroke="#0f172a" stroke-width="2.4"/>
          <line x1="492" y1="146" x2="492" y2="162" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="497" y1="146" x2="497" y2="162" stroke="#0f172a" stroke-width="2.2"/>
          <rect x="542" y="178" width="186" height="266" rx="16" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="588" y1="198" x2="682" y2="198" stroke="#0f172a" stroke-width="2.2"/>
          <path d="M 544 216 Q 570 211 596 216 T 648 216 T 700 216 T 726 216" fill="none" stroke="#0284C7" stroke-width="1.4"/>
        </g>

        <!-- Step 4: 3 Filter Beds + Softened Water Outlet -->
        <g data-step="4">
          <rect x="544" y="232" width="182" height="54" fill="url(#q1v2h-fine)" stroke="#334155" stroke-width="1.2"/>
          <rect x="544" y="286" width="182" height="56" fill="url(#q1v2h-coarse)" stroke="#334155" stroke-width="1.2"/>
          <rect x="544" y="342" width="182" height="60" fill="url(#q1v2h-gravel)" stroke="#334155" stroke-width="1.2"/>
          <line x1="544" y1="402" x2="726" y2="402" stroke="#0f172a" stroke-width="2.5" stroke-dasharray="8,4"/>
          <line x1="728" y1="422" x2="806" y2="422" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="750,415 766,429 766,415 750,429" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="758" y1="422" x2="758" y2="407" stroke="#0f172a" stroke-width="1.5"/><line x1="752" y1="407" x2="764" y2="407" stroke="#0f172a" stroke-width="2"/>
        </g>

        <!-- Step 5: Animated Flow Arrows + Settled Sludge + Labels -->
        <g data-step="5">
          <polygon points="268,386 352,386 316,452 304,452" fill="url(#q1v2h-sludge)" stroke="#475569" stroke-width="1.2"/>
          <line x1="154" y1="100" x2="176" y2="100" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2h-arr)"/>
          <line x1="150" y1="205" x2="165" y2="205" class="flow-anim" stroke="#475569" stroke-width="2" marker-end="url(#q1v2h-arr)"/>
          <line x1="292" y1="154" x2="292" y2="254" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2h-arr)"/>
          <path d="M 275 278 Q 238 308 220 250 L 220 165" fill="none" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2h-arr)"/>
          <path d="M 345 278 Q 382 308 400 250 L 400 165" fill="none" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2h-arr)"/>
          <line x1="516" y1="154" x2="588" y2="154" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2h-arr)"/>
          <line x1="310" y1="518" x2="310" y2="540" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2h-arr)"/>
          <line x1="774" y1="422" x2="802" y2="422" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2h-arr)"/>
        </g>

        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="148" y1="100" x2="124" y2="100" stroke="#475569" stroke-width="1.2"/>
            <circle cx="148" cy="100" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="14" y="84" width="108" height="28" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="118" y="103" text-anchor="end">Raw Water Inlet</text>
          </g>
          <g class="svg-label-item">
            <line x1="384" y1="78" x2="430" y2="62" stroke="#475569" stroke-width="1.2"/>
            <circle cx="384" cy="78" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="434" y="45" width="176" height="32" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="440" y="60">Chemical Inlet</text>
            <text x="440" y="74" font-size="10.5" fill="#475569">(Lime + Soda)</text>
          </g>
          <g class="svg-label-item">
            <line x1="148" y1="205" x2="128" y2="205" stroke="#475569" stroke-width="1.2"/>
            <circle cx="148" cy="205" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="16" y="188" width="110" height="34" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="122" y="203" text-anchor="end" font-size="10.5">Superheated Steam</text>
            <text x="122" y="217" text-anchor="end" font-size="10.5" fill="#dc2626">(80–150 °C)</text>
          </g>
          <g class="svg-label-item">
            <line x1="252" y1="158" x2="145" y2="152" stroke="#475569" stroke-width="1.2"/>
            <circle cx="252" cy="158" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="14" y="138" width="128" height="28" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="138" y="156" text-anchor="end">Reaction Tank + Stirrer</text>
          </g>
          <g class="svg-label-item">
            <line x1="242" y1="350" x2="154" y2="350" stroke="#475569" stroke-width="1.2"/>
            <circle cx="242" cy="350" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="14" y="334" width="138" height="32" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="148" y="349" text-anchor="end">Conical Sedimentation</text>
            <text x="148" y="363" text-anchor="end">Tank</text>
          </g>
          <g class="svg-label-item">
            <line x1="408" y1="100" x2="436" y2="104" stroke="#475569" stroke-width="1.2"/>
            <circle cx="408" cy="100" r="2.8" fill="#dc2626"/>
            <rect class="label-bg" x="438" y="92" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="444" y="108" fill="#dc2626">Thermometer (80–150 °C)</text>
          </g>
          <g class="svg-label-item">
            <line x1="600" y1="154" x2="660" y2="118" stroke="#475569" stroke-width="1.2"/>
            <circle cx="600" cy="154" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="634" y="92" width="150" height="24" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="709" y="108" text-anchor="middle">Connecting Pipe</text>
          </g>
          <g class="svg-label-item">
            <line x1="330" y1="528" x2="386" y2="528" stroke="#475569" stroke-width="1.2"/>
            <circle cx="310" cy="528" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="390" y="514" width="244" height="28" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="396" y="532">Sludge Outlet Valve (CaCO<tspan dy="3" font-size="78%">3</tspan><tspan dy="-3" font-size="100%"> + Mg(OH)</tspan><tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">)</tspan></text>
          </g>
          <g class="svg-label-item">
            <line x1="726" y1="258" x2="758" y2="258" stroke="#475569" stroke-width="1.2"/>
            <circle cx="726" cy="258" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="760" y="244" width="126" height="26" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="766" y="262">Fine Sand</text>
          </g>
          <g class="svg-label-item">
            <line x1="726" y1="314" x2="758" y2="314" stroke="#475569" stroke-width="1.2"/>
            <circle cx="726" cy="314" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="760" y="300" width="128" height="26" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="766" y="318">Coarse Sand</text>
          </g>
          <g class="svg-label-item">
            <line x1="726" y1="372" x2="758" y2="372" stroke="#475569" stroke-width="1.2"/>
            <circle cx="726" cy="372" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="760" y="358" width="122" height="26" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="766" y="376">Gravel</text>
          </g>
          <g class="svg-label-item">
            <line x1="806" y1="422" x2="806" y2="452" stroke="#475569" stroke-width="1.2"/>
            <circle cx="806" cy="422" r="2.8" fill="#0284C7"/>
            <rect class="label-bg" x="716" y="454" width="172" height="34" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="802" y="469" text-anchor="middle" fill="#0284C7">Softened Water Outlet</text>
            <text x="802" y="483" text-anchor="middle" font-size="10.5" fill="#475569">(15–30 ppm Residual)</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="q1v2hs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="30" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0f172a">3-MIN EXAM SKETCH: HOT LIME–SODA PLANT</text>
        <g data-step="1"><polygon points="190,120 420,120 420,265 305,460 190,265" fill="none" stroke="#0f172a" stroke-width="2.2"/><line x1="305" y1="460" x2="305" y2="515" stroke="#0f172a" stroke-width="2" marker-end="url(#q1v2hs-arr)"/></g>
        <g data-step="2"><polygon points="245,135 365,135 345,250 265,250" fill="none" stroke="#0f172a" stroke-width="1.8"/><line x1="305" y1="68" x2="305" y2="235" stroke="#0f172a" stroke-width="2"/><line x1="275" y1="205" x2="335" y2="205" stroke="#0f172a" stroke-width="2"/><polyline points="132,95 260,95 260,135" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#q1v2hs-arr)"/><line x1="355" y1="68" x2="355" y2="135" stroke="#0f172a" stroke-width="2" marker-end="url(#q1v2hs-arr)"/><line x1="132" y1="200" x2="250" y2="200" stroke="#0f172a" stroke-width="2" marker-end="url(#q1v2hs-arr)"/></g>
        <g data-step="3"><polyline points="420,150 630,150 630,185" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#q1v2hs-arr)"/><rect x="540" y="185" width="180" height="250" fill="none" stroke="#0f172a" stroke-width="2.2"/></g>
        <g data-step="4"><line x1="540" y1="265" x2="720" y2="265" stroke="#0f172a" stroke-width="1.5"/><line x1="540" y1="335" x2="720" y2="335" stroke="#0f172a" stroke-width="1.5"/><line x1="540" y1="400" x2="720" y2="400" stroke="#0f172a" stroke-width="1.8" stroke-dasharray="6,3"/><line x1="720" y1="418" x2="820" y2="418" stroke="#0f172a" stroke-width="2" marker-end="url(#q1v2hs-arr)"/></g>
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><rect class="label-bg" x="20" y="80" width="106" height="24" fill="#fff"/><text x="122" y="98" text-anchor="end">Raw Water</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="364" y="54" width="145" height="24" fill="#fff"/><text x="368" y="72">Lime + Soda Feed</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="14" y="184" width="114" height="24" fill="#fff"/><text x="124" y="202" text-anchor="end">Steam (80–150 °C)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="316" y="486" width="180" height="24" fill="#fff"/><text x="320" y="504">Sludge Outlet</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="565" y="220" width="130" height="24" fill="#fff"/><text x="630" y="236" text-anchor="middle">Fine Sand</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="565" y="290" width="130" height="24" fill="#fff"/><text x="630" y="306" text-anchor="middle">Coarse Sand</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="565" y="356" width="130" height="24" fill="#fff"/><text x="630" y="372" text-anchor="middle">Gravel</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="726" y="432" width="155" height="26" fill="#fff"/><text x="730" y="449">Soft Water (15–30 ppm)</text></g>
        </g>
      </svg>`
    },
    {
      title: 'Cold Continuous Lime-Soda Water Softener',
      caption: 'Fig. 1.2: Continuous Cold Lime-Soda Softener (25–30 °C) — Mixing Tank with Paddle, Coagulant Feeder, Settling Zone & Wood-Fibre Filter (50–60 ppm)',
      drawSteps: [
        'Draw the vertical outer cylindrical tank tapering to a small conical sludge hopper at the bottom.',
        'Draw the central inverted mixing cone with the motor-driven vertical paddle stirrer.',
        'Add the Raw Water Inlet and Chemical + Coagulant Feeder entering the top of the mixing cone.',
        'Add the annular Wood-Fibre Filter near the top of the settling zone and the Softened Water Outlet on the top right.',
        'Add downward/upward flow arrows, settled sludge at the base, bottom Sludge Outlet valve, and leader-line labels.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="q1v2c-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7"/>
          </marker>
          <pattern id="q1v2c-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#64748b" stroke-width="1.3"/>
          </pattern>
          <pattern id="q1v2c-wood" width="10" height="8" patternUnits="userSpaceOnUse">
            <line x1="0" y1="2" x2="10" y2="6" stroke="#92400e" stroke-width="1"/>
            <line x1="0" y1="6" x2="10" y2="2" stroke="#b45309" stroke-width="1"/>
          </pattern>
          <pattern id="q1v2c-sludge" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.3" fill="#475569"/>
            <circle cx="6" cy="6" r="1.3" fill="#334155"/>
          </pattern>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">COLD CONTINUOUS LIME–SODA WATER SOFTENER (25–30 °C)</text>

        <g data-step="1">
          <path d="M 272 120 L 272 405 L 436 476 L 436 502 L 464 502 L 464 476 L 628 405 L 628 120 L 620 120 L 620 400 L 456 471 L 444 471 L 280 400 L 280 120 Z" fill="url(#q1v2c-hatch)" stroke="#0f172a" stroke-width="1.8"/>
          <path d="M 280 156 Q 315 151 350 156 T 420 156 T 490 156 T 560 156 T 620 156 L 620 400 L 456 471 L 444 471 L 280 400 Z" fill="#eff6ff" stroke="#0284C7" stroke-width="1.3"/>
          <line x1="450" y1="502" x2="450" y2="540" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="443,510 457,524 457,510 443,524" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="450" y1="517" x2="467" y2="517" stroke="#0f172a" stroke-width="1.5"/><line x1="467" y1="510" x2="467" y2="524" stroke="#0f172a" stroke-width="2"/>
        </g>

        <g data-step="2">
          <rect x="424" y="54" width="52" height="28" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
          <text x="450" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">MOTOR</text>
          <line x1="450" y1="82" x2="450" y2="368" stroke="#0f172a" stroke-width="3"/>
          <line x1="414" y1="226" x2="486" y2="238" stroke="#0f172a" stroke-width="3"/>
          <line x1="406" y1="286" x2="494" y2="298" stroke="#0f172a" stroke-width="3"/>
          <line x1="398" y1="346" x2="502" y2="358" stroke="#0f172a" stroke-width="3"/>
          <path d="M 390 152 L 510 152 L 560 385 L 340 385 Z" fill="#dbeafe" fill-opacity="0.45" stroke="#0f172a" stroke-width="2"/>
        </g>

        <g data-step="3">
          <polyline points="212,102 414,102 414,152" fill="none" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="292,95 310,109 310,95 292,109" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="301" y1="102" x2="301" y2="87" stroke="#0f172a" stroke-width="1.6"/><line x1="294" y1="87" x2="308" y2="87" stroke="#0f172a" stroke-width="2"/>
          <polygon points="490,74 532,74 517,98 505,98" fill="#fef3c7" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="511" y1="98" x2="511" y2="152" stroke="#0f172a" stroke-width="2.2"/>
        </g>

        <g data-step="4">
          <rect x="280" y="182" width="104" height="34" fill="url(#q1v2c-wood)" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="516" y="182" width="104" height="34" fill="url(#q1v2c-wood)" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="280" y1="182" x2="384" y2="182" stroke="#0f172a" stroke-width="2" stroke-dasharray="5,3"/>
          <line x1="516" y1="182" x2="620" y2="182" stroke="#0f172a" stroke-width="2" stroke-dasharray="5,3"/>
          <line x1="628" y1="146" x2="736" y2="146" stroke="#0f172a" stroke-width="2.4"/>
          <polygon points="656,139 674,153 674,139 656,153" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="665" y1="146" x2="665" y2="131" stroke="#0f172a" stroke-width="1.5"/><line x1="658" y1="131" x2="672" y2="131" stroke="#0f172a" stroke-width="2"/>
        </g>

        <g data-step="5">
          <polygon points="355,432 545,432 456,471 444,471" fill="url(#q1v2c-sludge)" stroke="#475569" stroke-width="1.2"/>
          <line x1="224" y1="102" x2="275" y2="102" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2c-arr)"/>
          <line x1="422" y1="178" x2="422" y2="335" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2c-arr)"/>
          <line x1="478" y1="178" x2="478" y2="335" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2c-arr)"/>
          <path d="M 380 392 Q 325 404 316 340 L 316 232" fill="none" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2c-arr)"/>
          <path d="M 520 392 Q 575 404 584 340 L 584 232" fill="none" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2c-arr)"/>
          <line x1="690" y1="146" x2="730" y2="146" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2c-arr)"/>
          <line x1="450" y1="528" x2="450" y2="546" class="flow-anim" stroke="#0284C7" stroke-width="2" marker-end="url(#q1v2c-arr)"/>
        </g>

        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="212" y1="102" x2="178" y2="102" stroke="#475569" stroke-width="1.2"/>
            <circle cx="212" cy="102" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="18" y="84" width="158" height="32" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="170" y="99" text-anchor="end">Raw Hard Water Inlet</text>
            <text x="170" y="113" text-anchor="end" font-size="10.5" fill="#475569">(25–30 °C)</text>
          </g>
          <g class="svg-label-item">
            <line x1="532" y1="78" x2="578" y2="66" stroke="#475569" stroke-width="1.2"/>
            <circle cx="532" cy="78" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="580" y="48" width="242" height="32" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="586" y="63">Coagulant &amp; Chemical Feeder</text>
            <text x="586" y="77" font-size="10.5" fill="#475569">(Lime + Soda + Alum / NaAlO<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">)</tspan></text>
          </g>
          <g class="svg-label-item">
            <line x1="280" y1="199" x2="215" y2="199" stroke="#475569" stroke-width="1.2"/>
            <circle cx="280" cy="199" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="28" y="184" width="184" height="30" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="206" y="198" text-anchor="end">Wood-Fibre Filter</text>
            <text x="206" y="211" text-anchor="end" font-size="10.5" fill="#475569">(Traps fine floc)</text>
          </g>
          <g class="svg-label-item">
            <line x1="406" y1="286" x2="215" y2="286" stroke="#475569" stroke-width="1.2"/>
            <circle cx="406" cy="286" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="48" y="271" width="164" height="30" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="206" y="285" text-anchor="end">Paddle Stirrer</text>
            <text x="206" y="298" text-anchor="end" font-size="10.5" fill="#475569">(Inside mixing tank)</text>
          </g>
          <g class="svg-label-item">
            <line x1="736" y1="146" x2="754" y2="146" stroke="#475569" stroke-width="1.2"/>
            <circle cx="736" cy="146" r="2.8" fill="#0284C7"/>
            <rect class="label-bg" x="756" y="130" width="132" height="34" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="760" y="145" fill="#0284C7">Softened Water</text>
            <text x="760" y="159" font-size="10.5" fill="#475569">(50–60 ppm)</text>
          </g>
          <g class="svg-label-item">
            <line x1="608" y1="295" x2="668" y2="295" stroke="#475569" stroke-width="1.2"/>
            <circle cx="608" cy="295" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="670" y="280" width="210" height="32" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="676" y="294">Settling Zone</text>
            <text x="676" y="307" font-size="10.5" fill="#475569">(Slow upward clarification)</text>
          </g>
          <g class="svg-label-item">
            <line x1="472" y1="538" x2="525" y2="538" stroke="#475569" stroke-width="1.2"/>
            <circle cx="450" cy="538" r="2.8" fill="#0f172a"/>
            <rect class="label-bg" x="528" y="524" width="166" height="26" rx="4" fill="#ffffff" fill-opacity="0.92"/>
            <text x="534" y="542">Sludge Outlet</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="q1v2cs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="30" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0f172a">3-MIN EXAM SKETCH: COLD LIME–SODA SOFTENER</text>
        <g data-step="1"><polygon points="280,120 620,120 620,400 450,480 280,400" fill="none" stroke="#0f172a" stroke-width="2.2"/><line x1="450" y1="480" x2="450" y2="528" stroke="#0f172a" stroke-width="2" marker-end="url(#q1v2cs-arr)"/></g>
        <g data-step="2"><polygon points="390,150 510,150 550,375 350,375" fill="none" stroke="#0f172a" stroke-width="2"/><line x1="450" y1="68" x2="450" y2="355" stroke="#0f172a" stroke-width="2"/><line x1="415" y1="250" x2="485" y2="250" stroke="#0f172a" stroke-width="2"/><line x1="405" y1="315" x2="495" y2="315" stroke="#0f172a" stroke-width="2"/></g>
        <g data-step="3"><polyline points="200,95 415,95 415,150" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#q1v2cs-arr)"/><line x1="505" y1="68" x2="505" y2="150" stroke="#0f172a" stroke-width="2" marker-end="url(#q1v2cs-arr)"/></g>
        <g data-step="4"><rect x="280" y="180" width="105" height="26" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,3"/><rect x="515" y="180" width="105" height="26" fill="none" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4,3"/><line x1="620" y1="145" x2="730" y2="145" stroke="#0f172a" stroke-width="2" marker-end="url(#q1v2cs-arr)"/></g>
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><rect class="label-bg" x="45" y="80" width="150" height="24" fill="#fff"/><text x="190" y="97" text-anchor="end">Raw Water Inlet</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="515" y="54" width="230" height="26" fill="#fff"/><text x="520" y="72">Coagulant + Chemical Feeder</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="80" y="182" width="185" height="24" fill="#fff"/><text x="260" y="198" text-anchor="end">Wood-Fibre Filter</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="738" y="132" width="145" height="26" fill="#fff"/><text x="742" y="149">Soft Water (50–60 ppm)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="466" y="510" width="170" height="26" fill="#fff"/><text x="470" y="528">Sludge Outlet</text></g>
        </g>
      </svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Hardness & Lime-Soda Process)',
      icon: '&#128221;',
      html: `<div class="block-def"><strong>Hardness:</strong> the soap-consuming capacity of a water sample. With soft water soap gives lather; with hard water no lather forms. Hardness is the characteristic that prevents lathering of soap. It is due to bicarbonates, chlorides and sulphates of Ca, Mg and other heavy metals dissolved in water.</div>
      <p><strong>Temporary hardness:</strong> due to soluble bicarbonates of Ca and Mg; removed easily by boiling, which decomposes them to insoluble carbonates removed by filtration.</p>
      <div class="eq">Ca(HCO<sub>3</sub>)<sub>2</sub> &rarr; CaCO<sub>3</sub>&darr; + H<sub>2</sub>O + CO<sub>2</sub>&uarr;<br>Mg(HCO<sub>3</sub>)<sub>2</sub> &rarr; MgCO<sub>3</sub>&darr; + H<sub>2</sub>O + CO<sub>2</sub>&uarr;</div>
      <p><strong>Permanent hardness:</strong> due to chlorides and sulphates of Ca and Mg; cannot be removed by boiling.</p>
      <p><strong>Softening methods:</strong> (1) lime-soda, (2) ion exchange, (3) zeolite.</p>
      <p><strong>Lime-soda method (most common):</strong> Ca and Mg salts are chemically converted into insoluble compounds removed by filtration. Hard water is treated with slaked lime Ca(OH)<sub>2</sub> and soda ash Na<sub>2</sub>CO<sub>3</sub> in a reaction tank with stirrers. Ca<sup>2+</sup> is precipitated as CaCO<sub>3</sub> (by CO<sub>3</sub><sup>2&minus;</sup> from soda ash) and Mg<sup>2+</sup> as Mg(OH)<sub>2</sub> (by OH<sup>&minus;</sup> from lime). The precipitates settle as sludge and the softened water is filtered off.</p>
      <p><strong>Lime removes:</strong></p>
      <ul>
        <li><strong>Temporary:</strong> Ca(HCO<sub>3</sub>)<sub>2</sub> + Ca(OH)<sub>2</sub> &rarr; 2CaCO<sub>3</sub>&darr; + 2H<sub>2</sub>O; Mg(HCO<sub>3</sub>)<sub>2</sub> + 2Ca(OH)<sub>2</sub> &rarr; Mg(OH)<sub>2</sub>&darr; + 2CaCO<sub>3</sub>&darr; + 2H<sub>2</sub>O</li>
        <li><strong>Permanent Mg:</strong> MgCl<sub>2</sub> + Ca(OH)<sub>2</sub> &rarr; Mg(OH)<sub>2</sub>&darr; + CaCl<sub>2</sub>; MgSO<sub>4</sub> + Ca(OH)<sub>2</sub> &rarr; Mg(OH)<sub>2</sub>&darr; + CaSO<sub>4</sub></li>
        <li><strong>Dissolved iron and aluminium salts:</strong> FeSO<sub>4</sub> + Ca(OH)<sub>2</sub> &rarr; Fe(OH)<sub>2</sub>&darr; + CaSO<sub>4</sub>; 2Fe(OH)<sub>2</sub> + H<sub>2</sub>O + [O] &rarr; 2Fe(OH)<sub>3</sub>&darr;; Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + 3Ca(OH)<sub>2</sub> &rarr; 2Al(OH)<sub>3</sub>&darr; + 3CaSO<sub>4</sub></li>
        <li><strong>Free mineral acids:</strong> 2HCl + Ca(OH)<sub>2</sub> &rarr; CaCl<sub>2</sub> + 2H<sub>2</sub>O; H<sub>2</sub>SO<sub>4</sub> + Ca(OH)<sub>2</sub> &rarr; CaSO<sub>4</sub> + 2H<sub>2</sub>O</li>
        <li><strong>Dissolved gases:</strong> Ca(OH)<sub>2</sub> + CO<sub>2</sub> &rarr; CaCO<sub>3</sub>&darr; + H<sub>2</sub>O; Ca(OH)<sub>2</sub> + H<sub>2</sub>S &rarr; CaS + 2H<sub>2</sub>O</li>
      </ul>
      <div class="eq"><strong>Soda removes Ca permanent hardness:</strong> CaCl<sub>2</sub> + Na<sub>2</sub>CO<sub>3</sub> &rarr; CaCO<sub>3</sub>&darr; + 2NaCl; &nbsp; CaSO<sub>4</sub> + Na<sub>2</sub>CO<sub>3</sub> &rarr; CaCO<sub>3</sub>&darr; + Na<sub>2</sub>SO<sub>4</sub></div>
      <p><strong>Why lime first:</strong> natural water has much temporary hardness; lime is cheap and removes it without adding soluble salt.</p>
      <p><strong>Cold process:</strong> lime and soda are mixed with water at room temperature. Precipitates are very fine, do not settle or filter easily, so coagulants (alum, aluminium sulphate, sodium aluminate) are added; they hydrolyse to gelatinous Al(OH)<sub>3</sub> which traps fine particles.</p>
      <ul>
        <li><em>Batch:</em> in a large tank with stirrer, chemicals and coagulant are mixed; the tank is left undisturbed; clear water is pumped out through a sand filter; sludge is removed and the tank washed.</li>
        <li><em>Continuous:</em> raw water, lime, soda and coagulant are fed from the top into an inner vertical chamber with a rotating shaft carrying paddles. Vigorous stirring softens the water, which then rises through the outer co-axial chamber; heavy precipitate settles and water passes through a filtering medium.</li>
      </ul>
      <p><strong>Hot process (80–150 &deg;C):</strong> advantages: reaction is faster; softening capacity increases; dissolved CO<sub>2</sub> and air are driven out; precipitate settles rapidly so no coagulant is needed; viscosity is lower so filtration is easier. It has three parts: (1) reaction tank where raw water, chemicals and steam are thoroughly mixed, (2) conical sedimentation vessel where sludge settles, (3) sand filter for complete removal of sludge.</p>
      <div class="block-adv"><strong>Advantages:</strong> very economical; raises pH so corrosion of distribution pipes is reduced; mineral content is reduced; alkaline nature reduces pathogenic bacteria; less coagulant needed.</div>
      <div class="block-lim"><strong>Disadvantages:</strong> careful operation and skilled supervision; disposal of large sludge; water still has about 15 ppm hardness, not good for boilers.</div>`
    },
    {
      heading: 'Additional points — Definition & Units of Hardness',
      icon: '&#128167;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> <strong>Hardness</strong> is the <strong>soap-consuming capacity of water</strong>. It is caused by dissolved salts of <strong>Ca<sup>2+</sup></strong>, <strong>Mg<sup>2+</sup></strong>, and other polyvalent heavy metal ions, which react with sodium/potassium soap to form an insoluble curdy white precipitate (<strong>scum</strong>) and prevent lathering until all hardness ions are precipitated.
        </div>
        <div class="eq">2C<sub>17</sub>H<sub>35</sub>COONa (Soap) + Ca<sup>2+</sup> &rarr; (C<sub>17</sub>H<sub>35</sub>COO)<sub>2</sub>Ca&darr; (Insoluble scum) + 2Na<sup>+</sup></div>
        <p><strong>Units of Hardness:</strong> Because different salts have different molar masses, all hardness is expressed uniformly as <strong>CaCO<sub>3</sub> equivalent</strong> (mol. wt. = 100):</p>
        <ul>
          <li><strong>Parts per million (ppm):</strong> Parts by weight of CaCO<sub>3</sub> equivalent per 10<sup>6</sup> parts of water.</li>
          <li><strong>Milligrams per litre (mg/L):</strong> Milligrams of CaCO<sub>3</sub> equivalent per litre of water.</li>
          <li><strong>Degree French (&deg;Fr):</strong> Parts of CaCO<sub>3</sub> equivalent per 10<sup>5</sup> parts of water.</li>
          <li><strong>Degree Clarke (&deg;Cl):</strong> Parts of CaCO<sub>3</sub> equivalent per 70,000 parts (1 imperial gallon) of water.</li>
        </ul>
        <div class="eq"><strong>Interconversion Relation:</strong> 1 ppm = 1 mg/L = 0.1 &deg;Fr = 0.07 &deg;Cl</div>
      `
    },
    {
      heading: 'Additional points — Types of Hardness & Principle of Lime-Soda Process',
      icon: '&#9879;',
      html: `
        <p><strong>Types of Hardness:</strong></p>
        <ul>
          <li><strong>Temporary (Carbonate) Hardness:</strong> Caused by dissolved <strong>bicarbonates</strong> of calcium and magnesium—<code>Ca(HCO<sub>3</sub>)<sub>2</sub></code> and <code>Mg(HCO<sub>3</sub>)<sub>2</sub></code>. It is easily <strong>removed by boiling</strong>, which decomposes soluble bicarbonates into insoluble precipitates:
            <div class="eq">
              Ca(HCO<sub>3</sub>)<sub>2</sub> &rarr; CaCO<sub>3</sub>&darr; + H<sub>2</sub>O + CO<sub>2</sub>&uarr;<br>
              Mg(HCO<sub>3</sub>)<sub>2</sub> &rarr; MgCO<sub>3</sub>&darr; + H<sub>2</sub>O + CO<sub>2</sub>&uarr;
            </div>
          </li>
          <li><strong>Permanent (Non-Carbonate) Hardness:</strong> Caused by dissolved <strong>chlorides and sulphates</strong> of calcium and magnesium—<code>CaCl<sub>2</sub>, CaSO<sub>4</sub>, MgCl<sub>2</sub>, MgSO<sub>4</sub></code>. It is <strong>not removed by boiling</strong> and requires chemical softening.</li>
        </ul>
        <div class="block-def">
          <strong>Principle of the Lime-Soda Process:</strong> Calculated quantities of <strong>slaked lime [Ca(OH)<sub>2</sub>]</strong> and <strong>soda ash [Na<sub>2</sub>CO<sub>3</sub>]</strong> are added to hard water to chemically convert all soluble calcium and magnesium hardness impurities into <strong>insoluble precipitates of CaCO<sub>3</sub> and Mg(OH)<sub>2</sub></strong>, which are then removed by sedimentation and filtration.
        </div>
      `
    },
    {
      heading: 'Additional points — Balanced Chemical Equations (Lime & Soda Reactions)',
      icon: '&#9883;',
      html: `
        <h4>A. Lime Reactions [Slaked Lime: Ca(OH)<sub>2</sub>]</h4>
        <div class="eq">
          <strong>1. Temporary Ca:</strong> Ca(HCO<sub>3</sub>)<sub>2</sub> + Ca(OH)<sub>2</sub> &rarr; 2CaCO<sub>3</sub>&darr; + 2H<sub>2</sub>O &nbsp; <em>(+1 Lime)</em><br>
          <strong>2. Temporary Mg:</strong> Mg(HCO<sub>3</sub>)<sub>2</sub> + 2Ca(OH)<sub>2</sub> &rarr; Mg(OH)<sub>2</sub>&darr; + 2CaCO<sub>3</sub>&darr; + 2H<sub>2</sub>O &nbsp; <em>(+2 Lime)</em><br>
          <strong>3. Permanent Mg:</strong> MgCl<sub>2</sub> + Ca(OH)<sub>2</sub> &rarr; Mg(OH)<sub>2</sub>&darr; + CaCl<sub>2</sub> &nbsp; <em>(+1 Lime, generates CaCl<sub>2</sub> &rarr; +1 Soda)</em><br>
          &nbsp;&nbsp;&nbsp;&nbsp; MgSO<sub>4</sub> + Ca(OH)<sub>2</sub> &rarr; Mg(OH)<sub>2</sub>&darr; + CaSO<sub>4</sub> &nbsp; <em>(+1 Lime, generates CaSO<sub>4</sub> &rarr; +1 Soda)</em><br>
          <strong>4. Free Mineral Acids:</strong> 2HCl + Ca(OH)<sub>2</sub> &rarr; CaCl<sub>2</sub> + 2H<sub>2</sub>O &nbsp; | &nbsp; H<sub>2</sub>SO<sub>4</sub> + Ca(OH)<sub>2</sub> &rarr; CaSO<sub>4</sub> + 2H<sub>2</sub>O<br>
          <strong>5. Dissolved Gases:</strong> CO<sub>2</sub> + Ca(OH)<sub>2</sub> &rarr; CaCO<sub>3</sub>&darr; + H<sub>2</sub>O &nbsp; | &nbsp; H<sub>2</sub>S + Ca(OH)<sub>2</sub> &rarr; CaS&darr; + 2H<sub>2</sub>O<br>
          <strong>6. Iron &amp; Alum Salts:</strong> FeSO<sub>4</sub> + Ca(OH)<sub>2</sub> &rarr; Fe(OH)<sub>2</sub>&darr; + CaSO<sub>4</sub> &nbsp; | &nbsp; Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + 3Ca(OH)<sub>2</sub> &rarr; 2Al(OH)<sub>3</sub>&darr; + 3CaSO<sub>4</sub>
        </div>
        <h4>B. Soda Reactions [Soda Ash: Na<sub>2</sub>CO<sub>3</sub>]</h4>
        <div class="eq">
          CaCl<sub>2</sub> + Na<sub>2</sub>CO<sub>3</sub> &rarr; CaCO<sub>3</sub>&darr; + 2NaCl &nbsp; <em>(+1 Soda)</em><br>
          CaSO<sub>4</sub> + Na<sub>2</sub>CO<sub>3</sub> &rarr; CaCO<sub>3</sub>&darr; + Na<sub>2</sub>SO<sub>4</sub> &nbsp; <em>(+1 Soda)</em>
        </div>
      `
    },
    {
      heading: 'Additional points — Cold Process (25–30 °C) & Hot Process (80–150 °C)',
      icon: '&#9881;',
      html: `
        <h4>A. Cold Continuous Lime-Soda Process (25–30 &deg;C — Fig. 1.2)</h4>
        <ol>
          <li><strong>Mixing &amp; Agitation:</strong> Raw hard water and calculated chemicals (lime + soda) are fed into the top of an inner mixing tank equipped with a motor-driven <strong>paddle stirrer</strong> for thorough mixing.</li>
          <li><strong>Role of Coagulants:</strong> In cold water, freshly formed precipitates are extremely fine and settle slowly. Therefore, <strong>coagulants</strong> such as <strong>alum</strong> or <strong>sodium aluminate (NaAlO<sub>2</sub>)</strong> are added from the coagulant feeder:
            <div class="eq">NaAlO<sub>2</sub> + 2H<sub>2</sub>O &rarr; Al(OH)<sub>3</sub>&darr; + NaOH</div>
            The <strong>gelatinous Al(OH)<sub>3</sub></strong> floc entraps fine suspended CaCO<sub>3</sub> and Mg(OH)<sub>2</sub> particles, speeding up settling into the lower sludge zone.</li>
          <li><strong>Filtration &amp; Output:</strong> Rising clarified water passes upward through a <strong>wood-fibre filter</strong> and exits at the top with a <strong>residual hardness of 50–60 ppm</strong>, while sludge drains from the bottom outlet.</li>
        </ol>

        <h4>B. Hot Continuous Lime-Soda Process (80–150 &deg;C — Fig. 1.1)</h4>
        <p>The hot softener consists of three interconnected units operating near steam temperature:</p>
        <ol>
          <li><strong>Reaction Tank:</strong> Raw water inlet, chemical (lime + soda) inlet, and <strong>superheated steam inlet</strong> enter the reaction tank and mix via a stirrer inside a central funnel. Reactions complete rapidly in ~15 minutes.</li>
          <li><strong>Conical Sedimentation Tank:</strong> Sludge settles into the lower cone and is periodically drawn off via the <strong>sludge outlet valve</strong>. Clarified hot water flows through an upper connecting pipe.</li>
          <li><strong>Sand Filter:</strong> Hot water percolates downward through three graded beds—<strong>fine sand, coarse sand, and gravel</strong>—removing remaining suspended particles and exiting via the softened water outlet with a <strong>residual hardness of 15–30 ppm</strong>.</li>
        </ol>
        <p><strong>Why Hot is Better:</strong> (1) Reaction rate is <strong>several times faster</strong>; (2) <strong>No coagulant</strong> is usually needed; (3) Corrosive <strong>dissolved gases</strong> (CO<sub>2</sub>, O<sub>2</sub>) are driven out; (4) Lower water viscosity at high temperature makes settling and filtration much easier.</p>
      `
    },
    {
      heading: 'Additional points — Advantages, Limitations, Applications & Comparison Table',
      icon: '&#9878;',
      html: `
        <div class="block-adv">
          <strong>Advantages:</strong> (1) <strong>Economical</strong> compared to synthetic resins; (2) <strong>Raised pH reduces corrosion</strong> in distribution pipes; (3) <strong>Removes some minerals and bacteria</strong> (and expels dissolved gases in the hot process); (4) Reduces total dissolved solids when treating bicarbonate-heavy water.
        </div>
        <div class="block-lim">
          <strong>Limitations:</strong> (1) Needs <strong>skilled supervision</strong> to adjust doses as raw water varies; (2) Creates a <strong>large sludge disposal problem</strong>; (3) <strong>Residual hardness</strong> (15–60 ppm) is unsuitable for high-pressure boilers; (4) Leaves soluble sodium salts (NaCl, Na<sub>2</sub>SO<sub>4</sub>) in treated water.
        </div>
        <p><strong>Engineering Applications:</strong> (1) Pre-treatment for low- and medium-pressure boilers; (2) Municipal drinking water softening; (3) Textile dyeing and laundry plants (prevents soap wastage); (4) Paper mills and industrial cooling towers.</p>
        <div class="table-wrap">
          <table>
            <tr><th>Feature</th><th>Cold Lime-Soda Process</th><th>Hot Lime-Soda Process</th></tr>
            <tr><td><strong>Temperature</strong></td><td>25–30 &deg;C</td><td>80–150 &deg;C (superheated steam)</td></tr>
            <tr><td><strong>Reaction Speed</strong></td><td>Slow</td><td>Several times faster (~15 min)</td></tr>
            <tr><td><strong>Coagulant</strong></td><td>Essential (Alum or NaAlO<sub>2</sub>)</td><td>Usually not needed</td></tr>
            <tr><td><strong>Dissolved Gases</strong></td><td>Not driven out</td><td>Driven out automatically</td></tr>
            <tr><td><strong>Filter Medium</strong></td><td>Wood-fibre filter</td><td>Sand filter (fine sand, coarse sand, gravel)</td></tr>
            <tr><td><strong>Residual Hardness</strong></td><td><strong>50–60 ppm</strong></td><td><strong>15–30 ppm</strong></td></tr>
          </table>
        </div>
        <p><strong>Conclusion:</strong> The Lime-Soda process is an economical external softening method; the Cold process serves ambient municipal supply with coagulants, while the Hot process provides lower residual hardness (15–30 ppm), gas removal, and faster filtration for industrial boilers.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Hardness:</strong> Soap-consuming capacity (Ca<sup>2+</sup>, Mg<sup>2+</sup>); 1 ppm = 1 mg/L = 0.1 &deg;Fr = 0.07 &deg;Cl.',
      '<strong>Temporary:</strong> Ca(HCO<sub>3</sub>)<sub>2</sub>, Mg(HCO<sub>3</sub>)<sub>2</sub> (removed by boiling) | <strong>Permanent:</strong> Cl<sup>&minus;</sup>, SO<sub>4</sub><sup>2&minus;</sup> (not removed by boiling).',
      '<strong>Cold (25–30 &deg;C):</strong> Needs coagulant (Alum / NaAlO<sub>2</sub>) + wood-fibre filter &rarr; <strong>50–60 ppm</strong>.',
      '<strong>Hot (80–150 &deg;C):</strong> Superheated steam, no coagulant, faster reaction, expels gases, 3-layer sand filter &rarr; <strong>15–30 ppm</strong>.'
    ],
    equations: 'Ca(HCO3)2 + Ca(OH)2 -> 2CaCO3 + 2H2O | Mg(HCO3)2 + 2Ca(OH)2 -> Mg(OH)2 + 2CaCO3 + 2H2O | MgCl2 + Ca(OH)2 -> Mg(OH)2 + CaCl2 | CaCl2 + Na2CO3 -> CaCO3 + 2NaCl | NaAlO2 + 2H2O -> Al(OH)3 + NaOH',
    bullets: [
      'Lime removes Temp Ca, 2x Temp Mg, Perm Mg, Acids, CO2, Fe/Al.',
      'Soda removes Perm Ca (and CaCl2/CaSO4 generated by Perm Mg/Acids).',
      'Advantages: Economical, raised pH cuts corrosion, removes bacteria.',
      'Limitations: Skilled supervision, sludge disposal, residual hardness unsuitable for high-P boilers.'
    ]
  },
  memory: {
    mnemonic: 'BOIL? LIME-SODA!',
    expansion: [
      'Boil removes temporary; permanent needs chemicals',
      'Lime = temp, Mg, Fe/Al, acids, gases',
      'Soda = permanent Ca',
      'Cold = coagulant (batch, continuous)',
      'Hot = 80–150 °C, three parts Tank–Cone–Sand',
      'Merits P-H-M-B (price, pH, minerals, bacteria)',
      'Demerits Skill–Sludge–15 ppm'
    ],
    story: 'Think of cleaning a cold vs. hot kitchen pot: in Cold water (25–30 °C) grease settles slowly, so you add a sticky helper (Alum/NaAlO2 coagulant) and pour through a wooden pad (wood-fibre filter), leaving 50–60 ppm behind. In Boiling Hot steam (80–150 °C), everything reacts fast with zero coagulant, gases bubble out, and a 3-tier sand sieve leaves just 15–30 ppm!',
    flow: 'Raw Water + Lime/Soda -> Reaction Tank (Stirrer) -> Conical Settling (Sludge out) -> Filter -> Soft Water',
    revise30s: [
      '1 ppm = 1 mg/L = 0.1 °Fr = 0.07 °Cl.',
      'Temp = bicarbonates (boiled out); Perm = chlorides/sulphates.',
      'Cold: 25–30 °C, Alum/NaAlO2 coagulant, wood-fibre filter, 50–60 ppm.',
      'Hot: 80–150 °C, steam, no coagulant, expels gases, 3-layer sand filter, 15–30 ppm.'
    ]
  },
  flashcards: [
    { front: 'What is the interconversion formula between ppm, mg/L, °Fr, and °Cl?', back: '1 ppm = 1 mg/L = 0.1 °Fr = 0.07 °Cl (expressed as CaCO3 equivalent).' },
    { front: 'Write the balanced reaction of NaAlO2 as a coagulant in Cold Lime-Soda.', back: 'NaAlO2 + 2H2O -> Al(OH)3↓ (gelatinous floc) + NaOH.' },
    { front: 'Compare residual hardness and temperature of Cold vs. Hot Lime-Soda.', back: 'Cold: 25–30 °C, 50–60 ppm residual hardness. Hot: 80–150 °C, 15–30 ppm residual hardness.' },
    { front: 'List the 3 layers from top to bottom inside the Hot Lime-Soda Sand Filter.', back: 'Fine Sand (top), Coarse Sand (middle), Gravel (bottom) on a perforated support.' },
    { front: 'Why does Hot Lime-Soda not require a coagulant?', back: 'Reactions are several times faster, lower viscosity aids settling/filtration, and precipitates coagulate rapidly.' }
  ],
  quiz: [
    {
      q: 'What is the residual hardness obtained from the Hot Lime-Soda process?',
      options: ['0–2 ppm', '15–30 ppm', '50–60 ppm', '100–120 ppm'],
      answer: 1,
      explain: 'Hot Lime-Soda operates at 80–150 °C and achieves 15–30 ppm residual hardness (vs. 50–60 ppm for Cold).'
    },
    {
      q: 'How many moles of Ca(OH)2 are needed per mole of Mg(HCO3)2?',
      options: ['1 mole', '2 moles', '3 moles', '0.5 mole'],
      answer: 1,
      explain: 'Mg(HCO3)2 + 2Ca(OH)2 -> Mg(OH)2↓ + 2CaCO3↓ + 2H2O.'
    },
    {
      q: 'Which filter medium is used in the Cold Continuous Lime-Soda softener?',
      options: ['Zeolite bed', 'Wood-fibre filter', 'Activated charcoal', 'Anion resin'],
      answer: 1,
      explain: 'Cold continuous softeners use an upper annular wood-fibre filter; Hot softeners use a 3-layer sand filter.'
    },
    {
      q: 'Which value equals 1 ppm of CaCO3 hardness in degree Clarke (°Cl)?',
      options: ['0.1 °Cl', '0.07 °Cl', '1.0 °Cl', '14.3 °Cl'],
      answer: 1,
      explain: '1 ppm = 1 mg/L = 0.1 °Fr = 0.07 °Cl.'
    }
  ],
  selfTest: [
    { q: 'Define hardness of water and write its reaction with sodium stearate soap.', a: 'Hardness is the soap-consuming capacity of water caused by Ca2+, Mg2+, and heavy metal ions: 2C17H35COONa + Ca2+ -> (C17H35COO)2Ca↓ + 2Na+.' },
    { q: 'State the relationship among ppm, mg/L, °Fr, and °Cl.', a: '1 ppm = 1 mg/L = 0.1 °Fr = 0.07 °Cl.' },
    { q: 'Write all balanced reactions of Ca(OH)2 with MgCl2, HCl, CO2, and Al2(SO4)3.', a: 'MgCl2 + Ca(OH)2 -> Mg(OH)2↓ + CaCl2; 2HCl + Ca(OH)2 -> CaCl2 + 2H2O; CO2 + Ca(OH)2 -> CaCO3↓ + H2O; Al2(SO4)3 + 3Ca(OH)2 -> 2Al(OH)3↓ + 3CaSO4.' },
    { q: 'Explain why Hot Lime-Soda is superior to Cold Lime-Soda in speed, coagulant use, and gas removal.', a: 'At 80–150 °C, reaction is several times faster, coagulant is usually unnecessary, dissolved gases are driven out, and lower viscosity speeds filtration, lowering residual hardness to 15–30 ppm.' },
    { q: 'List three advantages and three limitations of the Lime-Soda process.', a: 'Advantages: economical, raised pH reduces corrosion, removes some minerals and bacteria. Limitations: needs skilled supervision, large sludge disposal problem, residual hardness unsuitable for high-pressure boilers.' }
  ],
  commonMistakes: [
    'Using only 1 mole of Ca(OH)2 instead of 2 moles for Mg(HCO3)2.',
    'Drawing only the Hot softener when the question asks for both Cold and Hot Lime-Soda processes.',
    'Forgetting that MgCl2, MgSO4, HCl, and H2SO4 generate CaCl2/CaSO4 that also consume Na2CO3.',
    'Claiming Lime-Soda yields 0–2 ppm water (it leaves 50–60 ppm Cold / 15–30 ppm Hot and is unsuitable for high-pressure boilers).'
  ]
});
