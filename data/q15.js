window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 15,
  unit: 'Unit 2',
  code: 'U2-Q15',
  marks: 6,
  title: 'Refractories (Classification, PCE, RUL, Spalling & Requisites)',
  keywords: 'refractories acidic basic neutral silica fireclay magnesite dolomite graphite SiC chromite seger cone PCE RUL 1.75 kg/cm2 thermal spalling porosity',
  diagrams: [
    {
      title: 'Fig. 2.11: Seger Cone (PCE) Refractoriness Test (Before & After) & Thermal Spalling Crack',
      caption: 'Draw left/right Seger cones on a refractory base heated at 10 C/min (Test cone tip touching base alongside matching Standard cone) plus thermal spalling.',
      drawSteps: [
        'Draw Left panel showing upright pyramidal Standard Cones (#30, #32, #34) flanking the Test Refractory Cone BEFORE heating.',
        'Draw Middle panel AFTER heating at 10 C/min: Cone #30 collapsed, Test Cone bends so its tip touches base together with Standard #32 (PCE = 32), while #34 stands upright.',
        'Draw Right panel showing Thermal Spalling: sudden temperature gradient or slag penetration causing peeling/fracture cracks in brick.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Seger cone PCE test before and after and thermal spalling">
  <defs>
    <marker id="q15d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
    </marker>
    <pattern id="q15d1-base" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="12" stroke="#64748b" stroke-width="1.5"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">REFRACTORINESS BY SEGER CONE (PCE) TEST &amp; THERMAL SPALLING MECHANISM</text>

  <!-- Step 1: Before Heating -->
  <g data-step="1">
    <rect x="24" y="50" width="275" height="390" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <text x="161" y="76" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">1. BEFORE HEATING</text>
    <text x="161" y="96" text-anchor="middle" font-size="11" fill="#475569">All pyramidal cones upright on plaque</text>

    <rect x="44" y="340" width="235" height="34" fill="url(#q15d1-base)" stroke="#0f172a" stroke-width="2"/>
    <!-- Upright Cones -->
    <polygon points="75,340 88,185 101,340" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <text x="88" y="394" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Std 30</text>
    <polygon points="128,340 142,180 156,340" fill="#f97316" stroke="#7c2d12" stroke-width="2"/>
    <text x="142" y="394" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">Test</text>
    <polygon points="182,340 195,185 208,340" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <text x="195" y="394" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Std 32</text>
    <polygon points="234,340 247,185 260,340" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <text x="247" y="394" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Std 34</text>
  </g>

  <!-- Step 2: After Heating at 10 C/min -->
  <g data-step="2">
    <rect x="312" y="50" width="315" height="390" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
    <text x="469" y="76" text-anchor="middle" font-size="13.5" font-weight="800" fill="#9a3412">2. AFTER HEATING (~10 &deg;C/min)</text>
    <text x="469" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">PCE = Standard Cone Matching Test Bend</text>

    <rect x="332" y="340" width="275" height="34" fill="url(#q15d1-base)" stroke="#0f172a" stroke-width="2"/>
    <!-- Std 30 collapsed -->
    <path d="M 355 340 Q 372 305 398 340 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <text x="372" y="394" text-anchor="middle" font-size="10.5" font-weight="800" fill="#475569">30 (Melted)</text>
    <!-- Test Cone touching base at 4 o'clock -->
    <path d="M 420 340 Q 438 220 468 340 L 444 340 Q 434 268 430 340 Z" fill="#f97316" stroke="#7c2d12" stroke-width="2"/>
    <circle cx="468" cy="338" r="4" fill="#dc2626"/>
    <text x="444" y="394" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c2410c">Test Tip</text>
    <!-- Std 32 also touching base -->
    <path d="M 488 340 Q 505 220 536 340 L 512 340 Q 502 268 498 340 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <circle cx="536" cy="338" r="4" fill="#dc2626"/>
    <text x="510" y="394" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Std 32 (PCE)</text>
    <!-- Std 34 still upright -->
    <polygon points="562,340 574,195 586,340" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <text x="574" y="394" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Std 34 (Standing)</text>

    <rect x="336" y="408" width="268" height="24" rx="4" fill="#ffffff" stroke="#c2410c"/>
    <text x="470" y="424" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">Here Test Cone bends with #32 &rarr; PCE = 32</text>
  </g>

  <!-- Step 3: Thermal Spalling -->
  <g data-step="3">
    <rect x="640" y="50" width="236" height="390" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="758" y="76" text-anchor="middle" font-size="13.5" font-weight="800" fill="#b91c1c">3. THERMAL SPALLING</text>
    <text x="758" y="96" text-anchor="middle" font-size="11" fill="#7f1d1d">Cracking &amp; flaking due to shock</text>

    <!-- Brick with spalling crack -->
    <rect x="680" y="160" width="140" height="190" fill="#fed7aa" stroke="#0f172a" stroke-width="2.2"/>
    <path d="M 680 185 L 725 225 L 705 275 L 720 320 L 680 342" fill="#fee2e2" stroke="#dc2626" stroke-width="2.5"/>
    <polygon points="656,225 680,195 680,295 654,265" fill="#fdba74" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="768" y="255" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Cooler</text>
    <text x="768" y="272" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Core</text>
    <path d="M 650 155 Q 666 138 658 120" fill="none" stroke="#dc2626" stroke-width="2.2" marker-end="url(#q15d1-arr)"/>
    <text x="758" y="132" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">Sudden &Delta;T / Slag Shock</text>
    <text x="758" y="380" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">Uneven expansion flakes face off</text>
    <text x="758" y="402" text-anchor="middle" font-size="10" fill="#334155">Prevent: low expansion +</text>
    <text x="758" y="418" text-anchor="middle" font-size="10" fill="#334155">gradual heating/cooling.</text>
  </g>

  <g class="svg-labels">
    <g class="svg-label-item">
      <line x1="142" y1="245" x2="142" y2="480" stroke="#c2410c" stroke-width="1.3"/>
      <rect class="label-bg" x="30" y="476" width="245" height="34" rx="4" fill="#ffffff" stroke="#c2410c"/>
      <text x="152" y="497" text-anchor="middle" font-size="11" font-weight="700" fill="#9a3412">Refractory Plaque Base (Supports Cones)</text>
    </g>
    <g class="svg-label-item">
      <line x1="502" y1="338" x2="502" y2="480" stroke="#0f172a" stroke-width="1.3"/>
      <rect class="label-bg" x="308" y="476" width="320" height="34" rx="4" fill="#ffffff" stroke="#0f172a"/>
      <text x="468" y="497" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Test Tip Touches Plaque Simultaneously with Std Cone</text>
    </g>
    <g class="svg-label-item">
      <line x1="705" y1="275" x2="758" y2="480" stroke="#dc2626" stroke-width="1.3"/>
      <rect class="label-bg" x="650" y="476" width="224" height="34" rx="4" fill="#ffffff" stroke="#dc2626"/>
      <text x="762" y="497" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Peeling Crack from Thermal Stress</text>
    </g>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of Seger cone PCE test and spalling">
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: SEGER CONE (PCE) TEST &amp; SPALLING</text>
  <g data-step="1">
    <rect x="45" y="85" width="250" height="360" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="170" y="118" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">BEFORE HEATING</text>
    <rect x="70" y="340" width="200" height="24" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <polygon points="88,340 100,200 112,340" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <polygon points="150,340 162,200 174,340" fill="#cbd5e1" stroke="#000000" stroke-width="2"/>
    <polygon points="212,340 224,200 236,340" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="170" y="405" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Std 30 | Test | Std 32</text>
  </g>
  <g data-step="2">
    <rect x="320" y="85" width="275" height="360" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="457" y="118" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">AFTER (10 &deg;C/min)</text>
    <rect x="345" y="340" width="225" height="24" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <path d="M 365 340 Q 380 315 395 340 Z" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <path d="M 418 340 Q 436 230 462 340" fill="none" stroke="#000000" stroke-width="2.5"/>
    <path d="M 480 340 Q 498 230 524 340" fill="none" stroke="#000000" stroke-width="2"/>
    <text x="457" y="405" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Test Tip &amp; Std 32 Touch Base</text>
  </g>
  <g data-step="3">
    <rect x="620" y="85" width="235" height="360" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="737" y="118" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">THERMAL SPALLING</text>
    <rect x="670" y="180" width="135" height="160" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <path d="M 670 205 L 705 245 L 690 290 L 710 325" fill="none" stroke="#000000" stroke-width="2.5"/>
    <text x="737" y="405" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Crack &amp; Peeling Flake</text>
  </g>
</svg>`
    },
    {
      title: 'Fig. 2.12: Refractoriness Under Load (RUL) Apparatus (1.75 kg/cm²) & Chemical Classes',
      caption: 'Draw the RUL cylindrical specimen under constant 1.75 kg/cm² lever load inside a carbon-resistance furnace heated at 10 C/min until 10% collapse.',
      drawSteps: [
        'Draw the vertical Furnace Shell heated around the cylindrical refractory Test Specimen sitting on a carbon thrust column.',
        'Draw the top loading plunger connected to the Lever Arm with Constant Load Weight (1.75 kg/cm²) and Expansion/Collapse Scale.',
        'Show the Temperature/Deformation curve recording 10% deformation temperature (RUL) and right summary panel of Acidic/Basic/Neutral classes.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="RUL apparatus and refractory chemical classification">
  <defs>
    <marker id="q15d2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="q15d2-arrc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">REFRACTORINESS UNDER LOAD (RUL) APPARATUS &amp; REFRACTORY CLASSES</text>

  <!-- Step 1 & 2: RUL Testing Machine -->
  <g data-step="1">
    <rect x="28" y="55" width="495" height="475" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <text x="275" y="82" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">1. RUL APPARATUS (CONSTANT 1.75 kg/cm<tspan dy="-4" font-size="10">2</tspan><tspan dy="4"> LOAD @ 10 &deg;C/min)</tspan></text>

    <!-- Furnace Body -->
    <rect x="135" y="220" width="210" height="190" fill="#ffedd5" stroke="#c2410c" stroke-width="2.5"/>
    <text x="160" y="242" font-size="10.5" font-weight="800" fill="#9a3412">Furnace</text>
    <!-- Carbon Thrust Column -->
    <rect x="210" y="340" width="60" height="70" fill="#475569" stroke="#0f172a" stroke-width="2"/>
    <!-- Test Specimen -->
    <rect x="215" y="275" width="50" height="65" fill="#fdba74" stroke="#7c2d12" stroke-width="2.2"/>
    <text x="240" y="311" text-anchor="middle" font-size="10" font-weight="800" fill="#431407">Specimen</text>
    <!-- Top Plunger -->
    <rect x="225" y="145" width="30" height="130" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/>
    <!-- Optical Pyrometer / Thermocouple -->
    <line x1="345" y1="308" x2="405" y2="308" stroke="#dc2626" stroke-width="2.2" marker-start="url(#q15d2-arrc)"/>
    <text x="410" y="302" font-size="11" font-weight="800" fill="#b91c1c">Thermocouple</text>
    <text x="410" y="318" font-size="10" fill="#7f1d1d">(Measures T)</text>
  </g>

  <g data-step="2">
    <!-- Lever Arm & Weight -->
    <line x1="85" y1="145" x2="395" y2="145" stroke="#0f172a" stroke-width="4.5"/>
    <circle cx="85" cy="145" r="7" fill="#0f172a"/>
    <rect x="355" y="152" width="44" height="38" fill="#1e293b" stroke="#0f172a"/>
    <text x="377" y="175" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">LOAD</text>
    <text x="395" y="132" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">1.75 kg/cm<tspan dy="-3" font-size="8">2</tspan></text>
    <!-- Scale Drum -->
    <rect x="425" y="110" width="80" height="90" rx="5" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
    <text x="465" y="132" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Collapse</text>
    <text x="465" y="150" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Plotter</text>
    <path d="M 436 164 L 468 164 Q 485 166 492 192" fill="none" stroke="#dc2626" stroke-width="2"/>
    <text x="465" y="458" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">RUL = Temp at 10% Deformation (Load softens brick below PCE!)</text>
    <line x1="275" y1="470" x2="275" y2="470" stroke="#0f172a"/>
  </g>

  <!-- Step 3: Classification Summary -->
  <g data-step="3">
    <rect x="542" y="55" width="334" height="475" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
    <text x="709" y="82" text-anchor="middle" font-size="14" font-weight="800" fill="#9a3412">2. THREE CHEMICAL CLASSES</text>

    <rect x="562" y="106" width="294" height="122" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="1.8"/>
    <text x="576" y="130" font-size="12.5" font-weight="800" fill="#0369a1">A. ACIDIC REFRACTORIES</text>
    <text x="576" y="154" font-size="11.5" font-weight="700" fill="#0f172a">Ex: Silica, Quartz, Fireclay</text>
    <text x="576" y="176" font-size="11" fill="#15803d">&check; Resists acidic slag (SiO<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> rich)</tspan></text>
    <text x="576" y="198" font-size="11" fill="#b91c1c">&cross; Attacked by basic CaO/MgO slag</text>

    <rect x="562" y="244" width="294" height="122" rx="6" fill="#ffffff" stroke="#c2410c" stroke-width="1.8"/>
    <text x="576" y="268" font-size="12.5" font-weight="800" fill="#9a3412">B. BASIC REFRACTORIES</text>
    <text x="576" y="292" font-size="11.5" font-weight="700" fill="#0f172a">Ex: Magnesite (MgO), Dolomite</text>
    <text x="576" y="314" font-size="11" fill="#15803d">&check; Resists basic CaO/FeO slag</text>
    <text x="576" y="336" font-size="11" fill="#b91c1c">&cross; Attacked by acidic SiO<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> slag</tspan></text>

    <rect x="562" y="382" width="294" height="126" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="1.8"/>
    <text x="576" y="406" font-size="12.5" font-weight="800" fill="#15803d">C. NEUTRAL REFRACTORIES</text>
    <text x="576" y="430" font-size="11.5" font-weight="700" fill="#0f172a">Ex: Graphite, SiC, Chromite</text>
    <text x="576" y="452" font-size="11" fill="#15803d">&check; Inert to BOTH acidic &amp; basic slag</text>
    <text x="576" y="474" font-size="11" fill="#334155">&bull; Graphite crucibles / electrodes</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of RUL apparatus">
  <defs>
    <marker id="q15d2s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: RUL APPARATUS (1.75 kg/cm<tspan dy="-4" font-size="10">2</tspan><tspan dy="4">)</tspan></text>
  <g data-step="1">
    <rect x="130" y="210" width="230" height="200" fill="#ffffff" stroke="#000000" stroke-width="2.5"/>
    <rect x="215" y="275" width="60" height="70" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <text x="245" y="314" text-anchor="middle" font-size="11" font-weight="800" fill="#000000">Brick</text>
    <rect x="220" y="345" width="50" height="65" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="230" y="135" width="30" height="140" fill="#ffffff" stroke="#000000" stroke-width="2"/>
  </g>
  <g data-step="2">
    <line x1="90" y1="135" x2="400" y2="135" stroke="#000000" stroke-width="4"/>
    <rect x="355" y="140" width="45" height="35" fill="#000000"/>
    <text x="377" y="122" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">Load = 1.75 kg/cm<tspan dy="-3" font-size="8">2</tspan></text>
    <line x1="360" y1="305" x2="440" y2="305" stroke="#000000" stroke-width="2" marker-start="url(#q15d2s-arr)"/>
    <text x="450" y="310" font-size="12" font-weight="700" fill="#000000">Thermocouple (10 &deg;C/min)</text>
    <text x="245" y="455" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">RUL = Temp at 10% Collapse</text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Refractories)',
      icon: '&#128221;',
      html: `<div class="block-def"><strong>Definition:</strong> inorganic materials that withstand very high temperature without softening, melting or deforming. Their essential function is to serve as structural material and keep mechanical function at high temperature in service. Used for furnaces, kilns, ladles, crucibles; in cement, oil refining, power generation, glass and ceramics.</div>
      <p><strong>Requisites:</strong> good physical, chemical and mechanical properties unchanged at high temperature; chemically stable in service; no reaction with corrosive acidic or basic slags and hot gases; good thermal strength; resistance to abrasion by dusty gases and erosion by molten metal; low permeability; able to bear the charge load at working temperature.</p>
      <p><strong>Classification:</strong> acid (not attacked by acid slags: silica, fire clay); basic (not attacked by basic or neutral media: magnesite, dolomite); neutral (not attacked by slightly acidic or neutral media: carbon, graphite, chromite). Shapes: bricks, crucibles, tubes, granules, castables, cements.</p>
      <h4>Properties (10)</h4>
      <ol>
        <li><strong>Chemical:</strong> silica brick must not contact alkaline products; magnesite brick must not contact acidic products; reaction may occur with furnace gases, slags, fuel ash, steel, glass.</li>
        <li><strong>Refractoriness:</strong> ability to withstand high temperature without softening or deformation; measured by PCE (pyrometric cone equivalent) test.</li>
        <li><strong>Porosity:</strong> pore volume / bulk volume; higher porosity lets gases and fluxes penetrate; lower porosity gives higher strength, heat capacity and conductivity.</li>
        <li><strong>Thermal spalling:</strong> breaking, cracking, flaking or peeling at high temperature, e.g. by molten slag penetrating pores.</li>
        <li><strong>Strength:</strong> must bear varying load of the charge.</li>
        <li><strong>Thermal conductivity:</strong> decides heat flow through furnace wall.</li>
        <li><strong>Heat capacity:</strong> depends on conductivity, specific heat, specific gravity. Light bricks have low heat capacity, suit intermittent furnaces; dense fire clay bricks suit coke ovens and blast-furnace stoves.</li>
        <li><strong>Resistance to temperature change:</strong> needed against thermal shock; such bricks may be susceptible to corrosion and abrasion and have low crushing strength.</li>
        <li><strong>Electrical conductivity:</strong> poor conductors except graphite; electric furnace linings need heat and electrical resistance.</li>
        <li><strong>Bulk density:</strong> high value improves strength, volume stability, heat capacity and spalling resistance.</li>
      </ol>
      <p><strong>Raw materials:</strong> (1) minerals: fire clay, bauxite, kyanite, sillimanite, magnesite, dolomite, graphite, chromite, zircon, mica, silicon carbide, quartzite; (2) fuel: commonly non-caking steam coal of selected grade; (3) binder: organic (starch, sawdust, shellac, gum, dextrin, cellulose) or inorganic (sodium silicate, calcined gypsum, plastic clay, bentonite).</p>`
    },
    {
      heading: 'Additional points — Definition & Chemical Classification of Refractories (Fig. 2.12)',
      icon: '&#128293;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> <strong>Refractories</strong> are inorganic, non-metallic high-temperature materials capable of withstanding extreme heat (generally <strong>above 1500 &deg;C</strong>) without softening, melting, spalling, or deforming appreciably under mechanical load, employed primarily to construct linings of metallurgical furnaces, rotary kilns, glass tanks, and steam boilers.
        </div>
        <div class="table-wrap">
          <table>
            <tr><th>Chemical Class</th><th>Raw Materials &amp; Brick Examples</th><th>Slag Resistance &amp; Chemical Behaviour</th></tr>
            <tr><td><strong>1. Acidic</strong></td><td><strong>Silica</strong> (SiO<sub>2</sub>), <strong>Quartz</strong>, <strong>Fireclay</strong> (Al<sub>2</sub>O<sub>3</sub>&middot;2SiO<sub>2</sub>&middot;2H<sub>2</sub>O)</td><td>Resists <strong>acidic silica-rich slags</strong> completely; corroded rapidly by basic lime/iron-oxide slags.</td></tr>
            <tr><td><strong>2. Basic</strong></td><td><strong>Magnesite</strong> (calcined MgCO<sub>3</sub> &rarr; MgO), <strong>Dolomite</strong> (CaCO<sub>3</sub>&middot;MgCO<sub>3</sub>)</td><td>Resists <strong>basic slags</strong> (CaO, MgO, FeO); attacked by acidic silica slags.</td></tr>
            <tr><td><strong>3. Neutral</strong></td><td><strong>Graphite (C)</strong>, <strong>Carborundum (SiC)</strong>, <strong>Chromite</strong> (FeO&middot;Cr<sub>2</sub>O<sub>3</sub>)</td><td>Chemically inert toward <strong>both acidic and basic slags</strong>, ideal as buffer bricks.</td></tr>
          </table>
        </div>
        <p><strong>Why Chemical Match Matters:</strong> Selecting an acidic silica brick to hold a basic molten slag sets off an acid&ndash;base fluxing reaction that generates low-melting fluid silicates, washing away the expensive furnace wall rapidly and risking molten-metal breakout.</p>
      `
    },
    {
      heading: 'Additional points — Essential Properties: PCE (Seger Cone), RUL, Spalling & Porosity (Fig. 2.11 & 2.12)',
      icon: '&#9881;',
      html: `
        <ol>
          <li><strong>Refractoriness (Seger Cone / Pyrometric Cone Equivalent — PCE):</strong> Refractoriness measures a brick's ability to endure rising heat without softening under zero load. Moulded triangular test cones are mounted on a refractory plaque alongside numbered standard <strong>Seger Cones</strong> and heated in a test furnace at <strong>~10 &deg;C/min</strong>. As viscosity drops, cones bend sideways; the <strong>PCE value</strong> equals the number of the standard Seger cone whose apex tip bends down to touch the base plaque at the exact same instant as the test cone (Fig. 2.11).</li>
          <li><strong>Refractoriness Under Load (RUL):</strong> Refractory bricks in actual furnace arches and walls bear heavy structural weights and therefore collapse well below their unloaded cone softening temperature. In the RUL apparatus (Fig. 2.12), a cylindrical specimen is heated at <strong>10 &deg;C/min under a constant compressive load of 1.75 kg/cm<sup>2</sup></strong> until the height shows <strong>10% deformation/collapse</strong>; that critical temperature is reported as RUL.</li>
          <li><strong>Thermal Spalling:</strong> Sudden breaking, cracking, or flaking of exposed brick faces caused by <strong>rapid thermal shock (steep heating/cooling gradients), uneven thermal expansion across hot/cold zones, or molten slag penetration</strong> followed by volume expansion. Spalling is minimized using low-expansion raw materials, balanced brick porosity, avoiding sharp corners, and firing/cooling furnaces gradually.</li>
          <li><strong>Porosity &amp; Other Properties:</strong> Open pores trap still air, so <strong>higher porosity increases thermal insulation</strong>; however, <strong>lower porosity</strong> gives superior cold crushing strength, minimizes abrasion wear, and blocks molten slag penetration. Good refractories also maintain high <strong>dimensional stability</strong> (no permanent shrinkage or after-expansion), high chemical inertness, and uniform thermal conductivity matching design needs.</li>
        </ol>
      `
    },
    {
      heading: 'Additional points — Manufacture, Failure Causes, Requisites & Industrial Applications',
      icon: '&#9878;',
      html: `
        <p><strong>Brief Five-Step Manufacture:</strong> Raw refractory ore is converted into finished bricks through: (1) <strong>crushing and grinding</strong> to graded particle sizes for dense packing, (2) <strong>mixing</strong> intimately with water and refractory binder/clay, (3) <strong>moulding</strong> under high mechanical/hydraulic press pressure, (4) <strong>controlled slow drying</strong> to prevent steam cracking, and (5) <strong>kiln firing</strong> at elevated temperature to form strong ceramic bonds.</p>
        <p><strong>Five Principal Causes of Refractory Failure:</strong> (1) Choosing the <strong>wrong chemical class</strong> (acid brick under basic slag); (2) operating above safe service temperature; (3) excessive superimposed roof/arch weight exceeding RUL; (4) severe thermal spalling shock from rapid door opening/quenching; and (5) mechanical impact or abrasion from solid furnace charge.</p>
        <div class="block-adv">
          <strong>Six Requisites of an Ideal Refractory:</strong> (1) Completely infusible at furnace operating temperature; (2) High RUL under structural load; (3) Chemically inert to corrosive slags, fluxes, and flue gases; (4) Low thermal spalling tendency; (5) High abrasion and crushing strength; (6) Excellent dimensional stability across heat cycles.
        </div>
        <p><strong>Industrial Applications:</strong> <strong>Silica bricks</strong> line arched roofs of open-hearth furnaces, glass tanks, and coke ovens; <strong>fireclay bricks</strong> line steam-boiler fireboxes, blast-furnace shafts, and rotary cement kilns; <strong>magnesite &amp; dolomite bricks</strong> line basic oxygen converters (BOF) and steel-refining hearths; and <strong>graphite/SiC</strong> are shaped into crucibles, high-heat electrodes, muffle retorts, and rocket nozzles.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Above 1500 C', 'Acidic / Basic / Neutral (A-B-N)', 'Seger Cone PCE (10 C/min)', 'RUL (1.75 kg/cm2, 10% collapse)', 'Thermal spalling', 'Porosity trade-off', 'Dimensional stability'],
    equations: 'Test Cone Tip Touches Base + Std Cone = PCE Number | RUL = Temp at 10% Deformation under 1.75 kg/cm² @ 10 °C/min',
    bullets: [
      'A-B-N Classes: Acidic (Silica, Quartz, Fireclay), Basic (Magnesite, Dolomite), Neutral (Graphite, SiC, Chromite).',
      'Wrong chemical class causes acid-base slag fluxing and rapid furnace lining loss.',
      'RUL is always lower than PCE because furnace bricks support structural weight.'
    ]
  },
  memory: {
    mnemonic: 'R-PSTHEB',
    expansion: [
      'Define; Requisites; A-B-N classes',
      'Properties: Chemical, Refractoriness (PCE), Porosity, Spalling, Strength, Thermal conductivity, Heat capacity, Temp-change resistance, Electrical, Bulk density',
      'Raw M-F-B (minerals, fuel, binder)'
    ],
    story: 'Think of Furnace Walls (A-B-N) taking five tough exams (R-R-S-P-D): surviving heat alone (Seger Cone PCE), surviving heat PLUS heavy roof bricks (RUL 1.75 kg/cm²), surviving rapid cold-hot shock (Spalling), blocking slag (low Porosity), and staying the exact brick size (Dimensional stability).',
    flow: 'Crush &rarr; Mix Binder &rarr; Mould &rarr; Dry &rarr; Fire &rarr; Match Chemical Class (A/B/N) to Slag',
    revise30s: [
      'Quote exact numbers: >1500 °C service, 10 °C/min heating, RUL = 1.75 kg/cm² & 10% deformation.',
      'Explain low porosity (blocks slag, stronger) vs high porosity (insulates better).',
      'Name exact brick applications: Silica = glass/coke roofs, Magnesite = steel furnaces, Graphite = crucibles.'
    ]
  },
  flashcards: [
    { front: 'How is PCE measured in the Seger Cone test?', back: 'Test cones are heated beside standard Seger cones at ~10 °C/min; PCE equals the standard cone number whose tip bends to touch the base simultaneously with the test cone.' },
    { front: 'Define RUL and give its exact test conditions.', back: 'Refractoriness Under Load: temperature at which a specimen undergoes 10% deformation under a constant 1.75 kg/cm² load heated at 10 °C/min.' },
    { front: 'Why do furnace bricks often fail below their cone softening temperature?', back: 'Bricks in service carry heavy structural roof loads (RUL), which makes them deform at temperatures well below unloaded PCE softening.' },
    { front: 'Classify refractories chemically with two examples of each.', back: 'Acidic: Silica, Fireclay; Basic: Magnesite, Dolomite; Neutral: Graphite, Carborundum (SiC), Chromite.' }
  ],
  quiz: [
    {
      q: 'What standard constant load and deformation percentage define the RUL test?',
      options: ['1.75 kg/cm² and 10% deformation', '10 kg/cm² and 50% deformation', '0.5 kg/cm² and 1% deformation', 'Zero load and tip bending'],
      answer: 0,
      explain: 'RUL measures the temperature where a cylinder collapses by 10% under 1.75 kg/cm² heated at 10 °C/min.'
    },
    {
      q: 'Which refractory brick must be used to resist basic CaO/FeO slag in a steel-making furnace?',
      options: ['Silica brick', 'Magnesite or Dolomite brick', 'Quartz brick', 'Ordinary glass'],
      answer: 1,
      explain: 'Basic slags require basic refractories (magnesite/dolomite); acidic silica would react and flux away.'
    },
    {
      q: 'Peeling or cracking of refractory bricks due to rapid heating/cooling shock is called:',
      options: ['Anodizing', 'Thermal spalling', 'Galvanizing', 'Decarburisation'],
      answer: 1,
      explain: 'Thermal spalling arises from uneven expansion under thermal shock or slag penetration.'
    }
  ],
  selfTest: [
    { q: 'Define a refractory material and list its three chemical classes with examples.', a: 'Inorganic material withstanding >1500 °C without softening; Acidic (silica, quartz, fireclay), Basic (magnesite, dolomite), Neutral (graphite, SiC, chromite).' },
    { q: 'Explain the Seger Cone (PCE) test for refractoriness.', a: 'Test cone heated beside standard cones at 10 °C/min; PCE equals the standard cone whose tip touches the plaque together with the test cone.' },
    { q: 'Why is RUL more critical for furnace design than PCE alone?', a: 'Furnace linings support heavy mechanical loads and therefore soften/deform at temperatures well below unloaded cone softening.' },
    { q: 'What is thermal spalling and how is it reduced?', a: 'Cracking/peeling from thermal shock, uneven expansion, or slag penetration; reduced by low-expansion bricks, controlled porosity, and gradual heating.' },
    { q: 'List the five manufacturing steps and five failure causes of refractories.', a: 'Manufacture: crushing/grinding, mixing with binder, moulding, drying, firing. Failure: wrong chemical class, overheating, excess load, spalling, abrasion.' }
  ],
  commonMistakes: [
    'Drawing Seger cones melting completely flat into puddles — only the tip bends cleanly down to touch the base plate.',
    'Omitting the exact RUL load (1.75 kg/cm²) and 10% deformation definition.',
    'Pairing acidic silica bricks with basic steel-furnace slag.'
  ]
});
