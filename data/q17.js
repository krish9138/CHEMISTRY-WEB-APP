window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 17,
  unit: 'Unit 3',
  code: 'U3-Q17',
  marks: 6,
  title: 'Proximate and Ultimate Analysis of Coal',
  keywords: 'proximate analysis coal moisture 105 volatile matter 925 ash 750 fixed carbon ultimate combustion train CaCl2 KOH Kjeldahl BaSO4',
  diagrams: [
    {
      title: 'Fig. 3.2: Proximate Analysis of Coal Flowchart (M, VM, Ash & Fixed Carbon)',
      caption: 'Draw the 4-branch Proximate Analysis temperature ladder showing 105-110 C drying, 925 C covered crucible (excluding air), 700-750 C open muffle ash, and Fixed Carbon.',
      drawSteps: [
        'Draw Top Representative Sample node: Finely powdered, air-dried representative coal (W ~ 1 g).',
        'Draw Branch 1 (Moisture): Air oven 105-110 C for 1 h -> %M = (Loss / W) x 100.',
        'Draw Branch 2 (Volatile Matter): Covered crucible 925 C for 7 min (air excluded) -> %VM.',
        'Draw Branch 3 (Ash): Open muffle furnace 700-750 C until constant weight -> %Ash.',
        'Draw Branch 4 (Fixed Carbon): %FC = 100 - (%M + %VM + %Ash) + industrial grading summary.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Proximate analysis of coal flowchart">
  <defs>
    <marker id="q17d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">PROXIMATE ANALYSIS OF COAL — TEMPERATURES, FORMULAS &amp; SIGNIFICANCE</text>

  <!-- Step 1: Representative Coal Sample -->
  <g data-step="1">
    <rect x="235" y="48" width="430" height="54" rx="8" fill="#fffbeb" stroke="#b45309" stroke-width="2.2"/>
    <text x="450" y="72" text-anchor="middle" font-size="13.5" font-weight="800" fill="#92400e">REPRESENTATIVE COAL SAMPLE (~1 g, Powdered, Air-Dried)</text>
    <text x="450" y="91" text-anchor="middle" font-size="11" fill="#78350f">Used for Coal Grading, Commercial Price Fixing &amp; Furnace/Grate Design</text>
    <path d="M 320 102 L 130 142 M 410 102 L 345 142 M 490 102 L 560 142 M 580 102 L 770 142" stroke="#b45309" stroke-width="2" marker-end="url(#q17d1-arr)"/>
  </g>

  <!-- Step 2: Moisture -->
  <g data-step="2">
    <rect x="28" y="146" width="202" height="315" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
    <text x="129" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">1. MOISTURE (%M)</text>
    <rect x="46" y="188" width="166" height="62" rx="5" fill="#ffffff" stroke="#7dd3fc"/>
    <text x="129" y="210" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Electric Hot-Air Oven</text>
    <text x="129" y="232" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">105&ndash;110 &deg;C for 1 h</text>
    <text x="129" y="276" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Formula:</text>
    <text x="129" y="296" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">(Loss in wt / W) &times; 100</text>
    <rect x="42" y="320" width="174" height="124" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="52" y="342" font-size="11" font-weight="800" fill="#b91c1c">Significance (Lower is Better):</text>
    <text x="52" y="362" font-size="10.5" fill="#334155">&bull; Lowers calorific value</text>
    <text x="52" y="382" font-size="10.5" fill="#334155">&bull; Wastes latent heat as steam</text>
    <text x="52" y="402" font-size="10.5" fill="#334155">&bull; Adds dead transport cost</text>
    <text x="52" y="422" font-size="10.5" fill="#334155">&bull; Quenches flame ignition</text>
  </g>

  <!-- Step 3: Volatile Matter -->
  <g data-step="3">
    <rect x="242" y="146" width="202" height="315" rx="8" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
    <text x="343" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="#9a3412">2. VOLATILE MATTER</text>
    <rect x="260" y="188" width="166" height="62" rx="5" fill="#ffffff" stroke="#fdba74"/>
    <text x="343" y="208" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Covered Lid Crucible</text>
    <text x="343" y="226" text-anchor="middle" font-size="12" font-weight="800" fill="#c2410c">925 &deg;C (&plusmn;20&deg;) for 7 min</text>
    <text x="343" y="242" text-anchor="middle" font-size="9.5" font-weight="700" fill="#b91c1c">(Covered excludes O<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">!)</tspan></text>
    <text x="343" y="276" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Formula:</text>
    <text x="343" y="296" text-anchor="middle" font-size="11" font-weight="700" fill="#c2410c">(Loss by VM / W) &times; 100</text>
    <rect x="256" y="320" width="174" height="124" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="266" y="342" font-size="11" font-weight="800" fill="#9a3412">Significance (Moderate OK):</text>
    <text x="266" y="362" font-size="10.5" fill="#334155">&bull; Burns with long smoky flame</text>
    <text x="266" y="382" font-size="10.5" fill="#334155">&bull; Lowers calorific value</text>
    <text x="266" y="402" font-size="10.5" fill="#334155">&bull; Needs large furnace space</text>
    <text x="266" y="422" font-size="10.5" fill="#334155">&bull; Escapes unburnt as soot</text>
  </g>

  <!-- Step 4: Ash -->
  <g data-step="4">
    <rect x="456" y="146" width="202" height="315" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="557" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="#b91c1c">3. ASH (%Ash)</text>
    <rect x="474" y="188" width="166" height="62" rx="5" fill="#ffffff" stroke="#fca5a5"/>
    <text x="557" y="210" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">OPEN Muffle Furnace</text>
    <text x="557" y="232" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">700&ndash;750 &deg;C (Constant wt)</text>
    <text x="557" y="276" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Formula:</text>
    <text x="557" y="296" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">(Wt of Ash / W) &times; 100</text>
    <rect x="470" y="320" width="174" height="124" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="480" y="342" font-size="11" font-weight="800" fill="#b91c1c">Significance (Lower is Better):</text>
    <text x="480" y="362" font-size="10.5" fill="#334155">&bull; Non-combustible mineral</text>
    <text x="480" y="382" font-size="10.5" fill="#334155">&bull; Lowers calorific value</text>
    <text x="480" y="402" font-size="10.5" fill="#334155">&bull; Forms fused clinker</text>
    <text x="480" y="422" font-size="10.5" fill="#334155">&bull; Hard ash disposal issue</text>
  </g>

  <!-- Step 5: Fixed Carbon -->
  <g data-step="5">
    <rect x="670" y="146" width="202" height="315" rx="8" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>
    <text x="771" y="172" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">4. FIXED CARBON (%FC)</text>
    <rect x="688" y="188" width="166" height="62" rx="5" fill="#ffffff" stroke="#86efac"/>
    <text x="771" y="210" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Calculated by Difference</text>
    <text x="771" y="232" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">No Separate Heating</text>
    <text x="771" y="276" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">Formula:</text>
    <text x="771" y="296" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">100 &minus; (%M + %VM + %Ash)</text>
    <rect x="684" y="320" width="174" height="124" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="694" y="342" font-size="11" font-weight="800" fill="#15803d">Significance (HIGHER = Best):</text>
    <text x="694" y="362" font-size="10.5" fill="#334155">&bull; Higher %FC &rarr; Higher CV</text>
    <text x="694" y="382" font-size="10.5" fill="#334155">&bull; Gives slow, steady radiant heat</text>
    <text x="694" y="402" font-size="10.5" fill="#334155">&bull; Ranks coal quality directly</text>
    <text x="694" y="422" font-size="10.5" fill="#334155">&bull; Key metric for blast furnaces</text>
  </g>

  <rect x="85" y="482" width="730" height="44" rx="6" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>
  <text x="450" y="509" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">IDEAL GOOD COAL = LOW Moisture + LOW Ash + MODERATE Volatile Matter + HIGH Fixed Carbon &amp; CV</text>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of proximate analysis flowchart">
  <defs>
    <marker id="q17d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: PROXIMATE ANALYSIS FLOWCHART</text>
  <g data-step="1">
    <rect x="260" y="65" width="380" height="48" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="95" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">Air-Dried Powdered Coal (~1 g)</text>
    <line x1="310" y1="113" x2="125" y2="165" stroke="#000000" stroke-width="2" marker-end="url(#q17d1s-arr)"/>
    <line x1="400" y1="113" x2="340" y2="165" stroke="#000000" stroke-width="2" marker-end="url(#q17d1s-arr)"/>
    <line x1="500" y1="113" x2="555" y2="165" stroke="#000000" stroke-width="2" marker-end="url(#q17d1s-arr)"/>
    <line x1="590" y1="113" x2="770" y2="165" stroke="#000000" stroke-width="2" marker-end="url(#q17d1s-arr)"/>
  </g>
  <g data-step="2">
    <rect x="35" y="170" width="185" height="230" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="127" y="205" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">MOISTURE</text>
    <text x="127" y="245" text-anchor="middle" font-size="12" fill="#000000">105&ndash;110 &deg;C, 1 h</text>
    <text x="127" y="295" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">(Loss/W) &times; 100</text>
    <text x="127" y="345" text-anchor="middle" font-size="11" fill="#000000">Lowers CV</text>

    <rect x="245" y="170" width="195" height="230" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="342" y="205" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">VOLATILE MATTER</text>
    <text x="342" y="245" text-anchor="middle" font-size="12" fill="#000000">925 &deg;C, 7 min, Covered</text>
    <text x="342" y="295" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">(VM Loss/W) &times; 100</text>
    <text x="342" y="345" text-anchor="middle" font-size="11" fill="#000000">Long smoky flame</text>
  </g>
  <g data-step="3">
    <rect x="465" y="170" width="185" height="230" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="557" y="205" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">ASH</text>
    <text x="557" y="245" text-anchor="middle" font-size="12" fill="#000000">700&ndash;750 &deg;C, Open</text>
    <text x="557" y="295" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">(Ash/W) &times; 100</text>
    <text x="557" y="345" text-anchor="middle" font-size="11" fill="#000000">Clinker &amp; low CV</text>

    <rect x="675" y="170" width="190" height="230" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="770" y="205" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">FIXED CARBON</text>
    <text x="770" y="255" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">100 &minus; (M+VM+Ash)</text>
    <text x="770" y="345" text-anchor="middle" font-size="11" font-weight="800" fill="#000000">Higher = Better Coal</text>
  </g>
</svg>`
    },
    {
      title: 'Fig. 3.3: Ultimate Analysis — Combustion Train (C & H) & Kjeldahl Apparatus (N)',
      caption: 'Draw Top Combustion Train (O2 -> Guard Tubes -> Furnace + Coal Boat -> CaCl2 U-tube -> KOH Bulbs) and Bottom Kjeldahl Digestion/Distillation Setup.',
      drawSteps: [
        'Draw Top Combustion Tube inside Furnace holding Platinum/Porcelain Boat with weighed coal W in a stream of pure dry O2.',
        'Connect outlet to Anhydrous CaCl2 U-Tube (absorbs H2O) followed by KOH Bulbs (absorb CO2).',
        'Draw Bottom Kjeldahl Setup: Digestion flask (H2SO4 + K2SO4), Distillation flask (+ NaOH liberating NH3), Condenser, and Receiver holding standard acid.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Ultimate analysis combustion train and Kjeldahl distillation setup">
  <defs>
    <marker id="q17d2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">ULTIMATE ANALYSIS: COMBUSTION TRAIN (C, H) &amp; KJELDAHL METHOD (N)</text>

  <!-- Top: Combustion Train for C & H -->
  <g data-step="1">
    <rect x="24" y="45" width="852" height="225" rx="10" fill="#f8fafc" stroke="#0284c7" stroke-width="2"/>
    <text x="450" y="68" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0369a1">A. ESTIMATION OF CARBON &amp; HYDROGEN (COMBUSTION TUBE IN PURE O<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">)</tspan></text>

    <!-- Pure O2 Inlet -->
    <rect x="42" y="132" width="110" height="36" rx="5" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="97" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">Pure Dry O<tspan dy="2" font-size="8">2</tspan></text>
    <line x1="152" y1="150" x2="215" y2="150" stroke="#0f172a" stroke-width="2.5" marker-end="url(#q17d2-arr)"/>

    <!-- Furnace & Coal Boat -->
    <rect x="218" y="96" width="215" height="106" rx="6" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
    <rect x="235" y="134" width="180" height="32" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <path d="M 278 142 L 355 142 L 348 158 L 285 158 Z" fill="#1e293b"/>
    <text x="316" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#9a3412">Furnace + Coal Boat (W g)</text>
    <text x="325" y="188" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c2d12">CuO Pack (C&rarr;CO<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">, H&rarr;H</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">O)</tspan></text>
    <line x1="433" y1="150" x2="482" y2="150" stroke="#0f172a" stroke-width="2.5" marker-end="url(#q17d2-arr)"/>
  </g>

  <g data-step="2">
    <!-- CaCl2 U-Tube -->
    <path d="M 488 122 L 488 188 Q 528 214 568 188 L 568 122" fill="none" stroke="#0284c7" stroke-width="14"/>
    <path d="M 488 122 L 488 188 Q 528 214 568 188 L 568 122" fill="none" stroke="#ffffff" stroke-width="10" stroke-dasharray="3 3"/>
    <text x="528" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">CaCl<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> U-Tube</tspan></text>
    <text x="528" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Absorbs H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O (&Delta;H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O)</tspan></text>

    <line x1="572" y1="132" x2="625" y2="132" stroke="#0f172a" stroke-width="2.5" marker-end="url(#q17d2-arr)"/>

    <!-- KOH Bulbs -->
    <circle cx="645" cy="148" r="17" fill="#fef08a" stroke="#854d0e" stroke-width="2"/>
    <circle cx="685" cy="148" r="17" fill="#fef08a" stroke="#854d0e" stroke-width="2"/>
    <circle cx="725" cy="148" r="17" fill="#fef08a" stroke="#854d0e" stroke-width="2"/>
    <text x="685" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#854d0e">KOH Bulbs</text>
    <text x="685" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Absorbs CO<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (&Delta;CO</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">)</tspan></text>

    <rect x="758" y="105" width="104" height="118" rx="6" fill="#ffffff" stroke="#0284c7"/>
    <text x="810" y="128" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">%C = (12&times;&Delta;CO<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">&times;100)</tspan></text>
    <text x="810" y="144" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">/ (44 &times; W)</text>
    <line x1="766" y1="158" x2="854" y2="158" stroke="#cbd5e1"/>
    <text x="810" y="180" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">%H = (2&times;&Delta;H<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">O&times;100)</tspan></text>
    <text x="810" y="196" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">/ (18 &times; W)</text>
  </g>

  <!-- Bottom: Kjeldahl N & S Summary -->
  <g data-step="3">
    <rect x="24" y="286" width="852" height="248" rx="10" fill="#fffbeb" stroke="#b45309" stroke-width="2"/>
    <text x="450" y="310" text-anchor="middle" font-size="13.5" font-weight="800" fill="#92400e">B. KJELDAHL DISTILLATION FOR NITROGEN (%N) &amp; SULPHUR (%S = BaSO<tspan dy="2" font-size="9">4</tspan><tspan dy="-2">)</tspan></text>

    <!-- Digestion -->
    <circle cx="110" cy="420" r="38" fill="#fef2f2" stroke="#0f172a" stroke-width="2"/>
    <rect x="100" y="346" width="20" height="42" fill="#fef2f2" stroke="#0f172a" stroke-width="2"/>
    <text x="110" y="424" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991b1b">Digestion</text>
    <text x="110" y="480" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">H<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" font-size="7.5">4</tspan><tspan dy="-2"> + K</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" font-size="7.5">4</tspan></text>
    <text x="110" y="496" text-anchor="middle" font-size="10" fill="#475569">&rarr; (NH<tspan dy="2" font-size="7.5">4</tspan><tspan dy="-2">)</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" font-size="7.5">4</tspan></text>

    <line x1="154" y1="418" x2="205" y2="418" stroke="#b45309" stroke-width="2.2" marker-end="url(#q17d2-arr)"/>

    <!-- Distillation + NaOH -->
    <circle cx="255" cy="420" r="38" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>
    <rect x="245" y="344" width="20" height="44" fill="#e0f2fe" stroke="#0f172a" stroke-width="2"/>
    <text x="255" y="418" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">+ Excess</text>
    <text x="255" y="434" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">NaOH</text>
    <path d="M 255 344 L 255 330 L 385 330 L 385 395" fill="none" stroke="#0f172a" stroke-width="2.2" marker-end="url(#q17d2-arr)"/>
    <text x="320" y="324" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">NH<tspan dy="2" font-size="7.5">3</tspan><tspan dy="-2">&uarr; + Condenser</tspan></text>

    <!-- Receiver Standard Acid -->
    <path d="M 355 462 L 415 462 L 402 400 L 368 400 Z" fill="#fef08a" stroke="#0f172a" stroke-width="2"/>
    <text x="385" y="446" text-anchor="middle" font-size="10" font-weight="800" fill="#713f12">Std Acid</text>
    <text x="385" y="484" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Back-titrate NH<tspan dy="2" font-size="7.5">3</tspan></text>

    <!-- Formulas Box -->
    <rect x="448" y="335" width="406" height="176" rx="8" fill="#ffffff" stroke="#b45309" stroke-width="1.6"/>
    <text x="466" y="366" font-size="12" font-weight="800" fill="#92400e">Nitrogen Formula (Kjeldahl):</text>
    <text x="466" y="390" font-size="12.5" font-weight="800" fill="#0f172a">%N = (1.4 &times; V &times; N) / W</text>
    <text x="466" y="410" font-size="10.5" fill="#475569">(V = mL standard acid consumed, N = normality, W = mass in g)</text>
    <line x1="464" y1="426" x2="838" y2="426" stroke="#fde68a"/>
    <text x="466" y="450" font-size="12" font-weight="800" fill="#92400e">Sulphur (BaSO<tspan dy="2" font-size="8">4</tspan><tspan dy="-2"> ppt) &amp; Oxygen:</tspan></text>
    <text x="466" y="474" font-size="12" font-weight="800" fill="#0f172a">%S = (32 &times; mass BaSO<tspan dy="2" font-size="8">4</tspan><tspan dy="-2"> &times; 100) / (233 &times; W)</tspan></text>
    <text x="466" y="498" font-size="11.5" font-weight="800" fill="#0369a1">%O = 100 &minus; (%C + %H + %N + %S + %Ash)</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of combustion train and Kjeldahl setup">
  <defs>
    <marker id="q17d2s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: COMBUSTION TRAIN (C,H) &amp; KJELDAHL (N)</text>
  <g data-step="1">
    <rect x="45" y="75" width="810" height="190" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="102" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">COMBUSTION TRAIN (C &amp; H)</text>
    <rect x="75" y="140" width="90" height="45" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="120" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Pure O<tspan dy="2" font-size="8">2</tspan></text>
    <rect x="200" y="125" width="210" height="75" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="305" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Furnace + Coal (W)</text>
    <rect x="450" y="135" width="140" height="55" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="520" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">CaCl<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O)</tspan></text>
    <rect x="630" y="135" width="140" height="55" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="700" y="168" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">KOH Bulbs (CO<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">)</tspan></text>
    <line x1="165" y1="162" x2="198" y2="162" stroke="#000000" stroke-width="2" marker-end="url(#q17d2s-arr)"/>
    <line x1="410" y1="162" x2="448" y2="162" stroke="#000000" stroke-width="2" marker-end="url(#q17d2s-arr)"/>
    <line x1="590" y1="162" x2="628" y2="162" stroke="#000000" stroke-width="2" marker-end="url(#q17d2s-arr)"/>
  </g>
  <g data-step="2">
    <rect x="45" y="295" width="810" height="215" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="325" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">KJELDAHL DISTILLATION (%N = 1.4 &times; V &times; N / W)</text>
    <circle cx="150" cy="420" r="35" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="150" y="424" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Digest</text>
    <circle cx="315" cy="420" r="35" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="315" y="424" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">+NaOH</text>
    <path d="M 315 385 L 315 350 L 470 350 L 470 395" fill="none" stroke="#000000" stroke-width="2" marker-end="url(#q17d2s-arr)"/>
    <rect x="430" y="400" width="90" height="60" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="475" y="434" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Std Acid</text>
    <text x="560" y="415" font-size="12" font-weight="700" fill="#000000">%S = 32 &times; BaSO<tspan dy="2" font-size="8">4</tspan><tspan dy="-2"> &times; 100 / (233 &times; W)</tspan></text>
    <text x="560" y="448" font-size="12" font-weight="700" fill="#000000">%O = 100 &minus; (C + H + N + S + Ash)</text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Proximate & Ultimate Analysis of Coal)',
      icon: '&#128221;',
      html: `<p><strong>Why:</strong> coal composition varies widely; its quality is found by proximate and ultimate analysis.</p>
      <h4>Proximate analysis</h4>
      <p>Moisture, volatile matter, ash, fixed carbon; quick information for commercial classification and suitability.</p>
      <ul>
        <li><strong>Moisture:</strong> 1 g powdered coal in silica crucible at 105 &deg;C for 1 h, cool in desiccator, weigh. % = loss &times; 100 / mass of sample.</li>
        <li><strong>Volatile matter:</strong> dried sample heated in covered silica crucible at <strong>925 &plusmn; 20 &deg;C for 7 min</strong>, cool, weigh. % = loss &times; 100 / mass. <em>(CHECK: note says 95–120 &deg;C for 45 min, which is a copying error; see VERIFY.md.)</em></li>
        <li><strong>Ash:</strong> 1 g dried coal burnt in open crucible at 700–750 &deg;C in muffle furnace to constant mass. % = ash &times; 100 / mass.</li>
        <li><strong>Fixed carbon</strong> = 100 &minus; (% moisture + % VM + % ash).</li>
      </ul>
      <h4>Ultimate analysis (C, H, N, S, O)</h4>
      <ul>
        <li><strong>C and H:</strong> burn known mass in stream of pure O<sub>2</sub>; CO<sub>2</sub> and H<sub>2</sub>O absorbed in separate tubes; calculate from increase in mass.</li>
        <li><strong>N (Kjeldahl):</strong> digest 1 g with H<sub>2</sub>SO<sub>4</sub>, K<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub> to ammonium sulphate; when clear add excess KOH: (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub> + 2KOH &rarr; K<sub>2</sub>SO<sub>4</sub> + 2NH<sub>4</sub>OH. NH<sub>3</sub> is absorbed in known volume of standard acid; unused acid back-titrated with standard NaOH. <strong>%N = volume of acid neutralised &times; normality &times; 1.4 / mass of coal</strong>.</li>
        <li><strong>S:</strong> treat with fuming HNO<sub>3</sub>; S becomes H<sub>2</sub>SO<sub>4</sub>; add BaCl<sub>2</sub> &rarr; BaSO<sub>4</sub>; filter, dry, weigh. <strong>%S = 32 &times; a &times; 100 / (233 &times; x)</strong>, a = mass BaSO<sub>4</sub>, x = mass coal.</li>
        <li><strong>O</strong> = 100 &minus; (%C + %H + %N + %S) and subtract % ash also.</li>
      </ul>
      <p><strong>Significance:</strong> H and O: O is present as combined water needing heat to turn into steam, lowering CV, so undesirable. N: inert, no CV, keep low. S: adds CV but gives SO<sub>2</sub> and SO<sub>3</sub> which corrode equipment and pollute.</p>`
    },
    {
      heading: 'Additional points — Representative Coal Sampling & Proximate Analysis (Fig. 3.2)',
      icon: '&#128269;',
      html: `
        <div class="block-def">
          <strong>Definition &amp; Sampling:</strong> <strong>Proximate Analysis</strong> is a rapid practical assessment determining the percentages of <strong>Moisture, Volatile Matter, Ash, and Fixed Carbon</strong> in coal. Accurate results require <strong>finely powdered, air-dried representative coal</strong> obtained by coning and quartering.
        </div>
        <div class="table-wrap">
          <table>
            <tr><th>Test Parameter</th><th>Experimental Method &amp; Conditions</th><th>Exact Formula</th><th>Engineering Significance</th></tr>
            <tr><td><strong>1. Moisture (%M)</strong></td><td>1 g powdered coal heated in an electric oven at <strong>105–110 &deg;C for 1 h</strong>, cooled in desiccator &amp; weighed.</td><td><code>(Loss in wt / W) &times; 100</code></td><td>Lowers CV, wastes heat as steam, increases transport weight &amp; slows ignition.</td></tr>
            <tr><td><strong>2. Volatile Matter (%VM)</strong></td><td>Moisture-free coal heated in a <strong>covered crucible with lid</strong> in muffle furnace at <strong>925 &deg;C (&plusmn;20 &deg;C) for 7 min</strong>.</td><td><code>(Loss due to VM / W) &times; 100</code></td><td>High VM gives long smoky flame, lower CV, high unburnt soot loss &amp; requires large combustion space.</td></tr>
            <tr><td><strong>3. Ash (%Ash)</strong></td><td>Residual coal heated in an <strong>open crucible</strong> in muffle furnace at <strong>700–750 &deg;C</strong> until constant mass.</td><td><code>(Wt of ash / W) &times; 100</code></td><td>Inert mineral matter lowering CV, creating fused boiler clinker and disposal burden.</td></tr>
            <tr><td><strong>4. Fixed Carbon (%FC)</strong></td><td>Determined purely by arithmetic difference.</td><td><code>100 &minus; (%M + %VM + %Ash)</code></td><td><strong>Higher %FC means better coal</strong>, higher calorific value &amp; steady glowing heat.</td></tr>
          </table>
        </div>
        <p><strong>Why Covered Crucible for Volatile Matter?</strong> Excluding atmospheric oxygen inside the covered crucible ensures that volatile hydrocarbons distill off cleanly by pyrolysis without burning fixed carbon prematurely. <strong>Uses of Proximate Results:</strong> Commercial coal <strong>grading, price fixing, and furnace/grate sizing</strong>.</p>
      `
    },
    {
      heading: 'Additional points — Ultimate (Elemental) Analysis of Coal — Methods & Formulas (Fig. 3.3)',
      icon: '&#9883;',
      html: `
        <p><strong>Ultimate Analysis</strong> determines exact elemental percentages of <strong>Carbon, Hydrogen, Nitrogen, Sulphur, and Oxygen</strong> to calculate theoretical air requirements, combustion flue-gas stoichiometry, and calorific value via Dulong’s formula:</p>
        <ol>
          <li><strong>Carbon &amp; Hydrogen (Combustion Train Method):</strong> Accurately weighed coal (<code>W</code> g) is burnt in pure dry O<sub>2</sub> inside a furnace packed with CuO. Liberated H<sub>2</sub>O is trapped in a pre-weighed <strong>anhydrous CaCl<sub>2</sub> U-tube</strong> and CO<sub>2</sub> in pre-weighed <strong>KOH bulbs</strong>:
            <div class="eq">
              %C = (12 &times; &Delta;CO<sub>2</sub> &times; 100) / (44 &times; W) &nbsp; | &nbsp; %H = (2 &times; &Delta;H<sub>2</sub>O &times; 100) / (18 &times; W)
            </div>
          </li>
          <li><strong>Nitrogen (Kjeldahl’s Method):</strong> Coal (<code>W</code> g) is digested with conc. H<sub>2</sub>SO<sub>4</sub> and K<sub>2</sub>SO<sub>4</sub> catalyst to convert nitrogen into ammonium sulphate <code>(NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub></code>. Boiling with excess NaOH liberates NH<sub>3</sub> gas, which is absorbed into a measured excess of standard acid (back-titrated with NaOH):
            <div class="eq">
              %N = (1.4 &times; V &times; N) / W &nbsp; (where V = mL standard acid consumed, N = normality, W = coal mass in g)
            </div>
          </li>
          <li><strong>Sulphur:</strong> Washings from a Bomb Calorimeter (containing oxidized H<sub>2</sub>SO<sub>4</sub>) are precipitated with excess <strong>BaCl<sub>2</sub></strong> solution to obtain white BaSO<sub>4</sub> precipitate, filtered, ignited, and weighed:
            <div class="eq">%S = (32 &times; mass of BaSO<sub>4</sub> &times; 100) / (233 &times; W)</div>
          </li>
          <li><strong>Oxygen (by Difference):</strong> Determined as <code>%O = 100 &minus; (%C + %H + %N + %S + %Ash)</code>.</li>
        </ol>
      `
    },
    {
      heading: 'Additional points — Industrial Significance, Uses & Requisites of Good Coal',
      icon: '&#9878;',
      html: `
        <p><strong>Significance of Elements in Ultimate Analysis:</strong> High <strong>%C and %H</strong> boost calorific value directly; <strong>%N</strong> is inert and gives zero heat (simply dilutes combustion); <strong>%S</strong> forms corrosive SO<sub>2</sub>/SO<sub>3</sub> and sulphuric acid mist causing air pollution and economizer corrosion; and high <strong>%O</strong> lowers CV because oxygen ties up part of fuel hydrogen as non-heating moisture.</p>
        <p><strong>Uses of Ultimate Analysis Results:</strong> Essential for exact <strong>combustion air calculations, stoichiometric flue-gas balance, pollution-scrubber sizing, and calorific value prediction via Dulong’s formula</strong>.</p>
        <p><strong>Conclusion — Properties of Good Coal:</strong> An ideal industrial steam or metallurgical coal possesses <strong>low moisture, very low ash, minimal sulphur, moderate volatile matter, and high fixed carbon and calorific value</strong>.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Proximate M-V-A-F (105 / 925 covered / 750 open)', 'Ultimate C-H-N-S-O', 'CaCl2 (H2O) & KOH (CO2)', 'Kjeldahl 1.4*V*N/W', 'BaSO4 (32/233)', 'Good coal criteria'],
    equations: '%C = 12×ΔCO₂×100/(44W) | %H = 2×ΔH₂O×100/(18W) | %N = 1.4×V×N/W | %S = 32×m_BaSO4×100/(233W)',
    bullets: [
      'Covered crucible at 925 °C for VM excludes oxygen so fixed carbon does not oxidize.',
      'Proximate fixes coal grade, commercial price, and furnace size; Ultimate computes air demand & Dulong CV.',
      'Good coal: LOW moisture, ash, sulphur; MODERATE VM; HIGH fixed carbon & calorific value.'
    ]
  },
  memory: {
    mnemonic: 'M-V-A-F / CH-N-S-O',
    expansion: [
      'Proximate: 105 °C/1 h, 925 °C/7 min, 750 °C open, by difference',
      'Ultimate: tubes for CH, Kjeldahl for N, BaSO₄ for S, difference for O',
      'Bad guys: O, N, S'
    ],
    story: 'Notice the temperature zigzag: Moisture leaves gently at 105 °C, Ash burns cleanly open at 750 °C, while Volatile Matter boils out under a lid at 925 °C!',
    flow: 'Air-Dried Powder Coal &rarr; Proximate (Grade/Price) &amp; Ultimate (Air/Dulong CV) &rarr; Rank Good Coal',
    revise30s: [
      'Remember VM uses a COVERED crucible at 925 °C (7 min) so carbon stays unburnt; Ash uses OPEN furnace at 700–750 °C.',
      'Check molar masses: C/CO₂ = 12/44, H₂/H₂O = 2/18, S/BaSO₄ = 32/233.',
      'Kjeldahl formula: %N = 1.4 × V × N / W (V in mL acid, W in g).'
    ]
  },
  flashcards: [
    { front: 'Why must the crucible stay covered during Volatile Matter determination at 925 C?', back: 'Covering excludes atmospheric air so volatile pyrolysis gases escape without oxidizing fixed carbon.' },
    { front: 'Match the temperatures and crucible states for Moisture, VM, and Ash.', back: 'Moisture: 105–110 °C (1 h); VM: 925 °C (7 min, covered); Ash: 700–750 °C (open to constant weight).' },
    { front: 'Distinguish the practical uses of Proximate vs Ultimate analysis.', back: 'Proximate serves coal grading, pricing, and furnace design; Ultimate enables combustion air calculations and Dulong CV.' },
    { front: 'Write the formulas for %N (Kjeldahl) and %S (BaSO4).', back: '%N = (1.4 × V × N) / W; %S = (32 × mass BaSO₄ × 100) / (233 × W).' }
  ],
  quiz: [
    {
      q: 'Why is the crucible covered tightly during the 925 C Volatile Matter test in Proximate Analysis?',
      options: ['To trap moisture inside coal', 'To exclude air so fixed carbon does not burn', 'To absorb CO2 in KOH', 'To oxidize sulphur into BaSO4'],
      answer: 1,
      explain: 'Without a lid, O₂ enters at 925 °C and burns carbon into ash instead of isolating pure volatile pyrolysis loss.'
    },
    {
      q: 'In the combustion train for Ultimate Analysis, what do the anhydrous CaCl2 U-tube and KOH bulbs absorb respectively?',
      options: ['CO2 and H2O', 'H2O and CO2', 'NH3 and SO2', 'N2 and Ash'],
      answer: 1,
      explain: 'Anhydrous CaCl₂ absorbs H₂O first, and KOH solution absorbs CO₂ second.'
    },
    {
      q: 'Which Ultimate Analysis component contributes zero heat AND causes corrosion and air pollution?',
      options: ['Carbon', 'Nitrogen', 'Sulphur', 'Fixed carbon'],
      answer: 2,
      explain: 'Sulphur burns to corrosive acidic SO₂/SO₃ (pollutant), while Nitrogen gives zero heat.'
    }
  ],
  selfTest: [
    { q: 'Give the temperature, time, crucible state, and formula for Moisture, VM, Ash, and FC.', a: 'M: 105-110 °C 1h; VM: 925 °C 7min covered; Ash: 700-750 °C open; FC = 100 - (M+VM+Ash).' },
    { q: 'Why must representative coal be finely powdered and air-dried, and why is VM crucible covered?', a: 'Fine powder gives homogeneous accurate weighing; covered crucible excludes air so coal carbon does not burn.' },
    { q: 'State the absorbent and formula for Carbon, Hydrogen, Nitrogen, Sulphur, and Oxygen.', a: 'CaCl₂ for H₂O (%H = 2ΔH₂O×100/18W), KOH for CO₂ (%C = 12ΔCO₂×100/44W), Kjeldahl %N = 1.4VN/W, BaSO₄ %S = 32m×100/233W, %O by difference.' },
    { q: 'Distinguish between industrial uses of Proximate and Ultimate analysis.', a: 'Proximate: grading, price fixing, furnace/grate design. Ultimate: combustion stoichiometry, air demand, Dulong CV calculation.' },
    { q: 'Describe the ideal composition of a good quality coal.', a: 'Low moisture, ash, and sulphur; moderate volatile matter; high fixed carbon and high calorific value.' }
  ],
  commonMistakes: [
    'Writing 925 °C OPEN crucible for Volatile Matter — VM must be COVERED (7 min), whereas Ash (700–750 °C) is OPEN.',
    'Swapping CaCl₂ (absorbs H₂O) and KOH (absorbs CO₂) positions in the combustion train.',
    'Using atomic weight 1 instead of 2 in %H = 2 × ΔH₂O × 100 / (18 × W).'
  ]
});
