window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 11,
  unit: 'Unit 2',
  code: 'U2-Q11',
  marks: 6,
  title: 'Material Selection for Corrosion Control',
  keywords: 'material selection corrosion galvanic series ladder stainless steel passive Cr2O3 pure metals environment chart monel inconel hastelloy duralumin alclad annealing',
  diagrams: [
    {
      title: 'Fig. 2.6: Galvanic Series Ladder & Self-Healing Passive Film on Stainless Steel',
      caption: 'Draw the Active-to-Noble Galvanic Series ladder alongside the 18-8 Stainless Steel Cr2O3 passive-film shield and environment matching bars.',
      drawSteps: [
        'Draw the left vertical Galvanic Series ladder from Active/Anodic (Mg, Zn, Al, Mild Steel) at top to Noble/Cathodic (SS, Ti, Au, Pt) at bottom.',
        'Draw the middle cutaway of 18-8 Stainless Steel (Fe + >12% Cr + Ni) protected by a dense self-healing Cr2O3 barrier layer.',
        'Show wavy corrosive arrows (O2, acids, moisture) bouncing off the Cr2O3 film with the equation 4Cr + 3O2 -> 2Cr2O3.',
        'Draw the right summary panel mapping Environments (Oxidising acid, Reducing acid, Alkalis, Seawater) to ideal alloys.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Galvanic series ladder and stainless steel passive Cr2O3 film">
  <defs>
    <marker id="q11d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
    </marker>
    <marker id="q11d1-arrc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="28" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">MATERIAL SELECTION: GALVANIC SERIES LADDER &amp; PASSIVE Cr<tspan dy="2" font-size="10">2</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="10">3</tspan><tspan dy="-2"> BARRIER</tspan></text>

  <!-- Step 1: Galvanic Series Ladder -->
  <g data-step="1">
    <rect x="28" y="55" width="255" height="475" rx="10" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
    <text x="155" y="80" text-anchor="middle" font-size="13.5" font-weight="800" fill="#9a3412">GALVANIC SERIES LADDER</text>
    <rect x="52" y="96" width="206" height="32" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
    <text x="155" y="116" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">ANODIC / ACTIVE (Corrodes)</text>

    <rect x="75" y="138" width="160" height="28" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="155" y="156" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Magnesium (Mg) &amp; Alloys</text>
    <rect x="75" y="172" width="160" height="28" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="155" y="190" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Zinc (Zn) &amp; Galvanized</text>
    <rect x="75" y="206" width="160" height="28" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="155" y="224" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Aluminium (Alclad)</text>
    <rect x="75" y="240" width="160" height="28" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="155" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Mild Steel / Cast Iron</text>
    <rect x="75" y="274" width="160" height="28" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="155" y="292" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Lead (Pb) &amp; Tin (Sn)</text>
    <rect x="75" y="308" width="160" height="28" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="155" y="326" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Brass / Copper / Cupronickel</text>
    <rect x="75" y="342" width="160" height="28" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="155" y="360" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Nickel / Monel / Inconel</text>
    <rect x="75" y="376" width="160" height="28" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="155" y="394" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Stainless Steel (Passive)</text>
    <rect x="75" y="410" width="160" height="28" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="155" y="428" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Titanium (Ti)</text>
    <rect x="75" y="444" width="160" height="28" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="155" y="462" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Gold (Au) &amp; Platinum (Pt)</text>

    <rect x="52" y="482" width="206" height="32" rx="5" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
    <text x="155" y="502" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">CATHODIC / NOBLE (Resists)</text>

    <line x1="48" y1="150" x2="48" y2="465" stroke="#0f172a" stroke-width="2" marker-end="url(#q11d1-arrc)"/>
  </g>

  <!-- Step 2 & 3: Passive Film on Stainless Steel -->
  <g data-step="2">
    <rect x="300" y="55" width="295" height="475" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>
    <text x="447" y="80" text-anchor="middle" font-size="13.5" font-weight="800" fill="#14532d">PASSIVITY (18-8 STAINLESS STEEL)</text>

    <rect x="330" y="275" width="235" height="115" fill="#cbd5e1" stroke="#0f172a" stroke-width="2.2"/>
    <text x="447" y="325" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">18-8 Stainless Steel Alloy</text>
    <text x="447" y="348" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">(Fe + &gt;12% Cr [18%] + 8% Ni)</text>

    <rect x="330" y="242" width="235" height="33" fill="#86efac" stroke="#15803d" stroke-width="2"/>
    <text x="447" y="263" text-anchor="middle" font-size="12" font-weight="800" fill="#14532d">Self-Healing Cr<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="9">3</tspan><tspan dy="-2"> Barrier</tspan></text>
  </g>

  <g data-step="3">
    <path d="M 365 135 Q 355 180 375 234" fill="none" stroke="#c2410c" stroke-width="2.2" class="flow-anim" marker-end="url(#q11d1-arr)"/>
    <path d="M 447 135 Q 437 180 447 234" fill="none" stroke="#c2410c" stroke-width="2.2" class="flow-anim" marker-end="url(#q11d1-arr)"/>
    <path d="M 528 135 Q 538 180 518 234" fill="none" stroke="#c2410c" stroke-width="2.2" class="flow-anim" marker-end="url(#q11d1-arr)"/>
    <text x="447" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">Corrosive Media (HNO<tspan dy="2" font-size="8">3</tspan><tspan dy="-2">, Air, H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O)</tspan></text>

    <rect x="320" y="410" width="255" height="102" rx="6" fill="#ffffff" stroke="#86efac" stroke-width="1.5"/>
    <text x="447" y="434" text-anchor="middle" font-size="12.5" font-weight="800" fill="#14532d">4Cr + 3O<tspan dy="2" font-size="9">2</tspan><tspan dy="-2"> &rarr; 2Cr</tspan><tspan dy="2" font-size="9">2</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="9">3</tspan></text>
    <text x="334" y="460" font-size="11" fill="#334155">&bull; Thin, continuous &amp; self-healing film</text>
    <text x="334" y="480" font-size="11" fill="#334155">&bull; Other passive metals: <tspan font-weight="800" fill="#0f172a">Al, Ti, Cr</tspan></text>
    <text x="334" y="500" font-size="11" fill="#334155">&bull; Duralumin clad with pure Al = <tspan font-weight="800" fill="#0f172a">Alclad</tspan></text>
  </g>

  <!-- Step 4: Environment Chart Panel -->
  <g data-step="4">
    <rect x="612" y="55" width="262" height="475" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <text x="743" y="80" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">ENVIRONMENT MATCH CHART</text>

    <rect x="626" y="102" width="234" height="68" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="636" y="122" font-size="11.5" font-weight="800" fill="#b91c1c">Oxidising Acids (HNO<tspan dy="2" font-size="8">3</tspan><tspan dy="-2">)</tspan></text>
    <text x="636" y="142" font-size="11.5" font-weight="700" fill="#0f172a">&rarr; Stainless Steel, Al, Ti</text>
    <text x="636" y="159" font-size="10.5" fill="#475569">Maintains protective passive oxide</text>

    <rect x="626" y="182" width="234" height="68" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="636" y="202" font-size="11.5" font-weight="800" fill="#9a3412">Reducing Acids (dil. H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" font-size="8">4</tspan><tspan dy="-2">/HCl)</tspan></text>
    <text x="636" y="222" font-size="11.5" font-weight="700" fill="#0f172a">&rarr; Lead (Pb), Monel, Hastelloy</text>
    <text x="636" y="239" font-size="10.5" fill="#475569">Pb forms insoluble PbSO<tspan dy="2" font-size="8">4</tspan><tspan dy="-2"> coat</tspan></text>

    <rect x="626" y="262" width="234" height="68" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="636" y="282" font-size="11.5" font-weight="800" fill="#7c3aed">Caustic Alkalis (NaOH)</text>
    <text x="636" y="302" font-size="11.5" font-weight="700" fill="#0f172a">&rarr; Nickel, Cast Iron, Steel</text>
    <text x="636" y="319" font-size="10.5" fill="#b91c1c">AVOID Al and Zn (amphoteric!)</text>

    <rect x="626" y="342" width="234" height="68" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="636" y="362" font-size="11.5" font-weight="800" fill="#0369a1">Seawater / Marine</text>
    <text x="636" y="382" font-size="11.5" font-weight="700" fill="#0f172a">&rarr; Titanium, Cupronickel, Monel</text>
    <text x="636" y="399" font-size="10.5" fill="#475569">Resists chloride pitting &amp; biofouling</text>

    <rect x="626" y="422" width="234" height="88" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="636" y="442" font-size="11.5" font-weight="800" fill="#15803d">Non-Metallic Linings</text>
    <text x="636" y="462" font-size="11.5" font-weight="700" fill="#0f172a">&rarr; PVC, PTFE, FRP, Glass, Rubber</text>
    <text x="636" y="482" font-size="10.5" fill="#475569">Total chemical immunity in strong</text>
    <text x="636" y="497" font-size="10.5" fill="#475569">acids, salts &amp; brine tanks.</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of galvanic series and passive Cr2O3 film">
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="32" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: GALVANIC SERIES &amp; PASSIVE Cr<tspan dy="2" font-size="10">2</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="10">3</tspan><tspan dy="-2"> FILM</tspan></text>
  <g data-step="1">
    <rect x="45" y="75" width="245" height="430" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="167" y="106" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">GALVANIC SERIES</text>
    <text x="167" y="138" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">ANODIC / ACTIVE (Top)</text>
    <text x="167" y="175" text-anchor="middle" font-size="12" fill="#000000">Mg &rarr; Zn &rarr; Al &rarr; Fe</text>
    <text x="167" y="235" text-anchor="middle" font-size="12" fill="#000000">Pb &rarr; Sn &rarr; Brass &rarr; Cu</text>
    <text x="167" y="295" text-anchor="middle" font-size="12" fill="#000000">Ni &rarr; Monel &rarr; SS (Passive)</text>
    <text x="167" y="355" text-anchor="middle" font-size="12" fill="#000000">Ti &rarr; Au &rarr; Pt</text>
    <text x="167" y="455" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">CATHODIC / NOBLE (Bottom)</text>
  </g>
  <g data-step="2">
    <rect x="315" y="75" width="265" height="430" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="447" y="106" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">PASSIVE FILM</text>
    <rect x="345" y="210" width="205" height="28" fill="#e2e8f0" stroke="#000000" stroke-width="2"/>
    <text x="447" y="229" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">Cr<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="8">3</tspan><tspan dy="-2"> Film</tspan></text>
    <rect x="345" y="238" width="205" height="90" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="447" y="288" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">18-8 Stainless Steel</text>
    <text x="447" y="385" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">4Cr + 3O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> &rarr; 2Cr</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="8">3</tspan></text>
  </g>
  <g data-step="3">
    <rect x="605" y="75" width="255" height="430" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="732" y="106" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">ENVIRONMENT CHART</text>
    <text x="620" y="165" font-size="12" font-weight="700" fill="#000000">HNO<tspan dy="2" font-size="8">3</tspan><tspan dy="-2">: SS, Al, Ti</tspan></text>
    <text x="620" y="225" font-size="12" font-weight="700" fill="#000000">Dil. H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">SO</tspan><tspan dy="2" font-size="8">4</tspan><tspan dy="-2">: Pb, Monel, Hastelloy</tspan></text>
    <text x="620" y="285" font-size="12" font-weight="700" fill="#000000">Alkalis: Ni, Fe (No Al, Zn!)</text>
    <text x="620" y="345" font-size="12" font-weight="700" fill="#000000">Seawater: Ti, Cupronickel</text>
    <text x="620" y="405" font-size="12" font-weight="700" fill="#000000">Linings: PVC, PTFE, FRP, Glass</text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Material Selection)',
      icon: '&#128221;',
      html: `<p><strong>Pure metal:</strong> choose not only on cost but on chemical properties and environment; metal should be as pure as possible because a very small impurity may cause corrosion.</p>
      <p><strong>Alloy:</strong> corrosion resistance and strength of many metals improve by alloying, e.g. stainless steel.</p>
      <p><strong>Protective coating:</strong> applied on base metal; metallic coatings by hot dipping, metal cladding, cementation, electroplating.</p>`
    },
    {
      heading: 'Additional points — Principle, Need & Systematic Material Selection Steps',
      icon: '&#128269;',
      html: `
        <div class="block-def">
          <strong>Principle:</strong> <strong>Material selection for corrosion control</strong> chooses a pure metal, corrosion-resistant alloy, or inert non-metallic lining whose thermodynamic nobility or passive surface barrier matches the exact service environment while optimizing <strong>mechanical strength, fabricability, availability, and total life-cycle cost</strong>.
        </div>
        <p><strong>Why Systematic Selection Is Needed:</strong> No single engineering material resists every acid, alkali, gas, and salt simultaneously. Selecting ordinary mild steel purely for low initial price causes early perforation, spoiled product batches, and dangerous leaks. Instead, design engineers execute five structured selection steps: (1) thoroughly profile the corrosive medium, concentration, operating temperature, aeration, and fluid velocity; (2) shortlist candidate resistant metals, alloys, or linings; (3) check <strong>galvanic compatibility</strong> with connected hardware; (4) calculate <strong>total life-cycle cost</strong> (capital cost + expected replacements + plant downtime); and (5) perform laboratory or field coupon exposure tests before full plant fabrication.</p>
      `
    },
    {
      heading: 'Additional points — Six Material Strategies: Pure Metals, Alloying, Passivity, Galvanic & Non-Metals',
      icon: '&#9881;',
      html: `
        <ol>
          <li><strong>Use of Pure Metals:</strong> Trace metallic or non-metallic impurities embedded inside commercial metals act as cathodic nuclei, initiating countless tiny local galvanic cells that eat away the matrix. Refining to ultra-pure grades eliminates these cells—for example, <strong>99.99% pure Aluminium</strong> resists atmospheric and chemical attack remarkably well. However, pure metals are generally too soft, ductile, and costly for high-pressure vessels.</li>
          <li><strong>Alloying &amp; Self-Healing Passivation:</strong> Controlled alloying creates uniform solid solutions or dense protective oxide films. Adding <strong>more than 12% Chromium</strong> to iron yields stainless steel—most notably <strong>18-8 stainless steel (18% Cr, 8% Ni)</strong>—which spontaneously builds an ultra-thin, transparent, self-healing chromium oxide layer in oxidising conditions:
            <div class="eq">4Cr + 3O<sub>2</sub> &rarr; 2Cr<sub>2</sub>O<sub>3</sub> &nbsp; (adherent, continuous, self-repairing passive barrier)</div>
            Additions of <strong>Nickel (Ni) and Molybdenum (Mo)</strong> enhance resistance to crevice and chloride pitting corrosion. Key industrial alloys include <strong>Monel</strong> (Ni&ndash;Cu alloy resisting alkalis, seawater, and many non-oxidising acids), <strong>Inconel</strong> (Ni&ndash;Cr&ndash;Fe resisting high-temperature furnace gases), <strong>Hastelloy</strong> (Ni&ndash;Mo alloys for strong HCl/H<sub>2</sub>SO<sub>4</sub>), <strong>Cupronickel</strong> (marine condenser tubes), and <strong>Alclad</strong> (high-strength Duralumin alloy core clad between thin layers of corrosion-resistant pure aluminium).</li>
          <li><strong>Natural Passivity:</strong> Active metals such as <strong>Aluminium (Al), Titanium (Ti), and Chromium (Cr)</strong> become naturally passive in air or oxidising acids by instantly sealing their surfaces with compact Al<sub>2</sub>O<sub>3</sub>, TiO<sub>2</sub>, or Cr<sub>2</sub>O<sub>3</sub> barriers (Fig. 2.6).</li>
          <li><strong>Galvanic Series Guidance:</strong> Consult the empirical galvanic ladder to pick noble alloys or narrowly spaced metal pairs whenever assemblies require multi-metal fasteners.</li>
          <li><strong>Stress-Relieving Heat Treatment (Annealing):</strong> Mechanical rolling, riveting, and welding trap high residual strain energy in grains, turning stressed bands anodic. <strong>Annealing</strong> homogenizes microstructure and removes stress-corrosion susceptibility.</li>
          <li><strong>Non-Metallic Materials &amp; Chemical Linings:</strong> When highly corrosive acids, brines, or solvents overpower economical metals, engineers line steel shells or construct piping directly from inert non-metals: <strong>PVC, PTFE (Teflon), Fibreglass Reinforced Plastic (FRP), borosilicate glass, and acid-proof rubber linings</strong>.</li>
        </ol>
      `
    },
    {
      heading: 'Additional points — Environment-to-Material Selection Table & Engineering Factors',
      icon: '&#9878;',
      html: `
        <div class="table-wrap">
          <table>
            <tr><th>Corrosive Environment</th><th>Recommended Materials</th><th>Avoid / Engineering Reason</th></tr>
            <tr><td><strong>Oxidising Acids (HNO<sub>3</sub>)</strong></td><td><strong>18-8 Stainless steel, Aluminium, Titanium</strong></td><td>Oxidising acid sustains the self-healing Cr<sub>2</sub>O<sub>3</sub>/Al<sub>2</sub>O<sub>3</sub>/TiO<sub>2</sub> passive film.</td></tr>
            <tr><td><strong>Reducing Acids (dil. H<sub>2</sub>SO<sub>4</sub>, HCl)</strong></td><td><strong>Lead (Pb), Monel, Hastelloy, glass/PTFE</strong></td><td>Pb forms an insoluble protective PbSO<sub>4</sub> layer; ordinary steel and Al dissolve rapidly.</td></tr>
            <tr><td><strong>Caustic Alkalis (NaOH, KOH)</strong></td><td><strong>Nickel, Monel, Cast iron, Carbon steel</strong></td><td>Strictly <strong>avoid Al and Zn</strong> (amphoteric metals dissolve fiercely in alkalis).</td></tr>
            <tr><td><strong>Seawater &amp; Marine Cooling</strong></td><td><strong>Titanium, Cupronickel (70/30 Cu-Ni), Monel</strong></td><td>Resist chloride-induced pitting, impingement erosion, and biofouling.</td></tr>
            <tr><td><strong>High-Temp Oxidising Gases</strong></td><td><strong>Inconel, High-Cr&ndash;Ni steels, Ceramics</strong></td><td>Maintain non-volatile scales without spalling or intergranular failure.</td></tr>
          </table>
        </div>
        <p><strong>Additional Engineering Considerations:</strong> Final material sign-off always balances chemical resistance alongside <strong>operating temperature and pressure, tensile/creep strength, weldability and fabrication ease, market availability, and total life-cycle cost</strong>. <strong>Conclusion:</strong> Rational selection matching passive alloys (18-8 SS, Monel, Ti, Alclad), annealing, galvanic harmony, and inert non-metallic linings guarantees safe, economical equipment life.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Pure metals (99.99% Al)', 'Alloying (>12% Cr -> 18-8 SS)', '4Cr + 3O2 -> 2Cr2O3', 'Passivity (Al, Ti, Cr)', 'Galvanic series', 'Environment match chart', 'Monel/Hastelloy/Alclad', 'PVC/PTFE/FRP', 'Annealing'],
    equations: '4Cr + 3O₂ &rarr; 2Cr₂O₃ (Self-healing passive barrier in >12% Cr Stainless Steel)',
    bullets: [
      'Pure metals lack local galvanic cells (99.99% Al) but are soft/costly; Duralumin is clad as Alclad.',
      'Oxidising acid -> SS/Al/Ti; Dilute H₂SO₄ -> Pb/Monel/Hastelloy; Alkalis -> Ni/steel (avoid Al, Zn!); Seawater -> Ti/Cupronickel.',
      'Annealing removes internal stresses; non-metals (PVC, PTFE, FRP, glass, rubber) give chemical immunity.'
    ]
  },
  memory: {
    mnemonic: 'PAC: HMCE',
    expansion: [
      'Pure metal, Alloy, Coating',
      'Coatings: Hot dip, cladding Metal, Cementation, Electroplating',
      'Then existing galvanic series and environment points'
    ],
    story: 'Remember P-A-G-E-N like a five-stage armor tailor: start with Pure cloth, strengthen with Chromium Alloy shield, check Galvanic harmony, match the Environment weather, or switch to Non-metal PTFE/FRP raincoats.',
    flow: 'Study Medium (Conc/Temp) &rarr; Shortlist Candidates &rarr; Galvanic Check &rarr; Life-Cycle Cost &rarr; Coupon Test',
    revise30s: [
      'Write 4Cr + 3O₂ -> 2Cr₂O₃ and highlight >12% Cr (18-8 SS = 18% Cr, 8% Ni).',
      'Never use Al or Zn in caustic alkalis (amphoteric attack); use Ni or steel.',
      'Remember Alclad = strong Duralumin core covered with corrosion-resistant pure Al.'
    ]
  },
  flashcards: [
    { front: 'What makes stainless steel (18-8 SS) self-healing against oxidising environments?', back: 'Chromium (>12%, typically 18% with 8% Ni) reacts with oxygen (4Cr + 3O₂ -> 2Cr₂O₃) to form an invisible, continuous, self-healing passive film.' },
    { front: 'Which metals must be strictly avoided in caustic alkali (NaOH) service and why?', back: 'Aluminium (Al) and Zinc (Zn), because they are amphoteric and dissolve rapidly in strong alkalis; use Nickel or Cast Iron instead.' },
    { front: 'Why is Duralumin converted into Alclad for aircraft skin?', back: 'Duralumin supplies high mechanical strength while the outer pure aluminium cladding resists atmospheric corrosion.' },
    { front: 'Why is annealing performed after cold forming or welding?', back: 'Annealing relieves internal mechanical stresses that would otherwise act as active anodic sites.' }
  ],
  quiz: [
    {
      q: 'Which materials are recommended for handling dilute sulphuric acid (H2SO4)?',
      options: ['Zinc and Aluminium', 'Lead, Monel, and Hastelloy', 'Pure Magnesium', 'Unalloyed mild steel'],
      answer: 1,
      explain: 'Lead (forming an insoluble PbSO₄ layer), Monel, and Hastelloy resist dilute reducing acids like H₂SO₄.'
    },
    {
      q: 'Adding what minimum percentage of Chromium to iron imparts stainless self-healing passivity?',
      options: ['About 1–2% Cr', 'About >12% Cr (e.g., 18-8 SS)', 'Exactly 50% Cr', '0.5% Cu'],
      answer: 1,
      explain: 'Above ~12% Cr forms a continuous self-healing Cr₂O₃ barrier film across the steel surface.'
    },
    {
      q: 'Which alloy combination pairs Nickel and Copper for resistance to alkalis and many non-oxidising acids?',
      options: ['Duralumin', 'Monel', '18-8 Steel', 'Galvanized iron'],
      answer: 1,
      explain: 'Monel is a Ni-Cu alloy renowned for handling alkalis, seawater, and non-oxidising acids.'
    }
  ],
  selfTest: [
    { q: 'Why do ultra-pure metals resist corrosion better than commercial impure grades?', a: 'Impurities set up tiny local galvanic cells; 99.99% pure Al lacks these cathodic inclusions, though pure metals are soft and costly.' },
    { q: 'Explain the role of >12% Cr in 18-8 stainless steel with an equation.', a: 'Chromium reacts via 4Cr + 3O₂ -> 2Cr₂O₃ to form an adherent, non-porous, self-healing passive oxide layer.' },
    { q: 'List the five systematic steps an engineer takes to select a corrosion-resistant material.', a: 'Study medium/conc/temp, list candidate materials, check galvanic compatibility, compare life-cycle cost, and coupon-test a sample.' },
    { q: 'Match materials to: (a) HNO3, (b) dilute H2SO4, (c) caustic alkalis, (d) seawater.', a: '(a) SS, Al, Ti; (b) Pb, Monel, Hastelloy; (c) Ni, cast iron, steel (no Al/Zn); (d) Ti, cupronickel.' },
    { q: 'Name five non-metallic linings and state why annealing is used in alloy fabrication.', a: 'PVC, PTFE, FRP, glass, rubber; annealing removes internal residual stresses that act as anodic corrosion sites.' }
  ],
  commonMistakes: [
    'Recommending Aluminium or Stainless Steel blindly for strong alkalis or HCl — remember Al/Zn dissolve in NaOH and HCl destroys steel passivity.',
    'Forgetting life-cycle cost vs initial purchase price when justifying alloys like Monel or Titanium.',
    'Leaving out the balanced passivation reaction 4Cr + 3O₂ -> 2Cr₂O₃.'
  ]
});
