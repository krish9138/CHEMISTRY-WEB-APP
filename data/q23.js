window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 23,
  unit: 'Unit 5',
  code: 'U5-Q23',
  marks: 6,
  title: 'Green Chemistry: 12 Principles, Atom Economy & Industrial Examples',
  keywords: 'green chemistry Anastas Warner 1998 12 principles atom economy C2H4 Br2 adipic acid D-glucose ibuprofen BHC Boots polycarbonate supercritical CO2 PRODUCTIVELY',
  diagrams: [
    {
      title: 'Fig. 5.1: Green Chemistry 12-Principle Wheel & Traditional vs. Green Flow',
      caption: 'Draw Left 12-Principle Sustainability Wheel (Anastas & Warner) and Right Traditional Toxic Waste Route vs. High-Atom-Economy Green Route.',
      drawSteps: [
        'Draw Left Circular Wheel centred on GREEN CHEMISTRY (Sustainability, Safety, Economy) radiating all 12 numbered principles.',
        'Draw Top-Right Traditional Process box: Non-renewable feedstock + Toxic reagents + Many steps -> Large Waste + Hazard.',
        'Draw Bottom-Right Green Synthesis box: Renewable feedstock + Catalytic ambient steps + Benign solvent -> High Atom Economy (Ibuprofen 77%, Addition 100%).'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="12 principles wheel of Green Chemistry and traditional vs green flow">
  <defs>
    <marker id="q23d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
    <marker id="q23d1-arrc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">GREEN CHEMISTRY: 12-PRINCIPLE WHEEL &amp; TRADITIONAL vs. GREEN FLOW</text>

  <!-- Step 1: 12-Principle Wheel -->
  <g data-step="1">
    <rect x="24" y="48" width="465" height="482" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>
    <text x="256" y="74" text-anchor="middle" font-size="13.5" font-weight="800" fill="#15803d">TWELVE PRINCIPLES WHEEL (ANASTAS &amp; WARNER, 1998)</text>

    <circle cx="256" cy="296" r="192" fill="#ffffff" stroke="#86efac" stroke-width="2.5" stroke-dasharray="6 4"/>
    <circle cx="256" cy="296" r="72" fill="#15803d" stroke="#0f172a" stroke-width="2"/>
    <text x="256" y="286" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">GREEN</text>
    <text x="256" y="303" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffffff">CHEMISTRY</text>
    <text x="256" y="320" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dcfce7">Safety + Economy</text>

    <!-- 12 Principle Spokes -->
    <rect x="196" y="92" width="120" height="24" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="256" y="108" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">1. Prevent Waste</text>
    <rect x="318" y="122" width="132" height="24" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="384" y="138" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">2. Atom Economy</text>
    <rect x="348" y="176" width="132" height="24" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="414" y="192" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">3. Less Hazard Synth.</text>
    <rect x="352" y="284" width="128" height="24" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="416" y="300" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">4. Safer Products</text>
    <rect x="348" y="388" width="132" height="24" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="414" y="404" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">5. Safer Solvents</text>
    <rect x="318" y="446" width="132" height="24" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="384" y="462" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">6. Energy Efficiency</text>
    <rect x="192" y="476" width="128" height="24" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="256" y="492" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">7. Renewable Feed</text>
    <rect x="58" y="446" width="132" height="24" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="124" y="462" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">8. Reduce Derivatives</text>
    <rect x="34" y="388" width="128" height="24" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="98" y="404" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">9. Use Catalysts</text>
    <rect x="32" y="284" width="132" height="24" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="98" y="300" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">10. Degradable Design</text>
    <rect x="34" y="176" width="132" height="24" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="100" y="192" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">11. Real-Time Monitor</text>
    <rect x="58" y="122" width="132" height="24" rx="4" fill="#dcfce7" stroke="#15803d"/><text x="124" y="138" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532d">12. Accident Prevention</text>
  </g>

  <!-- Step 2: Traditional vs Green Process Flow -->
  <g data-step="2">
    <rect x="506" y="48" width="370" height="215" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="691" y="74" text-anchor="middle" font-size="13" font-weight="800" fill="#b91c1c">&cross; TRADITIONAL CHEMICAL PROCESS</text>
    <rect x="524" y="92" width="102" height="44" rx="5" fill="#ffffff" stroke="#fca5a5"/>
    <text x="575" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Benzene / Phosgene</text>
    <text x="575" y="126" text-anchor="middle" font-size="9.5" fill="#b91c1c">(Toxic Fossil Feed)</text>
    <line x1="626" y1="114" x2="652" y2="114" stroke="#dc2626" stroke-width="2" marker-end="url(#q23d1-arrc)"/>
    <rect x="655" y="92" width="98" height="44" rx="5" fill="#ffffff" stroke="#fca5a5"/>
    <text x="704" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">6 Steps / HNO<tspan dy="2" font-size="7.5">3</tspan></text>
    <text x="704" y="126" text-anchor="middle" font-size="9.5" fill="#b91c1c">High Heat / Solvent</text>
    <line x1="753" y1="114" x2="778" y2="114" stroke="#dc2626" stroke-width="2" marker-end="url(#q23d1-arrc)"/>
    <rect x="780" y="92" width="80" height="44" rx="5" fill="#fee2e2" stroke="#dc2626"/>
    <text x="820" y="112" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">~40% AE</text>
    <text x="820" y="126" text-anchor="middle" font-size="9" fill="#7f1d1d">+ N<tspan dy="2" font-size="7">2</tspan><tspan dy="-2">O Waste</tspan></text>
    <rect x="524" y="154" width="336" height="90" rx="6" fill="#ffffff" stroke="#fca5a5"/>
    <text x="536" y="176" font-size="11" font-weight="700" fill="#b91c1c">&bull; Boots Ibuprofen Route: 6 steps, ~40% Atom Economy</text>
    <text x="536" y="198" font-size="11" font-weight="700" fill="#b91c1c">&bull; Old Adipic Acid: Benzene + HNO<tspan dy="2" font-size="8">3</tspan><tspan dy="-2"> &rarr; N</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O greenhouse gas</tspan></text>
    <text x="536" y="220" font-size="11" font-weight="700" fill="#b91c1c">&bull; Old Polycarbonate: Toxic COCl<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (Phosgene)</tspan></text>
  </g>

  <g data-step="3">
    <rect x="506" y="280" width="370" height="250" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>
    <text x="691" y="306" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">&check; GREEN MOLECULAR DESIGN ROUTE</text>
    <rect x="524" y="324" width="102" height="44" rx="5" fill="#ffffff" stroke="#86efac"/>
    <text x="575" y="344" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">D-Glucose / CO<tspan dy="2" font-size="7.5">2</tspan></text>
    <text x="575" y="358" text-anchor="middle" font-size="9.5" fill="#15803d">(Renewable Feed)</text>
    <line x1="626" y1="346" x2="652" y2="346" stroke="#15803d" stroke-width="2" marker-end="url(#q23d1-arr)"/>
    <rect x="655" y="324" width="98" height="44" rx="5" fill="#ffffff" stroke="#86efac"/>
    <text x="704" y="344" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Catalyst / E. coli</text>
    <text x="704" y="358" text-anchor="middle" font-size="9.5" fill="#15803d">3 Steps / Ambient</text>
    <line x1="753" y1="346" x2="778" y2="346" stroke="#15803d" stroke-width="2" marker-end="url(#q23d1-arr)"/>
    <rect x="780" y="324" width="80" height="44" rx="5" fill="#dcfce7" stroke="#15803d"/>
    <text x="820" y="344" text-anchor="middle" font-size="10" font-weight="800" fill="#14532d">77&ndash;100%</text>
    <text x="820" y="358" text-anchor="middle" font-size="9.5" fill="#14532d">Atom Econ.</text>
    <rect x="524" y="384" width="336" height="128" rx="6" fill="#ffffff" stroke="#86efac"/>
    <text x="536" y="406" font-size="11" font-weight="700" fill="#14532d">&bull; BHC Ibuprofen: 3 catalytic steps, ~77% Atom Economy</text>
    <text x="536" y="428" font-size="11" font-weight="700" fill="#14532d">&bull; Green Adipic Acid: D-Glucose + E. coli + H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">/Pt</tspan></text>
    <text x="536" y="450" font-size="11" font-weight="700" fill="#14532d">&bull; Green Polycarbonate: Diphenyl carbonate (no phosgene)</text>
    <text x="536" y="474" font-size="11" font-weight="800" fill="#0369a1">&bull; Addition Example: C<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">H</tspan><tspan dy="2" font-size="8">4</tspan><tspan dy="-2"> + Br</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> &rarr; C</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">H</tspan><tspan dy="2" font-size="8">4</tspan><tspan dy="-2">Br</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> = 100% AE</tspan></text>
    <text x="536" y="496" font-size="10.5" fill="#334155">&bull; Solvents/Bleach: scCO<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">, H</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">O</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">, water-based paints</tspan></text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of 12 principles wheel and green flow">
  <defs>
    <marker id="q23d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: GREEN CHEMISTRY WHEEL &amp; ROUTE COMPARISON</text>
  <g data-step="1">
    <circle cx="240" cy="285" r="175" fill="#ffffff" stroke="#000000" stroke-width="2" stroke-dasharray="6 4"/>
    <circle cx="240" cy="285" r="65" fill="#ffffff" stroke="#000000" stroke-width="2.5"/>
    <text x="240" y="282" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">12 GREEN</text>
    <text x="240" y="300" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">PRINCIPLES</text>
    <text x="240" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#000000">1.Waste 2.AE 3.Hazard 4.Safe</text>
    <text x="240" y="452" text-anchor="middle" font-size="10.5" font-weight="700" fill="#000000">7.Renewable 9.Catalyst 12.Safety</text>
  </g>
  <g data-step="2">
    <rect x="465" y="95" width="390" height="150" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="660" y="128" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">TRADITIONAL ROUTE (WASTEFUL)</text>
    <text x="485" y="168" font-size="12" fill="#000000">Non-renewable + Toxic &rarr; Large Waste</text>
    <text x="485" y="205" font-size="12" fill="#000000">Boots Ibuprofen (6 steps, ~40% AE)</text>
  </g>
  <g data-step="3">
    <rect x="465" y="295" width="390" height="175" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="660" y="328" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">GREEN ROUTE (DESIGNED CLEAN)</text>
    <text x="485" y="368" font-size="12" fill="#000000">Renewable + Catalyst &rarr; Minimal Waste</text>
    <text x="485" y="405" font-size="12" fill="#000000">BHC Ibuprofen (3 steps, ~77% AE)</text>
    <text x="485" y="440" font-size="12" font-weight="700" fill="#000000">C<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">H</tspan><tspan dy="2" font-size="8">4</tspan><tspan dy="-2"> + Br</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> &rarr; C</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">H</tspan><tspan dy="2" font-size="8">4</tspan><tspan dy="-2">Br</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> (100% AE)</tspan></text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: '1. Definition, Need, Goals & Challenges of Green Chemistry',
      icon: '&#127807;',
      html: `
        <div class="block-def">
          <strong>Definition (Anastas &amp; Warner, 1998):</strong> <strong>Green Chemistry</strong> is the design, development, and implementation of chemical products and synthetic processes that <strong>reduce or completely eliminate the use and generation of hazardous, toxic substances</strong> to human health and the environment.
        </div>
        <p><strong>Why Green Chemistry Is Needed:</strong> Conventional industrial chemistry often depends on toxic petrochemical reagents (phosgene, benzene), stoichiometric metal salts, volatile organic solvents, and non-renewable fossil feedstocks—generating more toxic waste per kilogram than finished product. Green chemistry shifts from expensive end-of-pipe pollution treatment to <strong>preventing pollution right at the molecular design stage</strong>. Its triple goals unite <strong>environmental sustainability, human/worker safety, and long-term economic efficiency</strong>. Practical difficulties include capital costs of redesigning legacy plants and developing new selective catalysts.</p>
      `
    },
    {
      heading: '2. The Twelve Principles & Atom Economy Calculation (Fig. 5.1)',
      icon: '&#9883;',
      html: `
        <div class="table-wrap">
          <table>
            <tr><th>#</th><th>Principle</th><th>#</th><th>Principle</th></tr>
            <tr><td><strong>1</strong></td><td><strong>Prevent Waste:</strong> Stop waste generation rather than treating/cleaning it afterward.</td><td><strong>7</strong></td><td><strong>Use Renewable Feedstocks:</strong> Prefer plant/biomass sources over depleting petroleum.</td></tr>
            <tr><td><strong>2</strong></td><td><strong>Maximise Atom Economy:</strong> Incorporate all reactant atoms into the final product.</td><td><strong>8</strong></td><td><strong>Reduce Derivatives:</strong> Avoid blocking/protecting groups that consume extra reagents.</td></tr>
            <tr><td><strong>3</strong></td><td><strong>Less Hazardous Synthesis:</strong> Design routes using and producing low-toxicity substances.</td><td><strong>9</strong></td><td><strong>Catalysis:</strong> Prefer selective catalytic cycles over stoichiometric reagents.</td></tr>
            <tr><td><strong>4</strong></td><td><strong>Design Safer Chemicals:</strong> Preserve functional efficacy while lowering toxicity.</td><td><strong>10</strong></td><td><strong>Design for Degradation:</strong> Products break down into harmless substances after use.</td></tr>
            <tr><td><strong>5</strong></td><td><strong>Safer Solvents &amp; Auxiliaries:</strong> Avoid toxic solvents or use water / supercritical CO<sub>2</sub>.</td><td><strong>11</strong></td><td><strong>Real-Time Pollution Analysis:</strong> Monitor streams inline before hazardous spikes form.</td></tr>
            <tr><td><strong>6</strong></td><td><strong>Design for Energy Efficiency:</strong> Operate near ambient temperature and pressure.</td><td><strong>12</strong></td><td><strong>Inherently Safer Chemistry:</strong> Minimize explosion, fire, and toxic-release accidents.</td></tr>
          </table>
        </div>
        <p><strong>Atom Economy (%AE) Formula &amp; Worked Comparison:</strong> Proposed by Barry Trost, atom economy measures how efficiently starting reactant atoms end up inside the desired product:</p>
        <div class="eq">
          % Atom Economy = ( Molar mass of desired product &times; 100 ) / Total molar mass of all reactants (with stoichiometric coefficients)<br><br>
          <strong>Worked Addition Example (100% AE):</strong> C<sub>2</sub>H<sub>4</sub> (28) + Br<sub>2</sub> (160) &rarr; C<sub>2</sub>H<sub>4</sub>Br<sub>2</sub> (188)<br>
          % Atom Economy = (188 &times; 100) / (28 + 160) = <strong>100%</strong> (every single reactant atom enters the desired molecule)<br><br>
          <strong>By Contrast — Substitution Loss:</strong> CH<sub>3</sub>CH<sub>2</sub>OH (46) + HBr (81) &rarr; CH<sub>3</sub>CH<sub>2</sub>Br (109) + H<sub>2</sub>O (18)<br>
          % Atom Economy = (109 &times; 100) / (46 + 81) = <strong>85.8%</strong> (because H<sub>2</sub>O escapes as unwanted waste, whereas elimination drops %AE lower still!)
        </div>
        <p><strong>Catalysis &amp; Ambient Conditions:</strong> Replacing one-use stoichiometric oxidants/reductants (like CrO<sub>3</sub> or AlCl<sub>3</sub>) with reusable heterogeneous or biocatalysts lowers activation energy, lets plants run closer to ambient temperature and pressure (cutting fossil fuel bills), and eliminates massive inorganic salt sludge.</p>
      `
    },
    {
      heading: '3. Green Synthesis Case Studies, Applications & Benefits',
      icon: '&#9878;',
      html: `
        <p><strong>Three Classic Industrial Case Studies:</strong></p>
        <ul>
          <li><strong>1. Green Synthesis of Adipic Acid:</strong> Traditional routes oxidize carcinogenic petroleum <strong>benzene with HNO<sub>3</sub></strong>, emitting N<sub>2</sub>O (potently warming greenhouse gas and ozone depleter). The green biocatalytic route starts from renewable <strong>D-glucose</strong> using genetically engineered <em>E. coli</em> bacteria to yield muconic acid, followed by clean catalytic hydrogenation (<strong>H<sub>2</sub>/Pt</strong>).</li>
          <li><strong>2. Ibuprofen Synthesis (BHC vs. Boots Route):</strong> The legacy <strong>Boots route required 6 stoichiometric steps</strong> generating massive salt/acid waste with only <strong>~40% atom economy</strong>. The redesigned green <strong>BHC catalytic route completes in just 3 steps</strong> with <strong>~77% atom economy</strong> (nearly 99% when acetic acid catalyst solvent is recycled).</li>
          <li><strong>3. Phosgene-Free Polycarbonate:</strong> Replaces deadly lethal <strong>phosgene gas (COCl<sub>2</sub>)</strong> with benign <strong>diphenyl carbonate</strong> reacting with bisphenol-A in solvent-free melt polymerization.</li>
        </ul>
        <p><strong>Real-World Applications &amp; Benefits:</strong> <strong>Supercritical CO<sub>2</sub> (scCO<sub>2</sub>)</strong> for coffee decaffeination and green dry-cleaning; <strong>H<sub>2</sub>O<sub>2</sub> oxygen paper bleaching</strong> replacing chlorine/dioxins; clean <strong>biodiesel, PLA bioplastics, and water-based latex paints</strong>. Overall benefits include minimal pollution, safer industrial plants, zero hazardous waste-disposal bills, and conserved fossil feedstocks.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Anastas & Warner 1998', '12 Principles (PRODUCTIVELY)', 'Atom Economy Formula', 'C2H4 + Br2 = 100% AE', 'Adipic acid (D-glucose + E. coli)', 'Ibuprofen BHC 3-step (~77%) vs Boots 6-step (~40%)', 'Diphenyl carbonate (no phosgene)', 'scCO2 & H2O2'],
    equations: '%AE = (Mol. mass of desired product × 100) / Total mol. mass of reactants | C₂H₄ + Br₂ &rarr; C₂H₄Br₂ (100% AE)',
    bullets: [
      'Green chemistry prevents pollution at molecular design stage instead of cleaning waste later.',
      'Addition/rearrangement reactions achieve 100% atom economy; substitution/elimination give lower %AE.',
      'Remember 3 flagship swaps: Benzene->D-glucose (Adipic acid); Boots 40%->BHC 77% (Ibuprofen); Phosgene->Diphenyl carbonate.'
    ]
  },
  memory: {
    mnemonic: 'PRODUCTIVELY (Anastas & Warner 12 Principles)',
    expansion: [
      'P — Prevent waste | R — Renewable materials | O — Omit derivatisation (reduce derivatives)',
      'D — Degradable products | U — Use safe synthetic methods | C — Catalysts over stoichiometric',
      'T — Temperature & pressure ambient (energy efficiency) | I — In-process real-time monitoring',
      'V — Very few auxiliaries/solvents | E — E-factor (maximise feed in product / Atom Economy)',
      'L — Low toxicity chemical products | Y — Yes it is safe (accident prevention)'
    ],
    story: 'Memorize the single word PRODUCTIVELY vertically on scrap paper in the exam hall — every letter hands you one of the exact 12 principles in order without missing a single one!',
    flow: 'Conventional Toxic Fossil Process (40% AE) &rarr; Apply PRODUCTIVELY 12 Principles &rarr; Benign High-AE Catalytic Process (77&ndash;100%)',
    revise30s: [
      'Write %AE calculation on C₂H₄ (28) + Br₂ (160) -> C₂H₄Br₂ (188) = 100%.',
      'Contrast Ibuprofen: BHC 3 steps (~77% AE) vs Boots 6 steps (~40% AE).',
      'Note scCO₂ (dry-cleaning/decaffeination) and H₂O₂ (paper bleaching).'
    ]
  },
  flashcards: [
    { front: 'Unpack the mnemonic PRODUCTIVELY into the 12 Principles of Green Chemistry.', back: 'Prevent waste, Renewable materials, Omit derivatisation, Degradable products, Use safe methods, Catalysts, Temp/pressure ambient, In-process monitoring, Very few auxiliaries, E-factor/AE, Low toxicity, Yes safe.' },
    { front: 'Why does C2H4 + Br2 -> C2H4Br2 achieve 100% atom economy while substitutions do not?', back: 'In addition, 100% of reactant atoms enter the single desired product molecule, whereas substitution and elimination expel leftover by-product atoms.' },
    { front: 'Compare the Green BHC route vs Traditional Boots route for Ibuprofen.', back: 'Boots required 6 steps giving ~40% atom economy; BHC uses 3 catalytic steps achieving ~77% atom economy.' },
    { front: 'How are Adipic acid and Polycarbonate synthesized without benzene or phosgene?', back: 'Adipic acid from renewable D-glucose via engineered E. coli + H₂/Pt; Polycarbonate from diphenyl carbonate instead of toxic phosgene.' }
  ],
  quiz: [
    {
      q: 'What are the step count and approximate atom economy of the green BHC synthesis of Ibuprofen vs traditional Boots route?',
      options: ['6 steps (40%) vs 3 steps (77%)', '3 steps (~77% AE) vs 6 steps (~40% AE)', '1 step (10%) vs 12 steps (100%)', 'Both 6 steps (50% AE)'],
      answer: 1,
      explain: 'The green BHC catalytic synthesis cuts Ibuprofen from 6 steps (~40% AE) down to 3 steps (~77% AE).'
    },
    {
      q: 'Which toxic chemical feedstock and hazardous by-product are avoided when making Adipic acid from D-glucose + E. coli?',
      options: ['Diphenyl carbonate and CO2', 'Benzene (carcinogen) and N2O (greenhouse gas from HNO3)', 'Supercritical CO2 and water', 'Platinum catalyst and glucose'],
      answer: 1,
      explain: 'Replacing petroleum benzene + HNO₃ oxidation avoids carcinogenic benzene and N₂O emissions.'
    },
    {
      q: 'Which type of organic reaction inherently gives 100% theoretical Atom Economy?',
      options: ['Elimination leaving alkene + HX', 'Substitution expelling NaBr', 'Addition reaction where all reactant atoms enter one product (e.g. C2H4 + Br2)', 'Multi-step protecting-group derivatisation'],
      answer: 2,
      explain: 'Simple addition and rearrangement reactions waste zero atoms as by-products.'
    }
  ],
  selfTest: [
    { q: 'Define Green Chemistry (Anastas & Warner, 1998) and explain its goals and challenges.', a: 'Designing chemical products/processes to cut or eliminate hazardous substances; unites sustainability, safety, economy, though redesign cost & new catalysts remain challenging.' },
    { q: 'Expand the PRODUCTIVELY mnemonic into all 12 principles of Green Chemistry.', a: 'Prevent waste, Renewable feedstocks, Omit derivatisation, Degradable products, Use safe methods, Catalysts, Temp/pressure ambient, In-process real-time monitoring, Very few auxiliaries/solvents, Atom economy/E-factor, Low toxicity products, Inherently safer accident prevention.' },
    { q: 'Write the Atom Economy formula and show why C2H4 + Br2 -> C2H4Br2 has 100% atom economy.', a: '%AE = (Mol. wt product × 100) / Total mol. wt reactants; here 188 × 100 / (28 + 160) = 100% because all atoms enter C₂H₄Br₂.' },
    { q: 'Summarize green improvements in Adipic acid, Ibuprofen, and Polycarbonate manufacture.', a: 'Adipic acid: D-glucose + E. coli + H₂/Pt instead of benzene/HNO₃; Ibuprofen: BHC 3 steps (~77% AE) vs Boots 6 steps (~40%); Polycarbonate: diphenyl carbonate vs phosgene.' },
    { q: 'Give four industrial applications of green chemistry.', a: 'Supercritical CO₂ (decaffeination/dry cleaning), H₂O₂ bleaching, biodiesel, PLA plastics, and water-based paints.' }
  ],
  commonMistakes: [
    'Writing "% Yield" instead of "% Atom Economy" — Yield is practical vs theoretical moles of product, whereas Atom Economy compares molar masses directly from the balanced stoichiometry.',
    'Swapping Boots (~40%, 6 steps) and BHC (~77%, 3 steps) figures in the Ibuprofen comparison.',
    'Omitting stoichiometry coefficients inside the denominator of the Atom Economy equation.'
  ]
});
