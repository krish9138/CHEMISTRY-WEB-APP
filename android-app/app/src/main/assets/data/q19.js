window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 19,
  unit: 'Unit 3',
  code: 'U3-Q19',
  marks: 6,
  title: 'Four-Stroke IC Engine, Knocking, Anti-Knocking, Octane & Cetane Number',
  keywords: 'four stroke engine suction compression power exhaust knocking detonation spark plug TEL ethylene dibromide MTBE octane cetane compression ratio diesel knock',
  diagrams: [
    {
      title: 'Fig. 3.5: Working of a Four-Stroke Spark-Ignition (Petrol) IC Engine',
      caption: 'Draw all four cylinders side by side (Suction, Compression, Power, Exhaust) showing Inlet & Exhaust valves, Spark Plug, Piston rings, Connecting rod, Crankshaft, and motion arrows.',
      drawSteps: [
        'Draw 4 identical cylinders side by side each housing a Spark Plug, two valves (Inlet left, Exhaust right), Piston, Connecting Rod, and rotating Crankshaft.',
        'Cylinder 1 (SUCTION): Inlet Valve OPEN, Exhaust CLOSED, Piston moving DOWN drawing air-petrol mist.',
        'Cylinder 2 (COMPRESSION): BOTH valves CLOSED, Piston moving UP compressing charge (Compression Ratio V1/V2).',
        'Cylinder 3 (POWER): Spark Plug fires, hot gases push Piston DOWN (one power stroke per 2 crankshaft revs).',
        'Cylinder 4 (EXHAUST): Exhaust Valve OPEN, Inlet CLOSED, Piston moving UP expelling burnt exhaust gases.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Four-stroke spark ignition IC engine cross-section">
  <defs>
    <marker id="q19d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
    <marker id="q19d1-arrb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">FOUR-STROKE SPARK-IGNITION (SI) PETROL IC ENGINE (1 POWER / 2 REVS)</text>

  <!-- 1. Suction -->
  <g data-step="1">
    <rect x="24" y="48" width="202" height="445" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
    <text x="125" y="72" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0369a1">1. SUCTION</text>
    <!-- Cylinder -->
    <rect x="65" y="130" width="120" height="225" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.5"/>
    <!-- Inlet Valve OPEN (lowered) & Exhaust CLOSED -->
    <line x1="92" y1="102" x2="92" y2="152" stroke="#15803d" stroke-width="2.5"/>
    <line x1="80" y1="152" x2="104" y2="152" stroke="#15803d" stroke-width="3.5"/>
    <line x1="158" y1="102" x2="158" y2="132" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="146" y1="132" x2="170" y2="132" stroke="#dc2626" stroke-width="3.5"/>
    <!-- Spark Plug -->
    <rect x="119" y="100" width="12" height="32" fill="#475569"/>
    <path d="M 92 108 L 92 142" stroke="#15803d" stroke-width="2.5" class="flow-anim" marker-end="url(#q19d1-arrb)"/>
    <!-- Piston Low & Moving Down -->
    <rect x="69" y="255" width="112" height="45" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <line x1="125" y1="205" x2="125" y2="245" stroke="#0284c7" stroke-width="3" marker-end="url(#q19d1-arrb)"/>
    <!-- Rod + Crank -->
    <line x1="125" y1="300" x2="145" y2="390" stroke="#0f172a" stroke-width="4"/>
    <circle cx="125" cy="400" r="24" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <circle cx="145" cy="390" r="5" fill="#b45309"/>
    <text x="125" y="452" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Inlet OPEN, Ex CLOSED</text>
    <text x="125" y="472" text-anchor="middle" font-size="10.5" fill="#334155">Piston &darr; Air+Petrol In</text>
  </g>

  <!-- 2. Compression -->
  <g data-step="2">
    <rect x="240" y="48" width="202" height="445" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <text x="341" y="72" text-anchor="middle" font-size="13.5" font-weight="800" fill="#b45309">2. COMPRESSION</text>
    <rect x="281" y="130" width="120" height="225" fill="#fef3c7" stroke="#0f172a" stroke-width="2.5"/>
    <!-- Both Valves Closed -->
    <line x1="308" y1="102" x2="308" y2="132" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="296" y1="132" x2="320" y2="132" stroke="#dc2626" stroke-width="3.5"/>
    <line x1="374" y1="102" x2="374" y2="132" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="362" y1="132" x2="386" y2="132" stroke="#dc2626" stroke-width="3.5"/>
    <rect x="335" y="100" width="12" height="32" fill="#475569"/>
    <!-- Piston High & Moving Up -->
    <rect x="285" y="180" width="112" height="45" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <line x1="341" y1="268" x2="341" y2="232" stroke="#b45309" stroke-width="3" marker-end="url(#q19d1-arr)"/>
    <line x1="341" y1="225" x2="326" y2="395" stroke="#0f172a" stroke-width="4"/>
    <circle cx="341" cy="400" r="24" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <circle cx="326" cy="395" r="5" fill="#b45309"/>
    <text x="341" y="452" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">BOTH Valves CLOSED</text>
    <text x="341" y="472" text-anchor="middle" font-size="10.5" fill="#334155">Piston &uarr; (Comp Ratio)</text>
  </g>

  <!-- 3. Power / Expansion -->
  <g data-step="3">
    <rect x="456" y="48" width="202" height="445" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="557" y="72" text-anchor="middle" font-size="13.5" font-weight="800" fill="#b91c1c">3. POWER (SPARK)</text>
    <rect x="497" y="130" width="120" height="225" fill="#fee2e2" stroke="#0f172a" stroke-width="2.5"/>
    <!-- Both Closed -->
    <line x1="524" y1="102" x2="524" y2="132" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="512" y1="132" x2="536" y2="132" stroke="#dc2626" stroke-width="3.5"/>
    <line x1="590" y1="102" x2="590" y2="132" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="578" y1="132" x2="602" y2="132" stroke="#dc2626" stroke-width="3.5"/>
    <rect x="551" y="100" width="12" height="32" fill="#475569"/>
    <!-- Flame & Spark Burst -->
    <polygon points="557,134 542,158 552,154 546,178 566,156 558,158" fill="#f59e0b" stroke="#dc2626" stroke-width="1.5"/>
    <!-- Piston Pushed Down -->
    <rect x="501" y="255" width="112" height="45" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <line x1="557" y1="196" x2="557" y2="245" stroke="#dc2626" stroke-width="3.2" marker-end="url(#q19d1-arr)"/>
    <line x1="557" y1="300" x2="577" y2="395" stroke="#0f172a" stroke-width="4"/>
    <circle cx="557" cy="400" r="24" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <circle cx="577" cy="395" r="5" fill="#dc2626"/>
    <text x="557" y="452" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">Spark Ignites Gas!</text>
    <text x="557" y="472" text-anchor="middle" font-size="10.5" fill="#334155">Piston &darr; Turns Crank</text>
  </g>

  <!-- 4. Exhaust -->
  <g data-step="4">
    <rect x="672" y="48" width="202" height="445" rx="8" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>
    <text x="773" y="72" text-anchor="middle" font-size="13.5" font-weight="800" fill="#15803d">4. EXHAUST</text>
    <rect x="713" y="130" width="120" height="225" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5"/>
    <!-- Inlet CLOSED, Exhaust OPEN -->
    <line x1="740" y1="102" x2="740" y2="132" stroke="#dc2626" stroke-width="2.5"/>
    <line x1="728" y1="132" x2="752" y2="132" stroke="#dc2626" stroke-width="3.5"/>
    <line x1="806" y1="102" x2="806" y2="152" stroke="#15803d" stroke-width="2.5"/>
    <line x1="794" y1="152" x2="818" y2="152" stroke="#15803d" stroke-width="3.5"/>
    <path d="M 806 146 L 806 105" stroke="#475569" stroke-width="2.5" class="flow-anim" marker-end="url(#q19d1-arrb)"/>
    <rect x="767" y="100" width="12" height="32" fill="#475569"/>
    <!-- Piston Moving Up -->
    <rect x="717" y="190" width="112" height="45" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <line x1="773" y1="278" x2="773" y2="242" stroke="#15803d" stroke-width="3" marker-end="url(#q19d1-arrb)"/>
    <line x1="773" y1="235" x2="756" y2="395" stroke="#0f172a" stroke-width="4"/>
    <circle cx="773" cy="400" r="24" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <circle cx="756" cy="395" r="5" fill="#15803d"/>
    <text x="773" y="452" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">In CLOSED, Ex OPEN</text>
    <text x="773" y="472" text-anchor="middle" font-size="10.5" fill="#334155">Piston &uarr; Burnt Gas Out</text>
  </g>

  <rect x="45" y="505" width="810" height="34" rx="6" fill="#fffbeb" stroke="#b45309"/>
  <text x="450" y="527" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">Compression Ratio = Cylinder Volume Before Compression / After Compression (Higher CR raises efficiency &amp; knocking risk)</text>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of 4-stroke petrol engine">
  <defs>
    <marker id="q19d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: FOUR-STROKE PETROL IC ENGINE</text>
  <g data-step="1">
    <rect x="40" y="75" width="185" height="390" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="132" y="105" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">1. SUCTION</text>
    <rect x="75" y="135" width="115" height="200" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="80" y="250" width="105" height="40" fill="#cbd5e1" stroke="#000000" stroke-width="1.8"/>
    <line x1="132" y1="190" x2="132" y2="240" stroke="#000000" stroke-width="2" marker-end="url(#q19d1s-arr)"/>
    <text x="132" y="425" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Inlet Open, Piston &darr;</text>
  </g>
  <g data-step="2">
    <rect x="245" y="75" width="185" height="390" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="337" y="105" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">2. COMPRESSION</text>
    <rect x="280" y="135" width="115" height="200" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="285" y="185" width="105" height="40" fill="#cbd5e1" stroke="#000000" stroke-width="1.8"/>
    <line x1="337" y1="275" x2="337" y2="230" stroke="#000000" stroke-width="2" marker-end="url(#q19d1s-arr)"/>
    <text x="337" y="425" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Both Closed, Piston &uarr;</text>
  </g>
  <g data-step="3">
    <rect x="450" y="75" width="185" height="390" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="542" y="105" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">3. POWER</text>
    <rect x="485" y="135" width="115" height="200" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="490" y="250" width="105" height="40" fill="#cbd5e1" stroke="#000000" stroke-width="1.8"/>
    <line x1="542" y1="190" x2="542" y2="240" stroke="#000000" stroke-width="2" marker-end="url(#q19d1s-arr)"/>
    <text x="542" y="155" text-anchor="middle" font-size="11" font-weight="800" fill="#000000">*SPARK*</text>
    <text x="542" y="425" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Both Closed, Piston &darr;</text>
  </g>
  <g data-step="4">
    <rect x="655" y="75" width="185" height="390" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="747" y="105" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">4. EXHAUST</text>
    <rect x="690" y="135" width="115" height="200" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="695" y="190" width="105" height="40" fill="#cbd5e1" stroke="#000000" stroke-width="1.8"/>
    <line x1="747" y1="275" x2="747" y2="235" stroke="#000000" stroke-width="2" marker-end="url(#q19d1s-arr)"/>
    <text x="747" y="425" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Ex Open, Piston &uarr;</text>
  </g>
</svg>`
    },
    {
      title: 'Fig. 3.6: Normal Flame Wave vs. Knocking Pressure Shock & Octane/Cetane Scales',
      caption: 'Draw smooth subsonic normal combustion vs violent supersonic end-gas auto-ignition knocking pressure wave, plus petrol vs diesel hydrocarbon preference.',
      drawSteps: [
        'Draw Top-Left Normal Combustion cylinder: smooth flame front spreading evenly from spark plug to walls (smooth pressure curve).',
        'Draw Top-Right Knocking Combustion cylinder: unburnt end-gas detonates prematurely creating sharp pressure spike waves against walls.',
        'Draw Bottom Comparison Bar showing Octane (Iso-octane 100 / n-Heptane 0; branched/aromatic preferred) vs Cetane (Cetane 100 / alpha-methylnaphthalene 0; straight chains preferred).'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Knocking shock wave vs normal flame front and octane cetane comparison">
  <defs>
    <marker id="q19d2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">KNOCKING PRESSURE SHOCK WAVE vs. NORMAL COMBUSTION &amp; OCTANE/CETANE</text>

  <!-- Normal Combustion -->
  <g data-step="1">
    <rect x="28" y="50" width="412" height="245" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>
    <text x="234" y="75" text-anchor="middle" font-size="13.5" font-weight="800" fill="#15803d">1. NORMAL COMBUSTION (SMOOTH)</text>
    <rect x="52" y="95" width="160" height="125" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <circle cx="80" cy="157" r="18" fill="#fef08a" stroke="#15803d" stroke-width="1.8"/>
    <path d="M 98 122 Q 112 157 98 192 M 126 112 Q 144 157 126 202 M 156 105 Q 176 157 156 208" fill="none" stroke="#15803d" stroke-width="2.2"/>
    <text x="132" y="242" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Uniform Flame Travel</text>
    <!-- Smooth Pressure Curve -->
    <path d="M 232 205 L 418 205 M 232 95 L 232 205" stroke="#0f172a" stroke-width="1.5"/>
    <path d="M 235 198 Q 305 112 410 198" fill="none" stroke="#15803d" stroke-width="2.8"/>
    <text x="325" y="242" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Smooth Pressure Curve</text>
  </g>

  <!-- Knocking Shock Wave -->
  <g data-step="2">
    <rect x="460" y="50" width="412" height="245" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="666" y="75" text-anchor="middle" font-size="13.5" font-weight="800" fill="#b91c1c">2. KNOCKING (END-GAS AUTO-IGNITION)</text>
    <rect x="484" y="95" width="160" height="125" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <path d="M 516 115 Q 532 157 516 198" fill="none" stroke="#15803d" stroke-width="2"/>
    <!-- End-gas explosion starburst -->
    <polygon points="605,157 624,132 615,154 638,158 614,172 622,190 600,174 584,186 594,162 578,142" fill="#fca5a5" stroke="#dc2626" stroke-width="2"/>
    <path d="M 588 157 L 542 157" stroke="#dc2626" stroke-width="2.5" marker-end="url(#q19d2-arr)"/>
    <text x="564" y="242" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Colliding Shock Waves!</text>
    <!-- Jagged Knocking Pressure Spike Curve -->
    <path d="M 664 205 L 850 205 M 664 95 L 664 205" stroke="#0f172a" stroke-width="1.5"/>
    <path d="M 668 198 L 718 156 L 732 104 L 744 166 L 758 112 L 772 172 L 788 128 L 804 185 L 842 198" fill="none" stroke="#dc2626" stroke-width="2.6"/>
    <text x="758" y="242" text-anchor="middle" font-size="11" font-weight="700" fill="#b91c1c">Violent Metallic Ringing</text>
  </g>

  <!-- Octane vs Cetane Structure Summary -->
  <g data-step="3">
    <rect x="28" y="315" width="844" height="215" rx="10" fill="#fffbeb" stroke="#b45309" stroke-width="2"/>
    <text x="450" y="342" text-anchor="middle" font-size="13.5" font-weight="800" fill="#92400e">OCTANE vs. CETANE RATING &amp; HYDROCARBON KNOCK ORDER</text>

    <rect x="52" y="360" width="385" height="148" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>
    <text x="244" y="384" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">PETROL (SI Engine) — OCTANE NUMBER</text>
    <text x="66" y="408" font-size="11" font-weight="700" fill="#0f172a">&bull; Iso-octane = 100 | n-Heptane = 0</text>
    <text x="66" y="432" font-size="11" font-weight="700" fill="#15803d">&bull; Knock Order: Straight &gt; Branched &gt; Olefin &gt; Cyclo &gt; Aromatic</text>
    <text x="66" y="456" font-size="11" fill="#334155">&bull; Prefers <tspan font-weight="800">Branched &amp; Aromatic</tspan> (resists pre-ignition)</text>
    <text x="66" y="480" font-size="11" fill="#b91c1c">&bull; Anti-knock: MTBE, Ethanol (TEL + C<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">H</tspan><tspan dy="2" font-size="8">4</tspan><tspan dy="-2">Br</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> banned)</tspan></text>

    <rect x="462" y="360" width="385" height="148" rx="6" fill="#ffffff" stroke="#c2410c" stroke-width="1.6"/>
    <text x="654" y="384" text-anchor="middle" font-size="12" font-weight="800" fill="#9a3412">DIESEL (CI Engine) — CETANE NUMBER</text>
    <text x="476" y="408" font-size="11" font-weight="700" fill="#0f172a">&bull; Cetane (n-hexadecane) = 100 | &alpha;-Methylnaphthalene = 0</text>
    <text x="476" y="432" font-size="11" font-weight="700" fill="#9a3412">&bull; Compression temp &ge; 500 &deg;C self-ignites fuel</text>
    <text x="476" y="456" font-size="11" fill="#334155">&bull; Prefers <tspan font-weight="800">Straight-chain Alkanes</tspan> (short ignition delay)</text>
    <text x="476" y="480" font-size="11" fill="#b91c1c">&bull; Improvers: Isoamyl nitrite, Alkyl nitrates</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of knocking pressure waves">
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: NORMAL FLAME vs KNOCKING PRESSURE SPIKE</text>
  <g data-step="1">
    <rect x="55" y="90" width="360" height="260" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="235" y="125" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">NORMAL (SMOOTH PRESSURE)</text>
    <path d="M 95 290 L 375 290 M 95 155 L 95 290" stroke="#000000" stroke-width="2"/>
    <path d="M 100 282 Q 225 160 365 282" fill="none" stroke="#000000" stroke-width="3"/>
  </g>
  <g data-step="2">
    <rect x="485" y="90" width="360" height="260" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="665" y="125" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">KNOCKING (JAGGED SPIKES)</text>
    <path d="M 525 290 L 805 290 M 525 155 L 525 290" stroke="#000000" stroke-width="2"/>
    <path d="M 530 282 L 590 220 L 610 155 L 625 235 L 642 162 L 660 245 L 680 185 L 705 265 L 785 282" fill="none" stroke="#000000" stroke-width="2.5"/>
  </g>
  <g data-step="3">
    <rect x="55" y="380" width="790" height="125" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="420" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">Petrol prefers BRANCHED/AROMATIC (Octane) | Diesel prefers STRAIGHT CHAIN (Cetane)</text>
    <text x="450" y="460" text-anchor="middle" font-size="12" fill="#000000">TEL + C<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">H</tspan><tspan dy="2" font-size="8">4</tspan><tspan dy="-2">Br</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> &rarr; Volatile PbBr</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (now banned; use MTBE / Ethanol)</tspan></text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — IC Engine, Knocking, Octane & Cetane)',
      icon: '&#128221;',
      html: `<p><strong>IC (SI) engine:</strong> suction stroke draws petrol + air through inlet valve; compression stroke compresses it; at the end the spark plug ignites it; temperature and pressure rise and push the piston, giving power; exhaust stroke removes gases.</p>
      <p><strong>Knocking:</strong> sometimes the compressed mixture ignites spontaneously and explosively before the spark and proper compression, giving a sharp metallic sound.</p>
      <p><strong>Causes:</strong> not yet fully understood; excessive compression ratio (volume before compression to volume after) causes pre-ignition; straight-chain hydrocarbons knock more than branched or aromatic; also engine design, spark plug position, running conditions.</p>
      <p><strong>Effects:</strong> lower power and efficiency; vibration and rough running; damage to piston and cylinder; more carbon deposit.</p>
      <p><strong>Octane number:</strong> % of iso-octane (2,2,4-trimethylpentane) in a mixture with n-heptane having the same knocking tendency as the fuel in a standard engine under standard conditions. Iso-octane (branched) = 100; n-heptane C<sub>7</sub>H<sub>16</sub> (straight) = 0. A fuel knocking like 60% iso-octane + 40% heptane has octane number 60.</p>
      <p><strong>Anti-knocking agents:</strong> compounds added to petrol to reduce knocking and raise octane number. TEL (C<sub>2</sub>H<sub>5</sub>)<sub>4</sub>Pb: forms lead oxide which slows chain oxidation. Lead oxide deposits harm the engine, so ethylene dibromide is added to remove it as volatile lead bromide with exhaust. <em>(Leaded petrol is now banned — see Additional points below.)</em></p>
      <p><strong>Cetane number:</strong> diesel (CI) engines need straight-chain fuel. Air alone is compressed and heats up; fuel injected near the end of compression ignites without spark (note: 290–340/360 &deg;C; <em>CHECK: many books give about 500 &deg;C or more for the compressed air — see VERIFY.md</em>). Ignition delay 0.5–10 ms. Cetane number = % cetane (n-hexadecane, 100) in a mixture with &alpha;-methylnaphthalene (0) having the same ignition quality as the fuel. Diesel needs cetane number above 45.</p>`
    },
    {
      heading: 'Additional points — Working of a Four-Stroke Spark-Ignition (Petrol) IC Engine (Fig. 3.5)',
      icon: '&#9881;',
      html: `
        <p>In a four-stroke petrol engine, the piston completes four sequential strokes (one power stroke per <strong>two crankshaft revolutions</strong>):</p>
        <ol>
          <li><strong>Suction Stroke:</strong> Inlet valve <strong>OPEN</strong>, exhaust valve <strong>CLOSED</strong>. Piston moves <strong>downward</strong> from TDC to BDC, creating partial vacuum that draws air&ndash;petrol vapour mist into the cylinder.</li>
          <li><strong>Compression Stroke:</strong> <strong>BOTH valves CLOSED</strong>. Piston travels <strong>upward</strong>, compressing the trapped charge into the clearance space. <strong>Compression Ratio</strong> equals cylinder volume before compression divided by volume after compression; a higher compression ratio improves thermal efficiency, though raising end-gas temperature encourages knocking.</li>
          <li><strong>Power (Expansion) Stroke:</strong> Both valves remain <strong>CLOSED</strong>. An electric spark fires, igniting the fuel smoothly; expanding high-pressure gases force the piston <strong>downward</strong> to rotate the crankshaft.</li>
          <li><strong>Exhaust Stroke:</strong> Exhaust valve <strong>OPEN</strong>, inlet <strong>CLOSED</strong>. Piston rises <strong>upward</strong>, pushing burnt exhaust gases out to prepare the next cycle.</li>
        </ol>
      `
    },
    {
      heading: 'Additional points — Knocking, Fuel Structure Order, Anti-Knock Additives & Prevention (Fig. 3.6)',
      icon: '&#128293;',
      html: `
        <div class="block-def">
          <strong>Definition of Knocking:</strong> <strong>Knocking</strong> is the rattling metallic noise and shock wave generated when the unburnt portion of air&ndash;petrol mixture ahead of the normal flame front (end-gas) <strong>spontaneously auto-ignites explosively</strong> due to excessive compression heat and pressure.
        </div>
        <p><strong>Causes &amp; Effects:</strong> Triggered by excessive <strong>compression ratio</strong>, low-octane straight-chain fuel, or overheated cylinder pockets. Harmful effects include steep <strong>power and fuel-economy loss, violent mechanical vibration, overheating, cracked pistons/rings, and carbon deposits</strong>.</p>
        <p><strong>Hydrocarbon Structure vs. Knocking Tendency (Petrol):</strong> Resistance rises as branching/ring rigidity rises, so knocking tendency falls in the exact order:</p>
        <div class="eq">Straight-chain alkanes &gt; Branched-chain alkanes &gt; Olefins &gt; Cycloalkanes &gt; Aromatics</div>
        <p><strong>Anti-Knocking Agents &amp; Mechanism of Unleaded Alternatives:</strong> Knocking is suppressed chemically by breaking hydroperoxide radical chain explosions ahead of the flame. Historically, adding <strong>Tetraethyl Lead [TEL, (C<sub>2</sub>H<sub>5</sub>)<sub>4</sub>Pb]</strong> decomposed into fine Pb/PbO mists that terminated free radicals smoothly; <strong>ethylene dibromide (C<sub>2</sub>H<sub>4</sub>Br<sub>2</sub>)</strong> was always blended alongside TEL to scavenge solid PbO deposits as volatile <strong>PbBr<sub>2</sub></strong> expelled in hot exhaust gas (preventing spark-plug fouling and valve sticking). However, toxic lead emissions poison catalytic converters and accumulate biologically, so leaded petrol is now <strong>strictly banned worldwide</strong> and replaced by high-octane unleaded oxygenates such as <strong>MTBE (methyl tert-butyl ether) and bio-ethanol</strong>.</p>
        <p><strong>Practical Ways to Reduce Knocking:</strong> (1) Burn a high-octane fuel matched to engine compression ratio; (2) blend safe unleaded anti-knock oxygenates; (3) optimize spark-plug advance timing accurately; (4) maintain clean cooling jackets without hotspot carbon deposits; and (5) design compact combustion chambers with central spark placement for shorter flame travel.</p>
      `
    },
    {
      heading: 'Additional points — Octane vs. Cetane Number, Diesel Knock & Comparison Table',
      icon: '&#9878;',
      html: `
        <p><strong>Octane Number (Petrol Rating):</strong> Percentage by volume of <strong>iso-octane (rating 100</strong>, very low knock) in a standard blend of <strong>iso-octane + n-heptane (rating 0</strong>, severe knock) that matches the knocking behaviour of a test petrol sample in a standard CFR test engine.</p>
        <p><strong>Cetane Number (Diesel Rating &amp; Diesel Knock):</strong> In a diesel (Compression-Ignition) engine, air alone is compressed to <strong>500 &deg;C or higher</strong> and injected diesel droplets must self-ignite almost instantly. <strong>Cetane number</strong> equals the percentage by volume of <strong>cetane / n-hexadecane (rating 100</strong>, zero delay) in a blend of <strong>cetane + &alpha;-methylnaphthalene (rating 0</strong>, severe delay) matching the fuel’s ignition delay. Commercial additives like <strong>isoamyl nitrite and alkyl nitrates</strong> boost cetane rating. <strong>Diesel Knock</strong> results from an excessively <strong>long ignition delay</strong>: unburnt fuel accumulates and suddenly explodes together—using high-cetane straight-chain fuel shortens this delay. Crucially, a fuel resistant to petrol knock performs poorly in diesel!</p>
        <div class="table-wrap">
          <table>
            <tr><th>Feature</th><th>Octane Number</th><th>Cetane Number</th></tr>
            <tr><td><strong>Target Fuel &amp; Engine</strong></td><td><strong>Petrol (Gasoline)</strong> — Spark Ignition (SI)</td><td><strong>Diesel</strong> — Compression Ignition (CI)</td></tr>
            <tr><td><strong>Ignition Method</strong></td><td>Spark plug (resists auto-ignition)</td><td>Compression air &ge; 500 &deg;C (needs rapid auto-ignition)</td></tr>
            <tr><td><strong>Reference Standards</strong></td><td>Iso-octane (100) + n-Heptane (0)</td><td>Cetane (100) + &alpha;-Methylnaphthalene (0)</td></tr>
            <tr><td><strong>Preferred Hydrocarbon</strong></td><td><strong>Branched &amp; Aromatic</strong></td><td><strong>Straight-chain alkanes</strong></td></tr>
          </table>
        </div>
      `
    }
  ],
  revision2Min: {
    keywords: ['Suction-Compression-Power-Exhaust', 'End-gas auto-ignition', 'Straight > Branched > Olefin > Cyclo > Aromatic', 'TEL + C2H4Br2 -> PbBr2 (banned)', 'MTBE / Ethanol', 'Iso-octane 100 / n-Heptane 0', 'Cetane 100 / alpha-MN 0', 'Diesel knock = long delay'],
    equations: 'Knock Order (Petrol): Straight &gt; Branched &gt; Olefin &gt; Cycloalkane &gt; Aromatic | TEL + C₂H₄Br₂ &rarr; Volatile PbBr₂',
    bullets: [
      'Four strokes give 1 power stroke per 2 crankshaft revolutions; higher compression ratio boosts efficiency AND knock risk.',
      'Petrol likes BRANCHED & AROMATIC (high Octane); Diesel likes STRAIGHT-CHAIN alkanes (high Cetane).',
      'Diesel knock arises from LONG ignition delay; shortened by straight chains or isoamyl nitrite / alkyl nitrates.'
    ]
  },
  memory: {
    mnemonic: '4S – K-C-E – 100/0',
    expansion: [
      'Four strokes (Suction, Compression, Power, Exhaust)',
      'Knock definition, Causes (compression, chain, design), Effects P-V-D-C (power, vibration, damage, carbon)',
      'Octane: iso 100 / heptane 0; TEL + EDB',
      'Cetane: 100 / MN 0, >45'
    ],
    story: 'Think of Spark-Ignition Petrol waiting politely for the spark (branched iso-octane holds still = no knock), while Compression-Ignition Diesel must catch fire IMMEDIATELY inside 500 °C compressed air (long straight cetane chains snap instantly = zero diesel knock).',
    flow: 'Suction &rarr; Compression (CR = V₁/V₂) &rarr; Spark Power Stroke &rarr; Exhaust | Knock Control via Octane/Cetane Match',
    revise30s: [
      'Write exact knock order: straight chain > branched > olefin > cycloalkane > aromatic.',
      'State role of ethylene dibromide (C₂H₄Br₂) with TEL: converts PbO into volatile PbBr₂; note TEL is now banned.',
      'Explain why a great petrol fuel causes severe knock in a diesel engine.'
    ]
  },
  flashcards: [
    { front: 'Why was ethylene dibromide mixed with Tetraethyl Lead (TEL), and why was TEL banned?', back: 'C₂H₄Br₂ removed solid PbO as volatile PbBr₂ out the exhaust; leaded petrol was later banned due to severe lead toxicity, replaced by MTBE and ethanol.' },
    { front: 'Rank petrol hydrocarbons from worst knocking to best anti-knocking.', back: 'Worst -> Best: Straight-chain alkanes > Branched alkanes > Olefins > Cycloalkanes > Aromatics.' },
    { front: 'Define Compression Ratio and its double effect on engine performance.', back: 'Ratio of cylinder volume before vs after compression; higher CR improves efficiency but raises end-gas temperature, encouraging knocking.' },
    { front: 'Why does a good high-octane petrol knock badly inside a diesel engine?', back: 'Diesel requires rapid auto-ignition in 500 °C compressed air (straight chains, high cetane); high-octane branched/aromatic fuels resist self-ignition, creating a long delay and diesel knock.' }
  ],
  quiz: [
    {
      q: 'What causes "diesel knock" inside a compression-ignition (CI) engine?',
      options: ['Too high a cetane number', 'Excessively long ignition delay causing accumulated fuel to ignite suddenly together', 'Spark plug misfiring', 'Using straight-chain hexadecane'],
      answer: 1,
      explain: 'A long ignition delay lets injected fuel build up and detonate all at once; higher cetane straight chains shorten delay.'
    },
    {
      q: 'Which modern non-toxic additives replace banned Tetraethyl Lead (TEL) in unleaded petrol?',
      options: ['Lead bromide', 'MTBE and Ethanol', 'Chlorinated paraffins', 'Sodium nitrite'],
      answer: 1,
      explain: 'Oxygenates like MTBE and ethanol raise octane cleanly without toxic lead emissions.'
    },
    {
      q: 'Which hydrocarbon class exhibits the LOWEST knocking tendency (highest octane) in a spark-ignition petrol engine?',
      options: ['Straight-chain alkanes', 'Olefins', 'Aromatics and highly branched iso-alkanes', 'n-Heptane'],
      answer: 2,
      explain: 'Knock order: Straight > Branched > Olefin > Cycloalkane > Aromatic.'
    }
  ],
  selfTest: [
    { q: 'State valve positions and piston motion across all four strokes of a petrol IC engine.', a: 'Suction (inlet open, piston down); Compression (both closed, piston up); Power (spark fires, both closed, piston down); Exhaust (exhaust open, piston up).' },
    { q: 'Define knocking, state its three causes, and give four ways to reduce petrol knock.', a: 'Explosive auto-ignition of end-gas ahead of flame; caused by high CR, low-octane fuel, poor design. Reduced via high-octane fuel, anti-knock agents, spark timing, cooling/compact chamber.' },
    { q: 'Arrange straight-chain, branched, olefin, cycloalkane, and aromatic hydrocarbons by knock tendency.', a: 'Straight-chain > branched > olefin > cycloalkane > aromatic.' },
    { q: 'Define Octane number and Cetane number with reference standards and additives.', a: 'Octane: % iso-octane (100) in n-heptane (0); MTBE/ethanol. Cetane: % cetane (100) in alpha-methylnaphthalene (0); isoamyl nitrite/alkyl nitrates.' },
    { q: 'Why does a high-octane petrol perform poorly in a diesel engine?', a: 'Diesel relies on fast self-ignition in >=500 °C compressed air; high-octane fuels resist auto-ignition, causing long ignition delay and severe diesel knock.' }
  ],
  commonMistakes: [
    'Drawing both valves closed on Exhaust or Suction in the 4-stroke engine diagram.',
    'Saying Diesel prefers branched aromatics — Petrol prefers branched/aromatics (Octane), while Diesel prefers straight-chain alkanes (Cetane).',
    'Forgetting ethylene dibromide’s exact purpose (removes Pb as volatile PbBr₂) and that TEL is banned today.'
  ]
});
