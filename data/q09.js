window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 9,
  unit: 'Unit 2',
  code: 'U2-Q9',
  marks: 6,
  title: 'Wet (Electrochemical) Corrosion — Rusting of Iron',
  keywords: 'wet electrochemical corrosion hydrogen evolution oxygen absorption rusting iron anode cathode concentration cell differential aeration dry vs wet',
  diagrams: [
    {
      title: 'Fig. 2.3: Electrochemical Rusting of Iron (Oxygen Absorption Mechanism)',
      caption: 'Draw the iron plate, oxide-film cathode, narrow anodic crack, electrolyte drop, e⁻ path in metal, Fe²⁺ + OH⁻ meeting to form yellow rust Fe(OH)₃.',
      drawSteps: [
        'Draw the cross-section of the Iron Plate (Fe) with a narrow V-shaped crack breaking through its top surface oxide film.',
        'Cover the surface with an aerated neutral aqueous electrolyte layer absorbing O₂ from air.',
        'Mark the small bare crack as ANODE (Fe -> Fe²⁺ + 2e⁻) and the large oxide film as CATHODE (½O₂ + H₂O + 2e⁻ -> 2OH⁻).',
        'Show electrons (e⁻) flowing internally through the iron metal from crack to cathode, and Fe²⁺ & OH⁻ migrating in water.',
        'Draw porous yellow Rust Deposit Fe(OH)₃ forming where Fe²⁺ meets OH⁻ near the crack mouth, with full balanced equations.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Electrochemical rusting of iron by oxygen absorption">
  <defs>
    <marker id="q9d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="q9d1-arrc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
    </marker>
    <pattern id="q9d1-fe" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="10" stroke="#475569" stroke-width="1.5"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">OXYGEN ABSORPTION MECHANISM (RUSTING OF IRON IN NEUTRAL AERATED WATER)</text>

  <!-- Step 1: Iron Plate & Oxide Cathode & Anodic Crack -->
  <g data-step="1">
    <path d="M 70 290 L 230 290 L 250 375 L 270 290 L 600 290 L 600 440 L 70 440 Z" fill="url(#q9d1-fe)" stroke="#0f172a" stroke-width="2.5"/>
    <path d="M 70 290 L 230 290 L 250 375 L 270 290 L 600 290 L 600 440 L 70 440 Z" fill="#cbd5e1" opacity="0.35"/>
    <rect x="70" y="274" width="158" height="16" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="272" y="274" width="328" height="16" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
    <text x="435" y="405" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">IRON BASE METAL (Fe) — Metallic Electron Path</text>
  </g>

  <!-- Step 2: Electrolyte Layer & O2 -->
  <g data-step="2">
    <path d="M 70 274 L 70 140 Q 200 124 335 140 T 600 140 L 600 274 L 270 274 L 250 375 L 230 274 Z" fill="#e0f2fe" opacity="0.65" stroke="#0284c7" stroke-width="2"/>
    <text x="155" y="102" font-size="12" font-weight="800" fill="#0369a1">Atmospheric O<tspan dy="2" font-size="9">2</tspan></text>
    <path d="M 210 105 L 365 190" stroke="#0284c7" stroke-width="2" stroke-dasharray="5 3" class="flow-anim" marker-end="url(#q9d1-arr)"/>
    <path d="M 450 96 L 450 250" stroke="#0284c7" stroke-width="2.2" class="flow-anim" marker-end="url(#q9d1-arr)"/>
    <text x="458" y="175" font-size="11.5" font-weight="800" fill="#0369a1">Dissolved O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan></text>
  </g>

  <!-- Step 3: Electron Flow through Fe from Anode Crack to Cathode -->
  <g data-step="3">
    <path d="M 250 355 Q 350 365 445 292" fill="none" stroke="#c2410c" stroke-width="2.8" class="flow-anim" marker-end="url(#q9d1-arrc)"/>
    <text x="368" y="346" text-anchor="middle" font-size="12" font-weight="800" fill="#c2410c">2e<tspan dy="-4" font-size="9">-</tspan><tspan dy="4"> flow through metal</tspan></text>
  </g>

  <!-- Step 4: Ion Migration & Rust Mound -->
  <g data-step="4">
    <path d="M 250 322 L 295 232" stroke="#dc2626" stroke-width="2.2" class="flow-anim" marker-end="url(#q9d1-arrc)"/>
    <path d="M 450 268 L 348 230" stroke="#0284c7" stroke-width="2.2" class="flow-anim" marker-end="url(#q9d1-arr)"/>
    <circle cx="290" cy="252" r="13" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
    <text x="290" y="256" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">Fe<tspan dy="-3" font-size="8">2+</tspan></text>
    <circle cx="385" cy="242" r="13" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
    <text x="385" y="246" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">OH<tspan dy="-3" font-size="8">-</tspan></text>
    <!-- Yellow Rust Deposit -->
    <path d="M 272 228 Q 318 190 360 228 Q 332 246 290 238 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>
    <text x="318" y="223" text-anchor="middle" font-size="10.5" font-weight="800" fill="#451a03">RUST</text>
  </g>

  <!-- Step 5: Right Equation Card -->
  <g data-step="5">
    <rect x="618" y="62" width="262" height="450" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
    <text x="749" y="88" text-anchor="middle" font-size="13.5" font-weight="800" fill="#9a3412">GALVANIC CELL REACTIONS</text>
    <line x1="632" y1="98" x2="866" y2="98" stroke="#fdba74" stroke-width="1.5"/>

    <text x="632" y="122" font-size="11.5" font-weight="800" fill="#b91c1c">1. Small Anode (Crack):</text>
    <text x="632" y="142" font-size="12.5" font-weight="800" fill="#0f172a">Fe &rarr; Fe<tspan dy="-4" font-size="9">2+</tspan><tspan dy="4"> + 2e</tspan><tspan dy="-4" font-size="9">-</tspan></text>

    <text x="632" y="178" font-size="11.5" font-weight="800" fill="#0369a1">2. Large Cathode (Oxide Film):</text>
    <text x="632" y="198" font-size="12" font-weight="800" fill="#0f172a">&frac12;O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O + 2e</tspan><tspan dy="-4" font-size="8">-</tspan><tspan dy="4"> &rarr; 2OH</tspan><tspan dy="-4" font-size="8">-</tspan></text>

    <text x="632" y="234" font-size="11.5" font-weight="800" fill="#92400e">3. Rust Precipitation (Between):</text>
    <text x="632" y="254" font-size="12" font-weight="800" fill="#0f172a">Fe<tspan dy="-4" font-size="8">2+</tspan><tspan dy="4"> + 2OH</tspan><tspan dy="-4" font-size="8">-</tspan><tspan dy="4"> &rarr; Fe(OH)</tspan><tspan dy="2" font-size="8">2</tspan></text>
    <text x="632" y="280" font-size="11.5" font-weight="800" fill="#92400e">4Fe(OH)<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + O</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + 2H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan></text>
    <text x="644" y="300" font-size="12" font-weight="800" fill="#b91c1c">&rarr; 4Fe(OH)<tspan dy="2" font-size="8">3</tspan><tspan dy="-2"> (Yellow Rust)</tspan></text>

    <line x1="632" y1="322" x2="866" y2="322" stroke="#fdba74" stroke-width="1.5"/>
    <text x="632" y="346" font-size="11.5" font-weight="800" fill="#0f172a">Key Exam Points:</text>
    <text x="632" y="368" font-size="11" fill="#334155">&bull; Oxide = Large Cathode;</text>
    <text x="640" y="385" font-size="11" fill="#334155">Crack = Small Anode.</text>
    <text x="632" y="408" font-size="11" fill="#334155">&bull; High current density &rarr;</text>
    <text x="640" y="425" font-size="11" font-weight="700" fill="#b91c1c">severe rapid pitting!</text>
    <text x="632" y="452" font-size="11" fill="#334155">&bull; Limited O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> gives black</tspan></text>
    <text x="640" y="470" font-size="11" font-weight="700" fill="#0f172a">magnetite Fe<tspan dy="2" font-size="8">3</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="8">4</tspan><tspan dy="-2">.</tspan></text>
  </g>

  <g class="svg-labels">
    <g class="svg-label-item">
      <line x1="250" y1="340" x2="128" y2="480" stroke="#c2410c" stroke-width="1.3"/>
      <rect class="label-bg" x="18" y="478" width="225" height="28" rx="4" fill="#ffffff" stroke="#c2410c"/>
      <text x="130" y="496" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Crack = Small Anode (Oxidation)</text>
    </g>
    <g class="svg-label-item">
      <line x1="450" y1="282" x2="435" y2="480" stroke="#0f172a" stroke-width="1.3"/>
      <rect class="label-bg" x="290" y="478" width="290" height="28" rx="4" fill="#ffffff" stroke="#0f172a"/>
      <text x="435" y="496" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Surface Oxide = Large Cathode (Reduction)</text>
    </g>
    <g class="svg-label-item">
      <line x1="318" y1="204" x2="318" y2="80" stroke="#92400e" stroke-width="1.3"/>
      <rect class="label-bg" x="210" y="55" width="235" height="28" rx="4" fill="#ffffff" stroke="#f59e0b"/>
      <text x="327" y="73" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Porous Rust Fe(OH)<tspan dy="2" font-size="8">3</tspan><tspan dy="-2"> / Fe</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="8">3</tspan><tspan dy="-2">&middot;xH</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan></text>
    </g>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of rusting of iron">
  <defs>
    <marker id="q9d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: OXYGEN ABSORPTION (RUSTING OF IRON)</text>
  <g data-step="1">
    <path d="M 80 280 L 230 280 L 250 355 L 270 280 L 580 280 L 580 420 L 80 420 Z" fill="#ffffff" stroke="#000000" stroke-width="2.5"/>
    <rect x="80" y="266" width="148" height="14" fill="#cbd5e1" stroke="#000000" stroke-width="1.5"/>
    <rect x="272" y="266" width="308" height="14" fill="#cbd5e1" stroke="#000000" stroke-width="1.5"/>
    <text x="330" y="390" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">IRON PLATE (Fe)</text>
  </g>
  <g data-step="2">
    <rect x="80" y="135" width="500" height="131" fill="none" stroke="#000000" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="450" y="160" font-size="13" font-weight="700" fill="#000000">Neutral Water + Dissolved O<tspan dy="2" font-size="9">2</tspan></text>
    <line x1="460" y1="175" x2="460" y2="255" stroke="#000000" stroke-width="2" marker-end="url(#q9d1s-arr)"/>
  </g>
  <g data-step="3">
    <path d="M 250 335 Q 350 345 450 280" fill="none" stroke="#000000" stroke-width="2.2" marker-end="url(#q9d1s-arr)"/>
    <text x="360" y="328" font-size="12" font-weight="700" fill="#000000">e<tspan dy="-4" font-size="8">-</tspan><tspan dy="4"> flow</tspan></text>
    <path d="M 250 295 L 300 220" stroke="#000000" stroke-width="2" marker-end="url(#q9d1s-arr)"/>
    <path d="M 455 258 L 355 220" stroke="#000000" stroke-width="2" marker-end="url(#q9d1s-arr)"/>
    <ellipse cx="325" cy="212" rx="45" ry="18" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <text x="325" y="216" text-anchor="middle" font-size="11" font-weight="800" fill="#000000">Rust Fe(OH)<tspan dy="2" font-size="8">3</tspan></text>
  </g>
  <g data-step="4">
    <rect x="605" y="135" width="265" height="285" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="737" y="165" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">REACTIONS</text>
    <text x="618" y="205" font-size="12" font-weight="700" fill="#000000">Anode: Fe &rarr; Fe<tspan dy="-3" font-size="8">2+</tspan><tspan dy="3"> + 2e</tspan><tspan dy="-3" font-size="8">-</tspan></text>
    <text x="618" y="245" font-size="12" font-weight="700" fill="#000000">Cathode: &frac12;O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">+H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O+2e</tspan><tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> &rarr; 2OH</tspan><tspan dy="-3" font-size="8">-</tspan></text>
    <text x="618" y="285" font-size="12" font-weight="700" fill="#000000">Fe<tspan dy="-3" font-size="8">2+</tspan><tspan dy="3"> + 2OH</tspan><tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> &rarr; Fe(OH)</tspan><tspan dy="2" font-size="8">2</tspan></text>
    <text x="618" y="325" font-size="12" font-weight="700" fill="#000000">4Fe(OH)<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">+O</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">+2H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O &rarr; 4Fe(OH)</tspan><tspan dy="2" font-size="8">3</tspan></text>
    <text x="618" y="380" font-size="11" fill="#000000">Limited O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> &rarr; Black Fe</tspan><tspan dy="2" font-size="8">3</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="8">4</tspan></text>
  </g>
  <g class="svg-labels">
    <g class="svg-label-item">
      <rect class="label-bg" x="140" y="458" width="180" height="28" rx="4" fill="#ffffff" stroke="#000000"/>
      <text x="230" y="476" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Crack = Small Anode</text>
    </g>
    <g class="svg-label-item">
      <rect class="label-bg" x="355" y="458" width="215" height="28" rx="4" fill="#ffffff" stroke="#000000"/>
      <text x="462" y="476" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Oxide Film = Large Cathode</text>
    </g>
  </g>
</svg>`
    },
    {
      title: 'Fig. 2.4: Hydrogen Evolution Mechanism & Differential Aeration Cell',
      caption: 'Draw left panel showing acid H2 evolution (large Fe anode, small Cu/cathode impurity) and right panel showing water drop differential aeration.',
      drawSteps: [
        'Draw the left vessel containing acidic electrolyte with large Fe anode and small Cu cathode impurity.',
        'Show Fe²⁺ dissolving into acid, e⁻ moving to the small cathode, and H⁺ ions reducing into rising H₂ gas bubbles.',
        'Draw the right panel showing a neutral water droplet on Fe: O₂-poor centre acts as Anode while O₂-rich edge acts as Cathode.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Hydrogen evolution corrosion and differential aeration">
  <defs>
    <marker id="q9d2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="q9d2-arrc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">HYDROGEN EVOLUTION (ACIDIC, NO O<tspan dy="2" font-size="10">2</tspan><tspan dy="-2">) &amp; DIFFERENTIAL AERATION CORROSION</tspan></text>

  <!-- Left Panel: H2 Evolution -->
  <g data-step="1">
    <rect x="28" y="58" width="415" height="465" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
    <text x="235" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="#9a3412">1. HYDROGEN EVOLUTION MECHANISM</text>
    <rect x="55" y="130" width="360" height="175" fill="#fef3c7" opacity="0.6" stroke="#d97706" stroke-width="1.8"/>
    <text x="235" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">Acidic Electrolyte (H<tspan dy="-3" font-size="9">+</tspan><tspan dy="3">, No Dissolved O</tspan><tspan dy="2" font-size="9">2</tspan><tspan dy="-2">)</tspan></text>
    <!-- Large Anode Fe & Small Cathode Cu -->
    <rect x="55" y="305" width="360" height="80" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2"/>
    <text x="170" y="350" text-anchor="middle" font-size="13" font-weight="800" fill="#b91c1c">LARGE ANODE (Fe)</text>
    <rect x="335" y="285" width="60" height="22" fill="#f97316" stroke="#7c2d12" stroke-width="2"/>
    <text x="365" y="300" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">Cathode</text>
  </g>

  <g data-step="2">
    <path d="M 145 305 L 145 225" stroke="#dc2626" stroke-width="2.2" class="flow-anim" marker-end="url(#q9d2-arrc)"/>
    <text x="145" y="212" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">Fe<tspan dy="-3" font-size="8">2+</tspan></text>
    <path d="M 165 330 Q 275 340 365 306" fill="none" stroke="#0f172a" stroke-width="2.4" class="flow-anim" marker-end="url(#q9d2-arr)"/>
    <text x="275" y="330" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">2e<tspan dy="-3" font-size="8">-</tspan></text>
    <!-- H+ and H2 bubbles -->
    <path d="M 305 225 L 352 282" stroke="#0f172a" stroke-width="2" marker-end="url(#q9d2-arr)"/>
    <text x="285" y="218" font-size="12" font-weight="800" fill="#0f172a">2H<tspan dy="-3" font-size="8">+</tspan></text>
    <circle cx="355" cy="248" r="7" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="372" cy="222" r="9" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
    <circle cx="364" cy="190" r="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
    <text x="385" y="195" font-size="12" font-weight="800" fill="#0f172a">H<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">&uarr;</tspan></text>

    <rect x="52" y="405" width="366" height="100" rx="6" fill="#ffffff" stroke="#fdba74" stroke-width="1.5"/>
    <text x="68" y="428" font-size="12" font-weight="800" fill="#b91c1c">Anode: Fe &rarr; Fe<tspan dy="-3" font-size="8">2+</tspan><tspan dy="3"> + 2e</tspan><tspan dy="-3" font-size="8">-</tspan></text>
    <text x="68" y="454" font-size="12" font-weight="800" fill="#0369a1">Cathode (Acid): 2H<tspan dy="-3" font-size="8">+</tspan><tspan dy="3"> + 2e</tspan><tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> &rarr; H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">&uarr;</tspan></text>
    <text x="68" y="482" font-size="11.5" font-weight="700" fill="#334155">Neutral deaerated: 2H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O + 2e</tspan><tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> &rarr; H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">&uarr; + 2OH</tspan><tspan dy="-3" font-size="8">-</tspan></text>
  </g>

  <!-- Right Panel: Concentration Cell / Differential Aeration -->
  <g data-step="3">
    <rect x="462" y="58" width="415" height="465" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
    <text x="669" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="#0369a1">2. CONCENTRATION CELL (WATER DROP)</text>
    <rect x="490" y="305" width="360" height="80" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2"/>
    <path d="M 520 305 Q 669 135 818 305 Z" fill="#bae6fd" opacity="0.7" stroke="#0284c7" stroke-width="2.2"/>
    <!-- Pitting in center under drop -->
    <path d="M 638 305 L 668 332 L 700 305" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="669" y="252" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">LOW O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (ANODE)</tspan></text>
    <text x="669" y="270" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Metal Dissolves Here</text>
    <text x="530" y="205" font-size="11.5" font-weight="800" fill="#0369a1">O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> Rich Edge</tspan></text>
    <text x="535" y="222" font-size="11" font-weight="700" fill="#0369a1">(Cathode)</text>
    <path d="M 555 232 L 560 285" stroke="#0284c7" stroke-width="2" marker-end="url(#q9d2-arr)"/>
    <text x="742" y="205" font-size="11.5" font-weight="800" fill="#0369a1">O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> Rich Edge</tspan></text>
    <text x="752" y="222" font-size="11" font-weight="700" fill="#0369a1">(Cathode)</text>
    <path d="M 780 232 L 775 285" stroke="#0284c7" stroke-width="2" marker-end="url(#q9d2-arr)"/>
    <path d="M 669 342 L 565 342 L 565 308" fill="none" stroke="#c2410c" stroke-width="2.2" class="flow-anim" marker-end="url(#q9d2-arrc)"/>
    <path d="M 669 342 L 775 342 L 775 308" fill="none" stroke="#c2410c" stroke-width="2.2" class="flow-anim" marker-end="url(#q9d2-arrc)"/>
    <rect x="488" y="405" width="366" height="100" rx="6" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.5"/>
    <text x="502" y="428" font-size="12" font-weight="800" fill="#0f172a">Differential Aeration Principle:</text>
    <text x="502" y="452" font-size="11.5" fill="#334155">&bull; Poorly oxygenated area (under drop/dirt) = <tspan font-weight="800" fill="#b91c1c">Anode</tspan></text>
    <text x="502" y="476" font-size="11.5" fill="#334155">&bull; Well-aerated outer rim = <tspan font-weight="800" fill="#0369a1">Cathode (Protected)</tspan></text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of H2 evolution and differential aeration">
  <defs>
    <marker id="q9d2s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: H<tspan dy="2" font-size="10">2</tspan><tspan dy="-2"> EVOLUTION &amp; WATER-DROP AERATION</tspan></text>
  <g data-step="1">
    <rect x="40" y="75" width="390" height="430" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="235" y="108" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">H<tspan dy="2" font-size="9">2</tspan><tspan dy="-2"> EVOLUTION (ACIDIC)</tspan></text>
    <rect x="70" y="290" width="330" height="75" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="320" y="270" width="60" height="20" fill="#cbd5e1" stroke="#000000" stroke-width="2"/>
    <path d="M 160 320 Q 260 330 350 290" fill="none" stroke="#000000" stroke-width="2" marker-end="url(#q9d2s-arr)"/>
    <line x1="350" y1="265" x2="350" y2="175" stroke="#000000" stroke-width="2" marker-end="url(#q9d2s-arr)"/>
    <text x="370" y="205" font-size="13" font-weight="800" fill="#000000">H<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">&uarr;</tspan></text>
    <text x="80" y="420" font-size="12" font-weight="700" fill="#000000">Fe &rarr; Fe<tspan dy="-3" font-size="8">2+</tspan><tspan dy="3"> + 2e</tspan><tspan dy="-3" font-size="8">-</tspan></text>
    <text x="80" y="455" font-size="12" font-weight="700" fill="#000000">2H<tspan dy="-3" font-size="8">+</tspan><tspan dy="3"> + 2e</tspan><tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> &rarr; H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">&uarr;</tspan></text>
  </g>
  <g data-step="2">
    <rect x="465" y="75" width="390" height="430" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="660" y="108" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">DIFFERENTIAL AERATION</text>
    <rect x="495" y="290" width="330" height="75" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <path d="M 525 290 Q 660 155 795 290 Z" fill="none" stroke="#000000" stroke-width="2"/>
    <text x="660" y="258" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">Low O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> = Anode</tspan></text>
    <text x="660" y="420" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">Centre corrodes; O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">-rich edge is Cathode</tspan></text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Wet / Electrochemical Corrosion)',
      icon: '&#128221;',
      html: `<div class="block-def"><strong>Definition:</strong> loss of metal due to electrochemical attack of the environment. It involves movement of electrons and arises from an emf because different potentials develop over two areas. Electrons flow from anodic to cathodic area.</div>
      <p><strong>Anode:</strong> M &rarr; M<sup>n+</sup> + ne<sup>&minus;</sup>; ions pass into solution, so metal dissolves. <strong>Cathode:</strong> reduction always occurs, with either H<sub>2</sub> evolution or O<sub>2</sub> absorption, depending on the environment.</p>
      <h4>1. Hydrogen evolution</h4>
      <p>Environment free of oxygen; anodic area large, cathodic area very small. Cathode: acidic: <strong>2H<sup>+</sup> + 2e<sup>&minus;</sup> &rarr; H<sub>2</sub>&uarr;</strong>; neutral or basic: <strong>2H<sub>2</sub>O + 2e<sup>&minus;</sup> &rarr; 2OH<sup>&minus;</sup> + H<sub>2</sub>&uarr;</strong>. H<sub>2</sub> is evolved and the small cathodic area is protected.</p>
      <h4>2. Oxygen absorption</h4>
      <p>O<sub>2</sub> dissolved in aqueous environment; anodic area very small (crack in oxide film), cathodic area large.</p>
      <div class="eq">Anode: Fe &rarr; Fe<sup>2+</sup> + 2e<sup>&minus;</sup><br>Cathode (neutral): H<sub>2</sub>O + &frac12;O<sub>2</sub> + 2e<sup>&minus;</sup> &rarr; 2OH<sup>&minus;</sup> &nbsp;|&nbsp; (acidic): 2H<sup>+</sup> + &frac12;O<sub>2</sub> + 2e<sup>&minus;</sup> &rarr; H<sub>2</sub>O<br>Overall: Fe + H<sub>2</sub>O + &frac12;O<sub>2</sub> &rarr; Fe(OH)<sub>2</sub><br>4Fe(OH)<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O &rarr; 4Fe(OH)<sub>3</sub> (yellow rust: ferric hydroxide / hydrated ferric oxide)</div>`
    },
    {
      heading: 'Additional points — Definition, Essential Conditions & Mechanism Overview',
      icon: '&#9883;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> <strong>Wet (Electrochemical) Corrosion</strong> is the progressive deterioration of a metal occurring in the presence of a <strong>conducting aqueous liquid (electrolyte)</strong> through the spontaneous formation of separated <strong>anodic and cathodic regions</strong> connected by a metallic electron path, creating an operational galvanic micro-cell.
        </div>
        <p><strong>Introduction &amp; Four Essential Conditions:</strong> Unlike dry corrosion (where gases attack directly), almost all atmospheric, underground, and marine metal failures proceed via wet electrochemical corrosion because a thin film of moisture, rainwater, salt water, or acid condensate supplies conducting ions. Four simultaneous requirements govern every wet cell: (1) an <strong>anode</strong> (more active region suffering oxidation: <code>M &rarr; M<sup>n+</sup> + n e<sup>&minus;</sup></code>), (2) a <strong>cathode</strong> (more noble region accepting electrons without dissolving), (3) a conducting <strong>electrolyte</strong> carrying dissolved ions between the regions, and (4) an unbroken <strong>metallic electrical path</strong> conducting electrons from anode to cathode. Metal dissolution takes place <strong>exclusively at the anode</strong>.</p>
      `
    },
    {
      heading: 'Additional points — Hydrogen Evolution & Oxygen Absorption (Rusting) Mechanisms',
      icon: '&#128167;',
      html: `
        <p>Depending upon the acidity (pH) and availability of dissolved oxygen in the surrounding electrolyte, cathodic electron consumption follows two distinct mechanisms (Fig. 2.3 &amp; 2.4):</p>
        <p><strong>1. Hydrogen Evolution Mechanism (Acidic or Oxygen-Free Medium, Fig. 2.4):</strong> Occurs when ferrous metals contact acidic industrial wastes, mine water, or non-oxidising acids without dissolved oxygen. Typically a <strong>large iron anodic area</strong> drives small noble impurities (carbon flakes or copper specks) acting as cathodes:</p>
        <div class="eq">
          <strong>Anode (Oxidation &amp; Dissolution):</strong> Fe &rarr; Fe<sup>2+</sup> + 2e<sup>&minus;</sup> &nbsp; (iron ions pass into solution)<br>
          <strong>Cathode (Acidic Solution Reduction):</strong> 2H<sup>+</sup> + 2e<sup>&minus;</sup> &rarr; H<sub>2</sub>&uarr; &nbsp; (hydrogen bubbles evolve)<br>
          <strong>Cathode (Neutral / Alkaline Deaerated Water):</strong> 2H<sub>2</sub>O + 2e<sup>&minus;</sup> &rarr; H<sub>2</sub>&uarr; + 2OH<sup>&minus;</sup>
        </div>
        <p><strong>2. Oxygen Absorption Mechanism — Rusting of Iron (Neutral Aerated Solution, Fig. 2.3):</strong> Exposure to air covers mild steel with a thin mill-scale oxide film. When moisture droplets containing dissolved O<sub>2</sub> sit over a microscopic crack in this oxide film, the <strong>tiny exposed iron crack behaves as a small anode</strong> while the vast unbroken oxide film acts as a <strong>large cathode</strong>:</p>
        <div class="eq">
          <strong>At Small Anode (Bare Crack):</strong> Fe &rarr; Fe<sup>2+</sup> + 2e<sup>&minus;</sup><br>
          <strong>At Large Cathode (Oxide Film Surface):</strong> &frac12;O<sub>2</sub> + H<sub>2</sub>O + 2e<sup>&minus;</sup> &rarr; 2OH<sup>&minus;</sup><br>
          <strong>Ionic Meeting Between Anode &amp; Cathode:</strong> Fe<sup>2+</sup> + 2OH<sup>&minus;</sup> &rarr; Fe(OH)<sub>2</sub>&darr;<br>
          <strong>Further Oxidation to Yellow Rust:</strong> 4Fe(OH)<sub>2</sub> + O<sub>2</sub> + 2H<sub>2</sub>O &rarr; 4Fe(OH)<sub>3</sub> &nbsp; (or hydrated ferric oxide Fe<sub>2</sub>O<sub>3</sub>&middot;xH<sub>2</sub>O)
        </div>
        <p>When dissolved oxygen supply is <strong>limited</strong> (such as deeper inside scale crevices or buried pipes), oxidation stops midway to produce black anhydrous/hydrous magnetite (<code>Fe<sub>3</sub>O<sub>4</sub></code>). <strong>Why Rusting Is Severe:</strong> Combining a <strong>tiny anodic area</strong> with an immense <strong>cathodic area</strong> forces an intense current density through the crack, boring deep localized pits rapidly into plates and pipes.</p>
      `
    },
    {
      heading: 'Additional points — Galvanic vs Differential Aeration, Dry vs Wet Table & Prevention',
      icon: '&#9878;',
      html: `
        <p><strong>Galvanic &amp; Concentration Cell (Differential Aeration) Corrosion:</strong> Whenever two dissimilar metals such as <strong>Zinc and Copper</strong> are coupled electrically inside an electrolyte, the more active metal (<strong>Zn</strong>) acts as the anode and dissolves rapidly while noble Copper remains protected as the cathode. Similarly, even on a single pure iron sheet, unequal oxygen access sets up a <strong>concentration cell (differential aeration corrosion)</strong>: the poorly oxygenated zone beneath a water droplet, dirt heap, washer, or biofilm becomes <strong>anodic</strong> and pits, whereas the oxygen-rich perimeter acts as the <strong>cathode</strong> (Fig. 2.4).</p>
        <div class="table-wrap">
          <table>
            <tr><th>Comparison Point</th><th>Dry (Chemical) Corrosion</th><th>Wet (Electrochemical) Corrosion</th></tr>
            <tr><td><strong>Medium Required</strong></td><td>Dry gases or anhydrous liquids (no electrolyte)</td><td>Conducting aqueous electrolyte strictly required</td></tr>
            <tr><td><strong>Rate &amp; Mechanism</strong></td><td>Relatively slow; direct chemical surface attack</td><td><strong>Much faster</strong>; coupled anodic &amp; cathodic half-cells</td></tr>
            <tr><td><strong>Site of Product</strong></td><td>Corrosion scale forms directly at the point of attack</td><td>Metal dissolves at anode; solid rust forms between anode &amp; cathode</td></tr>
          </table>
        </div>
        <p><strong>Governing Environmental Factors:</strong> Position in the galvanic series, <strong>relative anode-to-cathode area ratio</strong>, electrolyte acidity (pH), dissolved O<sub>2</sub> level, temperature, salt conductivity, and atmospheric relative humidity. <strong>Prevention Strategies:</strong> Proper crevice-free engineering design, pure metals and passivating Cr/Ni alloys, barrier/sacrificial coatings, chemical corrosion inhibitors, and impressed-current or sacrificial cathodic protection.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Anode oxidation M -> Mn+ + ne-', 'H2 evolution (acidic, no O2)', 'O2 absorption (neutral, aerated)', 'Small anode + large cathode = pitting', 'Yellow rust Fe(OH)3', 'Black magnetite Fe3O4', 'Differential aeration'],
    equations: 'Fe &rarr; Fe²⁺ + 2e⁻ | 2H⁺ + 2e⁻ &rarr; H₂ | ½O₂ + H₂O + 2e⁻ &rarr; 2OH⁻ | 4Fe(OH)₂ + O₂ + 2H₂O &rarr; 4Fe(OH)₃',
    bullets: [
      'Four must-have parts: Anode, Cathode, Electrolyte, and Metallic Path.',
      'Hydrogen evolution occurs in acid/O₂-free water; O₂ absorption drives rusting in neutral aerated water.',
      'Small anode + large cathode gives intense pitting; O₂-poor pocket under drop/dirt becomes anodic.'
    ]
  },
  memory: {
    mnemonic: 'Big A–H2, Small A–O2',
    expansion: [
      'emf, A→C electrons, anode dissolves',
      'H₂ type: no oxygen, big anode, two cathode reactions',
      'O₂ type: oxygen, crack anode, yellow rust'
    ],
    story: 'Think of An Ox carrying lost iron ions out of the crack while Red Cat waits on the giant oxide roof to catch electrons with O2 and drop OH- down to build rust.',
    flow: 'Anode Crack (Fe²⁺ + 2e⁻) &rarr; e⁻ in Metal to Oxide Cathode &rarr; OH⁻ Forms &rarr; Fe(OH)₂ &rarr; Yellow Rust Fe(OH)₃',
    revise30s: [
      'Check if medium is acidic without O₂ (write 2H⁺ + 2e⁻ -> H₂) or neutral aerated (write ½O₂ + H₂O + 2e⁻ -> 2OH⁻).',
      'Always state Fe(OH)₂ oxidizes to yellow Fe(OH)₃ (or black Fe₃O₄ when O₂ is limited).',
      'Mention differential aeration: O₂-starved centre = anode; O₂-rich rim = cathode.'
    ]
  },
  flashcards: [
    { front: 'Write the cathodic reactions for acidic H2 evolution vs neutral O2 absorption.', back: 'Acidic: 2H⁺ + 2e⁻ -> H₂ (or 2H₂O + 2e⁻ -> H₂ + 2OH⁻). Neutral aerated: ½O₂ + H₂O + 2e⁻ -> 2OH⁻.' },
    { front: 'Why is rusting severe at a tiny crack in an iron-oxide scale?', back: 'The crack forms a small anode while the huge oxide surface is the cathode, concentrating current density into deep pitting.' },
    { front: 'What forms when iron rusts in limited oxygen vs abundant oxygen?', back: 'Abundant O₂ produces yellow-brown Fe(OH)₃ (Fe₂O₃·xH₂O); limited O₂ produces black magnetite Fe₃O₄.' },
    { front: 'In differential aeration under a water drop, which spot corrodes?', back: 'The poorly oxygenated centre becomes anodic and corrodes, while the O₂-rich perimeter is cathodic and protected.' }
  ],
  quiz: [
    {
      q: 'Which statement holds true in ALL wet electrochemical corrosion cells?',
      options: ['Metal dissolves at the cathode', 'Corrosion product always deposits on the anode', 'Metal always oxidizes and dissolves at the anode', 'Electrons flow through the aqueous electrolyte'],
      answer: 2,
      explain: 'Oxidation (M -> Mn+ + ne-) occurs strictly at the anode; electrons flow through the metal, while ions move through the electrolyte.'
    },
    {
      q: 'When Zn and Cu are connected and dipped in an electrolyte, what happens?',
      options: ['Cu becomes anode and corrodes', 'Zn becomes anode and corrodes while Cu is protected', 'Neither metal corrodes', 'Both deposit pure hydrogen equally'],
      answer: 1,
      explain: 'Zinc is higher (more active/anodic) than copper in the galvanic series, so Zn corrodes sacrificially.'
    },
    {
      q: 'Under limited dissolved oxygen during iron rusting, which black corrosion product forms?',
      options: ['Fe(OH)3', 'Fe3O4 (black magnetite)', 'FeCl3', 'FeSO4'],
      answer: 1,
      explain: 'With restricted oxygen supply, oxidation yields black magnetite (Fe₃O₄) instead of yellow hydrated ferric oxide.'
    }
  ],
  selfTest: [
    { q: 'State the four essential components needed for wet electrochemical corrosion.', a: 'Anode, cathode, conducting electrolyte, and metallic path for electron flow.' },
    { q: 'Write all balanced steps in the oxygen-absorption rusting of iron.', a: 'Fe -> Fe²⁺ + 2e⁻; ½O₂ + H₂O + 2e⁻ -> 2OH⁻; Fe²⁺ + 2OH⁻ -> Fe(OH)₂; 4Fe(OH)₂ + O₂ + 2H₂O -> 4Fe(OH)₃.' },
    { q: 'Why does a small crack in an oxide coating cause dangerous pitting?', a: 'A small anode coupled to a large cathode develops very high anodic current density, accelerating localized perforation.' },
    { q: 'Distinguish dry and wet corrosion on medium, rate, and site of corrosion product.', a: 'Dry: no electrolyte, slower, product forms at attack site. Wet: electrolyte needed, faster, metal dissolves at anode while product precipitates between anode and cathode.' },
    { q: 'Explain differential aeration (concentration cell) corrosion with a common example.', a: 'An oxygen-poor area (under a water drop, dirt, or rivet gap) becomes anodic to well-aerated areas and corrodes rapidly.' }
  ],
  commonMistakes: [
    'Drawing electrons flowing through the water electrolyte instead of inside the solid metal from anode to cathode.',
    'Writing H₂ evolution in neutral aerated rusting instead of ½O₂ + H₂O + 2e⁻ -> 2OH⁻.',
    'Forgetting that limited oxygen yields black magnetite Fe₃O₄ while full aeration yields yellow rust Fe(OH)₃.'
  ]
});
