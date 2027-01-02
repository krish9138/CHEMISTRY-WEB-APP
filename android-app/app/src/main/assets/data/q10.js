window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 10,
  unit: 'Unit 2',
  code: 'U2-Q10',
  marks: 6,
  title: 'Corrosion Control by Proper Design',
  keywords: 'corrosion control proper design poor vs good corners lap joint butt weld drainage insulated gasket anode cathode ratio crevice',
  diagrams: [
    {
      title: 'Fig. 2.5: Poor Design vs Good Design Rules for Corrosion Control',
      caption: 'Draw 5 side-by-side comparison pairs: Sharp vs Rounded Corners, Lap vs Butt Weld, Flat vs Sloped Tank, Direct vs Insulated Joint, and Area Ratio.',
      drawSteps: [
        'Draw Row 1 comparing a sharp 90-degree elbow trapping stagnant solids vs a smooth large-radius bend.',
        'Draw Row 2 comparing a riveted lap joint forming an oxygen-poor crevice vs a smooth continuous butt weld.',
        'Draw Row 3 comparing a flat tank trapping residual liquid vs a sloped rounded tank with bottom drain.',
        'Draw Row 4 showing dissimilar Cu/Fe metals directly bolted vs separated by a non-conducting insulating gasket.',
        'Draw Row 5 contrasting bad small steel rivets in copper plate vs good small copper rivets in large steel plate.'
      ],
      svg: `
<svg viewBox="0 0 900 560" role="img" aria-label="Poor vs good design rules for corrosion control">
  <defs>
    <marker id="q10d1-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#15803d"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="26" text-anchor="middle" font-size="16" font-weight="800" fill="#0f172a">CORROSION CONTROL BY DESIGN — POOR vs. GOOD ENGINEERING PAIRS</text>

  <!-- Column Headers -->
  <rect x="30" y="42" width="405" height="28" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="232" y="60" text-anchor="middle" font-size="13" font-weight="800" fill="#b91c1c">&cross; POOR DESIGN (CAUSES CORROSION)</text>
  <rect x="465" y="42" width="405" height="28" rx="6" fill="#f0fdf4" stroke="#15803d" stroke-width="1.8"/>
  <text x="667" y="60" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">&check; GOOD DESIGN (PREVENTS CORROSION)</text>

  <!-- Row 1: Sharp Corner vs Rounded Bend -->
  <g data-step="1">
    <rect x="30" y="78" width="405" height="84" rx="6" fill="#fffaf9" stroke="#fca5a5"/>
    <path d="M 55 95 L 155 95 L 155 152 M 55 128 L 122 128 L 122 152" fill="none" stroke="#0f172a" stroke-width="2.5"/>
    <circle cx="144" cy="107" r="7" fill="#dc2626"/>
    <text x="175" y="114" font-size="11" font-weight="800" fill="#b91c1c">Sharp 90&deg; Corner</text>
    <text x="175" y="132" font-size="10.5" fill="#475569">Stagnant pockets + impingement</text>

    <rect x="465" y="78" width="405" height="84" rx="6" fill="#f7fef9" stroke="#86efac"/>
    <path d="M 495 95 Q 585 95 585 152 M 495 128 Q 552 128 552 152" fill="none" stroke="#0f172a" stroke-width="2.5"/>
    <path d="M 505 111 Q 568 111 568 148" fill="none" stroke="#15803d" stroke-width="2" class="flow-anim" marker-end="url(#q10d1-arr)"/>
    <text x="605" y="114" font-size="11" font-weight="800" fill="#15803d">Smooth Large-Radius Bend</text>
    <text x="605" y="132" font-size="10.5" fill="#475569">Streamline flow, no dead corner</text>
  </g>

  <!-- Row 2: Lap Joint Crevice vs Butt Weld -->
  <g data-step="2">
    <rect x="30" y="170" width="405" height="84" rx="6" fill="#fffaf9" stroke="#fca5a5"/>
    <rect x="55" y="196" width="95" height="16" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="115" y="216" width="95" height="16" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="128" y="186" width="12" height="54" fill="#dc2626" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="116" y="212" width="32" height="4" fill="#f59e0b"/>
    <text x="224" y="205" font-size="11" font-weight="800" fill="#b91c1c">Riveted / Bolted Lap Joint</text>
    <text x="224" y="223" font-size="10.5" fill="#475569">Traps moisture &rarr; Crevice anode</text>

    <rect x="465" y="170" width="405" height="84" rx="6" fill="#f7fef9" stroke="#86efac"/>
    <rect x="490" y="204" width="66" height="18" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="568" y="204" width="66" height="18" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="556" y="202" width="12" height="22" rx="3" fill="#15803d"/>
    <text x="648" y="205" font-size="11" font-weight="800" fill="#15803d">Continuous Flush Butt Weld</text>
    <text x="648" y="223" font-size="10.5" fill="#475569">Zero crevice gaps; uniform O<tspan dy="2" font-size="8">2</tspan></text>
  </g>

  <!-- Row 3: Flat Tank Drainage vs Sloped Drain -->
  <g data-step="3">
    <rect x="30" y="262" width="405" height="88" rx="6" fill="#fffaf9" stroke="#fca5a5"/>
    <path d="M 60 278 L 60 335 L 180 335 L 180 278" fill="none" stroke="#0f172a" stroke-width="2.5"/>
    <line x1="180" y1="316" x2="205" y2="316" stroke="#0f172a" stroke-width="2"/>
    <rect x="62" y="322" width="116" height="11" fill="#bae6fd"/>
    <text x="218" y="298" font-size="11" font-weight="800" fill="#b91c1c">Flat Bottom + Side Outlet</text>
    <text x="218" y="316" font-size="10.5" fill="#475569">Leftover corrosive liquid pool</text>

    <rect x="465" y="262" width="405" height="88" rx="6" fill="#f7fef9" stroke="#86efac"/>
    <path d="M 495 278 L 495 316 Q 555 340 615 316 L 615 278" fill="none" stroke="#0f172a" stroke-width="2.5"/>
    <path d="M 555 329 L 555 346" stroke="#15803d" stroke-width="2.5" marker-end="url(#q10d1-arr)"/>
    <text x="630" y="298" font-size="11" font-weight="800" fill="#15803d">Rounded / Sloped Bottom Drain</text>
    <text x="630" y="316" font-size="10.5" fill="#475569">100% complete drainage at lowest point</text>
  </g>

  <!-- Row 4: Direct Dissimilar vs Insulated Gasket -->
  <g data-step="4">
    <rect x="30" y="358" width="405" height="84" rx="6" fill="#fffaf9" stroke="#fca5a5"/>
    <rect x="60" y="388" width="70" height="24" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="130" y="388" width="70" height="24" fill="#fdba74" stroke="#0f172a" stroke-width="1.8"/>
    <text x="95" y="404" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Fe</text>
    <text x="165" y="404" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7c2d12">Cu</text>
    <text x="215" y="395" font-size="11" font-weight="800" fill="#b91c1c">Direct Dissimilar Metal Contact</text>
    <text x="215" y="413" font-size="10.5" fill="#475569">Galvanic cell forms; Fe corrodes fast</text>

    <rect x="465" y="358" width="405" height="84" rx="6" fill="#f7fef9" stroke="#86efac"/>
    <rect x="495" y="388" width="66" height="24" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="561" y="383" width="12" height="34" fill="#15803d" stroke="#0f172a" stroke-width="1.5"/>
    <rect x="573" y="388" width="66" height="24" fill="#fdba74" stroke="#0f172a" stroke-width="1.8"/>
    <text x="528" y="404" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0f172a">Fe</text>
    <text x="606" y="404" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7c2d12">Cu</text>
    <text x="652" y="395" font-size="11" font-weight="800" fill="#15803d">Non-Conducting Gasket / Sleeve</text>
    <text x="652" y="413" font-size="10.5" fill="#475569">Breaks metallic &amp; ionic circuit</text>
  </g>

  <!-- Row 5: Area Ratio Rule -->
  <g data-step="5">
    <rect x="30" y="450" width="405" height="88" rx="6" fill="#fffaf9" stroke="#fca5a5"/>
    <rect x="55" y="476" width="145" height="34" fill="#fdba74" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="120" y="470" width="14" height="46" fill="#dc2626" stroke="#0f172a" stroke-width="1.5"/>
    <text x="86" y="497" font-size="10" font-weight="800" fill="#7c2d12">Cu Plate</text>
    <text x="215" y="486" font-size="11" font-weight="800" fill="#b91c1c">Small Anode (Steel Rivets in Cu)</text>
    <text x="215" y="504" font-size="10.5" fill="#475569">Rapid rivet failure &rarr; joint bursts!</text>

    <rect x="465" y="450" width="405" height="88" rx="6" fill="#f7fef9" stroke="#86efac"/>
    <rect x="490" y="476" width="145" height="34" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
    <rect x="555" y="470" width="14" height="46" fill="#f97316" stroke="#0f172a" stroke-width="1.5"/>
    <text x="518" y="497" font-size="10" font-weight="800" fill="#0f172a">Fe Plate</text>
    <text x="648" y="486" font-size="11" font-weight="800" fill="#15803d">Large Anode (Cu Rivets in Steel)</text>
    <text x="648" y="504" font-size="10.5" fill="#475569">Small attack spread over huge Fe area</text>
  </g>
</svg>`,
      examSketch: `
<svg viewBox="0 0 900 560" role="img" aria-label="Simplified exam sketch of poor vs good design">
  <rect x="0" y="0" width="900" height="560" fill="#ffffff"/>
  <text x="450" y="32" text-anchor="middle" font-size="17" font-weight="800" fill="#000000">EXAM SKETCH: POOR vs GOOD CORROSION DESIGN</text>
  <g data-step="1">
    <text x="225" y="68" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">POOR DESIGN</text>
    <text x="675" y="68" text-anchor="middle" font-size="14" font-weight="800" fill="#000000">GOOD DESIGN</text>
    <rect x="50" y="85" width="350" height="100" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <path d="M 80 105 L 170 105 L 170 170" fill="none" stroke="#000000" stroke-width="2.5"/>
    <text x="210" y="140" font-size="12" font-weight="700" fill="#000000">1. Sharp 90&deg; Corner</text>
    <rect x="500" y="85" width="350" height="100" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <path d="M 530 105 Q 610 105 610 170" fill="none" stroke="#000000" stroke-width="2.5"/>
    <text x="645" y="140" font-size="12" font-weight="700" fill="#000000">1. Rounded Smooth Bend</text>
  </g>
  <g data-step="2">
    <rect x="50" y="198" width="350" height="100" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="75" y="232" width="80" height="14" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="125" y="248" width="80" height="14" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="220" y="250" font-size="12" font-weight="700" fill="#000000">2. Lap Joint (Crevice)</text>
    <rect x="500" y="198" width="350" height="100" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="525" y="240" width="60" height="16" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="595" y="240" width="60" height="16" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <rect x="585" y="238" width="10" height="20" fill="#000000"/>
    <text x="670" y="250" font-size="12" font-weight="700" fill="#000000">2. Flush Butt Weld</text>
  </g>
  <g data-step="3">
    <rect x="50" y="311" width="350" height="100" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <path d="M 75 330 L 75 390 L 175 390 L 175 330" fill="none" stroke="#000000" stroke-width="2"/>
    <text x="200" y="365" font-size="12" font-weight="700" fill="#000000">3. Flat Tank Traps Liquid</text>
    <rect x="500" y="311" width="350" height="100" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <path d="M 525 330 L 525 368 Q 575 392 625 368 L 625 330" fill="none" stroke="#000000" stroke-width="2"/>
    <text x="645" y="365" font-size="12" font-weight="700" fill="#000000">3. Sloped Complete Drain</text>
  </g>
  <g data-step="4">
    <rect x="50" y="424" width="350" height="95" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="225" y="465" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">4. Direct Cu-Fe / Steel Rivet in Cu</text>
    <text x="225" y="490" text-anchor="middle" font-size="11" fill="#000000">(Small Anode fails rapidly)</text>
    <rect x="500" y="424" width="350" height="95" fill="#ffffff" stroke="#000000" stroke-width="2"/>
    <text x="675" y="465" text-anchor="middle" font-size="12" font-weight="700" fill="#000000">4. Insulating Gasket / Cu Rivet in Steel</text>
    <text x="675" y="490" text-anchor="middle" font-size="11" fill="#000000">(Large Anode + Insulator)</text>
  </g>
</svg>`
    }
  ],
  sections: [
    {
      heading: 'Class Notes Answer (Primary — Corrosion Control by Design)',
      icon: '&#128221;',
      html: `<p><strong>Corrosion control methods:</strong> design and selection of metal; protective coating; cathodic and anodic protection. Proper selection and design of the article must be considered.</p>
      <p><strong>Principles:</strong> (1) avoid contact of dissimilar metals in a corroding medium, otherwise the more active metal corrodes and the less active is protected; (2) if two must touch, choose electrode potentials as near as possible; (3) if direct joining is unavoidable, apply insulating fitting between them; (4) avoid crevices and sharp bends.</p>
      <p>Weld joint: overlapping joint is poor design; flush butt weld is best. Sharp corners are poor; rounded corners good, because sharp corners favour stagnant areas, accumulation of solids and dust, and stress corrosion.</p>`
    },
    {
      heading: 'Additional points — Principle & Why Engineering Design Matters',
      icon: '&#9998;',
      html: `
        <div class="block-def">
          <strong>Design Principle:</strong> <strong>Corrosion control by proper design</strong> involves shaping structural components, joints, drainage outlets, and support interfaces at the drawing board so that <strong>corrosive liquids cannot stagnate</strong>, oxygen-starved crevices never form, and dissimilar-metal galvanic cells are broken physically or electrically.
        </div>
        <p><strong>Why Drawing-Stage Design Matters:</strong> In industrial plants, premature failures rarely stem from wrong bulk steel chemistry alone; instead, corrosion depends decisively on <strong>how sheets are joined, where condensed liquid lingers, and whether local velocities strip protective oxide films</strong>. Selecting smart geometry and weld details during initial engineering design costs practically negligible money compared to repeated equipment shutdowns, leaking hazardous fluids, and unplanned pipe replacements later.</p>
      `
    },
    {
      heading: 'Additional points — Nine Engineering Design Rules to Prevent Corrosion (Fig. 2.5)',
      icon: '&#9881;',
      html: `
        <ol>
          <li><strong>Avoid Contact Between Dissimilar Metals:</strong> Never fasten two metals separated widely in the galvanic series (for example, mild steel bolted directly to copper or brass) in any moist or submerged service; otherwise the more active metal acts as the anode and dissolves rapidly.</li>
          <li><strong>Select Metals Close in the Galvanic Series:</strong> Where joining two different metals is mechanically unavoidable, choose pairs situated close together on the galvanic scale so the driving voltage remains negligible.</li>
          <li><strong>Insulate Dissimilar Metal Joints:</strong> When distinct metals must meet, break both metallic electron flow and electrolyte bridging by inserting <strong>non-conducting rubber, neoprene, PTFE, or bakelite gaskets, insulating washers, and sleeves</strong> at flanges and bolt holes.</li>
          <li><strong>Maintain a Large Anode-to-Small Cathode Area Ratio:</strong> Never design a small anode attached to an enormous cathode. Using <strong>steel rivets to join copper plates</strong> concentrates huge cathodic current on the tiny steel rivets, causing rapid failure, whereas using <strong>copper rivets inside a huge steel tank plate</strong> spreads attack thinly and safely.</li>
          <li><strong>Avoid Sharp 90&deg; Corners &amp; Abrupt Bends:</strong> Sharp corners trap solid debris and induce severe fluid turbulence (impingement attack) that erodes protective scales. Design smooth, <strong>large-radius curved bends</strong> and place baffles gently to keep streamline flow.</li>
          <li><strong>Eliminate Narrow Crevices (Butt Welds Over Lap Joints):</strong> Narrow overlaps inside riveted or bolted lap joints trap stagnant moisture. Inside that tight space, dissolved oxygen is soon exhausted while external areas remain aerated—this <strong>crevice differential-aeration mechanism</strong> turns the oxygen-poor gap strongly anodic and eats the joint from within. Replace lap joints with <strong>continuous smooth flush butt welds</strong>.</li>
          <li><strong>Provide Complete Drainage &amp; No Stagnant Pockets:</strong> Flat tank bottoms with raised side outlets always retain corrosive puddles after emptying. Slope tank floors cleanly toward a <strong>drain valve located at the lowest point</strong>, round tank-to-wall intersections, design non-trapping structural channel supports, and avoid porous water-absorbing thermal insulation against metal walls.</li>
          <li><strong>Relieve Uneven Fabrication Stresses:</strong> Cold bending, punching, and localized welding induce stressed grains that turn anodic against unstressed parent metal; apply <strong>post-fabrication annealing</strong> heat treatment to equalize grain energy.</li>
          <li><strong>Keep All Surfaces Accessible:</strong> Leave adequate clearance around pipes, beams, and brackets for routine wash-down cleaning, thickness inspection, and protective repainting.</li>
        </ol>
      `
    },
    {
      heading: 'Additional points — Practical Design Examples, Crevice Mechanism & Benefits',
      icon: '&#9878;',
      html: `
        <p><strong>Detailed Crevice Corrosion Mechanism at Joints:</strong> Whenever a bolted lap seam or flat washer leaves a microscopic gap (~0.05–0.2 mm wide), stagnant solution enters by capillary action. Oxygen dissolved inside the confined gap is consumed rapidly by early metal oxidation and cannot be replenished easily because diffusion through the narrow channel is slow. Meanwhile, exterior open metal remains continuously bathed in fresh oxygenated water. This concentration difference creates a powerful <strong>differential aeration cell</strong> where the oxygen-starved crevice interior turns strongly <strong>anodic</strong> and corrodes rapidly, whereas the vast exterior sheet becomes cathodic and speeds up inner crevice pitting.</p>
        <p><strong>Typical Plant Design Examples:</strong> Cylindrical chemical storage tanks with dished or conical bottoms and flush bottom-drain valves; wide-sweep U-bends in boiler economizers and cooling-water headers; complete TIG/MIG flush butt-welded stainless pharmaceutical vessels; inverted angle-iron structural brackets that shed rainwater instead of acting like troughs; closed-cell non-wicking foam thermal insulation instead of damp asbestos/glass-wool wraps; and PTFE-sleeved steel bolts holding copper heat-exchanger tube sheets.</p>
        <div class="block-adv">
          <strong>Engineering Benefits:</strong> (1) Multiplies plant service life without paying for costly exotic super-alloys; (2) Sharply slashes repainting, inhibitor, and maintenance expenses; (3) Eliminates hidden crevice leaks and catastrophic rivet/joint failures; (4) Improves operational safety, product purity, and overall capital economy.
        </div>
        <p><strong>Conclusion:</strong> Eliminating dissimilar contacts, sharp 90&deg; corners, lap-joint crevices, residual stresses, and incomplete drainage at the CAD/blueprint stage provides the most economical first line of corrosion defense.</p>
      `
    }
  ],
  revision2Min: {
    keywords: ['Avoid dissimilar metals', 'Insulating gaskets', 'Large anode / small cathode', 'Rounded bends (no sharp 90 deg)', 'Butt welds (no lap crevices)', 'Complete sloped drainage', 'Post-weld annealing'],
    equations: 'Crevice/Gap (Low O₂) = Anode &rarr; Corrodes | Open Surface (High O₂) = Cathode &rarr; Protected | Large Anode : Small Cathode = Safe',
    bullets: [
      'Avoid D-S-C: Dissimilar metals, Sharp corners, and Crevices (riveted/bolted lap joints).',
      'Always use continuous flush butt welds instead of lap joints, and sloped bottoms with lowest-point drains.',
      'Steel rivets in copper plate = Small Anode catastrophe; Copper rivets in steel plate = Safe Large Anode.'
    ]
  },
  memory: {
    mnemonic: 'D-N-I-C',
    expansion: [
      'No Dissimilar contact',
      'Near electrode potentials',
      'Insulate if unavoidable',
      'No Crevice / sharp Corner'
    ],
    story: 'Imagine water hiding inside a sharp corner or narrow lap-joint crevice: starved of air, that dark gap turns into a hungry anode. Smooth curves, butt welds, gaskets, and sloped bottom drains leave water nowhere to hide.',
    flow: 'Blueprint Review &rarr; Remove Crevices &amp; Sharp Corners &rarr; Insulate Contacts &rarr; Slope Tank Drain &rarr; Anneal Stress',
    revise30s: [
      'Memorize 5 Poor vs Good sketches: Corner, Lap vs Butt Weld, Tank Drain, Insulated Gasket, Rivet Area Ratio.',
      'Explain why crevices corrode: narrow liquid pocket lacks O₂ -> differential aeration anode.',
      'Never use water-absorbing insulation against bare metal or trap rain on supports.'
    ]
  },
  flashcards: [
    { front: 'Why do bolted or riveted lap joints corrode faster than butt-welded joints?', back: 'Water trapped inside the lap-joint crevice becomes depleted in O₂, creating an anodic crevice cell against the aerated outer plate.' },
    { front: 'Which is safer: steel rivets in a copper plate or copper rivets in a steel plate?', back: 'Copper rivets in a large steel plate (large anode + small cathode), because steel rivets in copper form a tiny anode that fails rapidly.' },
    { front: 'Why should chemical tanks have rounded corners and a bottom drain at the lowest point?', back: 'To allow 100% drainage without leaving corrosive residual pools or sludge pockets behind.' },
    { front: 'How can corrosion be minimized when dissimilar metals must be bolted together?', back: 'Insert non-conducting insulating gaskets, washers, and sleeves between them and pick metals close in the galvanic series.' }
  ],
  quiz: [
    {
      q: 'Why must sharp 90-degree elbows be replaced by large-radius bends in fluid pipelines?',
      options: ['Sharp corners increase electrical conductivity', 'Sharp corners trap stagnant solids and suffer high-velocity impingement erosion', 'Rounded bends increase crevice corrosion', 'Sharp bends make annealing easier'],
      answer: 1,
      explain: 'Smooth large-radius bends prevent stagnant liquid pockets and turbulent fluid impingement.'
    },
    {
      q: 'Which fabrication step eliminates uneven internal mechanical stresses after bending or welding?',
      options: ['Lap riveting', 'Annealing heat treatment', 'Adding water-absorbing insulation', 'Increasing cathode area'],
      answer: 1,
      explain: 'Annealing relieves residual internal stresses that would otherwise act as local anodes.'
    },
    {
      q: 'Inside a narrow crevice, corrosion accelerates because the trapped electrolyte:',
      options: ['Has higher dissolved oxygen than outside', 'Has lower dissolved oxygen and becomes anodic (differential aeration)', 'Converts into pure steam', 'Forms a continuous butt weld'],
      answer: 1,
      explain: 'Low oxygen concentration inside the crevice turns the gap anodic relative to the well-aerated outer surface.'
    }
  ],
  selfTest: [
    { q: 'Why are drawing-stage design choices critical in corrosion control?', a: 'Corrosion depends strongly on geometry, joints, and trapped moisture; preventive design changes cost far less than later repairs or plant shutdowns.' },
    { q: 'Explain the crevice corrosion mechanism inside a riveted lap joint.', a: 'Moisture inside the narrow overlap becomes poor in oxygen, turning anodic and corroding rapidly while the aerated exterior stays cathodic.' },
    { q: 'Compare steel rivets in a copper plate versus copper rivets in a steel plate.', a: 'Steel rivets in copper create a tiny anode with huge cathode (rapid rivet failure); copper rivets in steel ensure a large anode and small cathode.' },
    { q: 'How should storage tanks be designed to prevent stagnant electrolyte accumulation?', a: 'Use rounded corners, sloped bottoms, and a drain valve placed at the absolute lowest point without water-absorbing insulation.' },
    { q: 'Why is post-fabrication annealing recommended for bent or welded equipment?', a: 'Uneven stresses act as anodic sites against unstressed metal; annealing removes residual stress uniformly.' }
  ],
  commonMistakes: [
    'Drawing rivets backwards in the Area Ratio sketch: Steel (Anode) must be HUGE and Copper (Cathode) must be SMALL for good design.',
    'Saying "avoid dissimilar metals" only without mentioning insulating gaskets/sleeves and picking close pairs in the galvanic series.',
    'Forgetting why a crevice corrodes (oxygen depletion creating differential aeration anode).'
  ]
});
