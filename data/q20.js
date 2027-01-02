window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 20,
  unit: 'Unit 4',
  code: 'U4-Q20',
  marks: 6,
  title: 'Lubricants: Definition, Functions, Asperities & Classification',
  keywords: 'lubricants functions classification solid graphite MoS2 grease soap semi solid liquid mineral blended synthetic asperities friction',
  diagrams: [
    {
      title: 'Fig. 4.1: Lubricants Classification Tree, Asperities Separation & Graphite Shear Planes',
      caption: 'Draw Top Classification Tree (Solid, Semi-Solid, Liquid), Bottom-Left Metal Asperities with vs without lubricant, and Bottom-Right Graphite hexagonal layered structure.',
      drawSteps: [
        'Draw Top Classification Tree branching Lubricants into Solid (Graphite, MoS2, Talc, Mica), Semi-Solid (Greases Ca/Na/Li soap, Vaseline), and Liquid (Vegetable, Animal, Mineral, Blended, Synthetic).',
        'Draw Bottom-Left Unlubricated vs Lubricated metal cross-sections showing microscopic peak asperities touching & tearing vs lifted cleanly by oil film.',
        'Draw Bottom-Right Graphite Layered Structure showing strong C-C hexagonal sheets separated by weak van der Waals gaps (3.35 A) that slide effortlessly.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Lubricants classification tree, asperities, and graphite layers">
  <defs>
    <marker id="q20d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed"/>
    </marker>
    <marker id="q20d1-arrb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">LUBRICANTS: CLASSIFICATION TREE, ASPERITY ACTION &amp; GRAPHITE SHEAR PLANES</text>

  <!-- Step 1: Classification Tree -->
  <g data-step="1">
    <rect x="310" y="42" width="280" height="32" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
    <text x="450" y="62" text-anchor="middle" font-size="13" font-weight="800" fill="#5b21b6">LUBRICANTS (BY PHYSICAL STATE)</text>
    <path d="M 360 74 L 160 100 M 450 74 L 450 100 M 540 74 L 740 100" stroke="#7c3aed" stroke-width="2" marker-end="url(#q20d1-arr)"/>

    <rect x="32" y="104" width="256" height="148" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <text x="160" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">1. SOLID LUBRICANTS</text>
    <text x="48" y="152" font-size="11.5" font-weight="700" fill="#5b21b6">&bull; Graphite, MoS<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">, Talc, Mica</tspan></text>
    <text x="48" y="176" font-size="11" fill="#334155">&bull; Layered weak shear planes</text>
    <text x="48" y="198" font-size="11" fill="#334155">&bull; Extreme heat, heavy load,</text>
    <text x="56" y="216" font-size="11" fill="#334155">vacuum or food/textiles</text>

    <rect x="308" y="104" width="284" height="148" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <text x="450" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">2. SEMI-SOLID (GREASES)</text>
    <text x="324" y="152" font-size="11.5" font-weight="700" fill="#92400e">&bull; Oil + Ca / Na / Li Soap, Vaseline</text>
    <text x="324" y="176" font-size="11" fill="#334155">&bull; Slow speed &amp; heavy shock load</text>
    <text x="324" y="198" font-size="11" fill="#334155">&bull; Vertical/dusty bearings; seals</text>
    <text x="324" y="218" font-size="11" fill="#b91c1c">&bull; Note: poor heat removal</text>

    <rect x="612" y="104" width="256" height="148" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
    <text x="740" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="#5b21b6">3. LIQUID LUBRICANTS</text>
    <text x="626" y="152" font-size="11" font-weight="700" fill="#0f172a">a) Vegetable (castor, olive)</text>
    <text x="626" y="172" font-size="11" font-weight="700" fill="#0f172a">b) Animal (lard oil)</text>
    <text x="626" y="192" font-size="11" font-weight="700" fill="#0369a1">c) Mineral / Petroleum (most used)</text>
    <text x="626" y="212" font-size="11" font-weight="700" fill="#5b21b6">d) Blended (oils + additives)</text>
    <text x="626" y="232" font-size="11" font-weight="700" fill="#15803d">e) Synthetic (silicones, esters)</text>
  </g>

  <!-- Step 2: Asperities With vs Without Lubricant -->
  <g data-step="2">
    <rect x="32" y="274" width="420" height="256" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <text x="242" y="300" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">HOW FRICTION ARISES &amp; LUBRICATION RELIEF</text>

    <!-- Dry Asperities -->
    <text x="135" y="328" text-anchor="middle" font-size="11.5" font-weight="800" fill="#b91c1c">&cross; DRY SURFACES (WELD &amp; TEAR)</text>
    <path d="M 52 342 L 218 342 L 218 368 L 195 385 L 172 365 L 145 390 L 122 365 L 95 385 L 72 365 L 52 380 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <path d="M 52 440 L 218 440 L 218 408 L 195 385 L 172 412 L 145 390 L 122 412 L 95 385 L 72 412 L 52 398 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
    <circle cx="95" cy="385" r="5" fill="#dc2626"/>
    <circle cx="145" cy="390" r="5" fill="#dc2626"/>
    <circle cx="195" cy="385" r="5" fill="#dc2626"/>
    <text x="135" y="466" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b91c1c">Peaks touch, weld &amp; tear</text>
    <text x="135" y="484" text-anchor="middle" font-size="10" fill="#334155">Heat, high wear &amp; seizure</text>

    <!-- Lubricated Asperities -->
    <text x="348" y="328" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">&check; LUBRICATED (SEPARATED)</text>
    <path d="M 262 342 L 432 342 L 432 364 L 405 376 L 378 362 L 348 376 L 320 362 L 290 376 L 262 364 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="262" y="376" width="170" height="32" fill="#e9d5ff" stroke="#7c3aed" stroke-width="1.5"/>
    <line x1="278" y1="392" x2="412" y2="392" stroke="#5b21b6" stroke-width="2" class="flow-anim" marker-end="url(#q20d1-arr)"/>
    <path d="M 262 440 L 432 440 L 432 418 L 405 408 L 378 422 L 348 408 L 320 422 L 290 408 L 262 418 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="1.8"/>
    <text x="348" y="466" text-anchor="middle" font-size="10.5" font-weight="700" fill="#15803d">Oil film cushions peaks</text>
    <text x="348" y="484" text-anchor="middle" font-size="10" fill="#334155">Low friction &amp; cooling</text>
  </g>

  <!-- Step 3: Graphite Layered Structure -->
  <g data-step="3">
    <rect x="468" y="274" width="400" height="256" rx="10" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2"/>
    <text x="668" y="300" text-anchor="middle" font-size="13.5" font-weight="800" fill="#5b21b6">GRAPHITE SOLID LUBRICANT (LAYERED SHEAR)</text>

    <!-- Upper Hexagon Carbon Sheet -->
    <polygon points="525,352 555,340 585,352 585,374 555,386 525,374" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <polygon points="585,352 615,340 645,352 645,374 615,386 585,374" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <polygon points="645,352 675,340 705,352 705,374 675,386 645,374" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <path d="M 725 362 L 775 362" stroke="#7c3aed" stroke-width="2.8" marker-end="url(#q20d1-arr)"/>
    <text x="785" y="366" font-size="10.5" font-weight="800" fill="#5b21b6">Easy Slide</text>

    <!-- Weak van der Waals vertical dashed bonds -->
    <line x1="555" y1="386" x2="555" y2="424" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3"/>
    <line x1="615" y1="386" x2="615" y2="424" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3"/>
    <line x1="675" y1="386" x2="675" y2="424" stroke="#64748b" stroke-width="1.6" stroke-dasharray="4 3"/>
    <text x="765" y="408" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">Weak van der Waals</text>
    <text x="765" y="422" text-anchor="middle" font-size="10" font-weight="800" fill="#b91c1c">forces (3.35 &Aring; gap)</text>

    <!-- Lower Hexagon Carbon Sheet -->
    <polygon points="525,436 555,424 585,436 585,458 555,470 525,458" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <polygon points="585,436 615,424 645,436 645,458 615,470 585,458" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <polygon points="645,436 675,424 705,436 705,458 675,470 645,458" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/>
    <path d="M 505 448 L 480 448" stroke="#0f172a" stroke-width="2.4" marker-end="url(#q20d1-arrb)"/>

    <text x="668" y="502" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Both Graphite &amp; MoS<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> slide parallel layers effortlessly under heavy loads.</tspan></text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of lubricant classification and asperities">
  <defs>
    <marker id="q20d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: LUBRICANTS CLASSIFICATION &amp; ASPERITIES</text>
  <g data-step="1">
    <rect x="330" y="65" width="240" height="40" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="90" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">LUBRICANTS (S-S-L)</text>
    <line x1="370" y1="105" x2="155" y2="145" stroke="#000000" stroke-width="2" marker-end="url(#q20d1s-arr)"/>
    <line x1="450" y1="105" x2="450" y2="145" stroke="#000000" stroke-width="2" marker-end="url(#q20d1s-arr)"/>
    <line x1="530" y1="105" x2="745" y2="145" stroke="#000000" stroke-width="2" marker-end="url(#q20d1s-arr)"/>

    <rect x="45" y="150" width="220" height="110" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="155" y="180" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">1. SOLID</text>
    <text x="155" y="212" text-anchor="middle" font-size="11.5" fill="#000000">Graphite, MoS<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">, Talc, Mica</tspan></text>

    <rect x="340" y="150" width="220" height="110" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="180" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">2. SEMI-SOLID</text>
    <text x="450" y="212" text-anchor="middle" font-size="11.5" fill="#000000">Greases (Ca/Na/Li), Vaseline</text>

    <rect x="635" y="150" width="220" height="110" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="745" y="180" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">3. LIQUID (V-A-M-B-S)</text>
    <text x="745" y="212" text-anchor="middle" font-size="11" fill="#000000">Veg, Animal, Mineral,</text>
    <text x="745" y="232" text-anchor="middle" font-size="11" fill="#000000">Blended, Synthetic</text>
  </g>
  <g data-step="2">
    <rect x="45" y="295" width="380" height="205" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="235" y="325" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">WITHOUT LUBRICANT (ASPERITIES TOUCH)</text>
    <polyline points="85,375 135,405 185,375 235,405 285,375 335,405 385,375" fill="none" stroke="#000000" stroke-width="2.2"/>
    <polyline points="85,435 135,405 185,435 235,405 285,435 335,405 385,435" fill="none" stroke="#000000" stroke-width="2.2"/>
    <text x="235" y="475" text-anchor="middle" font-size="11" fill="#000000">Local peak welding, tearing &amp; heat</text>
  </g>
  <g data-step="3">
    <rect x="475" y="295" width="380" height="205" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="665" y="325" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">WITH LUBRICANT FILM / LAYERS</text>
    <polyline points="515,365 565,382 615,365 665,382 715,365 765,382 815,365" fill="none" stroke="#000000" stroke-width="2"/>
    <rect x="515" y="392" width="300" height="20" fill="#e2e8f0" stroke="#000000" stroke-width="1.5"/>
    <polyline points="515,438 565,422 615,438 665,422 715,438 765,422 815,438" fill="none" stroke="#000000" stroke-width="2"/>
    <text x="665" y="475" text-anchor="middle" font-size="11" fill="#000000">Asperities separated cleanly</text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Lubricants)',
      icon: '&#128221;',
      html: `<div class="block-def"><strong>Lubricant:</strong> a substance that reduces friction between two sliding surfaces in contact. <strong>Lubrication:</strong> reducing friction by introducing lubricant between them.</div>
      <p><strong>Functions:</strong> reduces wear and tear; coolant, absorbs frictional heat and avoids expansion of metal; raises efficiency; reduces maintenance and running cost; seal in IC engine; reduces corrosion.</p>
      <p><strong>Classification (physical state):</strong> solid (graphite, talc, mica, MoS<sub>2</sub>); semi-solid (greases, vaseline); liquid: vegetable (olive, palm), animal (whale, lard), mineral (petroleum), blended (mineral oil with additives), synthetic.</p>`
    },
    {
      heading: 'Additional points — Definition, Origin of Friction & Eight Functions of Lubricants',
      icon: '&#128738;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> A <strong>lubricant</strong> is any solid, semi-solid, or liquid substance introduced between two moving, sliding, or rolling machine surfaces to <strong>reduce friction, heat generation, and mechanical wear</strong>; the engineering practice is called <strong>lubrication</strong>.
        </div>
        <p><strong>How Friction Arises Between Even Polished Surfaces (Fig. 4.1):</strong> Under a microscope, even finely ground mirror-finish metal surfaces consist of microscopic hills and valleys called <strong>asperities</strong>. Under applied load, opposite peaks press together at tiny contact points, generating extreme local pressure that causes instantaneous <strong>local cold-welding</strong>. Sliding motion shears and tears these welded junctions apart, wasting mechanical power as heat and grinding metal away as wear debris. Interposing a lubricant pushes asperities apart or supplies an easily sheared film.</p>
        <p><strong>Eight Primary Functions of a Lubricant:</strong> (1) <strong>Reduces friction and wear</strong> between sliding/rolling members; (2) <strong>acts as a coolant</strong> by absorbing and carrying away frictional heat; (3) <strong>improves mechanical efficiency</strong> by minimizing power loss; (4) <strong>prevents seizure and surface welding</strong> at high speeds; (5) acts as a tight <strong>seal</strong> (e.g. between IC-engine piston rings and cylinder liner preventing blow-by gas leakage); (6) <strong>prevents rust and corrosion</strong> on exposed steel shafts; (7) <strong>flushes away wear particles, soot, and debris</strong>; and (8) <strong>reduces maintenance cost, vibration, and operational noise</strong>.</p>
      `
    },
    {
      heading: 'Additional points — Classification Based on Physical State & Additives (Fig. 4.1)',
      icon: '&#9881;',
      html: `
        <ol>
          <li><strong>Solid Lubricants (Graphite, MoS<sub>2</sub>, Talc, Mica):</strong> Used where liquid oils fail or squeeze out—under extreme loads, very high temperatures (&gt;400 &deg;C), space vacuum, or contamination-sensitive textile and food machinery. Both <strong>graphite</strong> (hexagonal carbon sheets spaced 3.35 &Aring; apart) and <strong>molybdenum disulphide (MoS<sub>2</sub></strong> S&ndash;Mo&ndash;S sandwiches) possess crystalline layered lattices bonded vertically only by <strong>weak van der Waals forces</strong> (Fig. 4.1), letting adjacent sheets shear smoothly over one another without welding. Graphite conducts electricity and withstands oxidizing furnace heat, while MoS<sub>2</sub> excels in high-vacuum bearings.</li>
          <li><strong>Semi-Solid Lubricants (Greases &amp; Vaseline):</strong> Greases are semi-solid colloidal gels produced by dispersing petroleum or synthetic oil (70–90%) within metallic soap thickeners: <strong>Calcium (Ca) soap greases</strong> resist cold water washout cleanly (chassis joints, up to ~80 &deg;C); <strong>Sodium (Na) soap greases</strong> tolerate higher heat (~175 &deg;C) in wheel bearings but wash away in water; and <strong>Lithium (Li) soap greases</strong> combine water resistance with multi-purpose high-temperature stability. <strong>Where Preferred:</strong> Ideal for <strong>slow speeds, heavy shock loads, vertical or overhead inaccessible bearings, and dusty environments</strong>, acting as protective dirt seals—however, thick greases cannot circulate rapidly and thus <strong>remove frictional heat poorly</strong>.</li>
          <li><strong>Liquid Lubricants (Five Subtypes):</strong>
            <ul>
              <li><em>Vegetable Oils:</em> Castor, olive, and palm oil (high natural oiliness, but oxidize, gum, and hydrolyze quickly).</li>
              <li><em>Animal Oils:</em> Lard, tallow, and whale oil (high oiliness for metal-cutting blends, rancidify rapidly).</li>
              <li><em>Mineral / Petroleum Oils:</em> Refined hydrocarbons derived from crude petroleum; <strong>cheap, thermally stable, oxidation-resistant, and the most widely used</strong> industrial oils.</li>
              <li><em>Blended Oils:</em> Mineral base stocks upgraded with functional chemical <strong>additives</strong>: <strong>antioxidants</strong> (phenols/amines stop sludge), <strong>viscosity index (VI) improvers</strong> (polymers prevent thinning when hot), <strong>pour-point depressants</strong> (stop wax crystal interlocking), <strong>detergents/dispersants</strong> (suspend engine soot), oiliness carriers, and <strong>extreme pressure (EP) additives</strong>.</li>
              <li><em>Synthetic Lubricants:</em> Silicones, polyglycols, fluorocarbons, and organic diesters engineered for jet turbines and extreme cold.</li>
            </ul>
          </li>
        </ol>
      `
    },
    {
      heading: 'Additional points — Requisites of a Good Lubricant, Selection Criteria & Conclusion',
      icon: '&#9878;',
      html: `
        <p><strong>Characteristics of an Ideal Lubricant:</strong> Suitable viscosity matched to load/speed; <strong>high viscosity index</strong> (resists thinning when hot); <strong>high flash and fire points</strong> safely above working temperature; <strong>low pour point</strong> for cold startups; high oxidation and thermal stability (low carbon/sludge forming); high oiliness; and zero corrosivity toward bearings or seals.</p>
        <p><strong>Engineering Selection Factors:</strong> Engineers select solid, semi-solid, or liquid oils systematically by weighing four operating parameters: (1) <strong>applied load</strong>, (2) <strong>sliding/rotational speed</strong>, (3) <strong>operating temperature range</strong>, and (4) <strong>surrounding environment</strong> (water, dust, vacuum, or radiation). <strong>Conclusion:</strong> Proper physical classification and blended-additive formulation prevent asperity welding, cool machines, and extend bearing life cleanly.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Asperities weld & tear', '8 Functions', 'Solid (Graphite/MoS2 weak layers)', 'Semi-solid (Greases Ca/Na/Li, poor cooling)', 'Liquid V-A-M-B-S', 'Blended oil additives', 'Selection (load/speed/temp/env)'],
    equations: 'Friction = Asperity Peak Welding & Tearing | Graphite / MoS₂ = Weak van der Waals Layered Shear Planes',
    bullets: [
      'Lubricant separates microscopic metal asperities that would otherwise weld locally and tear.',
      'Classes S-S-L: Solid (Graphite, MoS₂), Semi-Solid (Greases = oil + Ca/Na/Li soap), Liquid (V-A-M-B-S).',
      'Greases suit slow/heavy/vertical/dusty bearings and sealing, NOT rapid heat cooling.'
    ]
  },
  memory: {
    mnemonic: 'WC-EM-SC; S-S-L',
    expansion: [
      'Functions: Wear, Coolant, Efficiency, Maintenance, Seal, Corrosion',
      'Classes: Solid, Semi-solid, Liquid (V-A-M-B-S)'
    ],
    story: 'Remember S-S-L as a three-tier team: Solids slide like stacks of playing cards under brutal heat, Greases stick like peanut butter in slow dusty joints, and V-A-M-B-S Liquids cool fast engines.',
    flow: 'Metal Asperities Touch &rarr; Introduce S-S-L Lubricant &rarr; Zero Welding, Cool Run, Dust Seal, High Efficiency',
    revise30s: [
      'Explain how friction starts: microscopic asperity peaks press, cold-weld, and tear.',
      'Name 5 liquid subtypes: Vegetable, Animal, Mineral, Blended (additives), Synthetic.',
      'Mention all 5 blended additives: antioxidants, VI improvers, pour-point depressants, detergents, EP agents.'
    ]
  },
  flashcards: [
    { front: 'Explain how friction arises between even mirror-polished metal surfaces.', back: 'Microscopic peak asperities make contact under load, locally cold-weld, and tear apart on sliding, generating heat and wear.' },
    { front: 'Why are Graphite and MoS2 effective solid lubricants?', back: 'They consist of crystalline flat molecular sheets held together by weak van der Waals forces that slide easily over one another.' },
    { front: 'Where are Semi-Solid Greases preferred over liquid oils, and what is their main limitation?', back: 'Preferred for slow speed, heavy load, vertical/inaccessible parts, and dusty/sealing jobs; limited by poor heat cooling.' },
    { front: 'List five functional additives mixed into Blended mineral lubricating oils.', back: 'Antioxidants, viscosity index (VI) improvers, pour-point depressants, detergents, and extreme pressure (EP) agents.' }
  ],
  quiz: [
    {
      q: 'Why must greases be avoided in very high-speed, high-heat turbines where continuous heat removal is vital?',
      options: ['Greases have too low viscosity', 'Semi-solid greases do not circulate and cool poorly compared to liquid oils', 'Greases are flammable at 20 C', 'Greases contain MoS2 sheets'],
      answer: 1,
      explain: 'Greases stay put to seal slow/heavy bearings, so they cannot circulate to carry away heat rapidly.'
    },
    {
      q: 'Which class of liquid lubricants is the cheapest, most stable, and most widely used across industry?',
      options: ['Pure castor vegetable oil', 'Animal lard oil', 'Mineral (petroleum) oils', 'Pure silicone fluids'],
      answer: 2,
      explain: 'Refined petroleum mineral oils combine low cost, chemical stability, and ready availability.'
    },
    {
      q: 'Why does graphite lubricate effectively at extreme temperatures?',
      options: ['It melts into mineral oil at 100 C', 'Its flat hexagonal carbon layers held by weak van der Waals forces slide effortlessly', 'It forms volatile PbBr2', 'It acts as an ionic Na+ salt'],
      answer: 1,
      explain: 'Weak interlayer van der Waals bonds shear smoothly while covalent sheets resist extreme heat.'
    }
  ],
  selfTest: [
    { q: 'Define a lubricant and explain the microscopic origin of friction via asperities.', a: 'Substance between moving surfaces to cut friction/wear; microscopic asperity peaks weld locally under load and tear during sliding.' },
    { q: 'List any six of the eight engineering functions performed by a lubricant.', a: 'Reduces friction/wear, cools surfaces, raises efficiency, prevents seizure/welding, seals piston rings, stops corrosion, flushes debris, cuts noise.' },
    { q: 'Why are graphite and MoS2 able to lubricate without any liquid oil?', a: 'Their parallel molecular sheets are held by weak van der Waals forces that glide easily under shear.' },
    { q: 'State where semi-solid greases are preferred and list their metallic soap thickeners.', a: 'Slow speed, heavy load, vertical/inaccessible or dusty parts; thickened with Ca, Na, or Li soaps (note: cool poorly).' },
    { q: 'Name the five liquid lubricant subtypes and four criteria used to select any lubricant.', a: 'Vegetable, Animal, Mineral, Blended (with additives), Synthetic. Selection criteria: load, speed, temperature, environment.' }
  ],
  commonMistakes: [
    'Writing "solid grease" — greases are SEMI-SOLID mixtures of liquid oil plus Ca/Na/Li metallic soap thickeners.',
    'Claiming greases are great coolants — greases actually cool POORLY because they cannot circulate fast like oils.',
    'Forgetting asperity welding/tearing when explaining why lubricants reduce friction.'
  ]
});
