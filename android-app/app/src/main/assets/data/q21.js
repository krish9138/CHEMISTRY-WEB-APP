window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 21,
  unit: 'Unit 4',
  code: 'U4-Q21',
  marks: 6,
  title: 'Mechanisms of Lubrication (Hydrodynamic, Boundary & Extreme Pressure)',
  keywords: 'mechanisms lubrication hydrodynamic thick film 1000 A wedge journal bearing boundary thin film polar oiliness extreme pressure EP Cl S P FeCl2 FeS phosphide',
  diagrams: [
    {
      title: 'Fig. 4.2: Three Tribology Regimes (Hydrodynamic, Boundary, EP Solid Film) & Journal Oil Wedge',
      caption: 'Draw all three magnified asperity surfaces (Hydrodynamic >=1000 A, Boundary polar carpet, EP reacted FeCl2/FeS/phosphide) plus bottom Journal Bearing Oil Wedge.',
      drawSteps: [
        'Draw Top-Left Hydrodynamic (Thick Film): wavy metal asperities fully cushioned by >=1000 A flowing oil (coeff 0.001-0.03).',
        'Draw Top-Center Boundary (Thin Film): high load squeezes bulk oil out; oriented polar fatty-acid carpet (circle heads anchored on metal, tails out) carries load (coeff 0.05-0.15).',
        'Draw Top-Right Extreme Pressure (EP): local flash heat breaks oil; Cl/S/P additives react into dark solid FeCl2/FeS/iron phosphide films that prevent welding.',
        'Draw Bottom Journal Bearing Oil Wedge showing rotating shaft lifting off-centre as oil drags into converging wedge.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Three lubrication mechanisms and journal bearing oil wedge">
  <defs>
    <marker id="q21d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
    <marker id="q21d1-arrc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">MECHANISMS OF LUBRICATION: THICK FILM, BOUNDARY &amp; EXTREME PRESSURE (EP)</text>

  <!-- Panel 1: Hydrodynamic -->
  <g data-step="1">
    <rect x="24" y="44" width="272" height="275" rx="8" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
    <text x="160" y="68" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0369a1">1. HYDRODYNAMIC (THICK FILM)</text>
    <path d="M 48 92 L 272 92 L 272 114 L 245 124 L 215 112 L 185 124 L 155 112 L 125 124 L 95 112 L 65 124 L 48 114 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="48" y="124" width="224" height="68" fill="#bae6fd" opacity="0.8" stroke="#0284c7" stroke-width="1.5"/>
    <line x1="72" y1="158" x2="245" y2="158" stroke="#0369a1" stroke-width="2.6" class="flow-anim" marker-end="url(#q21d1-arr)"/>
    <text x="160" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Fluid Film &ge; 1000 &Aring;</text>
    <path d="M 48 228 L 272 228 L 272 200 L 245 190 L 215 202 L 185 190 L 155 202 L 125 190 L 95 202 L 65 190 L 48 200 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
    <text x="160" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Light Load, High Speed | &mu; = 0.001&ndash;0.03</text>
    <text x="160" y="272" text-anchor="middle" font-size="10.5" fill="#334155">Zero metal contact (Viscosity friction)</text>
    <text x="160" y="292" text-anchor="middle" font-size="10" fill="#0369a1">Ex: Watches, Sewing m/c, Turbines</text>
  </g>

  <!-- Panel 2: Boundary -->
  <g data-step="2">
    <rect x="314" y="44" width="272" height="275" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
    <text x="450" y="68" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5b21b6">2. BOUNDARY (THIN FILM)</text>
    <line x1="450" y1="78" x2="450" y2="104" stroke="#7c3aed" stroke-width="2.6" marker-end="url(#q21d1-arr)"/>
    <text x="492" y="94" font-size="10" font-weight="800" fill="#5b21b6">High Load</text>
    <path d="M 338 106 L 562 106 L 562 128 L 535 138 L 505 126 L 475 138 L 445 126 L 415 138 L 385 126 L 355 138 L 338 128 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Polar heads anchored on metal + tails outward -->
    <circle cx="362" cy="136" r="4" fill="#7c3aed"/><line x1="362" y1="140" x2="362" y2="156" stroke="#7c3aed" stroke-width="2"/>
    <circle cx="390" cy="134" r="4" fill="#7c3aed"/><line x1="390" y1="138" x2="390" y2="155" stroke="#7c3aed" stroke-width="2"/>
    <circle cx="420" cy="136" r="4" fill="#7c3aed"/><line x1="420" y1="140" x2="420" y2="156" stroke="#7c3aed" stroke-width="2"/>
    <circle cx="450" cy="134" r="4" fill="#7c3aed"/><line x1="450" y1="138" x2="450" y2="155" stroke="#7c3aed" stroke-width="2"/>
    <circle cx="480" cy="136" r="4" fill="#7c3aed"/><line x1="480" y1="140" x2="480" y2="156" stroke="#7c3aed" stroke-width="2"/>
    <circle cx="510" cy="134" r="4" fill="#7c3aed"/><line x1="510" y1="138" x2="510" y2="155" stroke="#7c3aed" stroke-width="2"/>
    <circle cx="538" cy="136" r="4" fill="#7c3aed"/><line x1="538" y1="140" x2="538" y2="156" stroke="#7c3aed" stroke-width="2"/>

    <circle cx="362" cy="184" r="4" fill="#c2410c"/><line x1="362" y1="180" x2="362" y2="164" stroke="#c2410c" stroke-width="2"/>
    <circle cx="390" cy="186" r="4" fill="#c2410c"/><line x1="390" y1="182" x2="390" y2="165" stroke="#c2410c" stroke-width="2"/>
    <circle cx="420" cy="184" r="4" fill="#c2410c"/><line x1="420" y1="180" x2="420" y2="164" stroke="#c2410c" stroke-width="2"/>
    <circle cx="450" cy="186" r="4" fill="#c2410c"/><line x1="450" y1="182" x2="450" y2="165" stroke="#c2410c" stroke-width="2"/>
    <circle cx="480" cy="184" r="4" fill="#c2410c"/><line x1="480" y1="180" x2="480" y2="164" stroke="#c2410c" stroke-width="2"/>
    <circle cx="510" cy="186" r="4" fill="#c2410c"/><line x1="510" y1="182" x2="510" y2="165" stroke="#c2410c" stroke-width="2"/>
    <circle cx="538" cy="184" r="4" fill="#c2410c"/><line x1="538" y1="180" x2="538" y2="164" stroke="#c2410c" stroke-width="2"/>

    <path d="M 338 228 L 562 228 L 562 192 L 535 184 L 505 196 L 475 184 L 445 196 L 415 184 L 385 196 L 355 184 L 338 192 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
    <text x="450" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">High Load, Low Speed | &mu; = 0.05&ndash;0.15</text>
    <text x="450" y="272" text-anchor="middle" font-size="10.5" fill="#334155">Polar heads adsorb; tails slide easily</text>
    <text x="450" y="292" text-anchor="middle" font-size="10" fill="#5b21b6">Needs High Oiliness (Veg/Animal/MoS<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">)</tspan></text>
  </g>

  <!-- Panel 3: Extreme Pressure -->
  <g data-step="3">
    <rect x="604" y="44" width="272" height="275" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="740" y="68" text-anchor="middle" font-size="12.5" font-weight="800" fill="#b91c1c">3. EXTREME PRESSURE (EP)</text>
    <line x1="740" y1="78" x2="740" y2="104" stroke="#dc2626" stroke-width="2.6" marker-end="url(#q21d1-arrc)"/>
    <text x="794" y="94" font-size="10" font-weight="800" fill="#b91c1c">Extreme Heat</text>
    <path d="M 628 106 L 852 106 L 852 132 L 628 132 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
    <!-- Reacted Solid Film -->
    <rect x="628" y="132" width="224" height="16" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/>
    <rect x="628" y="168" width="224" height="16" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/>
    <text x="740" y="161" text-anchor="middle" font-size="10" font-weight="800" fill="#7f1d1d">Solid FeCl<tspan dy="2" font-size="7">2</tspan><tspan dy="-2"> / FeS / Phosphide Film</tspan></text>
    <path d="M 628 228 L 852 228 L 852 184 L 628 184 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
    <text x="740" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Cl, S, P React at Hot Spots Only</text>
    <text x="740" y="272" text-anchor="middle" font-size="10.5" fill="#334155">Chlorinated esters, S-oils, TCP</text>
    <text x="740" y="292" text-anchor="middle" font-size="10" fill="#b91c1c">Ex: Hypoid gears, Wire drawing</text>
  </g>

  <!-- Step 4: Journal Bearing Oil Wedge -->
  <g data-step="4">
    <rect x="24" y="336" width="852" height="196" rx="10" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <text x="450" y="362" text-anchor="middle" font-size="13.5" font-weight="800" fill="#92400e">HYDRODYNAMIC WEDGE FORMATION IN A JOURNAL BEARING</text>

    <!-- At Rest -->
    <circle cx="155" cy="442" r="56" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5"/>
    <circle cx="155" cy="458" r="36" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
    <circle cx="155" cy="494" r="5" fill="#dc2626"/>
    <text x="155" y="462" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">AT REST</text>
    <text x="235" y="432" font-size="11" font-weight="700" fill="#0f172a">Shaft rests at bottom</text>
    <text x="235" y="452" font-size="11" fill="#b91c1c">(Boundary start/stop)</text>

    <path d="M 380 442 L 435 442" stroke="#7c3aed" stroke-width="3" marker-end="url(#q21d1-arr)"/>
    <text x="407" y="428" text-anchor="middle" font-size="10.5" font-weight="800" fill="#5b21b6">Rotates</text>

    <!-- Running with Oil Wedge -->
    <circle cx="525" cy="442" r="56" fill="#bae6fd" stroke="#0f172a" stroke-width="2.5"/>
    <circle cx="534" cy="436" r="36" fill="#475569" stroke="#0f172a" stroke-width="2"/>
    <path d="M 488 430 A 42 42 0 0 1 560 402" fill="none" stroke="#0369a1" stroke-width="2.6" class="flow-anim" marker-end="url(#q21d1-arr)"/>
    <text x="534" y="440" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">FLOATS</text>
    <text x="610" y="418" font-size="11.5" font-weight="800" fill="#0369a1">Converging Oil Wedge:</text>
    <text x="610" y="438" font-size="11" fill="#334155">&bull; Dragged oil enters narrowing gap</text>
    <text x="610" y="458" font-size="11" fill="#334155">&bull; Hydrodynamic pressure lifts shaft</text>
    <text x="610" y="478" font-size="11" fill="#334155">&bull; Shaft floats off-centre smoothly!</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of lubrication mechanisms">
  <defs>
    <marker id="q21d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: THREE LUBRICATION MECHANISMS &amp; OIL WEDGE</text>
  <g data-step="1">
    <rect x="35" y="70" width="255" height="235" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="162" y="100" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">1. HYDRODYNAMIC</text>
    <rect x="65" y="125" width="195" height="25" fill="#cbd5e1" stroke="#000000" stroke-width="1.8"/>
    <rect x="65" y="150" width="195" height="45" fill="#ffffff" stroke="#000000" stroke-width="1.5"/>
    <text x="162" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Film &ge; 1000 &Aring;</text>
    <rect x="65" y="195" width="195" height="25" fill="#cbd5e1" stroke="#000000" stroke-width="1.8"/>
    <text x="162" y="260" text-anchor="middle" font-size="11" fill="#000000">Light Load, High Speed</text>
  </g>
  <g data-step="2">
    <rect x="320" y="70" width="255" height="235" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="447" y="100" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">2. BOUNDARY (THIN)</text>
    <rect x="350" y="125" width="195" height="25" fill="#cbd5e1" stroke="#000000" stroke-width="1.8"/>
    <line x1="370" y1="150" x2="370" y2="168" stroke="#000000" stroke-width="2"/>
    <line x1="410" y1="150" x2="410" y2="168" stroke="#000000" stroke-width="2"/>
    <line x1="450" y1="150" x2="450" y2="168" stroke="#000000" stroke-width="2"/>
    <line x1="490" y1="150" x2="490" y2="168" stroke="#000000" stroke-width="2"/>
    <line x1="525" y1="150" x2="525" y2="168" stroke="#000000" stroke-width="2"/>
    <rect x="350" y="195" width="195" height="25" fill="#cbd5e1" stroke="#000000" stroke-width="1.8"/>
    <text x="447" y="185" text-anchor="middle" font-size="10.5" font-weight="700" fill="#000000">Polar Adsorbed Layer</text>
    <text x="447" y="260" text-anchor="middle" font-size="11" fill="#000000">High Load, Low Speed</text>
  </g>
  <g data-step="3">
    <rect x="605" y="70" width="255" height="235" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="732" y="100" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">3. EXTREME PRESSURE</text>
    <rect x="635" y="125" width="195" height="25" fill="#cbd5e1" stroke="#000000" stroke-width="1.8"/>
    <rect x="635" y="150" width="195" height="12" fill="#000000"/>
    <rect x="635" y="183" width="195" height="12" fill="#000000"/>
    <rect x="635" y="195" width="195" height="25" fill="#cbd5e1" stroke="#000000" stroke-width="1.8"/>
    <text x="732" y="177" text-anchor="middle" font-size="10.5" font-weight="800" fill="#000000">FeCl<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2"> / FeS / Phosphide</tspan></text>
    <text x="732" y="260" text-anchor="middle" font-size="11" fill="#000000">Very High Load &amp; Heat</text>
  </g>
  <g data-step="4">
    <rect x="35" y="330" width="825" height="175" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="447" y="362" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">JOURNAL BEARING WEDGE ACTION</text>
    <circle cx="250" cy="435" r="45" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <circle cx="250" cy="450" r="28" fill="#cbd5e1" stroke="#000000" stroke-width="2"/>
    <text x="250" y="454" text-anchor="middle" font-size="10" font-weight="700" fill="#000000">Rest</text>
    <line x1="335" y1="435" x2="410" y2="435" stroke="#000000" stroke-width="2" marker-end="url(#q21d1s-arr)"/>
    <circle cx="520" cy="435" r="45" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <circle cx="528" cy="430" r="28" fill="#cbd5e1" stroke="#000000" stroke-width="2"/>
    <text x="528" y="434" text-anchor="middle" font-size="10" font-weight="700" fill="#000000">Lifted</text>
    <text x="680" y="440" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Oil Wedge Builds Pressure</text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Mechanisms of Lubrication)',
      icon: '&#128221;',
      html: `<p><strong>Three:</strong> fluid film (hydrodynamic), boundary (thin film), extreme pressure.</p>
      <p><strong>Fluid film:</strong> lubricant covers surface irregularities as a thick layer; no direct contact; friction much reduced and depends on film thickness and viscosity. In a shaft at fair speed the film covers all irregularities; resistance is only the internal resistance of the lubricant. Lubricant must have minimum adequate viscosity under working conditions. Used in watches, clocks, guns, sewing machines, scientific instruments; petroleum oil blended with long-chain hydrocarbons.</p>
      <p><strong>Boundary:</strong> used when a continuous film cannot persist (very high load or very low viscosity). Lubricant is adsorbed physically, chemically or both on the metals, which come very close but are separated by a very thin boundary layer carrying the load; some react to form a metal soap film. Friction is reduced by oiliness; animal and vegetable oils have more oiliness than petroleum oil; effectiveness depends on oiliness, set by structure and chemical properties.</p>
      <p><strong>Extreme pressure:</strong> at very high pressure and speed, high local temperature makes liquid lubricants fail to stick, decompose or vaporise. Extreme pressure additives (organic compounds with Cl, S, P) are added to mineral oil; at high temperature they react with metal forming durable solid films of chlorides, sulphides or phosphides with high melting points.</p>`
    },
    {
      heading: 'Additional points — Hydrodynamic (Thick-Film) & Boundary (Thin-Film) Mechanisms (Fig. 4.2)',
      icon: '&#128167;',
      html: `
        <p><strong>Introduction:</strong> Depending on applied shaft load, sliding speed, surface roughness, and lubricant chemistry, industrial bearings operate under three distinct lubrication mechanisms—often transitioning smoothly from boundary at startup to hydrodynamic at rated speed, or relying on extreme-pressure chemical reaction under shock overloads:</p>
        <ol>
          <li><strong>Hydrodynamic (Thick-Film / Fluid-Film) Lubrication:</strong> The moving metal surfaces remain completely separated by a continuous, pressurized liquid oil film at least <strong>1000 &Aring;</strong> thick (0.1 &mu;m to several &mu;m) that covers all microscopic surface asperities. <strong>Wedge Formation in a Journal Bearing:</strong> When stationary (at rest), a horizontal rotating shaft squeezes oil out and rests on the bottom bearing brass. As rotation accelerates, the moving shaft surface drags viscous oil into the narrowing converging wedge below it; fluid pressure surges sharply inside that wedge and physically lifts the journal slightly off-centre onto a self-sustaining hydrodynamic cushion (Fig. 4.2). Since zero solid-to-solid contact occurs, drag arises solely from internal viscous shear between liquid layers (coefficient of friction <strong>&mu; &asymp; 0.001–0.03</strong>). <strong>Conditions &amp; Lubricants:</strong> Light-to-moderate load and high continuous speed—watches, clocks, sewing machines, turbines, and engine crankshaft bearings using refined mineral oils blended with antioxidants and VI improvers.</li>
          <li><strong>Boundary (Thin-Film) Lubrication:</strong> Whenever a machine operates under <strong>high load, very low speed, low oil viscosity, or frequent start/stop cycles</strong>, hydrodynamic wedge pressure collapses and bulk liquid squeezes away so asperities approach within nanometres. Protection then shifts to a monomolecular or few-layer film of strongly adsorbed polar molecules (long-chain fatty acids, metallic soaps, or fatty esters). <strong>Role of the Polar Group:</strong> Each surfactant-like molecule carries a polar hydrophilic/acidic head (<code>&minus;COOH</code> or ester) that binds tenaciously via physical/chemical adsorption onto metallic oxides, while long flexible nonpolar hydrocarbon tails extend outward parallel to each other like plush carpet bristles, letting mating carpets glide easily (<strong>&mu; &asymp; 0.05–0.15</strong>). High <strong>oiliness</strong> (tenacity to stick under squeeze pressure) is paramount here—supplied by vegetable oils, animal oils, blended fatty esters, or layered solids (graphite, MoS<sub>2</sub>).</li>
        </ol>
      `
    },
    {
      heading: 'Additional points — Extreme Pressure (EP) Lubrication & Comparison Table',
      icon: '&#9889;',
      html: `
        <p><strong>3. Extreme Pressure (EP) Lubrication:</strong> When machine components experience <strong>extremely high contact pressures combined with rapid sliding speeds</strong>—as in automotive hypoid differential gears, heavy rolling mills, metal cutting, and high-speed wire drawing—intense local flash heat vaporizes, decomposes, or melts ordinary mineral oils and adsorbed boundary films cleanly away. Without intervention, colliding bare metal asperities instantly cold-weld and tear catastrophically (scuffing and seizure).</p>
        <p><strong>Chemical Mechanism of Cl, S, and P EP Additives:</strong> To protect these severe zones, heavy-duty gear oils are blended with reactive organic <strong>EP additives containing active Chlorine, Sulphur, or Phosphorus</strong>—chiefly <strong>chlorinated esters, sulphurised mineral/fatty oils, and tricresyl phosphate (TCP)</strong>. Crucially, these additives remain chemically harmless to gears at normal bulk sump temperatures and activate <strong>exclusively at microscopic high-temperature flash hot spots</strong>. There they react rapidly with exposed hot iron to form tough, inorganic, high-melting solid films of <strong>ferrous/ferric chloride (FeCl<sub>2</sub>), iron sulphide (FeS), or iron phosphide</strong> coating only the peak asperities. These solid sacrificial films shear laterally under load cleanly before steel surfaces can weld together.</p>
        <div class="table-wrap">
          <table>
            <tr><th>Feature</th><th>Hydrodynamic (Thick Film)</th><th>Boundary (Thin Film)</th><th>Extreme Pressure (EP)</th></tr>
            <tr><td><strong>Nature of Film</strong></td><td>Continuous liquid wedge (&ge; 1000 &Aring;)</td><td>Adsorbed polar molecular carpet</td><td>Reacted solid inorganic film (FeCl<sub>2</sub>, FeS, phosphide)</td></tr>
            <tr><td><strong>Operating Load &amp; Speed</strong></td><td>Light–moderate load, high speed</td><td>High load, low speed, start/stop</td><td>Extreme shock pressure &amp; local flash heat</td></tr>
            <tr><td><strong>Friction Coefficient (&mu;)</strong></td><td><strong>0.001–0.03</strong> (pure fluid viscosity)</td><td>0.05–0.15 (governed by oiliness)</td><td>Low shear solid barrier preventing seizure</td></tr>
            <tr><td><strong>Lubricants / Applications</strong></td><td>Blended mineral oils (watches, turbines)</td><td>Veg/animal oils, graphite, MoS<sub>2</sub> (heavy bearings)</td><td>Chlorinated esters, S-oils, TCP (hypoid gears, cutting)</td></tr>
          </table>
        </div>
        <p><strong>Conclusion:</strong> Engineering equipment requires matching thick hydrodynamic mineral films for high-speed rotation, high-oiliness polar boundary films for starts/heavy slow shafts, and reactive Cl/S/P EP additives against shock gear welding.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Hydrodynamic >= 1000 A', 'Oil wedge lifts shaft', 'Boundary (polar heads anchor, tails out)', 'Oiliness', 'EP (Cl, S, P -> FeCl2, FeS, phosphide)', 'Hypoid gears'],
    equations: 'Hydrodynamic (&mu; 0.001-0.03, Oil Wedge) &rarr; Boundary (&mu; 0.05-0.15, Polar Adsorbed Film) &rarr; EP (Hot-spot Cl/S/P &rarr; FeCl₂ / FeS / Phosphide)',
    bullets: [
      'Hydrodynamic oil wedge pressure floats the rotating shaft off-centre cleanly with zero metal contact.',
      'Boundary needs high oiliness: polar acid heads stick to metal while hydrocarbon tails slide smoothly.',
      'EP additives (chlorinated esters, sulphurised oils, TCP) react strictly at high-temp hot spots to form FeCl₂/FeS/phosphide.'
    ]
  },
  memory: {
    mnemonic: 'THICK-THIN-TOUGH',
    expansion: [
      'Thick: no contact, viscosity, watches/guns/sewing',
      'Thin: high load, adsorbed, oiliness, soap',
      'Tough: high P + speed, Cl-S-P additives, high m.p. film'
    ],
    story: 'Think of Hydrodynamic as hydroplaning smoothly over a thick puddle (1000 Å), Boundary as velvety grass hairs anchored by roots onto metal, and EP as emergency armor plating welded strictly at sizzling hot spots.',
    flow: 'At Rest (Boundary) &rarr; Speed Builds Oil Wedge (Hydrodynamic) &rarr; Extreme Shock Hot Spot (EP Cl/S/P Film)',
    revise30s: [
      'Quote exact friction ranges: Hydrodynamic = 0.001–0.03; Boundary = 0.05–0.15.',
      'Name 3 EP chemicals: chlorinated esters, sulphurised oils, tricresyl phosphate -> FeCl₂, FeS, iron phosphide.',
      'Draw the shaft resting at bottom -> floating off-centre in the oil wedge.'
    ]
  },
  flashcards: [
    { front: 'Explain how a hydrodynamic oil wedge supports a rotating journal bearing.', back: 'At rest the shaft contacts the bottom; rotation drags oil into the narrowing wedge gap, building hydrodynamic pressure that lifts the shaft slightly off-centre.' },
    { front: 'How does the polar group structure work in Boundary lubrication?', back: 'The polar head attaches strongly to the metal surface while nonpolar hydrocarbon tails point outward, creating a low-shear slippery carpet.' },
    { front: 'Name three EP additive classes and the solid films they produce at hot spots.', back: 'Chlorinated esters, sulphurised oils, and tricresyl phosphate react at hot asperities to form solid FeCl₂, FeS, and iron phosphide.' },
    { front: 'Give typical coefficients of friction and operating regimes for Hydrodynamic vs Boundary.', back: 'Hydrodynamic: mu ~ 0.001–0.03 (light load, high speed, >=1000 Å). Boundary: mu ~ 0.05–0.15 (high load, low speed, start/stop).' }
  ],
  quiz: [
    {
      q: 'What is the role of polar heads and hydrocarbon tails in Boundary (thin-film) lubrication?',
      options: ['Heads evaporate while tails dissolve steel', 'Polar heads anchor onto metal while nonpolar tails orient outward forming a slippery monolayer carpet', 'They build a 1000 A thick hydrodynamic wedge', 'They form explosive methane'],
      answer: 1,
      explain: 'Adsorbed polar ends cling tightly to metal oxides while nonpolar tails slide smoothly past each other.'
    },
    {
      q: 'Where do Extreme Pressure (EP) additives containing Cl, S, or P react chemically inside a gearbox?',
      options: ['Everywhere inside the cold sump', 'Only at microscopic high-temperature hot spots to form FeCl2, FeS, or iron phosphide', 'Inside the water cooling tank', 'Never — they stay purely unreactive'],
      answer: 1,
      explain: 'EP additives trigger strictly under extreme local flash temperatures at contacting gear asperities.'
    },
    {
      q: 'Which lubrication regime shows the lowest coefficient of friction (0.001-0.03) and zero metal contact?',
      options: ['Extreme pressure lubrication', 'Boundary lubrication', 'Hydrodynamic (thick-film) lubrication', 'Dry sliding'],
      answer: 2,
      explain: 'With film >=1000 Å separating all asperities, drag arises solely from fluid viscosity.'
    }
  ],
  selfTest: [
    { q: 'Explain hydrodynamic lubrication, journal oil-wedge lift, film thickness, and friction coefficient.', a: 'Continuous >=1000 Å fluid film separates asperities via wedge pressure lifting rotating shaft off-centre; mu = 0.001-0.03 (light load, high speed).' },
    { q: 'When does boundary lubrication arise, and how do polar molecules protect surfaces?', a: 'At high load, low speed, or start/stop; polar heads anchor onto metal with tails outward forming a thin carpet (mu = 0.05-0.15), needing high oiliness.' },
    { q: 'Why do ordinary oils fail in hypoid gears, and how do EP additives solve this?', a: 'Flash heat vaporizes normal oil; Cl/S/P additives (chlorinated esters, sulphurised oils, TCP) react strictly at hot spots to form high-MP FeCl₂, FeS, or iron phosphide films.' },
    { q: 'Compare Hydrodynamic, Boundary, and EP mechanisms in a structured table.', a: 'Hydrodynamic (thick wedge, light load, mu 0.001-0.03), Boundary (adsorbed polar carpet, high load/start-stop, mu 0.05-0.15), EP (reacted solid film, extreme heat/load).' },
    { q: 'Give two practical machine examples each for Hydrodynamic, Boundary, and EP lubrication.', a: 'Hydrodynamic: watches, turbines; Boundary: heavy start/stop bearings, gears; EP: hypoid gears, wire drawing/metal cutting.' }
  ],
  commonMistakes: [
    'Drawing polar molecules upside down — the polar circle head touches metal, and hydrocarbon tails face the gap.',
    'Saying EP additives react in cold bulk oil — they react ONLY at local high-temperature hot spots.',
    'Forgetting the journal bearing oil-wedge lift (shaft floats slightly off-centre).'
  ]
});
