window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 25,
  unit: 'Unit 5',
  code: 'U5-Q25',
  marks: 6,
  title: 'Explosives: Classification, Properties & Peaceful Engineering Uses',
  keywords: 'explosives primary low propellant high secondary detonation deflagration oxygen balance nitroglycerin Nobel dynamite mining demolition airbag',
  diagrams: [
    {
      title: 'Fig. 5.3: Classification Tree of Explosives, Sensitivity Gradient & Peaceful Uses',
      caption: 'Draw the 3-branch conceptual classification (Primary, Low/Propellants, High/Secondary) with Sensitivity gradient, Deflagration vs Detonation, and civil/engineering applications.',
      drawSteps: [
        'Draw Top Node: CHEMICAL EXPLOSIVES (Rapid exothermic decomposition + intramolecular fuel/oxidiser releasing vast hot gas volume).',
        'Draw 3 Branches: 1. Primary (Lead azide, Mercury fulminate), 2. Low/Propellants (Gunpowder, Nitrocellulose), 3. High/Secondary (TNT, RDX, PETN, Dynamite).',
        'Draw left horizontal Sensitivity Arrow decreasing sharply from Primary (highest sensitivity) to High/Secondary (lowest sensitivity, maximum shattering power).',
        'Draw Bottom Panel comparing Deflagration (< speed of sound) vs Detonation (> speed of sound) plus all peaceful engineering applications.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Classification of explosives by sensitivity and peaceful uses">
  <defs>
    <marker id="q25d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
    <marker id="q25d1-arrc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">EXPLOSIVES: CLASSIFICATION, SENSITIVITY GRADIENT &amp; PEACEFUL ENGINEERING USES</text>

  <!-- Step 1: Root & Sensitivity Arrow -->
  <g data-step="1">
    <rect x="195" y="42" width="510" height="44" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="450" y="68" text-anchor="middle" font-size="13.5" font-weight="800" fill="#b91c1c">CHEMICAL EXPLOSIVES (&minus;NO<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">, &minus;ONO</tspan><tspan dy="2" font-size="9">2</tspan><tspan dy="-2">, or Azide Groups)</tspan></text>

    <!-- Sensitivity Arrow -->
    <line x1="820" y1="106" x2="80" y2="106" stroke="#dc2626" stroke-width="2.6" marker-end="url(#q25d1-arrc)"/>
    <text x="450" y="101" text-anchor="middle" font-size="11" font-weight="800" fill="#b91c1c">&larr; INCREASING SENSITIVITY TO SHOCK / HEAT | INCREASING SHATTERING POWER &rarr;</text>
  </g>

  <!-- Step 2: 3 Classes -->
  <g data-step="2">
    <rect x="28" y="128" width="265" height="202" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
    <text x="160" y="152" text-anchor="middle" font-size="13" font-weight="800" fill="#b91c1c">1. PRIMARY (INITIATORS)</text>
    <rect x="44" y="166" width="233" height="148" rx="6" fill="#ffffff" stroke="#fca5a5"/>
    <text x="56" y="188" font-size="11" font-weight="800" fill="#0f172a">&bull; Sensitivity: VERY HIGH</text>
    <text x="56" y="210" font-size="11" fill="#334155">&bull; Purpose: Initiates main charge</text>
    <text x="56" y="232" font-size="11" fill="#334155">&bull; Action: Rapid transition to wave</text>
    <text x="56" y="256" font-size="11.5" font-weight="800" fill="#b91c1c">&bull; Examples:</text>
    <text x="64" y="276" font-size="11" font-weight="700" fill="#0f172a">Lead azide, Mercury fulminate</text>
    <text x="64" y="298" font-size="10.5" font-weight="700" fill="#b91c1c">(&ldquo;Primary triggers&rdquo;)</text>

    <rect x="318" y="128" width="265" height="202" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
    <text x="450" y="152" text-anchor="middle" font-size="13" font-weight="800" fill="#b45309">2. LOW (PROPELLANTS)</text>
    <rect x="334" y="166" width="233" height="148" rx="6" fill="#ffffff" stroke="#fde68a"/>
    <text x="346" y="188" font-size="11" font-weight="800" fill="#0f172a">&bull; Mode: DEFLAGRATION</text>
    <text x="346" y="210" font-size="11" fill="#334155">&bull; Speed: Slower than sound</text>
    <text x="346" y="232" font-size="11" fill="#334155">&bull; Action: Steady pushing pressure</text>
    <text x="346" y="256" font-size="11.5" font-weight="800" fill="#b45309">&bull; Examples:</text>
    <text x="354" y="276" font-size="11" font-weight="700" fill="#0f172a">Gunpowder, Nitrocellulose</text>
    <text x="354" y="298" font-size="10.5" font-weight="700" fill="#b45309">(&ldquo;Low pushes&rdquo;)</text>

    <rect x="608" y="128" width="265" height="202" rx="8" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>
    <text x="740" y="152" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">3. HIGH (SECONDARY)</text>
    <rect x="624" y="166" width="233" height="148" rx="6" fill="#ffffff" stroke="#86efac"/>
    <text x="636" y="188" font-size="11" font-weight="800" fill="#0f172a">&bull; Mode: DETONATION</text>
    <text x="636" y="210" font-size="11" fill="#334155">&bull; Speed: Supersonic shock wave</text>
    <text x="636" y="232" font-size="11" fill="#334155">&bull; Stability: Safe in storage; shock-set</text>
    <text x="636" y="256" font-size="11.5" font-weight="800" fill="#15803d">&bull; Examples:</text>
    <text x="644" y="276" font-size="11" font-weight="700" fill="#0f172a">TNT, RDX, PETN, Dynamite</text>
    <text x="644" y="298" font-size="10.5" font-weight="700" fill="#15803d">(&ldquo;High shatters&rdquo;)</text>
  </g>

  <!-- Step 3: Concepts & Peaceful Engineering Uses -->
  <g data-step="3">
    <rect x="28" y="346" width="405" height="184" rx="10" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
    <text x="230" y="372" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">KEY SCIENTIFIC CONCEPTS</text>
    <text x="44" y="396" font-size="11" font-weight="800" fill="#15803d">4C<tspan dy="2" font-size="8">3</tspan><tspan dy="-2">H</tspan><tspan dy="2" font-size="8">5</tspan><tspan dy="-2">(ONO</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">)</tspan><tspan dy="2" font-size="8">3</tspan><tspan dy="-2"> &rarr; 12CO</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + 10H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O + 6N</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + O</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + Heat</tspan></text>
    <text x="44" y="422" font-size="10.5" fill="#334155">&bull; <tspan font-weight="800">Internal Oxidiser:</tspan> Needs no outside air; solid turns into huge gas.</text>
    <text x="44" y="446" font-size="10.5" fill="#334155">&bull; <tspan font-weight="800">Oxygen Balance:</tspan> Slight excess O<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2"> in nitroglycerin above.</tspan></text>
    <text x="44" y="470" font-size="10.5" fill="#334155">&bull; <tspan font-weight="800">Nobel (1867):</tspan> Stabilized nitroglycerin safely as Dynamite.</text>
    <text x="44" y="494" font-size="10.5" font-weight="700" fill="#b91c1c">&bull; Safety Rule: Licensed storage &amp; certified trained handling only.</text>

    <rect x="452" y="346" width="420" height="184" rx="10" fill="#f0fdf4" stroke="#15803d" stroke-width="2"/>
    <text x="662" y="372" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">PEACEFUL CIVIL &amp; INDUSTRIAL APPLICATIONS</text>
    <text x="468" y="398" font-size="11" fill="#0f172a">&bull; <tspan font-weight="800">Mining &amp; Quarrying:</tspan> Ore &amp; limestone excavation</text>
    <text x="468" y="420" font-size="11" fill="#0f172a">&bull; <tspan font-weight="800">Civil Infrastructure:</tspan> Mountain tunnels, highways, dams</text>
    <text x="468" y="442" font-size="11" fill="#0f172a">&bull; <tspan font-weight="800">Controlled Demolition:</tspan> Safe precision building clearing</text>
    <text x="468" y="464" font-size="11" fill="#0f172a">&bull; <tspan font-weight="800">Energy &amp; Metallurgy:</tspan> Oil-well perforation, explosive cladding</text>
    <text x="468" y="486" font-size="11" fill="#0f172a">&bull; <tspan font-weight="800">Safety &amp; Space:</tspan> Car airbag inflators, rocket propellants, fireworks</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of classification of explosives">
  <defs>
    <marker id="q25d1s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="34" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: EXPLOSIVES CLASSIFICATION TREE</text>
  <g data-step="1">
    <rect x="300" y="65" width="300" height="44" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="92" text-anchor="middle" font-size="13.5" font-weight="800" fill="#000000">EXPLOSIVES (No external O<tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> needed)</tspan></text>
    <line x1="780" y1="135" x2="120" y2="135" stroke="#000000" stroke-width="2" marker-end="url(#q25d1s-arr)"/>
    <text x="450" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#000000">&larr; Higher Sensitivity | Higher Shattering Power &rarr;</text>
  </g>
  <g data-step="2">
    <rect x="45" y="165" width="245" height="175" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="167" y="198" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">1. PRIMARY</text>
    <text x="167" y="238" text-anchor="middle" font-size="11.5" fill="#000000">Triggers / Initiates</text>
    <text x="167" y="275" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Lead azide, Hg fulminate</text>

    <rect x="327" y="165" width="245" height="175" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="449" y="198" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">2. LOW (PROPELLANT)</text>
    <text x="449" y="238" text-anchor="middle" font-size="11.5" fill="#000000">Deflagrates (&lt; sound); Pushes</text>
    <text x="449" y="275" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">Gunpowder, Nitrocellulose</text>

    <rect x="610" y="165" width="245" height="175" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="732" y="198" text-anchor="middle" font-size="13" font-weight="800" fill="#000000">3. HIGH (SECONDARY)</text>
    <text x="732" y="238" text-anchor="middle" font-size="11.5" fill="#000000">Detonates (&gt; sound); Shatters</text>
    <text x="732" y="275" text-anchor="middle" font-size="11.5" font-weight="700" fill="#000000">TNT, RDX, PETN, Dynamite</text>
  </g>
  <g data-step="3">
    <rect x="45" y="370" width="810" height="135" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="450" y="405" text-anchor="middle" font-size="12.5" font-weight="800" fill="#000000">4C<tspan dy="2" font-size="8">3</tspan><tspan dy="-2">H</tspan><tspan dy="2" font-size="8">5</tspan><tspan dy="-2">(ONO</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">)</tspan><tspan dy="2" font-size="8">3</tspan><tspan dy="-2"> &rarr; 12CO</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + 10H</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O + 6N</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + O</tspan><tspan dy="2" font-size="8">2</tspan><tspan dy="-2"> + Heat</tspan></text>
    <text x="450" y="445" text-anchor="middle" font-size="11.5" fill="#000000">Peaceful Uses: Mining, Quarrying, Tunnels, Controlled Demolition, Oil-Well, Metal Cladding, Airbags, Rockets</text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: '1. Definition, Thermochemistry & Why Explosives Release Enormous Energy',
      icon: '&#128165;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> <strong>Explosives</strong> are condensed solid or liquid substances that, upon receiving heat, mechanical shock, or friction, undergo an <strong>extremely rapid exothermic chemical decomposition</strong>, instantaneously liberating an enormous volume of hot expanding gas and high pressure. Many contain energetic functional groups such as nitro (<code>&minus;NO<sub>2</sub></code>), nitrate ester (<code>&minus;ONO<sub>2</sub></code>), or azide linkages.
        </div>
        <div class="eq">
          4C<sub>3</sub>H<sub>5</sub>(ONO<sub>2</sub>)<sub>3</sub> &rarr; 12CO<sub>2</sub> + 10H<sub>2</sub>O + 6N<sub>2</sub> + O<sub>2</sub> + Heat &nbsp; (rapid gas expansion from nitroglycerin)
        </div>
        <p><strong>Why Explosives Release Enormous Mechanical Power:</strong> Two fundamental chemical principles explain their extraordinary work output: (1) an almost incompressible small volume of condensed solid or liquid transforms within microseconds into thousands of times that volume of superheated gas (creating massive sudden overpressure waves); and (2) <strong>both combustible fuel atoms (C, H) and oxidiser oxygen atoms coexist side-by-side inside the very same molecule</strong>, so combustion never waits for external atmospheric oxygen diffusion.</p>
        <p><strong>Concept of Oxygen Balance (OB):</strong> <strong>Oxygen balance</strong> indicates whether an explosive compound possesses sufficient internal oxygen to convert all of its carbon into CO<sub>2</sub> and all hydrogen into H<sub>2</sub>O cleanly. A <em>negative OB</em> yields dark carbon soot or toxic CO due to oxygen shortage, whereas <strong>nitroglycerin has a slight positive oxygen excess</strong>—evidenced directly by the free O<sub>2</sub> gas liberated on the product side above—minimizing toxic CO during underground mine blasting.</p>
      `
    },
    {
      heading: '2. Classification, Deflagration vs. Detonation & Requisites (Fig. 5.3)',
      icon: '&#9881;',
      html: `
        <p><strong>Detonation vs. Deflagration Physics:</strong> <strong>Detonation</strong> is a violent supersonic chemical decomposition driven by a high-pressure shock wave propagating through the medium <strong>faster than the local speed of sound</strong> (typically 2000–8500 m/s), shattering rigid granite instantly. By contrast, <strong>Deflagration</strong> is subsonic rapid thermal burning progressing layer-by-layer <strong>slower than the speed of sound</strong> via heat conduction, building smooth pushing pressure ideal for propellants.</p>
        <div class="table-wrap">
          <table>
            <tr><th>Class</th><th>Sensitivity &amp; Action</th><th>Behaviour &amp; Role</th><th>Standard Textbook Examples</th></tr>
            <tr><td><strong>1. Primary Explosives</strong></td><td>Extremely sensitive to heat, friction, or light shock</td><td>Initiates stable main charges cleanly</td><td>Lead azide, Mercury fulminate</td></tr>
            <tr><td><strong>2. Low Explosives (Propellants)</strong></td><td>Moderate heat sensitivity; steady pressure rise</td><td><strong>Deflagrates</strong> rapidly to push loads smoothly</td><td>Gunpowder, Nitrocellulose</td></tr>
            <tr><td><strong>3. High Explosives (Secondary)</strong></td><td>Insensitive to normal handling; needs initiator shock</td><td><strong>Detonates</strong> with supersonic shock wave to shatter rock</td><td>TNT, RDX, PETN, Dynamite</td></tr>
          </table>
        </div>
        <p><strong>Historical Safety Innovation &amp; Requisites of a Good Commercial Explosive:</strong> Pure liquid nitroglycerin originally exploded unpredictably from minor vibrations until <strong>Alfred Nobel</strong> stabilized it in 1867 by absorbing the liquid safely inside porous inert diatomaceous earth (kieselguhr) to invent solid handleable <strong>dynamite</strong>. Every practical commercial explosive must possess five essential requisites: long chemical stability during warehouse storage, consistent and predictable energy release, adequate brisance/rock-breaking power, high safety margin against accidental friction during transport and handling, and commercial economic feasibility.</p>
      `
    },
    {
      heading: '3. Safety Standards & Peaceful Civil / Industrial Engineering Uses',
      icon: '&#9878;',
      html: `
        <p><strong>Peaceful Engineering &amp; Commercial Applications:</strong> Tightly regulated commercial explosives provide unmatched controlled mechanical work across heavy civil and metallurgical industries: <strong>open-cast mining and limestone/granite quarrying</strong> to fracture ore veins economically; driving long <strong>mountain railway/road tunnels, hydroelectric dam foundations, and canal cuttings</strong> through hard basalt rock; <strong>controlled implosion demolition</strong> of unsafe urban smokestacks and aging bridges within tight footprints; subterranean <strong>oil-well and shale casing perforation</strong> to open hydrocarbon flow channels; high-velocity <strong>explosive metal welding and cladding</strong> to bond dissimilar metals (such as titanium onto heavy steel reactor shells cleanly without brittle melting zones); automotive micro-propellant <strong>airbag gas inflators</strong> for instant passenger protection; aerospace <strong>solid/liquid rocket propellants</strong> launching satellites; and licensed public fireworks.</p>
        <p><strong>Statutory Safety Protocol:</strong> Because accidental heat, spark, or friction can trigger unexpected initiation, every stage—manufacture, transport, dry ventilated licensed magazine storage, and blasting—is governed strictly by explosives legislation and permitted only to trained, certified blasters using non-sparking tools and safe standoff distances. <strong>Conclusion:</strong> Matching primary initiators, subsonic propellants, and supersonic secondary explosives safely transforms stored intramolecular energy into indispensable mining, construction, and lifesaving engineering work.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['-NO2 / -ONO2 / Azide', '4C3H5(ONO2)3 reaction', 'Detonation (> sound) vs Deflagration (< sound)', 'Primary / Low / High', 'Oxygen balance', 'Nobel Dynamite', 'Peaceful civil uses', 'Licensed storage'],
    equations: '4C₃H₅(ONO₂)₃ &rarr; 12CO₂ + 10H₂O + 6N₂ + O₂ + Heat (Positive oxygen balance!)',
    bullets: [
      'Small solid/liquid -> massive hot gas in microseconds; fuel & oxidiser exist in the same molecule (no outside air needed).',
      'Primary triggers (Lead azide, Hg fulminate); Low pushes via deflagration (Gunpowder, Nitrocellulose); High shatters via detonation (TNT, RDX, PETN, Dynamite).',
      'Strictly regulated licensed storage & trained certified personnel for peaceful mining, tunnelling, cladding, airbags, and rockets.'
    ]
  },
  memory: {
    mnemonic: 'Primary Triggers, Low Pushes, High Shatters',
    expansion: [
      'Primary (Highest Sensitivity): Lead azide, Mercury fulminate — triggers less-sensitive main charges',
      'Low / Propellants (Deflagration < Speed of Sound): Gunpowder, Nitrocellulose — steady push',
      'High / Secondary (Detonation > Speed of Sound): TNT, RDX, PETN, Dynamite — shatters rock'
    ],
    story: 'Notice the exact engineering verb for each of the three rows: Primary TRIGGERS cleanly, Low PUSHES like a rocket/airbag propellant (deflagration), and High SHATTERS quarry rock (detonation).',
    flow: 'Intramolecular Fuel + Oxidiser &rarr; Instant Hot Gas Volume Expansion &rarr; Deflagration (Push) or Detonation (Shatter)',
    revise30s: [
      'Balance nitroglycerin reaction: 4C₃H₅(ONO₂)₃ -> 12CO₂ + 10H₂O + 6N₂ + O₂ + Heat.',
      'Contrast Detonation (> speed of sound) vs Deflagration (< speed of sound).',
      'List peaceful uses: mining, tunnels, demolition, oil-well perforation, explosive metal cladding, airbags, rockets.'
    ]
  },
  flashcards: [
    { front: 'Why do chemical explosives work without outside atmospheric oxygen?', back: 'Fuel atoms (C, H) and oxidiser oxygen atoms (-NO₂, -ONO₂) are combined inside the same molecule, turning tiny solids into huge hot gas volumes in microseconds.' },
    { front: 'Distinguish Detonation from Deflagration.', back: 'Detonation propagates as a supersonic shock wave faster than sound (High explosives), whereas Deflagration is rapid burning slower than sound (Low propellants).' },
    { front: 'What does Oxygen Balance mean for nitroglycerin?', back: 'It measures whether internal oxygen suffices to oxidize fuel C and H completely; nitroglycerin has a slight excess O₂ released in 4C₃H₅(ONO₂)₃ -> 12CO₂ + 10H₂O + 6N₂ + O₂.' },
    { front: 'Name six peaceful civil or industrial applications of explosives.', back: 'Mining/quarrying, tunnels & roads, controlled demolition, oil-well perforation, explosive metal cladding, automotive airbag inflators, and rocket propellants.' }
  ],
  quiz: [
    {
      q: 'What is the fundamental physical difference between Detonation and Deflagration?',
      options: ['Detonation requires air; deflagration occurs underwater', 'Detonation travels faster than sound via shock wave; deflagration burns slower than sound', 'Detonation happens only in primary initiators', 'Deflagration shatters granite rock instantly'],
      answer: 1,
      explain: 'High explosives detonate supersonically, whereas low propellants deflagrate subsonically.'
    },
    {
      q: 'In the balanced decomposition of nitroglycerin 4C3H5(ONO2)3, what confirms its slight positive oxygen balance?',
      options: ['Formation of CO soot', 'Liberation of 1 mole free O2 gas alongside CO2, H2O, and N2', 'Absorption of atmospheric oxygen', 'Zero gas evolution'],
      answer: 1,
      explain: 'Free O₂ appears directly as a product (12CO₂ + 10H₂O + 6N₂ + O₂), showing slight internal oxygen excess.'
    },
    {
      q: 'Which class includes TNT, RDX, PETN, and Alfred Nobel’s dynamite used for shattering rock?',
      options: ['Primary initiating explosives', 'Low propellant explosives', 'High (secondary) explosives', 'Inert binders'],
      answer: 2,
      explain: 'TNT, RDX, PETN, and dynamite are insensitive secondary high explosives that detonate with supersonic shock.'
    }
  ],
  selfTest: [
    { q: 'Define explosives and write the balanced decomposition equation for nitroglycerin.', a: 'Substances decomposing rapidly & exothermically upon heat/shock into huge hot gas volumes; 4C₃H₅(ONO₂)₃ -> 12CO₂ + 10H₂O + 6N₂ + O₂ + Heat.' },
    { q: 'Explain why explosives produce vast pressure without requiring outside air.', a: 'Fuel and oxidiser exist inside the same molecule (-NO₂/-ONO₂), instantaneously converting a tiny condensed volume into huge hot gas.' },
    { q: 'Compare Primary, Low (propellants), and High (secondary) explosives with examples.', a: 'Primary: high sensitivity initiators (lead azide, Hg fulminate); Low: deflagrate/push (gunpowder, nitrocellulose); High: detonate/shatter (TNT, RDX, PETN, dynamite).' },
    { q: 'Define detonation, deflagration, oxygen balance, and Alfred Nobel’s historical contribution.', a: 'Detonation > sound; Deflagration < sound; Oxygen balance checks internal O₂ sufficiency; Nobel stabilized liquid nitroglycerin safely as dynamite.' },
    { q: 'State five requisites, strict safety rules, and six peaceful industrial applications.', a: 'Requisites: stable storage, predictable, adequate power, safe handling, economical; licensed storage & trained handling. Uses: mining, tunnels, demolition, oil-well, cladding, airbags, rockets.' }
  ],
  commonMistakes: [
    'Writing gunpowder or preparation formulas when classification and peaceful engineering principles are asked — stick strictly to sensitivity classification and civil applications.',
    'Swapping deflagration (< speed of sound, Low) with detonation (> speed of sound, High).',
    'Missing the + O₂ term in the balanced equation 4C₃H₅(ONO₂)₃ -> 12CO₂ + 10H₂O + 6N₂ + O₂.'
  ]
});
