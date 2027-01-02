window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 12,
  unit: 'Unit 2',
  code: 'U2-Q12',
  marks: 6,
  title: 'Hot Dipping: Galvanizing and Tinning',
  keywords: 'hot dipping galvanizing tinning zinc tin NH4Cl ZnCl2 palm oil sacrificial anodic cathodic pinhole pitting food cans',
  diagrams: [
    {
      title: 'Fig. 2.7: Complete Industrial Process Lines — Galvanizing (Zn) & Tinning (Sn)',
      caption: 'Draw both continuous industrial hot-dip coating lines with pickling acid bath, flux layer, molten metal bath temperatures, rollers/palm oil, and annealing.',
      drawSteps: [
        'Draw the top Galvanizing line: Iron sheet enters dil. H2SO4 pickling bath (60-90 C), water wash & dryer, NH4Cl flux + molten Zn bath (425-430 C), hot rollers, and 650 C annealing chamber.',
        'Draw the bottom Tinning line: Iron sheet passes through dil. H2SO4 pickling, ZnCl2 flux bath, molten Sn bath (240-250 C), and squeeze rollers submerged in Palm Oil.',
        'Annotate exact temperatures, fluxes (NH4Cl vs ZnCl2), and surface oxide/oil protection roles cleanly.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Industrial process lines for galvanizing and tinning">
  <defs>
    <marker id="q12d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="q12d1-arrc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">HOT DIPPING: COMPLETE INDUSTRIAL GALVANIZING &amp; TINNING PROCESS LINES</text>

  <!-- Step 1: Galvanizing Line (Top) -->
  <g data-step="1">
    <rect x="24" y="45" width="852" height="238" rx="10" fill="#f8fafc" stroke="#0284c7" stroke-width="2"/>
    <text x="450" y="68" text-anchor="middle" font-size="14" font-weight="800" fill="#0369a1">A. GALVANIZING LINE (ANODIC SACRIFICIAL ZINC COATING ON IRON/STEEL)</text>

    <!-- Tank 1: Pickling -->
    <rect x="48" y="135" width="135" height="92" fill="#fee2e2" stroke="#0f172a" stroke-width="2"/>
    <text x="115" y="180" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">1. Pickling Bath</text>
    <text x="115" y="198" text-anchor="middle" font-size="10.5" fill="#7f1d1d">Dil. H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" font-size="8">4</tspan></text>
    <text x="115" y="214" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">60&ndash;90 &deg;C (15&ndash;20 m)</text>

    <!-- Tank 2: Wash & Dry -->
    <rect x="215" y="135" width="135" height="92" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>
    <text x="282" y="176" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">2. Wash &amp; Dry</text>
    <text x="282" y="196" text-anchor="middle" font-size="10.5" fill="#0f172a">Water Rinse +</text>
    <text x="282" y="212" text-anchor="middle" font-size="10.5" fill="#0f172a">Hot Air Chamber</text>

    <!-- Tank 3: Molten Zn Bath -->
    <rect x="382" y="135" width="175" height="92" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <rect x="382" y="135" width="52" height="20" fill="#fef08a" stroke="#0f172a" stroke-width="1.5"/>
    <text x="408" y="149" text-anchor="middle" font-size="9.5" font-weight="800" fill="#713f12">NH<tspan dy="2" font-size="7">4</tspan><tspan dy="-2">Cl</tspan></text>
    <text x="475" y="180" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">3. Molten Zn Bath</text>
    <text x="475" y="200" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">425&ndash;430 &deg;C (MP 419 &deg;C)</text>

    <!-- Rollers + Annealing -->
    <circle cx="606" cy="145" r="14" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
    <circle cx="606" cy="179" r="14" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
    <text x="606" y="215" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">4. Hot Rollers</text>

    <rect x="665" y="135" width="145" height="92" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
    <text x="737" y="176" text-anchor="middle" font-size="11.5" font-weight="800" fill="#9a3412">5. Annealing</text>
    <text x="737" y="196" text-anchor="middle" font-size="10.5" fill="#7c2d12">650 &deg;C &amp; Slow Cool</text>
    <text x="737" y="212" text-anchor="middle" font-size="9.5" fill="#7c2d12">(Fe&ndash;Zn Alloy Bond)</text>

    <!-- Sheet Path -->
    <path d="M 38 112 L 115 112 L 115 162 L 200 112 L 282 112 L 282 162 L 368 112 L 408 112 L 475 162 L 560 162 L 642 162 L 855 162" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-dasharray="7 4" class="flow-anim" marker-end="url(#q12d1-arr)"/>
    <text x="450" y="256" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Uses: GI Roofing Sheets, Pipes, Wires, Bolts, Buckets &nbsp; | &nbsp; NOT for food (acids dissolve toxic Zn)</text>
  </g>

  <!-- Step 2: Tinning Line (Bottom) -->
  <g data-step="2">
    <rect x="24" y="300" width="852" height="238" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
    <text x="450" y="324" text-anchor="middle" font-size="14" font-weight="800" fill="#9a3412">B. TINNING LINE (CATHODIC BARRIER TIN COATING — SAFE FOR FOOD CANS)</text>

    <rect x="48" y="388" width="145" height="92" fill="#fee2e2" stroke="#0f172a" stroke-width="2"/>
    <text x="120" y="430" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">1. Pickling Bath</text>
    <text x="120" y="450" text-anchor="middle" font-size="10.5" fill="#7f1d1d">Dil. H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" font-size="8">4</tspan><tspan dy="-2"> (Removes Oxide)</tspan></text>

    <rect x="225" y="388" width="145" height="92" fill="#fef9c3" stroke="#0f172a" stroke-width="2"/>
    <text x="297" y="430" text-anchor="middle" font-size="11.5" font-weight="800" fill="#713f12">2. Flux Bath</text>
    <text x="297" y="450" text-anchor="middle" font-size="11" font-weight="800" fill="#854d0e">ZnCl<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> Flux Solution</tspan></text>

    <rect x="402" y="388" width="175" height="92" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
    <text x="489" y="430" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">3. Molten Sn Bath</text>
    <text x="489" y="450" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">240&ndash;250 &deg;C (MP 232 &deg;C)</text>

    <rect x="610" y="388" width="175" height="92" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <circle cx="678" cy="408" r="13" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
    <circle cx="678" cy="442" r="13" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
    <text x="722" y="430" font-size="11" font-weight="800" fill="#92400e">4. Palm Oil</text>
    <text x="722" y="446" font-size="10.5" font-weight="700" fill="#92400e">&amp; Rollers</text>
    <text x="697" y="472" text-anchor="middle" font-size="9.5" fill="#78350f">(Stops Sn oxidation)</text>

    <path d="M 38 366 L 120 366 L 120 412 L 210 366 L 297 366 L 297 412 L 385 366 L 489 425 L 642 425 L 855 425" fill="none" stroke="#c2410c" stroke-width="2.4" stroke-dasharray="7 4" class="flow-anim" marker-end="url(#q12d1-arrc)"/>
    <text x="450" y="512" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Uses: Food Cans, Cooking Utensils, Tinned Copper Wire (Easy Soldering) &nbsp; | &nbsp; Non-toxic Sn</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of galvanizing and tinning">
  <defs>
    <marker id="q12d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: GALVANIZING &amp; TINNING PROCESS LINES</text>
  <g data-step="1">
    <text x="450" y="75" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">1. GALVANIZING: Fe Sheet &rarr; Dil. H<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" font-size="9">4</tspan><tspan dy="-2"> (60-90&deg;C) &rarr; Wash/Dry &rarr; Molten Zn (425-430&deg;C + NH</tspan><tspan dy="2" font-size="9">4</tspan><tspan dy="-2">Cl) &rarr; Rollers &rarr; Anneal (650&deg;C)</tspan></text>
    <rect x="40" y="105" width="150" height="105" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="115" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">Pickling (H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" font-size="8">4</tspan><tspan dy="-2">)</tspan></text>
    <rect x="220" y="105" width="150" height="105" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="295" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">Wash &amp; Dry</text>
    <rect x="400" y="105" width="180" height="105" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="490" y="150" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">Molten Zn + NH<tspan dy="2" font-size="8">4</tspan><tspan dy="-2">Cl</tspan></text>
    <text x="490" y="175" text-anchor="middle" font-size="11" fill="#000000">(425&ndash;430 &deg;C)</text>
    <rect x="610" y="105" width="230" height="105" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="725" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">Hot Rollers &amp; Anneal 650&deg;C</text>
    <line x1="190" y1="158" x2="218" y2="158" stroke="#000000" stroke-width="2" marker-end="url(#q12d1s-arr)"/>
    <line x1="370" y1="158" x2="398" y2="158" stroke="#000000" stroke-width="2" marker-end="url(#q12d1s-arr)"/>
    <line x1="580" y1="158" x2="608" y2="158" stroke="#000000" stroke-width="2" marker-end="url(#q12d1s-arr)"/>
  </g>
  <g data-step="2">
    <text x="450" y="305" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">2. TINNING: Fe Sheet &rarr; Dil. H<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" font-size="9">4</tspan><tspan dy="-2"> &rarr; ZnCl</tspan><tspan dy="2" font-size="9">2</tspan><tspan dy="-2"> Flux &rarr; Molten Sn (240-250&deg;C) &rarr; Palm Oil Rollers</tspan></text>
    <rect x="40" y="335" width="160" height="105" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="120" y="390" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">Pickling (H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" font-size="8">4</tspan><tspan dy="-2">)</tspan></text>
    <rect x="235" y="335" width="160" height="105" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="315" y="390" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">ZnCl<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> Flux</tspan></text>
    <rect x="430" y="335" width="180" height="105" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="520" y="382" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">Molten Sn</text>
    <text x="520" y="405" text-anchor="middle" font-size="11" fill="#000000">(240&ndash;250 &deg;C)</text>
    <rect x="645" y="335" width="195" height="105" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="742" y="390" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">Palm Oil + Rollers</text>
    <line x1="200" y1="388" x2="233" y2="388" stroke="#000000" stroke-width="2" marker-end="url(#q12d1s-arr)"/>
    <line x1="395" y1="388" x2="428" y2="388" stroke="#000000" stroke-width="2" marker-end="url(#q12d1s-arr)"/>
    <line x1="610" y1="388" x2="643" y2="388" stroke="#000000" stroke-width="2" marker-end="url(#q12d1s-arr)"/>
  </g>
</svg>`
    },
    {
      title: 'Fig. 2.8: Behaviour When Scratched — Anodic Zn Protection vs. Cathodic Sn Pitting',
      caption: 'Draw how a scratch triggers galvanic electron flow: Zn sacrifices to protect exposed Fe, whereas exposed Fe becomes a small anode and pits rapidly under Sn.',
      drawSteps: [
        'Draw the left Steel plate coated with Zinc having a V-shaped scratch exposing Fe.',
        'Show electrons flowing from Zn (Anode) to Fe (Cathode), sacrificing Zn while Fe remains 100% rust-free.',
        'Draw the right Steel plate coated with Tin having a pinhole exposing Fe.',
        'Show electrons flowing from the tiny exposed Fe (Small Anode) into the vast Sn layer (Large Cathode), causing rapid deep pitting of Fe.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Scratched coating comparison for galvanizing vs tinning">
  <defs>
    <marker id="q12d2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
    <marker id="q12d2-arrc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">WHY ZINC PROTECTS EVEN IF SCRATCHED, WHILE TIN PITS RAPIDLY AT A PINHOLE</text>

  <!-- Left: Galvanized Scratch -->
  <g data-step="1">
    <rect x="28" y="55" width="415" height="465" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>
    <text x="235" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="#15803d">1. GALVANIZED STEEL (SCRATCHED)</text>
    <rect x="60" y="275" width="350" height="100" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2"/>
    <text x="235" y="340" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">IRON BASE = CATHODE (PROTECTED)</text>
    <!-- Zn layer with gap -->
    <rect x="60" y="235" width="145" height="40" fill="#86efac" stroke="#15803d" stroke-width="2"/>
    <rect x="265" y="235" width="145" height="40" fill="#86efac" stroke="#15803d" stroke-width="2"/>
    <text x="132" y="260" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">Zn (ANODE)</text>
    <text x="337" y="260" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">Zn (ANODE)</text>
  </g>
  <g data-step="2">
    <path d="M 135 235 L 135 165" stroke="#15803d" stroke-width="2.2" class="flow-anim" marker-end="url(#q12d2-arr)"/>
    <text x="135" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">Zn &rarr; Zn<tspan dy="-3" font-size="8">2+</tspan><tspan dy="3"> + 2e</tspan><tspan dy="-3" font-size="8">-</tspan></text>
    <path d="M 160 262 Q 210 296 235 282" fill="none" stroke="#15803d" stroke-width="2.6" class="flow-anim" marker-end="url(#q12d2-arr)"/>
    <path d="M 310 262 Q 260 296 235 282" fill="none" stroke="#15803d" stroke-width="2.6" class="flow-anim" marker-end="url(#q12d2-arr)"/>
    <text x="235" y="218" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">2e<tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> Protect Exposed Fe!</tspan></text>
    <rect x="52" y="395" width="366" height="105" rx="6" fill="#ffffff" stroke="#86efac" stroke-width="1.5"/>
    <text x="68" y="422" font-size="12" font-weight="800" fill="#14532d">Sacrificial Anodic Protection:</text>
    <text x="68" y="446" font-size="11.5" fill="#334155">&bull; Large Zn layer acts as <tspan font-weight="800">Anode</tspan>; exposed Fe = Cathode.</text>
    <text x="68" y="470" font-size="11.5" fill="#334155">&bull; Iron does NOT rust until almost all nearby Zn dissolves.</text>
  </g>

  <!-- Right: Tin Pinhole -->
  <g data-step="3">
    <rect x="462" y="55" width="415" height="465" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="669" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="#b91c1c">2. TINNED STEEL (PINHOLE / SCRATCH)</text>
    <path d="M 495 275 L 645 275 L 669 348 L 693 275 L 845 275 L 845 375 L 495 375 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2"/>
    <rect x="495" y="235" width="150" height="40" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
    <rect x="693" y="235" width="152" height="40" fill="#fde047" stroke="#854d0e" stroke-width="2"/>
    <text x="570" y="260" text-anchor="middle" font-size="12" font-weight="800" fill="#713f12">Sn (LARGE CATHODE)</text>
    <text x="769" y="260" text-anchor="middle" font-size="12" font-weight="800" fill="#713f12">Sn (LARGE CATHODE)</text>
  </g>
  <g data-step="4">
    <path d="M 669 295 L 669 175" stroke="#dc2626" stroke-width="2.4" class="flow-anim" marker-end="url(#q12d2-arrc)"/>
    <text x="669" y="158" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">Fe &rarr; Fe<tspan dy="-3" font-size="8">2+</tspan><tspan dy="3"> (RAPID PITTING!)</tspan></text>
    <path d="M 662 315 Q 600 302 570 278" fill="none" stroke="#dc2626" stroke-width="2.4" class="flow-anim" marker-end="url(#q12d2-arrc)"/>
    <path d="M 676 315 Q 738 302 768 278" fill="none" stroke="#dc2626" stroke-width="2.4" class="flow-anim" marker-end="url(#q12d2-arrc)"/>
    <text x="669" y="366" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">Tiny Exposed Fe = Small Anode</text>
    <rect x="486" y="395" width="366" height="105" rx="6" fill="#ffffff" stroke="#fca5a5" stroke-width="1.5"/>
    <text x="502" y="422" font-size="12" font-weight="800" fill="#b91c1c">Why Cathodic Coating Fails Badly:</text>
    <text x="502" y="446" font-size="11.5" fill="#334155">&bull; Sn is noble (Cathode); pinhole Fe becomes Small Anode.</text>
    <text x="502" y="470" font-size="11.5" fill="#334155">&bull; Huge current concentrates at pinhole &rarr; fast perforation!</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of scratched Zn vs Sn coatings">
  <defs>
    <marker id="q12d2s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: SCRATCHED Zn vs Sn COATING</text>
  <g data-step="1">
    <rect x="55" y="90" width="370" height="390" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="240" y="124" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">GALVANIZING (Zn = ANODIC)</text>
    <rect x="85" y="250" width="125" height="35" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <rect x="270" y="250" width="125" height="35" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <rect x="85" y="285" width="310" height="80" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <path d="M 155 270 L 235 288" stroke="#000000" stroke-width="2" marker-end="url(#q12d2s-arr)"/>
    <text x="240" y="335" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">Fe Protected (e<tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> from Zn)</tspan></text>
    <text x="240" y="425" text-anchor="middle" font-size="12" fill="#000000">Zn sacrifices itself; NO rust</text>
  </g>
  <g data-step="2">
    <rect x="475" y="90" width="370" height="390" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="660" y="124" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">TINNING (Sn = CATHODIC)</text>
    <rect x="505" y="250" width="135" height="35" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <rect x="680" y="250" width="135" height="35" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <path d="M 505 285 L 640 285 L 660 340 L 680 285 L 815 285 L 815 365 L 505 365 Z" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <path d="M 645 292 L 580 272" stroke="#000000" stroke-width="2" marker-end="url(#q12d2s-arr)"/>
    <text x="660" y="352" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">Fe Pits Fast (Small Anode)</text>
    <text x="660" y="425" text-anchor="middle" font-size="12" fill="#000000">e<tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> leaves exposed Fe &rarr; rapid pitting</tspan></text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Hot Dipping: Galvanizing & Tinning)',
      icon: '&#128221;',
      html: `<div class="block-def"><strong>Hot dipping:</strong> coating a low-melting metal (Zn 419 &deg;C, Sn 232 &deg;C, lead, aluminium) on iron or copper of higher melting point by dipping the base metal in the molten coating metal.</div>
      <p><strong>Galvanizing:</strong> coating iron or steel with thin zinc. (1) Pickling with dil. H<sub>2</sub>SO<sub>4</sub> at 60–90 &deg;C for 15–20 min removes scale, dust, impurities; (2) washing and drying; (3) molten zinc at 425–430 &deg;C, surface covered with NH<sub>4</sub>Cl flux to prevent oxidation of zinc; (4) pair of hot rollers removes excess and gives uniform thin film; (5) heated to 650 &deg;C and cooled slowly (annealing).</p>
      <p><strong>Uses:</strong> roofing sheets, wires, pipes, nails, bolts, screws, buckets, against atmospheric corrosion.</p>
      <p><strong>Tinning:</strong> coating iron or steel with thin tin. (1) Dil. H<sub>2</sub>SO<sub>4</sub> for 3–5 min removes oxide film; (2) zinc chloride flux bath helps tin adhere; (3) molten tin tank; (4) rollers immersed in palm oil, which protects hot tin from oxidation; rollers remove excess and give uniform thickness.</p>
      <p><strong>Uses:</strong> coating steel, copper and brass sheets for cans and containers for ghee and foodstuffs; tinned copper for cooking utensils and refrigeration equipment; tinned copper wire for easy soldering.</p>`
    },
    {
      heading: 'Additional points — Principle of Hot Dipping & Purpose of Each Process Step',
      icon: '&#128293;',
      html: `
        <div class="block-def">
          <strong>Definition &amp; Principle:</strong> <strong>Hot Dipping</strong> is a metallic surface coating technique in which a thoroughly cleaned article of a <strong>high-melting-point base metal</strong> (mild steel or wrought iron) is immersed in a molten bath of a <strong>low-melting-point coating metal</strong>—commonly <strong>Zinc (m.p. 419 &deg;C)</strong> or <strong>Tin (m.p. 232 &deg;C)</strong>—protected by a molten flux cover.
        </div>
        <p><strong>Essential Functional Role of Each Step:</strong> Hot-dip coatings only endure if every preparation step is executed accurately: (1) <strong>Degreasing &amp; Pickling (dil. H<sub>2</sub>SO<sub>4</sub>):</strong> Removes organic oil, grease, rust, and mill-scale oxides completely because molten Zn or Sn cannot wet an oxide-dirty steel surface; (2) <strong>Fluxing (NH<sub>4</sub>Cl or ZnCl<sub>2</sub>):</strong> Dissolves microscopic residual oxides instantly at entry and shields the molten bath surface from air oxidation; (3) <strong>Hot Rolling / Wiping:</strong> Squeezes off excess liquid metal for uniform, economical, pinhole-free coating thickness; and (4) <strong>Annealing (~650 &deg;C in galvanizing):</strong> Relieves rolling stresses and diffuses Zn into Fe to build an adherent intermetallic alloy bond.</p>
      `
    },
    {
      heading: 'Additional points — Galvanizing vs. Tinning — Process Steps, Principle & Uses (Fig. 2.7 & 2.8)',
      icon: '&#9881;',
      html: `
        <p><strong>1. Galvanizing (Anodic Sacrificial Coating with Zinc):</strong> Clean iron or steel sheets, pipes, or hardware undergo five continuous steps (Fig. 2.7A): first they are degreased with organic solvent, then <strong>pickled in dilute H<sub>2</sub>SO<sub>4</sub> at 60–90 &deg;C for 15–20 minutes</strong> to dissolve mill scale, washed thoroughly and hot-air dried, and immersed into a <strong>molten Zinc bath held at 425–430 &deg;C</strong> beneath a floating <strong>ammonium chloride (NH<sub>4</sub>Cl) flux</strong>. Emerging sheets pass through pairs of heated rollers to spread an even coating and are finally <strong>annealed at ~650 &deg;C</strong> and cooled slowly. <strong>Principle &amp; Uses:</strong> Because Zinc is <strong>anodic (more active)</strong> to iron in the galvanic series, it affords cheap, long-lasting outdoor <strong>sacrificial protection</strong>: even if scratched, surrounding Zn corrodes preferentially while exposed steel stays completely protected (Fig. 2.8). Widely used for roofing sheets, fencing wires, GI water pipes, bolts, nuts, and buckets. However, it is <strong>unsuitable for food containers</strong> because weak food acids dissolve zinc into toxic soluble salts.</p>
        <p><strong>2. Tinning (Cathodic Barrier Coating with Tin):</strong> Mild steel sheets are first <strong>pickled in dilute H<sub>2</sub>SO<sub>4</sub></strong>, passed directly through a <strong>zinc chloride (ZnCl<sub>2</sub>) flux tank</strong>, dipped into a vat of <strong>molten Tin maintained at 240–250 &deg;C</strong>, and drawn upward through squeeze rollers submerged inside a warm <strong>palm oil bath</strong> (Fig. 2.7B). The palm oil layer strictly prevents oxidation of freshly solidifying hot tin while leveling out surface brightness. <strong>Principle &amp; Uses:</strong> Tin is chemically non-toxic and <strong>cathodic (more noble)</strong> to iron, guarding steel purely as a continuous physical shield. Widely used for <strong>food tins, milk/ghee cans, kitchen utensils, and tinned copper electrical wires</strong> for effortless soldering.</p>
        <p><strong>Why Cathodic Coatings Fail Badly at a Pinhole:</strong> As long as the tin layer remains 100% unbroken, iron is shielded. However, at a tiny pinhole or scratch exposing bare iron in moisture, the <strong>minute iron spot acts as a tiny anode</strong> connected to the enormous tin coat acting as a <strong>vast cathode</strong>. Consequently, intense electrochemical corrosion current concentrates onto that single iron spot, accelerating deep localized pitting far faster than uncoated steel (Fig. 2.8).</p>
      `
    },
    {
      heading: 'Additional points — Comparison Table & Conclusion',
      icon: '&#9878;',
      html: `
        <div class="table-wrap">
          <table>
            <tr><th>Feature</th><th>Galvanizing</th><th>Tinning</th></tr>
            <tr><td><strong>Coating Metal &amp; M.P.</strong></td><td>Zinc (Zn, m.p. 419 &deg;C)</td><td>Tin (Sn, m.p. 232 &deg;C)</td></tr>
            <tr><td><strong>Electrochemical Nature</strong></td><td><strong>Anodic, sacrificial protection</strong></td><td><strong>Cathodic, barrier shield only</strong></td></tr>
            <tr><td><strong>Molten Bath Temperature</strong></td><td><strong>425–430 &deg;C</strong></td><td><strong>240–250 &deg;C</strong></td></tr>
            <tr><td><strong>Flux &amp; Rollers</strong></td><td><strong>NH<sub>4</sub>Cl</strong> flux + hot rollers + 650 &deg;C anneal</td><td><strong>ZnCl<sub>2</sub></strong> flux + rollers in <strong>Palm Oil</strong></td></tr>
            <tr><td><strong>Behaviour When Scratched</strong></td><td><strong>Iron remains protected</strong> (Zn sacrifices first)</td><td><strong>Iron pits rapidly</strong> (small Fe anode + huge Sn cathode)</td></tr>
            <tr><td><strong>Food Container Suitability</strong></td><td><strong>Unsuitable</strong> (forms toxic Zn salts in food acids)</td><td><strong>Ideal &amp; Safe</strong> (non-toxic to food)</td></tr>
          </table>
        </div>
        <p><strong>Conclusion:</strong> Galvanizing excels for low-cost outdoor structural protection where mechanical scratches occur frequently, while pinhole-free tinning is mandatory for non-toxic food packaging and clean electronic wire soldering.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Hot dipping (low MP on high MP)', 'Galvanizing (Zn 425-430 C, NH4Cl, anneal 650 C)', 'Anodic sacrificial', 'Tinning (Sn 240-250 C, ZnCl2 + palm oil)', 'Cathodic barrier', 'Pinhole rapid pitting'],
    equations: 'Galvanized scratch: Zn &rarr; Zn²⁺ + 2e⁻ (Fe protected) | Tin pinhole: Fe &rarr; Fe²⁺ + 2e⁻ (Small anode pits rapidly)',
    bullets: [
      'Pickling (dil. H₂SO₄) removes scale; Flux prevents oxidation; Rollers control thickness; Palm oil stops Sn oxidation.',
      'Galvanizing = Zn, Anodic, NH₄Cl, 425–430 °C, outdoor steel, NOT for food.',
      'Tinning = Sn, Cathodic, ZnCl₂ + Palm oil, 240–250 °C, food cans; fails badly at a pinhole.'
    ]
  },
  memory: {
    mnemonic: 'Galva: P-W-Z-R-A / Tin: P-F-T-O',
    expansion: [
      'Pickle 60–90 °C / 15–20 min, Wash–dry, Zinc 425–430 °C + NH₄Cl, Rollers, Anneal 650 °C',
      'Tinning: Pickle 3–5 min, Flux ZnCl₂, Tin, Oil rollers',
      'Uses: roofing/pipes (Zn) vs food cans/utensils/soldering (Sn)'
    ],
    story: 'Think of Zinc as a brave bodyguard standing in front of Iron (takes the hit when scratched), whereas Tin is only a shiny raincoat—the moment a pinhole rips open, Iron inside corrodes furiously.',
    flow: 'Degrease &rarr; Pickle (dil. H₂SO₄) &rarr; Flux &rarr; Molten Bath &rarr; Rollers / Palm Oil &rarr; Anneal',
    revise30s: [
      'Recall exact bath temperatures: Zn = 425–430 °C (MP 419 °C), Sn = 240–250 °C (MP 232 °C).',
      'Explain palm oil role in tinning: prevents oxidation of hot Sn and gives smooth finish.',
      'Draw electron flow direction clearly in scratched Zn vs Sn coatings.'
    ]
  },
  flashcards: [
    { front: 'Compare the fluxes and bath temperatures of Galvanizing vs Tinning.', back: 'Galvanizing: NH₄Cl flux at 425–430 °C (anneal 650 °C). Tinning: ZnCl₂ flux at 240–250 °C (rollers in palm oil).' },
    { front: 'Why is palm oil used over the tinning exit rollers?', back: 'Palm oil shields the freshly coated hot tin surface from atmospheric oxidation and spreads an even thickness.' },
    { front: 'Why are galvanized utensils/cans never used for storing acidic food?', back: 'Food acids dissolve zinc into toxic soluble zinc salts, whereas tin is non-toxic and safe for food.' },
    { front: 'Why does a pinhole in a tin coating cause faster rusting than bare steel?', back: 'The pinhole creates a tiny iron anode coupled with the vast tin cathode, concentrating intense current density into rapid pitting.' }
  ],
  quiz: [
    {
      q: 'Which statement accurately describes scratched galvanized steel vs scratched tinned steel?',
      options: ['Zinc pits iron fast; tin protects iron sacrificially', 'Zinc sacrifices itself and protects iron; iron pits rapidly under scratched tin', 'Both act cathodically', 'Both dissolve instantly in dry air'],
      answer: 1,
      explain: 'Zn is anodic to Fe (sacrificial protection), whereas Sn is cathodic to Fe (causes rapid pinhole pitting if broken).'
    },
    {
      q: 'What is the main role of dilute H2SO4 pickling before dipping steel into molten Zn or Sn?',
      options: ['To cool the steel sheet', 'To remove surface oxide mill scale so molten metal can wet bare iron', 'To replace palm oil', 'To make steel stainless'],
      answer: 1,
      explain: 'Clean oxide-free bare iron is essential for strong metallurgical wetting and adhesion.'
    },
    {
      q: 'In the tinning process, which flux and bath temperature are used?',
      options: ['NH4Cl at 425-430 C', 'ZnCl2 at 240-250 C', 'NaOH at 650 C', 'K2SO4 at 925 C'],
      answer: 1,
      explain: 'Tinning passes pickled steel through ZnCl₂ flux into molten tin at 240–250 °C (just above tin MP 232 °C).'
    }
  ],
  selfTest: [
    { q: 'What is hot dipping, and why must pickling and fluxing precede the molten bath?', a: 'Dipping high-MP steel into low-MP molten Zn/Sn; pickling strips iron oxide scale so molten metal wets iron, and flux removes residual oxides and stops re-oxidation.' },
    { q: 'List all steps and temperatures of the Galvanizing process.', a: 'Degrease -> pickle dil. H₂SO₄ (60–90 °C, 15–20 min) -> wash/dry -> molten Zn (425–430 °C) under NH₄Cl flux -> hot rollers -> anneal (~650 °C) -> cool slowly.' },
    { q: 'List all steps and temperatures of the Tinning process, including the role of palm oil.', a: 'Pickle dil. H₂SO₄ -> ZnCl₂ flux -> molten Sn (240–250 °C) -> rollers in palm oil (prevents tin oxidation & evens thickness).' },
    { q: 'Explain electrochemically why a pinhole in a tin coating fails faster than a scratch on galvanized iron.', a: 'Sn is cathodic to Fe, making pinhole iron a tiny anode with a vast cathode (severe pitting); Zn is anodic to Fe and sacrifices to protect exposed Fe.' },
    { q: 'Give three industrial uses each for galvanized iron and tinned steel.', a: 'Galvanizing: roofing sheets, pipes, wires/bolts/buckets. Tinning: food cans, cooking utensils, copper wire for soldering.' }
  ],
  commonMistakes: [
    'Swapping fluxes and temperatures: NH₄Cl + 425–430 °C belongs to Galvanizing; ZnCl₂ + 240–250 °C + Palm Oil belongs to Tinning.',
    'Reversing electron arrows at a scratched Sn pinhole: electrons flow FROM exposed Fe TO Sn.',
    'Recommending galvanized drums for acidic food storage.'
  ]
});
