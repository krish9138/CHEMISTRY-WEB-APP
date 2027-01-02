window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 8,
  unit: 'Unit 2',
  code: 'U2-Q8',
  marks: 6,
  title: 'Corrosion and Dry Corrosion (Direct Chemical Attack)',
  keywords: 'corrosion dry oxidation pilling bedworth stable porous unstable volatile hydrogen embrittlement decarburisation liquid metal',
  diagrams: [
    {
      title: 'Fig. 2.1: Mechanism of Dry Oxidation Corrosion & Ionic Diffusion',
      caption: 'Draw the hatched metal base, oxide film M2On, adsorbed O2 dissociating at outer interface, outward Mⁿ⁺ / e⁻ diffusion, and three balanced reactions.',
      drawSteps: [
        'Draw the solid metal base slab at the bottom with cross-hatching and label it Metal (M).',
        'Draw the thin continuous oxide scale (M₂Oₙ) forming on top of the metal surface.',
        'Show O₂ molecules adsorbing from air onto the outer oxide face and dissociating into O²⁻ ions.',
        'Add upward arrows for smaller Mⁿ⁺ ions and electrons (e⁻) diffusing outward, and downward O²⁻ arrow.',
        'Write the anodic oxidation, cathodic reduction, and overall oxide-growth equations cleanly.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Mechanism of dry oxidation corrosion">
  <defs>
    <marker id="q8d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="q8d1-arrc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
    </marker>
    <pattern id="q8d1-metal" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="10" stroke="#64748b" stroke-width="1.6"/>
    </pattern>
    <pattern id="q8d1-oxide" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.1" fill="#c2410c" opacity="0.5"/>
      <circle cx="6" cy="6" r="1.1" fill="#c2410c" opacity="0.5"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">MECHANISM OF DRY OXIDATION CORROSION (AIR / O<tspan dy="3" font-size="11">2</tspan><tspan dy="-3"> INTERFACE)</tspan></text>

  <!-- Step 1: Metal Base -->
  <g data-step="1">
    <rect x="90" y="340" width="460" height="120" fill="url(#q8d1-metal)" stroke="#0f172a" stroke-width="2.5"/>
    <rect x="90" y="340" width="460" height="120" fill="#e2e8f0" opacity="0.3"/>
    <text x="320" y="425" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">SOLID METAL BASE (M) — Supplies M<tspan dy="-5" font-size="10">n+</tspan><tspan dy="5"> &amp; e</tspan><tspan dy="-5" font-size="10">-</tspan></text>
  </g>

  <!-- Step 2: Oxide Scale -->
  <g data-step="2">
    <rect x="90" y="210" width="460" height="130" fill="url(#q8d1-oxide)" stroke="#c2410c" stroke-width="2.5"/>
    <rect x="90" y="210" width="460" height="130" fill="#ffedd5" opacity="0.4"/>
    <text x="320" y="278" text-anchor="middle" font-size="14" font-weight="800" fill="#9a3412">GROWING METAL OXIDE SCALE (M<tspan dy="3" font-size="10">2</tspan><tspan dy="-3">O</tspan><tspan dy="3" font-size="10">n</tspan><tspan dy="-3">)</tspan></text>
    <text x="320" y="298" text-anchor="middle" font-size="11.5" font-weight="600" fill="#7c2d12">Separates bulk metal from atmospheric oxygen</text>
  </g>

  <!-- Step 3: Adsorbed O2 at top -->
  <g data-step="3">
    <rect x="90" y="75" width="460" height="135" fill="#f0f9ff" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="6 4"/>
    <text x="320" y="96" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0369a1">DRY OXIDIZING ATMOSPHERE (O<tspan dy="3" font-size="9">2</tspan><tspan dy="-3"> Gas)</tspan></text>
    <circle cx="170" cy="145" r="14" fill="#dbeafe" stroke="#0284c7" stroke-width="2"/>
    <circle cx="196" cy="145" r="14" fill="#dbeafe" stroke="#0284c7" stroke-width="2"/>
    <text x="183" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">O<tspan dy="3" font-size="8">2</tspan></text>
    <circle cx="320" cy="192" r="12" fill="#fed7aa" stroke="#c2410c" stroke-width="2"/>
    <text x="320" y="196" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">O<tspan dy="-4" font-size="8">2-</tspan></text>
    <circle cx="445" cy="145" r="14" fill="#dbeafe" stroke="#0284c7" stroke-width="2"/>
    <circle cx="471" cy="145" r="14" fill="#dbeafe" stroke="#0284c7" stroke-width="2"/>
    <text x="458" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">O<tspan dy="3" font-size="8">2</tspan></text>
  </g>

  <!-- Step 4: Ion and Electron Diffusion -->
  <g data-step="4">
    <path d="M 185 375 L 185 205" stroke="#c2410c" stroke-width="2.6" class="flow-anim" marker-end="url(#q8d1-arrc)"/>
    <path d="M 245 375 L 245 205" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="6 4" class="flow-anim" marker-end="url(#q8d1-arr)"/>
    <path d="M 425 205 L 425 325" stroke="#0284c7" stroke-width="2.2" class="flow-anim" marker-end="url(#q8d1-arr)"/>
    <circle cx="185" cy="310" r="13" fill="#ffffff" stroke="#c2410c" stroke-width="2"/>
    <text x="185" y="314" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9a3412">M<tspan dy="-4" font-size="8">n+</tspan></text>
    <circle cx="245" cy="242" r="12" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <text x="245" y="246" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">e<tspan dy="-4" font-size="8">-</tspan></text>
  </g>

  <!-- Step 5: Right Panel Reactions & Mechanism Notes -->
  <g data-step="5">
    <rect x="575" y="75" width="305" height="385" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
    <text x="728" y="102" text-anchor="middle" font-size="14" font-weight="800" fill="#9a3412">REACTION STEPS &amp; DIFFUSION</text>
    <line x1="590" y1="112" x2="865" y2="112" stroke="#fdba74" stroke-width="1.5"/>

    <text x="592" y="138" font-size="12" font-weight="700" fill="#0f172a">1. Anode (Metal Surface):</text>
    <text x="602" y="160" font-size="13" font-weight="800" fill="#c2410c">2M &rarr; 2M<tspan dy="-4" font-size="9">n+</tspan><tspan dy="4"> + 2n e</tspan><tspan dy="-4" font-size="9">-</tspan></text>

    <text x="592" y="196" font-size="12" font-weight="700" fill="#0f172a">2. Cathode (Outer Oxide Face):</text>
    <text x="602" y="218" font-size="13" font-weight="800" fill="#0284c7">(n/2)O<tspan dy="3" font-size="9">2</tspan><tspan dy="-3"> + 2n e</tspan><tspan dy="-4" font-size="9">-</tspan><tspan dy="4"> &rarr; n O</tspan><tspan dy="-4" font-size="9">2-</tspan></text>

    <text x="592" y="254" font-size="12" font-weight="700" fill="#0f172a">3. Overall Oxide Formation:</text>
    <text x="602" y="276" font-size="13" font-weight="800" fill="#0f172a">2M + (n/2)O<tspan dy="3" font-size="9">2</tspan><tspan dy="-3"> &rarr; M</tspan><tspan dy="3" font-size="9">2</tspan><tspan dy="-3">O</tspan><tspan dy="3" font-size="9">n</tspan></text>

    <line x1="590" y1="298" x2="865" y2="298" stroke="#fdba74" stroke-width="1.5"/>
    <text x="592" y="324" font-size="11.5" font-weight="700" fill="#9a3412">Why Film Grows Outward:</text>
    <text x="592" y="344" font-size="11" fill="#334155">&bull; Radius(M<tspan dy="-3" font-size="8">n+</tspan><tspan dy="3">) &lt; Radius(O</tspan><tspan dy="-3" font-size="8">2-</tspan><tspan dy="3">)</tspan></text>
    <text x="592" y="363" font-size="11" fill="#334155">&bull; M<tspan dy="-3" font-size="8">n+</tspan><tspan dy="3"> diffuses outward faster</tspan></text>
    <text x="592" y="382" font-size="11" fill="#334155">&bull; New oxide forms mainly at</text>
    <text x="600" y="399" font-size="11" fill="#334155">the air&ndash;oxide outer interface.</text>
    <text x="592" y="425" font-size="11" font-weight="700" fill="#0f172a">Pilling-Bedworth Ratio:</text>
    <text x="592" y="443" font-size="11" fill="#334155">V<tspan dy="3" font-size="8">oxide</tspan><tspan dy="-3"> / V</tspan><tspan dy="3" font-size="8">metal</tspan><tspan dy="-3"> &ge; 1 &rarr; Protective</tspan></text>
  </g>

  <g class="svg-labels">
    <g class="svg-label-item">
      <line x1="183" y1="130" x2="115" y2="55" stroke="#475569" stroke-width="1.3"/>
      <rect class="label-bg" x="14" y="40" width="215" height="24" rx="4" fill="#ffffff" stroke="#0284c7"/>
      <text x="121" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Adsorbed O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> Dissociates to O</tspan><tspan dy="-3" font-size="8">2-</tspan></text>
    </g>
    <g class="svg-label-item">
      <line x1="185" y1="225" x2="145" y2="500" stroke="#c2410c" stroke-width="1.3"/>
      <rect class="label-bg" x="20" y="488" width="235" height="28" rx="4" fill="#ffffff" stroke="#c2410c"/>
      <text x="137" y="506" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">Outward M<tspan dy="-3" font-size="8">n+</tspan><tspan dy="3"> &amp; e</tspan><tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> Diffusion (Faster)</tspan></text>
    </g>
    <g class="svg-label-item">
      <line x1="425" y1="280" x2="430" y2="500" stroke="#0284c7" stroke-width="1.3"/>
      <rect class="label-bg" x="295" y="488" width="250" height="28" rx="4" fill="#ffffff" stroke="#0284c7"/>
      <text x="420" y="506" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Inward O<tspan dy="-3" font-size="8">2-</tspan><tspan dy="3"> Diffusion (Slower)</tspan></text>
    </g>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of dry oxidation corrosion">
  <defs>
    <marker id="q8d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: DRY OXIDATION CORROSION MECHANISM</text>
  <g data-step="1">
    <rect x="110" y="320" width="420" height="120" fill="#ffffff" stroke="#000000" stroke-width="2.5"/>
    <text x="320" y="388" text-anchor="middle" font-size="15" font-weight="800" fill="#000000">METAL BASE (M)</text>
  </g>
  <g data-step="2">
    <rect x="110" y="210" width="420" height="110" fill="#f8fafc" stroke="#000000" stroke-width="2" stroke-dasharray="6 3"/>
    <text x="320" y="270" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">OXIDE LAYER (M<tspan dy="3" font-size="10">2</tspan><tspan dy="-3">O</tspan><tspan dy="3" font-size="10">n</tspan><tspan dy="-3">)</tspan></text>
  </g>
  <g data-step="3">
    <text x="320" y="135" text-anchor="middle" font-size="15" font-weight="800" fill="#000000">O<tspan dy="3" font-size="10">2</tspan><tspan dy="-3"> (Air) &rarr; O</tspan><tspan dy="-4" font-size="10">2-</tspan><tspan dy="4"> at Surface</tspan></text>
    <line x1="210" y1="320" x2="210" y2="175" stroke="#000000" stroke-width="2.5" marker-end="url(#q8d1s-arr)"/>
    <line x1="275" y1="320" x2="275" y2="175" stroke="#000000" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#q8d1s-arr)"/>
    <line x1="420" y1="175" x2="420" y2="305" stroke="#000000" stroke-width="2" marker-end="url(#q8d1s-arr)"/>
  </g>
  <g data-step="4">
    <rect x="570" y="130" width="295" height="310" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="717" y="170" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">EQUATIONS TO WRITE</text>
    <text x="590" y="218" font-size="13" font-weight="700" fill="#000000">1) 2M &rarr; 2M<tspan dy="-4" font-size="9">n+</tspan><tspan dy="4"> + 2n e</tspan><tspan dy="-4" font-size="9">-</tspan></text>
    <text x="590" y="268" font-size="13" font-weight="700" fill="#000000">2) (n/2)O<tspan dy="3" font-size="9">2</tspan><tspan dy="-3"> + 2n e</tspan><tspan dy="-4" font-size="9">-</tspan><tspan dy="4"> &rarr; n O</tspan><tspan dy="-4" font-size="9">2-</tspan></text>
    <text x="590" y="318" font-size="13" font-weight="700" fill="#000000">3) 2M + (n/2)O<tspan dy="3" font-size="9">2</tspan><tspan dy="-3"> &rarr; M</tspan><tspan dy="3" font-size="9">2</tspan><tspan dy="-3">O</tspan><tspan dy="3" font-size="9">n</tspan></text>
    <text x="590" y="385" font-size="12" fill="#000000">Metal ions smaller &rarr; outer growth</text>
  </g>
  <g class="svg-labels">
    <g class="svg-label-item">
      <rect class="label-bg" x="115" y="468" width="210" height="28" rx="4" fill="#ffffff" stroke="#000000"/>
      <text x="220" y="486" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Outward M<tspan dy="-3" font-size="8">n+</tspan><tspan dy="3"> &amp; e</tspan><tspan dy="-3" font-size="8">-</tspan></text>
    </g>
    <g class="svg-label-item">
      <rect class="label-bg" x="345" y="468" width="180" height="28" rx="4" fill="#ffffff" stroke="#000000"/>
      <text x="435" y="486" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Inward O<tspan dy="-3" font-size="8">2-</tspan></text>
    </g>
  </g>
</svg>`
    },
    {
      title: 'Fig. 2.2: Four Oxide Film Types & Hydrogen Embrittlement',
      caption: 'Draw all four oxide-film behaviors (Stable, Porous, Unstable, Volatile) plus atomic hydrogen blistering inside metal voids.',
      drawSteps: [
        'Draw 4 side-by-side metal blocks for Stable, Porous, Unstable, and Volatile oxide films.',
        'Illustrate continuous protective sealing (Stable) vs pores/cracks (Porous), decomposition back to M + O2 (Unstable), and evaporation (Volatile).',
        'Draw the bottom panel showing H2S attacking Fe to form FeS + atomic H diffusing into voids and swelling into H2 blisters.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Four types of oxide films and hydrogen embrittlement">
  <defs>
    <marker id="q8d2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">FOUR TYPES OF OXIDE FILMS &amp; HYDROGEN EMBRITTLEMENT</text>

  <!-- Panel 1: Stable -->
  <g data-step="1">
    <rect x="25" y="55" width="200" height="210" rx="8" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>
    <text x="125" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">1. STABLE (PROTECTIVE)</text>
    <rect x="55" y="160" width="140" height="60" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <rect x="55" y="138" width="140" height="22" fill="#86efac" stroke="#15803d" stroke-width="2"/>
    <text x="125" y="153" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Non-porous Film</text>
    <text x="125" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Metal (Al, Cr, Cu)</text>
    <path d="M 125 96 L 125 130" stroke="#15803d" stroke-width="2" marker-end="url(#q8d2-arr)"/>
    <line x1="110" y1="126" x2="140" y2="112" stroke="#15803d" stroke-width="2"/>
    <text x="125" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">PB Ratio &ge; 1 | Stops Attack</text>
  </g>

  <!-- Panel 2: Porous -->
  <g data-step="2">
    <rect x="242" y="55" width="200" height="210" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
    <text x="342" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="#c2410c">2. POROUS (NON-PROTECTIVE)</text>
    <rect x="272" y="160" width="140" height="60" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <rect x="272" y="138" width="32" height="22" fill="#fdba74" stroke="#c2410c" stroke-width="1.8"/>
    <rect x="316" y="138" width="44" height="22" fill="#fdba74" stroke="#c2410c" stroke-width="1.8"/>
    <rect x="372" y="138" width="40" height="22" fill="#fdba74" stroke="#c2410c" stroke-width="1.8"/>
    <path d="M 310 95 L 310 156" stroke="#c2410c" stroke-width="2" class="flow-anim" marker-end="url(#q8d2-arr)"/>
    <path d="M 366 95 L 366 156" stroke="#c2410c" stroke-width="2" class="flow-anim" marker-end="url(#q8d2-arr)"/>
    <text x="342" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Na, K, Ca, Mg</text>
    <text x="342" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">PB Ratio &lt; 1 | O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> Enters Pores</tspan></text>
  </g>

  <!-- Panel 3: Unstable -->
  <g data-step="3">
    <rect x="459" y="55" width="200" height="210" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="2"/>
    <text x="559" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">3. UNSTABLE (DECOMPOSES)</text>
    <rect x="489" y="160" width="140" height="60" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
    <rect x="489" y="138" width="140" height="22" fill="#f1f5f9" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 3"/>
    <path d="M 559 136 L 559 98" stroke="#475569" stroke-width="2" marker-end="url(#q8d2-arr)"/>
    <text x="559" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">M<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="8">n</tspan><tspan dy="-2"> &rarr; M + O</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">&uarr;</tspan></text>
    <text x="559" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Ag, Au, Pt (Noble)</text>
    <text x="559" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">No Net Oxidation Occurs</text>
  </g>

  <!-- Panel 4: Volatile -->
  <g data-step="4">
    <rect x="676" y="55" width="200" height="210" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="776" y="78" text-anchor="middle" font-size="13" font-weight="800" fill="#b91c1c">4. VOLATILE (FASTEST)</text>
    <rect x="706" y="160" width="140" height="60" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <path d="M 736 155 C 728 135 745 120 736 100" fill="none" stroke="#dc2626" stroke-width="2" class="flow-anim" marker-end="url(#q8d2-arr)"/>
    <path d="M 776 155 C 768 135 785 120 776 100" fill="none" stroke="#dc2626" stroke-width="2" class="flow-anim" marker-end="url(#q8d2-arr)"/>
    <path d="M 816 155 C 808 135 825 120 816 100" fill="none" stroke="#dc2626" stroke-width="2" class="flow-anim" marker-end="url(#q8d2-arr)"/>
    <text x="776" y="195" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Mo (MoO<tspan dy="2" font-size="9">3</tspan><tspan dy="-2">&uarr;)</tspan></text>
    <text x="776" y="246" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Evaporates &rarr; Fresh Attack</text>
  </g>

  <!-- Bottom Panel: Hydrogen Embrittlement & Decarburisation -->
  <g data-step="5">
    <rect x="25" y="295" width="851" height="235" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <text x="450" y="322" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">OTHER DRY GAS CORROSION: HYDROGEN EMBRITTLEMENT &amp; DECARBURISATION (H<tspan dy="2" font-size="10">2</tspan><tspan dy="-2">S ATTACK ON STEEL)</tspan></text>
    <rect x="65" y="388" width="440" height="115" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
    <ellipse cx="265" cy="445" rx="58" ry="26" fill="#fee2e2" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
    <text x="265" y="449" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">2H &rarr; H<tspan dy="3" font-size="9">2</tspan><tspan dy="-3"> (High Pressure Blister)</tspan></text>
    <line x1="207" y1="445" x2="155" y2="472" stroke="#dc2626" stroke-width="2.2"/>
    <line x1="323" y1="445" x2="375" y2="472" stroke="#dc2626" stroke-width="2.2"/>
    <path d="M 165 348 L 220 416" stroke="#c2410c" stroke-width="2.2" class="flow-anim" marker-end="url(#q8d2-arr)"/>
    <text x="148" y="370" font-size="11.5" font-weight="800" fill="#c2410c">Atomic H diffuses</text>

    <rect x="530" y="350" width="320" height="155" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
    <text x="545" y="378" font-size="12" font-weight="800" fill="#9a3412">1. Room Temp Hydrogen Embrittlement:</text>
    <text x="545" y="400" font-size="12" font-weight="700" fill="#0f172a">Fe + H<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">S &rarr; FeS + 2H (atomic)</tspan></text>
    <text x="545" y="420" font-size="11" fill="#334155">H enters voids &rarr; 2H &rarr; H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> pressure cracks steel.</tspan></text>
    <text x="545" y="454" font-size="12" font-weight="800" fill="#0369a1">2. High Temp Decarburisation:</text>
    <text x="545" y="476" font-size="12" font-weight="700" fill="#0f172a">C + 4H &rarr; CH<tspan dy="2" font-size="9">4</tspan><tspan dy="-2">&uarr; (Loss of carbon strength)</tspan></text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of oxide film types">
  <defs>
    <marker id="q8d2s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: FOUR OXIDE FILMS &amp; H-EMBRITTLEMENT</text>
  <g data-step="1">
    <rect x="35" y="75" width="195" height="190" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="132" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">1. STABLE (Al, Cr)</text>
    <rect x="65" y="150" width="135" height="22" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <rect x="65" y="172" width="135" height="55" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="132" y="250" text-anchor="middle" font-size="11" fill="#000000">Non-porous (PB &ge; 1)</text>
  </g>
  <g data-step="2">
    <rect x="247" y="75" width="195" height="190" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="344" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">2. POROUS (Na, Ca)</text>
    <rect x="277" y="150" width="40" height="22" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <rect x="330" y="150" width="40" height="22" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <rect x="383" y="150" width="30" height="22" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <rect x="277" y="172" width="136" height="55" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="344" y="250" text-anchor="middle" font-size="11" fill="#000000">Pores allow O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> attack</tspan></text>
  </g>
  <g data-step="3">
    <rect x="459" y="75" width="195" height="190" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="556" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">3. UNSTABLE (Au, Pt)</text>
    <rect x="489" y="150" width="135" height="22" fill="#ffffff" stroke="#000000" stroke-width="1.5" stroke-dasharray="5 3"/>
    <rect x="489" y="172" width="135" height="55" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="556" y="250" text-anchor="middle" font-size="11" fill="#000000">Decomposes to M + O<tspan dy="2" font-size="8">2</tspan></text>
  </g>
  <g data-step="4">
    <rect x="671" y="75" width="195" height="190" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="768" y="102" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">4. VOLATILE (MoO<tspan dy="2" font-size="9">3</tspan><tspan dy="-2">)</tspan></text>
    <line x1="735" y1="165" x2="735" y2="115" stroke="#000000" stroke-width="2" marker-end="url(#q8d2s-arr)"/>
    <line x1="795" y1="165" x2="795" y2="115" stroke="#000000" stroke-width="2" marker-end="url(#q8d2s-arr)"/>
    <rect x="701" y="172" width="135" height="55" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="768" y="250" text-anchor="middle" font-size="11" fill="#000000">Evaporates; fastest</text>
  </g>
  <g data-step="5">
    <rect x="35" y="305" width="831" height="205" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="340" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">HYDROGEN EMBRITTLEMENT &amp; DECARBURISATION</text>
    <text x="75" y="390" font-size="13.5" font-weight="700" fill="#000000">Fe + H<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">S &rarr; FeS + 2H (atomic) &rarr; 2H inside voids &rarr; H</tspan><tspan dy="2" font-size="9">2</tspan><tspan dy="-2"> blisters/cracks</tspan></text>
    <text x="75" y="445" font-size="13.5" font-weight="700" fill="#000000">At high temperature: C + 4H &rarr; CH<tspan dy="2" font-size="9">4</tspan><tspan dy="-2">&uarr; (Decarburisation weakens steel)</tspan></text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Corrosion & Dry Corrosion)',
      icon: '&#128221;',
      html: `<div class="block-def"><strong>Corrosion:</strong> deterioration or destruction of metallic material due to unwanted chemical or electrochemical attack of the environment, e.g. rusting of iron. It is a slow but continuous process depending on the metal and the environment: Na and Ca corrode to a high extent, Cu and Cr considerably less, noble metals Ag, Au, Pt very little.</div>
      <p><strong>Types:</strong> (1) direct chemical (dry) corrosion, (2) electrochemical (wet) corrosion.</p>
      <p><strong>Dry / chemical / atmospheric corrosion:</strong> direct chemical attack of dry gases (O<sub>2</sub>, Cl<sub>2</sub>, H<sub>2</sub>S, SO<sub>2</sub>, CO<sub>2</sub>) or anhydrous liquids on metals or alloys. Types: by oxygen, by other gases, by liquids.</p>
      <h4>(a) Oxygen</h4>
      <p>Alkali metals (Li, Na, K) and alkaline earth metals (Be, Ca), high in the electrochemical series, oxidise rapidly even at low temperature; for others the rate is low at ordinary temperature and fast at high temperature.</p>
      <p>Mechanism: O<sub>2</sub> molecules are rapidly adsorbed on the surface; heat is evolved, the temperature rises and molecules dissociate into atoms; metal atoms lose electrons to oxygen atoms.</p>
      <div class="eq">2M &rarr; 2M<sup>n+</sup> + 2ne<sup>&minus;</sup><br>nO + 2ne<sup>&minus;</sup> &rarr; nO<sup>2&minus;</sup><br>2M<sup>n+</sup> + nO<sup>2&minus;</sup> &rarr; M<sub>2</sub>O<sub>n</sub><br>(divalent form) M + &frac12;O<sub>2</sub> &rarr; M<sup>2+</sup> + O<sup>2&minus;</sup> &rarr; MO</div>
      <p>The oxide forms a layer; with time the layer thickens and the rate decreases, but corrosion continues, so it is slow but continuous.</p>
      <p><strong>Nature of oxide:</strong> stable, porous, unstable, volatile. Of the four, volatile oxide gives continuous rapid corrosion.</p>
      <h4>(b) Other gases</h4>
      <p>Dry H<sub>2</sub>, Cl<sub>2</sub>, F<sub>2</sub>, CO<sub>2</sub>, SO<sub>2</sub>, H<sub>2</sub>S attack metals. Greater affinity gives more corrosion; rate rises with temperature; a volatile product gives fast corrosion till the metal is destroyed: <strong>Sn + 2Cl<sub>2</sub> &rarr; SnCl<sub>4</sub></strong>.</p>
      <p><strong>Hydrogen corrosion:</strong> atomic H forms on the surface: <strong>Fe + H<sub>2</sub>S &rarr; FeS + 2H</strong>. At ordinary temperature it diffuses inside and recombines (2H &rarr; H<sub>2</sub>); the gas pressure lowers strength and ductility: <strong>hydrogen embrittlement</strong>. At high temperature it combines with C, N, O, S in the lattice: <strong>C + 4H &rarr; CH<sub>4</sub></strong>. High gas pressure causes intergranular cracking and blistering: <strong>decarburisation</strong> of steel <em>(CHECK: note writes &ldquo;decarbonisation&rdquo;; see VERIFY.md)</em>.</p>
      <h4>(c) Anhydrous liquids</h4>
      <p>Organic (phenol, picric acid) and inorganic (HF, Br<sub>2</sub>) attack at ordinary temperature; flowing liquid metals attack at high temperature, e.g. nuclear power devices and heat-exchanger tubing.</p>`
    },
    {
      heading: 'Additional points — Definition, Why We Study Corrosion & Dry Corrosion',
      icon: '&#128293;',
      html: `
        <div class="block-def">
          <strong>Definition of Corrosion:</strong> <strong>Corrosion</strong> is the gradual destruction or deterioration of a metal (or alloy) starting at its surface through unwanted chemical or electrochemical reaction with its surrounding environment. Thermodynamically, refined metals possess higher free energy than their ores, so metals naturally tend to return to their stable, lower-energy <strong>ore-like oxide, sulphide, or carbonate state</strong>.
        </div>
        <p><strong>Why Study Corrosion (Engineering Significance):</strong> Corrosion causes severe economic and safety damage: (1) direct <strong>loss of metal</strong> and high replacement cost of pipes, tanks, and bridges; (2) unscheduled <strong>plant shutdowns</strong> and lost production; (3) hazardous <strong>leakage</strong> of flammable gases or toxic chemicals; (4) product <strong>contamination</strong> (e.g., food, pharmaceuticals, boiler steam); and (5) catastrophic structural <strong>accidents</strong>.</p>
        <p><strong>Dry Corrosion (Direct Chemical Attack):</strong> Dry corrosion occurs by <strong>direct chemical attack</strong> of dry atmospheric gases (O<sub>2</sub>, Cl<sub>2</sub>, SO<sub>2</sub>, H<sub>2</sub>S, halogens) or anhydrous non-conducting liquids on a metal surface in the complete <strong>absence of moisture or conducting electrolyte</strong>.</p>
      `
    },
    {
      heading: 'Additional points — Type 1 — Oxidation Corrosion, Diffusion Mechanism & Oxide Films',
      icon: '&#9883;',
      html: `
        <p><strong>Oxidation Corrosion:</strong> At ambient or elevated temperature, dry oxygen directly attacks most metals (except noble metals Au, Pt, Ag) in three sequential stages (Fig. 2.1): molecular O<sub>2</sub> adsorbs on the metal surface, dissociates and accepts electrons to form oxide ions, and combines with metal cations to yield a solid oxide film:</p>
        <div class="eq">
          <strong>Anodic Oxidation (Metal loses electrons):</strong> 2M &rarr; 2M<sup>n+</sup> + 2n e<sup>&minus;</sup><br>
          <strong>Cathodic Reduction (Oxygen gains electrons):</strong> (n/2)O<sub>2</sub> + 2n e<sup>&minus;</sup> &rarr; n O<sup>2&minus;</sup><br>
          <strong>Overall Oxidation Reaction:</strong> 2M + (n/2)O<sub>2</sub> &rarr; M<sub>2</sub>O<sub>n</sub>
        </div>
        <p><strong>Mechanism of Continued Film Growth:</strong> Initially a thin oxide film forms right at the surface and separates the underlying metal from atmospheric oxygen. For corrosion to continue, either <strong>metal cations (M<sup>n+</sup>) must diffuse outward</strong> or <strong>oxide anions (O<sup>2&minus;</sup>) must diffuse inward</strong> through the solid oxide lattice. Because <strong>M<sup>n+</sup> ions are much smaller in ionic radius than O<sup>2&minus;</sup> ions</strong>, metal ions diffuse far faster, so the new oxide scale grows predominantly at the <strong>outer oxide&ndash;air interface</strong>.</p>
        <p><strong>Four Types of Oxide Films &amp; Pilling&ndash;Bedworth Rule (Fig. 2.2):</strong></p>
        <div class="table-wrap">
          <table>
            <tr><th>Type of Oxide Film</th><th>Characteristics &amp; Corrosion Behaviour</th><th>Examples</th></tr>
            <tr><td><strong>1. Stable &amp; Non-Porous</strong></td><td>Tightly adherent, impervious film shields metal from further O<sub>2</sub> contact; oxidation slows and stops.</td><td><strong>Al</strong> (Al<sub>2</sub>O<sub>3</sub>), <strong>Cr</strong> (Cr<sub>2</sub>O<sub>3</sub>), <strong>Cu</strong>, Pb, Sn</td></tr>
            <tr><td><strong>2. Porous (Non-Protective)</strong></td><td>Contains cracks/pores through which O<sub>2</sub> continuously penetrates to fresh metal until full consumption.</td><td>Alkali &amp; alkaline earth metals (<strong>Li, Na, K, Mg, Ca</strong>)</td></tr>
            <tr><td><strong>3. Unstable</strong></td><td>Oxide decomposes immediately back into metal and oxygen; practically <strong>zero oxidation</strong> occurs.</td><td>Noble metals (<strong>Ag, Au, Pt</strong>)</td></tr>
            <tr><td><strong>4. Volatile</strong></td><td>Oxide layer volatilizes as soon as formed, exposing fresh metal continuously &rarr; <strong>rapid catastrophic attack</strong>.</td><td>Molybdenum (<strong>MoO<sub>3</sub></strong> above 450 &deg;C)</td></tr>
          </table>
        </div>
        <p><strong>Pilling&ndash;Bedworth Rule:</strong> An oxide film tends to be protective if the <strong>volume of the metal oxide formed is at least equal to or slightly greater than the volume of the metal consumed</strong> (<code>V<sub>oxide</sub> / V<sub>metal</sub> &ge; 1</code>). If the oxide volume is smaller (<code>&lt; 1</code>), tensile stresses rupture the film into a porous, non-protective layer (as in Na, K, Mg). If vastly larger (&gt; 2.5), compressive spalling may crack the scale.</p>
      `
    },
    {
      heading: 'Additional points — Corrosion by Other Gases, Liquid Metals, Factors & Protection',
      icon: '&#9881;',
      html: `
        <p><strong>2. Corrosion by Other Gases:</strong> Attack by dry SO<sub>2</sub>, CO<sub>2</sub>, Cl<sub>2</sub>, H<sub>2</sub>S, or F<sub>2</sub> depends strictly on <strong>chemical affinity</strong> and product volatility. For instance, dry Cl<sub>2</sub> forms a dense protective <strong>AgCl</strong> film on silver, stopping attack, whereas dry Cl<sub>2</sub> on tin produces volatile <strong>SnCl<sub>4</sub></strong> fumes causing rapid destruction:</p>
        <div class="eq">
          Sn + 2Cl<sub>2</sub> &rarr; SnCl<sub>4</sub>&uarr; &nbsp; (volatile &rarr; rapid corrosion) &nbsp; | &nbsp; 2Ag + Cl<sub>2</sub> &rarr; 2AgCl &nbsp; (protective barrier)
        </div>
        <p>Dry <strong>H<sub>2</sub>S gas</strong> attacks steel in petroleum refineries to give FeS plus liberated atomic hydrogen, producing two severe mechanical failures:</p>
        <ul>
          <li><strong>Hydrogen Embrittlement:</strong> At ordinary temperature, atomic hydrogen diffuses along grain boundaries into internal steel voids and recombines into molecular <strong>H<sub>2</sub> gas under enormous pressure</strong>, producing internal <strong>blisters, fissures, and brittle cracking</strong>: <code>Fe + H<sub>2</sub>S &rarr; FeS + 2H</code> (in voids: <code>2H &rarr; H<sub>2</sub>&uarr;</code>).</li>
          <li><strong>Decarburisation:</strong> At high temperatures (&gt; 400 &deg;C), atomic hydrogen reacts with carbon (Fe<sub>3</sub>C) in carbon steel to form methane gas (<code>C + 4H &rarr; CH<sub>4</sub>&uarr;</code>), stripping carbon from the alloy and severely lowering tensile strength.</li>
        </ul>
        <p><strong>3. Liquid Metal Corrosion:</strong> Occurs when a flowing molten metal dissolves solid container walls or penetrates along intergranular boundaries, notably in <strong>liquid sodium/potassium coolants inside nuclear reactor heat exchangers</strong>.</p>
        <p><strong>Factors Affecting Dry Corrosion:</strong> (1) <strong>Temperature</strong> (accelerates diffusion exponentially), (2) <strong>Nature of oxide film</strong> (Pilling&ndash;Bedworth ratio &amp; volatility), (3) <strong>Gas concentration &amp; partial pressure</strong>, and (4) <strong>Chemical affinity</strong> between metal and gas. <strong>Protection Methods:</strong> Alloy steel with Cr or Al to generate adherent Cr<sub>2</sub>O<sub>3</sub>/Al<sub>2</sub>O<sub>3</sub> scales, apply ceramic/aluminized heat-resistant coatings, and maintain inert or controlled furnace atmospheres.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Direct chemical attack', '2M -> 2Mn+ + 2ne-', 'M2On', 'Pilling-Bedworth ratio', 'Stable/Porous/Unstable/Volatile', 'Hydrogen embrittlement', 'Decarburisation (CH4)', 'Liquid metal corrosion'],
    equations: '2M &rarr; 2Mⁿ⁺ + 2n e⁻ | (n/2)O₂ + 2n e⁻ &rarr; n O²⁻ | 2M + (n/2)O₂ &rarr; M₂Oₙ | Fe + H₂S &rarr; FeS + 2H | C + 4H &rarr; CH₄',
    bullets: [
      'Dry corrosion needs NO moisture/electrolyte; metal returns toward ore state.',
      'Oxidation grows mainly at outer face because smaller Mⁿ⁺ ions diffuse outward faster than O²⁻.',
      'Pilling-Bedworth: V_oxide &ge; V_metal &rarr; protective (Al, Cr, Cu); smaller &rarr; porous (Na, K, Ca); MoO₃ volatile; Ag/Au/Pt unstable.',
      'H₂S causes H₂ blisters (hydrogen embrittlement) at room temp and CH₄ decarburisation at high temp.'
    ]
  },
  memory: {
    mnemonic: 'OGL, then A-D-E-O',
    expansion: [
      'Oxygen, Gases, Liquids',
      'Oxygen mechanism: Adsorb, Dissociate, Electron transfer, Oxide',
      'Films S-P-U-V (Volatile fastest)',
      'Gas rules: Affinity, Temperature, Volatile',
      'Hydrogen: cold = embrittlement, hot = decarburisation'
    ],
    story: 'Think of O-G-L as three dry weapons attacking bare metal, while S-P-U-V ranks the shield: Stable seals like a vault, Porous leaks like a sieve, Unstable vanishes instantly, and Volatile fumes away exposing fresh metal.',
    flow: 'Dry Gas Adsorbs &rarr; Dissociates (O²⁻) &rarr; Mⁿ⁺ Diffuses Outward &rarr; Film Check (S/P/U/V)',
    revise30s: [
      'Write exact balanced equations: 2M &rarr; 2Mⁿ⁺ + 2n e⁻ and (n/2)O₂ + 2n e⁻ &rarr; n O²⁻.',
      'Recall Pilling-Bedworth rule: V_oxide / V_metal &ge; 1 means non-porous protective film.',
      'Contrast hydrogen embrittlement (2H &rarr; H₂ blisters) vs decarburisation (C + 4H &rarr; CH₄).'
    ]
  },
  flashcards: [
    { front: 'State the three balanced oxidation-corrosion equations.', back: 'Anode: 2M -> 2Mⁿ⁺ + 2n e⁻; Cathode: (n/2)O₂ + 2n e⁻ -> n O²⁻; Overall: 2M + (n/2)O₂ -> M₂Oₙ.' },
    { front: 'Why do oxide scales usually grow at the outer oxide-air interface?', back: 'Metal cations (Mⁿ⁺) have a smaller ionic radius than oxide ions (O²⁻), so Mⁿ⁺ diffuses outward faster.' },
    { front: 'State the Pilling-Bedworth rule.', back: 'An oxide film tends to be protective if oxide volume >= volume of metal consumed; if smaller, the film is porous.' },
    { front: 'Distinguish Hydrogen Embrittlement from Decarburisation.', back: 'Embrittlement: atomic H (from Fe+H₂S) forms high-pressure H₂ blisters in voids. Decarburisation: at high temp, C + 4H -> CH₄ weakens steel.' }
  ],
  quiz: [
    {
      q: 'Which type of oxide film causes the fastest and most continuous dry oxidation attack?',
      options: ['Stable non-porous film', 'Unstable film', 'Volatile oxide film (e.g., MoO3)', 'Dense AgCl film'],
      answer: 2,
      explain: 'A volatile oxide layer evaporates immediately as it forms, leaving fresh metal perpetually exposed to O₂.'
    },
    {
      q: 'According to the Pilling-Bedworth rule, when is a metal oxide film generally protective?',
      options: ['When oxide volume < metal volume consumed', 'When oxide volume >= metal volume consumed', 'Only when oxide melts at room temp', 'When oxide dissolves in liquid sodium'],
      answer: 1,
      explain: 'If V_oxide >= V_metal (non-excessive), the film covers the substrate completely without tensile pores.'
    },
    {
      q: 'At high temperature, atomic hydrogen reacts with carbon in steel to cause decarburisation via which reaction?',
      options: ['C + O₂ -> CO₂', 'C + 4H -> CH₄', 'Fe + 2H -> FeH₂', 'H₂S + O₂ -> SO₂'],
      answer: 1,
      explain: 'C + 4H -> CH₄ extracts carbide carbon from steel as methane gas, destroying strength.'
    }
  ],
  selfTest: [
    { q: 'Define corrosion and explain thermodynamically why metals corrode.', a: 'Gradual destruction of metal by chemical/electrochemical reaction with environment; metals return to their stable, lower-energy ore-like state.' },
    { q: 'Write the anodic, cathodic, and overall balanced equations for dry oxidation corrosion.', a: '2M -> 2Mⁿ⁺ + 2n e⁻; (n/2)O₂ + 2n e⁻ -> n O²⁻; overall 2M + (n/2)O₂ -> M₂Oₙ.' },
    { q: 'List the four types of oxide films with one example each.', a: 'Stable/non-porous (Al, Cr, Cu), Porous (Na, K, Ca, Mg), Unstable (Ag, Au, Pt), Volatile (MoO₃ on Mo).' },
    { q: 'Explain hydrogen embrittlement and decarburisation in H₂S attack on steel.', a: 'Fe + H₂S -> FeS + 2H; atomic H forms pressurized H₂ in voids causing cracks/blisters (embrittlement), and at high temp C + 4H -> CH₄ weakens steel (decarburisation).' },
    { q: 'What is liquid metal corrosion and where is it critical?', a: 'Dissolution or penetration of solid metal by a flowing molten metal, e.g. molten sodium coolant in nuclear reactor heat exchangers.' }
  ],
  commonMistakes: [
    'Writing M -> M+ without balancing electrons for M2On: always write 2M -> 2Mⁿ⁺ + 2n e⁻ and (n/2)O₂ + 2n e⁻ -> n O²⁻.',
    'Confusing unstable film (Au, Pt -> zero attack) with volatile film (MoO₃ -> fastest continuous attack).',
    'Mixing up hydrogen embrittlement (2H -> H₂ pressure blisters) with high-temperature decarburisation (C + 4H -> CH₄).'
  ]
});
