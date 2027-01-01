window.QUESTIONS = window.QUESTIONS || [];
window.QUESTIONS.push({
  id: 7,
  unit: 'Unit 1',
  code: 'U1-Q7',
  marks: 6,
  title: 'Break-Point Chlorination',
  keywords: 'break-point chlorination disinfection Cl2 HOCl OCl- chloramines NH2Cl NHCl2 NCl3 chlorine demand residual curve A B C D E dechlorination SO2',
  diagrams: [
    {
      title: 'Break-Point Chlorination Curve (Zones A–E & Chlorine Demand)',
      caption: 'Fig. 1.9: Applied Chlorine Dose vs. Residual Chlorine Showing Zero-Demand Line, Shaded Zones 1–4, Peak C & Break-Point D',
      drawSteps: [
        'Draw perpendicular X-axis (Applied Chlorine Dose, mg/L) and Y-axis (Residual Chlorine, mg/L) meeting at Origin A.',
        'Draw the 45-degree dashed Zero Chlorine Demand line from Origin A.',
        'Plot the curve: flat A to B (Zone 1), rising B to Peak C (Zone 2), falling C to minimum Break-Point D (Zone 3), and linear rise D to E parallel to 45° (Zone 4).',
        'Draw vertical dashed guide lines at B, C, and Break-Point D to shade Zones 1–4 and mark the vertical Chlorine Demand arrow.',
        'Label axes with units, points A–E, chemical species in each zone, and free residual 0.2–0.5 mg/L.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="q7v2-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
          </marker>
          <marker id="q7v2-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">BREAK-POINT CHLORINATION CURVE (FOUR ZONES)</text>

        <!-- Step 1: Axes & Shaded Zones -->
        <g data-step="1">
          <rect x="118" y="64" width="118" height="356" fill="#f8fafc"/>
          <rect x="236" y="64" width="166" height="356" fill="#eff6ff"/>
          <rect x="402" y="64" width="164" height="356" fill="#fef2f2"/>
          <rect x="566" y="64" width="234" height="356" fill="#f0fdf4"/>
          <line x1="118" y1="420" x2="824" y2="420" stroke="#0f172a" stroke-width="2.2" marker-end="url(#q7v2-arr)"/>
          <line x1="118" y1="420" x2="118" y2="54" stroke="#0f172a" stroke-width="2.2" marker-end="url(#q7v2-arr)"/>
          <text x="470" y="538" text-anchor="middle" font-size="12.5" font-weight="700" fill="#0f172a">Applied Chlorine Dose (mg/L) &rarr;</text>
          <text x="44" y="240" text-anchor="middle" transform="rotate(-90 44 240)" font-size="12.5" font-weight="700" fill="#0f172a">Residual Chlorine (mg/L) &rarr;</text>
        </g>

        <!-- Step 2: Zero Demand Reference Line & Guide Lines -->
        <g data-step="2">
          <line x1="118" y1="420" x2="474" y2="64" stroke="#64748b" stroke-width="1.6" stroke-dasharray="6,4"/>
          <line x1="236" y1="64" x2="236" y2="420" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>
          <line x1="402" y1="64" x2="402" y2="420" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4,4"/>
          <line x1="566" y1="64" x2="566" y2="420" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="5,4"/>
          <line x1="118" y1="348" x2="566" y2="348" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>
        </g>

        <!-- Step 3: Curve A -> B -> C -> D -> E -->
        <g data-step="3">
          <path d="M 118 420 L 236 420 Q 319 306 402 204 Q 484 278 566 348 L 786 128" fill="none" stroke="#0284C7" stroke-width="3.5"/>
          <circle cx="118" cy="420" r="4.5" fill="#0f172a"/>
          <circle cx="236" cy="420" r="4.5" fill="#0f172a"/>
          <circle cx="402" cy="204" r="5" fill="#0284C7"/>
          <circle cx="566" cy="348" r="10" fill="#fef2f2" stroke="#dc2626" stroke-width="2.2"/>
          <circle cx="566" cy="348" r="4" fill="#dc2626"/>
          <circle cx="786" cy="128" r="4.5" fill="#15803D"/>
        </g>

        <!-- Step 4: Chlorine Demand Arrow & Zone Brackets -->
        <g data-step="4">
          <line x1="474" y1="64" x2="578" y2="64" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="566" y1="74" x2="566" y2="334" stroke="#dc2626" stroke-width="1.8" marker-start="url(#q7v2-red)" marker-end="url(#q7v2-red)"/>
          <path d="M 122 444 L 122 454 L 232 454 L 232 444" fill="none" stroke="#0f172a" stroke-width="1.4"/>
          <path d="M 240 444 L 240 454 L 398 454 L 398 444" fill="none" stroke="#0284C7" stroke-width="1.4"/>
          <path d="M 406 444 L 406 454 L 562 454 L 562 444" fill="none" stroke="#dc2626" stroke-width="1.4"/>
          <path d="M 570 444 L 570 454 L 786 454 L 786 444" fill="none" stroke="#15803D" stroke-width="1.4"/>
        </g>

        <!-- Step 5: Labels -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><rect class="label-bg" x="96" y="426" width="28" height="22" rx="3" fill="#fff"/><text x="110" y="441" text-anchor="middle">A</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="222" y="426" width="28" height="22" rx="3" fill="#fff"/><text x="236" y="441" text-anchor="middle">B</text></g>
          <g class="svg-label-item"><line x1="402" y1="204" x2="402" y2="174" stroke="#475569" stroke-width="1"/><circle cx="402" cy="204" r="2.6" fill="#0284C7"/><rect class="label-bg" x="328" y="146" width="148" height="26" rx="4" fill="#fff" fill-opacity="0.92"/><text x="402" y="164" text-anchor="middle" fill="#075985">Peak C (Chloramines)</text></g>
          <g class="svg-label-item"><line x1="566" y1="348" x2="626" y2="366" stroke="#dc2626" stroke-width="1"/><circle cx="566" cy="348" r="2.6" fill="#dc2626"/><rect class="label-bg" x="628" y="352" width="160" height="32" rx="4" fill="#fff" fill-opacity="0.92"/><text x="708" y="367" text-anchor="middle" fill="#dc2626">Break-Point (D)</text><text x="708" y="380" text-anchor="middle" font-size="10" fill="#475569">Organics &amp; NH2Cl destroyed</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="774" y="96" width="106" height="26" rx="4" fill="#fff" fill-opacity="0.92"/><text x="827" y="114" text-anchor="middle" fill="#15803D">Point E (Free Cl<tspan dy="3" font-size="78%">2</tspan><tspan dy="-3" font-size="100%">)</tspan></text></g>
          <g class="svg-label-item"><line x1="335" y1="203" x2="296" y2="150" stroke="#64748b" stroke-width="1"/><circle cx="335" cy="203" r="2.5" fill="#64748b"/><rect class="label-bg" x="150" y="122" width="170" height="26" rx="4" fill="#fff" fill-opacity="0.92"/><text x="235" y="140" text-anchor="middle" fill="#475569">Zero Chlorine Demand (45°)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="574" y="168" width="144" height="32" rx="4" fill="#fff" fill-opacity="0.92"/><text x="646" y="182" text-anchor="middle" fill="#dc2626">Chlorine Demand</text><text x="646" y="196" text-anchor="middle" font-size="10" fill="#475569">(Applied &minus; Residual)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="120" y="458" width="114" height="44" rx="4" fill="#fff" fill-opacity="0.92"/><text x="177" y="473" text-anchor="middle">Zone 1 (A–B)</text><text x="177" y="489" text-anchor="middle" font-size="10" fill="#475569">Fe2+, H2S oxidized</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="244" y="458" width="150" height="44" rx="4" fill="#fff" fill-opacity="0.92"/><text x="319" y="473" text-anchor="middle" fill="#075985">Zone 2 (B–C)</text><text x="319" y="489" text-anchor="middle" font-size="10" fill="#475569">NH2Cl, NHCl2 formed</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="410" y="458" width="148" height="44" rx="4" fill="#fff" fill-opacity="0.92"/><text x="484" y="473" text-anchor="middle" fill="#dc2626">Zone 3 (C–D)</text><text x="484" y="489" text-anchor="middle" font-size="10" fill="#475569">Chloramines oxidized</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="588" y="458" width="180" height="44" rx="4" fill="#fff" fill-opacity="0.92"/><text x="678" y="473" text-anchor="middle" fill="#15803D">Zone 4 (D–E)</text><text x="678" y="489" text-anchor="middle" font-size="10" fill="#475569">Free HOCl (0.2–0.5 mg/L)</text></g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs><marker id="q7v2s-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="30" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="14" font-weight="700" fill="#0f172a">3-MIN EXAM SKETCH: BREAK-POINT CHLORINATION CURVE</text>
        <g data-step="1"><line x1="120" y1="420" x2="800" y2="420" stroke="#0f172a" stroke-width="2.2" marker-end="url(#q7v2s-arr)"/><line x1="120" y1="420" x2="120" y2="70" stroke="#0f172a" stroke-width="2.2" marker-end="url(#q7v2s-arr)"/></g>
        <g data-step="2"><line x1="120" y1="420" x2="460" y2="80" stroke="#64748b" stroke-width="1.6" stroke-dasharray="6,4"/></g>
        <g data-step="3"><path d="M 120 420 L 230 420 L 395 215 L 555 345 L 770 130" fill="none" stroke="#0284C7" stroke-width="3"/><circle cx="555" cy="345" r="7" fill="none" stroke="#dc2626" stroke-width="2"/></g>
        <g data-step="4"><line x1="555" y1="90" x2="555" y2="335" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/></g>
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11.5" font-weight="600" fill="#0f172a">
          <g class="svg-label-item"><rect class="label-bg" x="340" y="490" width="220" height="24" fill="#fff"/><text x="450" y="507" text-anchor="middle">Applied Chlorine Dose (mg/L)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="340" y="185" width="120" height="24" fill="#fff"/><text x="400" y="201" text-anchor="middle">Peak C (NH2Cl)</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="570" y="340" width="140" height="24" fill="#fff"/><text x="640" y="357" text-anchor="middle">Break-Point D</text></g>
          <g class="svg-label-item"><rect class="label-bg" x="640" y="110" width="150" height="24" fill="#fff"/><text x="715" y="126" text-anchor="middle">Free Residual (0.2–0.5)</text></g>
        </g>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Definition, Introduction & Disinfection Chemistry',
      icon: '&#128167;',
      html: `
        <div class="block-def">
          <strong>Definition:</strong> <strong>Break-Point Chlorination</strong> is the controlled addition of sufficient chlorine to water until all dissolved reducing agents, ammonia, nitrogenous organics, and microorganisms are completely oxidized, and <strong>free residual chlorine</strong> begins to appear in the water. On a plot of residual chlorine versus applied chlorine dosage, the distinct dip (local minimum) right before free residual chlorine rises linearly is known as the <strong>break-point</strong>.
        </div>
        <p><strong>Introduction &amp; Disinfection Chemistry:</strong> Chlorination is the most economical and reliable municipal water disinfection method. Chlorine can be dosed directly as compressed liquid/gas Cl<sub>2</sub> (in chlorinators), as bleaching powder (<code>CaOCl<sub>2</sub></code>), or as preformed chloramines. When chlorine dissolves in water, it rapidly hydrolyzes to hypochlorous acid (<code>HOCl</code>) and hydrochloric acid, and <code>HOCl</code> partially ionizes depending on water pH:</p>
        <div class="eq">
          Cl<sub>2</sub> + H<sub>2</sub>O &rarr; HOCl + HCl &nbsp; | &nbsp; HOCl &harr; H<sup>+</sup> + OCl<sup>&minus;</sup><br>
          CaOCl<sub>2</sub> + H<sub>2</sub>O &rarr; Ca(OH)<sub>2</sub> + Cl<sub>2</sub> &nbsp; (bleaching powder liberation)
        </div>
        <p><strong>Germicidal Mechanism (Enzymatic Hypothesis):</strong> Uncharged <strong>HOCl is ~80 times more potent than OCl<sup>&minus;</sup></strong> because the small neutral HOCl molecule rapidly diffuses across negatively charged bacterial cell membranes and irreversibly oxidizes sulphydryl (<code>&minus;SH</code>) groups of vital metabolic enzymes, halting cellular respiration and killing pathogens instantly. <strong>Factors affecting disinfection:</strong> pH (optimal pH 5.5–7.0 where HOCl dominates; at pH &gt; 8.5 ineffective OCl<sup>&minus;</sup> prevails), contact time (at least 20–30 min), water temperature, and low turbidity (&lt; 5 NTU so bacteria are not shielded inside suspended particles).</p>
      `
    },
    {
      heading: '2. The Four Zones of the Break-Point Curve & Balanced Equations',
      icon: '&#9883;',
      html: `
        <p>When increasing doses of chlorine are added to samples containing ammonia and oxidizable impurities, and residual chlorine is measured after a fixed contact period, the curve exhibits four distinct zones (Fig. 1.9):</p>
        <ol>
          <li><strong>Zone 1 (A–B — Complete Destruction by Reducing Impurities):</strong> Initial applied chlorine is immediately consumed by inorganic reducing agents such as ferrous iron (Fe<sup>2+</sup>), manganous salts (Mn<sup>2+</sup>), nitrites (NO<sub>2</sub><sup>&minus;</sup>), and hydrogen sulphide (H<sub>2</sub>S). Residual chlorine stays virtually <strong>zero</strong>:
            <div class="eq">2Fe<sup>2+</sup> + Cl<sub>2</sub> &rarr; 2Fe<sup>3+</sup> + 2Cl<sup>&minus;</sup> &nbsp; | &nbsp; H<sub>2</sub>S + Cl<sub>2</sub> &rarr; 2HCl + S&darr; &nbsp; | &nbsp; NO<sub>2</sub><sup>&minus;</sup> + HOCl &rarr; NO<sub>3</sub><sup>&minus;</sup> + HCl</div>
          </li>
          <li><strong>Zone 2 (B–C — Formation of Chloramines / Combined Residual):</strong> Once reducing salts are satisfied, added chlorine reacts stepwise with free ammonia and amino acids to form monochloramine (NH<sub>2</sub>Cl), dichloramine (NHCl<sub>2</sub>), and trichloramine (NCl<sub>3</sub>). These compounds register as <strong>combined residual chlorine</strong>, raising the curve to <strong>Peak C</strong>:
            <div class="eq">
              NH<sub>3</sub> + HOCl &rarr; NH<sub>2</sub>Cl + H<sub>2</sub>O &nbsp; (monochloramine)<br>
              NH<sub>2</sub>Cl + HOCl &rarr; NHCl<sub>2</sub> + H<sub>2</sub>O &nbsp; | &nbsp; NHCl<sub>2</sub> + HOCl &rarr; NCl<sub>3</sub> + H<sub>2</sub>O
            </div>
          </li>
          <li><strong>Zone 3 (C–D — Oxidation of Chloramines to Break-Point D):</strong> Further addition of chlorine destroys the already-formed chloramines and oxidizes foul-smelling organic compounds into harmless nitrogen gas, causing residual chlorine to fall sharply until reaching the local minimum <strong>Break-Point D</strong>:
            <div class="eq">2NH<sub>2</sub>Cl + HOCl &rarr; N<sub>2</sub>&uarr; + 3HCl + H<sub>2</sub>O &nbsp; | &nbsp; NH<sub>2</sub>Cl + NHCl<sub>2</sub> &rarr; N<sub>2</sub>&uarr; + 3HCl</div>
          </li>
          <li><strong>Zone 4 (D–E — Appearance of Free Residual Chlorine):</strong> Beyond Break-Point D, all chlorine demand is satisfied. Every extra drop of chlorine stays in solution as <strong>free available chlorine</strong> (<code>HOCl + OCl<sup>&minus;</sup></code>), rising linearly at a 45&deg; slope parallel to the zero-demand line.</li>
        </ol>
        <p><strong>Chlorine Demand &amp; Safe Operating Residual:</strong> <strong>Chlorine demand</strong> equals the applied dosage at Break-Point D minus the tiny residual at D. Water treatment plants normally dose slightly past Break-Point D to maintain <strong>0.2–0.5 mg/L free residual chlorine</strong> at the distribution outlet, protecting against downstream pipe contamination without chemical waste.</p>
      `
    },
    {
      heading: '3. Advantages, Limitations, Dechlorination & Conclusion',
      icon: '&#9878;',
      html: `
        <div class="block-adv">
          <strong>Advantages:</strong> (1) Achieves near-100% destruction of bacteria, viruses, and water-borne pathogens (cholera, typhoid); (2) Completely removes foul tastes, earthy/chlorophenolic odours, and organic colour; (3) Eliminates all ammonia and nitrogenous matter; (4) Leaves a measurable <strong>0.2–0.5 mg/L free residual</strong> that prevents bacterial regrowth inside distribution pipelines; (5) Prevents algae, slime, and weed growth in municipal reservoirs.
        </div>
        <div class="block-lim">
          <strong>Limitations:</strong> (1) Excess dosing causes irritating chlorinous taste, odour, and mucous-membrane irritation; (2) Free chlorine reacts with natural humic acids to trace <strong>trihalomethanes (THMs, e.g., CHCl<sub>3</sub>)</strong>, suspected carcinogens requiring precursor filtration first; (3) Germicidal power falls sharply in alkaline water (pH &gt; 8.5); (4) Liquid Cl<sub>2</sub> gas requires strict leak-monitoring safety equipment.
        </div>
        <p><strong>Dechlorination:</strong> Whenever accidental over-chlorination produces excess free residual (&gt; 0.5–1.0 mg/L), the extra chlorine is removed by aeration, passing through an <strong>activated carbon</strong> bed, or dosing reducing agents such as <strong>sulphur dioxide (SO<sub>2</sub>)</strong>, <strong>sodium sulphite (Na<sub>2</sub>SO<sub>3</sub>)</strong>, or <strong>sodium thiosulphate (Na<sub>2</sub>S<sub>2</sub>O<sub>3</sub>)</strong>:</p>
        <div class="eq">SO<sub>2</sub> + Cl<sub>2</sub> + 2H<sub>2</sub>O &rarr; H<sub>2</sub>SO<sub>4</sub> + 2HCl &nbsp; | &nbsp; Na<sub>2</sub>SO<sub>3</sub> + Cl<sub>2</sub> + H<sub>2</sub>O &rarr; Na<sub>2</sub>SO<sub>4</sub> + 2HCl</div>
        <p><strong>Conclusion:</strong> Break-point chlorination provides reliable pathogen destruction, odour and ammonia elimination, and controlled 0.2–0.5 mg/L residual safety for both municipal potable water supplies and industrial cooling/process systems.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Main Germicide:</strong> HOCl (dominates at lower pH; far stronger than OCl<sup>&minus;</sup>).',
      '<strong>4 Zones:</strong> A–B (zero, Fe<sup>2+</sup>/H<sub>2</sub>S), B–C (rise, chloramines), C–D (dip, NH<sub>2</sub>Cl destroyed to Break-Point D), D–E (free residual).',
      '<strong>Safe Residual:</strong> <strong>0.2–0.5 mg/L</strong>; <strong>Dechlorination:</strong> SO<sub>2</sub>, Na<sub>2</sub>SO<sub>3</sub>, or activated carbon.'
    ],
    equations: 'Cl2 + H2O -> HOCl + HCl | NH3 + HOCl -> NH2Cl + H2O | 2NH2Cl + HOCl -> N2 + 3HCl + H2O | SO2 + Cl2 + 2H2O -> H2SO4 + 2HCl',
    bullets: [
      'Break-point D gives exact chlorine demand = Applied - Residual.',
      'Removes pathogens, taste/odour/colour, ammonia, and weeds.',
      'Limitation: excess causes taste/odour and organochlorine by-products.'
    ]
  },
  memory: {
    mnemonic: 'Zero, Rise, Dip, Straight up',
    expansion: [
      'Zero (A–B) — Reducing agents (Fe2+, H2S) eat up chlorine; residual stays zero.',
      'Rise (B–C) — Chloramines (NH2Cl, NHCl2, NCl3) form, raising combined residual to Peak C.',
      'Dip (C–D) — Excess HOCl destroys chloramines to N2 gas down to Break-Point D.',
      'Straight up (D–E) — Free HOCl/OCl- rises at 45°; maintain 0.2–0.5 mg/L for safe drinking water.'
    ],
    story: 'Imagine paying off debts before saving money: first you pay off old IOUs (Fe2+ and H2S in Zone A–B = zero balance); next you collect temporary coupons (Chloramines rising to C); then you clear out smelly garbage bills (Zone C–D dropping to Break-Point D); finally every rupee added goes straight into your savings account (45° free chlorine slope D–E)!',
    flow: 'A (0) -> B (Fe2+/H2S oxidized) -> C (Chloramines Peak) -> D (Break-Point: N2 released) -> E (Free HOCl 0.2–0.5 mg/L)',
    revise30s: [
      'Cl2 + H2O -> HOCl + HCl; HOCl is stronger than OCl- at lower pH.',
      'Zones: A–B (zero), B–C (NH2Cl peak C), C–D (N2 gas dip to D), D–E (free residual).',
      'Safe residual: 0.2–0.5 mg/L.',
      'Dechlorination: SO2 + Cl2 + 2H2O -> H2SO4 + 2HCl.'
    ]
  },
  flashcards: [
    { front: 'Why is HOCl much more effective than OCl- at lower water pH?', back: 'HOCl is a small neutral molecule that crosses bacterial cell walls easily to inactivate enzymes, whereas negative OCl- is repelled.' },
    { front: 'What happens chemically in Zone 2 (B–C) and Zone 3 (C–D) of the break-point curve?', back: 'B–C forms chloramines (NH2Cl, NHCl2, NCl3); C–D oxidizes chloramines to N2 gas (2NH2Cl + HOCl -> N2 + 3HCl + H2O).' },
    { front: 'What is the target free residual chlorine in treated water?', back: '0.2–0.5 mg/L (just beyond Break-Point D).' },
    { front: 'Write the balanced dechlorination reaction using sulphur dioxide.', back: 'SO2 + Cl2 + 2H2O -> H2SO4 + 2HCl (or use sodium sulphite / activated carbon).' },
    { front: 'What does Break-Point D measure and why dose just beyond it?', back: 'Break-Point D gives the exact chlorine demand; dosing just beyond it ensures complete pathogen and odour destruction without wasting chlorine.' }
  ],
  quiz: [
    {
      q: 'What occurs at Break-Point D on the chlorination curve?',
      options: ['Chloramine formation begins', 'Chloramines and organics are destroyed and free residual starts rising', 'All reducing salts are still unoxidized', 'Residual drops permanently to zero'],
      answer: 1,
      explain: 'At Break-Point D, chloramines have been oxidized to N2 and free HOCl/OCl- starts increasing linearly.'
    },
    {
      q: 'Which disinfection species is far more potent against bacteria at lower pH?',
      options: ['Cl-', 'HOCl', 'OCl-', 'NH4+'],
      answer: 1,
      explain: 'HOCl dominates at lower pH and rapidly penetrates bacterial cells to inactivate enzymes.'
    },
    {
      q: 'What range of free residual chlorine is maintained in practice after Break-Point chlorination?',
      options: ['0.2–0.5 mg/L', '5–10 mg/L', '15–30 mg/L', '50–60 mg/L'],
      answer: 0,
      explain: '0.2–0.5 mg/L free residual guards against recontamination without causing taste/odour issues.'
    }
  ],
  selfTest: [
    { q: 'Define break-point chlorination and write the hydrolysis equilibrium of chlorine in water.', a: 'Addition of chlorine until organics, ammonia, and reducing substances are oxidized and free residual appears. Cl2 + H2O -> HOCl + HCl; HOCl <-> H+ + OCl-.' },
    { q: 'Explain what happens in Zones A–B, B–C, C–D, and D–E with balanced reactions.', a: 'A–B: Fe2+/H2S reduce Cl2 (zero residual). B–C: NH3 forms chloramines (NH2Cl, NHCl2, NCl3). C–D: 2NH2Cl + HOCl -> N2 + 3HCl + H2O (dip to D). D–E: free residual rises linearly.' },
    { q: 'State four factors affecting chlorination disinfection efficiency.', a: 'Contact time, temperature, pH (HOCl stronger at lower pH), turbidity, and number of organisms.' },
    { q: 'How is excess chlorine removed (dechlorination) if overdosing occurs?', a: 'Using SO2 (SO2 + Cl2 + 2H2O -> H2SO4 + 2HCl), sodium sulphite, or activated carbon.' },
    { q: 'List four advantages and two limitations of break-point chlorination.', a: 'Advantages: kills pathogens, removes taste/odour/colour, removes ammonia, prevents recontamination/weeds. Limitations: excess causes taste/odour and may form organochlorine by-products.' }
  ],
  commonMistakes: [
    'Drawing the curve starting upward immediately from origin A instead of staying near zero across Zone 1 (A–B).',
    'Drawing the D–E slope steeper or flatter than the 45° zero-demand line.',
    'Omitting the dechlorination reaction and pH effect on HOCl vs OCl-.'
  ]
});
