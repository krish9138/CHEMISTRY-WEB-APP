window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 27,
  unit: 'Unit 5',
  code: 'U5-Q27',
  marks: 6,
  title: 'Conducting Polymers (Doping, Polarons, Scale & Applications)',
  keywords: 'conducting polymers conjugated bonds polyacetylene polyaniline PANI polypyrrole polythiophene p-doping I2 n-doping Na polaron bipolaron soliton Shirakawa Heeger MacDiarmid 2000 Nobel',
  diagrams: [
    {
      title: 'Fig. 5.5: Conjugated Chain, p-Doped / n-Doped Chains & Conductivity Scale',
      caption: 'Draw Top Undoped Conjugated Polyacetylene, Middle p-Doping (I3-) & n-Doping (Na+) chains with polarons/solitons, and Bottom Logarithmic Conductivity Scale.',
      drawSteps: [
        'Draw Top Conjugated Backbone (=CH-CH=CH-CH=) showing alternating single/double bonds and delocalized pi-electron clouds (p-orbital overlap).',
        'Draw Middle-Left p-Doping: Oxidation by 3/2 I2 removes electrons leaving positively charged chain (CH)n+ balanced by I3- counter-ions.',
        'Draw Middle-Right n-Doping: Reduction by Na adds electrons creating negatively charged chain (CH)n- balanced by Na+ counter-ions.',
        'Draw Bottom Conductivity Scale jumping from Insulators/Pure Polyacetylene (10^-9 cis / 10^-5 trans S/cm) up into Metallic Band (10^3+ S/cm) upon doping.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Conducting polymers conjugated chain, p-doping, n-doping, and conductivity scale">
  <defs>
    <marker id="q27d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
    <linearGradient id="q27d1-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#fee2e2"/>
      <stop offset="50%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#dcfce7"/>
    </linearGradient>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">CONDUCTING POLYMERS: CONJUGATION, p/n-DOPING &amp; CONDUCTIVITY SCALE</text>

  <!-- Step 1: Conjugated Polymer Chain -->
  <g data-step="1">
    <rect x="28" y="46" width="844" height="122" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <text x="450" y="70" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">1. UNDOPED CONJUGATED POLYACETYLENE BACKBONE (ENERGY GAP &rarr; POOR CONDUCTOR)</text>

    <!-- Alternating single & double bond zig-zag chain -->
    <polyline points="85,126 145,102 205,126 265,102 325,126 385,102 445,126 505,102" fill="none" stroke="#0f172a" stroke-width="3"/>
    <line x1="92" y1="132" x2="144" y2="111" stroke="#0284c7" stroke-width="2.5"/>
    <line x1="212" y1="132" x2="264" y2="111" stroke="#0284c7" stroke-width="2.5"/>
    <line x1="332" y1="132" x2="384" y2="111" stroke="#0284c7" stroke-width="2.5"/>
    <line x1="452" y1="132" x2="504" y2="111" stroke="#0284c7" stroke-width="2.5"/>
    <text x="295" y="154" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">Delocalized &pi;-electron system along alternating single/double bonds</text>

    <rect x="540" y="84" width="315" height="72" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="554" y="106" font-size="11" font-weight="800" fill="#0f172a">Why Doping Is Needed:</text>
    <text x="554" y="126" font-size="10.5" fill="#334155">&bull; Pure cis = 10<tspan dy="-3" font-size="8">-9</tspan><tspan dy="3"> S/cm | trans = 10</tspan><tspan dy="-3" font-size="8">-5</tspan><tspan dy="3"> S/cm</tspan></text>
    <text x="554" y="146" font-size="10.5" fill="#15803d">&bull; Doping adds mid-gap states &rarr; 10<tspan dy="-3" font-size="8">3</tspan><tspan dy="3">+ S/cm!</tspan></text>
  </g>

  <!-- Step 2: p-Doping -->
  <g data-step="2">
    <rect x="28" y="182" width="414" height="190" rx="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="235" y="208" text-anchor="middle" font-size="13.5" font-weight="800" fill="#b91c1c">2. p-DOPING (OXIDATION BY I<tspan dy="2" font-size="9">2</tspan><tspan dy="-2"> / AsF</tspan><tspan dy="2" font-size="9">5</tspan><tspan dy="-2">)</tspan></text>
    <polyline points="65,264 115,244 165,264 215,244 265,264 315,244 365,264" fill="none" stroke="#0f172a" stroke-width="3"/>
    <circle cx="165" cy="264" r="11" fill="#fecaca" stroke="#dc2626" stroke-width="1.8"/>
    <text x="165" y="268" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">+</text>
    <circle cx="265" cy="264" r="11" fill="#fecaca" stroke="#dc2626" stroke-width="1.8"/>
    <text x="265" y="268" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">+</text>
    <!-- Counter-ions I3- -->
    <rect x="142" y="286" width="46" height="22" rx="4" fill="#fef08a" stroke="#ca8a04"/>
    <text x="165" y="301" text-anchor="middle" font-size="10.5" font-weight="800" fill="#713f12">I<tspan dy="2" font-size="8">3</tspan><tspan dy="-4" font-size="8">-</tspan></text>
    <rect x="242" y="286" width="46" height="22" rx="4" fill="#fef08a" stroke="#ca8a04"/>
    <text x="265" y="301" text-anchor="middle" font-size="10.5" font-weight="800" fill="#713f12">I<tspan dy="2" font-size="8">3</tspan><tspan dy="-4" font-size="8">-</tspan></text>
    <text x="235" y="335" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">(CH)<tspan dy="2" font-size="8.5">n</tspan><tspan dy="-2"> + 3/2 I</tspan><tspan dy="2" font-size="8.5">2</tspan><tspan dy="-2"> &rarr; (CH)</tspan><tspan dy="2" font-size="8.5">n</tspan><tspan dy="-5" font-size="8.5">+</tspan><tspan dy="3"> I</tspan><tspan dy="2" font-size="8.5">3</tspan><tspan dy="-5" font-size="8.5">-</tspan></text>
    <text x="235" y="357" text-anchor="middle" font-size="10.5" fill="#334155">PANI also p-doped by protonation with HCl!</text>
  </g>

  <!-- Step 3: n-Doping -->
  <g data-step="3">
    <rect x="458" y="182" width="414" height="190" rx="10" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>
    <text x="665" y="208" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0369a1">3. n-DOPING (REDUCTION BY Na / Li)</text>
    <polyline points="495,264 545,244 595,264 645,244 695,264 745,244 795,264" fill="none" stroke="#0f172a" stroke-width="3"/>
    <circle cx="595" cy="264" r="11" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <text x="595" y="268" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">&minus;</text>
    <circle cx="695" cy="264" r="11" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8"/>
    <text x="695" y="268" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">&minus;</text>
    <!-- Counter-ions Na+ -->
    <rect x="572" y="286" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/>
    <text x="595" y="301" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">Na<tspan dy="-3" font-size="8">+</tspan></text>
    <rect x="672" y="286" width="46" height="22" rx="4" fill="#dcfce7" stroke="#15803d"/>
    <text x="695" y="301" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">Na<tspan dy="-3" font-size="8">+</tspan></text>
    <text x="665" y="335" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">(CH)<tspan dy="2" font-size="8.5">n</tspan><tspan dy="-2"> + Na &rarr; (CH)</tspan><tspan dy="2" font-size="8.5">n</tspan><tspan dy="-5" font-size="8.5">-</tspan><tspan dy="3"> Na</tspan><tspan dy="-5" font-size="8.5">+</tspan></text>
    <text x="665" y="357" text-anchor="middle" font-size="10.5" fill="#334155">Carriers: Polarons, Bipolarons &amp; Solitons</text>
  </g>

  <!-- Step 4: Conductivity Log Scale -->
  <g data-step="4">
    <rect x="28" y="388" width="844" height="145" rx="10" fill="#f8fafc" stroke="#15803d" stroke-width="2"/>
    <text x="450" y="414" text-anchor="middle" font-size="13.5" font-weight="800" fill="#15803d">4. CONDUCTIVITY SCALE (S/cm): INSULATOR &rarr; DOPED CONDUCTOR</text>

    <rect x="65" y="432" width="770" height="32" rx="6" fill="url(#q27d1-grad)" stroke="#0f172a" stroke-width="1.8"/>
    <text x="118" y="452" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b91c1c">Insulators (10<tspan dy="-3" font-size="7.5">-16</tspan><tspan dy="3">)</tspan></text>
    <text x="295" y="452" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9a3412">cis-(CH)<tspan dy="2" font-size="7.5">n</tspan><tspan dy="-2"> (10</tspan><tspan dy="-3" font-size="7.5">-9</tspan><tspan dy="3">)</tspan></text>
    <text x="470" y="452" text-anchor="middle" font-size="10.5" font-weight="800" fill="#b45309">trans-(CH)<tspan dy="2" font-size="7.5">n</tspan><tspan dy="-2"> (10</tspan><tspan dy="-3" font-size="7.5">-5</tspan><tspan dy="3">)</tspan></text>
    <text x="650" y="452" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369a1">Doped Polymers (10<tspan dy="-3" font-size="7.5">3</tspan><tspan dy="3">+)</tspan></text>
    <text x="782" y="452" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532d">Metals (10<tspan dy="-3" font-size="7.5">5</tspan><tspan dy="3">)</tspan></text>

    <path d="M 310 478 L 640 478" stroke="#15803d" stroke-width="3" class="flow-anim" marker-end="url(#q27d1-arr)"/>
    <text x="450" y="502" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0f172a">Doping multiplies conductivity by 8&ndash;12 orders! (2000 Nobel Prize: Shirakawa, Heeger &amp; MacDiarmid)</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of conducting polymers and doping">
  <defs>
    <marker id="q27d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: CONJUGATION, p/n-DOPING &amp; SCALE</text>
  <g data-step="1">
    <rect x="45" y="70" width="810" height="105" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">UNDOPED CONJUGATED BACKBONE (=CH&minus;CH=CH&minus;CH=)</text>
    <polyline points="145,142 205,120 265,142 325,120 385,142 445,120 505,142 565,120 625,142" fill="none" stroke="#000000" stroke-width="2.5"/>
    <text x="720" y="138" font-size="11.5" fill="#000000">10<tspan dy="-3" font-size="8">-9</tspan><tspan dy="3">&ndash;10</tspan><tspan dy="-3" font-size="8">-5</tspan><tspan dy="3"> S/cm</tspan></text>
  </g>
  <g data-step="2">
    <rect x="45" y="195" width="390" height="165" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="240" y="225" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">p-DOPING (OXIDATION)</text>
    <text x="240" y="265" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">+  &minus;  +   +  &nbsp; (Counter-ions I<tspan dy="2" font-size="8">3</tspan><tspan dy="-4" font-size="8">-</tspan><tspan dy="2">)</tspan></text>
    <text x="240" y="315" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">(CH)<tspan dy="2" font-size="8">n</tspan><tspan dy="-2"> + 3/2 I</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> &rarr; (CH)</tspan><tspan dy="2" font-size="8">n</tspan><tspan dy="-4" font-size="8">+</tspan><tspan dy="2"> I</tspan><tspan dy="2" font-size="8">3</tspan><tspan dy="-4" font-size="8">-</tspan></text>
  </g>
  <g data-step="3">
    <rect x="465" y="195" width="390" height="165" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="660" y="225" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">n-DOPING (REDUCTION)</text>
    <text x="660" y="265" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">&minus;  +  &minus;   &minus;  &nbsp; (Counter-ions Na<tspan dy="-3" font-size="8">+</tspan><tspan dy="3">)</tspan></text>
    <text x="660" y="315" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">(CH)<tspan dy="2" font-size="8">n</tspan><tspan dy="-2"> + Na &rarr; (CH)</tspan><tspan dy="2" font-size="8">n</tspan><tspan dy="-4" font-size="8">-</tspan><tspan dy="2"> Na</tspan><tspan dy="-4" font-size="8">+</tspan></text>
  </g>
  <g data-step="4">
    <rect x="45" y="385" width="810" height="120" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="420" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">CONDUCTIVITY SCALE (S/cm)</text>
    <line x1="95" y1="455" x2="805" y2="455" stroke="#000000" stroke-width="2.5" marker-end="url(#q27d1s-arr)"/>
    <text x="150" y="485" font-size="11.5" font-weight="700" fill="#000000">Pure (10<tspan dy="-3" font-size="8">-9</tspan><tspan dy="3">/10</tspan><tspan dy="-3" font-size="8">-5</tspan><tspan dy="3">)</tspan></text>
    <text x="460" y="485" font-size="11.5" font-weight="800" fill="#000000">&rarr; Doping Creates Polarons/Solitons &rarr;</text>
    <text x="720" y="485" font-size="11.5" font-weight="800" fill="#000000">Doped (10<tspan dy="-3" font-size="8">3</tspan><tspan dy="3">+)</tspan></text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: '1. Definition, Conjugation & Intrinsic vs. Extrinsic Conducting Polymers',
      icon: '&#9889;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> <strong>Conducting Polymers</strong> are specialized organic polymers possessing extended <strong>conjugated backbones (alternating single and double carbon&ndash;carbon or heteroatom bonds)</strong> carrying delocalized &pi; electrons capable of conducting electricity after oxidative/reductive doping (discovered in silvery polyacetylene films and awarded the <strong>2000 Nobel Prize in Chemistry</strong> to Hideki Shirakawa, Alan Heeger, and Alan MacDiarmid).
        </div>
        <p><strong>Classic Examples:</strong> <strong>Polyacetylene, Polyaniline (PANI), Polypyrrole, and Polythiophene</strong>.</p>
        <p><strong>Band-Gap Conjugation Explained:</strong> In saturated polyethylene (<code>&minus;CH<sub>2</sub>&minus;CH<sub>2</sub>&minus;</code>), all valence electrons lock tightly inside localized &sigma; bonds, yielding an immense energy band gap (&gt; 8 eV) and electrical insulation. In contrast, conjugated polymers feature <em>sp<sup>2</sup></em> carbons whose unhybridized <em>p<sub>z</sub></em> orbitals overlap sideways along the chain to build a continuous delocalized &pi;-electron system. However, bond-length alternation (Peierls distortion) still leaves a modest valence-to-conduction energy gap (~1.5–3.0 eV), restricting pure undoped polyacetylene to poor semiconductor conductivity: merely <strong>~10<sup>&minus;9</sup> S/cm (<em>cis</em>) to ~10<sup>&minus;5</sup> S/cm (<em>trans</em>)</strong>.</p>
        <p><strong>Intrinsic vs. Extrinsic Conducting Polymers:</strong> <em>Intrinsic conducting polymers (ICPs)</em> conduct electric charge directly through their own conjugated &pi;-electron polymer backbone (especially after chemical doping), whereas <em>extrinsic (filled) conducting polymers</em> are mechanical blends of ordinary insulating plastics (PVC, epoxy, silicone) packed above the percolation threshold with finely divided conductive fillers such as <strong>carbon black, graphite flakes, or silver/nickel metal powders</strong>.</p>
      `
    },
    {
      heading: '2. Why Doping Works: p-Doping, n-Doping, Protonation & Charge Carriers (Fig. 5.5)',
      icon: '&#9883;',
      html: `
        <p><strong>Effect of Doping:</strong> Controlled oxidation or reduction removes or adds electrons on the backbone, creating new electronic states squarely inside the forbidden energy gap along with mobile charge carriers called <strong>polarons, bipolarons, and solitons</strong>. These carriers travel effortlessly along chains and hop between neighboring chains, jumping electrical conductivity by many orders of magnitude up to <strong>10<sup>3</sup> S/cm or higher</strong> (approaching metallic copper):</p>
        <ol>
          <li><strong>p-Doping (Oxidative Doping):</strong> Polymer is oxidized using an electron acceptor (Lewis acid) such as <strong>iodine (I<sub>2</sub>), AsF<sub>5</sub>, or FeCl<sub>3</sub></strong>, removing electrons to generate positive chain holes balanced by I<sub>3</sub><sup>&minus;</sup> counter-ions:
            <div class="eq">(CH)<sub>n</sub> + 3/2 I<sub>2</sub> &rarr; (CH)<sub>n</sub><sup>+</sup> I<sub>3</sub><sup>&minus;</sup></div>
          </li>
          <li><strong>n-Doping (Reductive Doping):</strong> Polymer is reduced by an alkali metal electron donor such as <strong>sodium (Na) or lithium naphthalide</strong>, injecting electrons onto the chain balanced by Na<sup>+</sup> counter-ions:
            <div class="eq">(CH)<sub>n</sub> + Na &rarr; (CH)<sub>n</sub><sup>&minus;</sup> Na<sup>+</sup></div>
          </li>
          <li><strong>Protonic Acid Doping of Polyaniline (PANI):</strong> Polyaniline is unique because its half-oxidized emeraldine base form can be converted into the highly conductive <strong>emeraldine salt</strong> simply by protonating imine nitrogen atoms using aqueous mineral acids (such as HCl), changing electrical conductivity and deep green colour reversibly without altering the total &pi;-electron count on the chain.</li>
        </ol>
      `
    },
    {
      heading: '3. Advantages, Limitations & High-Tech Applications',
      icon: '&#9878;',
      html: `
        <div class="block-adv">
          <strong>Advantages:</strong> (1) Extremely lightweight and mechanically flexible compared to heavy brittle copper wires or silicon wafers; (2) Easy thin-film solution spin-coating, inkjet printing, and large-area roll-to-roll manufacturing; (3) Reversible electrical conductivity, colour, and optical absorption tunable simply via controlled chemical or electrochemical doping levels.
        </div>
        <div class="block-lim">
          <strong>Limitations:</strong> (1) Poor environmental air and moisture stability—especially electron-rich n-doped polymers oxidize rapidly upon air exposure; (2) Infusibility and poor solubility in ordinary organic solvents due to rigid conjugated backbones; (3) Lower thermal operating ceiling and slightly greater ageing drift than pure metallic conductors.
        </div>
        <p><strong>High-Tech Industrial Applications:</strong> Bright, ultra-thin, bendable organic light-emitting diode (<strong>OLED</strong>) smartphone, wearable, and television displays; lightweight plastic rechargeable <strong>batteries and high-rate electrochemical supercapacitors</strong>; flexible large-area organic photovoltaic (OPV) <strong>solar cells</strong>; ultra-sensitive room-temperature chemical gas sensors and clinical <strong>biosensors</strong>; electronics <strong>antistatic ESD trays and electromagnetic interference (EMI) shielding</strong> enclosures; anodic passivation corrosion-inhibiting primers; and electrochromic <strong>smart architectural windows</strong> switching tint opacity reversibly under tiny applied DC voltages.</p>
        <p><strong>Conclusion:</strong> Chemical p-doping, n-doping, or PANI protonation closes the conjugated polymer energy gap with polarons and solitons, transforming plastic insulators into versatile metallic conductors.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Conjugated bonds', 'Polyacetylene / PANI / Polypyrrole / Polythiophene', '10^-9 / 10^-5 -> 10^3+ S/cm', 'p-Doping (Oxidation, I2)', 'n-Doping (Reduction, Na)', 'Polarons / Bipolarons / Solitons', 'PANI protonation', '2000 Nobel Prize'],
    equations: 'p-Doping: (CH)ₙ + 3/2 I₂ &rarr; (CH)ₙ⁺ I₃⁻ | n-Doping: (CH)ₙ + Na &rarr; (CH)ₙ⁻ Na⁺ | 10⁻⁹/10⁻⁵ &rarr; 10³+ S/cm',
    bullets: [
      'Pure conjugated polymers have an energy band gap (~10^-9 cis / 10^-5 trans); doping adds mid-gap states & polarons/solitons.',
      'Intrinsic conducts via conjugated backbone; Extrinsic conducts via carbon-black / metal-powder fillers.',
      'Polyaniline (PANI) can also be protonation-doped with acids; 2000 Nobel: Shirakawa, Heeger, MacDiarmid.'
    ]
  },
  memory: {
    mnemonic: 'p = Positive by Oxidation (I2 -> I3-); n = Negative by Reduction (Na -> Na+)',
    expansion: [
      'Examples: Polyacetylene, Polyaniline (PANI), Polypyrrole, Polythiophene (Nobel 2000)',
      'p-Doping: Oxidation removes e- -> (CH)ₙ⁺ I₃⁻ | PANI also via protonic acid HCl',
      'n-Doping: Reduction adds e- -> (CH)ₙ⁻ Na⁺ | Carriers: Polarons, Bipolarons & Solitons'
    ],
    story: 'Remember p for POSITIVE (oxidation loses e- to greedy I₂!) and n for NEGATIVE (reduction gains e- from generous Sodium metal!), shrinking the energy gap like stepping stones to hit 10^3+ S/cm!',
    flow: 'Conjugated &pi;-Chain (10⁻⁵ S/cm) &rarr; p/n-Doping (Mid-Gap States) &rarr; Mobile Polarons/Solitons &rarr; 10³+ S/cm Devices',
    revise30s: [
      'Write exact balanced I₂ equation carefully: (CH)ₙ + 3/2 I₂ -> (CH)ₙ⁺ I₃⁻ (triiodide!).',
      'Name 3 charge carriers: polarons, bipolarons, and solitons.',
      'Credit 2000 Nobel Prize in Chemistry: Shirakawa, Heeger & MacDiarmid.'
    ]
  },
  flashcards: [
    { front: 'Why is pure polyacetylene a poor conductor, and how much does doping raise conductivity?', back: 'Pure polyacetylene has a band gap (cis ~10⁻⁹, trans ~10⁻⁵ S/cm); doping introduces mid-gap states and mobile polarons/solitons raising conductivity to ~10³ S/cm or higher.' },
    { front: 'Write the balanced chemical equations for p-doping and n-doping of polyacetylene.', back: 'p-doping (oxidation): (CH)ₙ + 3/2 I₂ -> (CH)ₙ⁺ I₃⁻; n-doping (reduction): (CH)ₙ + Na -> (CH)ₙ⁻ Na⁺.' },
    { front: 'Distinguish Intrinsic vs Extrinsic conducting polymers.', back: 'Intrinsic polymers conduct through their own conjugated pi-backbone (doped PANI/polyacetylene); Extrinsic are insulating polymers filled with conductive carbon black or metal powder.' },
    { front: 'How can Polyaniline (PANI) be doped differently, and who won the 2000 Nobel Prize?', back: 'PANI can be doped by acid protonation without redox. The 2000 Nobel Prize was shared by Shirakawa, Heeger, and MacDiarmid.' }
  ],
  quiz: [
    {
      q: 'Which balanced equation represents oxidative p-doping of polyacetylene with iodine?',
      options: ['(CH)n + Na -> (CH)n- Na+', '(CH)n + 3/2 I2 -> (CH)n+ I3-', '(CH)n + H2 -> (CH2)n', '(CH)n + O2 -> CO2'],
      answer: 1,
      explain: 'Iodine oxidizes polyacetylene chains into cations paired with triiodide counter-anions (I₃⁻).'
    },
    {
      q: 'What are the mobile charge carriers formed along conjugated chains after chemical doping?',
      options: ['Cr2O3 scales', 'Polarons, bipolarons, and solitons', 'Seger cones', 'K+ soap micelles'],
      answer: 1,
      explain: 'Removing or adding electrons forms localized mid-gap distortions called polarons, bipolarons, and solitons that conduct along and between chains.'
    },
    {
      q: 'How is an Extrinsic conducting polymer prepared differently from an Intrinsic conducting polymer?',
      options: ['By alternating double bonds on a backbone', 'By filling an ordinary insulating polymer with conductive carbon black or metal powder', 'By oxidative iodine doping', 'By protonating polyaniline'],
      answer: 1,
      explain: 'Extrinsic conducting plastics rely on physical conductive fillers rather than intrinsic conjugated chain conduction.'
    }
  ],
  selfTest: [
    { q: 'Define conducting polymers, give four examples, and explain conjugation.', a: 'Organic polymers with alternating single/double bonds whose overlapping p-orbitals give delocalized pi-electrons; examples: polyacetylene, polyaniline, polypyrrole, polythiophene.' },
    { q: 'Explain why doping turns an insulator/semiconductor polymer into a 10^3+ S/cm conductor.', a: 'Pure cis/trans polyacetylene (10⁻⁹/10⁻⁵ S/cm) has an energy gap; doping creates mid-gap states and mobile polarons/bipolarons/solitons moving along and between chains.' },
    { q: 'Write the balanced equations for p-doping and n-doping, plus how PANI can be doped.', a: 'p-doping: (CH)ₙ + 3/2 I₂ -> (CH)ₙ⁺ I₃⁻; n-doping: (CH)ₙ + Na -> (CH)ₙ⁻ Na⁺. Polyaniline can also be doped by protonation with acid.' },
    { q: 'Distinguish between intrinsic and extrinsic conducting polymers.', a: 'Intrinsic conducts through its own conjugated backbone; extrinsic is an insulating polymer filled with conductive carbon black or metal powder.' },
    { q: 'List three advantages, two limitations, six applications, and the 2000 Nobel laureates.', a: 'Adv: light, flexible, tunable/easy process; Lim: air instability, hard to melt/dissolve. Uses: OLEDs, batteries, supercapacitors, solar cells, sensors, antistatic/EMI shielding, smart windows. Nobel 2000: Shirakawa, Heeger, MacDiarmid.' }
  ],
  commonMistakes: [
    'Writing I⁻ instead of triiodide I₃⁻ in (CH)ₙ + 3/2 I₂ -> (CH)ₙ⁺ I₃⁻.',
    'Confusing p-doping (oxidation = positive chain) with n-doping (reduction = negative chain).',
    'Forgetting polyaniline protonation doping and the intrinsic vs extrinsic distinction.'
  ]
});
