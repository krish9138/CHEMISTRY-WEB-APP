window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 16,
  unit: 'Unit 3',
  code: 'U3-Q16',
  marks: 6,
  title: 'Fuels, Calorific Value (GCV & NCV), Bomb Calorimeter & Dulong Numerical',
  keywords: 'fuel calorific value GCV HCV NCV LCV bomb calorimeter Dulong formula benzoic acid water equivalent cooling acid fuse thread numerical 9275.8 8641.84',
  diagrams: [
    {
      title: 'Fig. 3.1: Bomb Calorimeter Cross-Section (Constant-Volume Calorimetry)',
      caption: 'Draw outer air & water jackets, copper calorimeter, stainless steel bomb with bolted lid, O2 valve, two electrodes, 6V battery, fuse wire, silica crucible, 10 mL water, stirrer motor, and Beckmann thermometer.',
      drawSteps: [
        'Draw outer Double-Walled Water Jacket and Air Jacket resting on insulating wooden feet.',
        'Place Copper Calorimeter filled with weighed water W and mechanical Motor Stirrer + Beckmann Thermometer.',
        'Place Stainless Steel Bomb inside copper calorimeter with bolted Lid, O2 Inlet Valve, two Electrodes, and 10 mL water at bottom.',
        'Suspend Silica Crucible containing weighed fuel pellet x connected to Fuse Wire + Cotton Thread via 6V Battery circuit.',
        'Label every part cleanly with non-overlapping horizontal leader lines.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Detailed cross-section of Bomb Calorimeter">
  <defs>
    <marker id="q16d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
    <pattern id="q16d1-wall" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="10" stroke="#64748b" stroke-width="1.5"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">BOMB CALORIMETER APPARATUS (SOLID &amp; NON-VOLATILE LIQUID FUELS)</text>

  <!-- Step 1: Outer Water & Air Jackets -->
  <g data-step="1">
    <!-- Outer Water Jacket U-shape -->
    <path d="M 215 110 L 215 475 L 685 475 L 685 110 L 650 110 L 650 442 L 250 442 L 250 110 Z" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.2"/>
    <!-- Air Jacket Insulating Gap -->
    <rect x="250" y="110" width="400" height="332" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5 3"/>
    <!-- Insulating Stand Feet under calorimeter -->
    <rect x="330" y="424" width="32" height="18" fill="#78350f"/>
    <rect x="538" y="424" width="32" height="18" fill="#78350f"/>
  </g>

  <!-- Step 2: Copper Calorimeter, Weighed Water W, Stirrer, Beckmann Thermometer -->
  <g data-step="2">
    <rect x="295" y="145" width="310" height="279" fill="#fef3c7" opacity="0.55" stroke="#b45309" stroke-width="2.5"/>
    <path d="M 297 175 Q 340 167 385 175 T 475 175 T 565 175 T 603 175" fill="none" stroke="#0284c7" stroke-width="2"/>
    <text x="322" y="210" font-size="11.5" font-weight="800" fill="#0369a1">Water (W)</text>

    <!-- Left: Beckmann Thermometer -->
    <rect x="315" y="58" width="12" height="275" rx="6" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
    <circle cx="321" cy="336" r="10" fill="#dc2626" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="319" y="145" width="4" height="190" fill="#dc2626"/>
    <line x1="315" y1="88" x2="327" y2="88" stroke="#0f172a"/>
    <line x1="315" y1="108" x2="327" y2="108" stroke="#0f172a"/>
    <line x1="315" y1="128" x2="327" y2="128" stroke="#0f172a"/>

    <!-- Right: Motorized Stirrer -->
    <rect x="556" y="45" width="40" height="26" rx="4" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <text x="576" y="62" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">Motor</text>
    <line x1="576" y1="71" x2="576" y2="355" stroke="#0f172a" stroke-width="2.4"/>
    <ellipse cx="566" cy="355" rx="10" ry="5" fill="#94a3b8" stroke="#0f172a"/>
    <ellipse cx="586" cy="355" rx="10" ry="5" fill="#94a3b8" stroke="#0f172a"/>
  </g>

  <!-- Step 3: Stainless Steel Bomb + Bolted Lid + O2 Valve + 10 mL Water -->
  <g data-step="3">
    <rect x="385" y="218" width="145" height="175" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="4"/>
    <rect x="378" y="206" width="159" height="18" rx="4" fill="url(#q16d1-wall)" stroke="#0f172a" stroke-width="2.5"/>
    <!-- 10 mL water inside bomb bottom -->
    <rect x="389" y="368" width="137" height="21" fill="#bae6fd" stroke="#0284c7" stroke-width="1.2"/>
    <text x="457" y="383" text-anchor="middle" font-size="10" font-weight="800" fill="#0369a1">10 mL H<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">O (absorbs acids)</tspan></text>
    <!-- O2 Inlet Valve -->
    <line x1="457" y1="206" x2="457" y2="122" stroke="#0284c7" stroke-width="3"/>
    <polygon points="445,152 469,152 457,165" fill="#0284c7" stroke="#0f172a"/>
    <polygon points="445,178 469,178 457,165" fill="#0284c7" stroke="#0f172a"/>
  </g>

  <!-- Step 4: Two Electrodes, 6V Battery, Silica Crucible, Fuse Wire & Cotton Thread -->
  <g data-step="4">
    <!-- Electrodes -->
    <line x1="422" y1="100" x2="422" y2="306" stroke="#b45309" stroke-width="3"/>
    <line x1="492" y1="100" x2="492" y2="318" stroke="#b45309" stroke-width="3"/>
    <!-- 6V Battery -->
    <line x1="422" y1="100" x2="422" y2="62" stroke="#0f172a" stroke-width="2"/>
    <line x1="492" y1="100" x2="492" y2="62" stroke="#0f172a" stroke-width="2"/>
    <line x1="422" y1="62" x2="448" y2="62" stroke="#0f172a" stroke-width="2"/>
    <line x1="468" y1="62" x2="492" y2="62" stroke="#0f172a" stroke-width="2"/>
    <line x1="448" y1="48" x2="448" y2="76" stroke="#0f172a" stroke-width="3.2"/>
    <line x1="458" y1="54" x2="458" y2="70" stroke="#dc2626" stroke-width="2.2"/>
    <line x1="468" y1="48" x2="468" y2="76" stroke="#0f172a" stroke-width="3.2"/>
    <text x="458" y="43" text-anchor="middle" font-size="11" font-weight="800" fill="#dc2626">6V Battery</text>

    <!-- Silica Crucible + Pellet x + Fuse wire + Cotton thread -->
    <path d="M 432 308 L 482 308 L 474 342 L 440 342 Z" fill="#fef08a" stroke="#78350f" stroke-width="2"/>
    <ellipse cx="457" cy="333" rx="12" ry="6" fill="#0f172a"/>
    <path d="M 422 292 Q 457 325 492 310" fill="none" stroke="#dc2626" stroke-width="2" class="flow-anim"/>
  </g>

  <!-- Step 5: Clean Non-Overlapping Labels -->
  <g class="svg-labels">
    <g class="svg-label-item">
      <line x1="315" y1="95" x2="210" y2="95" stroke="#0f172a" stroke-width="1.3"/>
      <rect class="label-bg" x="14" y="80" width="204" height="28" rx="4" fill="#ffffff" stroke="#0f172a"/>
      <text x="116" y="98" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Beckmann Thermometer (0.01&deg;C)</text>
    </g>
    <g class="svg-label-item">
      <line x1="215" y1="220" x2="178" y2="220" stroke="#0284c7" stroke-width="1.3"/>
      <rect class="label-bg" x="14" y="206" width="170" height="28" rx="4" fill="#ffffff" stroke="#0284c7"/>
      <text x="99" y="224" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Outer Water Jacket</text>
    </g>
    <g class="svg-label-item">
      <line x1="268" y1="275" x2="178" y2="275" stroke="#64748b" stroke-width="1.3"/>
      <rect class="label-bg" x="14" y="261" width="170" height="28" rx="4" fill="#ffffff" stroke="#64748b"/>
      <text x="99" y="279" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Insulating Air Jacket</text>
    </g>
    <g class="svg-label-item">
      <line x1="295" y1="330" x2="178" y2="330" stroke="#b45309" stroke-width="1.3"/>
      <rect class="label-bg" x="14" y="316" width="170" height="28" rx="4" fill="#ffffff" stroke="#b45309"/>
      <text x="99" y="334" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Copper Calorimeter</text>
    </g>
    <g class="svg-label-item">
      <line x1="385" y1="385" x2="178" y2="385" stroke="#0f172a" stroke-width="1.3"/>
      <rect class="label-bg" x="14" y="371" width="170" height="28" rx="4" fill="#ffffff" stroke="#0f172a"/>
      <text x="99" y="389" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Stainless Steel Bomb</text>
    </g>

    <g class="svg-label-item">
      <line x1="596" y1="58" x2="700" y2="58" stroke="#0f172a" stroke-width="1.3"/>
      <rect class="label-bg" x="698" y="44" width="184" height="28" rx="4" fill="#ffffff" stroke="#0f172a"/>
      <text x="790" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Motor-Driven Stirrer</text>
    </g>
    <g class="svg-label-item">
      <line x1="457" y1="122" x2="700" y2="122" stroke="#0284c7" stroke-width="1.3"/>
      <rect class="label-bg" x="698" y="108" width="184" height="28" rx="4" fill="#ffffff" stroke="#0284c7"/>
      <text x="790" y="126" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> Valve (25&ndash;30 atm)</tspan></text>
    </g>
    <g class="svg-label-item">
      <line x1="537" y1="215" x2="700" y2="215" stroke="#0f172a" stroke-width="1.3"/>
      <rect class="label-bg" x="698" y="201" width="184" height="28" rx="4" fill="#ffffff" stroke="#0f172a"/>
      <text x="790" y="219" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Bolted Lid &amp; Electrodes</text>
    </g>
    <g class="svg-label-item">
      <line x1="482" y1="305" x2="700" y2="285" stroke="#dc2626" stroke-width="1.3"/>
      <rect class="label-bg" x="698" y="271" width="184" height="28" rx="4" fill="#ffffff" stroke="#dc2626"/>
      <text x="790" y="289" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">Mg Fuse + Cotton Thread</text>
    </g>
    <g class="svg-label-item">
      <line x1="478" y1="336" x2="700" y2="345" stroke="#b45309" stroke-width="1.3"/>
      <rect class="label-bg" x="698" y="331" width="184" height="28" rx="4" fill="#ffffff" stroke="#b45309"/>
      <text x="790" y="349" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Silica Crucible + Fuel (x)</text>
    </g>
    <g class="svg-label-item">
      <rect class="label-bg" x="215" y="492" width="470" height="36" rx="6" fill="#fffbeb" stroke="#b45309"/>
      <text x="450" y="514" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">GCV = [(W + w)(t<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> &minus; t</tspan><tspan dy="2" font-size="8">1</tspan><tspan dy="-2"> + cooling) &minus; (acid + fuse + thread)] / x</tspan></text>
    </g>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of Bomb Calorimeter">
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: BOMB CALORIMETER</text>
  <g data-step="1">
    <rect x="220" y="110" width="460" height="360" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="255" y="130" width="390" height="315" fill="#ffffff" stroke="#000000" stroke-width="1.5" stroke-dasharray="5 3"/>
    <rect x="300" y="155" width="300" height="265" fill="#ffffff" stroke="#000000" stroke-width="2.5"/>
  </g>
  <g data-step="2">
    <rect x="320" y="75" width="12" height="260" fill="#ffffff" stroke="#000000" stroke-width="1.8"/>
    <line x1="575" y1="75" x2="575" y2="355" stroke="#000000" stroke-width="2"/>
    <line x1="555" y1="355" x2="595" y2="355" stroke="#000000" stroke-width="2.5"/>
  </g>
  <g data-step="3">
    <rect x="385" y="210" width="140" height="175" fill="#ffffff" stroke="#000000" stroke-width="3.5"/>
    <rect x="378" y="198" width="154" height="14" fill="#cbd5e1" stroke="#000000" stroke-width="2"/>
    <line x1="455" y1="198" x2="455" y2="125" stroke="#000000" stroke-width="2"/>
    <line x1="420" y1="70" x2="420" y2="300" stroke="#000000" stroke-width="2"/>
    <line x1="490" y1="70" x2="490" y2="300" stroke="#000000" stroke-width="2"/>
    <path d="M 432 300 L 478 300 L 470 335 L 440 335 Z" fill="#ffffff" stroke="#000000" stroke-width="2"/>
  </g>
  <g class="svg-labels">
    <g class="svg-label-item">
      <rect class="label-bg" x="25" y="110" width="175" height="28" rx="4" fill="#ffffff" stroke="#000000"/>
      <text x="112" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Beckmann Thermometer</text>
    </g>
    <g class="svg-label-item">
      <rect class="label-bg" x="25" y="245" width="175" height="28" rx="4" fill="#ffffff" stroke="#000000"/>
      <text x="112" y="263" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Water + Air Jackets</text>
    </g>
    <g class="svg-label-item">
      <rect class="label-bg" x="25" y="340" width="175" height="28" rx="4" fill="#ffffff" stroke="#000000"/>
      <text x="112" y="358" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Steel Bomb + Crucible</text>
    </g>
    <g class="svg-label-item">
      <rect class="label-bg" x="700" y="115" width="175" height="28" rx="4" fill="#ffffff" stroke="#000000"/>
      <text x="787" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Stirrer &amp; 6V Battery</text>
    </g>
    <g class="svg-label-item">
      <rect class="label-bg" x="700" y="210" width="175" height="28" rx="4" fill="#ffffff" stroke="#000000"/>
      <text x="787" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> Valve (25-30 atm)</tspan></text>
    </g>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Fuels, Calorific Value & Bomb Calorimeter)',
      icon: '&#128221;',
      html: `<div class="block-def"><strong>Fuel:</strong> any combustible substance with carbon as main constituent which on proper burning gives a large amount of heat, usable economically for industrial and domestic purposes.</div>
      <p><strong>Classification:</strong> primary (natural): solid wood, coal, peat, lignite; liquid petroleum; gas natural gas. Secondary (derived): coke, charcoal; kerosene, diesel, gasoline, spirit; producer gas, water gas, coke-oven gas.</p>
      <p><strong>Calorific value:</strong> heat given out when unit mass or volume is completely burnt in excess air. <strong>GCV/HCV:</strong> products cooled to 15 &deg;C or room temperature; steam from hydrogen condenses and latent heat is added. <strong>NCV/LCV:</strong> hot products escape, latent heat not included: <strong>NCV = GCV &minus; latent heat of steam</strong>.</p>
      <h4>Bomb calorimeter (for solid and liquid fuels)</h4>
      <p><strong>Construction:</strong> cylindrical stainless steel bomb with two electrodes connected to electric supply and a support for silica or quartz crucible; lid with oxygen supply valve and release valve. Bomb sits in a water bath with stirrer and Beckmann thermometer, placed in an outer container as heat insulator.</p>
      <p><strong>Working:</strong> known mass of fuel in crucible, fuse wire touching fuel; fill O<sub>2</sub> to 25 atm; close valves; place bomb in water; stir till temperature steady; pass current to ignite; read temperature at regular intervals of about <strong>every minute (or half minute)</strong> till maximum <em>(CHECK: note writes &ldquo;intervals of 10 min&rdquo;; see VERIFY.md)</em>.</p>
      <p><strong>Calculation:</strong> m<sub>f</sub> mass of fuel; m<sub>wf</sub> mass of fuse wire; m<sub>w</sub> mass of water; m<sub>e</sub> water equivalent; &theta; maximum temperature rise; CV of fuse wire.</p>
      <div class="eq">(m<sub>w</sub> + m<sub>e</sub>)&theta; = HCV &times; m<sub>f</sub> + m<sub>wf</sub> &times; CV<br><strong>HCV = [(m<sub>w</sub> + m<sub>e</sub>)&theta; &minus; (m<sub>wf</sub> &times; CV)] / m<sub>f</sub></strong></div>`
    },
    {
      heading: 'Additional points — Fuel Classification, Good Fuel Criteria & GCV vs NCV',
      icon: '&#128293;',
      html: `
        <div class="block-def">
          <strong>Definition of Fuel:</strong> A <strong>fuel</strong> is a combustible substance—composed predominantly of carbon and hydrogen—that reacts rapidly with oxygen to release large quantities of usable thermal energy economically.
        </div>
        <div class="table-wrap">
          <table>
            <tr><th>Physical State</th><th>Primary (Natural) Fuels</th><th>Secondary (Derived / Artificial) Fuels</th></tr>
            <tr><td><strong>Solid</strong></td><td>Wood, Peat, Lignite, Bituminous &amp; Anthracite Coal</td><td>Coke, Charcoal, Briquetted coal</td></tr>
            <tr><td><strong>Liquid</strong></td><td>Crude petroleum oil</td><td>Petrol (gasoline), Diesel, Kerosene, Fuel oil</td></tr>
            <tr><td><strong>Gas</strong></td><td>Natural gas</td><td>Biogas, Coal gas, Water gas, LPG</td></tr>
          </table>
        </div>
        <p><strong>Characteristics of a Good Fuel:</strong> High calorific value; moderate ignition temperature (safe handling yet easy lighting); low moisture and ash content; combustion free of noxious smoke or toxic gases; low cost; and effortless storage and transport.</p>
        <p><strong>Calorific Value (GCV vs. NCV):</strong> Total heat liberated by complete combustion of unit mass (or volume) of fuel.</p>
        <ul>
          <li><strong>Gross / Higher Calorific Value (GCV or HCV):</strong> Total heat measured when combustion products are cooled down to room temperature (~<strong>15 &deg;C</strong>), so the latent heat of condensation of steam formed from fuel hydrogen is fully recovered.</li>
          <li><strong>Net / Lower Calorific Value (NCV or LCV):</strong> Heat actually usable in furnaces where water vapour escapes uncondensed with flue gases. Since 1 g of H<sub>2</sub> yields 9 g of H<sub>2</sub>O (latent heat 587 kcal/kg), <strong>GCV always exceeds NCV</strong> by that latent heat:
            <div class="eq">NCV (LCV) = GCV &minus; (0.09 &times; %H &times; 587) &nbsp; kcal/kg</div>
          </li>
        </ul>
      `
    },
    {
      heading: 'Additional points — Bomb Calorimeter — Principle, Construction, Working & Corrections (Fig. 3.1)',
      icon: '&#9881;',
      html: `
        <p><strong>Principle:</strong> A weighed mass <code>x</code> g of solid or non-volatile liquid fuel is burnt completely in compressed pure oxygen at constant volume; all liberated heat raises the temperature of a known weight <code>W</code> of water and the calorimeter apparatus (water equivalent <code>w</code>).</p>
        <p><strong>Construction (Fig. 3.1):</strong> (1) Heavy <strong>Stainless Steel Bomb</strong> with threaded bolted lid, central O<sub>2</sub> supply/release valve, and two insulated electrodes holding a silica crucible + Mg fuse wire + cotton thread; (2) <strong>Copper Calorimeter</strong> holding weighed water <code>W</code>, a motor-driven <strong>stirrer</strong>, and a sensitive <strong>Beckmann thermometer</strong> (reads to 0.01 &deg;C); (3) concentric <strong>Air Jacket and outer Water Jacket</strong> resting on insulating pads; and (4) a <strong>6V ignition battery</strong>.</p>
        <p><strong>Working:</strong> Weigh an air-dried fuel pellet (<code>x</code> g) into the silica crucible, loop fuse wire + cotton thread touching the pellet, add <strong>10 mL distilled water</strong> inside the bomb bottom (to absorb acid mists), bolt lid tightly, and charge O<sub>2</sub> up to <strong>25–30 atm</strong> (high O<sub>2</sub> pressure ensures rapid, complete combustion). Immerse the bomb in weighed water (<code>W</code> g), stir uniformly, note initial temperature <code>t<sub>1</sub></code>, ignite with 6V battery, and record peak temperature <code>t<sub>2</sub></code>.</p>
        <div class="eq">
          <strong>Uncorrected Formula:</strong> GCV = [ (W + w)(t<sub>2</sub> &minus; t<sub>1</sub>) ] / x<br>
          <strong>With Practical Corrections:</strong> GCV = [ (W + w)(t<sub>2</sub> &minus; t<sub>1</sub> + cooling correction) &minus; (acid + fuse wire + cotton thread corrections) ] / x
        </div>
        <p><strong>Water Equivalent &amp; Why Corrections Matter:</strong> Water equivalent (<code>w</code>) is calibrated beforehand by burning a standard fuel such as <strong>benzoic acid</strong>. Every correction corrects an experimental bias: fuse wire and cotton thread combustion contribute extra heat (subtracted); nitrogen and sulphur oxidize into HNO<sub>3</sub> and H<sub>2</sub>SO<sub>4</sub> releasing extra heat of solution (subtracted); and minor heat radiates out while the thermometer climbs to <code>t<sub>2</sub></code> (cooling correction added back).</p>
      `
    },
    {
      heading: 'Additional points — Dulong’s Formula & Solved University Numerical',
      icon: '&#128221;',
      html: `
        <p><strong>Dulong’s Empirical Formula:</strong> Estimates GCV directly from elemental percentages (C, H, O, S):</p>
        <div class="eq">GCV = (1 / 100) [ 8080 C + 34500 (H &minus; O/8) + 2240 S ] &nbsp; kcal/kg</div>
        <p><strong>Solved University Problem:</strong> A coal sample contains <strong>C = 67%, H = 12%, O = 8%, N = 6%, S = 3%</strong>. Calculate GCV and NCV:</p>
        <div class="eq">
          GCV = (1/100) [ 8080(67) + 34500(12 &minus; 8/8) + 2240(3) ]<br>
          &nbsp;&nbsp;&nbsp;&nbsp;= (1/100) [ 541360 + 34500(11) + 6720 ] = [ 541360 + 379500 + 6720 ] / 100 = <strong>9275.8 kcal/kg</strong><br><br>
          NCV = GCV &minus; (0.09 &times; %H &times; 587) = 9275.8 &minus; (0.09 &times; 12 &times; 587) = 9275.8 &minus; 633.96 = <strong>8641.84 kcal/kg</strong>
        </div>
        <p><strong>Conclusion:</strong> Nitrogen gives zero calorific value, oxygen reduces available hydrogen by <code>O/8</code>, and Dulong’s formula matches Bomb Calorimeter results closely.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Primary vs Secondary fuels', 'GCV (~15 C) vs NCV', '0.09 * %H * 587', '25-30 atm O2', 'Benzoic acid w', 'Cooling/acid/fuse corrections', 'Dulong 8080 / 34500 / 2240', '9275.8 / 8641.84 kcal/kg'],
    equations: 'GCV = [(W+w)(t₂-t₁+cool) - (acid+fuse+thread)] / x | Dulong = (1/100)[8080C + 34500(H-O/8) + 2240S] | NCV = GCV - 0.09×%H×587',
    bullets: [
      'GCV exceeds NCV because 1 part H forms 9 parts steam whose condensation releases 587 kcal/kg latent heat.',
      'Bomb calorimeter: O₂ at 25–30 atm gives complete rapid combustion; 10 mL H₂O absorbs HNO₃/H₂SO₄.',
      'Corrections: add cooling loss; subtract fuse wire, cotton thread, and H₂SO₄/HNO₃ acid heats.'
    ]
  },
  memory: {
    mnemonic: 'PS-GN-BOMB',
    expansion: [
      'Primary / Secondary fuels',
      'Gross (cooled, latent added) / Net (escapes)',
      'Bomb parts: Bomb, electrodes, crucible, 2 valves, bath, stirrer, Beckmann, jacket',
      'Working: Weigh, Wire, O₂ 25 atm, Water, Fire, Read'
    ],
    story: 'Remember Dulong as three numbers on your phone PIN (8080-34500-2240) and Bomb Calorimeter corrections as money: heat lost out the wall is added back (+), while extra flame from fuse/thread/acids is subtracted (-).',
    flow: 'Weigh Sample x &rarr; 10 mL Water + 25–30 atm O₂ &rarr; Record t₁ &rarr; 6V Fire &rarr; Peak t₂ &rarr; Apply Corrections',
    revise30s: [
      'Memorize Dulong numbers: 8080 C + 34500(H - O/8) + 2240 S.',
      'Verify sample problem answer: GCV = 9275.8 kcal/kg, NCV = 8641.84 kcal/kg.',
      'Recall benzoic acid calibrates water equivalent w.'
    ]
  },
  flashcards: [
    { front: 'Why does GCV always exceed NCV for any hydrogen-containing fuel?', back: 'Hydrogen burns to water (9 parts mass per part H), which condenses at ~15 °C in GCV releasing 587 kcal/kg latent heat, whereas in real furnaces steam escapes carrying that heat away.' },
    { front: 'Why is pure O2 filled to 25-30 atm inside a Bomb Calorimeter?', back: 'High O₂ partial pressure guarantees rapid and 100% complete combustion of solid/non-volatile fuel at constant volume.' },
    { front: 'Why are acid, fuse wire, cotton thread, and cooling corrections applied?', back: 'Cooling loss during temperature rise is added back; extra heat released by fuse wire combustion, cotton thread, and HNO₃/H₂SO₄ formation is subtracted.' },
    { front: 'How is water equivalent (w) of a Bomb Calorimeter determined?', back: 'By burning a known mass of a certified standard substance such as benzoic acid of known calorific value.' }
  ],
  quiz: [
    {
      q: 'What standard substance is commonly burnt to determine the water equivalent (w) of a Bomb Calorimeter?',
      options: ['Crude coal dust', 'Benzoic acid', 'Liquid LPG', 'Benzene vapour'],
      answer: 1,
      explain: 'Pure benzoic acid has a precisely certified calorific value and is the standard calibrant for determining w.'
    },
    {
      q: 'In Dulong’s formula, which term represents the "available hydrogen" actually able to oxidize with air?',
      options: ['H + O/8', 'H - O/8', '8H - O', '0.09 × H'],
      answer: 1,
      explain: 'Fuel oxygen already combines with H/8 parts of hydrogen as moisture, leaving (H - O/8) available for exothermic combustion.'
    },
    {
      q: 'For C=67%, H=12%, O=8%, N=6%, S=3%, what are the GCV and NCV values by Dulong’s formula?',
      options: ['GCV 8641.84, NCV 9275.8 kcal/kg', 'GCV 9275.8, NCV 8641.84 kcal/kg', 'GCV 5413.6, NCV 4800 kcal/kg', 'GCV 10000, NCV 9400 kcal/kg'],
      answer: 1,
      explain: 'GCV = (541360 + 379500 + 6720)/100 = 9275.8 kcal/kg; NCV = 9275.8 - 0.09×12×587 = 8641.84 kcal/kg.'
    }
  ],
  selfTest: [
    { q: 'Distinguish Primary and Secondary fuels across Solid, Liquid, and Gas states.', a: 'Primary (natural): wood/coal, crude petroleum, natural gas; Secondary (derived): coke/charcoal, petrol/diesel, biogas/LPG/coal gas.' },
    { q: 'Define GCV and NCV and write the mathematical conversion relation between them.', a: 'GCV cools products to ~15 °C including latent heat of steam; NCV lets steam escape. NCV = GCV - 0.09 × %H × 587 kcal/kg.' },
    { q: 'Why is 10 mL water placed inside the bomb and O2 charged at 25-30 atm?', a: '10 mL water absorbs acidic vapours (HNO₃/H₂SO₄); 25–30 atm O₂ ensures rapid, complete combustion.' },
    { q: 'Give the physical reason for cooling, acid, fuse wire, and cotton thread corrections.', a: 'Cooling adds back minor radiant heat loss during ΔT; fuse, cotton thread, and N/S acid formation subtract their extraneous exothermic heat.' },
    { q: 'Write Dulong’s formula and explain how water equivalent (w) is calibrated.', a: 'GCV = (1/100)[8080C + 34500(H - O/8) + 2240S] kcal/kg; water equivalent w is calibrated by burning standard benzoic acid.' }
  ],
  commonMistakes: [
    'Adding instead of subtracting acid, fuse wire, and cotton thread corrections in the Bomb Calorimeter numerator.',
    'Forgetting the factor 0.09 × %H × 587 when converting GCV to NCV.',
    'Including Nitrogen (%N = 6%) inside Dulong’s formula — Nitrogen is non-combustible and contributes zero heat.'
  ]
});
