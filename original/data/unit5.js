window.QUESTIONS.push(
  {
    id: 23,
    unit: 'Unit 5',
    code: 'U5-Q23',
    title: 'Green Chemistry: 12 Principles, Atom Economy, Green Syntheses & Applications',
    keywords: 'green chemistry 12 principles atom economy anastas warner adipic acid ibuprofen BHC boots polycarbonate phosgene supercritical CO2 TAML biodiesel PLA',
    cap: 'Fig. 5.1: Traditional Petrochemical Route vs. Closed-Loop Green Synthesis Pathway (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 410" width="760" height="410" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q23-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <marker id="q23-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
        </marker>
      </defs>
      <rect width="760" height="410" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">TRADITIONAL SYNTHESIS VS. GREEN CHEMISTRY PATHWAY</text>

      <!-- TRACK 1: TRADITIONAL PATHWAY (TOP) -->
      <rect x="20" y="42" width="720" height="122" rx="8" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.6"/>
      <text x="380" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">TRACK A: TRADITIONAL SYNTHESIS (Toxic &amp; Low Atom Economy)</text>

      <!-- Oil Drum -->
      <rect x="40" y="76" width="112" height="68" rx="6" fill="#ffffff" stroke="#991b1b" stroke-width="1.5"/>
      <rect x="52" y="84" width="22" height="30" rx="2" fill="#64748b" stroke="#0f172a" stroke-width="1"/>
      <line x1="52" y1="94" x2="74" y2="94" stroke="#ffffff" stroke-width="1"/><line x1="52" y1="104" x2="74" y2="104" stroke="#ffffff" stroke-width="1"/>
      <text x="112" y="96" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Fossil Oil</text>
      <text x="112" y="110" text-anchor="middle" font-size="9.2" fill="#991b1b">(Benzene /</text>
      <text x="112" y="124" text-anchor="middle" font-size="9.2" fill="#991b1b">Phosgene)</text>

      <line x1="154" y1="110" x2="196" y2="110" stroke="#dc2626" stroke-width="2" marker-end="url(#q23-red)"/>

      <!-- Harsh Reactor -->
      <rect x="200" y="76" width="166" height="68" rx="6" fill="#ffffff" stroke="#991b1b" stroke-width="1.5"/>
      <text x="283" y="95" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Multi-Step Harsh Route</text>
      <text x="283" y="111" text-anchor="middle" font-size="9.2" fill="#0f172a">High Temp/Press, HNO₃</text>
      <text x="283" y="126" text-anchor="middle" font-size="9.2" fill="#dc2626">Voc Solvents &amp; By-products</text>

      <line x1="368" y1="110" x2="412" y2="110" stroke="#dc2626" stroke-width="2" marker-end="url(#q23-red)"/>

      <!-- Product + Toxic Waste -->
      <rect x="416" y="76" width="136" height="68" rx="6" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>
      <text x="484" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Product (~40% AE)</text>
      <text x="484" y="116" text-anchor="middle" font-size="9.2" fill="#dc2626">+ Heavy Waste</text>
      <text x="484" y="131" text-anchor="middle" font-size="9" fill="#475569">(N₂O, Salt Cake)</text>

      <line x1="554" y1="110" x2="594" y2="110" stroke="#dc2626" stroke-width="2" marker-end="url(#q23-red)"/>

      <!-- Hazardous Waste Drums -->
      <rect x="598" y="76" width="124" height="68" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
      <text x="660" y="98" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Toxic Landfill /</text>
      <text x="660" y="113" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Ozone/Air Harm</text>
      <text x="660" y="130" text-anchor="middle" font-size="9" fill="#7f1d1d">(Dead-end Linear)</text>

      <!-- TRACK 2: GREEN CHEMISTRY PATHWAY (BOTTOM) -->
      <rect x="20" y="178" width="720" height="162" rx="8" fill="#f0fdf4" stroke="#86efac" stroke-width="1.8"/>
      <text x="380" y="198" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">TRACK B: GREEN SYNTHESIS (Safe, Catalytic &amp; Closed-Loop)</text>

      <!-- Renewable Feedstock -->
      <rect x="40" y="212" width="120" height="68" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.6"/>
      <ellipse cx="62" cy="236" rx="10" ry="6" fill="#22c55e" transform="rotate(-30 62 236)"/>
      <text x="114" y="232" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">Renewable</text>
      <text x="114" y="247" text-anchor="middle" font-size="9.5" fill="#0f172a">Biomass /</text>
      <text x="114" y="262" text-anchor="middle" font-size="9.5" fill="#0f172a">D-Glucose / CO₂</text>

      <line x1="162" y1="246" x2="204" y2="246" stroke="#16a34a" stroke-width="2" marker-end="url(#q23-green)"/>

      <!-- Catalytic Reactor -->
      <rect x="208" y="212" width="174" height="68" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.6"/>
      <text x="295" y="231" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Catalytic / Biocatalytic</text>
      <text x="295" y="247" text-anchor="middle" font-size="9.2" fill="#0f172a">Ambient Temp, H₂O / scCO₂</text>
      <text x="295" y="262" text-anchor="middle" font-size="9.2" fill="#1d4ed8">E. coli / TAML + H₂O₂</text>

      <line x1="384" y1="246" x2="426" y2="246" stroke="#16a34a" stroke-width="2" marker-end="url(#q23-green)"/>

      <!-- High Atom Economy Product -->
      <rect x="430" y="212" width="142" height="68" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
      <text x="501" y="232" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Pure Green Product</text>
      <text x="501" y="248" text-anchor="middle" font-size="9.8" font-weight="700" fill="#16a34a">(77–99% Atom Econ.)</text>
      <text x="501" y="264" text-anchor="middle" font-size="9" fill="#0f172a">Zero Toxic Effluents</text>

      <line x1="574" y1="246" x2="610" y2="246" stroke="#16a34a" stroke-width="2" marker-end="url(#q23-green)"/>

      <!-- Clean Water / Safe Return -->
      <rect x="614" y="212" width="108" height="68" rx="6" fill="#ffffff" stroke="#16a34a" stroke-width="1.6"/>
      <text x="668" y="235" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Safe &amp; Benign</text>
      <text x="668" y="250" text-anchor="middle" font-size="9.5" fill="#0f172a">Only H₂O / CO₂</text>
      <text x="668" y="264" text-anchor="middle" font-size="9.2" fill="#16a34a">No Waste Disposal</text>

      <!-- Closed-loop dashed return arrow -->
      <path d="M 668 282 L 668 314 L 100 314 L 100 284" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#q23-green)"/>
      <rect x="245" y="302" width="270" height="22" rx="4" fill="#ffffff" stroke="#16a34a" stroke-width="1"/>
      <text x="380" y="317" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Biodegradable / Recyclable Closed-Loop Lifecycle</text>

      <!-- Atom Economy Formula Footer -->
      <rect x="20" y="352" width="720" height="44" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/>
      <text x="380" y="378" text-anchor="middle" font-family="Cambria Math, serif" font-size="12" font-weight="700" fill="#1e3a8a">% Atom Economy = (Formula Wt. of Desired Product / Sum of Formula Wt. of All Reactants) &times; 100</text>
    </svg>`,
    body: `
      <h3>1. Definition of Green Chemistry</h3>
      <p><strong>Green Chemistry</strong> (formulated by <strong>Paul Anastas and John Warner, 1998</strong>) is the design of chemical products and processes that eliminate or drastically reduce the use and generation of hazardous, toxic, and polluting substances across their entire lifecycle—preventing pollution at the molecular source rather than cleaning up waste afterward.</p>

      <h3>2. The 12 Principles of Green Chemistry</h3>
      <ol>
        <li><strong>Prevention of Waste:</strong> It is better to prevent waste formation than to treat or clean up waste after it is created.</li>
        <li><strong>Atom Economy:</strong> Synthetic methods should maximize the incorporation of all reactant atoms into the final desired product:
          <div class="eq">% Atom Economy = (Formula Weight of Desired Product / Sum of Formula Weights of All Reactants) &times; 100</div>
        </li>
        <li><strong>Less Hazardous Chemical Syntheses:</strong> Design pathways using and generating substances with little or zero toxicity to humans and ecosystems.</li>
        <li><strong>Designing Safer Chemicals:</strong> Chemical products must achieve their desired function while minimizing toxicity (e.g., safer pesticides, non-toxic plastics).</li>
        <li><strong>Safer Solvents &amp; Auxiliaries:</strong> Eliminate toxic volatile organic solvents (benzene, CCl<sub>4</sub>, CH<sub>2</sub>Cl<sub>2</sub>); prefer water, ionic liquids, or supercritical CO<sub>2</sub>.</li>
        <li><strong>Design for Energy Efficiency:</strong> Run reactions at ambient temperature and pressure (25 &deg;C, 1 atm) using microwave, ultrasound, or photochemical energy.</li>
        <li><strong>Use of Renewable Feedstocks:</strong> Use agricultural/biomass raw materials (starch, cellulose, vegetable oils) rather than depleting petroleum feedstocks.</li>
        <li><strong>Reduce Derivatives:</strong> Avoid unnecessary blocking, protecting, or temporary derivatization steps that consume extra reagents and generate waste.</li>
        <li><strong>Catalysis:</strong> Use selective <strong>catalytic reagents</strong> (enzymes, zeolites, nanometal catalysts) in tiny amounts instead of stoichiometric reagents.</li>
        <li><strong>Design for Degradation:</strong> Chemical products should break down harmlessly in the environment after use (biodegradable polymers, detergents).</li>
        <li><strong>Real-Time Analysis for Pollution Prevention:</strong> Monitor reactions in-process continuously using online sensors to stop hazardous by-product formation before runaway occurs.</li>
        <li><strong>Inherently Safer Chemistry for Accident Prevention:</strong> Choose non-explosive, non-flammable chemical forms to prevent industrial leaks, fires, and tragedies (like Bhopal gas leak).</li>
      </ol>

      <h3>3. Three Classic Industrial Green Synthesis Examples</h3>
      <ol>
        <li><strong>Green Synthesis of Adipic Acid (Nylon-6,6 monomer):</strong>
          <ul>
            <li><em>Traditional Route:</em> Uses carcinogenic <strong>Benzene</strong> oxidized with HNO<sub>3</sub>, releasing ozone-depleting N<sub>2</sub>O greenhouse gas.</li>
            <li><em>Green Route (Draths &amp; Frost):</em> Uses renewable <strong>D-Glucose</strong> (corn starch) fermented in water by genetically engineered <em>E. coli</em> biocatalyst into <em>cis,cis</em>-muconic acid, followed by catalytic hydrogenation:
              <div class="eq">D-Glucose &xrightarrow{E. coli (H<sub>2</sub>O)} cis,cis-Muconic acid &xrightarrow{H<sub>2</sub> / Pt} Adipic Acid (Zero benzene, Zero N<sub>2</sub>O!)</div>
            </li>
          </ul>
        </li>
        <li><strong>Green Synthesis of Ibuprofen (Painkiller):</strong>
          <ul>
            <li><em>Traditional Boots Route (1960s):</em> Required <strong>6 stoichiometric steps</strong> generating massive aluminium chloride and salt waste—achieving only <strong>40% Atom Economy</strong> (60% of reactant mass became waste!).</li>
            <li><em>Green BHC Catalytic Route:</em> Redesigned into just <strong>3 catalytic steps</strong> using recoverable HF catalyst, Raney-Nickel hydrogenation, and Palladium-catalyzed carbonylation—achieving <strong>77% Atom Economy</strong> directly and up to <strong>99% Atom Economy</strong> when by-product acetic acid is recovered!</li>
          </ul>
        </li>
        <li><strong>Green Synthesis of Polycarbonate (Shatterproof Plastics/CDs):</strong>
          <ul>
            <li><em>Traditional Route:</em> Reacts Bisphenol-A with lethal <strong>Phosgene gas (COCl<sub>2</sub>)</strong> in carcinogenic methylene chloride solvent, generating NaCl brine waste.</li>
            <li><em>Green Route (Asahi Kasei):</em> Solid-state melt reaction of Bisphenol-A with non-toxic <strong>Diphenyl Carbonate</strong> (synthesized cleanly from captured CO<sub>2</sub> + ethylene oxide + phenol), completely eliminating phosgene and chlorinated solvents:
              <div class="eq">Bisphenol-A + Diphenyl Carbonate &rarr; Polycarbonate + Phenol (closed-loop recycled)</div>
            </li>
          </ul>
        </li>
      </ol>

      <h3>4. Major Industrial Applications &amp; Emerging Green Technologies</h3>
      <ul>
        <li><strong>Supercritical CO<sub>2</sub> (scCO<sub>2</sub>) Dry Cleaning &amp; Extraction:</strong> Above 31.1 &deg;C and 73 atm, non-toxic CO<sub>2</sub> dissolves stains and caffeine like a liquid solvent without carcinogenic perchloroethylene (PERC) or methylene chloride.</li>
        <li><strong>Eco-Friendly Paper Bleaching:</strong> Hydrogen peroxide (<code>H<sub>2</sub>O<sub>2</sub></code>) activated by <strong>TAML</strong> (tetra-amido macrocyclic ligand) iron catalysts breaks down lignin cleanly into water &amp; O<sub>2</sub>, replacing elemental Cl<sub>2</sub> gas and eliminating toxic dioxin effluents.</li>
        <li><strong>Microwave &amp; Ultrasound-Assisted Green Synthesis:</strong> Direct dielectric heating slashes reaction times from hours to minutes with minimal solvent and high energy efficiency.</li>
        <li><strong>Biodiesel via Transesterification &amp; Bioplastics (PLA):</strong> Non-edible vegetable oils or waste cooking oil + methanol yield biodegradable biodiesel + glycerol, while fermented corn starch yields compostable PLA packaging.</li>
      </ul>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("12 Principles = P-R-O-D-U-C-T-I-V-E-L-Y"):</strong><br>
    <b>P</b>revention, <b>R</b>enewable feedstock, <b>O</b>mit derivatives, <b>D</b>egradable design, <b>U</b>se safe solvents, <b>C</b>atalysis, <b>T</b>ime-real monitoring, <b>I</b>nherently safe, <b>V</b>ery high Atom Economy, <b>E</b>nergy efficiency, <b>L</b>ess hazardous synthesis, <b>Y</b>ield safer chemicals.<br>
    <b>3 Big Wins:</b> Adipic acid (Glucose+<em>E. coli</em>), Ibuprofen (6&rarr;3 steps, 99% AE), Polycarbonate (Zero Phosgene!).`
  },
  {
    id: 24,
    unit: 'Unit 5',
    code: 'U5-Q24',
    title: 'Short Note: Fuel Cells (Hydrogen–Oxygen Alkaline Fuel Cell)',
    keywords: 'fuel cell H2 O2 alkaline AFC PEMFC SOFC DMFC porous carbon Pt Pd KOH efficiency Apollo spacecraft',
    cap: 'Fig. 5.2: Cross-Section of Hydrogen–Oxygen (H₂–O₂) Alkaline Fuel Cell Showing Ion & Electron Flow (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q24-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
        </marker>
        <marker id="q24-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <pattern id="q24-electrode" width="8" height="8" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="#334155"/><circle cx="6" cy="6" r="1.3" fill="#0f172a"/>
        </pattern>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">HYDROGEN–OXYGEN (H₂–O₂) ALKALINE FUEL CELL</text>

      <!-- External Wire Circuit & Load Bulb -->
      <polyline points="282,115 282,56 358,56" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <polyline points="402,56 478,56 478,115" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <!-- Load Bulb -->
      <circle cx="380" cy="56" r="18" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
      <path d="M 371 62 Q 380 42 389 62" fill="none" stroke="#dc2626" stroke-width="1.8"/>
      <text x="380" y="33" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ca8a04">External Load (1.23 V)</text>
      <!-- Electron Flow Arrows -->
      <line x1="296" y1="48" x2="346" y2="48" stroke="#dc2626" stroke-width="1.8" marker-end="url(#q24-red)"/>
      <line x1="414" y1="48" x2="464" y2="48" stroke="#dc2626" stroke-width="1.8" marker-end="url(#q24-red)"/>
      <text x="316" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">e⁻ Flow</text>
      <text x="444" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">e⁻ Flow</text>

      <!-- Main Rectangular Cell Housing -->
      <rect x="145" y="115" width="470" height="216" rx="10" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>

      <!-- Left Gas Chamber (H2) -->
      <rect x="147" y="117" width="113" height="212" fill="#fef2f2"/>
      <!-- Right Gas Chamber (O2) -->
      <rect x="500" y="117" width="113" height="212" fill="#f0fdf4"/>
      <!-- Central KOH Electrolyte Chamber -->
      <rect x="304" y="117" width="152" height="212" fill="#eff6ff"/>
      <path d="M 304 140 Q 329 135 354 140 T 404 140 T 456 140" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
      <text x="380" y="182" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">25–40% Aqueous</text>
      <text x="380" y="198" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">KOH Electrolyte</text>

      <!-- OH- Ion Flow Leftward -->
      <line x1="436" y1="242" x2="324" y2="242" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#q24-blue)"/>
      <text x="380" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">OH⁻ Ion Migration</text>

      <!-- Left Porous Carbon + Pt Anode (-) -->
      <rect x="260" y="117" width="44" height="212" fill="url(#q24-electrode)" stroke="#0f172a" stroke-width="2"/>
      <rect x="265" y="176" width="34" height="92" rx="3" fill="#ffffff" fill-opacity="0.92" stroke="#dc2626" stroke-width="1.2"/>
      <text x="282" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Anode</text>
      <text x="282" y="222" text-anchor="middle" font-size="12" font-weight="700" fill="#dc2626">(&minus;)</text>
      <text x="282" y="242" text-anchor="middle" font-size="8.8" fill="#0f172a">Porous</text>
      <text x="282" y="254" text-anchor="middle" font-size="8.8" fill="#0f172a">C + Pt</text>

      <!-- Right Porous Carbon + Pt Cathode (+) -->
      <rect x="456" y="117" width="44" height="212" fill="url(#q24-electrode)" stroke="#0f172a" stroke-width="2"/>
      <rect x="461" y="176" width="34" height="92" rx="3" fill="#ffffff" fill-opacity="0.92" stroke="#16a34a" stroke-width="1.2"/>
      <text x="478" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Cathode</text>
      <text x="478" y="222" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">(+)</text>
      <text x="478" y="242" text-anchor="middle" font-size="8.8" fill="#0f172a">Porous</text>
      <text x="478" y="254" text-anchor="middle" font-size="8.8" fill="#0f172a">C + Pt</text>

      <!-- H2 Inlet & H2O Outlet (Left) -->
      <line x1="65" y1="168" x2="145" y2="168" stroke="#dc2626" stroke-width="2.2" marker-end="url(#q24-red)"/>
      <text x="82" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">H₂ Fuel Inlet</text>

      <line x1="145" y1="288" x2="65" y2="288" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#q24-blue)"/>
      <text x="82" y="274" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Pure H₂O +</text>
      <text x="82" y="306" text-anchor="middle" font-size="9.5" fill="#475569">Unused H₂ Out</text>

      <!-- O2 Inlet & Unused O2 Outlet (Right) -->
      <line x1="695" y1="168" x2="615" y2="168" stroke="#16a34a" stroke-width="2.2" marker-end="url(#q24-blue)"/>
      <text x="678" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">O₂ Oxidant Inlet</text>

      <line x1="615" y1="288" x2="695" y2="288" stroke="#475569" stroke-width="2.2" marker-end="url(#q24-blue)"/>
      <text x="678" y="274" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Unused O₂</text>
      <text x="678" y="306" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Outlet</text>

      <!-- Cell Reactions Footer Box -->
      <rect x="26" y="344" width="708" height="64" rx="6" fill="#f8fafc" stroke="#1e3a8a" stroke-width="1.4"/>
      <text x="195" y="365" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Anode (&minus;): 2H₂ + 4OH⁻ &rarr; 4H₂O + 4e⁻</text>
      <text x="565" y="365" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Cathode (+): O₂ + 2H₂O + 4e⁻ &rarr; 4OH⁻</text>
      <text x="380" y="392" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Overall Reaction: 2H₂(g) + O₂(g) &rarr; 2H₂O(l) + Electrical Energy (~60–75% Efficiency)</text>
    </svg>`,
    body: `
      <h3>1. Definition, Working Principle &amp; Comparison with Batteries</h3>
      <p>A <strong>Fuel Cell</strong> is an electrochemical galvanic cell that continuously converts the chemical energy of a conventional fuel (such as H<sub>2</sub>, CH<sub>4</sub>, or CH<sub>3</sub>OH) and an oxidant (O<sub>2</sub> or air) directly into DC electrical energy <strong>without wasteful combustion</strong>. Unlike primary dry cells (which go dead once internal chemicals deplete) or secondary rechargeable batteries (which store finite charge and need hours of plugging in), fuel cells never discharge or require recharging—they act as clean chemical power generators producing electricity continuously as long as fuel and oxidant are supplied from external reservoirs.</p>

      <h3>2. Hydrogen–Oxygen (H<sub>2</sub>–O<sub>2</sub>) Alkaline Fuel Cell (AFC)</h3>
      <h4>Construction (Bacon Cell / Spacecraft Design — Fig. 5.2):</h4>
      <ul>
        <li><strong>Electrodes (Triple-Phase Interface):</strong> Two porous graphite/carbon or sintered nickel electrodes impregnated with finely divided electrocatalysts—<strong>Platinum (Pt), Palladium (Pd), or Silver (Ag)</strong>. Porosity ensures simultaneous contact between gas fuel, liquid electrolyte, and solid catalyst (the <em>triple-phase boundary</em>).</li>
        <li><strong>Electrolyte:</strong> Concentrated aqueous <strong>25–40% potassium hydroxide (KOH)</strong> solution held between the two porous electrodes (operating at 60–90 &deg;C in modern AFCs or ~200 &deg;C, 20–40 atm in classic Bacon cells).</li>
        <li><strong>Reactant Feeds:</strong> Pure H<sub>2</sub> gas is bubbled into the anode compartment and pure O<sub>2</sub> gas into the cathode compartment under controlled pressure.</li>
      </ul>

      <h4>Exact Cell Reactions &amp; Thermodynamic Potential:</h4>
      <div class="eq">
        <strong>At Anode (&minus;, Oxidation):</strong> 2H<sub>2</sub>(g) + 4OH<sup>&minus;</sup>(aq) &rarr; 4H<sub>2</sub>O(l) + 4e<sup>&minus;</sup><br>
        <strong>At Cathode (+, Reduction):</strong> O<sub>2</sub>(g) + 2H<sub>2</sub>O(l) + 4e<sup>&minus;</sup> &rarr; 4OH<sup>&minus;</sup>(aq)<br>
        <strong>Overall Cell Reaction:</strong> <strong>2H<sub>2</sub>(g) + O<sub>2</sub>(g) &rarr; 2H<sub>2</sub>O(l) + Electrical Energy</strong><br>
        <em>Thermodynamic EMF:</em> E&deg; = &minus;&Delta;G&deg; / (nF) = 237,130 / (2 &times; 96,485) = <strong>1.23 V</strong> (working load ~0.9–1.0 V)
      </div>
      <p>Electrons travel through the external load circuit from anode to cathode doing useful electrical work, while <code>OH<sup>&minus;</sup></code> ions migrate back through the KOH electrolyte from cathode to anode. Multiple cells are stacked in series to obtain high voltage.</p>

      <h3>3. Brief Overview of Major Fuel Cell Types</h3>
      <table>
        <tr><th>Fuel Cell Type</th><th>Electrolyte &amp; Temp</th><th>Mobile Ion &amp; Key Application</th></tr>
        <tr><td><strong>AFC</strong> (Alkaline)</td><td>Aqueous KOH (60–90 &deg;C)</td><td>OH<sup>&minus;</sup> | High efficiency; Apollo &amp; Space Shuttle missions</td></tr>
        <tr><td><strong>PEMFC</strong> (Proton Exchange)</td><td>Solid Nafion polymer membrane (~80 &deg;C)</td><td>H<sup>+</sup> | Fast cold start; hydrogen FCEV cars &amp; buses</td></tr>
        <tr><td><strong>SOFC</strong> (Solid Oxide)</td><td>Ceramic ZrO<sub>2</sub>/Y<sub>2</sub>O<sub>3</sub> (800–1000 &deg;C)</td><td>O<sup>2&minus;</sup> | Uses H<sub>2</sub>, CO, or CH<sub>4</sub>; stationary power plants</td></tr>
        <tr><td><strong>DMFC</strong> (Direct Methanol)</td><td>Polymer membrane (60–90 &deg;C)</td><td>H<sup>+</sup> | Liquid methanol fuel; portable electronics &amp; drones</td></tr>
      </table>

      <h3>4. Advantages, Limitations &amp; Applications</h3>
      <p><strong>Advantages:</strong> (1) Extremely high thermodynamic efficiency (<strong>60–75%</strong> vs. 30–35% Carnot-limited IC engines); (2) <strong>Zero pollution</strong>—only by-product is pure potable water, with zero CO<sub>2</sub>, SO<sub>x</sub>, or NO<sub>x</sub> emissions; (3) Completely silent and vibration-free with no moving parts; (4) Continuous electricity generation without slow recharging cycles; (5) Lightweight modular stack design ideal for remote and aerospace missions.</p>
      <p><strong>Limitations:</strong> (1) Expensive noble metal catalysts (Pt/Pd) raise initial cost; (2) H<sub>2</sub> gas requires heavy high-pressure cylinders or cryogenic tanks; (3) AFC electrolyte KOH is poisoned by even trace atmospheric CO<sub>2</sub> forming insoluble carbonate precipitates (<code>2KOH + CO<sub>2</sub> &rarr; K<sub>2</sub>CO<sub>3</sub> + H<sub>2</sub>O</code>), requiring pure scrubbed feeds.</p>
      <p><strong>Applications:</strong> NASA Apollo &amp; Space Shuttle missions (providing onboard electricity plus pure drinking water for astronauts), zero-emission hydrogen fuel-cell electric vehicles (Toyota Mirai, Hyundai Nexo, hydrogen city buses), air-independent submarine propulsion, remote space weather stations, and uninterrupted hospital, bank, and telecom data-center backup power systems.</p>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("H-O-K = Pure Water + Clean Power"):</strong><br>
    <b>H<sub>2</sub></b> at Anode (&minus;) | <b>O<sub>2</sub></b> at Cathode (+) | <b>K</b>OH electrolyte (OH<sup>&minus;</sup> swims C &rarr; A).<br>
    <b>Overall:</b> 2H<sub>2</sub> + O<sub>2</sub> &rarr; <b>2H<sub>2</sub>O + 1.23 V</b> (60–75% efficiency, powered Apollo astronauts!).`
  },
  {
    id: 25,
    unit: 'Unit 5',
    code: 'U5-Q25',
    title: 'Short Note: Explosives (Chemical Features, Classification & Peaceful Engineering Uses)',
    keywords: 'explosives detonator primary lead azide mercury fulminate low gunpowder propellant high TNT RDX PETN nitroglycerin peaceful uses mining cladding airbag',
    cap: 'Fig. 5.3: Four-Stage Explosive Detonation Train & Sensitivity vs. Power Trade-off (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 400" width="760" height="400" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q25-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <marker id="q25-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
        </marker>
      </defs>
      <rect width="760" height="400" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">FOUR-STAGE EXPLOSIVE DETONATION TRAIN &amp; ENGINEERING USES</text>

      <!-- Stage 1: Initiator -->
      <rect x="26" y="76" width="118" height="106" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.8"/>
      <text x="85" y="98" text-anchor="middle" font-size="10.8" font-weight="700" fill="#854d0e">1. INITIATOR</text>
      <text x="85" y="122" text-anchor="middle" font-size="9.5" fill="#0f172a">Electric Spark /</text>
      <text x="85" y="137" text-anchor="middle" font-size="9.5" fill="#0f172a">Firing Pin / Fuse</text>
      <text x="85" y="164" text-anchor="middle" font-size="9" font-weight="700" fill="#ca8a04">Small Flame/Impact</text>

      <line x1="144" y1="129" x2="174" y2="129" stroke="#dc2626" stroke-width="2.2" marker-end="url(#q25-red)"/>

      <!-- Stage 2: Primary Explosive -->
      <rect x="178" y="76" width="142" height="106" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="249" y="98" text-anchor="middle" font-size="10.8" font-weight="700" fill="#991b1b">2. PRIMARY</text>
      <text x="249" y="114" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">(Detonator)</text>
      <text x="249" y="136" text-anchor="middle" font-size="9.5" fill="#0f172a">Lead Azide Pb(N₃)₂</text>
      <text x="249" y="152" text-anchor="middle" font-size="9.5" fill="#0f172a">Mercury Fulminate</text>
      <text x="249" y="169" text-anchor="middle" font-size="8.8" fill="#7f1d1d">Tiny safe qty; high sens.</text>

      <line x1="320" y1="129" x2="350" y2="129" stroke="#dc2626" stroke-width="2.4" marker-end="url(#q25-red)"/>

      <!-- Stage 3: Booster Charge -->
      <rect x="354" y="76" width="126" height="106" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="417" y="98" text-anchor="middle" font-size="10.8" font-weight="700" fill="#1e3a8a">3. BOOSTER</text>
      <text x="417" y="124" text-anchor="middle" font-size="9.5" fill="#0f172a">PETN / Tetryl</text>
      <text x="417" y="144" text-anchor="middle" font-size="9.2" fill="#475569">Amplifies shockwave</text>
      <text x="417" y="162" text-anchor="middle" font-size="9.2" fill="#475569">to detonate main load</text>

      <line x1="480" y1="129" x2="510" y2="129" stroke="#dc2626" stroke-width="2.6" marker-end="url(#q25-red)"/>

      <!-- Stage 4: Secondary High Explosive + Shockwave Arcs -->
      <rect x="514" y="64" width="154" height="130" rx="8" fill="#0f172a"/>
      <text x="591" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#facc15">4. SECONDARY</text>
      <text x="591" y="104" text-anchor="middle" font-size="10" font-weight="700" fill="#ffffff">HIGH EXPLOSIVE</text>
      <text x="591" y="128" text-anchor="middle" font-size="10" font-weight="600" fill="#93c5fd">TNT, RDX, Dynamite</text>
      <text x="591" y="146" text-anchor="middle" font-size="9.5" fill="#cbd5e1">Picric Acid</text>
      <text x="591" y="170" text-anchor="middle" font-size="9" font-weight="700" fill="#fca5a5">Supersonic Brisance</text>
      <text x="591" y="184" text-anchor="middle" font-size="9" fill="#cbd5e1">(5,000–8,500 m/s)</text>

      <!-- Supersonic Shockwave Arcs & Expanding Gas Arrows -->
      <path d="M 678 88 Q 702 129 678 170" fill="none" stroke="#dc2626" stroke-width="2.4"/>
      <path d="M 694 72 Q 726 129 694 186" fill="none" stroke="#f97316" stroke-width="2" stroke-dasharray="5,3"/>
      <line x1="680" y1="110" x2="732" y2="85" stroke="#dc2626" stroke-width="1.8" marker-end="url(#q25-red)"/>
      <line x1="686" y1="129" x2="740" y2="129" stroke="#dc2626" stroke-width="1.8" marker-end="url(#q25-red)"/>
      <line x1="680" y1="148" x2="732" y2="173" stroke="#dc2626" stroke-width="1.8" marker-end="url(#q25-red)"/>
      <text x="716" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Hot Gases</text>
      <text x="716" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Shockwave</text>

      <!-- Opposing Power vs Sensitivity Arrows -->
      <rect x="26" y="218" width="708" height="32" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/>
      <line x1="46" y1="234" x2="714" y2="234" stroke="#1e3a8a" stroke-width="2.5" marker-end="url(#q25-blue)"/>
      <rect x="240" y="222" width="280" height="24" fill="#ffffff"/>
      <text x="380" y="238" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">INCREASING EXPLOSIVE POWER &amp; STABILITY &rarr;</text>

      <rect x="26" y="260" width="708" height="32" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
      <line x1="714" y1="276" x2="46" y2="276" stroke="#dc2626" stroke-width="2.5" marker-end="url(#q25-red)"/>
      <rect x="240" y="264" width="280" height="24" fill="#ffffff"/>
      <text x="380" y="280" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">&larr; INCREASING SENSITIVITY (Heat / Friction)</text>

      <!-- Equation + Peaceful Uses Box -->
      <rect x="26" y="306" width="708" height="82" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.4"/>
      <text x="380" y="328" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Nitroglycerin: 4C₃H₅(ONO₂)₃(l) &rarr; 12CO₂ + 10H₂O + 6N₂ + O₂ + Heat (4 mol liquid &rarr; 29 mol hot gas!)</text>
      <text x="380" y="352" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">6 Peaceful Civil &amp; Industrial Uses (M-C-D-O-W-A):</text>
      <text x="380" y="372" text-anchor="middle" font-size="10" fill="#0f172a">Mining/Quarrying &bull; Tunnels/Dams &bull; Controlled Demolition &bull; Oil Well Perforation &bull; Metal Cladding &bull; Airbags</text>
    </svg>`,
    body: `
      <h3>1. Definition &amp; Essential Chemical Features</h3>
      <p>An <strong>Explosive</strong> is a solid or liquid chemical substance (or intimate mixture of fuels and oxidizers) capable of undergoing extremely rapid, self-propagating exothermic decomposition upon initiation by heat, shock, friction, or electric spark, liberating an enormous volume of hot expanding gases (<code>CO<sub>2</sub>, N<sub>2</sub>, H<sub>2</sub>O, CO</code>) within microseconds and generating a supersonic high-pressure blast wave.</p>
      <p><strong>Essential Chemical Features &amp; Oxygen Balance:</strong> Explosives must satisfy three requirements: (1) possess built-in unstable, energy-rich covalent bonds such as nitro (<code>&minus;NO<sub>2</sub></code>), nitrate ester (<code>&minus;O&minus;NO<sub>2</sub></code>), nitramine (<code>&minus;N&minus;NO<sub>2</sub></code>), or azide (<code>&minus;N<sub>3</sub></code>) alongside oxidizable carbon and hydrogen atoms; (2) have sufficient internal oxygen (ideally near zero <em>oxygen balance</em>) to burn rapidly without needing external atmospheric air; and (3) remain thermally and mechanically stable during normal storage, handling, and transport.</p>
      <div class="eq">
        <strong>Example — Nitroglycerin Decomposition:</strong><br>
        4C<sub>3</sub>H<sub>5</sub>(ONO<sub>2</sub>)<sub>3</sub>(l) &rarr; 12CO<sub>2</sub>(g) + 10H<sub>2</sub>O(g) + 6N<sub>2</sub>(g) + O<sub>2</sub>(g) + Heat<br>
        <em>(Just 4 moles of compact liquid instantly expand into <strong>29 moles</strong> of superheated gases at &gt;3000 &deg;C!)</em>
      </div>
      <p><strong>Safe Storage &amp; Handling Precautions:</strong> Store primary detonators separately from secondary high explosives in cool, ventilated, lightning-protected magazines; strictly prohibit sparks, open flames, friction impacts, or metal tools near explosive powders.</p>

      <h3>2. Classification &amp; Explosive Train Mechanism</h3>
      <p>For safe handling, large secondary high explosives cannot be ignited by a simple match—they require a stepped <strong>Explosive Train</strong> (Fig. 5.3): a tiny mechanical/electric <strong>Initiator</strong> fires a small sensitive <strong>Primary Detonator</strong>, which shocks a <strong>Booster Charge</strong> (PETN/Tetryl) to reliably detonate the main insensitive <strong>Secondary High Explosive</strong>.</p>
      <table>
        <tr><th>Class</th><th>Sensitivity &amp; Action</th><th>Velocity &amp; Role</th><th>Key Examples &amp; Chemistry</th></tr>
        <tr><td><strong>1. Primary / Initiating (Detonators)</strong></td><td>Extremely sensitive to heat, spark, or friction; explodes violently</td><td>Detonates instantly; used in tiny caps to trigger boosters</td><td><strong>Lead azide [Pb(N<sub>3</sub>)<sub>2</sub>]</strong>, <strong>Mercury fulminate [Hg(ONC)<sub>2</sub>]</strong></td></tr>
        <tr><td><strong>2. Low Explosives (Propellants)</strong></td><td>Moderate sensitivity; undergo rapid burning (<strong>deflagration</strong>)</td><td>Subsonic (&lt;300 m/s); generates steady pushing pressure without shattering</td><td><strong>Gunpowder</strong> (75% KNO<sub>3</sub> + 15% C + 10% S), <strong>Nitrocellulose (Guncotton)</strong></td></tr>
        <tr><td><strong>3. High Explosives (Secondary)</strong></td><td>Insensitive to normal shock/fire; need detonator + booster</td><td>Supersonic (<strong>5,000–8,500 m/s</strong>); tremendous shattering power (<strong>brisance</strong>)</td><td><strong>TNT</strong> (nitration of toluene), <strong>RDX</strong>, <strong>PETN</strong>, <strong>Dynamite</strong> (nitroglycerin absorbed in kieselguhr/wood pulp), <strong>Picric acid</strong></td></tr>
      </table>

      <h3>3. Six Peaceful Civilian &amp; Engineering Applications</h3>
      <ol>
        <li><strong>Mining &amp; Quarrying:</strong> Controlled bench blasting fractures hard iron ore, coal seams, limestone, copper ore, and building granite safely and economically.</li>
        <li><strong>Civil Engineering (Tunnelling, Highways &amp; Dams):</strong> Excavating mountain railway/metro tunnels, cutting steep highway rock passes, and quarrying aggregate for hydroelectric dams.</li>
        <li><strong>Controlled Demolition:</strong> Precision-timed micro-charges implode condemned concrete towers, chimneys, and bridges cleanly into their own footprint without damaging adjacent buildings.</li>
        <li><strong>Oil &amp; Gas Well Perforation &amp; Seismic Surveys:</strong> Shaped charges pierce steel well casings deep underground to open hydrocarbon flow channels and generate seismic waves to map petroleum reservoirs.</li>
        <li><strong>Explosive Metal Welding / Cladding:</strong> High-velocity blast pressure metallurgically bonds incompatible metals (e.g., titanium or stainless steel cladding onto thick carbon-steel reactor plates) at ambient temperature.</li>
        <li><strong>Automotive Airbags, Space &amp; Pyrotechnics:</strong> Rapid controlled decomposition of <strong>Sodium Azide (2NaN<sub>3</sub> &rarr; 2Na + 3N<sub>2</sub>&uarr;)</strong> generates pure N<sub>2</sub> gas in 30 milliseconds to inflate vehicle safety airbags, saving millions of lives; precision pyrotechnic bolts trigger spacecraft solar-array deployment, emergency ejection seats, and celebratory fireworks.</li>
      </ol>
      <p><strong>Summary Distinction:</strong> Primary explosives trigger detonation, low explosives propel smoothly without shattering rock/barrels, and secondary high explosives deliver maximum supersonic brisance safely when initiated by a booster.</p>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("P-L-H = Trigger, Push, Shatter | Peaceful = M-C-D-O-W-A"):</strong><br>
    <b>P</b>rimary = Trigger (Lead azide) | <b>L</b>ow = Push (Gunpowder 75:15:10) | <b>H</b>igh = Shatter (TNT/RDX/PETN).<br>
    <b>6 Peaceful Uses:</b> <b>M</b>ining, <b>C</b>ivil tunnels/dams, <b>D</b>emolition, <b>O</b>il wells, <b>W</b>elding/cladding, <b>A</b>irbags (NaN<sub>3</sub>).`
  },
  {
    id: 26,
    unit: 'Unit 5',
    code: 'U5-Q26',
    title: 'Short Note: Biodegradable Polymers (Mechanism, Types & Applications)',
    keywords: 'biodegradable polymers ester amide glycosidic hydrolysis PLA polylactic acid PHBV PGA nylon 2 nylon 6 sutures packaging',
    cap: 'Fig. 5.4: Closed-Loop Enzymatic Biodegradation Lifecycle of Biopolymers (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 420" width="760" height="420" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q26-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
        </marker>
        <marker id="q26-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
        </marker>
      </defs>
      <rect width="760" height="420" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">CLOSED-LOOP BIODEGRADATION CYCLE OF BIOPOLYMERS</text>

      <!-- NODE 1 (TOP LEFT): RENEWABLE BIOMASS -->
      <rect x="64" y="48" width="210" height="82" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <ellipse cx="90" cy="84" rx="12" ry="7" fill="#22c55e" transform="rotate(-25 90 84)"/>
      <text x="182" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">1. Renewable Biomass</text>
      <text x="182" y="90" text-anchor="middle" font-size="9.5" fill="#0f172a">Corn Starch, Sugarcane</text>
      <text x="182" y="106" text-anchor="middle" font-size="9.5" fill="#475569">&rarr; Lactic Acid Monomer</text>

      <!-- Arrow Node 1 -> Node 2 -->
      <line x1="274" y1="89" x2="478" y2="89" stroke="#16a34a" stroke-width="2.2" marker-end="url(#q26-green)"/>
      <text x="376" y="78" text-anchor="middle" font-size="9.8" font-weight="700" fill="#166534">Condensation Polymerization</text>

      <!-- NODE 2 (TOP RIGHT): BIODEGRADABLE POLYMER -->
      <rect x="482" y="48" width="216" height="82" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>
      <polygon points="502,74 526,74 522,106 506,106" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.3"/>
      <text x="606" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">2. Biodegradable Polymer</text>
      <text x="606" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">PLA, PHBV, PGA, Nylon-2-6</text>
      <text x="606" y="106" text-anchor="middle" font-size="9.2" fill="#1d4ed8">[&minus;O&minus;CH(CH₃)&minus;CO&minus;]ₙ</text>

      <!-- Arrow Node 2 -> Node 3 -->
      <path d="M 624 130 L 624 176" fill="none" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#q26-blue)"/>
      <text x="676" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">Compost / Soil</text>

      <!-- NODE 3 (MIDDLE RIGHT): MICROBIAL ATTACK -->
      <rect x="492" y="180" width="218" height="82" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="2"/>
      <ellipse cx="520" cy="216" rx="11" ry="6" fill="#eab308" stroke="#713f12" stroke-width="1.1"/>
      <circle cx="522" cy="232" r="5" fill="#fde047" stroke="#713f12" stroke-width="1"/>
      <text x="614" y="203" text-anchor="middle" font-size="10.8" font-weight="700" fill="#854d0e">3. Microbial Attack</text>
      <text x="614" y="221" text-anchor="middle" font-size="9.5" fill="#0f172a">Bacteria &amp; Fungi secrete</text>
      <text x="614" y="237" text-anchor="middle" font-size="9.5" fill="#713f12">extracellular enzymes</text>

      <!-- Arrow Node 3 -> Node 4 -->
      <path d="M 590 262 L 590 308 L 510 308" fill="none" stroke="#1d4ed8" stroke-width="2.2" marker-end="url(#q26-blue)"/>

      <!-- NODE 4 (BOTTOM CENTER): HYDROLYSIS & CHAIN SCISSION -->
      <rect x="256" y="274" width="248" height="76" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
      <text x="380" y="295" text-anchor="middle" font-size="10.8" font-weight="700" fill="#0f172a">4. Hydrolysis &amp; Chain Scission</text>
      <text x="380" y="313" text-anchor="middle" font-size="9.5" fill="#dc2626">Cleaves &minus;COO&minus; (Ester) / &minus;CONH&minus;</text>
      <text x="380" y="329" text-anchor="middle" font-size="9.2" fill="#475569">+ H₂O &rarr; Short Oligomers &amp; Monomers</text>

      <!-- Arrow Node 4 -> Node 5 -->
      <path d="M 256 308 L 170 308 L 170 266" fill="none" stroke="#16a34a" stroke-width="2.2" marker-end="url(#q26-green)"/>

      <!-- NODE 5 (MIDDLE LEFT): MINERALIZATION -->
      <rect x="52" y="180" width="218" height="82" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <text x="161" y="203" text-anchor="middle" font-size="10.8" font-weight="700" fill="#166534">5. Mineralization</text>
      <text x="161" y="221" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">CO₂ + H₂O + CH₄ + Biomass</text>
      <text x="161" y="238" text-anchor="middle" font-size="9.2" fill="#166534">Zero microplastic residue!</text>

      <!-- Arrow Node 5 -> Node 1 (Photosynthesis Loop) -->
      <line x1="161" y1="180" x2="161" y2="134" stroke="#16a34a" stroke-width="2.4" marker-end="url(#q26-green)"/>
      <text x="96" y="158" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">Photosynthesis</text>

      <!-- Bottom Key Requirement Strip -->
      <rect x="52" y="366" width="658" height="38" rx="6" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.3"/>
      <text x="380" y="389" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Structural Key: Hydrolysable &minus;COO&minus; (ester), &minus;CONH&minus; (amide), or &minus;O&minus; (glycosidic) bonds (Unlike non-degradable C&minus;C PVC/PE!)</text>
    </svg>`,
    body: `
      <h3>1. Definition, Need &amp; Structural Requirement</h3>
      <p>Conventional synthetic plastics (Polyethylene, Polypropylene, PVC, Polystyrene) cause severe solid-waste accumulation and ocean microplastic pollution because their saturated carbon–carbon (<code>&minus;C&minus;C&minus;</code>) single-bond backbones resist microbial attack for 300–500 years. <strong>Biodegradable Polymers</strong> are natural or synthetic polymeric materials capable of undergoing complete decomposition through the enzymatic action of naturally occurring microorganisms (bacteria, fungi, algae) into harmless low-molecular-weight compounds—carbon dioxide (CO<sub>2</sub>), water (H<sub>2</sub>O), methane (CH<sub>4</sub>), inorganic salts, and fertile organic humus/biomass—within months in soil or industrial compost.</p>
      <p><strong>Structural Requirement for Biodegradability:</strong> To be digestible by microorganisms, a polymer must possess <strong>hydrolysable functional linkages</strong> along its main chain—principally <strong>ester (<code>&minus;COO&minus;</code>), amide (<code>&minus;CONH&minus;</code>), urethane, or glycosidic ether (<code>&minus;O&minus;</code>)</strong> bonds—combined with flexible aliphatic backbones, hydrophilic polar end-groups, and moderate-to-low crystallinity so water and enzymes can penetrate the bulk polymer matrix easily.</p>

      <h3>2. Three-Step Biodegradation Mechanism (Fig. 5.4)</h3>
      <ol>
        <li><strong>Microbial Colonization &amp; Enzyme Secretion:</strong> Soil/compost bacteria and fungi attach to the wet polymer surface forming a biofilm and secrete extracellular hydrolase and depolymerase enzymes (esterases, lipases, proteases).</li>
        <li><strong>Enzymatic Hydrolysis &amp; Chain Scission:</strong> Enzymes catalyze cleavage of hydrolysable <code>&minus;COO&minus;</code> or <code>&minus;CONH&minus;</code> linkages with environmental moisture (<code>H<sub>2</sub>O</code>), rapidly fragmenting high-molecular-weight insoluble polymer chains into water-soluble short oligomers, dimers, and monomers.</li>
        <li><strong>Assimilation &amp; Complete Mineralization:</strong> Microorganisms transport these small water-soluble fragments across their cell membranes and metabolize them inside cellular respiration pathways into <strong>CO<sub>2</sub> + H<sub>2</sub>O</strong> (aerobic composting) or <strong>CH<sub>4</sub> + CO<sub>2</sub></strong> (anaerobic biogas digesters), plus clean microbial biomass.</li>
      </ol>

      <h3>3. Classification &amp; Key Examples with Reactions</h3>
      <ul>
        <li><strong>Natural Biopolymers:</strong> Starch, Cellulose, Chitosan (from crustacean shells), Proteins (Collagen, Gelatin).</li>
        <li><strong>Synthetic / Semi-Synthetic Biodegradable Polymers:</strong>
          <ol>
            <li><strong>Polylactic Acid (PLA):</strong> Thermoplastic aliphatic polyester synthesized from renewable corn/sugarcane starch fermented to lactic acid:
              <div class="eq">n HO&minus;CH(CH<sub>3</sub>)&minus;COOH (Lactic Acid) &rarr; [ &minus;O&minus;CH(CH<sub>3</sub>)&minus;CO&minus; ]<sub>n</sub> (PLA) + nH<sub>2</sub>O</div>
            </li>
            <li><strong>PHBV (Poly-&beta;-hydroxybutyrate-co-&beta;-hydroxyvalerate):</strong> Bacterial aliphatic polyester copolymer produced by fermentation of glucose/propionic acid using <em>Alcaligenes eutrophus</em>; combines 3-hydroxybutanoic acid (stiffness) and 3-hydroxypentanoic acid (flexibility), degrading completely within months in soil or marine water:
              <div class="eq">3-Hydroxybutanoic acid + 3-Hydroxypentanoic acid &rarr; PHBV Copolymer + nH<sub>2</sub>O</div>
            </li>
            <li><strong>PGA (Polyglycolic Acid):</strong> Simple linear aliphatic polyester obtained from glycolic acid (<code>HO&minus;CH<sub>2</sub>&minus;COOH</code>); high tensile strength and rapid bio-absorption inside the human body.</li>
            <li><strong>Nylon-2–Nylon-6:</strong> Alternating polyamide copolymer of <strong>Glycine</strong> (<code>H<sub>2</sub>N&minus;CH<sub>2</sub>&minus;COOH</code>) and <strong>&epsilon;-Aminocaproic acid</strong> (<code>H<sub>2</sub>N&minus;(CH<sub>2</sub>)<sub>5</sub>&minus;COOH</code>) containing enzyme-cleavable amide bonds.</li>
          </ol>
        </li>
      </ul>

      <h3>4. Factors Affecting Rate, Advantages, Limitations &amp; Applications</h3>
      <p><strong>Factors Controlling Degradation Rate:</strong> Lower molecular weight, lower crystallinity (more amorphous regions), higher hydrophilicity, optimal composting temperature (50–60 &deg;C), and adequate moisture &amp; oxygen accelerate microbial breakdown. Unlike <em>oxo-degradable</em> plastics (which merely crumble into invisible microplastics), true biodegradable polymers mineralize 100% into CO<sub>2</sub> and biomass.</p>
      <p><strong>Advantages &amp; Limitations:</strong> Eliminates landfill plastic persistence and marine microplastics; derived from annually renewable agricultural crops (corn, sugarcane, cassava) reducing fossil petroleum dependence; completely biocompatible, non-toxic, and safe for human medical implants. <em>Limitations:</em> Higher production cost than commodity petroleum PE/PP, lower heat-distortion temperature (~55–60 &deg;C for unmodified PLA), and requirement of controlled industrial aerobic composting facilities (55 &deg;C with active soil microbes and moisture) for rapid complete breakdown.</p>
      <p><strong>Applications:</strong></p>
      <ul>
        <li><strong>Biomedical &amp; Pharma:</strong> Dissolvable surgical sutures (PGA, PLA—eliminating second surgery for stitch removal!), orthopedic bone pins/screws, tissue-engineering scaffolds, and controlled-release drug microcapsules (PHBV).</li>
        <li><strong>Packaging &amp; Food Service:</strong> Compostable coffee cups, cutlery, food trays, shopping bags, and 3D-printing filaments (PLA).</li>
        <li><strong>Agriculture &amp; Horticulture:</strong> Biodegradable crop mulch films, biodegradable plant nursery pots, and slow-release urea fertilizer capsules that enrich soil cleanly without leaving plastic litter behind.</li>
      </ul>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("Ester/Amide = Edible for Microbes | 4 Examples = P-P-P-N"):</strong><br>
    <b>Why Degradable?</b> Contains <b>&minus;COO&minus;</b> (Ester) or <b>&minus;CONH&minus;</b> (Amide) bonds, NOT inert C&minus;C!<br>
    <b>4 Star Examples (P-P-P-N):</b> <b>P</b>LA (Corn/Lactic acid), <b>P</b>HBV (Bacterial copolymer), <b>P</b>GA (Surgical sutures), <b>N</b>ylon-2–Nylon-6 (Glycine + Aminocaproic acid).`
  },
  {
    id: 27,
    unit: 'Unit 5',
    code: 'U5-Q27',
    title: 'Short Note: Conducting Polymers (Conjugation, p- & n-Doping & Applications)',
    keywords: 'conducting polymers conjugated pi system polyacetylene polyaniline PANI polypyrrole polythiophene p-doping oxidative I2 FeCl3 n-doping reductive Na OLED sensors',
    cap: 'Fig. 5.5: Conduction Mechanism in Polyacetylene via Oxidative (p-Doping) and Reductive (n-Doping) (Click to Zoom)',
    diagram: `<svg viewBox="0 0 760 410" width="760" height="410" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="q27-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
        </marker>
        <marker id="q27-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
        </marker>
      </defs>
      <rect width="760" height="410" fill="#ffffff"/>
      <text x="380" y="21" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="13.5" font-weight="700" fill="#0f172a">CONDUCTING POLYMERS: CONJUGATED BACKBONE &amp; p / n DOPING</text>

      <!-- PANEL 1: UNDOPED POLYACETYLENE -->
      <rect x="24" y="38" width="712" height="104" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="40" y="59" font-size="11" font-weight="700" fill="#0f172a">1. UNDOPED CONJUGATED POLYACETYLENE (Insulator / Semiconductor: ~10⁻⁸ S/cm)</text>
      <!-- Conjugated zig-zag chain -->
      <polyline points="56,102 96,82 136,102 176,82 216,102 256,82 296,102 336,82 376,102 416,82 456,102" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <!-- Alternating double bonds -->
      <line x1="60" y1="108" x2="96" y2="90" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="140" y1="108" x2="176" y2="90" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="220" y1="108" x2="256" y2="90" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="300" y1="108" x2="336" y2="90" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="380" y1="108" x2="416" y2="90" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="256" y="128" text-anchor="middle" font-size="10" font-weight="600" fill="#475569">Alternating &minus;CH=CH&minus;CH=CH&minus; conjugated &pi;-system (Zero free charge carriers)</text>
      <rect x="492" y="74" width="228" height="52" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.2"/>
      <text x="606" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">4 Famous ICPs:</text>
      <text x="606" y="112" text-anchor="middle" font-size="9.5" fill="#0f172a">Polyacetylene, Polyaniline (PANI),</text>
      <text x="606" y="123" text-anchor="middle" font-size="9.5" fill="#0f172a">Polypyrrole (PPy), Polythiophene</text>

      <!-- PANEL 2: p-DOPING (OXIDATIVE) -->
      <rect x="24" y="156" width="712" height="114" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.6"/>
      <text x="40" y="177" font-size="11" font-weight="700" fill="#991b1b">2. p-DOPING (Oxidative Doping with Lewis Acids: I₂, FeCl₃, Br₂ &rarr; ~10&sup2; S/cm!)</text>
      <polyline points="56,226 96,206 136,226 176,206 216,226 256,206 296,226 336,206 376,226 416,206 456,226" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="60" y1="232" x2="96" y2="214" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="140" y1="232" x2="176" y2="214" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="300" y1="232" x2="336" y2="214" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="380" y1="232" x2="416" y2="214" stroke="#dc2626" stroke-width="1.8"/>
      <!-- Mobile Positive Hole (+) -->
      <circle cx="216" cy="216" r="12" fill="#dc2626" stroke="#ffffff" stroke-width="1.5"/>
      <text x="216" y="221" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">+</text>
      <line x1="234" y1="216" x2="294" y2="216" stroke="#dc2626" stroke-width="2" marker-end="url(#q27-red)"/>
      <text x="262" y="198" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Mobile Hole</text>
      <!-- Counter ion I3- -->
      <circle cx="216" cy="252" r="12" fill="#ffffff" stroke="#991b1b" stroke-width="1.4"/>
      <text x="216" y="256" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">I₃⁻</text>
      <rect x="492" y="192" width="228" height="62" rx="5" fill="#ffffff" stroke="#fca5a5" stroke-width="1.2"/>
      <text x="606" y="212" text-anchor="middle" font-size="9.8" font-weight="700" fill="#991b1b">Oxidation removes e⁻ &rarr; +Hole:</text>
      <text x="606" y="232" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f172a">[&minus;CH=CH&minus;]ₙ + 3/2 I₂ &rarr;</text>
      <text x="606" y="246" text-anchor="middle" font-size="9.8" font-weight="700" fill="#dc2626">[&minus;CH=CH&minus;]ₙ⁺ I₃⁻</text>

      <!-- PANEL 3: n-DOPING (REDUCTIVE) -->
      <rect x="24" y="284" width="712" height="114" rx="8" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>
      <text x="40" y="305" font-size="11" font-weight="700" fill="#1e3a8a">3. n-DOPING (Reductive Doping with Lewis Bases: Na, K &rarr; ~10&sup2; S/cm!)</text>
      <polyline points="56,354 96,334 136,354 176,334 216,354 256,334 296,354 336,334 376,354 416,334 456,354" fill="none" stroke="#0f172a" stroke-width="2.2"/>
      <line x1="60" y1="360" x2="96" y2="342" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="140" y1="360" x2="176" y2="342" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="300" y1="360" x2="336" y2="342" stroke="#1d4ed8" stroke-width="1.8"/>
      <line x1="380" y1="360" x2="416" y2="342" stroke="#1d4ed8" stroke-width="1.8"/>
      <!-- Mobile Negative Electron (-) -->
      <circle cx="216" cy="344" r="12" fill="#1d4ed8" stroke="#ffffff" stroke-width="1.5"/>
      <text x="216" y="349" text-anchor="middle" font-size="14" font-weight="800" fill="#ffffff">&minus;</text>
      <line x1="234" y1="344" x2="294" y2="344" stroke="#1d4ed8" stroke-width="2" marker-end="url(#q27-blue)"/>
      <text x="262" y="326" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">Mobile e⁻</text>
      <!-- Counter ion Na+ -->
      <circle cx="216" cy="380" r="12" fill="#ffffff" stroke="#1e3a8a" stroke-width="1.4"/>
      <text x="216" y="384" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Na⁺</text>
      <rect x="492" y="320" width="228" height="62" rx="5" fill="#ffffff" stroke="#93c5fd" stroke-width="1.2"/>
      <text x="606" y="340" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1e3a8a">Reduction injects extra e⁻:</text>
      <text x="606" y="360" text-anchor="middle" font-size="9.8" font-weight="700" fill="#0f172a">[&minus;CH=CH&minus;]ₙ + Na &rarr;</text>
      <text x="606" y="374" text-anchor="middle" font-size="9.8" font-weight="700" fill="#1d4ed8">Na⁺ [&minus;CH=CH&minus;]ₙ⁻</text>
    </svg>`,
    body: `
      <h3>1. Definition &amp; Structural Prerequisite</h3>
      <p>Conventional polymers (polyethylene, PVC) are electrical insulators because their valence electrons are tightly localized in covalent single bonds. <strong>Conducting Polymers (CPs)</strong> are specialized organic polymers that conduct electricity like metals or semiconductors while retaining the lightweight, flexible, and corrosion-free properties of plastics.</p>
      <p><strong>Key Structural Requirement:</strong> Presence of an extended <strong>conjugated &pi;-electron system</strong> (alternating single and double carbon–carbon bonds, e.g., <code>&minus;CH=CH&minus;CH=CH&minus;</code>, or aromatic rings) where delocalized &pi;-electrons can move along the entire polymer backbone once charge carriers are introduced.</p>
      <p><strong>Four Major Examples:</strong> <strong>Polyacetylene</strong> (discovered by Shirakawa, MacDiarmid &amp; Heeger — 2000 Nobel Prize), <strong>Polyaniline (PANI)</strong>, <strong>Polypyrrole (PPy)</strong>, and <strong>Polythiophene</strong>.</p>

      <h3>2. Classification of Conducting Polymers</h3>
      <ul>
        <li><strong>Intrinsically Conducting Polymers (ICPs):</strong> Polymers whose own conjugated backbone conducts electricity natively (undoped conductivity <code>~10<sup>&minus;8</sup> S/cm</code>), boosted by <strong>10<sup>8</sup> to 10<sup>12</sup> times</strong> upon chemical doping (reaching <code>10<sup>2</sup>–10<sup>5</sup> S/cm</code>, close to copper!).</li>
        <li><strong>Extrinsically Conducting Polymers:</strong> Ordinary insulating polymers (like epoxy or PVC) made conductive by physically blending conductive fillers such as carbon black, graphite powder, or metallic silver/nickel flakes (used in antistatic flooring &amp; EMI gaskets).</li>
      </ul>

      <h3>3. Doping Mechanisms &amp; Exact Equations (Fig. 5.5)</h3>
      <ol>
        <li><strong>p-Doping (Oxidative Doping):</strong> Achieved by treating an ICP with an oxidizing agent / <strong>Lewis acid</strong> such as iodine vapour (<code>I<sub>2</sub></code>), bromine (<code>Br<sub>2</sub></code>), or ferric chloride (<code>FeCl<sub>3</sub></code>). The dopant removes electrons from the conjugated &pi;-system, leaving behind mobile positive charges (<strong>positive holes / polarons</strong>) that migrate freely along the chain:
          <div class="eq">[ &minus;CH=CH&minus; ]<sub>n</sub> + (3/2) I<sub>2</sub> &rarr; [ &minus;CH=CH&minus; ]<sub>n</sub><sup>+</sup> I<sub>3</sub><sup>&minus;</sup> &nbsp; <em>(Positive Hole + Triiodide counter-ion)</em></div>
        </li>
        <li><strong>n-Doping (Reductive Doping):</strong> Achieved by treating an ICP with a strong reducing agent / <strong>Lewis base</strong> such as alkali metals (<code>Na, K, Li</code>) or sodium naphthalide. The dopant injects extra electrons into the conduction band (LUMO) of the conjugated chain, forming mobile negative charge carriers (<strong>negative polarons / solitons</strong>):
          <div class="eq">[ &minus;CH=CH&minus; ]<sub>n</sub> + Na &rarr; Na<sup>+</sup> [ &minus;CH=CH&minus; ]<sub>n</sub><sup>&minus;</sup> &nbsp; <em>(Mobile electron + Sodium counter-ion)</em></div>
        </li>
      </ol>
      <p><strong>Band-Gap Explanation &amp; PANI Synthesis:</strong> Undoped conjugated polymers behave as wide-bandgap semiconductors (~1.5–3 eV). Doping introduces new intermediate polaronic energy levels inside the band gap, allowing effortless charge hopping along chains and across adjacent chains. For example, <strong>Polyaniline (PANI)</strong> is easily synthesized by oxidative polymerization of aniline in aqueous HCl using ammonium persulphate [<code>(NH<sub>4</sub>)<sub>2</sub>S<sub>2</sub>O<sub>8</sub></code>], yielding the highly conductive green <em>emeraldine salt</em> form.</p>

      <h3>4. Comparison: p-Doping vs. n-Doping</h3>
      <table>
        <tr><th>Feature</th><th>p-Doping (Oxidative)</th><th>n-Doping (Reductive)</th></tr>
        <tr><td><strong>Reagent Used</strong></td><td>Lewis acids / Oxidants (I<sub>2</sub>, Br<sub>2</sub>, AsF<sub>5</sub>, FeCl<sub>3</sub>)</td><td>Lewis bases / Reductants (Na, K, Li, Na-naphthalide)</td></tr>
        <tr><td><strong>Charge Carrier Created</strong></td><td><strong>Positive holes (+ polarons)</strong> via e<sup>&minus;</sup> removal</td><td><strong>Negative electrons (&minus; polarons)</strong> via e<sup>&minus;</sup> injection</td></tr>
        <tr><td><strong>Environmental Stability</strong></td><td>Generally air-stable (widely used commercially)</td><td>Highly sensitive to atmospheric moisture &amp; oxygen</td></tr>
      </table>

      <h3>5. Advantages &amp; Four Major Engineering Applications</h3>
      <p><strong>Advantages:</strong> Much lighter and easier to mold, print, or spin-coat than copper/metals; corrosion-resistant; tunable electrical conductivity spanning 12 orders of magnitude; mechanically flexible and bendable.</p>
      <ol>
        <li><strong>Flexible OLEDs &amp; Wearable Electronics:</strong> Polythiophene (PEDOT:PSS) and polyaniline power flexible smartphone displays, foldable screens, organic transistors (OFETs), and printed RFID circuits.</li>
        <li><strong>Lightweight Rechargeable Batteries, Supercapacitors &amp; Solar Cells:</strong> High specific capacitance redox electrodes for solid-state supercapacitors and flexible organic photovoltaic solar panels.</li>
        <li><strong>Chemical/Biosensors &amp; EMI/Antistatic Shielding:</strong> PPy and PANI films detect trace NH<sub>3</sub>, NO<sub>2</sub>, and blood glucose via instant resistance shifts; coat aerospace &amp; telecom housings for antistatic discharge and stealth EMI shielding.</li>
        <li><strong>Electrochromic Smart Windows &amp; Anti-Corrosive Coatings:</strong> PANI smart glass changes tint reversibly under low voltage; emeraldine-salt PANI primers passivate carbon steel against rusting.</li>
      </ol>
    `,
    trick: `<strong>🧠 Exam Memory Trick ("4 P's + p=Hole, n=Electron"):</strong><br>
    <b>4 Famous Examples:</b> <b>P</b>olyacetylene, <b>P</b>olyaniline (PANI), <b>P</b>olypyrrole (PPy), <b>P</b>olythiophene.<br>
    <b>p-Doping:</b> <b>O</b>xidation with Lewis Acid (I<sub>2</sub>/FeCl<sub>3</sub>) &rarr; creates <b>+ Hole</b> (<code>I<sub>3</sub><sup>&minus;</sup></code> counter-ion).<br>
    <b>n-Doping:</b> <b>R</b>eduction with Lewis Base (Na/K) &rarr; injects <b>&minus; Electron</b> (<code>Na<sup>+</sup></code> counter-ion).`
  }
);
