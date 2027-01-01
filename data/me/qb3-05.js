window.ME_QUESTIONS = window.ME_QUESTIONS || [];
window.ME_QUESTIONS.push({
  id: 'QB3-Q5',
  unit: 'QB-3',
  code: 'QB3-Q5',
  marks: 8,
  title: 'Thermocouple: Seebeck Effect, Laws, Series & Parallel Circuits',
  keywords: 'Thermocouple Seebeck Peltier Thomson law homogeneous intermediate metals temperatures types K J T S R thermopile series parallel ice bath compensating leads',
  diagrams: [
    {
      title: 'Thermocouple Principle, Reference Ice Bath, Series Thermopile & Parallel Averaging',
      caption: 'Fig. 3.5: (a) Basic Seebeck loop with protecting sheath & 0 °C ice bath; (b) Series Thermopile (E = n·e); (c) Parallel Averaging circuit & thermocouple types/laws',
      drawSteps: [
        'Draw Circuit (a) at top-left: Dissimilar Metals A and B with Hot Junction T1 inside a protecting sheath, Cold Reference Junction T2 in a 0 °C Ice Bath, compensating leads, and millivoltmeter mV.',
        'Draw Circuit (b) at bottom-left: Series Thermopile of n couples producing total emf E = n·e for high sensitivity.',
        'Draw Circuit (c) at center-right: Parallel thermocouple arrangement with swamping/equal resistances giving average temperature emf.',
        'Include the Seebeck/Peltier/Thomson, 3 Laws, and Types K, J, T, S, R reference card.',
        'Place 10+ crisp non-overlapping labels.'
      ],
      svg: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="qb305-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E"/>
          </marker>
        </defs>
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="28" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="15" font-weight="700" fill="#0f172a">THERMOCOUPLE: SEEBECK EFFECT, LAWS, THERMOPILE &amp; PARALLEL</text>

        <!-- Step 1: Basic Seebeck Loop + Sheath + Ice Bath (Top Left) -->
        <g data-step="1">
          <rect x="180" y="52" width="376" height="228" rx="10" fill="#f8fafc" stroke="#0F766E" stroke-width="1.8"/>
          <text x="368" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">(a) Basic Thermocouple Loop &amp; 0 &deg;C Reference</text>

          <!-- Protecting Sheath around Hot Junction -->
          <rect x="196" y="128" width="112" height="54" rx="14" fill="#e2e8f0" fill-opacity="0.7" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Flame / Furnace Heat -->
          <path d="M 228 202 Q 238 186 248 202 Q 258 186 268 202" fill="none" stroke="#dc2626" stroke-width="2.4"/>
          <!-- Hot Junction T1 -->
          <circle cx="242" cy="155" r="7" fill="#dc2626" stroke="#0f172a" stroke-width="1.5"/>
          <text x="242" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">T1 (Hot)</text>

          <!-- Metal A (top solid brown/orange) & Metal B (bottom dashed blue) -->
          <polyline points="242,155 398,118 486,118" fill="none" stroke="#d97706" stroke-width="3"/>
          <polyline points="242,155 384,192" fill="none" stroke="#0284C7" stroke-width="3" stroke-dasharray="6,3"/>
          <text x="330" y="114" font-size="10.5" font-weight="700" fill="#b45309">Metal A</text>
          <text x="320" y="196" font-size="10.5" font-weight="700" fill="#0284C7">Metal B</text>

          <!-- 0 deg C Ice Bath Reference Junction T2 -->
          <rect x="358" y="174" width="66" height="58" fill="#e0f2fe" stroke="#0284C7" stroke-width="1.8"/>
          <circle cx="384" cy="192" r="5" fill="#0284C7"/>
          <text x="391" y="224" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">Ice 0&deg;C (T2)</text>

          <!-- Compensating / Copper Leads + Millivoltmeter -->
          <polyline points="384,192 486,192 486,155" fill="none" stroke="#0f172a" stroke-width="2"/>
          <line x1="486" y1="118" x2="486" y2="132" stroke="#0f172a" stroke-width="2"/>
          <circle cx="486" cy="154" r="22" fill="#ffffff" stroke="#0F766E" stroke-width="2.2"/>
          <text x="486" y="159" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">mV</text>
          <text x="442" y="256" text-anchor="middle" font-size="10.5" font-weight="600">E &asymp; a(T1&minus;T2) + b(T1&minus;T2)&sup2;</text>
        </g>

        <!-- Step 2: Series Thermopile (Bottom Left) -->
        <g data-step="2">
          <rect x="180" y="294" width="376" height="232" rx="10" fill="#f0fdfa" stroke="#0F766E" stroke-width="1.8"/>
          <text x="368" y="318" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">(b) Series Thermopile (E = n &middot; e)</text>

          <!-- Zigzag n couples alternating Hot (left) & Cold (right) -->
          <circle cx="236" cy="356" r="5" fill="#dc2626"/>
          <circle cx="236" cy="402" r="5" fill="#dc2626"/>
          <circle cx="236" cy="448" r="5" fill="#dc2626"/>
          <circle cx="380" cy="379" r="5" fill="#0284C7"/>
          <circle cx="380" cy="425" r="5" fill="#0284C7"/>

          <polyline points="236,356 380,379 236,402 380,425 236,448" fill="none" stroke="#0284C7" stroke-width="2.4" stroke-dasharray="5,2"/>
          <line x1="236" y1="356" x2="438" y2="356" stroke="#d97706" stroke-width="2.6"/>
          <line x1="236" y1="402" x2="380" y2="379" stroke="#d97706" stroke-width="2.6"/>
          <line x1="236" y1="448" x2="438" y2="448" stroke="#d97706" stroke-width="2.6"/>

          <circle cx="480" cy="402" r="24" fill="#ffffff" stroke="#0F766E" stroke-width="2.2"/>
          <text x="480" y="406" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">mV</text>
          <polyline points="438,356 480,356 480,378" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <polyline points="438,448 480,448 480,426" fill="none" stroke="#0f172a" stroke-width="1.8"/>

          <text x="368" y="492" text-anchor="middle" font-size="11" font-weight="700" fill="#115E59">Higher Sensitivity: E = n &middot; e (Sums EMFs)</text>
          <text x="368" y="510" text-anchor="middle" font-size="10.2" fill="#475569">Detecting tiny temperature differences</text>
        </g>

        <!-- Step 3: Parallel Averaging + Laws & Types Panel (Right Column) -->
        <g data-step="3">
          <rect x="572" y="52" width="306" height="228" rx="10" fill="#fef3c7" fill-opacity="0.35" stroke="#d97706" stroke-width="1.8"/>
          <text x="725" y="74" text-anchor="middle" font-size="12" font-weight="700" fill="#b45309">(c) Parallel Averaging Circuit</text>

          <!-- Three hot junctions in parallel -->
          <circle cx="622" cy="112" r="5" fill="#dc2626"/>
          <circle cx="622" cy="148" r="5" fill="#dc2626"/>
          <circle cx="622" cy="184" r="5" fill="#dc2626"/>
          <line x1="622" y1="112" x2="736" y2="112" stroke="#d97706" stroke-width="2.2"/>
          <line x1="622" y1="148" x2="736" y2="148" stroke="#d97706" stroke-width="2.2"/>
          <line x1="622" y1="184" x2="736" y2="184" stroke="#d97706" stroke-width="2.2"/>
          <!-- Swamping equal resistors -->
          <rect x="668" y="106" width="32" height="10" fill="#ffffff" stroke="#0f172a"/>
          <rect x="668" y="142" width="32" height="10" fill="#ffffff" stroke="#0f172a"/>
          <rect x="668" y="178" width="32" height="10" fill="#ffffff" stroke="#0f172a"/>
          <line x1="736" y1="112" x2="736" y2="184" stroke="#0f172a" stroke-width="2"/>
          <circle cx="808" cy="148" r="22" fill="#ffffff" stroke="#b45309" stroke-width="2.2"/>
          <text x="808" y="153" text-anchor="middle" font-size="11.5" font-weight="700" fill="#b45309">mV</text>
          <line x1="736" y1="148" x2="786" y2="148" stroke="#0f172a" stroke-width="1.8"/>
          <text x="725" y="226" text-anchor="middle" font-size="11" font-weight="700">Eavg = (e1 + e2 + e3) / 3</text>
          <text x="725" y="246" text-anchor="middle" font-size="10.2" fill="#475569">Equal branch resistances essential</text>

          <!-- Laws & Types Box Bottom Right -->
          <rect x="572" y="294" width="306" height="232" rx="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.8"/>
          <text x="725" y="318" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">Thermoelectric Laws &amp; Common Types</text>
          <text x="586" y="344" font-size="10.5" font-weight="700" fill="#0F766E">3 Laws:</text>
          <text x="586" y="360" font-size="10.2">1. Homogeneous circuit | 2. Intermediate metals</text>
          <text x="586" y="376" font-size="10.2">3. Intermediate T: E(T1,T3) = E(T1,T2)+E(T2,T3)</text>
          <line x1="586" y1="390" x2="862" y2="390" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="586" y="410" font-size="10.5" font-weight="700" fill="#b45309">Standard Industrial Types:</text>
          <text x="586" y="428" font-size="10.2">&bull; K (Chromel-Alumel): &minus;200 to 1260 &deg;C</text>
          <text x="586" y="446" font-size="10.2">&bull; J (Iron-Constantan): 0 to 750 &deg;C</text>
          <text x="586" y="464" font-size="10.2">&bull; T (Copper-Constantan): &minus;200 to 350 &deg;C</text>
          <text x="586" y="482" font-size="10.2">&bull; S / R (Pt-Rhodium): up to ~1480 &deg;C</text>
          <text x="586" y="504" font-size="10.2" fill="#475569">Effects: Seebeck, Peltier, Thomson</text>
        </g>

        <!-- Step 4: Non-Overlapping Labels (Left Column x=16..164) -->
        <g class="svg-labels" data-step="5" font-family="Segoe UI, Arial, sans-serif" font-size="11" font-weight="600" fill="#0f172a">
          <g class="svg-label-item">
            <line x1="164" y1="86" x2="294" y2="122" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="74" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="90" text-anchor="middle" fill="#b45309">Metal A &amp; Metal B</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="136" x2="198" y2="144" stroke="#475569" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="124" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="140" text-anchor="middle">Protecting Sheath</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="184" x2="235" y2="160" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="172" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="188" text-anchor="middle" fill="#dc2626">Hot Measuring Jct T1</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="234" x2="360" y2="210" stroke="#0284C7" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="222" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="238" text-anchor="middle" fill="#0284C7">0&deg;C Ice Bath Ref T2</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="286" x2="464" y2="192" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="274" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="290" text-anchor="middle" fill="#0F766E">Compensating Leads</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="344" x2="230" y2="356" stroke="#dc2626" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="332" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="348" text-anchor="middle" fill="#dc2626">Series Thermopile (n&middot;e)</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="402" x2="460" y2="160" stroke="#0F766E" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="390" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="406" text-anchor="middle" fill="#0F766E">Millivoltmeter Readout</text>
          </g>
          <g class="svg-label-item">
            <line x1="164" y1="464" x2="572" y2="148" stroke="#b45309" stroke-width="1.2"/>
            <rect class="label-bg" x="16" y="452" width="148" height="24" rx="4" fill="#ffffff" fill-opacity="0.94"/>
            <text x="90" y="468" text-anchor="middle" fill="#b45309">Parallel Avg. Array</text>
          </g>
        </g>
      </svg>`,
      examSketch: `<svg viewBox="0 0 900 560" xmlns="http://www.w3.org/2000/svg">
        <rect width="900" height="560" fill="#ffffff"/>
        <text x="450" y="32" text-anchor="middle" font-size="16" font-weight="700">EXAM SKETCH: THERMOCOUPLE, THERMOPILE &amp; PARALLEL</text>
        <circle cx="140" cy="145" r="7" fill="#dc2626"/>
        <polyline points="140,145 310,105 400,105 400,130" fill="none" stroke="#d97706" stroke-width="3"/>
        <polyline points="140,145 310,185 400,185 400,160" fill="none" stroke="#0284C7" stroke-width="3"/>
        <rect x="275" y="160" width="70" height="50" fill="#e0f2fe" stroke="#0284C7"/>
        <circle cx="400" cy="145" r="22" fill="none" stroke="#0f172a" stroke-width="2"/><text x="400" y="150" text-anchor="middle" font-weight="700">mV</text>
        <text x="140" y="128" text-anchor="middle" font-weight="700">Hot T1 (Sheath)</text>
        <text x="310" y="226" text-anchor="middle" font-weight="700">Cold Ref T2 (0 &deg;C Ice Bath)</text>
        <text x="270" y="264" text-anchor="middle" font-size="13" font-weight="700">E &asymp; a(T1&minus;T2) + b(T1&minus;T2)&sup2;</text>
        <rect x="70" y="300" width="360" height="190" fill="none" stroke="#0f172a" stroke-width="2"/>
        <text x="250" y="326" text-anchor="middle" font-weight="700">Series Thermopile (E = n&middot;e)</text>
        <polyline points="120,355 240,380 120,405 240,430 120,455" fill="none" stroke="#0F766E" stroke-width="3"/>
        <text x="250" y="476" text-anchor="middle">Sums EMFs &rarr; higher sensitivity</text>
        <rect x="470" y="80" width="370" height="410" fill="none" stroke="#0f172a" stroke-width="2"/>
        <text x="655" y="112" text-anchor="middle" font-weight="700">Parallel (Equal R) = Average EMF</text>
        <text x="655" y="190" text-anchor="middle">Types: K (-200..1260), J (0..750),</text>
        <text x="655" y="216" text-anchor="middle">T (-200..350), S/R (up to ~1480 &deg;C)</text>
        <text x="655" y="275" text-anchor="middle" font-weight="700">3 Laws: Homogeneous, Intermediate Metals,</text>
        <text x="655" y="300" text-anchor="middle">Intermediate Temperatures</text>
        <text x="655" y="355" text-anchor="middle">Ref Comp: Ice bath 0 &deg;C or Electronic</text>
      </svg>`
    }
  ],
  sections: [
    {
      heading: '1. Seebeck, Peltier & Thomson Effects + Three Laws',
      icon: '&#128218;',
      html: `
        <div class="block-def">
          <strong>Seebeck Effect:</strong> Joining two dissimilar metals A and B in a closed loop with junctions at different temperatures (<em>T<sub>1</sub> &ne; T<sub>2</sub></em>) generates a continuous thermal emf proportional to temperature difference.
        </div>
        <ul>
          <li><strong>Related Effects:</strong> <em>Peltier effect</em> (heating or cooling absorbed/liberated at a junction when current passes across it) and <em>Thomson effect</em> (reversible emf developed along a single homogeneous conductor carrying a temperature gradient).</li>
        </ul>
        <div class="me-eq">
          Thermoelectric EMF: &nbsp; <strong>E &asymp; a(T<sub>1</sub> &minus; T<sub>2</sub>) + b(T<sub>1</sub> &minus; T<sub>2</sub>)<sup>2</sup></strong>
        </div>
        <h4>Three Fundamental Thermoelectric Laws</h4>
        <ol>
          <li><strong>Law of Homogeneous Circuit:</strong> Thermal current cannot be sustained solely by heating a single homogeneous metal conductor, regardless of cross-section variations.</li>
          <li><strong>Law of Intermediate Metals:</strong> Inserting a third metal (e.g., solder or copper meter leads) produces zero net error provided both new junctions remain at the exact same temperature.</li>
          <li><strong>Law of Intermediate Temperatures:</strong> <em>E(T<sub>1</sub>, T<sub>3</sub>) = E(T<sub>1</sub>, T<sub>2</sub>) + E(T<sub>2</sub>, T<sub>3</sub>)</em>—enables calibration tables referenced to 0 &deg;C to work at any room junction temperature.</li>
        </ol>
      `
    },
    {
      heading: '2. Thermocouple Types, Series Thermopile, Parallel & Reference Circuits',
      icon: '&#129518;',
      html: `
        <table>
          <thead><tr><th>Type</th><th>Conductors (+ / &minus;)</th><th>Approx. Temperature Range</th></tr></thead>
          <tbody>
            <tr><td><strong>Type K</strong></td><td>Chromel / Alumel</td><td>&minus;200 to +1260 &deg;C</td></tr>
            <tr><td><strong>Type J</strong></td><td>Iron / Constantan</td><td>0 to +750 &deg;C</td></tr>
            <tr><td><strong>Type T</strong></td><td>Copper / Constantan</td><td>&minus;200 to +350 &deg;C</td></tr>
            <tr><td><strong>Types S &amp; R</strong></td><td>Platinum / Platinum–Rhodium</td><td>Up to ~1480 &deg;C</td></tr>
          </tbody>
        </table>
        <ul>
          <li><strong>Series Connection (Thermopile):</strong> Wiring <em>n</em> identical couples in series yields total output <strong>E = n &middot; e</strong>, multiplying sensitivity proportionally for tiny temperature gradients.</li>
          <li><strong>Parallel Connection:</strong> Connects several thermocouples across a common meter with equal branch (swamping) resistances, yielding the <strong>average emf</strong> of multiple zones simultaneously.</li>
          <li><strong>Measuring Circuit &amp; Compensating Leads:</strong> Maintain the cold reference junction at 0 &deg;C in a melting <strong>ice bath</strong>, or use electronic <strong>cold-junction compensation (CJC)</strong>. Use matched <strong>compensating leads</strong> with identical Seebeck behaviour to carry the millivolt signal to remote meters without introducing parasitic junction errors.</li>
          <li><strong>Material Requirements:</strong> Large and stable thermal emf, resistance to high-temperature oxidation/corrosion, tight lot-to-lot reproducibility, and reasonable cost.</li>
        </ul>
      `
    },
    {
      heading: '3. Advantages, Limitations & Applications',
      icon: '&#128295;',
      html: `
        <div class="block-adv"><strong>Advantages:</strong> Very wide range (&minus;200 to 1600+ &deg;C), fast response due to tiny junction mass, rugged, cheap, and active/self-generating (no excitation needed).</div>
        <div class="block-lim"><strong>Limitations:</strong> Low microvolt/millivolt non-linear output, mandatory cold reference junction compensation, matched compensating leads required, and slow calibration drift at extreme heat via oxidation.</div>
        <p><strong>Applications:</strong> Industrial furnaces, gas-turbine/engine exhausts, power-plant boilers, and kilns.</p>
      `
    }
  ],
  revision2Min: {
    keywords: [
      '<strong>Effects:</strong> Seebeck (temp &Delta; -> emf), Peltier (current -> heat/cool jct), Thomson (gradient along one wire).',
      '<strong>3 Laws:</strong> Homogeneous circuit | Intermediate metals (equal T) | Intermediate temperatures (additive).',
      '<strong>Types:</strong> K (-200..1260), J (0..750), T (-200..350), S/R (~1480 °C).'
    ],
    equations: 'E ≈ a(T1−T2) + b(T1−T2)² | Series Thermopile: E = n·e | Parallel (equal R): Eavg = Σei / n',
    bullets: [
      'Reference at 0 °C ice bath or electronic CJC + matched compensating leads.',
      'Self-generating, fast, wide range, rugged; needs cold junction & suffers non-linear low mV.'
    ]
  },
  memory: {
    mnemonic: 'See-back volts; Series sums, Parallel averages.',
    expansion: [
      'Seebeck creates emf from T1 vs T2; Series thermopile adds E = n·e for high sensitivity',
      'Parallel array with equal branch resistances computes average temperature across zones',
      'Types K, J, T, S/R obey all 3 thermoelectric laws with 0 °C ice bath or CJC'
    ],
    story: 'Series batteries boost total torch voltage (E = n·e); parallel couples pool their vote into an average temperature reading across a furnace roof!',
    flow: 'Hot Junction T1 + Reference T2 -> Compensating Leads -> Series (n·e) / Parallel (Avg) -> mV Readout',
    revise30s: [
      'Series = n·e; Parallel = average (requires equal branch resistances).',
      'Intermediate metals law: third metal adds 0 emf if its two junctions have equal T.',
      'Uses: furnaces, engines, boilers.'
    ]
  },
  flashcards: [
    { front: 'Compare Series (Thermopile) vs Parallel thermocouple circuits.', back: 'Series adds all junction EMFs (E = n·e) to amplify sensitivity; Parallel connects couples with equal branch resistances to indicate average temperature.' },
    { front: 'State the three Laws of Thermoelectricity.', back: '(1) Homogeneous circuit sustains no thermal emf from one metal alone; (2) Intermediate third metal adds zero emf if both junctions share temperature; (3) Intermediate temperatures are additive: E(T1,T3)=E(T1,T2)+E(T2,T3).' },
    { front: 'List thermocouple types K, J, T, and S/R with approximate upper ranges and role of compensating leads.', back: 'K (-200..1260 °C), J (0..750 °C), T (-200..350 °C), S/R (up to ~1480 °C). Compensating leads match wire thermoelectric slope to relocate the cold junction safely without error.' }
  ],
  quiz: [
    {
      q: 'If a thermocouple generates e = 4 mV at ΔT, what voltage is measured by a 5-couple series thermopile?',
      options: ['0.8 mV', '4 mV', '20 mV', '100 mV'],
      answer: 2,
      explain: 'Series connection sums the individual EMFs: E = n·e = 5 × 4 = 20 mV.'
    },
    {
      q: 'Which thermoelectric law permits connecting a copper millivoltmeter without altering the reading when both meter terminals are at the same room temperature?',
      options: ['Ohm\'s law', 'Law of Homogeneous Circuit', 'Law of Intermediate Metals', 'Kirchhoff\'s current law'],
      answer: 2,
      explain: 'The Law of Intermediate Metals ensures an inserted third conductor contributes zero net emf if both ends share one temperature.'
    }
  ],
  selfTest: [
    { q: 'Explain Seebeck, Peltier, and Thomson effects and state the 3 thermoelectric laws.', a: 'Seebeck creates emf from T1−T2; Peltier heats/cools at current junctions; Thomson forms emf along a temp gradient. Laws: homogeneous circuit, intermediate metals, intermediate temperatures.' },
    { q: 'Compare Series Thermopile vs Parallel arrays and explain ice-bath & compensating leads.', a: 'Series multiplies emf E=n·e; parallel averages emf using equal resistances. Cold reference is held at 0 °C (ice bath) or compensated electronically using matching leads.' },
    { q: 'Tabulate thermocouple types K, J, T, S/R, material requirements, advantages, limitations, and applications.', a: 'K (1260 °C), J (750 °C), T (350 °C), S/R (~1480 °C). Needs high stable emf, oxidation resistance, reproducibility, low cost. Uses: furnaces, engines, boilers.' }
  ],
  commonMistakes: [
    'Omitting equal branch resistances when drawing a parallel averaging circuit.',
    'Confusing Peltier (heating/cooling with current) with Seebeck (emf from ΔT).',
    'Leaving cold-junction reference and compensating leads off the circuit diagram.'
  ]
});
