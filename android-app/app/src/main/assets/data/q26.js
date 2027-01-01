window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 26,
  unit: 'Unit 5',
  code: 'U5-Q26',
  marks: 6,
  title: 'Biodegradable Polymers (Mechanism, Structures & Applications)',
  keywords: 'biodegradable polymers microbial enzymes PLA lactic acid PHBV PGA Nylon-2-nylon-6 glycine sutures composting bio-based vs biodegradable',
  diagrams: [
    {
      title: 'Fig. 5.4: Closed Carbon Biodegradation Cycle & Repeating-Unit Structures',
      caption: 'Draw Left Closed Biomass-Polymer-Mineralisation-Photosynthesis Cycle and Right Repeating-Unit chemical structures for PLA, PHBV, PGA & Nylon-2-nylon-6.',
      drawSteps: [
        'Draw Left Closed Cycle: Solar Photosynthesis -> Renewable Biomass -> Biodegradable Polymer Synthesis -> Product Use -> Microbial Enzymatic Hydrolysis -> Mineralisation (CO2 + H2O + Biomass).',
        'Draw Right Repeating Units Panel cleanly: PLA [-O-CH(CH3)-CO-]n, PGA [-O-CH2-CO-]n, PHBV copolymer units, and Nylon-2-nylon-6 [-NH-CH2-CO-NH-(CH2)5-CO-]n.',
        'Include key distinction box: Bio-based (Feedstock Source) != Biodegradable (Microbial End-of-Life).'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Biodegradable polymer closed cycle and repeating-unit structures">
  <defs>
    <marker id="q26d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">BIODEGRADABLE POLYMERS: CLOSED CYCLE &amp; REPEATING-UNIT STRUCTURES</text>

  <!-- Step 1: Closed Cycle (Left) -->
  <g data-step="1">
    <rect x="24" y="48" width="420" height="482" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>
    <text x="234" y="74" text-anchor="middle" font-size="13.5" font-weight="800" fill="#15803d">CLOSED CARBON BIODEGRADATION CYCLE</text>

    <!-- Top: Biomass & Photosynthesis -->
    <rect x="144" y="96" width="180" height="48" rx="6" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
    <text x="234" y="117" text-anchor="middle" font-size="11.5" font-weight="800" fill="#14532d">1. Plant Biomass</text>
    <text x="234" y="135" text-anchor="middle" font-size="10" fill="#15803d">(Starch, Corn, Cellulose)</text>

    <!-- Right: Polymer & Use -->
    <rect x="280" y="198" width="146" height="52" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="2"/>
    <text x="353" y="220" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">2. Biopolymer</text>
    <text x="353" y="238" text-anchor="middle" font-size="10" fill="#334155">(PLA, PHBV, PGA)</text>

    <rect x="280" y="302" width="146" height="52" rx="6" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
    <text x="353" y="324" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">3. Service Use</text>
    <text x="353" y="342" text-anchor="middle" font-size="10" fill="#334155">(Sutures, Packaging)</text>

    <!-- Bottom: Microbial Attack -->
    <rect x="122" y="405" width="224" height="56" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
    <text x="234" y="427" text-anchor="middle" font-size="11.5" font-weight="800" fill="#92400e">4. Microbial Enzymatic Attack</text>
    <text x="234" y="445" text-anchor="middle" font-size="10" fill="#78350f">(Ester/Amide Hydrolysis &rarr; Fragments)</text>

    <!-- Left: Mineralisation & Photosynthesis -->
    <rect x="38" y="302" width="152" height="52" rx="6" fill="#ffffff" stroke="#15803d" stroke-width="2"/>
    <text x="114" y="324" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">5. Mineralisation</text>
    <text x="114" y="342" text-anchor="middle" font-size="10" fill="#14532d">CO<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2"> + H</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">O + Biomass</tspan></text>

    <rect x="38" y="198" width="152" height="52" rx="6" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>
    <text x="114" y="220" text-anchor="middle" font-size="11" font-weight="800" fill="#854d0e">6. Photosynthesis</text>
    <text x="114" y="238" text-anchor="middle" font-size="10" fill="#713f12">(Sunlight + CO<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">)</tspan></text>

    <!-- Cycle Arrows -->
    <path d="M 324 128 L 353 194" stroke="#15803d" stroke-width="2.4" marker-end="url(#q26d1-arr)"/>
    <path d="M 353 250 L 353 298" stroke="#15803d" stroke-width="2.4" marker-end="url(#q26d1-arr)"/>
    <path d="M 353 354 L 315 402" stroke="#15803d" stroke-width="2.4" marker-end="url(#q26d1-arr)"/>
    <path d="M 152 405 L 114 358" stroke="#15803d" stroke-width="2.4" marker-end="url(#q26d1-arr)"/>
    <path d="M 114 302 L 114 254" stroke="#15803d" stroke-width="2.4" marker-end="url(#q26d1-arr)"/>
    <path d="M 114 198 L 146 146" stroke="#15803d" stroke-width="2.4" marker-end="url(#q26d1-arr)"/>

    <text x="234" y="498" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Anaerobic soil/landfill gives CH<tspan dy="2" font-size="7.5">4</tspan><tspan dy="-2"> + CO</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">; Composting speeds PLA</tspan></text>
  </g>

  <!-- Step 2: Repeating Unit Chemical Structures (Right) -->
  <g data-step="2">
    <rect x="460" y="48" width="416" height="482" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <text x="668" y="74" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">REPEATING-UNIT STRUCTURES &amp; MONOMERS</text>

    <!-- 1. PLA -->
    <rect x="478" y="92" width="380" height="82" rx="6" fill="#ffffff" stroke="#86efac" stroke-width="1.6"/>
    <text x="492" y="114" font-size="12" font-weight="800" fill="#15803d">1. PLA (Polylactic Acid) — from Lactic Acid</text>
    <text x="492" y="138" font-size="12" font-weight="800" fill="#0f172a">&minus;[ O &minus; CH(CH<tspan dy="2" font-size="8.5">3</tspan><tspan dy="-2">) &minus; CO ]&minus;</tspan><tspan dy="2" font-size="8.5">n</tspan><tspan dy="-2">  (+ n H</tspan><tspan dy="2" font-size="8.5">2</tspan><tspan dy="-2">O)</tspan></text>
    <text x="492" y="160" font-size="10.5" fill="#475569">Warm moist industrial composting degrades fastest.</text>

    <!-- 2. PHBV -->
    <rect x="478" y="186" width="380" height="86" rx="6" fill="#ffffff" stroke="#7dd3fc" stroke-width="1.6"/>
    <text x="492" y="208" font-size="12" font-weight="800" fill="#0369a1">2. PHBV (Bacterial Polyester Copolymer)</text>
    <text x="492" y="232" font-size="11.5" font-weight="800" fill="#0f172a">&minus;[ O&minus;CH(CH<tspan dy="2" font-size="8">3</tspan><tspan dy="-2">)&minus;CH</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">&minus;CO &minus; O&minus;CH(C</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">H</tspan><tspan dy="2" font-size="8">5</tspan><tspan dy="-2">)&minus;CH</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">&minus;CO ]&minus;</tspan><tspan dy="2" font-size="8">n</tspan></text>
    <text x="492" y="256" font-size="10.5" fill="#475569">Monomers: 3-hydroxybutanoic + 3-hydroxypentanoic acids</text>

    <!-- 3. PGA -->
    <rect x="478" y="284" width="380" height="72" rx="6" fill="#ffffff" stroke="#fde68a" stroke-width="1.6"/>
    <text x="492" y="306" font-size="12" font-weight="800" fill="#b45309">3. PGA (Polyglycolic Acid) — from Glycolic Acid</text>
    <text x="492" y="330" font-size="12" font-weight="800" fill="#0f172a">&minus;[ O &minus; CH<tspan dy="2" font-size="8.5">2</tspan><tspan dy="-2"> &minus; CO ]&minus;</tspan><tspan dy="2" font-size="8.5">n</tspan><tspan dy="-2">   (Dissolving surgical sutures)</tspan></text>

    <!-- 4. Nylon-2-nylon-6 -->
    <rect x="478" y="368" width="380" height="78" rx="6" fill="#ffffff" stroke="#c4b5fd" stroke-width="1.6"/>
    <text x="492" y="390" font-size="12" font-weight="800" fill="#5b21b6">4. Nylon-2-nylon-6 (Biodegradable Polyamide)</text>
    <text x="492" y="414" font-size="11.5" font-weight="800" fill="#0f172a">&minus;[ NH &minus; CH<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> &minus; CO &minus; NH &minus; (CH</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">)</tspan><tspan dy="2" font-size="8">5</tspan><tspan dy="-2"> &minus; CO ]&minus;</tspan><tspan dy="2" font-size="8">n</tspan></text>
    <text x="492" y="434" font-size="10.5" fill="#475569">From Glycine (C2) + 6-Aminohexanoic acid (C6)</text>

    <!-- Key Distinction -->
    <rect x="478" y="458" width="380" height="58" rx="6" fill="#fef2f2" stroke="#fca5a5" stroke-width="1.5"/>
    <text x="668" y="480" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">Bio-Based (Source) &ne; Biodegradable (End-of-Life)!</text>
    <text x="668" y="500" text-anchor="middle" font-size="10.5" fill="#334155">Natural: Starch, Cellulose, Chitosan, Collagen</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of biodegradable cycle and repeating units">
  <defs>
    <marker id="q26d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: BIODEGRADATION CYCLE &amp; STRUCTURES</text>
  <g data-step="1">
    <rect x="45" y="75" width="380" height="430" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="235" y="108" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">CLOSED BIODEGRADABLE CYCLE</text>
    <rect x="145" y="135" width="180" height="40" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="235" y="160" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Biomass / Feed</text>
    <rect x="275" y="245" width="130" height="45" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="340" y="272" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Polymer &amp; Use</text>
    <rect x="145" y="375" width="180" height="40" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="235" y="400" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Microbes &amp; Enzymes</text>
    <rect x="65" y="245" width="140" height="45" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="135" y="272" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">CO<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O &rarr; Plants</tspan></text>
    <path d="M 325 160 L 340 242 M 340 292 L 325 372 M 145 395 L 135 292 M 135 242 L 145 160" fill="none" stroke="#000000" stroke-width="2" marker-end="url(#q26d1s-arr)"/>
  </g>
  <g data-step="2">
    <rect x="455" y="75" width="400" height="430" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="655" y="108" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">REPEATING UNITS</text>
    <text x="475" y="165" font-size="12" font-weight="700" fill="#000000">1. PLA: &minus;[O&minus;CH(CH<tspan dy="2" font-size="8">3</tspan><tspan dy="-2">)&minus;CO]&minus;</tspan><tspan dy="2" font-size="8">n</tspan></text>
    <text x="475" y="235" font-size="12" font-weight="700" fill="#000000">2. PGA: &minus;[O&minus;CH<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">&minus;CO]&minus;</tspan><tspan dy="2" font-size="8">n</tspan></text>
    <text x="475" y="305" font-size="12" font-weight="700" fill="#000000">3. PHBV: 3-HB + 3-HV Polyester</text>
    <text x="475" y="375" font-size="12" font-weight="700" fill="#000000">4. Nylon-2-6: Glycine + Aminocaproic acid</text>
    <text x="475" y="450" font-size="11.5" fill="#000000">Natural: Starch, Cellulose, Chitosan, Collagen</text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: '1. Need, Definition & Enzymatic Degradation Mechanism',
      icon: '&#127793;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> <strong>Biodegradable Polymers</strong> are natural or engineered synthetic macromolecules that decompose safely within a practical timeframe under environmental exposure to <strong>microorganisms (bacteria, fungi, algae) and their enzymes</strong>, converting completely into harmless <strong>CO<sub>2</sub>, water, mineral biomass</strong> (plus CH<sub>4</sub> under anaerobic conditions).
        </div>
        <p><strong>Need for Biodegradable Plastics:</strong> Conventional petroleum-derived polymers such as polyethylene, polypropylene, and PVC consist solely of high-molecular-weight inert saturated carbon&ndash;carbon chains coated with hydrophobic surfaces that resist microbial enzymes for centuries—clogging municipal storm drains, degrading agricultural topsoil permeability, and injuring wildlife.</p>
        <p><strong>Three-Step Enzymatic Mechanism &amp; Governing Factors (Fig. 5.4):</strong> True environmental biodegradation proceeds through sequential biochemical steps: (1) soil, compost, or aqueous <strong>microorganisms (bacteria, fungi, algae) colonize</strong> the wet polymer surface forming a biofilm; (2) secreted extracellular hydrolytic enzymes (esterases, lipases, amidases) attack cleavable <strong>ester (<code>&minus;COO&minus;</code>) or amide (<code>&minus;CONH&minus;</code>) bonds</strong>, slicing long chains into low-molecular-weight water-soluble oligomers and monomers; and (3) microbial cells absorb these small molecules across cell membranes and mineralize them metabolically into <strong>CO<sub>2</sub>, H<sub>2</sub>O, and cell biomass</strong> (or CH<sub>4</sub> + CO<sub>2</sub> in oxygen-free anaerobic landfills). Degradation rate rises sharply with hydrophilic ester/amide linkages, <strong>low crystallinity</strong> (loose amorphous regions absorb water faster than tight crystals), lower molar mass, warm temperatures (~55–60 &deg;C in industrial composters), high ambient humidity, optimal neutral pH, and dense active microbial colonies.</p>
      `
    },
    {
      heading: '2. Natural vs Synthetic Examples, Equations & Bio-Based Distinction',
      icon: '&#9883;',
      html: `
        <p><strong>Natural Biodegradable Polymers &amp; Synthetic Polyesters/Polyamides:</strong> Polysaccharides and proteins occurring widely in living organisms degrade rapidly via native hydrolase enzymes—chiefly <strong>starch</strong> (amylose/amylopectin from potatoes and corn), plant <strong>cellulose</strong>, marine crustacean <strong>chitosan</strong>, and structural protein <strong>collagen</strong>. Alongside natural sources, four engineered synthetic biodegradable polymers dominate medicine and green packaging:</p>
        <ul>
          <li><strong>1. Polylactic Acid (PLA):</strong> Thermoplastic polyester synthesized by condensation/ring-opening polymerization of renewable corn-derived lactic acid:
            <div class="eq">n HO&minus;CH(CH<sub>3</sub>)&minus;COOH &rarr; &minus;[O&minus;CH(CH<sub>3</sub>)&minus;CO]&minus;<sub>n</sub> + n H<sub>2</sub>O &nbsp; (Note: PLA degrades rapidly mainly under <strong>warm, moist industrial composting</strong>!)</div>
          </li>
          <li><strong>2. PHBV (Poly-&beta;-hydroxybutyrate-co-&beta;-hydroxyvalerate):</strong> Bacterial aliphatic copolyester formed from <strong>3-hydroxybutanoic acid</strong> and <strong>3-hydroxypentanoic acid</strong>.</li>
          <li><strong>3. Polyglycolic Acid (PGA):</strong> Fast-hydrolyzing linear polyester from glycolic acid (<code>&minus;[O&minus;CH<sub>2</sub>&minus;CO]&minus;<sub>n</sub></code>).</li>
          <li><strong>4. Nylon-2-nylon-6:</strong> Alternating biodegradable polyamide synthesized from amino acids <strong>glycine</strong> (C2) and <strong>6-aminohexanoic acid</strong> (C6): <code>&minus;[NH&minus;CH<sub>2</sub>&minus;CO&minus;NH&minus;(CH<sub>2</sub>)<sub>5</sub>&minus;CO]&minus;<sub>n</sub></code>.</li>
        </ul>
        <p><strong>Bio-Based vs. Biodegradable Distinction:</strong> <em>Bio-based</em> describes the <strong>raw-material source</strong> (plant biomass rather than fossil oil), whereas <em>biodegradable</em> describes <strong>how the plastic ends its life</strong> (microbial breakdown). One does NOT automatically guarantee the other—bio-polyethylene is bio-based yet persists indefinitely, while synthetic PGA/PCL can be petroleum-based yet readily biodegradable.</p>
      `
    },
    {
      heading: '3. Biomedical & Industrial Uses, Advantages & Limitations',
      icon: '&#9878;',
      html: `
        <p><strong>Biomedical &amp; Industrial Uses:</strong> In clinical medicine, bioabsorbable <strong>dissolving surgical sutures (PGA and PLA copolymers), internal orthopaedic bone-fixation pins, vascular stents, and controlled drug-delivery microspheres</strong> dissolve predictably inside living human tissues via tissue-fluid hydrolysis over weeks—completely <strong>eliminating the painful, expensive second surgical operation previously needed to extract stitches or pins</strong>. Commercially, they replace single-use plastics in compostable food cups, carry bags, cold-chain packaging foams, and agricultural <strong>mulch films</strong> that till safely into topsoil after harvest.</p>
        <div class="block-adv">
          <strong>Advantages:</strong> (1) Drastic cut in persistent landfill, river, and ocean microplastic pollution; (2) Synthesizable from annually renewable plant starch and sugar feedstocks; (3) Completely non-toxic biocompatibility and sterile resorption inside human patients; (4) Returns biogenic carbon cleanly into the atmospheric photosynthesis loop.
        </div>
        <div class="block-lim">
          <strong>Limitations:</strong> (1) Higher production cost than commodity polyethylene/polypropylene; (2) Lower mechanical tensile modulus, thermal distortion temperature, and gas/moisture-barrier durability during shelf storage; (3) Several grades like pure PLA degrade slowly in cool domestic bins or seawater, requiring controlled high-temperature, humid <strong>industrial composting facilities</strong> (~58–60 &deg;C).
        </div>
        <p><strong>Conclusion:</strong> Engineering cleavable ester and amide linkages across PLA, PHBV, PGA, and Nylon-2-nylon-6 solves persistent plastic waste and revolutionizes absorbable medical devices.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Enzymatic hydrolysis', 'CO2 + H2O + biomass (+ CH4 anaerobic)', 'Natural (starch/cellulose/chitosan/collagen)', 'P-P-P-N (PLA, PHBV, PGA, Nylon-2-nylon-6)', 'Bio-based != Biodegradable', 'Dissolving sutures (no 2nd surgery)', 'Industrial composting for PLA'],
    equations: 'PLA: n HOCH(CH₃)COOH &rarr; −[OCH(CH₃)CO]−ₙ + n H₂O | PHBV = 3-HB + 3-HV | Nylon-2-6 = Glycine + 6-Aminohexanoic acid',
    bullets: [
      'Hydrolyzable ester/amide links let microbes colonize, cleave chains, and mineralize to CO₂ + H₂O.',
      'Bio-based = feedstock source; Biodegradable = end-of-life breakdown (independent properties!).',
      'Medical sutures & implants dissolve in vivo so NO second removal operation is needed.'
    ]
  },
  memory: {
    mnemonic: 'P-P-P-N Synthetics (PLA, PHBV, PGA, Nylon-2-6) | S-C-C-C Naturals',
    expansion: [
      'P — PLA (from Lactic acid; needs warm moist industrial composting)',
      'P — PHBV (from 3-hydroxybutanoic + 3-hydroxypentanoic acids)',
      'P — PGA (from Glycolic acid; dissolving medical sutures)',
      'N — Nylon-2-nylon-6 (from Glycine + 6-aminohexanoic acid)'
    ],
    story: 'Notice every biodegradable synthetic backbone hides ester (-O-CO-) or amide (-NH-CO-) handles that enzymes can snip cleanly like scissors—unlike unbreakable carbon chains in polythene.',
    flow: 'Biomass &rarr; Polymer &rarr; Use (Sutures/Packaging) &rarr; Microbial Hydrolysis &rarr; CO₂ + H₂O + CH₄ &rarr; Plants',
    revise30s: [
      'Write exact PLA synthesis reaction from lactic acid.',
      'Remember both PHBV monomers (3-hydroxybutanoic + 3-hydroxypentanoic) and Nylon-2-6 monomers (glycine + 6-aminohexanoic acid).',
      'Explain clearly why bio-based does NOT guarantee biodegradable.'
    ]
  },
  flashcards: [
    { front: 'State the reaction forming Polylactic Acid (PLA) and its composting condition.', back: 'n HOCH(CH₃)COOH -> −[OCH(CH₃)CO]−ₙ + n H₂O; PLA degrades efficiently mainly under warm, moist industrial composting conditions.' },
    { front: 'Name the monomers of PHBV and Nylon-2-nylon-6.', back: 'PHBV: 3-hydroxybutanoic acid + 3-hydroxypentanoic acid. Nylon-2-nylon-6: glycine + 6-aminohexanoic acid.' },
    { front: 'Distinguish "bio-based" from "biodegradable" polymers.', back: 'Bio-based describes the renewable plant feedstock origin, whereas biodegradable describes microbial breakdown at end of life; one does not guarantee the other.' },
    { front: 'Why are biodegradable polymers prized for surgical sutures and implants?', back: 'They gradually hydrolyze and dissolve safely inside the body after healing, eliminating any second surgical operation for stitch/pin removal.' }
  ],
  quiz: [
    {
      q: 'Which monomer pair polymerizes to produce biodegradable Nylon-2-nylon-6?',
      options: ['Hexamethylene diamine and adipic acid', 'Glycine and 6-aminohexanoic acid', 'Lactic acid and glycolic acid', 'Ethylene and vinyl chloride'],
      answer: 1,
      explain: 'Glycine (C2 amino acid) + 6-aminohexanoic acid (C6 amino acid) condense into Nylon-2-nylon-6.'
    },
    {
      q: 'Under anaerobic (oxygen-free) landfill breakdown, biodegradable polymers yield biomass plus which gases?',
      options: ['Pure O2 and H2', 'CH4 (methane) and CO2', 'Cl2 and SO2', 'N2O and CO'],
      answer: 1,
      explain: 'Anaerobic microbial digestion forms methane (CH₄) alongside CO₂.'
    },
    {
      q: 'Why do synthetic aliphatic polyesters like PLA and PHBV biodegrade rapidly unlike polyethylene?',
      options: ['They contain heavy metal salts', 'Microbial enzymes easily hydrolyze their polar ester (-COO-) linkages', 'They melt at 15 C', 'They evaporate cleanly'],
      answer: 1,
      explain: 'Hydrolyzable ester and amide bonds allow extracellular microbial enzymes to cleave the chain.'
    }
  ],
  selfTest: [
    { q: 'Define biodegradable polymers and explain why ordinary plastics like polythene pollute.', a: 'Polymers broken down by microbes & enzymes into CO₂, H₂O, biomass (and anaerobic CH₄); polythene persists for centuries clogging drains, soil, and waterways.' },
    { q: 'Outline the microbial degradation mechanism and list five factors controlling its rate.', a: 'Microbes colonize surface -> enzymes hydrolyze ester/amide bonds -> oligomers absorbed & mineralized. Factors: bond chemistry, crystallinity, molar mass, moisture, temp, pH, microbes.' },
    { q: 'Name four natural and four synthetic biodegradable polymers with PLA’s formation equation.', a: 'Natural: starch, cellulose, chitosan, collagen. Synthetic: PLA, PHBV, PGA, Nylon-2-6. PLA: n HOCH(CH₃)COOH -> −[OCH(CH₃)CO]−ₙ + n H₂O.' },
    { q: 'Differentiate between bio-based and biodegradable polymers, and note PLA’s composting condition.', a: 'Bio-based describes feedstock origin; biodegradable describes microbial end-of-life decay (independent). PLA degrades best in warm, moist industrial composting.' },
    { q: 'Why are biodegradable sutures ideal medically, and what are three polymer limitations?', a: 'Dissolve inside body so no second removal surgery is required. Limitations: higher cost, weaker strength/barrier, some need industrial composting.' }
  ],
  commonMistakes: [
    'Equating "bio-based" with "biodegradable" — bio-PET/bio-PE come from plants yet remain non-biodegradable.',
    'Writing Nylon-6,6 (hexamethylene diamine + adipic acid) instead of biodegradable Nylon-2-nylon-6 (glycine + 6-aminohexanoic acid).',
    'Leaving out anaerobic CH₄ when listing end mineralization products.'
  ]
});
