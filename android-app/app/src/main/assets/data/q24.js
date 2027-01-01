window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 24,
  unit: 'Unit 5',
  code: 'U5-Q24',
  marks: 6,
  title: 'H2–O2 Alkaline Fuel Cell (AFC)',
  keywords: 'fuel cell H2 O2 alkaline AFC KOH porous electrode Pt Pd 1.23V 0.8V Carnot water removal spacecraft PEMFC SOFC MCFC PAFC vs battery',
  diagrams: [
    {
      title: 'Fig. 5.2: H2–O2 Alkaline Fuel Cell (AFC) Cross-Section & Charge Flow',
      caption: 'Draw H2 & O2 gas inlets/outlets, porous carbon Anode & Cathode with Pt/Pd catalysts, 25-40% KOH electrolyte, OH- migration, external e- load, and water removal.',
      drawSteps: [
        'Draw outer insulated cell tank holding concentrated 25-40% aqueous KOH electrolyte between two porous carbon electrodes coated with Pt/Pd catalyst.',
        'Draw Left Anode gas chamber feeding continuous H2 fuel gas in and draining excess/product steam + Water Out.',
        'Draw Right Cathode gas chamber feeding continuous O2 oxidant gas in with unreacted gas outlet.',
        'Add external wire connecting Anode (-) through an Electric Load/Bulb to Cathode (+) showing e- flow, plus OH- moving inside KOH from Cathode to Anode.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="H2-O2 alkaline fuel cell schematic">
  <defs>
    <marker id="q24d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
    <marker id="q24d1-arrb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <pattern id="q24d1-elec" width="8" height="8" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.3" fill="#1e293b"/>
      <circle cx="6" cy="6" r="1.3" fill="#15803d"/>
    </pattern>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">H<tspan dy="2" font-size="10">2</tspan><tspan dy="-2">&ndash;O</tspan><tspan dy="2" font-size="10">2</tspan><tspan dy="-2"> ALKALINE FUEL CELL (25&ndash;40% KOH, POROUS ELECTRODES + Pt/Pd)</tspan></text>

  <!-- Step 1: Outer Cell Tank + KOH + Porous Electrodes -->
  <g data-step="1">
    <rect x="135" y="125" width="445" height="310" rx="12" fill="#f8fafc" stroke="#0f172a" stroke-width="2.5"/>
    <!-- Central 25-40% KOH Electrolyte -->
    <rect x="295" y="135" width="125" height="290" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
    <text x="357" y="205" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">25&ndash;40%</text>
    <text x="357" y="224" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">Aq. KOH</text>
    <text x="357" y="242" text-anchor="middle" font-size="10.5" fill="#0369a1">Electrolyte</text>

    <!-- Left Anode & Right Cathode (Porous Carbon + Pt/Pd) -->
    <rect x="255" y="135" width="40" height="290" fill="url(#q24d1-elec)" stroke="#0f172a" stroke-width="2.2"/>
    <rect x="420" y="135" width="40" height="290" fill="url(#q24d1-elec)" stroke="#0f172a" stroke-width="2.2"/>
    <text x="275" y="458" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803d">ANODE (&minus;)</text>
    <text x="440" y="458" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0369a1">CATHODE (+)</text>
  </g>

  <!-- Step 2 & 3: Gas Inlets & Outlets + Water Removal -->
  <g data-step="2">
    <!-- H2 Inlet & Excess + H2O Outlet -->
    <path d="M 55 205 L 135 205" stroke="#15803d" stroke-width="3" class="flow-anim" marker-end="url(#q24d1-arr)"/>
    <text x="90" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#15803d">H<tspan dy="2" font-size="8.5">2</tspan><tspan dy="-2"> Fuel In &rarr;</tspan></text>
    <rect x="142" y="140" width="110" height="280" fill="#dcfce7" opacity="0.55"/>
    <text x="197" y="275" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> Gas</tspan></text>
    <path d="M 197 435 L 197 492" stroke="#0284c7" stroke-width="3" marker-end="url(#q24d1-arrb)"/>
    <rect x="108" y="495" width="178" height="28" rx="4" fill="#e0f2fe" stroke="#0284c7"/>
    <text x="197" y="514" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O Removed (Stops KOH dilution)</tspan></text>
  </g>

  <g data-step="3">
    <!-- O2 Inlet & Outlet -->
    <path d="M 655 205 L 580 205" stroke="#0284c7" stroke-width="3" class="flow-anim" marker-end="url(#q24d1-arrb)"/>
    <text x="625" y="192" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">&larr; O<tspan dy="2" font-size="8.5">2</tspan><tspan dy="-2"> Oxidant In</tspan></text>
    <rect x="463" y="140" width="110" height="280" fill="#dbeafe" opacity="0.55"/>
    <text x="518" y="275" text-anchor="middle" font-size="11" font-weight="800" fill="#0369a1">O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> Gas</tspan></text>
    <path d="M 580 390 L 648 390" stroke="#64748b" stroke-width="2.2" marker-end="url(#q24d1-arrb)"/>
    <text x="625" y="378" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Unused O<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2"> Out</tspan></text>
  </g>

  <!-- Step 4: External Electron Load & Internal OH- Migration -->
  <g data-step="4">
    <path d="M 275 135 L 275 68 L 440 68 L 440 135" fill="none" stroke="#0f172a" stroke-width="2.8" class="flow-anim" marker-end="url(#q24d1-arrb)"/>
    <circle cx="357" cy="68" r="20" fill="#fef08a" stroke="#ca8a04" stroke-width="2.2"/>
    <text x="357" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="#713f12">LOAD</text>
    <text x="292" y="56" font-size="11.5" font-weight="800" fill="#15803d">4e<tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> &rarr;</tspan></text>

    <!-- OH- Ion Flow from Cathode to Anode -->
    <path d="M 412 315 L 304 315" stroke="#dc2626" stroke-width="2.8" class="flow-anim" marker-end="url(#q24d1-arrb)"/>
    <text x="357" y="302" text-anchor="middle" font-size="12" font-weight="800" fill="#b91c1c">&larr; 4OH<tspan dy="-4" font-size="9">-</tspan><tspan dy="4"> Ions</tspan></text>

    <!-- Reactions Side Panel -->
    <rect x="668" y="65" width="212" height="445" rx="8" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>
    <text x="774" y="92" text-anchor="middle" font-size="13" font-weight="800" fill="#14532d">CELL REACTIONS</text>
    <line x1="680" y1="104" x2="868" y2="104" stroke="#86efac"/>
    <text x="680" y="130" font-size="11.5" font-weight="800" fill="#15803d">Anode (&minus;):</text>
    <text x="680" y="150" font-size="11.5" font-weight="700" fill="#0f172a">2H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + 4OH</tspan><tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> &rarr; 4H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O + 4e</tspan><tspan dy="-3" font-size="8">-</tspan></text>
    <text x="680" y="190" font-size="11.5" font-weight="800" fill="#0369a1">Cathode (+):</text>
    <text x="680" y="210" font-size="11.5" font-weight="700" fill="#0f172a">O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + 2H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O + 4e</tspan><tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> &rarr; 4OH</tspan><tspan dy="-3" font-size="8">-</tspan></text>
    <text x="680" y="250" font-size="11.5" font-weight="800" fill="#0f172a">Overall Reaction:</text>
    <text x="680" y="272" font-size="12.5" font-weight="800" fill="#15803d">2H<tspan dy="2" font-size="8.5">2</tspan><tspan dy="-2"> + O</tspan><tspan dy="2" font-size="8.5">2</tspan><tspan dy="-2"> &rarr; 2H</tspan><tspan dy="2" font-size="8.5">2</tspan><tspan dy="-2">O</tspan></text>
    <line x1="680" y1="294" x2="868" y2="294" stroke="#86efac"/>
    <text x="680" y="320" font-size="11" font-weight="800" fill="#0f172a">Key Exam Specs:</text>
    <text x="680" y="342" font-size="10.5" fill="#334155">&bull; Standard EMF = <tspan font-weight="800">1.23 V</tspan></text>
    <text x="680" y="362" font-size="10.5" fill="#334155">&bull; Practical = <tspan font-weight="800">0.8&ndash;1.0 V</tspan></text>
    <text x="680" y="382" font-size="10.5" fill="#334155">&bull; Efficiency = <tspan font-weight="800">60&ndash;70%</tspan></text>
    <text x="680" y="402" font-size="10.5" fill="#334155">&bull; Not Carnot limited</text>
    <text x="680" y="426" font-size="10.5" fill="#b91c1c">&bull; CO<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2"> spoils KOH &rarr; K</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">CO</tspan><tspan dy="2" font-size="7.5">3</tspan></text>
    <text x="680" y="454" font-size="10.5" fill="#334155">&bull; Porous Pt/Pd gives huge</text>
    <text x="688" y="472" font-size="10.5" fill="#334155">3-phase contact.</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of H2-O2 fuel cell">
  <defs>
    <marker id="q24d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: H<tspan dy="2" font-size="10">2</tspan><tspan dy="-2">&ndash;O</tspan><tspan dy="2" font-size="10">2</tspan><tspan dy="-2"> ALKALINE FUEL CELL</tspan></text>
  <g data-step="1">
    <rect x="160" y="120" width="420" height="310" fill="#ffffff" stroke="#000000" stroke-width="2.5"/>
    <rect x="255" y="130" width="35" height="290" fill="#cbd5e1" stroke="#000000" stroke-width="2"/>
    <rect x="450" y="130" width="35" height="290" fill="#cbd5e1" stroke="#000000" stroke-width="2"/>
    <text x="370" y="250" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">25&ndash;40% KOH</text>
    <line x1="440" y1="310" x2="300" y2="310" stroke="#000000" stroke-width="2" marker-end="url(#q24d1s-arr)"/>
    <text x="370" y="300" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">OH<tspan dy="-3" font-size="8">-</tspan><tspan dy="3"> ions</tspan></text>
  </g>
  <g data-step="2">
    <line x1="70" y1="210" x2="155" y2="210" stroke="#000000" stroke-width="2.5" marker-end="url(#q24d1s-arr)"/>
    <text x="112" y="198" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> In</tspan></text>
    <line x1="210" y1="430" x2="210" y2="485" stroke="#000000" stroke-width="2" marker-end="url(#q24d1s-arr)"/>
    <text x="210" y="505" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O Out</tspan></text>
    <line x1="670" y1="210" x2="585" y2="210" stroke="#000000" stroke-width="2.5" marker-end="url(#q24d1s-arr)"/>
    <text x="628" y="198" text-anchor="middle" font-size="12" font-weight="800" fill="#000000">O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> In</tspan></text>
  </g>
  <g data-step="3">
    <path d="M 272 130 L 272 75 L 467 75 L 467 130" fill="none" stroke="#000000" stroke-width="2" marker-end="url(#q24d1s-arr)"/>
    <circle cx="370" cy="75" r="18" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="370" y="79" text-anchor="middle" font-size="10" font-weight="800" fill="#000000">Load</text>
    <text x="730" y="180" font-size="12" font-weight="700" fill="#000000">Anode: 2H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">+4OH</tspan><tspan dy="-3" font-size="8">-</tspan><tspan dy="3">&rarr;4H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O+4e</tspan><tspan dy="-3" font-size="8">-</tspan></text>
    <text x="730" y="220" font-size="12" font-weight="700" fill="#000000">Cathode: O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">+2H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O+4e</tspan><tspan dy="-3" font-size="8">-</tspan><tspan dy="3">&rarr;4OH</tspan><tspan dy="-3" font-size="8">-</tspan></text>
    <text x="730" y="265" font-size="12.5" font-weight="800" fill="#000000">Net: 2H<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + O</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> &rarr; 2H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O (1.23 V)</tspan></text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: '1. Definition, Construction & Fuel Cell vs. Battery Comparison',
      icon: '&#9889;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> A <strong>Fuel Cell</strong> is an electrochemical galvanic cell that continuously converts the chemical energy of an externally fed fuel (such as H<sub>2</sub>) and oxidant (O<sub>2</sub>) <strong>directly into DC electrical energy</strong> without undergoing intermediate thermal combustion.
        </div>
        <p><strong>Fuel Cell vs. Conventional Battery (Table):</strong></p>
        <div class="table-wrap">
          <table>
            <tr><th>Feature</th><th>Conventional Battery</th><th>H<sub>2</sub>&ndash;O<sub>2</sub> Fuel Cell</th></tr>
            <tr><td><strong>Reactant Storage</strong></td><td>Fixed finite chemicals sealed inside casing</td><td>Continuous external fuel (H<sub>2</sub>) &amp; oxidant (O<sub>2</sub>) stream</td></tr>
            <tr><td><strong>Operating Duration</strong></td><td>Runs down &amp; needs slow recharging / disposal</td><td>Operates continuously as long as fuel &amp; air feed in</td></tr>
            <tr><td><strong>Energy Route</strong></td><td>Stored internal redox couple</td><td>Direct isothermal Gibbs energy conversion (60–70% eff.)</td></tr>
          </table>
        </div>
        <p><strong>Construction of H<sub>2</sub>&ndash;O<sub>2</sub> Alkaline Fuel Cell (AFC, Fig. 5.2):</strong> Consists of two chemically inert <strong>porous carbon/graphite electrodes impregnated with finely divided Platinum (Pt) or Palladium (Pd) electrocatalysts</strong> dipped on opposite sides of a central hot aqueous <strong>KOH (25–40%) electrolyte</strong> compartment. Pure H<sub>2</sub> gas flows behind the Anode (&minus;) while pure O<sub>2</sub> flows behind the Cathode (+). <strong>Role of Electrode Porosity:</strong> Fine pores establish a vast three-phase interface where reactant gas, liquid KOH, and catalytic Pt/Pd particles meet simultaneously, sustaining high electric current density without gas bubbling wastefully into solution.</p>
      `
    },
    {
      heading: '2. Electrode Reactions, Working Principle & Water Removal',
      icon: '&#9883;',
      html: `
        <p><strong>Working &amp; Charge Flow:</strong> At the anode, hydrogen gas adsorbs onto Pt/Pd catalyst and oxidizes with migrating hydroxide ions (<code>OH<sup>&minus;</sup></code>) from KOH to form water and liberate electrons. These electrons travel externally through the <strong>load circuit</strong> from anode to cathode doing useful work, while cathode oxygen reduces water back into <code>OH<sup>&minus;</sup></code> ions which migrate internally across the KOH bath to close the circuit:</p>
        <div class="eq">
          <strong>At Anode (&minus; Oxidation):</strong> 2H<sub>2(g)</sub> + 4OH<sup>&minus;</sup><sub>(aq)</sub> &rarr; 4H<sub>2</sub>O<sub>(l)</sub> + 4e<sup>&minus;</sup><br>
          <strong>At Cathode (+ Reduction):</strong> O<sub>2(g)</sub> + 2H<sub>2</sub>O<sub>(l)</sub> + 4e<sup>&minus;</sup> &rarr; 4OH<sup>&minus;</sup><sub>(aq)</sub><br><br>
          <strong>Net Cell Reaction:</strong> 2H<sub>2(g)</sub> + O<sub>2(g)</sub> &rarr; 2H<sub>2</sub>O<sub>(l)</sub> &nbsp; | &nbsp; <strong>E&deg;<sub>cell</sub> = 1.23 V</strong> (practical operating voltage <strong>0.8–1.0 V</strong>)
        </div>
        <p><strong>Importance of Continuous Water Removal:</strong> Notice that liquid water is generated cleanly <strong>at the anode</strong>; excess water must be evaporated or drained out continuously so it does not dilute the 25–40% KOH electrolyte and drop conductivity.</p>
      `
    },
    {
      heading: '3. Advantages, Limitations, Other Fuel Cell Types & Uses',
      icon: '&#9878;',
      html: `
        <div class="block-adv">
          <strong>Advantages:</strong> (1) High thermodynamic conversion efficiency (<strong>60–70%</strong>) because fuel cells bypass the Carnot heat-engine cycle limit; (2) Pure drinkable <strong>water is the sole chemical by-product</strong> (zero CO<sub>2</sub>, NO<sub>x</sub>, or soot); (3) Silent, vibration-free operation with zero moving turbines; (4) Operates continuously whenever fuel is supplied.
        </div>
        <div class="block-lim">
          <strong>Limitations:</strong> (1) High cost of precious-metal <strong>Pt/Pd catalysts</strong>; (2) High-pressure/cryogenic H<sub>2</sub> storage, transport, and flammability challenges; (3) Traces of atmospheric <strong>CO<sub>2</sub> poison alkaline KOH electrolyte</strong> into insoluble potassium carbonate (K<sub>2</sub>CO<sub>3</sub>), requiring purified CO<sub>2</sub>-free O<sub>2</sub>.
        </div>
        <p><strong>Major Fuel Cell Families &amp; Applications:</strong> Besides the low-temperature <strong>Alkaline Fuel Cell (AFC</strong>, 60–90 &deg;C, KOH), major industrial types differ by electrolyte and operating temperature: <strong>Proton Exchange Membrane (PEMFC</strong>, polymer Nafion membrane at ~80 &deg;C for cars/buses), <strong>Phosphoric Acid (PAFC</strong>, concentrated H<sub>3</sub>PO<sub>4</sub> at ~200 &deg;C for stationary cogeneration), <strong>Molten Carbonate (MCFC</strong> at ~650 &deg;C using natural gas internally), and ceramic <strong>Solid Oxide (SOFC</strong>, zirconia YSZ electrolyte at ~800–1000 &deg;C for utility power). Key applications include manned <strong>spacecraft</strong> (Apollo missions relied on H<sub>2</sub>&ndash;O<sub>2</sub> AFCs to supply continuous electricity alongside pure drinking water for astronauts), silent military <strong>submarines</strong>, zero-emission fuel-cell electric vehicles (PEMFC buses and trucks), remote meteorological stations, and uninterrupted hospital or telecom backup power.</p>
        <p><strong>Conclusion:</strong> By directly electro-oxidizing hydrogen at porous Pt/Pd carbon electrodes separated by concentrated KOH, the alkaline fuel cell achieves 60–70% zero-emission efficiency whenever pure CO<sub>2</sub>-free gases are supplied and anode water is drained.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Direct chemical -> electrical', 'Porous C + Pt/Pd catalyst (3-phase)', '25-40% KOH electrolyte', 'E0 = 1.23 V (practical 0.8-1.0 V)', '60-70% efficiency (no Carnot)', 'Water removed at anode', 'CO2 spoils KOH', 'AFC / PEMFC / PAFC / MCFC / SOFC'],
    equations: 'Anode: 2H₂ + 4OH⁻ &rarr; 4H₂O + 4e⁻ | Cathode: O₂ + 2H₂O + 4e⁻ &rarr; 4OH⁻ | Overall: 2H₂ + O₂ &rarr; 2H₂O (E° = 1.23 V)',
    bullets: [
      'Unlike a battery (fixed reactants), a fuel cell runs continuously as H₂ & O₂ feed in.',
      'Porous electrodes build large 3-phase contact; OH⁻ moves from cathode to anode while e⁻ flows through external load.',
      'Spacecraft love H₂-O₂ AFC (60–70% eff + drinking water), though CO₂ contamination spoils KOH.'
    ]
  },
  memory: {
    mnemonic: 'H at Anode, O at Cathode, KOH Between | 1.23 V & 60-70% Efficiency',
    expansion: [
      'H₂ enters Anode -> 2H₂ + 4OH⁻ -> 4H₂O + 4e⁻ (water drains here so KOH stays concentrated)',
      'O₂ enters Cathode -> O₂ + 2H₂O + 4e⁻ -> 4OH⁻ (OH⁻ returns across 25–40% KOH)',
      'Voltage & Efficiency: Standard 1.23 V (Practical 0.8–1.0 V), Efficiency 60–70% (bypasses Carnot cycle)'
    ],
    story: 'Think of H at Anode dropping off electrons at the external bulb and picking up OH- to make pure astronaut drinking water, while O at Cathode catches those electrons to regenerate OH-.',
    flow: 'H₂ (Anode) + O₂ (Cathode) across Porous Pt/Pd &amp; 25–40% KOH &rarr; External DC Load (0.8&ndash;1.0 V) + Pure H₂O',
    revise30s: [
      'Write exact half-reactions with 4e⁻ balanced cleanly (net 2H₂ + O₂ -> 2H₂O).',
      'Explain why water must be removed continuously: prevents dilution of 25–40% KOH.',
      'List all 5 fuel cell types: AFC, PEMFC, PAFC, MCFC, SOFC.'
    ]
  },
  flashcards: [
    { front: 'How does an H2-O2 fuel cell differ from a conventional rechargeable battery?', back: 'A battery holds a finite fixed mass of stored reactants internally, whereas a fuel cell receives continuous external fuel/O₂ and runs indefinitely without recharging.' },
    { front: 'Why are the carbon electrodes in an AFC made porous with Pt/Pd catalysts?', back: 'Porosity creates a huge three-phase contact area where H₂/O₂ gas, aqueous KOH, and Pt/Pd catalyst meet simultaneously.' },
    { front: 'Why must product water be removed continuously, and why must CO2 be excluded from AFCs?', back: 'Excess anode water dilutes the 25–40% KOH electrolyte, while atmospheric CO₂ reacts with KOH to precipitate carbonate and spoil electrolyte conductivity.' },
    { front: 'Name five types of fuel cells and give the standard & practical voltage of an AFC.', back: 'AFC, PEMFC, PAFC, MCFC, SOFC; standard EMF = 1.23 V, practical operating voltage = 0.8–1.0 V (60–70% efficiency).' }
  ],
  quiz: [
    {
      q: 'In an H2-O2 Alkaline Fuel Cell, which ions migrate internally through the 25-40% KOH electrolyte and in which direction?',
      options: ['H+ from anode to cathode', 'OH- ions from cathode to anode', 'K+ from cathode to anode', 'Electrons through KOH'],
      answer: 1,
      explain: 'Cathode reduction generates OH⁻ ions (O₂ + 2H₂O + 4e⁻ -> 4OH⁻), which migrate across KOH to react with H₂ at the anode.'
    },
    {
      q: 'Why can an H2-O2 fuel cell reach 60-70% efficiency compared to ~35% in thermal power plants?',
      options: ['It runs above 2000 C', 'It converts chemical energy directly to electricity and is not limited by the Carnot thermal cycle', 'It uses pure carbon anodes that burn', 'It ignores thermodynamic laws'],
      answer: 1,
      explain: 'Direct isothermal electrochemical conversion avoids Carnot heat-engine efficiency limits.'
    },
    {
      q: 'Which gas impurity strictly ruins the 25-40% KOH electrolyte of an Alkaline Fuel Cell?',
      options: ['Helium', 'Carbon dioxide (CO2)', 'Pure hydrogen', 'Water vapour'],
      answer: 1,
      explain: 'CO₂ reacts with KOH to form carbonate (K₂CO₃), blocking porous channels and ruining conductivity.'
    }
  ],
  selfTest: [
    { q: 'Define a fuel cell and contrast it with a chemical battery.', a: 'Converts chemical energy of continuously supplied fuel/oxidant directly to electricity; unlike batteries with fixed internal reactants, it does not run down.' },
    { q: 'Describe the construction of an H2-O2 AFC and explain why electrodes are porous.', a: 'Porous carbon electrodes impregnated with Pt/Pd catalyst dipping in 25–40% KOH; porosity maximizes 3-phase gas-electrolyte-catalyst contact.' },
    { q: 'Write the balanced anode, cathode, and overall reactions along with standard and practical EMFs.', a: 'Anode 2H₂+4OH⁻ -> 4H₂O+4e⁻; Cathode O₂+2H₂O+4e⁻ -> 4OH⁻; Overall 2H₂+O₂ -> 2H₂O; E° = 1.23 V (practical 0.8–1.0 V).' },
    { q: 'Why must anode water be removed and CO2 kept out of an alkaline fuel cell?', a: 'Anode water would dilute KOH; CO₂ reacts with KOH forming K₂CO₃ that fouls pores and drops performance.' },
    { q: 'Give three advantages, three limitations, and four applications / fuel cell types.', a: 'Adv: 60–70% efficiency (no Carnot limit), pure water output, silent. Lim: costly Pt/Pd, H₂ storage, CO₂ poisoning. Types: AFC, PEMFC, PAFC, MCFC, SOFC; used in spacecraft, submarines, PEM cars, backup power.' }
  ],
  commonMistakes: [
    'Reversing ion migration — in an ALKALINE KOH cell, OH⁻ moves from Cathode to Anode (unlike acidic PEM cells where H⁺ moves Anode to Cathode).',
    'Writing H₂ + O₂ -> H₂O without balancing 2H₂ + O₂ -> 2H₂O.',
    'Forgetting why product water removal at the anode matters (prevents KOH electrolyte dilution).'
  ]
});
