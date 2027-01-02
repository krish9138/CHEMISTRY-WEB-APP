window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 18,
  unit: 'Unit 3',
  code: 'U3-Q18',
  marks: 6,
  title: 'Cracking: Thermal and Fluidized-Bed Catalytic Cracking',
  keywords: 'cracking thermal liquid vapour catalytic fluidized bed FCC moving bed cyclone regenerator carbonium free radical octane 80 85 stabilizer',
  diagrams: [
    {
      title: 'Fig. 3.4: Industrial Flowsheet of Fluidized-Bed Catalytic Cracking (FCC) Plant',
      caption: 'Draw Feed, Riser, Reactor (500 C), Cyclone, Stripper, Spent & Regenerated Catalyst Pipes, Regenerator (600 C), Air Inlet, Flue Gas, Fractionator, Recycle, Condenser, Stabilizer, Gases & Petrol.',
      drawSteps: [
        'Draw Pre-heated Heavy Oil Feed mixing with Hot Regenerated Catalyst entering up the Riser into the Reactor (500 C) with top Cyclone and bottom Stripper.',
        'Connect Spent Catalyst Pipe to Regenerator (600 C) with bottom Air Inlet, top Flue Gas Outlet, and Regenerated Catalyst return standpipe.',
        'Route Reactor cracked vapours to multi-tray Fractionator with Heavy Oil Recycle loop returning to Feed.',
        'Route Fractionator overhead Petrol Vapour through Condenser into Stabilizer Column releasing Dissolved Gases (top) and Pure Cracked Petrol (bottom).'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Fluidized-bed catalytic cracking industrial flowsheet">
  <defs>
    <marker id="q18d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/>
    </marker>
    <marker id="q18d1-arrb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <pattern id="q18d1-cat" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="3" r="1.2" fill="#b45309"/>
      <circle cx="6" cy="7" r="1.2" fill="#92400e"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">FLUIDIZED-BED CATALYTIC CRACKING (FCC) — COMPLETE PLANT FLOWSHEET</text>

  <!-- Step 1: Preheated Feed -> Riser -> Reactor (500 C) + Cyclone + Stripper -->
  <g data-step="1">
    <!-- Heavy Oil Feed & Riser -->
    <path d="M 35 450 L 185 450 L 185 335" fill="none" stroke="#0f172a" stroke-width="3" class="flow-anim" marker-end="url(#q18d1-arrb)"/>
    <text x="95" y="440" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Preheated Feed</text>
    <text x="208" y="388" font-size="10" font-weight="800" fill="#b45309" transform="rotate(-90 208 388)">Riser Pipe</text>

    <!-- Reactor Vessel -->
    <rect x="135" y="135" width="125" height="200" rx="14" fill="url(#q18d1-cat)" stroke="#0f172a" stroke-width="2.5"/>
    <rect x="137" y="137" width="121" height="196" rx="12" fill="#fffbeb" opacity="0.55"/>
    <!-- Cyclone inside top of reactor -->
    <polygon points="172,152 222,152 204,195 190,195" fill="#e2e8f0" stroke="#0f172a" stroke-width="1.8"/>
    <text x="197" y="170" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">Cyclone</text>
    <text x="197" y="238" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">REACTOR</text>
    <text x="197" y="256" text-anchor="middle" font-size="11" font-weight="800" fill="#c2410c">(~500 &deg;C)</text>
    <!-- Stripper neck at bottom of reactor -->
    <rect x="172" y="335" width="50" height="32" fill="#fde68a" stroke="#0f172a" stroke-width="1.8"/>
    <text x="197" y="355" text-anchor="middle" font-size="9.5" font-weight="800" fill="#78350f">Stripper</text>
  </g>

  <!-- Step 2: Spent/Regenerated Standpipes & Regenerator (600 C) -->
  <g data-step="2">
    <!-- Spent Catalyst Standpipe to Regenerator -->
    <path d="M 222 352 L 325 352 L 325 335" fill="none" stroke="#c2410c" stroke-width="3" class="flow-anim" marker-end="url(#q18d1-arr)"/>
    <text x="275" y="344" text-anchor="middle" font-size="9.5" font-weight="800" fill="#b91c1c">Spent Catalyst</text>

    <!-- Regenerator Vessel -->
    <rect x="295" y="145" width="125" height="190" rx="14" fill="#fee2e2" stroke="#b91c1c" stroke-width="2.5"/>
    <text x="357" y="232" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991b1b">REGENERATOR</text>
    <text x="357" y="250" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">(~600 &deg;C)</text>
    <text x="357" y="272" text-anchor="middle" font-size="9.5" fill="#7f1d1d">Burns Coke Off</text>

    <!-- Air Inlet & Flue Gas -->
    <path d="M 357 385 L 357 340" stroke="#0284c7" stroke-width="2.5" marker-end="url(#q18d1-arrb)"/>
    <text x="357" y="402" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Air Inlet</text>
    <path d="M 357 145 L 357 96" stroke="#64748b" stroke-width="2.5" marker-end="url(#q18d1-arrb)"/>
    <text x="357" y="88" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">Flue Gas &uarr;</text>

    <!-- Regenerated Catalyst Standpipe back to Riser -->
    <path d="M 420 295 L 442 295 L 442 425 L 185 425 L 185 372" fill="none" stroke="#15803d" stroke-width="2.8" stroke-dasharray="6 3" class="flow-anim" marker-end="url(#q18d1-arrb)"/>
    <text x="330" y="418" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803d">Hot Regenerated Catalyst Return</text>
  </g>

  <!-- Step 3: Fractionator + Heavy Oil Recycle -->
  <g data-step="3">
    <path d="M 197 152 L 197 105 L 515 105 L 515 135" fill="none" stroke="#0f172a" stroke-width="2.8" class="flow-anim" marker-end="url(#q18d1-arrb)"/>
    <text x="275" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">Cracked Vapours</text>

    <rect x="468" y="135" width="110" height="235" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2.5"/>
    <line x1="478" y1="185" x2="548" y2="185" stroke="#0284c7" stroke-width="1.6"/>
    <line x1="498" y1="225" x2="568" y2="225" stroke="#0284c7" stroke-width="1.6"/>
    <line x1="478" y1="265" x2="548" y2="265" stroke="#0284c7" stroke-width="1.6"/>
    <line x1="498" y1="305" x2="568" y2="305" stroke="#0284c7" stroke-width="1.6"/>
    <text x="523" y="212" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">FRACTIONATING</text>
    <text x="523" y="250" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">COLUMN</text>

    <!-- Heavy Oil Recycle to Feed -->
    <path d="M 523 370 L 523 482 L 115 482 L 115 454" fill="none" stroke="#7c3aed" stroke-width="2.4" stroke-dasharray="6 4" class="flow-anim" marker-end="url(#q18d1-arrb)"/>
    <text x="345" y="498" text-anchor="middle" font-size="10.5" font-weight="800" fill="#6d28d9">Heavy Oil Recycle Loop</text>
  </g>

  <!-- Step 4: Condenser -> Stabilizer -> Gases & Pure Petrol -->
  <g data-step="4">
    <path d="M 555 135 L 555 108 L 642 108 L 642 175" fill="none" stroke="#b45309" stroke-width="2.5" marker-end="url(#q18d1-arr)"/>
    <rect x="610" y="175" width="76" height="85" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <path d="M 624 192 L 672 208 L 624 224 L 672 242" fill="none" stroke="#b45309" stroke-width="2.2"/>
    <text x="648" y="276" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Condenser</text>

    <path d="M 686 225 L 732 225" stroke="#b45309" stroke-width="2.5" marker-end="url(#q18d1-arr)"/>

    <rect x="735" y="135" width="90" height="215" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2.5"/>
    <text x="780" y="242" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">STABILIZER</text>
    <text x="780" y="260" text-anchor="middle" font-size="10" fill="#14532d">(Separates Gases)</text>

    <path d="M 780 135 L 780 86" stroke="#dc2626" stroke-width="2.4" marker-end="url(#q18d1-arrb)"/>
    <text x="780" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">Dissolved Gases (LPG)</text>

    <path d="M 780 350 L 780 415" stroke="#15803d" stroke-width="2.8" marker-end="url(#q18d1-arrb)"/>
    <rect x="712" y="420" width="142" height="36" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
    <text x="783" y="443" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">Pure Petrol (Octane 80-85)</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of Fluidized-Bed Catalytic Cracking">
  <defs>
    <marker id="q18d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: FLUIDIZED-BED CATALYTIC CRACKING (FCC)</text>
  <g data-step="1">
    <rect x="110" y="130" width="120" height="200" fill="#ffffff" stroke="#000000" stroke-width="2.5"/>
    <text x="170" y="160" text-anchor="middle" font-size="11" font-weight="800" fill="#000000">Cyclone</text>
    <text x="170" y="235" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">Reactor</text>
    <text x="170" y="255" text-anchor="middle" font-size="11" fill="#000000">500 &deg;C</text>
    <line x1="35" y1="415" x2="170" y2="415" stroke="#000000" stroke-width="2"/>
    <line x1="170" y1="415" x2="170" y2="332" stroke="#000000" stroke-width="2" marker-end="url(#q18d1s-arr)"/>
    <text x="88" y="405" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Heavy Oil</text>
  </g>
  <g data-step="2">
    <rect x="285" y="140" width="120" height="190" fill="#ffffff" stroke="#000000" stroke-width="2.5"/>
    <text x="345" y="235" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">Regenerator</text>
    <text x="345" y="255" text-anchor="middle" font-size="11" fill="#000000">600 &deg;C</text>
    <path d="M 230 310 L 283 310" stroke="#000000" stroke-width="2" marker-end="url(#q18d1s-arr)"/>
    <path d="M 390 330 L 390 385 L 170 385" fill="none" stroke="#000000" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#q18d1s-arr)"/>
    <line x1="345" y1="380" x2="345" y2="332" stroke="#000000" stroke-width="2" marker-end="url(#q18d1s-arr)"/>
    <line x1="345" y1="140" x2="345" y2="95" stroke="#000000" stroke-width="2" marker-end="url(#q18d1s-arr)"/>
    <text x="345" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Flue Gas</text>
  </g>
  <g data-step="3">
    <path d="M 170 130 L 170 95 L 510 95 L 510 130" fill="none" stroke="#000000" stroke-width="2" marker-end="url(#q18d1s-arr)"/>
    <rect x="460" y="130" width="105" height="225" fill="#ffffff" stroke="#000000" stroke-width="2.5"/>
    <text x="512" y="245" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">Fractionator</text>
    <path d="M 512 355 L 512 455 L 105 455 L 105 418" fill="none" stroke="#000000" stroke-width="1.8" stroke-dasharray="5 3" marker-end="url(#q18d1s-arr)"/>
    <text x="320" y="475" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Heavy Oil Recycle</text>
  </g>
  <g data-step="4">
    <path d="M 550 130 L 550 100 L 640 100 L 640 170" fill="none" stroke="#000000" stroke-width="2" marker-end="url(#q18d1s-arr)"/>
    <rect x="610" y="170" width="75" height="80" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="647" y="215" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Cooler</text>
    <line x1="685" y1="210" x2="730" y2="210" stroke="#000000" stroke-width="2" marker-end="url(#q18d1s-arr)"/>
    <rect x="733" y="130" width="90" height="205" fill="#ffffff" stroke="#000000" stroke-width="2.5"/>
    <text x="778" y="235" text-anchor="middle" font-size="11.5" font-weight="800" fill="#000000">Stabilizer</text>
    <line x1="778" y1="130" x2="778" y2="88" stroke="#000000" stroke-width="2" marker-end="url(#q18d1s-arr)"/>
    <text x="778" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">Gases</text>
    <line x1="778" y1="335" x2="778" y2="395" stroke="#000000" stroke-width="2" marker-end="url(#q18d1s-arr)"/>
    <text x="778" y="415" text-anchor="middle" font-size="11.5" font-weight="800" fill="#000000">Cracked Petrol</text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Cracking)',
      icon: '&#128221;',
      html: `<p><strong>Why:</strong> fractional distillation of crude gives only about 20% gasoline (straight-run), which knocks badly and needs anti-knock blending.</p>
      <div class="block-def"><strong>Cracking:</strong> decomposition of heavy high-molecular-weight compounds into simple low-molecular-weight compounds: <strong>C<sub>10</sub>H<sub>22</sub> &rarr; C<sub>5</sub>H<sub>12</sub> + C<sub>5</sub>H<sub>10</sub></strong>. Cracked gasoline knocks less than straight-run. Methods: thermal and catalytic.</div>
      <p><strong>Thermal:</strong> by temperature and pressure. <em>Liquid phase:</em> 475–530 &deg;C, 100 kg/cm<sup>2</sup>, octane 65–70. <em>Vapour phase:</em> 600–650 &deg;C, 10 kg/cm<sup>2</sup>; only low-boiling oils that can be vaporised; less time, higher octane.</p>
      <p><strong>Catalytic:</strong> catalyst alumina Al<sub>2</sub>O<sub>3</sub> or aluminium silicate Al<sub>2</sub>(SiO<sub>3</sub>)<sub>3</sub>. Methods: fixed bed and moving bed.</p>
      <p><strong>Fixed bed:</strong> heavy oil heated to 420–450 &deg;C and forced through catalytic chamber; about 40% converted to gasoline, 2–4% carbon forms and is adsorbed on the bed. Vapours go to fractionating column (heavy oil condenses), cooler (gasoline condenses with dissolved gases), stabilizer (gases removed, pure gasoline).</p>
      <p><strong>Moving (fluid) bed:</strong> finely powdered catalyst mixed with oil vapour is forced up into a large reactor; cracking near the top. A cyclone separator lets vapours pass and retains catalyst. Catalyst gets heavy with carbon, settles, and goes to a regenerator at 600 &deg;C where carbon is burnt; regenerated catalyst mixes with fresh oil vapour. Vapours go to fractionating column, cooler, stabilizer.</p>`
    },
    {
      heading: 'Additional points — Definition, Need & Thermal vs. Catalytic Mechanism',
      icon: '&#128293;',
      html: `
        <div class="block-def">
          <strong>Definition of Cracking:</strong> <strong>Cracking</strong> is the controlled thermal or catalytic decomposition of high-boiling, high-molecular-weight heavy hydrocarbons (heavy oil / gas oil) into simpler, lower-boiling, high-value hydrocarbons—predominantly <strong>petrol (gasoline)</strong> and olefinic gases:
        </div>
        <div class="eq">C<sub>10</sub>H<sub>22</sub> (Decane) &rarr; C<sub>5</sub>H<sub>12</sub> (Pentane) + C<sub>5</sub>H<sub>10</sub> (Pentene)</div>
        <p><strong>Need for Cracking:</strong> Primary fractional distillation yields only ~20% straight-run petrol, far short of motor demand, and straight-run gasoline knocks severely. Cracking maximizes petrol yield and produces branched/aromatic molecules with high anti-knock octane quality.</p>
        <p><strong>1. Thermal Cracking (Free-Radical Mechanism):</strong> Heavy gas oil or residuum is heated under pressure without any catalyst. C&ndash;C bonds cleave homolytically into reactive <strong>free radicals</strong>, producing considerable fuel gas and straight-chain olefins alongside moderate petrol. It operates in two industrial variations: (a) <strong>Liquid-Phase Thermal Cracking</strong> at <strong>475–530 &deg;C and high pressure (~100 kg/cm<sup>2</sup>)</strong>, holding cracked liquid together until cooled and yielding petrol of <strong>octane 65–70</strong>; and (b) <strong>Vapour-Phase Thermal Cracking</strong> at higher temperatures (<strong>600–650 &deg;C</strong>) and lower pressures (<strong>10–20 kg/cm<sup>2</sup></strong>) for kerosene-range feedstocks needing rapid short-residence cracking.</p>
        <p><strong>2. Catalytic Cracking (Carbonium-Ion Mechanism):</strong> Employs solid acid <strong>alumino-silicate / zeolite catalysts</strong> inside reactors at far gentler temperature and pressure. Catalytic cleavage proceeds via <strong>carbonium-ion (carbocation)</strong> intermediates that undergo rapid skeletal isomerization, cyclization, and hydrogen transfer—preferentially yielding <strong>branched iso-alkanes and aromatics</strong> while slashing sulphur impurity cleanly into H<sub>2</sub>S.</p>
      `
    },
    {
      heading: 'Additional points — Fluidized-Bed Catalytic Cracking (FCC) Working vs Moving-Bed (Fig. 3.4)',
      icon: '&#9881;',
      html: `
        <p>In <strong>Fluidized-Bed Catalytic Cracking (FCC)</strong>, finely divided alumino-silicate catalyst powder behaves exactly like a boiling fluid whenever vapour or air streams upward through it:</p>
        <ol>
          <li><strong>Reaction (Riser &amp; Reactor, ~500 &deg;C):</strong> Preheated heavy oil feed mixes with hot regenerated catalyst powder sweeping up the riser pipe into the fluidized <strong>Reactor at ~500 &deg;C</strong>, cracking instantly in seconds.</li>
          <li><strong>Cyclone Separation &amp; Stripper:</strong> Cracked vapours exit through internal top <strong>cyclones</strong> (centrifugal separators) that drop entrained catalyst fines back down. Carbon-coated spent catalyst passes through a steam <strong>stripper</strong> and spent catalyst standpipe.</li>
          <li><strong>Regeneration (Regenerator, ~600 &deg;C):</strong> Inside the <strong>Regenerator (~600 &deg;C)</strong>, compressed air blast burns off deposited coke into CO<sub>2</sub> flue gas. <strong>Why a Regenerator Is Essential:</strong> Deposited carbon rapidly poisons and blocks active catalyst pores; burning it off continuously restores catalytic activity AND supplies the exothermic heat required to drive the endothermic cracking inside the reactor! Hot regenerated catalyst circulates continuously back to the riser.</li>
          <li><strong>Fractionation, Cooling &amp; Stabilization:</strong> Cracked vapours enter the <strong>Fractionating Column</strong>; uncracked heavy bottom oil is <strong>recycled</strong> to the inlet feed. Overhead gasoline vapour condenses in a <strong>Cooler/Condenser</strong> and passes to a <strong>Stabilizer Column</strong>, releasing dissolved gases (LPG) at the top and yielding high-grade cracked petrol (<strong>octane 80–85</strong>) at the bottom.</li>
        </ol>
        <p><strong>Moving-Bed Catalytic Cracking (A Different Method):</strong> Unlike FCC where microscopic powder fluidizes in gas, Moving-Bed crackers use coarse spherical <strong>catalyst pellets</strong> that travel slowly downward by gravity through the reactor and are lifted continuously back up to a regenerator via bucket elevators or air lifts.</p>
      `
    },
    {
      heading: 'Additional points — Thermal vs Catalytic Comparison Table & Advantages',
      icon: '&#9878;',
      html: `
        <div class="table-wrap">
          <table>
            <tr><th>Feature</th><th>Thermal Cracking</th><th>Fluidized-Bed Catalytic Cracking (FCC)</th></tr>
            <tr><td><strong>Catalyst &amp; Mechanism</strong></td><td>None; <strong>Free-radical</strong> mechanism (straight olefins)</td><td><strong>Alumino-silicate</strong>; <strong>Carbonium-ion</strong> (branched &amp; aromatics)</td></tr>
            <tr><td><strong>Temp &amp; Pressure</strong></td><td>High (475–650 &deg;C, up to 100 kg/cm<sup>2</sup>)</td><td>Milder (~500 &deg;C, very low pressure 1–3 kg/cm<sup>2</sup>)</td></tr>
            <tr><td><strong>Petrol Quality &amp; Yield</strong></td><td>Lower yield; Octane 65–70; more sulphur</td><td><strong>Higher yield (~50%); Octane 80–85; low sulphur</strong></td></tr>
          </table>
        </div>
        <div class="block-adv">
          <strong>Advantages of Fluidized-Bed Catalytic Cracking:</strong> (1) Continuous operation around the clock with zero plant shutdowns for catalyst burning; (2) Uniform bed temperature preventing localized overheating or hotspots; (3) Intimate turbulence and massive surface area between fine catalyst and vapour; (4) Continuous coke burn-off regenerates active catalyst sites and supplies endothermic reaction heat; (5) Higher gasoline yield (~50%) with superior anti-knock octane rating (80–85) and much lower corrosive sulphur impurities than thermal cracking.
        </div>
        <p><strong>Conclusion:</strong> Fluidized-bed catalytic cracking safely maximizes high-octane petrol output under mild temperature and pressure conditions while sustaining continuous refinery operation through coupled reactor&ndash;regenerator circulation.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Thermal (475-530 C, 100 kg/cm2, Octane 65-70)', 'Vapour-phase (600-650 C)', 'FCC (500 C reactor / 600 C regenerator)', 'Carbonium ion vs Free radical', 'Moving-bed uses pellets', 'Octane 80-85'],
    equations: 'C₁₀H₂₂ &rarr; C₅H₁₂ + C₅H₁₀ | Reactor (~500 °C) &harr; Regenerator (~600 °C: C + O₂ &rarr; CO₂ + Heat)',
    bullets: [
      'FCC uses fine powder fluidized by vapour/air; Moving-Bed is a distinct method using falling catalyst pellets.',
      'Regenerator at 600 °C burns blocking coke off catalyst AND returns endothermic cracking heat to reactor.',
      'Catalytic cracking runs via carbonium ions (branched/aromatic, Octane 80–85); Thermal runs via free radicals.'
    ]
  },
  memory: {
    mnemonic: 'T-C, F-M',
    expansion: [
      'Thermal: liquid 500/100/65–70, vapour 625/10/higher',
      'Catalytic: Fixed 420–450 °C, 40%, 2–4% C; Moving: powder, cyclone, regenerator 600 °C',
      'Exit path: F–C–S (Fractionator → Cooler → Stabilizer)'
    ],
    story: 'Think of FCC catalyst powder riding a continuous Ferris wheel: down into the 500 °C Reactor to crack oil, getting coated in black soot, then up to the 600 °C Regenerator spa to burn soot clean and pick up fresh heat.',
    flow: 'Heavy Oil + Hot Catalyst &rarr; Riser &rarr; Reactor (500 °C) &rarr; Cyclone &rarr; Fractionator &rarr; Cooler &rarr; Stabilizer',
    revise30s: [
      'Distinguish clearly: FCC = fine fluidized powder; Moving-Bed = coarse falling pellets lifted mechanically.',
      'Quote exact temperatures: Liquid thermal 475–530 °C (100 kg/cm²), Vapour thermal 600–650 °C (10–20 kg/cm²), FCC Reactor 500 °C, Regenerator 600 °C.',
      'Remember mechanism pair: Catalytic = Carbonium ions; Thermal = Free radicals.'
    ]
  },
  flashcards: [
    { front: 'How does Fluidized-Bed Catalytic Cracking differ from Moving-Bed Cracking?', back: 'FCC suspends fine catalyst powder like a boiling fluid in gas, whereas Moving-Bed uses coarser catalyst pellets moving slowly downward by gravity and lifted to a regenerator.' },
    { front: 'Why is the Regenerator essential in FCC and at what temperature does it run?', back: 'At ~600 °C with air, it burns off surface coke blocking active catalyst sites AND supplies endothermic heat back to the ~500 °C reactor.' },
    { front: 'Contrast the chemical mechanisms of Catalytic vs Thermal cracking.', back: 'Catalytic proceeds via carbonium ions yielding branched/aromatic petrol (octane 80–85); Thermal proceeds via free radicals giving straight-chain olefins (octane 65–70).' },
    { front: 'What happens inside the Stabilizer column at the end of the FCC unit?', back: 'Dissolved light gases (LPG/propane/butane) exit overhead while pure stabilized cracked petrol is collected from the bottom.' }
  ],
  quiz: [
    {
      q: 'What are the typical operating temperatures of the FCC Reactor and Regenerator respectively?',
      options: ['100 C and 200 C', 'About 500 C and 600 C', '925 C and 1500 C', '25 C and 80 C'],
      answer: 1,
      explain: 'Cracking proceeds inside the fluidized Reactor at ~500 °C while carbon combustion occurs in the Regenerator at ~600 °C.'
    },
    {
      q: 'Why does catalytic cracking give higher-octane petrol (80-85) than thermal cracking?',
      options: ['Higher pressure breaks everything into CO2', 'It proceeds via carbonium ions favouring branched and aromatic hydrocarbons', 'It converts petrol into solid paraffin', 'It removes hydrogen completely'],
      answer: 1,
      explain: 'Carbonium-ion chemistry promotes isomerization to branched iso-alkanes and aromatics with high knock resistance.'
    },
    {
      q: 'How are entrained fine catalyst particles prevented from entering the Fractionating Column above the FCC reactor?',
      options: ['Seger cones', 'Internal Cyclone separators', 'Palm oil rollers', 'Lime-soda sludge valves'],
      answer: 1,
      explain: 'Centrifugal cyclone separators spin out solid catalyst dust back to the reactor bed while clean vapours exit.'
    }
  ],
  selfTest: [
    { q: 'Define cracking with a balanced hydrocarbon reaction and state why it is needed.', a: 'Breaking high-MW heavy hydrocarbons into lighter petrol molecules (C₁₀H₂₂ -> C₅H₁₂ + C₅H₁₀); straight-run petrol is insufficient and knocks badly.' },
    { q: 'Compare Liquid-phase and Vapour-phase Thermal cracking conditions.', a: 'Liquid phase: 475–530 °C, ~100 kg/cm², octane 65–70. Vapour phase: 600–650 °C, 10–20 kg/cm².' },
    { q: 'Explain the roles of Cyclone, Stripper, Regenerator (600 C), Fractionator, and Stabilizer in FCC.', a: 'Cyclone returns catalyst fines; Stripper removes vapours; Regenerator burns coke at 600 °C returning heat; Fractionator splits oil & recycles heavies; Stabilizer strips dissolved gases.' },
    { q: 'Differentiate between Fluidized-Bed Cracking and Moving-Bed Cracking.', a: 'FCC suspends fine catalyst powder in rising vapour/air; Moving-Bed slowly drops catalyst pellets downward and mechanically lifts them to the regenerator.' },
    { q: 'Explain why catalytic cracking produces better octane quality than thermal cracking.', a: 'Catalytic cracking follows carbonium-ion pathways favouring branched/aromatic hydrocarbons, while thermal uses free radicals yielding straight olefins.' }
  ],
  commonMistakes: [
    'Calling Fluidized-Bed and Moving-Bed "the same process" — clearly specify FCC uses fine fluid-like powder while Moving-Bed uses downward-moving pellets.',
    'Forgetting Cyclone, Stripper, Heavy Oil Recycle, Condenser, or Stabilizer on the FCC plant flowsheet.',
    'Omitting the dual role of the Regenerator (restores catalyst sites AND heats the endothermic reactor).'
  ]
});
